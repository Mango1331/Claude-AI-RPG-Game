// Natural frequency in the archived chats: refused steps by type, conditionals completed/refused/expired on the reply.
import fs from 'node:fs'; import path from 'node:path'; import zlib from 'node:zlib';
const ROOT = '/home/user/Claude-AI-RPG-Game/testrun_10b';
function* walk(dir) { for (const e of fs.readdirSync(dir, { withFileTypes: true })) { const p = path.join(dir, e.name); if (e.isDirectory()) yield* walk(p); else if (e.isFile()) yield p; } }
const parse = (text) => { const msgs = []; for (const line of text.split('\n')) { if (!line.trim()) continue; let o; try { o = JSON.parse(line); } catch { return null; } if (o && typeof o === 'object' && 'mes' in o) msgs.push(o); } return msgs; };
const seen = new Set();
const st = { chats: 0, turns: 0, refused: {}, completedOk: 0, completedRefused: {}, expired: {}, dupUnderstood: 0, dupExamples: [], turnsWithGo: 0, extractionMs: [] };
for (const file of [...walk(ROOT)].filter((f) => /\.jsonl(\.gz)?$/.test(f))) {
    let chat; try { chat = parse(/\.gz$/.test(file) ? zlib.gunzipSync(fs.readFileSync(file)).toString('utf8') : fs.readFileSync(file, 'utf8')); } catch { continue; }
    if (!chat?.length || !chat.some((m) => m.extra?.avereth?.events?.length)) continue;
    const key = chat.length + '|' + String(chat.at(-1).mes).slice(0, 80) + '|' + String(chat[1]?.mes).slice(0, 40);
    if (seen.has(key)) continue; seen.add(key);
    st.chats++;
    let lastOutcome = null;
    for (const m of chat) {
        const r = m.extra?.avereth; if (!r) continue;
        if (m.is_user) {
            const o = (r.events || []).findLast?.((e) => e.t === 'outcome.recorded')?.d?.outcome;
            lastOutcome = o || null;
            if (!o?.resolutions?.length) continue;
            st.turns++;
            if ((o.auth?.gos || []).length) st.turnsWithGo++;
            for (const x of o.resolutions) if (x.status === 'refused') { const k = `${x.type}: ${String(x.reason || '').replace(/[0-9]+/g, 'N').slice(0, 50)}`; st.refused[k] = (st.refused[k] || 0) + 1; }
            const lines = o.resolutions.map((x) => `${x.quote}|${x.type}|${x.status}|${x.reason || ''}`);
            const dup = lines.filter((l, i) => lines.indexOf(l) !== i && /refused|clarify/.test(l));
            if (dup.length) { st.dupUnderstood++; if (st.dupExamples.length < 6) st.dupExamples.push({ file: path.relative(ROOT, file), dup: dup[0].slice(0, 140) }); }
        } else {
            const type = (seq) => lastOutcome?.resolutions?.find((x) => x.seq === seq)?.type || '?';
            for (const e of r.events || []) {
                if (e.t === 'cmd.completed') { if (e.d.ok) st.completedOk++; else { const k = `${type(e.d.seq)}: ${String(e.d.reason || '').replace(/[0-9]+/g, 'N').slice(0, 60)}`; st.completedRefused[k] = (st.completedRefused[k] || 0) + 1; } }
                if (e.t === 'cmd.expired') { const k = type(e.d.seq); st.expired[k] = (st.expired[k] || 0) + 1; }
            }
            if (Number.isFinite(r.extraction?.ms) && r.extraction.status === 'applied') st.extractionMs.push(r.extraction.ms);
        }
    }
}
const sortObj = (o) => Object.entries(o).sort((a, b) => b[1] - a[1]);
const ms = st.extractionMs.sort((a, b) => a - b);
console.log(JSON.stringify({ chats: st.chats, turns: st.turns, turnsWithGo: st.turnsWithGo, completedOk: st.completedOk, dupUnderstoodTurns: st.dupUnderstood, extraction: { n: ms.length, median_s: ms[Math.floor(ms.length / 2)] / 1000, p90_s: ms[Math.floor(ms.length * 0.9)] / 1000, max_s: ms.at(-1) / 1000 } }, null, 1));
console.log('refused steps at the player turn (top 30):'); for (const [k, n] of sortObj(st.refused).slice(0, 30)) console.log(String(n).padStart(5), k);
console.log('conditionals refused at the desk on arrival (cmd.completed ok:false):'); for (const [k, n] of sortObj(st.completedRefused)) console.log(String(n).padStart(5), k);
console.log('conditionals expired (cmd.expired):'); for (const [k, n] of sortObj(st.expired)) console.log(String(n).padStart(5), k);
console.log('duplicate refused/unclear lines examples:', JSON.stringify(st.dupExamples, null, 1));
