// Probe D (Q4): the duplicate rule of reconcileHudPlan for the E6-E8 types: too wide or too narrow?
import { content, SC, foldChat, rec, AI, booked, resolved, outcome, mixed } from './h.mjs';
import { withPrimer, typedL, ACT } from './hc.mjs';
const out = {};
const TOWN = SC.s01_stadt.chat;
const R = (sel, cmds, seqs = [1]) => { const r = AI.reconcileHudPlan({ selection: { id: 'sel', ...sel }, text: 'x' }, cmds.map((c, i) => ({ seq: i + 1, quote: 'q' + (i + 1), ...c })), { id: 'sel', decision: 'use', seqs }); return r.ok ? 'ok' : r.reason; };
// pure rule (the function the turn path calls)
out.rule = {
  turnInA_plus_turnInB: R({ kind: 'quest.turn_in', quest: 'quest.a' }, [{ type: 'quest.turn_in', quest: 'quest.a' }, { type: 'quest.turn_in', quest: 'quest.b' }]),
  abandonA_plus_abandonB: R({ kind: 'quest.abandon', quest: 'quest.a' }, [{ type: 'quest.abandon', quest: 'quest.a' }, { type: 'quest.abandon', quest: 'quest.b' }]),
  turnInA_plus_abandonB: R({ kind: 'quest.turn_in', quest: 'quest.a' }, [{ type: 'quest.turn_in', quest: 'quest.a' }, { type: 'quest.abandon', quest: 'quest.b' }]),
  boardRead_plus_turnIn: R({ kind: 'board.read' }, [{ type: 'board.read', rank: null }, { type: 'quest.turn_in', quest: 'quest.a' }]),
  turnIn_plus_boardRead: R({ kind: 'quest.turn_in', quest: 'quest.a' }, [{ type: 'quest.turn_in', quest: 'quest.a' }, { type: 'board.read', rank: null }]),
  boardRead_plus_boardRead_otherRank: R({ kind: 'board.read', rank: 'Novice' }, [{ type: 'board.read', rank: 'Novice' }, { type: 'board.read', rank: 'Iron' }]),
  accept_plus_passiveAccept_same: R({ kind: 'development.accept', offer: 'dec.x' }, [{ type: 'development.accept', offer: 'dec.x', replace: null }, { type: 'passive.accept', offer: 'dec.x', replace: null }]),
  decline_before_accept_same: R({ kind: 'development.accept', offer: 'dec.x' }, [{ type: 'development.decline', offer: 'dec.x' }, { type: 'development.accept', offer: 'dec.x', replace: null }], [2]),
  accept_plus_acceptOther: R({ kind: 'development.accept', offer: 'dec.x' }, [{ type: 'development.accept', offer: 'dec.x', replace: null }, { type: 'development.accept', offer: 'dec.y', replace: null }]),
  study_material_plus_study_goalId: R({ kind: 'study', material: 'obj.primer', minutes: 60 }, [ACT('study', { material: 'obj.primer', minutes: 60 }), ACT('study', { learn: 'learn.2', minutes: 60 })]),
  study_material_plus_train_material: R({ kind: 'study', material: 'obj.primer', minutes: 60 }, [ACT('study', { material: 'obj.primer', minutes: 60 }), ACT('train', { material: 'obj.primer', minutes: 60 })]),
  train_STR_plus_train_str_lower: R({ kind: 'train', learn: 'STR', minutes: 60 }, [ACT('train', { learn: 'STR', minutes: 60 }), ACT('train', { learn: 'str', minutes: 60 })]),
};
// end to end, s10@83 + primer: typed study (mixed) + the planner's second study of the same goal by its goal id
{
  const seed = withPrimer();
  // first a session to open the goal (planned), so that the goal has an id
  const { plannedL } = await import('./hc.mjs');
  await plannedL(seed, ACT('study', { material: 'obj.primer', minutes: 60 }), 'I study the primer for an hour.');
  seed.push({ mes: 'He studies.', is_user: false, is_system: false, extra: {} });
  const gid = Object.keys(foldChat(seed).state.growth.goals)[0];
  const sel = { kind: 'study', material: 'obj.primer', minutes: 60 };
  const host = { seq: 1, ...ACT('study', { material: 'obj.primer', minutes: 60 }), quote: 'I read the primer' };
  for (const [label, extra] of [['goalId', { ...ACT('study', { learn: gid, minutes: 60 }), seq: 2, quote: 'I keep at the bolt' }], ['trainSameMaterial', { ...ACT('train', { material: 'obj.primer', minutes: 60 }), seq: 2, quote: 'I practise from the primer' }], ['restated', { ...host, seq: 2, quote: 'again the primer' }]]) {
    const a = structuredClone(seed);
    const r = await typedL(a, sel, { mode: 'hud_free', text: 'I read the primer. I keep at the bolt.', plan: { commands: [host, extra], hud_binding: { id: 'sel-1', decision: 'use', seqs: [1] } } });
    out['e2e_' + label] = { action_error: rec(a.at(-1)).action_error || null, resolved: resolved(a), minutes: booked(a).filter((e) => e.t === 'time.advanced').map((e) => e.d.minutes), lp: booked(a).filter((e) => e.t === 'growth.progress').map((e) => e.d.lp) };
  }
}
// end to end, s10@83: typed accept of the evolution in mixed mode, the planner puts an opposite answer first
{
  const EVO = 'dec.skill.evo_mage_flame_lance_rank_enc_t33_enc_t36';
  const a = structuredClone(SC.s10_charakter.chat.slice(0, 83));
  const r = await mixed(a, { kind: 'development.accept', offer: EVO }, { commands: [{ seq: 1, type: 'development.decline', offer: EVO, quote: 'I do not want the old way changed' }, { seq: 2, type: 'development.accept', offer: EVO, replace: null }], hud_binding: { id: 'sel', decision: 'use', seqs: [2] } }, { text: 'Hm, I do not want the old way changed... fine, I take it.' });
  out.e2e_oppositeFirst = { action_error: rec(a.at(-1)).action_error || null, resolved: resolved(a), booked: booked(a).map((e) => e.t + (e.t === 'decision.closed' ? ':' + e.d.status : '')) };
  const b = structuredClone(SC.s10_charakter.chat.slice(0, 83));
  await mixed(b, { kind: 'development.accept', offer: EVO }, { commands: [{ seq: 1, type: 'development.accept', offer: EVO, replace: null }, { seq: 2, type: 'passive.accept', offer: EVO, replace: null, quote: 'I accept it' }], hud_binding: { id: 'sel', decision: 'use', seqs: [1] } }, { text: 'I accept it.' });
  out.e2e_passiveAcceptSame = { action_error: rec(b.at(-1)).action_error || null, resolved: resolved(b), booked: booked(b).map((e) => e.t) };
}
console.log(JSON.stringify(out, null, 1));
