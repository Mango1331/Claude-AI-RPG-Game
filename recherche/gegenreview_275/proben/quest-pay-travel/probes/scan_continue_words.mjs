// Archived chats: player messages that say "continue / keep going / press on / onward": which travel command did the
// real planner issue (journey.continue or go), and was a goal journey (JOURNEY READY by an intent) open at that time?
import fs from 'node:fs'; import path from 'node:path'; import zlib from 'node:zlib';
const ROOT = '/home/user/Claude-AI-RPG-Game/testrun_10b';
function* walk(dir) { for (const e of fs.readdirSync(dir, { withFileTypes: true })) { const p = path.join(dir, e.name); if (e.isDirectory()) yield* walk(p); else if (e.isFile()) yield p; } }
const parse = (text) => { const msgs = []; for (const line of text.split('\n')) { if (!line.trim()) continue; let o; try { o = JSON.parse(line); } catch { return null; } if (o && typeof o === 'object' && 'mes' in o) msgs.push(o); } return msgs; };
const seen = new Set();
const out = { chats: 0, turnsWithWords: 0, continueCmd: 0, goCmd: 0, both: 0, neither: 0 };
const ex = { 'journey.continue': [], go: [] };
const all = { authorized: 0, refused: 0, clarify: 0, quotes: [] };
for (const file of [...walk(ROOT)].filter((f) => /\.jsonl(\.gz)?$/.test(f))) {
    let chat; try { chat = parse(/\.gz$/.test(file) ? zlib.gunzipSync(fs.readFileSync(file)).toString('utf8') : fs.readFileSync(file, 'utf8')); } catch { continue; }
    if (!chat?.length || !chat.some((m) => m.extra?.avereth?.events?.length)) continue;
    const key = chat.length + '|' + String(chat.at(-1).mes).slice(0, 80) + '|' + String(chat[1]?.mes).slice(0, 40);
    if (seen.has(key)) continue; seen.add(key);
    out.chats++;
    for (const m of chat) {
        if (!m.is_user) continue;
        const o = (m.extra?.avereth?.events || []).findLast?.((e) => e.t === 'outcome.recorded')?.d?.outcome;
        if (!o?.resolutions) continue;
        for (const r of o.resolutions.filter((x) => x.type === 'journey.continue')) { all[r.status] = (all[r.status] || 0) + 1; if (r.status === 'authorized' && all.quotes.length < 400) all.quotes.push(String(r.quote || '').slice(0, 70)); }
        if (!/\b(continu\w*|keep going|keep walking|press on|onwards?|carry on|go on)\b/i.test(String(m.mes))) continue;
        out.turnsWithWords++;
        const types = new Set(o.resolutions.filter((r) => r.status === 'authorized' || r.status === 'refused').map((r) => r.type));
        const c = types.has('journey.continue'), g = types.has('go');
        if (c && g) out.both++; else if (c) out.continueCmd++; else if (g) out.goCmd++; else out.neither++;
        if (c && ex['journey.continue'].length < 8) ex['journey.continue'].push(String(m.mes).slice(0, 110));
        if (g && !c && ex.go.length < 8) ex.go.push(String(m.mes).slice(0, 110));
    }
}
console.log(JSON.stringify(out));
console.log(JSON.stringify({ authorized: all.authorized, refused: all.refused, clarify: all.clarify }));
const tally = {}; for (const q of all.quotes) { const k = q.toLowerCase().replace(/[^a-z ]/g, '').trim().split(/\s+/).slice(0, 5).join(' '); tally[k] = (tally[k] || 0) + 1; }
console.log('quotes of authorized journey.continue (top 14):', JSON.stringify(Object.entries(tally).sort((a, b) => b[1] - a[1]).slice(0, 14)));
console.log('journey.continue examples:', JSON.stringify(ex['journey.continue'], null, 1));
console.log('go examples:', JSON.stringify(ex.go, null, 1));
