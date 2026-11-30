// Sweep (Q1): on every state before a player message of the scenario chats and User20, every E6-E8 typed action the panes
// offer (quests pane: board, give up; Charakter pane: accept/decline/choose, learn with a duration). For each: the
// preview's verdict (validateActionSelection on the state), the typed turn in hud_roleplay (no planner call allowed),
// the planned turn of the same command; reports: preview ok but turn refused, preview refused but the planned command
// resolves, typed events != planned events.
import fs from 'node:fs';
import { ROOT, content, SC, U20, foldChat, rec, AI, RT, booked } from './h.mjs';
const { questsModel, boardHere } = await import(`${ROOT}/src/ui/model/panes.js`);
const { growthModel } = await import(`${ROOT}/src/ui/model/growth.js`);
const { progressionBoard } = await import(`${ROOT}/tests/v4/patch8_lib.js`);
const { generatorListing } = await import(`${ROOT}/tests/v4/harness.js`);
const BOARD = JSON.stringify({ listings: progressionBoard('Old Crown Catacombs').map(generatorListing) });
const forgeAnswer = (q) => { try { return JSON.stringify({ skills: JSON.parse(q.messages[1].content).drafts.map((d, i) => ({ key: d.key, name: `Sweep Name ${String.fromCharCode(65 + i)}`, flavor: 'x' })) }); } catch { return '{}'; } };
const llmFor = (calls, plan) => async (q) => { calls.push(q.purpose); if (q.purpose.startsWith('plan')) { if (!plan) throw new Error('planner called'); return plan; } if (q.purpose === 'board') return BOARD; if (q.purpose.startsWith('forge')) return forgeAnswer(q); if (q.purpose === 'party_decision') return '{"decision":"decline"}'; throw new Error('unexpected ' + q.purpose); };
function selections(s) {
  const out = [];
  if (boardHere(s)) out.push({ kind: 'board.read' });
  for (const q of questsModel(s, content)) if (q.abandon) out.push({ kind: 'quest.abandon', quest: q.id });
  const g = growthModel(s, content);
  for (const o of g.offers) {
    if (o.kind === 'class') { for (const x of o.options) out.push({ kind: 'development.accept', offer: x.id }); out.push({ kind: 'development.decline', offer: o.id }); continue; }
    out.push({ kind: 'development.accept', offer: o.id, ...(o.replace ? { replace: o.replace[0].id } : {}) });
    out.push({ kind: 'development.decline', offer: o.id });
  }
  if (g.calm) {
    for (const x of g.learning.goals) out.push({ kind: 'train', learn: x.id, minutes: 60 });
    for (const x of g.learning.manuals) out.push({ kind: 'study', material: x.id, minutes: 60 });
    for (const x of g.learning.skills.slice(0, 2)) out.push({ kind: 'train', learn: x.id, minutes: 60 });
    out.push({ kind: 'train', learn: 'STR', minutes: 60 }, { kind: 'train', learn: 'INT', until: 'evening' });
  }
  return out;
}
const lowered = (sel) => sel.kind === 'board.read' ? { type: 'board.read', rank: null } : sel.kind === 'quest.abandon' ? { type: 'quest.abandon', quest: sel.quest }
  : sel.kind.startsWith('development.') ? { type: sel.kind, offer: sel.offer, ...(sel.kind === 'development.accept' ? { replace: sel.replace ?? null } : {}) }
  : { type: 'activity', kind: sel.kind, what: null, minutes: sel.minutes ?? null, until: sel.until ?? null, learn: sel.learn ?? null, learn_rank: null, teacher: null, tags: null, aspects: null, material: sel.material ?? null };
const statusOf = (chat) => { const r = rec(chat.at(-1)); if (r?.action_error) return 'action_error:' + r.action_error.slice(0, 60); const res = (r?.events || []).filter((e) => e.t === 'cmd.resolved'); if (!res.length) return r?.command ? 'panel' : 'none'; return res.map((e) => e.d.status).join('+'); };
const ok = (st) => /^(resolved|authorized|conditional)$/.test(st) || st === 'panel';
const chats = [...Object.entries(SC).map(([k, v]) => [k, v.chat]), ['u20', U20.chat]];
const stats = {}, odd = [];
let n = 0;
for (const [name, chat] of chats) {
  for (let i = 1; i < chat.length; i++) {
    if (!chat[i].is_user) continue;
    const prefix = chat.slice(0, i);
    let s; try { s = foldChat(prefix).state; } catch { continue; }
    if (!s?.entities?.pc?.sheet || s.mode === 'creation') continue;
    for (const sel of selections(s)) {
      n++;
      const k = sel.kind; stats[k] ||= { n: 0, previewOk: 0, previewRefused: 0, okTurnOk: 0, okTurnRefused: 0, refusedPlannedOk: 0, equal: 0, unequal: 0, plannerCalled: 0 };
      const st = stats[k]; st.n++;
      const v = AI.validateActionSelection({ id: 'x', ...sel }, s, content);
      const text = 'Aktion des Spielers';
      const b = structuredClone(prefix); const cb = [];
      b.push({ mes: text, is_user: true, is_system: false, extra: {} });
      try { await RT.prepareGenerationAsync(b, content, { type: 'normal', llm: llmFor(cb, JSON.stringify({ commands: [{ seq: 1, ...(v.ok ? v.mapped.commands[0] : lowered(sel)), quote: text }] })) }); } catch (e) { odd.push({ name, i, sel, plannedThrew: String(e.message).slice(0, 120) }); continue; }
      const pst = statusOf(b);
      if (!v.ok) { st.previewRefused++; if (ok(pst)) { st.refusedPlannedOk++; odd.push({ name, i, sel, preview: v.reason.slice(0, 140), planned: pst }); } continue; }
      st.previewOk++;
      const a = structuredClone(prefix); const ca = [];
      a.push({ mes: text, is_user: true, is_system: false, extra: { avereth_action_input: { v: 1, id: 'in-1', revision: 1, base_revision: AI.actionPrefix(a), encounter: null, mode: 'hud_roleplay', selection: { id: 'sel-1', ...sel }, text, label: text } } });
      try { await RT.prepareGenerationAsync(a, content, { type: 'normal', llm: llmFor(ca, null) }); } catch (e) { st.plannerCalled++; odd.push({ name, i, sel, typedThrew: String(e.message).slice(0, 120), calls: ca }); continue; }
      const tst = statusOf(a);
      if (ok(tst)) st.okTurnOk++; else { st.okTurnRefused++; odd.push({ name, i, sel, preview: 'ok', typed: tst, planned: pst }); }
      if (JSON.stringify(booked(a)) === JSON.stringify(booked(b))) st.equal++; else { st.unequal++; odd.push({ name, i, sel, unequal: true, typed: booked(a).map((e) => e.t).join(','), planned: booked(b).map((e) => e.t).join(',') }); }
    }
  }
  console.error(name, 'done', n);
}
fs.writeFileSync(new URL('./sweep.out.json', import.meta.url), JSON.stringify({ stats, odd }, null, 1));
console.log(JSON.stringify(stats, null, 1));
console.log('odd cases:', odd.length);
for (const o of odd.slice(0, 40)) console.log(JSON.stringify(o).slice(0, 400));
