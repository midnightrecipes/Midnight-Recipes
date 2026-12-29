// Writes the Japanese recipe pages: ja/recipes/<slug>/index.html
// A translation is only PUBLISHED (indexable, in sitemap.xml, linked from the English page) when it is marked reviewed AND still matches the
// current English text. Drafts are still written - so you can open and proofread them - but carry noindex and are not linked anywhere.
const fs = require('fs'), path = require('path'), vm = require('vm');
const T = require('../../tools/translation-lib.cjs');
const root = path.resolve(__dirname, '..', '..');
const read = p => fs.readFileSync(path.join(root, p), 'utf8');
const SITE = 'https://midnightrecipes.com', NAME = 'MIDNIGHT RECIPES';
const esc = s => String(s ?? '').replace(/[&<>"']/g, m => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m]));

const data = { window: {} }; vm.createContext(data);
vm.runInContext(read('assets/js/data.js'), data);
const recipes = data.window.MIDNIGHT_RECIPES || [];
let manifest = {}; try { manifest = JSON.parse(read('assets/js/image-manifest.json')); } catch (e) {}
const translations = T.loadTranslations();
const states = Object.fromEntries(T.status(recipes, translations).map(s => [s.slug, s]));
data.window.MIDNIGHT_JA = translations;
data.window.MIDNIGHT_JA_LIVE = Object.values(states).filter(s => s.live).map(s => s.slug);
vm.runInContext(read('assets/js/ja-ui.js'), data);

let jsonld = '';
const el = () => ({ dataset: {}, style: {}, classList: { add() {}, remove() {}, toggle() {} }, setAttribute() {}, appendChild() {}, remove() {} });
const doc = { documentElement: { lang: 'ja' }, body: { dataset: { depth: '3', page: 'prerender' } }, head: { appendChild(n) { if (n && n.type === 'application/ld+json') jsonld = n.textContent; } },
  getElementById: () => null, querySelector: () => null, querySelectorAll: () => [], addEventListener() {}, createElement: () => el() };
const ctx = { window: data.window, document: doc, location: { search: '', pathname: '/' }, URLSearchParams, localStorage: { getItem: () => null, setItem() {} }, navigator: {}, console, setTimeout,
  fetch: () => Promise.reject(new Error('no network in sandbox')) };
vm.createContext(ctx);
let app = read('assets/js/app.js');
const tail = /\ninit\(\);\s*\}\)\(\);\s*$/;
if (!tail.test(app)) throw new Error('app.js no longer ends with "init(); })();" - update prerender-ja.js');
app = app.replace(tail, '\nwindow.__mr={renderIngredients,recipeHtml,translateRecipe,addRecipeJsonLd,setManifest:m=>{imageManifest=m}};\n})();');
vm.runInContext(app, ctx);
const mr = ctx.window.__mr; mr.setManifest(manifest);
ctx.window.__recipeUnit = 'imperial'; ctx.window.__recipeScale = 1;

function ingredientListHtml(r) {
  const list = { innerHTML: '' }, saved = doc.getElementById;
  doc.getElementById = id => (id === 'ingredientsList' ? list : null);
  try { mr.renderIngredients(r, 1, 'imperial'); } catch (e) { console.warn('ingredient list failed for', r.slug, e.message); }
  doc.getElementById = saved; return list.innerHTML;
}

function pageFor(r0, tr, live) {
  const r = mr.translateRecipe(r0, tr), slug = r.slug;
  const url = `${SITE}/ja/recipes/${slug}/`, enUrl = `${SITE}/recipes/${slug}/`;
  const hero = (manifest[slug] && manifest[slug].hero) || '';
  const ogFile = (manifest[slug] && manifest[slug].og) || '', ogSize = (manifest[slug] && manifest[slug].ogSize) || null;
  const heroUrl = ogFile ? `${SITE}/${ogFile}` : hero ? `${SITE}/${hero}` : `${SITE}/images/og-default.jpg`;
  const title = `${r.titleJa} | ${NAME}`;
  const desc = String(r.description || r.titleJa).replace(/\s+/g, ' ').trim();
  jsonld = ''; mr.addRecipeJsonLd(r);
  const ld = (jsonld || '').replace(/</g, '\\u003c');
  const body = mr.recipeHtml(r).replace('<ul class="ing" id="ingredientsList"></ul>', () => `<ul class="ing" id="ingredientsList">${ingredientListHtml(r)}</ul>`);
  const alt = live ? `<link rel="alternate" hreflang="en" href="${enUrl}"><link rel="alternate" hreflang="ja" href="${url}"><link rel="alternate" hreflang="x-default" href="${enUrl}">` : '';
  return `<!doctype html><html lang="ja"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="google-adsense-account" content="ca-pub-7114534041155445">
${live ? '' : '<meta name="robots" content="noindex, nofollow">'}
<title>${esc(title)}</title><meta name="description" content="${esc(desc)}"><meta name="theme-color" content="#BCC8CC">
<link rel="canonical" href="${url}">${alt}<link rel="icon" href="/favicon.png" type="image/png"><link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png"><link rel="manifest" href="/manifest.webmanifest">
<meta property="og:type" content="article"><meta property="og:locale" content="ja_JP"><meta property="og:site_name" content="${NAME}"><meta property="og:title" content="${esc(title)}"><meta property="og:description" content="${esc(desc)}"><meta property="og:url" content="${url}"><meta property="og:image" content="${esc(heroUrl)}">${ogFile && ogSize ? `<meta property="og:image:width" content="${ogSize[0]}"><meta property="og:image:height" content="${ogSize[1]}">` : ''}
<meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="${esc(heroUrl)}">
${hero ? `<link rel="preload" as="image" href="/${esc(hero)}" fetchpriority="high">` : ''}
<link rel="preload" href="/assets/fonts/cutie-queues.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="../../../assets/css/style.css"><noscript><style>#app[data-prerender]{visibility:visible!important}.site-footer{visibility:visible!important}</style></noscript>
${ld ? `<script type="application/ld+json" id="recipe-jsonld">${ld}</script>` : ''}</head>
<body data-depth="3" data-page="recipe" data-slug="${esc(slug)}"><script src="../../../assets/js/shell.js"></script>
<main class="page" id="app" data-prerender>${body}</main>
<script src="../../../assets/js/recipes-index.js"></script><script src="../../../assets/js/recipes/${slug}.js"></script><script src="../../../assets/js/ja-ui.js"></script><script src="../../../assets/js/ja/${slug}.js"></script><script src="../../../assets/js/app.js"></script><script src="../../../assets/js/privacy-consent.js"></script></body></html>
`;
}

const outRoot = path.join(root, 'ja', 'recipes'), keep = new Set();
for (const r of recipes) {
  const tr = translations[r.slug]; if (!tr) continue;
  const st = states[r.slug];
  const dir = path.join(outRoot, r.slug); fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, 'index.html'), pageFor(r, tr, st.live)); keep.add(r.slug);
  console.log(`ja/recipes/${r.slug}/  ${st.state}`);
}
if (fs.existsSync(outRoot)) for (const d of fs.readdirSync(outRoot)) if (!keep.has(d)) fs.rmSync(path.join(outRoot, d), { recursive: true });
if (!keep.size && fs.existsSync(path.join(root, 'ja'))) fs.rmSync(path.join(root, 'ja'), { recursive: true });
console.log(`prerendered ${keep.size} Japanese page(s); ${data.window.MIDNIGHT_JA_LIVE.length} published`);
