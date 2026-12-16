// Replay the II-B campaigns through the engine of the experiment branch (.300) with the recorded model answers and
// record, per extracted reply, what the engine booked from the original extractor answer. Divergence from the .298
// archive is counted, not fatal. Pass --save <keys> to store the chat (after the live extraction) of chosen replies.
import fs from 'node:fs'; import path from 'node:path'; import zlib from 'node:zlib';
import { read } from '../ana/rec.mjs';
const E = process.env.ENGINE || '/home/user/cma/avereth-engine';
const { loadContentPack } = await import(`${E}/src/content.js`);
const { prepareGenerationAsync, processReplyAny, runExtraction } = await import(`${E}/src/v4/runtime.js`);
const { rec } = await import(`${E}/src/host.js`);
const REC = '/home/user/Claude-AI-RPG-Game/testrun_10b/openrouter-20261216-ui-naturtest/kampagnen/';
const OUT = new URL('./', import.meta.url).pathname;
const save = new Set((process.argv.find(a => a.startsWith('--save=')) || '--save=').slice(7).split(',').filter(Boolean));
const content = await loadContentPack(async f => JSON.parse(fs.readFileSync(path.join(E, 'content', f), 'utf8')));
const rows = [];
for (const k of ['ivo', 'linn', 'mara', 'pilot']) {
  const { head, steps } = read(`${REC}${k}.gz`);
  const chat = structuredClone(head.opening);
  let n = 0, divergent = 0, stopped = null;
  for (const step of steps) {
    const queue = step.calls.filter(c => !['player', 'narrator'].includes(c.role));
    let mismatch = null;
    const llm = async ({ purpose }) => {
      const entry = queue.shift();
      if (!entry || (purpose !== entry.role && purpose.replace(/_(repair|recovery|emergency)$/, '') !== entry.role)) { mismatch = Error(`wrong engine response ${step.id} ${purpose}`); throw mismatch; }
      return entry.response.text;
    };
    chat.length = step.patch.from;
    try {
      for (const row of step.patch.tail) {
        const own = structuredClone(row), i = chat.push(own) - 1;
        const record = own.extra.avereth;
        if (!record || own.avereth_inactive || own.avereth_unplayed) continue;
        delete own.extra.avereth;
        if (own.is_user) {
          own.is_system = false;
          await prepareGenerationAsync(chat, content, { settings: { runtime: 'v4', planner: true, historyTurns: 4 }, llm });
          own.is_system = row.is_system;
        } else {
          const answer = processReplyAny(chat, i, content, { runtime: 'v4', planner: true });
          if (answer.extract) {
            const extractCall = queue.find(c => c.role === 'extract');
            await runExtraction(chat, i, content, llm, { readGuildOnArrival: true });
            const r = rec(chat[i]);
            const ev = (r?.events || []).filter(e => !['extract.applied', 'extract.failed'].includes(e.t));
            const recorded = (record.events || []).filter(e => !['extract.applied', 'extract.failed'].includes(e.t));
            const same = JSON.stringify(ev.map(e => [e.t, e.d])) === JSON.stringify(recorded.map(e => [e.t, e.d]));
            if (!same) divergent++;
            const key = `${k}:${n}`; // n-th extracted reply of the campaign
            rows.push({ key, k, step: step.id, i, status: r?.extraction?.status, events: ev.length, types: [...new Set(ev.map(e => e.t))], sameAsArchive: same, rejected: (r?.rejected || []).length, extractText: extractCall?.response?.text?.length ?? null });
            if (save.has(key)) fs.writeFileSync(`${OUT}chats/${key.replace(':', '_')}.json.gz`, zlib.gzipSync(JSON.stringify({ key, step: step.id, i, chat, original: extractCall?.response?.text ?? null })));
            n++;
          }
        }
        if (mismatch) throw mismatch;
      }
    } catch (err) { stopped = `${step.id}: ${err.message}`; break; }
  }
  console.log(k, 'extractions', n, 'divergent from .298 archive', divergent, stopped ? `STOPPED ${stopped}` : 'complete');
}
fs.mkdirSync(`${OUT}chats`, { recursive: true });
fs.writeFileSync(`${OUT}${process.env.ROWS || 'replay300_rows.json'}`, JSON.stringify(rows));
