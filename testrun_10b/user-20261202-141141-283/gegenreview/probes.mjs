// User23 – Claude-Gegenreview: eigene Offline-Gegenproben (keine Provideraufrufe, keine Produktänderung).
//   python3 -I <main>/recherche/AVERETH_277_FORSCHUNG_F_LANGZEITSTABILITAET_UND_LLM_ARCHITEKTUR/werkzeuge/st_log_parse.py <st_log.txt> calls.json
//   node probes.mjs <avereth-engine> <Runordner> calls.json
// calls.json: the 48 parsed request/response pairs of the ST log (st_log_01.txt.gz unpacked); only the two recorded
// board answers (pairs 11 and 12) are read from it, as data.
import fs from 'node:fs'; import path from 'node:path'; import zlib from 'node:zlib'; import assert from 'node:assert/strict'; import { pathToFileURL } from 'node:url';
const engine = path.resolve(process.argv[2]), run = path.resolve(process.argv[3]);
const load = (f) => import(pathToFileURL(path.join(engine, f)).href);
const { foldChat, rec } = await load('src/host.js'); const { loadProductContent } = await load('tests/helpers.js'); const content = await loadProductContent();
const { applyWorld } = await load('src/v4/world.js'); const { worldPanel } = await load('src/display.js');
const { contractReady, readyText, parseInitialBoard } = await load('src/v4/guild.js'); const { boardFor, generateBoard } = await load('src/v4/runtime.js');
const { travelOptions } = await load('src/v4/travel_options.js'); const { questsModel } = await load('src/ui/model/panes.js');
const chat = fs.readFileSync(path.join(run, 'originals/chat.jsonl'), 'utf8').trim().split(/\r?\n/).map((x) => JSON.parse(x)).slice(1);
const Q = 'quest.check_the_verge_boundary_stone';
const out = {};
// R1: the original M16 extraction on the folded state before M16
{
  const before = foldChat(chat, 16).state, m = chat[16];
  const w = applyWorld(structuredClone(before), content, rec(m).extraction.raw, { msg: 16, prose: m.mes });
  const q = w.state.quests[Q];
  const panel = worldPanel(before, content, { state: w.state, events: w.events, system: w.system, corrections: w.corrections });
  out.r1 = { at: w.state.scene.at, anchor: Object.values(q.anchors).map((a) => w.state.anchors[a].place), readyEvent: w.events.filter((e) => e.t === 'quest.ready').map((e) => e.d.note),
    formal: contractReady(w.state, content, q, { c: true }), readyText: readyText(w.state, content, q, { c: true }), notes: q.notes, corrections: w.corrections,
    panelReadyLine: String(panel || '').split('\n').filter((l) => /READY/.test(l)), archivedPanel: String(rec(chat[16]).panel || '').split('\n').filter((l) => /READY/.test(l)) };
  assert.equal(out.r1.formal.ok, false); assert.ok(out.r1.notes.some((n) => n.startsWith('Outcome achieved')));
}
// the HUD's travel list before M15: the contract target and the hunt area look alike, nothing marks the contract target
{
  const s = foldChat(chat, 15).state;
  out.travel = travelOptions(s, content).options.map((o) => ({ to: o.to, label: o.label, group: o.group }));
  const q = questsModel(s, content).find((x) => x.id === Q); out.questTab = { target: q.target, goals: q.goals };
  out.m15 = rec(chat[15]).action_input.selection; out.m21 = rec(chat[21]).action_input.selection;
}
// board M11/M12: the first recorded answer with the engine's own introductory hunt is a valid start board
{
  const calls = JSON.parse(fs.readFileSync(path.resolve(process.argv[4]), 'utf8'));
  const first = calls[11].resp.choices[0].message.content, second = calls[12].resp.choices[0].message.content;
  const s = foldChat(chat, 11).state, need = boardFor(s, content, rec(chat[11]).interp?.commands || [{ seq: 1, type: 'board.read' }], { c: true });
  const plain = parseInitialBoard(first, content, need, s), intro = parseInitialBoard(first, content, need, s, { intro: true });
  let n = 0; const g = await generateBoard(async () => (++n === 1 ? first : second), s, content, need);
  out.board = { need: { missing: need.missing, minimum: need.minimum }, firstPlain: plain.listings.length, refused: plain.refused.map((r) => `${r.title}: ${r.why}`),
    firstWithEngineIntro: intro.listings.map((l) => `${l.title} (L${l.level})`), engineNote: intro.notes, productCalls: n, productListings: g.listings.map((l) => l.title),
    secondCallSeconds: rec(chat[11]).board?.calls?.map((c) => c.ms) ?? null };
  assert.ok(intro.listings.length >= need.minimum); assert.equal(n, 2);
}
// time to the visible reply (send of the player message to gen_finished of the reply) and the extraction after it
{
  const t = (x) => Date.parse(x);
  const rows = [];
  for (let i = 1; i < chat.length; i++) {
    const a = rec(chat[i]); if (chat[i].is_user || !a?.narration) continue;
    const next = chat.findIndex((m, j) => j > i && m.is_user);
    rows.push({ m: i, visible_s: (t(chat[i].gen_finished) - t(chat[i - 1].send_date)) / 1000, extraction_s: (a.extraction?.ms ?? 0) / 1000,
      next_send_after_s: next > 0 ? (t(chat[next].send_date) - t(chat[i].gen_finished)) / 1000 : null, next_waited_ms: next > 0 ? rec(chat[next])?.perf?.wait_ms ?? null : null });
  }
  const v = rows.map((r) => r.visible_s).sort((a, b) => a - b);
  out.timing = { rows, visible_mean: v.reduce((a, b) => a + b, 0) / v.length, visible_median: v[(v.length - 1) / 2], visible_max: v.at(-1), visible_over60: v.filter((x) => x > 60).length,
    extraction_finished_before_next_send: rows.filter((r) => r.next_send_after_s !== null).every((r) => r.extraction_s <= r.next_send_after_s), waits: rows.filter((r) => r.next_waited_ms).length };
}
console.log(JSON.stringify(out, null, 2));
