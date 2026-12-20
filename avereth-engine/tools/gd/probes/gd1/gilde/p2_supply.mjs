// Probe P2: the Supply contract as a money/XP faucet. Book the engine's own supply offer for Novice and Proven, accept it,
// give Alaric N travel rations (as a purchase would: 1 gold each by content/prices.json), turn it in; repeat 3x.
import { registered } from '/home/user/Claude-AI-RPG-Game/avereth-engine/tests/v4/chain_lib.js';
import { applyEvent } from '/home/user/Claude-AI-RPG-Game/avereth-engine/src/state.js';
import { today } from '/home/user/Claude-AI-RPG-Game/avereth-engine/src/v4/domain.js';
import { worldView, bookOffer, contractId, familiesOf } from '/home/user/Claude-AI-RPG-Game/avereth-engine/src/v4/quests/index.js';
import { acceptContract, completeContract } from '/home/user/Claude-AI-RPG-Game/avereth-engine/src/v4/guild.js';
import { coinMove } from '/home/user/Claude-AI-RPG-Game/avereth-engine/src/v4/cash.js';
import { itemTraits } from '/home/user/Claude-AI-RPG-Game/avereth-engine/src/v4/items.js';
const { g } = await registered({ board: null });
const content = g.content;
for (const rank of ['Novice', 'Proven']) {
  const s = structuredClone(g.state());
  const emit = (e) => applyEvent(s, e);
  s.guild.membership.rank = rank;
  const supply = familiesOf(content).find(f => f.id === 'supply');
  let gold0 = s.entities.pc.sheet.gold, xp0 = s.entities.pc.sheet.xp, lv0 = s.entities.pc.sheet.level;
  const rows = [];
  for (let i = 0; i < 3; i++) {
    s.clock.minute += 1440 * 2;
    const need = { branch: s.guild.membership.branch, rank, day: today(s), missing: 1, have: [] };
    const w = worldView(s, content, need);
    const o = { ...supply.offers(w)[0], family: 'supply' };
    const id = contractId(s, o.frame.title);
    const r = bookOffer(s, content, need, o, id, emit);
    if (r.error) { console.log('book error', r.error); break; }
    const q = s.quests[id];
    const acc = acceptContract(s, content, q, emit);
    // buy the rations: one object, qty = the contract's qty (1 gold each)
    const qty = q.objectives[0].qty;
    emit(coinMove(s, { id: 'pc', delta: -qty, why: 'buy rations', base: s.entities.pc.sheet.gold }));
    emit({ t: 'object.created', d: { object: { id: `obj.rations.${rank}.${i}`, name: 'Travel Rations', kind: 'item', stack: true, qty, unit: null,
      holder: { entity: 'pc' }, marks: [], for_quests: [], source: { turn: s.turn, how: 'bought' }, ...itemTraits(content, { name: 'Travel Rations', kind: 'item' }, s.clock.minute) } } });
    const res = completeContract(s, content, s.quests[id], emit, { c: true });
    rows.push({ i, accepted: acc.ok, qty, cost: qty, pay: res.pay, xp: res.xp, ok: res.ok, reason: res.reason });
  }
  console.log(rank, JSON.stringify(rows));
  console.log(rank, 'gold', gold0, '->', s.entities.pc.sheet.gold, 'level', lv0, '->', s.entities.pc.sheet.level, 'xp', xp0, '->', s.entities.pc.sheet.xp);
}
