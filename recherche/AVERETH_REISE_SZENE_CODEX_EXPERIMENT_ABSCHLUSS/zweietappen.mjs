// node zweietappen.mjs /pfad/zum/produkt/avereth-engine
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import zlib from 'node:zlib';

const product = process.argv[2];
if (!product) throw new Error('Engineverzeichnis erforderlich.');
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
for (const mode of ['complete', 'missing', 'missing_explicit', 'missing_stop']) {
    const report = structuredClone(original);
    if (mode !== 'complete') report.deltas = report.deltas.filter(d => d.seq !== 3);
    for (const delta of report.deltas.filter(d => d.seq >= 4)) {
        if (mode === 'missing_explicit') delta.scene = physiker;
        if (mode === 'missing_stop') delta.stop = 3;
    }
    const turn = await playTurn(prefix, player, prose, {
        plan: [PLAN(plan)], extract: mode === 'complete' ? [EXTRACT(report)] :
            [EXTRACT(report), { ...EXTRACT(report), purpose:'extract_repair' }]
    });
    const output = await observe(turn.chat, turn.x);
    assert.deepEqual(output.errors, []);
    assert.deepEqual(output.reloadErrors, []);
    assert.deepEqual(output.state, output.reloaded);
    const object = Object.values(output.state.objects).find(o => o.name === bowl);
    // Guess the same stable object id when the bowl is absent. Both worlds receive a real next input.
    const id = object?.id || 'obj.blue_ceramic_bowl';
    const take = await playTurn(turn.chat, '*i take the blue ceramic bowl*', 'Alaric reaches for the bowl.', {
        plan:[PLAN([{seq:1,type:'take',object:id,quote:'i take the blue ceramic bowl'}])],
        extract:[EXTRACT({scene:null,expected:{},deltas:[]})]
    });
    const after = await observe(take.chat, take.x);
    assert.deepEqual(after.state, after.reloaded);
    const finalObject = Object.values(after.state.objects).find(o => o.name === bowl);
    results.push({mode, at:output.state.scene.at, brenAt:output.state.entities['npc.bren'].at,
        brenPresent:output.state.scene.present.includes('npc.bren'), bowl:findBowl(output.state),
        afterTake:finalObject?.holder || null, missed:output.record.end?.missed || [],
        denied:output.record.rejected || [], calls:turn.asked, nextCalls:take.asked});
}
console.log(JSON.stringify({commit:execFileSync('git',['-C',product,'rev-parse','HEAD'],{encoding:'utf8'}).trim(),
    basis:'User24 archived prefix plus scripted two-leg route; stop points to the reported arrival sequence',results},null,2));
