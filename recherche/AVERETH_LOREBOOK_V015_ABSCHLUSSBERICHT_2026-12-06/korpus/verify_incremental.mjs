// Cross-check: fold_keys.mjs folds incrementally; recompute every row with a full fold from message 0 and compare keys.
import fs from 'node:fs'; import path from 'node:path'; import {pathToFileURL} from 'node:url';
const [product, chatPath, foldPath] = process.argv.slice(2);
const load = n => import(pathToFileURL(path.resolve(product, n)));
const {foldChat} = await load('src/host.js');
const {loreKeys} = await load('src/context.js');
const {loadProductContent} = await load('tests/helpers.js');
const content = await loadProductContent();
const chat = fs.readFileSync(chatPath, 'utf8').split(/\r?\n/).filter(Boolean).slice(1).map(l => JSON.parse(l));
const rows = JSON.parse(fs.readFileSync(foldPath, 'utf8')).rows;
let diff = 0;
for (const r of rows) { const k = loreKeys(foldChat(chat, r.u + 1).state, content); if (JSON.stringify(k) !== JSON.stringify(r.bridgeKeys)) { diff++; console.log('DIFF', r.p, k, r.bridgeKeys); } }
console.log(JSON.stringify({rows: rows.length, diff}));
