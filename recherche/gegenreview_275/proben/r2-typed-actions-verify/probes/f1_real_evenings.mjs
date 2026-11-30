// F1 verification on REAL archived states where a real player studied in the evening (heron-250 / sage-248, free text:
// 30 min at 18:15, 180 min at 18:45 and at 20:00 of day 2), and on the natural evening states of s01_stadt (19:15 hall,
// 19:30 and 21:30 inn): what the Charakter pane offers there, what the status bar says, and what the pane's choice
// "Bis zum Abend" (LEARN_DURATIONS until:evening) books as a typed turn versus the same planned command.
import fs from 'node:fs';
import { gunzipSync } from 'node:zlib';
import { ROOT, content, SC, foldChat, rec, AI, send, reply, hhmm } from './vh.mjs';
const { growthModel, LEARN_DURATIONS, durationFields } = await import(`${ROOT}/src/ui/model/growth.js`);
const { statusModel } = await import(`${ROOT}/src/ui/model/status.js`);
const { sheetModel } = await import(`${ROOT}/src/ui/model/panes.js`);
const { sheetHtml } = await import(`${ROOT}/src/ui/view/hub.js`);
const load = (f) => { let raw = fs.readFileSync(f); if (f.endsWith('.gz')) raw = gunzipSync(raw); return raw.toString('utf8').split('\n').filter(Boolean).map((l) => JSON.parse(l)).slice(1); };
const T = '/home/user/Claude-AI-RPG-Game/testrun_10b/';
const cases = [
  { name: 'heron@91 (real: study 30 min)', chat: load(T + 'openrouter-20261127-heron-250/chat.jsonl.gz'), i: 91 },
  { name: 'heron@93 (real: study 180 min)', chat: load(T + 'openrouter-20261127-heron-250/chat.jsonl.gz'), i: 93 },
  { name: 'sage@105 (real: study 180 min)', chat: load(T + 'openrouter-20261127-sage-248/chat.jsonl.gz'), i: 105 },
  { name: 's01@67 hall', chat: SC.s01_stadt.chat, i: 67 },
  { name: 's01@73 inn', chat: SC.s01_stadt.chat, i: 73 },
  { name: 's01@75 inn', chat: SC.s01_stadt.chat, i: 75 },
];
const out = { durations: LEARN_DURATIONS.map((d) => d.label) };
for (const c of cases) {
  const base = structuredClone(c.chat.slice(0, c.i));
  const s = foldChat(base).state;
  const g = growthModel(s, content);
  const sm = statusModel(s, content);
  const html = sheetHtml(sheetModel(s, content), g, { learnOpen: true });
  const opt = (html.match(/<select data-av-learn-duration>.*?<\/select>/s) || [''])[0].replace(/<[^>]+>/g, '|').replace(/\|+/g, '|');
  // the pane's selection: a manual held -> "Studieren"; else core stat STR -> "Eigenschaften trainieren"
  const m = g.learning.manuals[0];
  const sel = m ? { kind: 'study', material: m.id, ...durationFields('until:evening') } : { kind: 'train', learn: 'STR', ...durationFields('until:evening') };
  const what = m ? m.name : 'Stärke';
  const v = AI.validateActionSelection({ id: 'x', ...sel }, s, content);
  const a = structuredClone(base);
  const r = await send(a, { text: `Lernen: ${what} (Bis zum Abend)`, selection: sel });
  const t = foldChat(a).state;
  const ev = rec(a.at(-1))?.events || [];
  // the same command as the planner would plan it from free text ("... until evening")
  const b = structuredClone(base);
  const cmd = { type: 'activity', kind: sel.kind, what: null, minutes: null, until: 'evening', learn: sel.learn ?? null, learn_rank: null, teacher: null, tags: null, aspects: null, material: sel.material ?? null };
  const rb = await send(b, { text: `I ${sel.kind} until evening.`, plan: { commands: [{ seq: 1, ...cmd, quote: `I ${sel.kind} until evening.` }] } });
  const evb = rec(b.at(-1))?.events || [];
  const strip = (es) => JSON.stringify(es.filter((e) => !['turn.begun', 'cmd.interpreted', 'cmd.resolved', 'outcome.recorded', 'intent.set'].includes(e.t)).map((e) => ({ ...e, d: { ...e.d, quote: undefined, input: undefined } })));
  out[c.name] = {
    ruleset: s.meta?.ruleset, at: s.scene.at, clock: hhmm(s.clock.minute), statusbar: `${sm.clock} · ${sm.dayPart}`, select_options: opt,
    selection: sel, draft_label: `Lernen: ${what} (Bis zum Abend)`, preview_ok: v.ok, preview_minutes: v.ok ? (v.preview.line.match(/for (\d+) minutes/) || [])[1] : v.reason,
    typed: { calls: r.calls, action_error: r.action_error, booked_min: ev.filter((e) => e.t === 'time.advanced').map((e) => e.d.minutes), clock_after: hhmm(t.clock.minute), pulse_rolled: ev.filter((e) => e.t === 'pulse.rolled').length, lp: ev.filter((e) => e.t === 'growth.progress').map((e) => e.d.lp), types: [...new Set(ev.map((e) => e.t))].join(',') },
    planned_equal: strip(ev) === strip(evb), planned_booked_min: evb.filter((e) => e.t === 'time.advanced').map((e) => e.d.minutes),
  };
}
console.log(JSON.stringify(out, null, 1));
