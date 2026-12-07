// Zwei ausgesuchte Originalpräfixe. Produktordner und Dokumentationscheckout als Argumente.
// stdout = JSON. Kein Provider. Die Probe ändert nur die Reihenfolge im X-Bericht.
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const [engine, docs] = process.argv.slice(2);
const fromEngine = (file) => import(pathToFileURL(path.resolve(engine, file)).href);
const { loadProductContent } = await fromEngine('tests/helpers.js');
const { processReplyAny, runExtraction } = await fromEngine('src/v4/runtime.js');
const { foldChat } = await fromEngine('src/host.js');
const { sceneHandles } = await fromEngine('src/v4/scene_handles.js');
const content = await loadProductContent();
const source = 'testrun_10b/openrouter-20261205-opt-reise/K1-seed288-explorativ/chat.jsonl.xz';
const lines = execFileSync('xz', ['-dc', path.resolve(docs, source)], { encoding: 'utf8', maxBuffer: 32 * 1024 * 1024 });
const chat = lines.trim().split('\n').map(line => JSON.parse(line)).filter(m => 'mes' in m);

async function apply(index, ordering) {
    const prefix = structuredClone(chat.slice(0, index + 1));
    const reply = prefix[index];
    const raw = reply.extra.avereth.extraction.raw;
    if (ordering) {
        const bySequence = new Map(raw.deltas.map(d => [d.seq, d]));
        assert.deepEqual([...ordering].sort((a, b) => a - b), [...bySequence.keys()].sort((a, b) => a - b));
        raw.deltas = ordering.map((seq, i) => ({ ...bySequence.get(seq), seq: i + 1 }));
    }
    reply.extra = {};
    processReplyAny(prefix, index, content, {});
    let calls = 0;
    await runExtraction(prefix, index, content, async () => {
        calls++;
        return JSON.stringify(raw);
    });
    const record = reply.extra.avereth;
    const state = foldChat(prefix).state;
    const loaded = foldChat(JSON.parse(JSON.stringify(prefix))).state;
    assert.deepEqual(state.scene, loaded.scene);
    return {
        message: index, order: ordering || 'original', calls, status: record.extraction.status,
        location: state.scene.at, moves: record.events.filter(e => e.t === 'scene.moved').map(e => e.d.at),
        handles: sceneHandles(state, content), clock: state.clock.minute,
        refused: record.events.filter(e => e.t === 'delta.rejected').map(e => [e.d.item.type, e.d.rule]),
        end: record.end, reloadSceneEqual: true
    };
}

// Kleiner Offline-Vergleich auf derselben archivierten X-Antwort: Die erste Auswertung
// liefert das bestätigte Ziel als Orakel. Prüfe nur eine vorgezogene Zielperson und
// ihren Wahrnehmungsbericht in einem abgeschlossenen Weg. Andere Fälle bleiben liegen.
function arrivalBeforePerson(index, baseline) {
    const ds = chat[index].extra.avereth.extraction.raw.deltas;
    const end = ds.findLast(d => d.type === 'arrive');
    if (!end || end.at !== baseline.location || baseline.moves.at(-1) !== end.at) return null;
    const persons = ds.filter(d => d.seq < end.seq && d.type === 'person.new' && d.present && d.at === end.at);
    if (persons.length !== 1) return null;
    const person = persons[0];
    const group = ds.filter(d => d === person || (d.seq > person.seq && d.seq < end.seq &&
        d.type === 'aware' && d.who === person.ref));
    // Andere räumliche Aktionen zwischen den Belegen wären für diese Probe mehrdeutig.
    if (!ds.filter(d => d.seq > person.seq && d.seq < end.seq).every(d => group.includes(d) || d.type === 'fact')) return null;
    const rest = ds.filter(d => !group.includes(d));
    rest.splice(rest.indexOf(end) + 1, 0, ...group);
    return rest.map(d => d.seq);
}

const results = [
    await apply(40), await apply(40, [1, 2, 6, 3, 4, 5]),
    await apply(88), await apply(88, [1, 2, 4, 3, 5])
];
for (const [original, reordered] of [[results[0], results[1]], [results[2], results[3]]]) {
    assert.equal(original.status, 'applied');
    assert.equal(reordered.status, 'applied');
    assert.equal(original.calls, 1);
    assert.equal(reordered.calls, 1);
    assert.deepEqual(reordered.moves, original.moves);
    assert.equal(reordered.location, original.location);
    assert.equal(reordered.clock, original.clock);
}
assert.ok(!('npc.alderwatch_guild_scribe' in results[0].handles));
assert.ok('npc.alderwatch_guild_scribe' in results[1].handles);
assert.ok(!('npc.watcher_west_gate_a' in results[2].handles));
assert.ok(!('npc.watcher_west_gate_a' in results[3].handles));
const paired = [];
for (const [index, baseline] of [[40, results[0]], [88, results[2]]]) {
    const order = arrivalBeforePerson(index, baseline);
    paired.push(await apply(index, order));
}
assert.deepEqual(paired[0].handles, results[1].handles);
assert.deepEqual(paired[1], results[2]);
console.log(JSON.stringify({ source, product: '0f3ef322', results, paired }, null, 2));
