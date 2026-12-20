// Read-only probe: contract reward (gold, quest XP) per obligation kind at F, E and beyond (A0 .324 contractReward).
import { readFileSync } from 'node:fs';
import path from 'node:path';
const ROOT = '/home/user/Claude-AI-RPG-Game/avereth-engine';
const { loadContentPack } = await import(path.join(ROOT, 'src/content.js'));
const { contractReward } = await import(path.join(ROOT, 'src/v4/quests/core.js'));
const content = await loadContentPack(async (p) => JSON.parse(readFileSync(path.join(ROOT, 'content', p), 'utf8')));
const kinds = {
  'hunt x1 ring0': [{ block: 'DEFEAT', qty: 1, site: { ring: 0 } }],
  'hunt pack ring2': [{ block: 'DEFEAT', qty: 3, pop: { group: [3, 5], site: { ring: 2 } } }],
  'capture ring0': [{ block: 'BRING', animal: true, site: { ring: 0 } }],
  'drive ring0': [{ block: 'DRIVE', site: { ring: 0 } }],
  'clear floor': [{ block: 'CLEAR' }],
  'bounty (TARGET)': [{ block: 'TARGET' }],
  'rescue/guard/escort/... (other)': [{ block: 'REACH' }],
};
console.log('pay schedule:', content.rules.fe.board.pay);
const levels = [3, 7, 11, 14, 15, 17, 21, 25, 29, 30, 45, 60];
console.log('kind | ' + levels.map(l => 'L' + l).join(' | '));
for (const [k, parts] of Object.entries(kinds)) {
  const row = levels.map(l => { const r = contractReward(content, { level: l, qtype: 'standard', scope: 0.5, parts }); return `${r.pay_gold}g/${r.xp}xp`; });
  console.log(`${k} | ${row.join(' | ')}`);
}
