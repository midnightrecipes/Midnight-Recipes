"""Creates the extra image crops used by search engines and social sites.

For every recipe folder in images/recipes/ it writes
  schema-1x1.jpg   1:1    (from recipe.jpg, falling back to hero.jpg)   -> Recipe JSON-LD
  schema-4x3.jpg   4:3    (from hero.jpg)                               -> Recipe JSON-LD
  og-1200x630.jpg  1.91:1 (from hero.jpg)                               -> og:image / twitter:image
They are plain crops of your own photos (nothing is added or retouched) and are not shown on the site.

The crop window is centred on the busiest, most colourful part of the photo (where the food usually is).
If a crop is off for a particular recipe, set its focus below: 0 = top/left, 0.5 = centre, 1 = bottom/right
along the photo's long side.

Run from the repository root after adding or replacing a recipe photo:
    python tools/make-schema-images.py              # all recipes
    python tools/make-schema-images.py chess-pie    # one recipe
Needs:  pip install pillow numpy
"""
import sys
from pathlib import Path
import numpy as np
from PIL import Image, ImageFilter, ImageOps

ROOT = Path(__file__).resolve().parents[1]
IMAGES = ROOT / "images" / "recipes"
FOCUS = {  # slug -> 0..1 override (only where the automatic centring looked worse than the centre)
    "chess-pie": 0.5,
    "melktert": 0.5,
    "homemade-caesar-dressing": 0.35,
}
OUTPUTS = {  # name -> (ratio w/h, source, max width, max height)
    "schema-1x1.jpg": (1.0, "recipe", 1200, 1200),
    "schema-4x3.jpg": (4 / 3, "hero", 1200, 900),
    "og-1200x630.jpg": (1200 / 630, "hero", 1200, 630),
}
MIN_PIXELS = 50_000  # Google's minimum for recipe images


def saliency(im):
    small = im.resize((240, max(1, int(240 * im.size[1] / im.size[0]))))
    g = np.asarray(small.convert("L").filter(ImageFilter.GaussianBlur(2)), dtype=float)
    gy, gx = np.gradient(g)
    edge = np.hypot(gx, gy)
    sat = np.asarray(small.convert("HSV"), dtype=float)[..., 1] / 255
    return edge / (edge.max() or 1) + 0.6 * sat


def auto_focus(im, ratio):
    """0..1 position of the crop window along the photo's long side."""
    w, h = im.size
    s = saliency(im)
    if w / h > ratio:      # too wide -> slide horizontally
        s = s.T
        full, win = s.shape[0], int(round(s.shape[0] * (h * ratio) / w))
    else:                  # too tall -> slide vertically
        full, win = s.shape[0], int(round(s.shape[0] * (w / ratio) / h))
    if win >= full:
        return 0.5
    mask = s > np.percentile(s, 70)
    mass = (s * mask)
    pos = np.arange(s.shape[0])[:, None]
    centre = (mass * pos).sum() / (mass.sum() or 1)
    start = int(round(min(max(centre - win / 2, 0), full - win)))
    return start / (full - win)


def crop(im, ratio, focus):
    w, h = im.size
    if w / h > ratio:
        nw, nh = int(round(h * ratio)), h
        left, top = int(round((w - nw) * focus)), 0
    else:
        nw, nh = w, int(round(w / ratio))
        left, top = 0, int(round((h - nh) * focus))
    return im.crop((left, top, left + nw, top + nh))


def find(folder, stem):
    return next((p for p in (folder / f"{stem}.jpg", folder / f"{stem}.jpeg") if p.exists()), None)


def make(slug):
    folder = IMAGES / slug
    for name, (ratio, source, max_w, max_h) in OUTPUTS.items():
        src = find(folder, source) or find(folder, "hero")
        if not src:
            print(f"skip {slug} {name}: no source photo"); continue
        im = ImageOps.exif_transpose(Image.open(src)).convert("RGB")
        focus = FOCUS.get(slug, auto_focus(im, ratio))
        out = crop(im, ratio, focus)
        scale = min(max_w / out.size[0], max_h / out.size[1], 1)
        if scale < 1:
            out = out.resize((round(out.size[0] * scale), round(out.size[1] * scale)), Image.LANCZOS)
        if out.size[0] * out.size[1] < MIN_PIXELS:
            print(f"WARNING {slug} {name}: only {out.size[0]}x{out.size[1]} px (Google minimum is 50,000 pixels)")
        dest = folder / name
        out.save(dest, "JPEG", quality=82, optimize=True, progressive=True)
        print(f"{slug}: {name} {out.size[0]}x{out.size[1]} focus={focus:.2f} ({dest.stat().st_size // 1024} KB)")


if __name__ == "__main__":
    for s in (sys.argv[1:] or sorted(p.name for p in IMAGES.iterdir() if p.is_dir())):
        make(s)
