// Builds sitemap.xml and robots.txt from assets/js/data.js.
// Site address: SITE_URL env var, else the CNAME file (custom domain), else the default below.
const DEFAULT_SITE_URL = 'https://midnightrecipes.com/';
const fs = require('fs'), path = require('path'), vm = require('vm');
const root = path.resolve(__dirname, '..', '..');
let base = process.env.SITE_URL || '';
const cname = path.join(root, 'CNAME');
if (!base && fs.existsSync(cname)) base = 'https://' + fs.readFileSync(cname, 'utf8').trim() + '/';
if (!base) base = DEFAULT_SITE_URL;
if (!base.endsWith('/')) base += '/';

const ctx = { window: {} };
vm.createContext(ctx);
vm.runInContext(fs.readFileSync(path.join(root, 'assets/js/data.js'), 'utf8'), ctx);
const recipes = ctx.window.MIDNIGHT_RECIPES || [];
const TL = require('../../tools/translation-lib.cjs');
const jaLive = new Set(TL.status(recipes, TL.loadTranslations()).filter(x => x.live).map(x => x.slug));

const urls = [
  { loc: base },
  { loc: base + 'recipes/index.html' },
  { loc: base + 'pages/usuals.html' },
  { loc: base + 'pages/about.html' },
  { loc: base + 'pages/contact.html' },
];
for (const r of recipes) {
  if (!r.slug) continue;
  const en = base + 'recipes/' + r.slug + '/', ja = base + 'ja/recipes/' + r.slug + '/';
  const alts = jaLive.has(r.slug) ? [['en', en], ['ja', ja], ['x-default', en]] : [];
  urls.push({ loc: en, lastmod: r.dateAdded, alts });
  if (jaLive.has(r.slug)) urls.push({ loc: ja, lastmod: r.dateAdded, alts });
}
// theme pages written by prerender-hubs.js (collections/<type>-<name>/); lastmod = newest recipe date in that theme is not known here, so none is given
const collDir = path.join(__dirname, '..', '..', 'collections');
if (fs.existsSync(collDir)) for (const d of fs.readdirSync(collDir).sort()) if (fs.existsSync(path.join(collDir, d, 'index.html'))) urls.push({ loc: base + 'collections/' + d + '/' });
const xml = '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n' +
  urls.map(u => `  <url><loc>${u.loc}</loc>${u.lastmod ? `<lastmod>${u.lastmod}</lastmod>` : ''}${(u.alts || []).map(([l, h]) => `<xhtml:link rel="alternate" hreflang="${l}" href="${h}"/>`).join('')}</url>`).join('\n') + '\n</urlset>\n';
fs.writeFileSync(path.join(root, 'sitemap.xml'), xml);
fs.writeFileSync(path.join(root, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${base}sitemap.xml\n`);
console.log(`sitemap.xml: ${urls.length} urls (${base})`);
