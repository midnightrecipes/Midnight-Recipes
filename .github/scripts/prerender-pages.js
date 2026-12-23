// Puts the real, styled page content (home, all recipes, about, contact, usuals) and a real footer
// into the HTML files, so crawlers that do not run JavaScript (AdSense review, social/Pinterest bots)
// see full text and links. The markup is produced by app.js itself, so users see no change:
// when app.js runs it renders the same thing again.
const fs = require('fs'), path = require('path'), vm = require('vm');
const root = path.resolve(__dirname, '..', '..');
const read = p => fs.readFileSync(path.join(root, p), 'utf8');
const data = { window: {} };
vm.createContext(data);
vm.runInContext(read('assets/js/data.js'), data);
let manifest = {};
try { manifest = JSON.parse(read('assets/js/image-manifest.json')); } catch (e) {}
const appSrc = read('assets/js/app.js');
const tail = /\ninit\(\);\s*\}\)\(\);\s*$/;
if (!tail.test(appSrc)) throw new Error('app.js no longer ends with "init(); })();"');
const hooked = appSrc.replace(tail, '\nwindow.__mr={top,all,about,contact,usuals,setManifest:m=>{imageManifest=m}};\n})();');

const el = () => new Proxy(function () {}, { get: (t, k) => k === 'dataset' ? {} : k === 'style' ? {} : k === Symbol.iterator ? function* () {} : el(), set: () => true, apply: () => el() });
function render(page, depth, fn) {
  let html = '';
  const app = new Proxy({ dataset: {}, style: {}, classList: { add() {}, remove() {}, toggle() {}, contains: () => false } },
    { get: (t, k) => k === 'innerHTML' ? html : k in t ? t[k] : (k === Symbol.iterator ? function* () {} : el()), set: (t, k, v) => { if (k === 'innerHTML') html = String(v); else t[k] = v; return true } });
  const doc = { body: { dataset: { depth: String(depth), page }, classList: { add() {} } }, head: { appendChild() {} }, documentElement: el(),
    getElementById: id => id === 'app' ? app : el(), querySelector: () => null, querySelectorAll: () => [], addEventListener() {}, createElement: () => el() };
  const ctx = { window: data.window, document: doc, location: { search: '', pathname: '/' }, URLSearchParams,
    localStorage: { getItem: () => null, setItem() {} }, navigator: {}, console, setTimeout, fetch: () => Promise.reject(new Error('sandbox')) };
  vm.createContext(ctx);
  vm.runInContext(hooked, ctx);
  ctx.window.__mr.setManifest(manifest);
  ctx.window.__mr[fn]();
  return html;
}

// real footer, taken from shell.js so the two never drift apart
const fm = read('assets/js/shell.js').match(/insertAdjacentHTML\('beforeend',('<footer[\s\S]*?<\/footer>')\)/);
if (!fm) throw new Error('footer template not found in shell.js');
const footerFor = depth => new Function('root', 'return ' + fm[1])('../'.repeat(depth)).replace(/ js-footer/, '');
const FOOT = /<footer class="site-footer"[\s\S]*?<\/footer>/;

function inject(file, depth, html) {
  let t = read(file);
  const main = /<main class="page" id="app"[^>]*>[\s\S]*?<\/main>/;
  if (html !== null) { if (!main.test(t)) { console.warn('no <main id="app"> in', file); return false; } t = t.replace(main, () => `<main class="page" id="app">${html}</main>`); }
  t = t.replace(FOOT, '');
  t = t.replace('</main>', () => '</main>' + footerFor(depth));
  fs.writeFileSync(path.join(root, file), t);
  return true;
}


// ItemList JSON-LD for the All Recipes page: lists exactly the recipes the page shows (taken from its own rendered HTML)
function addItemList(file, html) {
  const slugs = [...new Set([...html.matchAll(/recipes\/([a-z0-9-]+)\//g)].map(m => m[1]))];
  if (!slugs.length) return;
  const ld = { '@context': 'https://schema.org', '@type': 'ItemList', itemListElement: slugs.map((slug, i) => ({ '@type': 'ListItem', position: i + 1, url: `https://midnightrecipes.com/recipes/${slug}/` })) };
  const tag = `<script type="application/ld+json" id="itemlist-jsonld">${JSON.stringify(ld)}</script>\n`;
  let t = read(file).replace(/<script type="application\/ld\+json" id="itemlist-jsonld">[\s\S]*?<\/script>\n?/, '');
  t = t.replace('</head>', () => tag + '</head>');
  fs.writeFileSync(path.join(root, file), t);
}

const PAGES = [['index.html', 'home', 0, 'top'], ['recipes/index.html', 'all', 1, 'all'], ['pages/about.html', 'about', 1, 'about'], ['pages/contact.html', 'contact', 1, 'contact'], ['pages/usuals.html', 'usuals', 1, 'usuals']];
for (const [file, page, depth, fn] of PAGES) {
  try { const html = render(page, depth, fn); if (html.length < 200) throw new Error('rendered only ' + html.length + ' chars'); inject(file, depth, html); if (file === 'recipes/index.html') addItemList(file, html); console.log('prerendered', file, '(' + html.length + ' chars)'); }
  catch (e) { console.warn('SKIPPED', file, '-', e.message); }
}
// every other page: real footer only (their content depends on the URL)
for (const f of fs.readdirSync(path.join(root, 'pages')).map(x => 'pages/' + x).filter(f => f.endsWith('.html') && !PAGES.some(p => p[0] === f))) inject(f, 1, null);
for (const d of fs.readdirSync(path.join(root, 'recipes'), { withFileTypes: true }).filter(d => d.isDirectory())) inject(`recipes/${d.name}/index.html`, 2, null);
console.log('footers updated');
