// Shared helpers for the Japanese version (used by tools/translation.cjs, the page generator and the quality check).
const fs = require('fs'), path = require('path'), vm = require('vm'), crypto = require('crypto');
const root = path.resolve(__dirname, '..');

function loadRecipes() {
  const ctx = { window: {} }; vm.createContext(ctx);
  vm.runInContext(fs.readFileSync(path.join(root, 'assets/js/data.js'), 'utf8'), ctx);
  return ctx.window.MIDNIGHT_RECIPES || [];
}
const isNum = s => /^[\d\s.,–—\-/]+$/.test(String(s).trim());

// Every English string a translator has to provide for one recipe. Numbers, units, photos, times and links are NOT in here:
// they always come from the English data, so the two languages cannot disagree about quantities.
function translatable(r) {
  const t = {};
  const put = (k, v) => { if (v !== undefined && v !== null && String(v).trim() !== '') t[k] = v; };
  put('title', r.title); put('description', r.description); put('dish', r.dish);
  put('heroImageAlt', r.heroImageAlt); put('recipeImageAlt', r.recipeImageAlt);
  put('story', r.story); put('storyQuote', r.storyQuote); put('usualIntro', r.usualIntro); put('foundInIntro', r.foundInIntro);
  const groups = [], items = [];
  for (const i of r.ingredients || []) {
    if (i.group !== undefined && i.item === undefined) { if (!groups.includes(i.group)) groups.push(i.group); }
    else if (i.item && !items.includes(i.item)) items.push(i.item);
  }
  if (groups.length) t.ingredientGroups = Object.fromEntries(groups.map(g => [g, g]));
  if (items.length) t.ingredientItems = Object.fromEntries(items.map(g => [g, g]));
  if (r.ingredientFile) t.ingredientFile = JSON.parse(JSON.stringify(r.ingredientFile));
  t.steps = (r.steps || []).map(s => {
    const o = { title: s.title || '', paragraphs: Array.isArray(s.paragraphs) ? s.paragraphs.slice() : [] };
    if (s.stepNote) o.stepNote = s.stepNote;
    if (s.stepImageAlts && s.stepImageAlts.length) o.stepImageAlts = s.stepImageAlts.slice();
    return o;
  });
  if (r.notes && r.notes.length) t.notes = JSON.parse(JSON.stringify(r.notes));
  if (r.finePrint) t.finePrint = Object.entries(r.finePrint).map(([k, v]) => [k, v]);
  const st = {}; if (r.stats) for (const k of ['serves', 'pan']) if (r.stats[k] && !isNum(r.stats[k])) st[k] = r.stats[k];
  if (Object.keys(st).length) t.stats = st;
  return t;
}
const hashOf = t => crypto.createHash('sha1').update(JSON.stringify(t)).digest('hex').slice(0, 12);

// All strings in a structure, in order (to compare English and Japanese shapes)
function leaves(o, out = [], p = '') {
  if (typeof o === 'string') out.push([p, o]);
  else if (Array.isArray(o)) o.forEach((x, i) => leaves(x, out, p + '[' + i + ']'));
  else if (o && typeof o === 'object') for (const k of Object.keys(o)) leaves(o[k], out, p + '.' + k);
  return out;
}
const tokensOf = s => (String(s).match(/\{\{[^}]*\}\}/g) || []).sort();
const boldCount = s => (String(s).match(/\*\*/g) || []).length;

// Compare a translation with the English strings. Returns a list of problems (empty = fine).
function validate(en, ja) {
  const problems = [];
  const a = leaves(en), b = leaves(ja).filter(([p]) => p !== '.sourceHash');   // sourceHash / reviewed are bookkeeping, not text
  const skip = p => /^\.(ingredientGroups|ingredientItems)\./.test(p);
  const ak = a.filter(([p]) => !skip(p)).map(([p]) => p), bk = b.filter(([p]) => !skip(p)).map(([p]) => p);
  for (const p of ak) if (!bk.includes(p)) problems.push('missing: ' + p);
  for (const p of bk) if (!ak.includes(p)) problems.push('unexpected: ' + p);
  const bm = Object.fromEntries(b);
  for (const [p, text] of a) {
    if (skip(p)) { if (!(p in bm)) problems.push('missing: ' + p); continue; }
    if (!(p in bm)) continue;
    const j = bm[p];
    if (String(j).trim() === '') problems.push('empty: ' + p);
    if (JSON.stringify(tokensOf(text)) !== JSON.stringify(tokensOf(j))) problems.push('{{...}} placeholders differ: ' + p);
    if (boldCount(text) !== boldCount(j)) problems.push('** bold markers differ: ' + p);
    const nums = s => (String(s).replace(/\{\{[^}]*\}\}/g, '').match(/\d+(?:[.,]\d+)?/g) || []).sort();
    if (p.startsWith('.steps') || p.startsWith('.finePrint') || p.startsWith('.notes')) {
      const miss = nums(text).filter(n => !nums(j).includes(n));
      if (miss.length) problems.push(`number(s) ${miss.join(', ')} from the English text not found: ${p}`);
    }
  }
  return problems;
}

function loadTranslations() {
  const dir = path.join(root, 'assets/js/ja');
  const out = {};
  if (!fs.existsSync(dir)) return out;
  for (const f of fs.readdirSync(dir).filter(f => f.endsWith('.js'))) {
    const ctx = { window: {} }; vm.createContext(ctx);
    vm.runInContext(fs.readFileSync(path.join(dir, f), 'utf8'), ctx);
    Object.assign(out, ctx.window.MIDNIGHT_JA || {});
  }
  return out;
}
// 'live' = reviewed by you AND still matches the current English text
function status(recipes, translations) {
  return recipes.map(r => {
    const t = translations[r.slug];
    const cur = hashOf(translatable(r));
    if (!t) return { slug: r.slug, state: 'not translated', live: false };
    const fresh = t.sourceHash === cur;
    return { slug: r.slug, state: !fresh ? 'STALE (English changed)' : t.reviewed ? 'reviewed - live' : 'draft - waiting for your review', live: fresh && !!t.reviewed, fresh, reviewed: !!t.reviewed };
  });
}
module.exports = { root, loadRecipes, translatable, hashOf, validate, loadTranslations, status, leaves };
