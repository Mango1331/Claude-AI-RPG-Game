// Natural-play estimate: what did a narrated turn of pure administration (use/take/drop/equip/unequip only) cost in the
// archived real chats: minutes booked by the reply, the PULSE draw of the turn. Reads stored records only (no engine run).
import fs from 'node:fs';
import path from 'node:path';
import { gunzipSync } from 'node:zlib';
const ROOT = '/home/user/Claude-AI-RPG-Game/testrun_10b';
const files = [];
(function walk(d) { for (const e of fs.readdirSync(d, { withFileTypes: true })) { const p = path.join(d, e.name); if (e.isDirectory()) walk(p); else if (/chat\.jsonl(\.gz)?$/.test(e.name)) files.push(p); } })(ROOT);
const ADMIN = new Set(['use', 'take', 'drop', 'equip', 'unequip']);
let turns = 0, rows = [];
const seen = new Set();
for (const f of files) {
    let raw;
    try { raw = fs.readFileSync(f); if (f.endsWith('.gz')) raw = gunzipSync(raw); } catch { continue; }
    const lines = String(raw).split('\n').filter(Boolean);
    const chat = [];
    for (const l of lines.slice(1)) { try { chat.push(JSON.parse(l)); } catch { /* skip */ } }
    for (let i = 0; i < chat.length; i++) {
        const m = chat[i];
        if (!m.is_user) continue;
        const r = m.extra?.avereth;
        const ev = r?.events || [];
        const interp = ev.find((e) => e.t === 'cmd.interpreted');
        if (!interp) continue;
        turns++;
        const cmds = interp.d.commands || [];
        if (!cmds.length || !cmds.every((c) => ADMIN.has(c.type))) continue;
        if (interp.d.source === 'native') continue;
        const res = ev.filter((e) => e.t === 'cmd.resolved').map((e) => `${e.d.type}:${e.d.status}`);
        if (!res.some((x) => /:resolved$/.test(x))) continue; // only turns where the engine itself booked the action
        const o = ev.findLast((e) => e.t === 'outcome.recorded')?.d.outcome;
        const pulse = o?.auth?.pulse;
        const reply = chat.slice(i + 1).find((x) => !x.is_user && !x.is_system);
        const rev = reply?.extra?.avereth?.events || [];
        const minutes = rev.filter((e) => e.t === 'time.advanced').reduce((n, e) => n + e.d.minutes, 0);
        const key = `${m.mes}|${JSON.stringify(cmds.map((c) => [c.type, c.object]))}|${minutes}|${pulse?.roll}`;
        if (seen.has(key)) continue; // the same turn archived in several copies
        seen.add(key);
        const obj = cmds.map((c) => `${c.type}(${typeof c.object === 'string' ? c.object.replace(/^obj\.|^item\./, '').slice(0, 28) : JSON.stringify(c.object).slice(0, 28)})`).join('+');
        rows.push({ file: path.relative(ROOT, f).slice(0, 48), i, text: String(m.mes).replace(/\n/g, ' ').slice(0, 60), cmds: obj, res: res.join(','), pulse: pulse ? (pulse.rolled ? `rolled p=${pulse.p} open=${pulse.open}${pulse.kind ? ' ' + pulse.kind : ''} ${pulse.frame}` : `no draw: ${pulse.reason}`) : 'no pulse', minutes, hostile: rev.filter((e) => e.t === 'combat.pending').length, extraction: reply?.extra?.avereth?.extraction?.status });
    }
}
console.log(`files ${files.length}, player turns with a plan ${turns}, distinct narrated pure-administration turns (engine-booked) ${rows.length}`);
for (const r of rows) console.log(`${r.file.padEnd(48)} #${String(r.i).padStart(3)} | ${r.cmds.padEnd(44)} | ${String(r.pulse).padEnd(40)} | reply min ${String(r.minutes).padStart(3)} | pending ${r.hostile} | "${r.text}"`);
const mins = rows.map((r) => r.minutes).sort((a, b) => a - b);
const rolled = rows.filter((r) => /^rolled/.test(r.pulse)), open = rows.filter((r) => /open=true/.test(r.pulse));
console.log(`minutes: n=${mins.length} zero=${mins.filter((x) => !x).length} median=${mins[Math.floor(mins.length / 2)]} mean=${(mins.reduce((a, b) => a + b, 0) / (mins.length || 1)).toFixed(1)} max=${mins.at(-1)}`);
console.log(`PULSE: drawn in ${rolled.length}/${rows.length}, open in ${open.length}; kinds: ${open.map((r) => r.pulse.match(/open=true (\w+)/)?.[1]).join(',')}`);
