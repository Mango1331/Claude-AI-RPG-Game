// .287, Produktcommit 0f3ef322. Im vollständigen Produktcheckout ausführen:
// node zweietappen.mjs /pfad/zum/produkt/avereth-engine > zweietappen.json
// Ein partieller Export kann das fehlende Original aus einem zweiten Argument (Git-Checkout) lesen.
// Grundlage: tests/replay/movement_chain.test.js, T4 "two goals, two places".
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import zlib from 'node:zlib';

const product = process.argv[2];
if (!product) throw new Error('Das erste Argument muss zum avereth-engine-Verzeichnis von 0f3ef322 führen.');
const { playTurn, observe, PLAN, EXTRACT } = await import(pathToFileURL(path.resolve(product, 'tests/helpers/movement_chain.js')));
const fixturePath = 'tests/v4/fixtures/user24_originals.json.gz';
const fixtureFile = path.resolve(product, fixturePath);
const raw = fs.existsSync(fixtureFile) ? fs.readFileSync(fixtureFile)
    : execFileSync('git', ['-C', process.argv[3] || '.', 'show', '0f3ef322:avereth-engine/' + fixturePath], { maxBuffer: 64 * 1024 * 1024 });
const prefix = JSON.parse(zlib.gunzipSync(raw)).chat.slice(1, 62);

const bath = 'loc.glassmere.bathhouse_by_the_old_laundry_weir';
const lantern = 'loc.glassmere.lantern_stone_sellers_shop';
const physiker = 'loc.glassmere.physikers_shop_on_tanners_row';
const bowl = 'blue ceramic bowl';
prefix.at(-1).extra.avereth.events.push(
    { t: 'entity.created', d: { entity: { id: 'npc.bren', kind: 'npc', name: 'Bren', descriptors: ['porter with a pack frame'], traits: '', status: 'alive', at: bath, created: { turn: 1, minute: 0 }, card: {} } } },
    { t: 'scene.entered', d: { id: 'npc.bren', band: 'SHORT' } },
    { t: 'party.member', d: { who: 'npc.bren', mode: 'follow', standard: true, combat: false, watch: false, at: bath, previous: 0 } }
);
const player = '*i walk with Bren to the lantern-stone seller, then i go on alone to the physiker*';
const plan = [
    { seq: 1, type: 'go', to: lantern, quote: 'i walk with Bren to the lantern-stone seller' },
    { seq: 2, type: 'go', to: physiker, quote: 'then i go on alone to the physiker' }
];
const prose = "Alaric walked with Bren up the lane to the lantern-stone seller's shop. He left Bren at the counter and went on alone down Tanner's Row to the physiker's shop, where a lean man in spectacles looked up from his mortar. A blue ceramic bowl rested at the physiker’s feet.";
const original = { scene: null, expected: { 1: { arrived: true }, 2: { arrived: true } }, deltas: [
    { seq: 1, type: 'arrive', at: lantern, with: ['Bren'], evidence: "walked with Bren up the lane to the lantern-stone seller's shop", step: 1 },
    { seq: 2, type: 'time', during: 'travel', minutes: 10, evidence: "went on alone down Tanner's Row" },
    { seq: 3, type: 'arrive', at: physiker, evidence: "went on alone down Tanner's Row to the physiker's shop", step: 2 },
    { seq: 4, type: 'person.new', ref: 'the physiker', name: null, role: 'physiker', desc: ['lean man in spectacles'], present: true, evidence: 'a lean man in spectacles looked up from his mortar' },
    { seq: 5, type: 'object.new', name: bowl, kind: 'resource', qty: 1, holder: 'here' }
] };
const findBowl = state => Object.values(state.objects).find(object => object.name === bowl)?.holder?.loc ?? null;

const results = [];
for (const mode of ['complete', 'missing_second_arrival', 'missing_with_explicit_scene']) {
    const report = structuredClone(original);
    if (mode !== 'complete') report.deltas = report.deltas.filter(delta => delta.seq !== 3);
    if (mode === 'missing_with_explicit_scene') {
        for (const delta of report.deltas.filter(delta => delta.seq >= 4)) delta.scene = physiker;
    }
    const turn = await playTurn(prefix, player, prose, {
        plan: [PLAN(plan)], extract: [EXTRACT(report), { ...EXTRACT(report), purpose: 'extract_repair' }]
    });
    const output = await observe(turn.chat, turn.x);
    assert.deepEqual(output.errors, []);
    assert.deepEqual(output.reloadErrors, []);
    const row = {
        mode, calls: turn.asked, status: output.record.extraction.status,
        location: output.state.scene.at, locationAfterReload: output.reloaded.scene.at,
        bowlAt: findBowl(output.state), bowlAtAfterReload: findBowl(output.reloaded),
        brenPresent: output.reloaded.scene.present.includes('npc.bren'),
        missed: output.record.end.missed.map(item => item.to),
        rejected: (output.record.rejected || []).map(item => [item.type, item.rule]),
        dropped: output.record.end.dropped || {}
    };
    assert.equal(row.status, 'applied');
    assert.equal(row.locationAfterReload, mode === 'complete' ? physiker : lantern);
    assert.equal(row.location, row.locationAfterReload);
    assert.equal(row.bowlAtAfterReload, mode === 'complete' ? physiker : mode === 'missing_second_arrival' ? lantern : null);
    assert.equal(row.bowlAt, row.bowlAtAfterReload);
    assert.deepEqual(row.missed, mode === 'complete' ? [] : [physiker]);
    assert.deepEqual(row.calls.extract, mode === 'complete' ? ['extract'] : ['extract', 'extract_repair']);
    if (mode === 'missing_second_arrival') {
        const object = Object.values(output.state.objects).find(item => item.name === bowl);
        const take = await playTurn(turn.chat, '*i take the blue ceramic bowl*', 'Alaric picked it up.', {
            plan: [PLAN([{ seq: 1, type: 'take', object: object.id, quote: 'i take the blue ceramic bowl' }])],
            extract: [EXTRACT({ scene: null, expected: {}, deltas: [] })]
        });
        const afterTake = await observe(take.chat, take.x);
        assert.deepEqual(afterTake.reloadErrors, []);
        assert.equal(afterTake.reloaded.scene.at, lantern);
        assert.deepEqual(afterTake.reloaded.objects[object.id].holder, { entity: 'pc' });
        row.nextTake = {
            calls: take.asked, locationAfterReload: afterTake.reloaded.scene.at,
            holderAfterReload: afterTake.reloaded.objects[object.id].holder
        };
    }
    results.push(row);
}
console.log(JSON.stringify({ product: '0f3ef322', fixture: fixturePath, basis: 'synthetic T4 on archived User24 prefix', results }, null, 2));
