// Probe A (Q1, Q2): s10_charakter@83 has two offers at once (E class choice + a Skill evolution). Typed (hud_roleplay)
// versus planned for: class postpone (development.decline dec.class.e), the evolution accept with the class still open,
// a class option accept with the evolution still open, the offer gone stale; preview purity (state, content, dice).
import { SC, content, foldChat, rec, typed, planned, booked, outcome, resolved, AI, CMD, types } from './h.mjs';
const CHAR = SC.s10_charakter.chat;
const base = () => structuredClone(CHAR.slice(0, 83));
const EVO = 'dec.skill.evo_mage_flame_lance_rank_enc_t33_enc_t36';
const s0 = foldChat(base()).state;
const cls = s0.decisions.find((d) => d.kind === 'class');
console.log('class decision what:', JSON.stringify(cls.what), 'options', cls.options.map((o) => o.id));
const out = {};
// A1: class postpone typed vs planned
{
  const a = base(), b = base();
  const ra = await typed(a, { kind: 'development.decline', offer: 'dec.class.e' }, { text: 'Ablehnen: x' });
  const rb = await planned(b, { type: 'development.decline', offer: 'dec.class.e' }, 'Not yet. I will choose my path later.');
  out.A1 = { typedCalls: ra.calls, action: ra.r.action, resolvedTyped: resolved(a), resolvedPlanned: resolved(b), bookedTyped: booked(a).map((e) => e.t), bookedPlanned: booked(b).map((e) => e.t),
    same: JSON.stringify(booked(a)) === JSON.stringify(booked(b)), classStillOpen: foldChat(a).state.decisions.some((d) => d.kind === 'class'), line: outcome(a)?.actions };
}
// A2: accept the evolution; the class choice stays open
{
  const a = base(), b = base();
  const ra = await typed(a, { kind: 'development.accept', offer: EVO });
  await planned(b, { type: 'development.accept', offer: EVO, replace: null }, 'I accept the new technique.');
  const sa = foldChat(a).state;
  out.A2 = { calls: ra.calls, same: JSON.stringify(booked(a)) === JSON.stringify(booked(b)), bookedTyped: booked(a).map((e) => e.t), classOpen: sa.decisions.map((d) => d.id),
    // stale: the same typed accept again, as the next message (a fresh draft would be validated on the new state)
  };
  const again = structuredClone(a);
  again.push({ mes: 'The story goes on.', is_user: false, is_system: false, extra: {} });
  const v = AI.validateActionSelection({ id: 'x', kind: 'development.accept', offer: EVO }, foldChat(again).state, content);
  const r2 = await typed(again, { kind: 'development.accept', offer: EVO }, { text: 'Annehmen again' });
  out.A2.staleCheck = v.reason; out.A2.staleTurn = { action: r2.r.action, notice: r2.r.notice, events: (rec(again.at(-1)).events || []).length };
}
// A3: accept a class option while the evolution is open
{
  const a = base(), b = base();
  for (const opt of cls.options.map((o) => o.id)) {
    const x = base(), y = base();
    const v = AI.validateActionSelection({ id: 'x', kind: 'development.accept', offer: opt }, foldChat(x).state, content);
    await typed(x, { kind: 'development.accept', offer: opt });
    await planned(y, { type: 'development.accept', offer: opt, replace: null }, 'I choose that path.');
    const sx = foldChat(x).state;
    out['A3_' + opt] = { preview: v.ok ? 'ok' : v.reason, same: JSON.stringify(booked(x)) === JSON.stringify(booked(y)), evolution: sx.entities.pc.sheet.evolution?.id || null, open: sx.decisions.map((d) => d.id), resolved: resolved(x) };
  }
}
// A5: preview purity: the state and the content do not change; a real turn after many previews books the same events
{
  const chat = base(), s = foldChat(chat).state, before = JSON.stringify(s), cbefore = JSON.stringify(content.rules);
  const sels = [{ kind: 'development.accept', offer: EVO }, { kind: 'development.decline', offer: EVO }, { kind: 'development.accept', offer: 'class.e.arcane' }, { kind: 'development.decline', offer: 'dec.class.e' },
    { kind: 'train', learn: 'mage.flame_lance', minutes: 60 }, { kind: 'train', learn: 'STR', until: 'evening' }, { kind: 'quest.abandon', quest: Object.keys(s.quests).find((k) => s.quests[k].status === 'active') }];
  const verdicts = [];
  for (let i = 0; i < 3; i++) for (const sel of sels) verdicts.push(`${sel.kind}:${AI.validateActionSelection({ id: 'x', ...sel }, s, content).ok}`);
  const a = base(), b = base();
  for (const sel of sels) AI.validateActionSelection({ id: 'x', ...sel }, foldChat(a).state, content);
  await typed(a, { kind: 'train', learn: 'mage.flame_lance', minutes: 60 });
  await typed(b, { kind: 'train', learn: 'mage.flame_lance', minutes: 60 });
  out.A5 = { stateUnchanged: JSON.stringify(s) === before, contentUnchanged: JSON.stringify(content.rules) === cbefore, verdicts: [...new Set(verdicts)], sameAfterPreviews: JSON.stringify(rec(a.at(-1)).events) === JSON.stringify(rec(b.at(-1)).events), rngA: foldChat(a).state.rng, rngB: foldChat(b).state.rng };
}
console.log(JSON.stringify(out, null, 1));
