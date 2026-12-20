// Probe P7: the reward rule beyond E (content/rules.json guild.reward.pay_bands ends at level 29).
import { loadProductContent } from '/home/user/Claude-AI-RPG-Game/avereth-engine/tests/helpers.js';
import { contractReward } from '/home/user/Claude-AI-RPG-Game/avereth-engine/src/v4/quests/core.js';
const content = await loadProductContent();
const hunt = { block: 'DEFEAT', qty: 1, pop: { site: { ring: 1 }, group: [1, 1] } };
console.log('level · Gold (Jagd, scope 0) · Gold (scope 1) · Quest-XP standard · XP bis nächstes Level · Gold je XP-Level');
for (const lv of [1, 5, 10, 14, 15, 20, 25, 29, 30, 45, 60, 75, 90, 104]) {
  const a = contractReward(content, { level: lv, qtype: 'minor', scope: 0, parts: [hunt] });
  const b = contractReward(content, { level: lv, qtype: 'standard', scope: 1, parts: [hunt] });
  console.log(lv, a.pay_gold, b.pay_gold, b.xp, lv * 100);
}
