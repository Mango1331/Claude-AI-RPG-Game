import { registered } from '/home/user/Claude-AI-RPG-Game/avereth-engine/tests/v4/chain_lib.js';
const { g } = await registered({ board: null });
const s = g.state();
const towns = Object.values(s.places).filter(p => p.kind === 'settlement' || p.kind==='city' || /town|city|capital/.test(p.kind||''));
console.log('places', Object.keys(s.places).length, 'kinds', [...new Set(Object.values(s.places).map(p=>p.kind))].join(','));
console.log('settlements sample', Object.values(s.places).filter(p=>p.settlement || p.kind==='settlement').slice(0,5).map(p=>p.id+':'+p.kind+':'+(p.settlement?.kind||'')).join(' | '));
console.log('quests', Object.values(s.quests).map(q=>[q.id,q.family,q.status,q.level,q.payout_gold,q.settle?.full?.xp].join(':')).join('\n'));
console.log('membership', JSON.stringify(s.guild?.membership||s.guild?.members||Object.keys(s.guild||{})));
console.log('pc', s.entities.pc.sheet.level, s.entities.pc.sheet.gold, s.entities.pc.sheet.class);
