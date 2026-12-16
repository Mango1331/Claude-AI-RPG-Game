import { readFileSync } from 'node:fs';
const base = '/home/user/a0/avereth-engine/';
const { loadContentPack } = await import(base + 'src/content.js');
const { plannerSystem } = await import(base + 'src/v4/planner.js');
const { extractorSystem, worldVocab } = await import(base + 'src/v4/extract.js');
const content = await loadContentPack(async (n) => JSON.parse(readFileSync(base + 'content/' + n, 'utf8')));
const ps = plannerSystem(content.commandVocab, { fight: false, privateQuests: false, ruleset: 2 });
const pf = plannerSystem(content.commandVocab, { fight: true, privateQuests: false, ruleset: 2 });
let es = null;
try { es = extractorSystem(worldVocab(content.deltaVocab || content.vocab, { meta: { private_quests: false } })); } catch (e) { es = 'ERR ' + e.message; }
const stats = (s) => ({ chars: s.length, approx_tokens: Math.round(s.length / 4), bullet_lines: s.split('\n').filter((l) => /^\s*-\s/.test(l)).length, lines: s.split('\n').length });
console.log('planner story', JSON.stringify(stats(ps)));
console.log('planner fight', JSON.stringify(stats(pf)), 'shared prefix chars', [...ps].findIndex((ch, i) => pf[i] !== ch));
console.log('extractor', typeof es === 'string' ? JSON.stringify(stats(es)) : es);
console.log(Object.keys(content).join(','));
