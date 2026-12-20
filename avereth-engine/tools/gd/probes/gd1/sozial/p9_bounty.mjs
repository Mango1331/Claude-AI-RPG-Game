// Probe 9: a bounty for a delivered (yielded) outlaw, priced by the existing one reward rule (quests/core.js contractReward)
const E = '/home/user/Claude-AI-RPG-Game/avereth-engine';
const { loadProductContent } = await import(E + '/tests/helpers.js');
const { contractReward } = await import(E + '/src/v4/quests/core.js');
const c = await loadProductContent();
console.log('pay_bands', JSON.stringify(c.rules.guild.reward?.pay_bands));
for (const lv of [2, 4, 8, 12, 16, 24, 35, 50]) {
  const minor = contractReward(c, { level: lv, qtype: 'minor', scope: 0 });
  const std = contractReward(c, { level: lv, qtype: 'standard', scope: 0.5 });
  console.log(`outlaw L${lv}: minor/scope0 ${minor.pay_gold} gold, ${minor.xp} XP · standard/scope.5 ${std.pay_gold} gold, ${std.xp} XP`);
}
