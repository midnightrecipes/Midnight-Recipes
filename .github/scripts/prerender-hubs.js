// Writes a static, crawlable "theme" page for every course / cuisine / source that has at least HUB_MIN recipes:
//   collections/<type>-<name>/index.html   e.g. collections/cuisine-american/
// The list, links and intro sentence come from app.js itself (category() / hubInfo()), so they match what visitors see.
// Themes with fewer recipes keep using the noindex pages/cuisine.html?value=... style pages.
const fs = require('fs'), path = require('path'), vm = require('vm');
const root = path.resolve(__dirname, '..', '..');
const read = p => fs.readFileSync(path.join(root, p), 'utf8');
const SITE = 'https://midnightrecipes.com', NAME = 'MIDNIGHT RECIPES';
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

const data = { window: {} }; vm.createContext(data);
vm.runInContext(read('assets/js/data.js'), data);
let manifest = {}; try { manifest = JSON.parse(read('assets/js/image-manifest.json')); } catch (e) {}
const appSrc = read('assets/js/app.js');
const tail = /\ninit\(\);\s*\}\)\(\);\s*$/;
if (!tail.test(appSrc)) throw new Error('app.js no longer ends with "init(); })();" - update prerender-hubs.js');
const PAGE = { course: 'meal', cuisine: 'cuisine', source: 'source' };

function loadApp(pageName, value) {
  const appEl = { innerHTML: '' };
  const el = () => ({ dataset: {}, style: {}, classList: { add() {}, remove() {}, toggle() {} }, setAttribute() {}, appendChild() {}, remove() {} });
  const doc = { body: { dataset: { depth: '2', page: pageName, value: value || '' } }, head: { appendChild() {} },
    getElementById: id => (id === 'app' ? appEl : null), querySelector: () => null, querySelectorAll: () => [], addEventListener() {}, createElement: () => el() };
  const ctx = { window: data.window, document: doc, location: { search: '', pathname: '/' }, URLSearchParams, localStorage: { getItem: () => null, setItem() {} },
    navigator: {}, console, setTimeout, fetch: () => Promise.reject(new Error('no network in sandbox')) };
  vm.createContext(ctx);
  vm.runInContext(appSrc.replace(tail, '\nwindow.__hub={category,hubList,hubInfo,setManifest:m=>{imageManifest=m}};\n})();'), ctx);
  ctx.window.__hub.setManifest(manifest);
  return { mr: ctx.window.__hub, appEl };
}

const hubs = loadApp('prerender', '').mr.hubList();
const outRoot = path.join(root, 'collections');
const keep = new Set();
for (const h of hubs) {
  const { mr, appEl } = loadApp(PAGE[h.type], h.value);
  try { mr.category(); } catch (e) { /* the list is drawn before the click handlers that need a real browser */ }
  if (appEl.innerHTML.length < 200) throw new Error('hub page rendered empty: ' + h.slug);
  const info = mr.hubInfo(h.type, h.value, h.list);
  const url = `${SITE}/collections/${h.slug}/`;
  const first = h.list[0] && h.list[0].slug;
  const og = first && manifest[first] && manifest[first].og, ogSize = first && manifest[first] && manifest[first].ogSize;
  const img = og ? `${SITE}/${og}` : `${SITE}/images/og-default.jpg`;
  const title = `${info.title} | ${NAME}`;
  const ld = JSON.stringify({ '@context': 'https://schema.org', '@graph': [
    { '@type': 'CollectionPage', name: info.title, description: info.sub, url, mainEntity: { '@type': 'ItemList', numberOfItems: h.list.length,
      itemListElement: h.list.map((r, i) => ({ '@type': 'ListItem', position: i + 1, url: `${SITE}/recipes/${r.slug}/` })) } },
    { '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE}/` },
      { '@type': 'ListItem', position: 2, name: 'Recipes', item: `${SITE}/recipes/index.html` },
      { '@type': 'ListItem', position: 3, name: info.title }] }] }).replace(/</g, '\\u003c');
  const html = `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="google-adsense-account" content="ca-pub-7114534041155445">
<title>${esc(title)}</title><meta name="description" content="${esc(info.sub)}"><meta name="theme-color" content="#BCC8CC">
<link rel="canonical" href="${url}"><link rel="icon" href="/favicon.png" type="image/png"><link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png"><link rel="manifest" href="/manifest.webmanifest">
<meta property="og:type" content="website"><meta property="og:site_name" content="${NAME}"><meta property="og:title" content="${esc(title)}"><meta property="og:description" content="${esc(info.sub)}"><meta property="og:url" content="${url}"><meta property="og:image" content="${esc(img)}">${og && ogSize ? `<meta property="og:image:width" content="${ogSize[0]}"><meta property="og:image:height" content="${ogSize[1]}">` : ''}
<meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="${esc(img)}">
<link rel="preload" href="/assets/fonts/cutie-queues.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="../../assets/css/style.css"><noscript><style>#app[data-prerender]{visibility:visible!important}.site-footer{visibility:visible!important}</style></noscript>
<script type="application/ld+json" id="hub-jsonld">${ld}</script></head>
<body data-depth="2" data-page="${PAGE[h.type]}" data-value="${esc(h.value)}"><script src="../../assets/js/shell.js"></script>
<main class="page" id="app" data-prerender>${appEl.innerHTML}</main>
<script src="../../assets/js/recipes-index.js"></script><script src="../../assets/js/app.js"></script><script src="../../assets/js/privacy-consent.js"></script></body></html>
`;
  const dir = path.join(outRoot, h.slug); fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, 'index.html'), html); keep.add(h.slug);
}
// remove theme pages that no longer qualify
if (fs.existsSync(outRoot)) for (const d of fs.readdirSync(outRoot)) if (!keep.has(d) && fs.statSync(path.join(outRoot, d)).isDirectory()) fs.rmSync(path.join(outRoot, d), { recursive: true });
console.log(`prerendered ${keep.size} theme pages: ${[...keep].join(', ')}`);
