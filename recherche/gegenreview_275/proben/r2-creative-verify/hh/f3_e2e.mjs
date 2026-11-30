// r2-creative-verify F3: a reply whose reported arrival the engine refuses (no_go), then something between, then free
// text. Run on the stand-in host with the REAL index.js (system actions are sent through the real interceptor, which marks
// the command line is_system and posts the System panel, index.js:504-511). What does the next planner request contain?
// argv[2]: between = none | '#use obj.t23.trail_ration' | '#unequip weapon' | '#status' | 'free:I eat a trail ration' ...
import { bootHost } from './harness/st.mjs';
import { ui } from './harness/ui.mjs';
import { ENGINE, SC, out } from './harness/lib.mjs';
import { pathToFileURL } from 'node:url';
import path from 'node:path';
const { foldChat } = await import(pathToFileURL(path.join(ENGINE, 'src/host.js')).href);

const between = process.argv[2] || 'none';
const RATION = 'obj.t23.trail_ration';
let phase = 'walk';
const plans = [];
const llm = async ({ purpose, messages }) => {
    if (purpose === 'plan') {
        plans.push({ phase, text: messages.map((m) => m.content).join('\n') });
        if (phase === 'between-free') return JSON.stringify({ commands: [{ seq: 1, type: 'use', object: RATION, qty: 1, quote: 'I eat a trail ration' }] });
        return JSON.stringify({ commands: [] });
    }
    if (purpose === 'extract') {
        if (phase === 'walk') return JSON.stringify({ expected: {}, deltas: [{ seq: 1, type: 'arrive', at: 'loc.crownheart', evidence: 'he passes its gate' }] });
        return JSON.stringify({ expected: {}, deltas: [] });
    }
    return '{}';
};
const host = await bootHost({ engineDir: ENGINE, chats: { market: SC.s07_kampf.chat.slice(0, 25) }, current: 'market', llm,
    narrate: async () => (phase === 'walk' ? 'He walks on and on until the spires of Crownheart rise before him; he passes its gate.' : phase === 'between-free' ? 'He sits on a crate by the stall and eats a trail ration.' : 'He asks around the market for an inn.') });
const { click } = ui(host);
async function send(t) { host.type(t); await click('#send_but', { settle: 10 }); await host.idle(); }
await send('*I stroll through the market and keep walking*');
const r1 = host.chat.length - 1;
const rej = (host.chat[r1].extra?.avereth?.events || []).filter((e) => e.t === 'delta.rejected').map((e) => `${e.d.rule}:${e.d.item?.type}:${e.d.item?.at}`);
out('reply rejections', rej);
out('place after the reply', foldChat(host.chat).state.scene.at);
if (between.startsWith('free:')) { phase = 'between-free'; await send(between.slice(5)); }
else if (between !== 'none') { phase = 'between'; await send(between); }
out('messages after the reply', host.chat.slice(r1 + 1).map((m) => `${m.is_user ? 'U' : 'A'}${m.is_system ? '(sys)' : ''}: ${String(m.mes).replace(/\s+/g, ' ').slice(0, 50)}`));
phase = 'next';
await send('*I look for an inn here*');
const next = plans.findLast((p) => p.phase === 'next');
const lines = next ? next.text.split('\n') : [];
if (process.env.AV_DUMP) (await import('node:fs')).writeFileSync(process.env.AV_DUMP, next ? next.text : '');
out('next planner: PREVIOUS ARRIVAL', lines.filter((l) => /PREVIOUS ARRIVAL/.test(l)));
const ri = lines.findIndex((l) => /^RECENT \(/.test(l));
out('next planner: RECENT', ri >= 0 ? lines.slice(ri, ri + 2).map((l) => l.slice(0, 120)) : 'none');
out('next planner: HERE', lines.filter((l) => /^HERE/.test(l)).map((l) => l.slice(0, 120)));
const bf = plans.find((p) => p.phase === 'between-free');
if (bf) out('between free-text planner: PREVIOUS ARRIVAL', bf.text.split('\n').filter((l) => /PREVIOUS ARRIVAL/.test(l)));
const nar = Object.values(host.prompts || {}).join('\n').split('\n').filter((l) => /not reached/i.test(l)).map((l) => l.slice(0, 160));
out('narrator of the next turn: not reached', nar);
out('errors', { dom: host.doc._errors.length, emitter: host.eventSource.errors.map((e) => String(e.err).slice(0, 120)), toasts: host.toasts.map((t) => t[1].slice(0, 100)) });
process.exit(0);
