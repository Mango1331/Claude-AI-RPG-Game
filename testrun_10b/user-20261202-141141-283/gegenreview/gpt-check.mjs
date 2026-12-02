// GPT-Prüfung von Claudes User23-Gegenreview. Nur archivierte Daten, keine Providerrequests.
// node gpt-check.mjs <avereth-engine> <Runordner> <calls.json>
import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';
import { pathToFileURL } from 'node:url';
const engine = path.resolve(process.argv[2]);
const run = path.resolve(process.argv[3]);
const load = f => import(pathToFileURL(path.join(engine, f)).href);
const { foldChat, rec } = await load('src/host.js');
const { loadProductContent } = await load('tests/helpers.js');
const { applyWorld } = await load('src/v4/world.js');
const { worldPanel } = await load('src/display.js');
const { contractReady } = await load('src/v4/guild.js');
const { actionStatusView } = await load('src/action_status.js');
const content = await loadProductContent();
const chat = fs.readFileSync(path.join(run, 'originals/chat.jsonl'), 'utf8').trim().split(/\r?\n/).map(x => JSON.parse(x)).slice(1);
const calls = JSON.parse(fs.readFileSync(path.resolve(process.argv[4]), 'utf8'));
const qid = 'quest.check_the_verge_boundary_stone';
const narrationIndices = chat.flatMap((m, i) => !m.is_user && rec(m)?.narration ? [i] : []);
const narratorCalls = calls.filter(c => c.role === 'narrator');
assert.equal(narrationIndices.length, 19);
assert.equal(narratorCalls.length, 19);
const out = { actualNarratorRequests: [] };
for (const m of [18, 20]) {
  const request = narratorCalls[narrationIndices.indexOf(m)].req;
  const text = request.messages.map(x => String(x.content || '')).join('\n');
  const r = {
    m,
    formalOpen: text.includes('CONTRACT "Check the Verge Boundary Stone" (ACTIVE): REACH public roadside verge outside Ashbridge (not yet reached'),
    outcomeAchieved: text.includes('Outcome achieved: Alaric has arrived and stands at the boundary stone'),
    reachDone: text.includes('REACH public roadside verge outside Ashbridge: done'),
    storedReachDone: foldChat(chat, m).state.quests[qid].notes.includes('REACH public roadside verge outside Ashbridge: done'),
  };
  assert.ok(r.formalOpen && r.outcomeAchieved && r.storedReachDone);
  assert.equal(r.reachDone, false);
  out.actualNarratorRequests.push(r);
}
// M22: derselbe Originalbericht, nur ohne seine Story-Fertigmeldung.
const before = foldChat(chat, 22).state;
const raw = structuredClone(rec(chat[22]).extraction.raw);
raw.deltas = raw.deltas.filter(d => d.type !== 'quest.ready');
const w = applyWorld(structuredClone(before), content, raw, { msg: 22, prose: chat[22].mes });
const panel = worldPanel(before, content, { state: w.state, events: w.events, system: w.system, corrections: w.corrections });
out.formalArrivalWithoutStoryReady = {
  before: contractReady(before, content, before.quests[qid], { c: true }).ok,
  after: contractReady(w.state, content, w.state.quests[qid], { c: true }).ok,
  objectiveEvents: w.events.filter(e => e.t === 'quest.objective').length,
  storyReadyEvents: w.events.filter(e => e.t === 'quest.ready').length,
  readyPanelLines: String(panel || '').split('\n').filter(l => /QUEST READY FOR TURN-IN/.test(l)),
};
assert.equal(out.formalArrivalWithoutStoryReady.before, false);
assert.equal(out.formalArrivalWithoutStoryReady.after, true);
assert.equal(out.formalArrivalWithoutStoryReady.objectiveEvents, 1);
assert.equal(out.formalArrivalWithoutStoryReady.storyReadyEvents, 0);
assert.equal(out.formalArrivalWithoutStoryReady.readyPanelLines.length, 0);
const board = rec(chat[11]).board;
out.recordedBoard = { calls: board.llm.map(c => ({ ms: c.ms, completion: c.completion })), ms: board.ms };
assert.equal(board.llm[1].ms, 54391);
out.narratorTimes = [12, 20].map(m => ({ m, ms: rec(chat[m]).narration.ms }));
assert.equal(out.narratorTimes[1].ms, 28637);
out.inputStatus = {
  idle: actionStatusView(),
  extracting: actionStatusView({ worldRunning: true }),
  pending: actionStatusView({ worldPending: true }),
  saving: actionStatusView({ saving: true }),
};
assert.equal(out.inputStatus.idle.blocked, false);
assert.ok(out.inputStatus.extracting.blocked && out.inputStatus.pending.blocked && out.inputStatus.saving.blocked);
const times = narrationIndices.map(m => {
  const visible = (Date.parse(chat[m].gen_finished) - Date.parse(chat[m-1].send_date)) / 1000;
  const extraction = (rec(chat[m]).extraction?.ms ?? 0) / 1000;
  return { m, visible, extraction, untilExtractionDone: visible + extraction };
});
const sorted = times.map(r => r.untilExtractionDone).sort((a,b) => a-b);
const sum = xs => xs.reduce((a,b) => a+b, 0);
out.replyReadinessEstimate = {
  method: 'send_date to gen_finished plus extraction.ms; excludes unmeasured persistence/UI release overhead',
  mean: sum(sorted)/sorted.length, median: sorted[9], max: sorted.at(-1), over60: sorted.filter(t => t>60).length,
  extractorShare: sum(times.map(t=>t.extraction))/sum(sorted),
  over60OnlyAfterExtractor: times.filter(t => t.visible <=60 && t.untilExtractionDone>60).length,
};
assert.equal(out.replyReadinessEstimate.over60, 7);
assert.equal(out.replyReadinessEstimate.over60OnlyAfterExtractor, 6);
console.log(JSON.stringify(out, null, 2));
