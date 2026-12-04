// A / C-offen / C-modified comparison: a blind copy of one run folder for the evaluators (originals stay untouched).
// Copies chat.jsonl, player.jsonl, chat-completions.jsonl, calls.json, report.md and digest.json/.md under a neutral name and
// removes what tells the variant apart without being part of play: the C diagnosis (extract.applied c_open, moves.c_open,
// moves.c_mod_*), the build commit and the run id. Nothing else changes.
//   node blind.mjs <run folder> <blind folder>
import fs from 'node:fs';
import path from 'node:path';

const [src, dst] = process.argv.slice(2);
fs.mkdirSync(dst, { recursive: true });
const runId = path.basename(src);
const scrub = (o) => {
    if (Array.isArray(o)) return o.map(scrub);
    if (!o || typeof o !== 'object') return o;
    const r = {};
    for (const [k, v] of Object.entries(o)) {
        if (k === 'c_open' || /^c_mod_/.test(k)) continue;
        r[k] = scrub(v);
    }
    if (r.moves && typeof r.moves === 'object' && !Object.keys(r.moves).length) delete r.moves;
    return r;
};
const text = (s) => s.split(runId).join('RUN').replace(/\b[0-9a-f]{40}\b|\b[0-9a-f]{12}\b/g, '<commit>');
for (const f of ['chat.jsonl', 'player.jsonl', 'chat-completions.jsonl']) {
    if (!fs.existsSync(path.join(src, f))) continue;
    const lines = fs.readFileSync(path.join(src, f), 'utf8').split('\n').filter(Boolean).map((l) => JSON.stringify(scrub(JSON.parse(l))));
    fs.writeFileSync(path.join(dst, f), text(lines.join('\n')) + '\n');
}
for (const f of ['calls.json', 'digest.json']) {
    if (!fs.existsSync(path.join(src, f))) continue;
    const j = scrub(JSON.parse(fs.readFileSync(path.join(src, f), 'utf8')));
    if (f === 'digest.json') { j.runDir = 'RUN'; j.engine = '<engine>'; }
    fs.writeFileSync(path.join(dst, f), text(JSON.stringify(j, null, 1)));
}
// the digest's markdown again from the scrubbed json lines (its Applied line carried the diagnosis)
if (fs.existsSync(path.join(src, 'digest.md'))) {
    const md = fs.readFileSync(path.join(src, 'digest.md'), 'utf8').split('\n')
        .map((l) => (l.startsWith('**Applied:** ') ? `**Applied:** ${JSON.stringify(scrub(JSON.parse(l.slice(13) || 'null')))}` : l)).join('\n');
    fs.writeFileSync(path.join(dst, 'digest.md'), text(md.replace(/^# Digest .*$/m, '# Digest RUN')));
}
if (fs.existsSync(path.join(src, 'report.md'))) fs.writeFileSync(path.join(dst, 'report.md'), text(fs.readFileSync(path.join(src, 'report.md'), 'utf8')));
console.log(`blind copy ${dst}`);
