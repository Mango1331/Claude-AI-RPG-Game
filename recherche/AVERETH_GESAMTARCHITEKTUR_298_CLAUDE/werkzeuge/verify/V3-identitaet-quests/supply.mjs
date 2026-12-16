const A = '/home/user/a0/avereth-engine';
const { loadProductContent } = await import(A + '/tests/helpers.js');
const { contractReward } = await import(A + '/src/v4/quests/index.js');
const content = await loadProductContent();
for (const [n, a] of Object.entries({ supplyNovice: { level: 2, qtype: 'minor', scope: 0.3 }, supplyProven: { level: 15, qtype: 'minor', scope: 0.3 },
  huntProvenL15: { level: 15, qtype: 'standard', scope: 0.5 }, huntNoviceL2: { level: 2, qtype: 'standard', scope: 0.5 }, captureL15: { level: 15, qtype: 'standard', scope: 0.7 } }))
  console.log(n, JSON.stringify(contractReward(content, a)));
