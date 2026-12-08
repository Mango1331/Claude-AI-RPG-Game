// K3 counter-probe on a finished run: every Guild hunt (quest.hunt) whose notice names its place differently from the place
// it resolved to (variant resolved), and every Guild-created place with a population that is an attribute variant of another
// place (duplicate). Final folded state with the run's own engine. Usage: node k3_gelegenheit.mjs <engine> <chat.jsonl[.xz]>…
import { execFileSync } from 'node:child_process';
import { writeFileSync, mkdtempSync } from 'node:fs';
import { tmpdir } from 'node:os';
const [engine, ...files] = process.argv.slice(2);
const { loadChat } = await import(`${engine}/tests/helpers/movement_chain.js`);
const { foldChat } = await import(`${engine}/src/host.js`);
const book = await import(`${engine}/src/v4/place_book.js`);
const variant = book.attributeVariant || ((a, b) => { const x = book.placeLabel(a), y = book.placeLabel(b); return x !== y && (x.endsWith(' ' + y) || y.endsWith(' ' + x)); });
const dir = mkdtempSync(tmpdir() + '/k3g-');
for (const f of files) {
    let path = f;
    if (f.endsWith('.xz')) { path = `${dir}/${f.split('/').slice(-2).join('_').replace(/\.xz$/, '')}`; writeFileSync(path, execFileSync('xz', ['-dc', f], { maxBuffer: 1 << 30 })); }
    let s; try { s = foldChat(loadChat(path)).state; } catch (e) { console.log(f, 'fold fails', e.message.slice(0, 100)); continue; }
    const places = Object.values(s.places || {}), name = (id) => s.places?.[id]?.name;
    const out = { run: f.split('/').slice(-2, -1)[0], hunts: [], duplicates: [] };
    for (const q of Object.values(s.quests || {})) {
        if (!q?.hunt?.at) continue;
        const where = (q.objectives || []).find((o) => o.verb === 'DEFEAT')?.where ?? null;
        out.hunts.push({ quest: q.id, notice: where, at: q.hunt.at, at_name: name(q.hunt.at), by: s.places?.[q.hunt.at]?.by ?? 'content',
            resolved_variant: !!(where && name(q.hunt.at) && book.placeLabel(where) !== book.placeLabel(name(q.hunt.at))) });
    }
    for (const p of places.filter((p) => p.population && p.by === 'guild'))
        for (const o of places) if (o.id !== p.id && o.kind !== 'settlement' && o.kind !== 'realm' && variant(p.name, o.name)) out.duplicates.push([p.id, p.name, o.id, o.name]);
    console.log(JSON.stringify(out));
}
