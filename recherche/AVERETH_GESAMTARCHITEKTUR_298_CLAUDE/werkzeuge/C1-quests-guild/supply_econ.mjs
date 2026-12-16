const A = '/home/user/a0/avereth-engine';
const { loadProductContent } = await import(A + '/tests/helpers.js');
const { contractReward } = await import(A + '/src/v4/quests/core.js');
const content = await loadProductContent();
for (const [rank, level, qty] of [['Novice', 2, 3], ['Proven', 15, 12]]) {
  const r = contractReward(content, { level, qtype: 'minor', scope: 0.3 });
  console.log(rank, 'SUPPLY', qty, 'rations → pay', r.pay_gold, 'gold, xp', r.xp, '| per ration', (r.pay_gold / qty).toFixed(1), 'gold');
}
// compare: a hunt of comparable rank
for (const [rank, level, qtype, scope] of [['Novice', 1, 'minor', 0], ['Novice', 4, 'standard', 0.5], ['Proven', 15, 'standard', 0.5], ['Proven', 20, 'standard', 0.5]]) {
  const r = contractReward(content, { level, qtype, scope });
  console.log(rank, 'L' + level, qtype, scope, '→', r.pay_gold, 'gold,', r.xp, 'xp');
}
// value guide of food/consumables in content, if any
const gear = content.gear || {};
const s = JSON.stringify(content.rules).match(/ration[^"]*"[^}]{0,120}/gi);
console.log('rules mention ration:', s ? s.slice(0, 3) : 'none');
