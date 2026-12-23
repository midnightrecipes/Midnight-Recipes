"""Creates the extra image ratios Google recommends for Recipe structured data.

For every recipe folder in images/recipes/ it writes
  schema-1x1.jpg  (centre crop of recipe.jpg, falling back to hero.jpg)
  schema-4x3.jpg  (centre crop of hero.jpg)
These are plain crops of your own photos (nothing is added or retouched). They are listed in the
Recipe JSON-LD only; they are not shown on the site.

Run from the repository root after adding or replacing a recipe photo:
    python tools/make-schema-images.py            # all recipes
    python tools/make-schema-images.py chess-pie  # one recipe
Optional focus point per recipe (0 = top/left, 1 = bottom/right), if the dish is not centred:
    FOCUS = {"chess-pie": (0.5, 0.4)}
"""
import sys
from pathlib import Path
from PIL import Image, ImageOps

ROOT = Path(__file__).resolve().parents[1]
IMAGES = ROOT / "images" / "recipes"
FOCUS = {}  # slug -> (x, y)
RATIOS = {"1x1": (1, 1), "4x3": (4, 3)}
MAX_LONG_SIDE = 1200
MIN_PIXELS = 50_000  # Google's minimum


def crop(im, ratio, focus):
    w, h = im.size
    rw, rh = ratio
    target = rw / rh
    if w / h > target:            # too wide: trim left/right
        nw, nh = int(round(h * target)), h
    else:                         # too tall: trim top/bottom
        nw, nh = w, int(round(w / target))
    fx, fy = focus
    left = int(round((w - nw) * fx)); top = int(round((h - nh) * fy))
    return im.crop((left, top, left + nw, top + nh))


def make(slug):
    folder = IMAGES / slug
    hero = next((p for p in (folder / "hero.jpg", folder / "hero.jpeg") if p.exists()), None)
    recipe = next((p for p in (folder / "recipe.jpg", folder / "recipe.jpeg") if p.exists()), None)
    sources = {"1x1": recipe or hero, "4x3": hero}
    for key, ratio in RATIOS.items():
        src = sources[key]
        if not src:
            print(f"skip {slug} {key}: no source photo"); continue
        im = ImageOps.exif_transpose(Image.open(src)).convert("RGB")
        out = crop(im, ratio, FOCUS.get(slug, (0.5, 0.5)))
        if max(out.size) > MAX_LONG_SIDE:
            s = MAX_LONG_SIDE / max(out.size)
            out = out.resize((round(out.size[0] * s), round(out.size[1] * s)), Image.LANCZOS)
        if out.size[0] * out.size[1] < MIN_PIXELS:
            print(f"WARNING {slug} {key}: only {out.size[0]}x{out.size[1]} px (Google minimum is 50,000 pixels)")
        dest = folder / f"schema-{key}.jpg"
        out.save(dest, "JPEG", quality=82, optimize=True, progressive=True)
        print(f"{slug}: {dest.name} {out.size[0]}x{out.size[1]} ({dest.stat().st_size // 1024} KB)")


if __name__ == "__main__":
    slugs = sys.argv[1:] or sorted(p.name for p in IMAGES.iterdir() if p.is_dir())
    for s in slugs:
        make(s)
