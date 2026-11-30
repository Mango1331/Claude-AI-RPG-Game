// Scan the archived real chats (plain chat.jsonl / .gz under testrun_10b, read only) with the .275 engine:
//  - multi-step player turns: a GO followed by other steps (how each later step was resolved): natural frequency
//  - states where the pane's "Weiter" (journey.continue) would mean something else than the handler does
//  - states with two ready Guild contracts
import fs from 'node:fs'; import path from 'node:path'; import zlib from 'node:zlib';
import { engine, rootOf } from './lib.mjs';
const E = await engine(rootOf('275'));
const { continueOptions } = await E.imp('src/v4/intents.js');
const { journeyReady } = await E.imp('src/v4/catalog.js');
const { contractReady } = await E.imp('src/v4/guild.js');
const { contracts } = await E.imp('src/v4/domain.js');
const ROOT = '/home/user/Claude-AI-RPG-Game/testrun_10b';
function* walk(dir) { for (const e of fs.readdirSync(dir, { withFileTypes: true })) { const p = path.join(dir, e.name); if (e.isDirectory()) yield* walk(p); else if (e.isFile()) yield p; } }
const parse = (text) => { const msgs = []; for (const line of text.split('\n')) { if (!line.trim()) continue; let o; try { o = JSON.parse(line); } catch { return null; } if (o && typeof o === 'object' && 'mes' in o) msgs.push(o); } return msgs; };
const files = [...walk(ROOT)].filter((f) => /\.jsonl(\.gz)?$/.test(f));
const seen = new Set();
const stat = { chats: 0, v4: 0, playerTurns: 0, withGo: 0, goPlusLater: 0, later: {}, twoReady: 0, twoReadyChats: new Set(), continueStates: 0, continueMismatch: [], continueClarify: [] };
const examples = [];
const limit = Number(process.argv[2] || 1e9);
for (const file of files) {
    let chat;
    try { chat = parse(/\.gz$/.test(file) ? zlib.gunzipSync(fs.readFileSync(file)).toString('utf8') : fs.readFileSync(file, 'utf8')); } catch { continue; }
    if (!chat?.length || !chat.some((m) => m.extra?.avereth?.events?.length)) continue;
    const key = chat.length + '|' + String(chat.at(-1).mes).slice(0, 80) + '|' + String(chat[1]?.mes).slice(0, 40);
    if (seen.has(key)) continue; seen.add(key);
    stat.chats++;
    if (stat.chats > limit) break;
    let v4; try { v4 = E.campaignRuntime(chat) === 'v4'; } catch { v4 = false; }
    if (!v4) continue;
    stat.v4++;
    const rel = path.relative(ROOT, file);
    // player turns with a GO and later steps
    chat.forEach((m, i) => {
        if (!m.is_user) return;
        const o = (m.extra?.avereth?.events || []).findLast?.((e) => e.t === 'outcome.recorded')?.d?.outcome;
        if (!o?.resolutions?.length) return;
        stat.playerTurns++;
        const res = [...o.resolutions].sort((a, b) => a.seq - b.seq);
        const g = res.findIndex((r) => ['go', 'journey.continue'].includes(r.type) && r.status === 'authorized');
        if (g < 0) return;
        stat.withGo++;
        const later = res.slice(g + 1);
        if (!later.length) return;
        stat.goPlusLater++;
        for (const r of later) { const k = `${r.type}:${r.status}${r.reason ? `(${r.reason})` : ''}${r.condition ? `[${r.condition}]` : ''}`; stat.later[k] = (stat.later[k] || 0) + 1; }
        if (examples.length < 400) examples.push({ rel, i, text: String(m.mes).slice(0, 160), res: res.map((r) => `${r.type}:${r.status}${r.reason ? `(${r.reason})` : ''}`) });
    });
    // states (incremental fold)
    let st = null;
    for (let i = 0; i < chat.length; i++) {
        let f; try { f = E.foldChat(chat, i + 1, st ? { state: st, index: i } : null); } catch { break; }
        if (f.failures.length) break;
        st = f.state;
        if (chat[i].is_user || !st?.entities?.pc?.sheet || st.mode !== 'story') continue;
        try {
            const ready = contracts(st).filter((q) => q.status === 'active' && contractReady(st, E.content, q, { c: true })?.ok);
            if (ready.length >= 2) { stat.twoReady++; stat.twoReadyChats.add(rel); }
            const jr = journeyReady(st, { c: true });
            if (jr) {
                stat.continueStates++;
                const opts = continueOptions(st, { c: true });
                if (opts.length > 1) stat.continueClarify.push({ rel, i, jr: jr.label, opts: opts.map((o) => `${o.kind}:${o.label}`) });
                else if (opts[0]?.kind === 'intent') stat.continueMismatch.push({ rel, i, jr: jr.label, goes: `${opts[0].label} (${opts[0].place})`, at: st.scene.at });
            }
        } catch (e) { /* older records */ }
    }
}
stat.twoReadyChats = [...stat.twoReadyChats];
const top = Object.entries(stat.later).sort((a, b) => b[1] - a[1]);
fs.writeFileSync('out_scan_real.json', JSON.stringify({ stat, examples }, null, 1));
console.log(JSON.stringify({ ...stat, later: undefined, continueMismatch: stat.continueMismatch.length, continueClarify: stat.continueClarify.length }, null, 1));
console.log('later steps behind an authorized GO:'); for (const [k, n] of top) console.log(String(n).padStart(5), k);
console.log('continue mismatch (first 12):', JSON.stringify(stat.continueMismatch.slice(0, 12), null, 1));
console.log('continue clarify (first 8):', JSON.stringify(stat.continueClarify.slice(0, 8), null, 1));
