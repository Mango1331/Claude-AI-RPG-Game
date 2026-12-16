// Narrator engine blocks of every recorded II-B turn, built twice on the same chat state: by the baseline engine that
// reconstructs the campaign with the recorded answers (6a32b6ca + II-B adapter) and by the experiment branch (.300+).
// Output: turns.json.gz [{k, step, u, base, next, nextAction, narrator:{messages}}]
import fs from 'node:fs'; import path from 'node:path'; import zlib from 'node:zlib';
import { read } from '../ana/rec.mjs';
const B = process.env.BASE || '/home/user/a0ref/avereth-engine';
const N = process.env.NEXT || '/home/user/cma/avereth-engine';
const load = async (E) => {
  const { loadContentPack } = await import(`${E}/src/content.js`);
  const rt = await import(`${E}/src/v4/runtime.js`);
  const host = await import(`${E}/src/host.js`);
  return { rt, host, content: await loadContentPack(async f => JSON.parse(fs.readFileSync(path.join(E, 'content', f), 'utf8'))) };
};
const base = await load(B), next = await load(N), alt = process.env.ALT ? await load(process.env.ALT) : null;
const REC = '/home/user/Claude-AI-RPG-Game/testrun_10b/openrouter-20261216-ui-naturtest/kampagnen/';
const out = [];
const SETTINGS = { runtime: 'v4', planner: true, historyTurns: 4, contextPlan: true };
for (const k of (process.env.CAMPAIGNS || 'ivo,linn,mara,pilot').split(',')) {
  const { head, steps } = read(`${REC}${k}.gz`);
  const chat = structuredClone(head.opening);
  let stopped = null, turns = 0;
  for (const step of steps) {
    const queue = step.calls.filter(c => !['player', 'narrator'].includes(c.role));
    const narrator = step.calls.find(c => c.role === 'narrator');
    let mismatch = null;
    const stub = (q, strict) => async ({ purpose }) => {
      const want = purpose.replace(/_(repair|recovery|emergency)$/, '');
      const i = q.findIndex(c => c.role === purpose || c.role === want);
      if (i < 0 || (strict && i !== 0)) { const e = Error(`no recorded answer ${step.id} ${purpose}`); if (strict) mismatch = e; throw e; }
      return q.splice(i, 1)[0].response.text;
    };
    const llm = stub(queue, true);
    chat.length = step.patch.from;
    try {
      for (const row of step.patch.tail) {
        const own = structuredClone(row), i = chat.push(own) - 1;
        const record = own.extra.avereth;
        if (!record || own.avereth_inactive || own.avereth_unplayed) continue;
        delete own.extra.avereth;
        if (own.is_user) {
          own.is_system = false;
          const copy = structuredClone(chat);
          let nr;
          try { nr = await next.rt.prepareGenerationAsync(copy, next.content, { settings: SETTINGS, llm: stub(structuredClone(queue), false) }); }
          catch (err) { nr = { action: 'error', error: String(err.message).slice(0, 200) }; }
          let ar = null;
          if (alt) { try { ar = await alt.rt.prepareGenerationAsync(structuredClone(chat), alt.content, { settings: SETTINGS, llm: stub(structuredClone(queue), false) }); } catch (err) { ar = { action: 'error' }; } }
          const br = await base.rt.prepareGenerationAsync(chat, base.content, { settings: SETTINGS, llm });
          own.is_system = row.is_system;
          if (br.action === 'context' && narrator) {
            out.push({ k, step: step.id, u: i, base: br.context?.text ?? null, next: nr.context?.text ?? null, alt: ar?.context?.text ?? null, nextAction: nr.action, nextError: nr.error ?? null,
              narrator: { messages: narrator.request.messages.map(m => ({ role: m.role, content: m.content })) } });
            turns++;
          }
        } else {
          const answer = base.rt.processReplyAny(chat, i, base.content, { runtime: 'v4', planner: true });
          if (answer.extract) await base.rt.runExtraction(chat, i, base.content, llm, { readGuildOnArrival: true });
        }
        if (mismatch) throw mismatch;
      }
    } catch (err) { stopped = `${step.id}: ${err.message}`; break; }
  }
  console.log(k, 'narrator turns', turns, stopped ? `STOPPED ${stopped}` : 'complete');
}
fs.writeFileSync(new URL(process.env.OUT || './turns.json.gz', import.meta.url), zlib.gzipSync(JSON.stringify(out)));
console.log('turns', out.length, 'next context', out.filter(t => t.next).length, 'actions', JSON.stringify(out.reduce((a, t) => (a[t.nextAction] = (a[t.nextAction] || 0) + 1, a), {})));
