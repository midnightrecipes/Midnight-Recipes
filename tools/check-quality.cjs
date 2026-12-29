#!/usr/bin/env node
// Publishing quality gate. Reads the generated pages (recipes/*/index.html etc.) and data.js and reports problems that hurt
// SEO, accessibility or readers. ERRORS fail the check (exit 1); WARNINGS are advice.
//   node tools/check-quality.cjs
// Run it after the prerender scripts (GitHub Actions does this on every push).
const fs = require('fs'), path = require('path'), vm = require('vm');
const root = path.resolve(__dirname, '..');
const read = f => fs.readFileSync(path.join(root, f), 'utf8');
const exists = f => fs.existsSync(path.join(root, f));
const errors = [], warnings = [];
const E = (where, msg) => errors.push(`${where}: ${msg}`), W = (where, msg) => warnings.push(`${where}: ${msg}`);

const ctx = { window: {} }; vm.createContext(ctx);
vm.runInContext(read('assets/js/data.js'), ctx);
const recipes = ctx.window.MIDNIGHT_RECIPES || [];
const manifest = exists('assets/js/image-manifest.json') ? JSON.parse(read('assets/js/image-manifest.json')) : {};
const unesc = s => String(s).replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#39;/g, "'");
const titles = new Map(), descs = new Map();

for (const r of recipes) {
  const f = `recipes/${r.slug}/index.html`, id = r.slug;
  if (!exists(f)) { E(id, `${f} is missing - run the prerender scripts`); continue; }
  const h = read(f);
  const title = unesc((h.match(/<title>([\s\S]*?)<\/title>/) || [])[1] || '');
  const desc = unesc((h.match(/<meta name="description" content="([^"]*)"/) || [])[1] || '');
  // --- head ---
  if (!title) E(id, 'no <title>'); else { if (title.length > 65) W(id, `title is ${title.length} characters (aim for 60 or fewer): "${title}"`); titles.set(title, [...(titles.get(title) || []), id]); }
  if (!desc) E(id, 'no meta description'); else { if (desc.length > 160) W(id, `description is ${desc.length} characters (aim for 120-160)`); if (desc.length < 70) W(id, `description is only ${desc.length} characters`); descs.set(desc, [...(descs.get(desc) || []), id]); }
  if (!new RegExp(`<link rel="canonical" href="https://[^"]+/recipes/${r.slug}/">`).test(h)) E(id, 'canonical link missing or wrong');
  if (!/<meta property="og:image" content="https:\/\/[^"]+">/.test(h)) E(id, 'og:image missing');
  // --- headings ---
  const levels = [...h.matchAll(/<h([1-6])[\s>]/g)].map(m => +m[1]);
  if (levels.filter(l => l === 1).length !== 1) E(id, `page has ${levels.filter(l => l === 1).length} <h1> (should be exactly 1)`);
  for (let i = 1; i < levels.length; i++) if (levels[i] - levels[i - 1] > 1) { W(id, `heading level jumps from h${levels[i - 1]} to h${levels[i]}`); break; }
  // --- images ---
  const imgs = [...h.matchAll(/<img\b[^>]*>/g)].map(m => m[0]);
  if (!imgs.length) E(id, 'no <img> in the static HTML');
  imgs.forEach(t => { if (!/\salt=/.test(t)) E(id, `<img> without alt: ${t.slice(0, 80)}`); });
  // --- placeholders that should never reach a reader ---
  const visibleText = h.replace(/<script[\s\S]*?<\/script>/g, '').replace(/<(?:[^>"']|"[^"]*"|'[^']*')*>/g, ' ');   // text readers see (attribute values such as onerror="...=>..." are not text)
  if (/\{\{|\}\}|\bundefined\b|\bNaN\b|\[object /.test(visibleText)) E(id, 'unresolved placeholder (e.g. {{...}}, undefined, NaN) in the page text');
  // --- structured data ---
  const ldm = h.match(/<script type="application\/ld\+json" id="recipe-jsonld">([\s\S]*?)<\/script>/);
  if (!ldm) E(id, 'Recipe JSON-LD missing');
  else {
    let ld; try { ld = JSON.parse(ldm[1]); } catch (e) { E(id, 'JSON-LD is not valid JSON'); }
    if (ld) {
      const g = ld['@graph'] || [ld], rec = g.find(o => o['@type'] === 'Recipe'), bc = g.find(o => o['@type'] === 'BreadcrumbList');
      if (!rec) E(id, 'no Recipe in the JSON-LD'); else {
        if (!rec.name) E(id, 'Recipe.name missing'); if (!rec.image || !rec.image.length) E(id, 'Recipe.image missing');
        for (const k of ['description', 'recipeIngredient', 'recipeInstructions', 'prepTime', 'totalTime', 'recipeYield']) if (!rec[k] || (Array.isArray(rec[k]) && !rec[k].length)) W(id, `Recipe.${k} is empty`);
        const visible = (h.match(/class="ingredient-check"/g) || []).length;
        if (visible && rec.recipeIngredient && visible !== rec.recipeIngredient.length) W(id, `${visible} ingredients on the page but ${rec.recipeIngredient.length} in the structured data`);
      }
      if (!bc) W(id, 'BreadcrumbList missing');
    }
  }
  // --- data-level advice ---
  if (!r.heroImageAlt) W(id, 'no heroImageAlt');
  if (!r.isUsuals && manifest[r.slug] && manifest[r.slug].recipe && !r.recipeImageAlt) W(id, 'recipe.jpg exists but recipeImageAlt is empty');
  (r.steps || []).forEach((s, i) => { const n = (s.stepImages || []).length, a = (s.stepImageAlts || []).filter(Boolean).length; if (n && a < n) W(id, `step ${s.number || i + 1}: ${n} photo(s) but ${a} alt text(s)`); });
  // --- internal links in the static page must exist ---
  for (const m of h.matchAll(/(?:href|src)="((?:\.\.\/)+[^"#?]*)"/g)) {
    const target = path.normalize(path.join(path.dirname(f), m[1]));
    if (!fs.existsSync(path.join(root, target)) && !fs.existsSync(path.join(root, target, 'index.html'))) { E(id, `link/file not found: ${m[1]}`); break; }
  }
}
for (const [t, ids] of titles) if (ids.length > 1) E('titles', `same <title> on ${ids.join(', ')}`);
for (const [d, ids] of descs) if (ids.length > 1) E('descriptions', `same description on ${ids.join(', ')}`);
// ---- theme (collection) pages ----
const collDir = path.join(root, 'collections'), hubs = exists('collections') ? fs.readdirSync(collDir).filter(d => exists(`collections/${d}/index.html`)) : [];
for (const d of hubs) {
  const f = `collections/${d}/index.html`, h = read(f), id = f;
  const title = unesc((h.match(/<title>([\s\S]*?)<\/title>/) || [])[1] || ''), desc = unesc((h.match(/<meta name="description" content="([^"]*)"/) || [])[1] || '');
  if (!title) E(id, 'no <title>'); else { if (title.length > 65) W(id, `title is ${title.length} characters`); titles.set(title, [...(titles.get(title) || []), id]); }
  if (!desc) E(id, 'no meta description'); else { if (desc.length > 160) W(id, `description is ${desc.length} characters (aim for 120-160)`); descs.set(desc, [...(descs.get(desc) || []), id]); }
  if (/name="robots"[^>]*noindex/i.test(h)) E(id, 'theme page is marked noindex');
  if (!h.includes(`<link rel="canonical" href="https://`) || !h.includes(`/collections/${d}/">`)) E(id, 'canonical link missing or wrong');
  const lv = [...h.matchAll(/<h([1-6])[\s>]/g)].map(m => +m[1]);
  if (lv.filter(l => l === 1).length !== 1) E(id, `page has ${lv.filter(l => l === 1).length} <h1> (should be exactly 1)`);
  for (let i = 1; i < lv.length; i++) if (lv[i] - lv[i - 1] > 1) { W(id, `heading level jumps from h${lv[i - 1]} to h${lv[i]}`); break; }
  const cards = (h.match(/<article class="[^"]*\bcard\b/g) || []).length;
  if (cards < 3) E(id, `only ${cards} recipe card(s) - a theme page needs at least 3`);
  const imgs = [...h.matchAll(/<img\b[^>]*>/g)].map(m => m[0]); imgs.forEach(t => { if (!/\salt=/.test(t)) E(id, `<img> without alt: ${t.slice(0, 80)}`); });
  const m = h.match(/<script type="application\/ld\+json" id="hub-jsonld">([\s\S]*?)<\/script>/); if (!m) E(id, 'structured data missing'); else { try { JSON.parse(m[1]); } catch (e) { E(id, 'JSON-LD is not valid JSON'); } }
  for (const mm of h.matchAll(/(?:href|src)="((?:\.\.\/)+[^"#?]*)"/g)) { const target = path.normalize(path.join(path.dirname(f), mm[1])); if (!fs.existsSync(path.join(root, target)) && !fs.existsSync(path.join(root, target, 'index.html'))) { E(id, `link/file not found: ${mm[1]}`); break; } }
}
// ---- Japanese pages ----
const TL = require('./translation-lib.cjs');
const jaStatus = TL.status(recipes, TL.loadTranslations()), jaTr = TL.loadTranslations();
for (const st of jaStatus) {
  if (st.state === 'not translated') continue;
  const id = `ja/recipes/${st.slug}`, f = `${id}/index.html`, r = recipes.find(x => x.slug === st.slug);
  if (!exists(f)) { E(id, 'Japanese page missing - run .github/scripts/prerender-ja.js'); continue; }
  const h = read(f), en = exists(`recipes/${st.slug}/index.html`) ? read(`recipes/${st.slug}/index.html`) : '';
  if (!/<html lang="ja">/.test(h)) E(id, '<html lang="ja"> missing');
  if (!new RegExp(`<link rel="canonical" href="https://[^"]+/ja/recipes/${st.slug}/">`).test(h)) E(id, 'canonical link missing or wrong');
  const lv = [...h.matchAll(/<h([1-6])[\s>]/g)].map(m => +m[1]);
  if (lv.filter(l => l === 1).length !== 1) E(id, `page has ${lv.filter(l => l === 1).length} <h1> (should be exactly 1)`);
  for (const t of [...h.matchAll(/<img\b[^>]*>/g)].map(m => m[0])) if (!/\salt=/.test(t)) { E(id, `<img> without alt: ${t.slice(0, 60)}`); break; }
  const vis = h.replace(/<script[\s\S]*?<\/script>/g, '').replace(/<(?:[^>"']|"[^"]*"|'[^']*')*>/g, ' ');
  if (/\{\{|\}\}|\bundefined\b|\bNaN\b/.test(vis)) E(id, 'unresolved placeholder in the page text');
  const kana = (vis.match(/[぀-ヿ一-鿿]/g) || []).length, latin = (vis.match(/[A-Za-z]{4,}/g) || []).length;
  if (kana < 200) W(id, `only ${kana} Japanese characters on the page - is the translation complete?`);
  if (st.state.startsWith('STALE')) W(id, 'the English text changed after this translation was made - re-translate (node tools/translation.cjs export ' + st.slug + ')');
  const tr = jaTr[st.slug], probs = TL.validate(TL.translatable(r), tr || {});
  if (tr && st.fresh) probs.forEach(p => E(id, 'translation problem: ' + p));
  const noindex = /name="robots"[^>]*noindex/i.test(h);
  if (st.live) {
    if (noindex) E(id, 'published translation is marked noindex');
    if (!h.includes('hreflang="en"') || !h.includes('hreflang="ja"')) E(id, 'hreflang pair missing');
    if (!en.includes(`hreflang="ja" href="https://`) ) E(`recipes/${st.slug}`, 'English page has no hreflang link to the Japanese page');
    if (exists('sitemap.xml') && !read('sitemap.xml').includes(`/ja/recipes/${st.slug}/`)) E(id, 'published page is not in sitemap.xml');
    if (!/lang-switch/.test(en)) W(`recipes/${st.slug}`, 'English page has no language switch');
  } else {
    if (!noindex) E(id, 'draft/stale translation must be noindex');
    if (exists('sitemap.xml') && read('sitemap.xml').includes(`/ja/recipes/${st.slug}/`)) E(id, 'draft translation is listed in sitemap.xml');
    if (en.includes('hreflang="ja"')) E(`recipes/${st.slug}`, 'English page links to an unpublished translation');
  }
}
// sitemap must list every recipe
if (exists('sitemap.xml')) { const sm = read('sitemap.xml'); recipes.forEach(r => { if (!sm.includes(`/recipes/${r.slug}/`)) E(r.slug, 'not listed in sitemap.xml'); }); hubs.forEach(d => { if (!sm.includes(`/collections/${d}/`)) E(`collections/${d}`, 'not listed in sitemap.xml'); }); } else E('sitemap.xml', 'missing');

console.log(`Quality check: ${recipes.length} recipes + ${hubs.length} theme pages + ${jaStatus.filter(x => x.state !== 'not translated').length} Japanese page(s) - ${errors.length} error(s), ${warnings.length} warning(s)`);
if (errors.length) { console.log('\nERRORS'); errors.forEach(x => console.log('  x ' + x)); }
if (warnings.length) { console.log('\nWARNINGS'); warnings.forEach(x => console.log('  - ' + x)); }
process.exit(errors.length ? 1 : 0);
