// Aufruf: node gpt_kontrollen.mjs <avereth-engine aus 606540fb>.
// Nur die ausdrücklich benannte Angabe der aufgezeichneten Modellantwort variiert.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const product = process.argv[2];
const load = name => import(pathToFileURL(path.resolve(product, name)));
const { foldChat, rec } = await load('src/host.js');
const { prepareGenerationAsync, processReplyAny, runExtraction } = await load('src/v4/runtime.js');
const { loadProductContent } = await load('tests/helpers.js');
const content = await loadProductContent();
const chat = fs.readFileSync(new URL('../originals/chat.jsonl', import.meta.url), 'utf8')
    .trim().split(/\r?\n/).slice(1).map(line => JSON.parse(line));
const bath = 'loc.glassmere.bathhouse_by_the_old_laundry_weir';
const town = 'loc.glassmere';
const shop = 'loc.glassmere.physikers_shop_on_tanners_row';
const pulse = {};
const go = {};

async function apply(prefix, index, answer) {
    const reply = prefix[index];
    delete reply.extra.avereth;
    delete reply.extra.display_text;
    processReplyAny(prefix, index, content);
    await runExtraction(prefix, index, content, async () => JSON.stringify(answer));
    const folded = foldChat(prefix);
    assert.deepEqual(folded.errors, []);
    assert.deepEqual(folded.failures, []);
    const record = rec(reply);
    assert.equal(record.extraction.status, 'applied');
    return { state: folded.state, record };
}

for (const scene of [null, 'here', bath, shop]) {
    const answer = structuredClone(rec(chat[60]).extraction.raw);
    answer.deltas.find(d => d.type === 'thread').scene = scene;
    const { state, record } = await apply(structuredClone(chat.slice(0, 61)), 60, answer);
    const outcome = record.events.find(e => e.t === 'pulse.outcome').d;
    pulse[String(scene)] = {
        at: state.scene.at, coins: state.entities.pc.sheet.coin_cp,
        threads: outcome.persisted.threads, rejected: record.rejected.map(r => [r.type, r.rule]),
    };
    assert.equal(state.scene.at, bath);
    assert.equal(state.entities.pc.sheet.coin_cp, 132);
}

for (const destination of ['original', town]) {
    const base = structuredClone(chat.slice(0, 62));
    const plan = JSON.parse(rec(chat[61]).plan.raw[0]);
    if (destination === town) plan.commands[0].to = town;
    delete base[61].extra.avereth;
    await prepareGenerationAsync(base, content, {llm: async () => JSON.stringify(plan)});
    const prefix = [...base, structuredClone(chat[62])];
    const answer = structuredClone(rec(chat[62]).extraction.raw);
    if (destination === town) answer.expected = { 1: { arrived: true } };
    const {state, record} = await apply(prefix, 62, answer);
    go[destination] = {
        at: state.scene.at, merchant: Boolean(state.entities['npc.physiker_tanners_row']),
        rejected: record.rejected.map(r => [r.type, r.rule]),
    };
}
assert.equal(pulse[bath].threads, 1);
assert.deepEqual(pulse[bath].rejected, [['arrive', 'no_go']]);
assert.equal(pulse.null.threads, 0);
assert.equal(pulse.here.threads, 0);
assert.equal(pulse[shop].threads, 0);
assert.equal(go.original.at, bath);
assert.equal(go[town].at, shop);
assert.equal(go[town].merchant, true);
console.log(JSON.stringify({ pulse, go }, null, 2));
