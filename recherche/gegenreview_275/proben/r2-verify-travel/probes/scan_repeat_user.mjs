import fs from 'node:fs'; import zlib from 'node:zlib'; import path from 'node:path';
const base = '/home/user/Claude-AI-RPG-Game/testrun_10b';
const files = [];
(function walk(d) { for (const e of fs.readdirSync(d, { withFileTypes: true })) { const p = path.join(d, e.name); if (e.isDirectory()) walk(p); else if (/chat[^/]*\.jsonl(\.gz)?$/i.test(e.name) || /ORIGINAL_CHAT[^/]*\.jsonl$/.test(e.name)) files.push(p); } })(base);
const norm = (t) => String(t || '').toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
for (const f of files.filter((f) => /\/user[-0-9]|\/user\d/.test(f))) {
    const t = /\.gz$/.test(f) ? zlib.gunzipSync(fs.readFileSync(f)).toString('utf8') : fs.readFileSync(f, 'utf8');
    const msgs = t.split('\n').filter((l) => l.trim()).map((l) => { try { return JSON.parse(l); } catch { return null; } }).filter((m) => m && typeof m === 'object' && 'mes' in m);
    const idx = msgs.map((m, i) => ({ m, i })).filter((x) => x.m.is_user);
    for (let k = 1; k < idx.length; k++) {
        const ga = (x) => { const o = x.m.extra?.avereth?.events?.findLast?.((e) => e.t === 'outcome.recorded')?.d?.outcome; const g = o?.auth?.gos?.[0]; return { to: g ? (typeof g.to === 'string' ? g.to : (g.journey || g.newName || null)) : null, pulse: o?.auth?.pulse ? { rolled: !!o.auth.pulse.rolled, reason: o.auth.pulse.reason ?? null } : null, hud: !!x.m.extra?.avereth_action_input }; };
        const a = ga(idx[k - 1]), b = ga(idx[k]);
        const same = norm(idx[k - 1].m.mes) === norm(idx[k].m.mes);
        if ((a.to && a.to === b.to) || same) console.log(`${path.relative(base, f)} #${idx[k - 1].i}/#${idx[k].i} sameText=${same} to=${b.to} hud=${b.hud} pulse=${JSON.stringify(b.pulse)}\n   A: ${JSON.stringify(String(idx[k - 1].m.mes).slice(0, 110))}\n   B: ${JSON.stringify(String(idx[k].m.mes).slice(0, 110))}`);
    }
}
