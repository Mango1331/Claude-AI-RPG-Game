// F2 frequency: in every archived chat (stored records only, no fold, no engine import), count consecutive player
// turns that (a) have the same first GO destination and (b) repeat the text word for word; and how PULSE answered.
import fs from 'node:fs'; import zlib from 'node:zlib'; import path from 'node:path';
const base = '/home/user/Claude-AI-RPG-Game/testrun_10b';
const files = [];
(function walk(d) { for (const e of fs.readdirSync(d, { withFileTypes: true })) { const p = path.join(d, e.name); if (e.isDirectory()) walk(p); else if (/chat[^/]*\.jsonl(\.gz)?$/i.test(e.name) || /ORIGINAL_CHAT[^/]*\.jsonl$/.test(e.name)) files.push(p); } })(base);
const norm = (t) => String(t || '').toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
let chats = 0, playerTurns = 0, travelTurns = 0, sameTo = 0, sameToRolled = 0, sameToRepeat = 0, sameText = 0, sameTextRepeat = 0, sameTextTravel = 0;
const userChats = { chats: 0, turns: 0, sameTo: 0, sameText: 0 };
const examples = [];
for (const f of files) {
    let t; try { t = /\.gz$/.test(f) ? zlib.gunzipSync(fs.readFileSync(f)).toString('utf8') : fs.readFileSync(f, 'utf8'); } catch { continue; }
    const msgs = t.split('\n').filter((l) => l.trim()).map((l) => { try { return JSON.parse(l); } catch { return null; } }).filter((m) => m && typeof m === 'object' && 'mes' in m);
    if (!msgs.length) continue;
    chats++;
    const user = /\/user[-0-9]|\/user\d/.test(f);
    if (user) userChats.chats++;
    const turns = msgs.filter((m) => m.is_user).map((m) => {
        const r = m.extra?.avereth; const o = r?.events?.findLast?.((e) => e.t === 'outcome.recorded')?.d?.outcome;
        const g = o?.auth?.gos?.[0];
        const to = g ? (typeof g.to === 'string' ? g.to : (g.journey || g.newName || null)) : null;
        const p = o?.auth?.pulse;
        return { mes: m.mes, to, pulse: p ? { rolled: !!p.rolled, reason: p.reason ?? null } : null };
    });
    playerTurns += turns.length; if (user) userChats.turns += turns.length;
    travelTurns += turns.filter((x) => x.to).length;
    for (let k = 1; k < turns.length; k++) {
        const a = turns[k - 1], b = turns[k];
        if (norm(a.mes) && norm(a.mes) === norm(b.mes)) {
            sameText++; if (user) userChats.sameText++;
            if (b.pulse?.reason === 'repeat') sameTextRepeat++;
            if (b.to) sameTextTravel++;
            if (examples.length < 12) examples.push(`same text: ${path.relative(base, f)} ${JSON.stringify(String(b.mes).slice(0, 60))} to=${b.to} pulse=${JSON.stringify(b.pulse)}`);
        }
        if (a.to && b.to && a.to === b.to) {
            sameTo++; if (user) userChats.sameTo++;
            if (b.pulse?.rolled) sameToRolled++;
            if (b.pulse?.reason === 'repeat') sameToRepeat++;
        }
    }
}
console.log(JSON.stringify({ files: files.length, chats, playerTurns, travelTurns, sameTo, sameToRolled, sameToRepeat, sameText, sameTextRepeat, sameTextTravel, userChats }, null, 1));
for (const e of examples) console.log(e);
