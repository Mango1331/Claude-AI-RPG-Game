// User24 Gegenreview (Claude): Alarics Ort je Nachricht (nur Wechsel) und bekannte Wege vor M62.
// Aufruf: node ort_verlauf.mjs <avereth-engine 606540fb> <Runordner>
import fs from 'node:fs'; import path from 'node:path'; import {pathToFileURL} from 'node:url';
const [product, runDir] = process.argv.slice(2);
const load = n => import(pathToFileURL(path.resolve(product, n)));
const {foldChat} = await load('src/host.js');
const {knownRoutes} = await load('src/v4/known_routes.js');
const chat = fs.readFileSync(path.join(runDir, 'originals/chat.jsonl'), 'utf8').trim().split(/\r?\n/).slice(1).map(l => JSON.parse(l));
let last = null; const seq = [];
for (let i = 0; i < chat.length; i++) { const s = foldChat(chat, i + 1).state; if (s.scene?.at !== last) { seq.push([i, s.scene?.at]); last = s.scene?.at; } }
const s = foldChat(chat, 62).state;
console.log(JSON.stringify({orte: seq, knownRoutes_vor_M62: knownRoutes(s, Infinity)}, null, 1));
