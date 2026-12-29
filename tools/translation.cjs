#!/usr/bin/env node
// Japanese version workflow
//   node tools/translation.cjs status                  which recipes are translated / reviewed / out of date
//   node tools/translation.cjs export <slug>           writes translations/<slug>.en.json (the English strings to translate)
//   node tools/translation.cjs import <slug> <file>    checks a translated JSON file and writes assets/js/ja/<slug>.js (as a DRAFT)
//   node tools/translation.cjs approve <slug>          marks a draft as reviewed (publishes it on the next build)
const fs = require('fs'), path = require('path');
const L = require('./translation-lib.cjs');
const [cmd, slug, file] = process.argv.slice(2);
const recipes = L.loadRecipes();
const get = s => { const r = recipes.find(x => x.slug === s); if (!r) { console.error('No recipe with slug "' + s + '"'); process.exit(1); } return r; };
const jsFile = s => path.join(L.root, 'assets/js/ja', s + '.js');
function write(s, obj) {
  fs.mkdirSync(path.dirname(jsFile(s)), { recursive: true });
  fs.writeFileSync(jsFile(s), `/* Japanese translation of ${s}. Edit with: node tools/translation.cjs import|approve. */\nwindow.MIDNIGHT_JA=window.MIDNIGHT_JA||{};\nwindow.MIDNIGHT_JA[${JSON.stringify(s)}]=${JSON.stringify(obj, null, 1)};\n`);
}
if (cmd === 'status') {
  const tr = L.loadTranslations();
  for (const x of L.status(recipes, tr)) console.log(x.slug.padEnd(42), x.state);
} else if (cmd === 'export') {
  const r = get(slug), t = L.translatable(r);
  fs.mkdirSync(path.join(L.root, 'translations'), { recursive: true });
  const out = path.join(L.root, 'translations', slug + '.en.json');
  fs.writeFileSync(out, JSON.stringify(t, null, 1) + '\n');
  console.log('wrote', path.relative(L.root, out), '- translate every value (keep {{...}} and ** exactly as they are), then:\n  node tools/translation.cjs import ' + slug + ' <your file>.json');
} else if (cmd === 'import') {
  const r = get(slug), en = L.translatable(r);
  const ja = JSON.parse(fs.readFileSync(file, 'utf8'));
  const problems = L.validate(en, ja);
  if (problems.length) { console.error('Not imported - fix these first:\n  ' + problems.join('\n  ')); process.exit(1); }
  write(slug, Object.assign({ reviewed: false, sourceHash: L.hashOf(en) }, ja));
  console.log('imported', slug, '(draft). Open /ja/recipes/' + slug + '/ after the next build, then run: node tools/translation.cjs approve ' + slug);
} else if (cmd === 'approve') {
  const r = get(slug), tr = L.loadTranslations()[slug];
  if (!tr) { console.error('No translation for', slug); process.exit(1); }
  if (tr.sourceHash !== L.hashOf(L.translatable(r))) { console.error('The English text changed after this translation was made. Re-export and re-translate first.'); process.exit(1); }
  const problems = L.validate(L.translatable(r), tr); if (problems.length) { console.error('Problems:\n  ' + problems.join('\n  ')); process.exit(1); }
  tr.reviewed = true; write(slug, tr); console.log('approved', slug);
} else console.log('usage: node tools/translation.cjs status | export <slug> | import <slug> <file.json> | approve <slug>');
