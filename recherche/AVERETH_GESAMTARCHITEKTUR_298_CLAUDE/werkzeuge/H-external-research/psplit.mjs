import { readFileSync, writeFileSync } from 'node:fs';
const base = '/home/user/a0/avereth-engine/';
const { loadContentPack } = await import(base + 'src/content.js');
const { plannerSystem } = await import(base + 'src/v4/planner.js');
const content = await loadContentPack(async (n) => JSON.parse(readFileSync(base + 'content/' + n, 'utf8')));
const ps = plannerSystem(content.commandVocab, { fight: false, privateQuests: false, ruleset: 2 });
writeFileSync('planner_system_story.txt', ps);
// classify bullet lines by topic keywords
const lines = ps.split('\n');
const topics = { trade: /\b(buy|sell|price|gold|coin|offer|pay|trade|merchant|money|haggl|purchase|goods|max_gold|agreed_gold)\b/i, travel: /\b(go|travel|journey|route|gate|destination|move|band)\b/i, quest: /\b(quest|guild|board|contract|turn_in|register)\b/i, combat: /\b(attack|fight|combat|flee|surrender|weapon|skill)\b/i };
const cnt = {}; const chars = {};
for (const l of lines) { let hit = 'other'; for (const [k, re] of Object.entries(topics)) if (re.test(l)) { hit = k; break; } cnt[hit] = (cnt[hit] || 0) + 1; chars[hit] = (chars[hit] || 0) + l.length; }
console.log(JSON.stringify({ cnt, chars, total: ps.length }));
