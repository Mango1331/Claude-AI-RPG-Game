// Probe 12 (GPR5, withGrowth): a pending development (class offer, s07_kampf before message 27) and a system action.
import { content, SC, system, events, fold, clone, rec, lastUser, prepareGenerationAsync } from './lib.mjs';
const chat = SC.s07_kampf.chat;
const base = chat.slice(0, 27);
const s0 = fold(clone(base)).state;
console.log('state before message 27: turn', s0.turn, '| open decisions', JSON.stringify((s0.decisions || []).map((d) => d.kind)), '| level', s0.entities.pc.sheet.level);
const llm = (calls) => async ({ purpose }) => { calls.push(purpose); return purpose === 'plan' ? JSON.stringify({ commands: [{ seq: 1, type: 'other', what: 'looks around', quote: 'I look around the hall.' }] }) : '{}'; };
const growthOf = (c, i = lastUser(c)) => events(c, i).filter((e) => /^growth|^skill\.|^class|^passive|^feat/.test(e.t) || (e.t === 'decision.opened' && ['passive', 'skill', 'class'].includes(e.d.decision?.kind))).map((e) => e.t + (e.d?.decision?.kind ? ':' + e.d.decision.kind + ':' + (e.d.decision.options || []).map((o) => o.id).join('/') : ''));
// A: the planned turn directly
const a = clone(base); a.push({ mes: 'I look around the hall.', is_user: true, is_system: false, extra: {} });
const ca = []; const ra = await prepareGenerationAsync(a, content, { type: 'normal', llm: llm(ca) });
console.log('A planned turn directly      →', ra.action, '| calls', JSON.stringify(ca), '| growth events', JSON.stringify(growthOf(a)));
// B: a system action first
const b = clone(base);
const r1 = await system(b, '#unequip weapon');
console.log('B #unequip weapon            →', r1.action, '| calls', JSON.stringify(r1.calls), '| growth events', JSON.stringify(growthOf(b)), '| open decisions', JSON.stringify((fold(b).state.decisions || []).map((d) => d.kind)));
b.at(-1).is_system = true; b.push({ mes: 'p', is_user: false, is_system: true, extra: { avereth_panel: true } });
b.push({ mes: 'I look around the hall.', is_user: true, is_system: false, extra: {} });
const cb = []; const rb = await prepareGenerationAsync(b, content, { type: 'normal', llm: llm(cb) });
console.log('  then the same planned turn →', rb.action, '| calls', JSON.stringify(cb), '| growth events', JSON.stringify(growthOf(b)));
const da = fold(a).state.decisions.filter((d) => d.kind === 'class').map((d) => (d.options || []).map((o) => o.id)), db = fold(b).state.decisions.filter((d) => d.kind === 'class').map((d) => (d.options || []).map((o) => o.id));
console.log('same class options offered:', JSON.stringify(da) === JSON.stringify(db), JSON.stringify(da));
// C: a native rest (keeps PULSE): no growth either, deferred the same way
const c = clone(base); const old = content.rules.pulse.force; content.rules.pulse.force = { open: false };
const r3 = await system(c, '#rest 60'); content.rules.pulse.force = old;
console.log('C #rest 60                   →', r3.action, '| growth events', JSON.stringify(growthOf(c)));
