import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { gunzipSync } from 'node:zlib';
import { applyWorld } from '../../src/v4/world.js';
import { loadProductContent } from '../helpers.js';

const cases = JSON.parse(gunzipSync(readFileSync(new URL('./fixtures/user12_travel.json.gz',import.meta.url))));
const content = await loadProductContent();
const play = ({state,raw,prose,index}) => applyWorld(state,content,raw,{prose,msg:index});

test('User12 takes the established route to the Dungeon entrance with no duplicate section', () => {
    const {state,events} = play(cases.exit);
    assert.equal(state.scene.at,'loc.mossback_warrens');
    assert.ok(!events.some(e=>e.t==='place.created' && /entry tunnel/i.test(e.d.place.name)));
});

// .285 E4a (Fachplan §3.5, §4.4 I3, B1): his way back out ends at the gate by the step's own receipt – the place the report
// declares as the Dungeon's and names as reached (expected.1.at), its last arrival – not by a list of entrance words
// (gateAlias of before: "entry tunnel", "dungeon exit" …); without the receipt's place nothing binds it
test('User12 E4a: the way back out reaches the gate under any name its receipt gives; without the receipt\'s place he stays inside', () => {
    const renamed = structuredClone(cases.exit);
    renamed.raw = JSON.parse(JSON.stringify(renamed.raw).replaceAll('entry tunnel of Mossback Warrens', 'dry hollow by the first bend'));
    const out = play(renamed);
    assert.equal(out.state.scene.at,'loc.mossback_warrens','until E4a: in the chief\'s fire chamber, the arrival refused');
    assert.ok(!out.events.some(e=>e.t==='place.created' && /dry hollow/i.test(e.d.place.name)));
    for (const receipt of [{arrived:true},{arrived:false,at:renamed.raw.expected[1].at}]) {
        const loose = structuredClone(renamed);
        loose.raw.expected[1] = {...loose.raw.expected[1],...receipt,...(receipt.at ? {} : {at:null})};
        const r = play(loose);
        assert.equal(r.state.scene.at,cases.exit.state.scene.at,JSON.stringify(receipt));
        assert.ok(r.rejected.some(x=>x.type==='arrive'),JSON.stringify(receipt));
    }
});

// Arch-Paket 2 (§13.3.3): the paid loft is the inn itself; going up to it neither moves him elsewhere nor makes a room place
test('User12 reaches the explicitly selected, paid loft without buying it again (Arch-Paket 2: the loft is the inn)', () => {
    const {state,events} = play(cases.loft);
    assert.equal(state.scene.at,cases.loft.state.scene.at);
    assert.ok(!events.some(e=>e.t==='place.created'));
    assert.ok(!events.some(e=>e.t==='coin.changed'||e.t==='resource.changed'));
    for (const input of ['I only want to pay. I stay here.','I equip my robe.','Where is the loft?']) {
        const copy = structuredClone(cases.loft);
        copy.state.last.input = input;
        assert.equal(play(copy).state.scene.at,copy.state.scene.at,input);
    }
});
