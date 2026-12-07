// Feed the per-run digest.json made with the archived ABC2 digest2.mjs using each arm's own engine.
// Keep the private key and originals with the coordinator. Release the two neutral projections in order.
import fs from 'node:fs';
import path from 'node:path';
import { randomInt } from 'node:crypto';

const [destination, ...inputs] = process.argv.slice(2);
if (!destination || inputs.length < 2) throw new Error('Usage: node blind_playability.mjs NEW_DIRECTORY DIGEST.json DIGEST.json [...]');
const files = inputs.map(file => fs.realpathSync(file));
if (new Set(files).size !== files.length) throw new Error('A digest was supplied twice');
const runs = files.map(file => {
    const { turns } = JSON.parse(fs.readFileSync(file, 'utf8'));
    if (!Array.isArray(turns)) throw new Error('No turns in ' + file);
    return { file, turns };
});
for (let i = runs.length - 1; i > 0; i--) {
    const j = randomInt(i + 1);
    [runs[i], runs[j]] = [runs[j], runs[i]];
}
fs.mkdirSync(destination, { mode: 0o700 });
for (const stage of ['story', 'state']) fs.mkdirSync(path.join(destination, stage));
const keys = {};
for (const [index, run] of runs.entries()) {
    const name = 'R' + String(index + 1).padStart(2, '0');
    keys[name] = run.file;
    const story = run.turns.map(t => ({ turn: t.turn, player: t.player, reply: t.reply, prose: t.prose }));
    const state = run.turns.map((t, i) => ({
        turn: t.turn, before: t.where_before, after: t.where_after, present: t.present_after,
        moved: t.engine.moved, entered: t.engine.entered, created: t.engine.created,
        next_player: run.turns[i + 1]?.player ?? null
    }));
    for (const [stage, rows] of [['story', story], ['state', state]]) {
        const data = rows.map(row => JSON.stringify(row)).join('\n');
        fs.writeFileSync(path.join(destination, stage, name + '.jsonl'), data + (rows.length ? '\n' : ''));
    }
}
fs.writeFileSync(path.join(destination, 'key.private.json'), JSON.stringify(keys, null, 2) + '\n', { mode: 0o600 });
