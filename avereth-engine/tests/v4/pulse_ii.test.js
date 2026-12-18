import test from 'node:test';
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {loadProductContent} from '../helpers.js';
import {campaign} from './patch8_lib.js';
import {atlasPlaces} from '../../src/v4/geography.js';
import {travelPlan} from '../../src/v4/routes.js';
import {roadPulse} from '../../src/v4/pulse.js';

const c = await loadProductContent();
const routes = [
    ['alderwatch','matwick'], ['mast-end','asterhall'], ['redhurdle','blackgate'],
    ['second-bowl','black-mirror'], ['thornheart','peltwater'],
    ['tine','high-wool'], ['highfair','shellbank'],
];
async function atlas() {
    const s = (await campaign(c, {seed:1})).state();
    for (const [id,a] of atlasPlaces) if (a.kind === 'settlement' || a.type === 'wild') {
        s.places[id] = {id, name:a.name, atlas:id, parent:a.realm, realm:a.realm, kind:a.kind,
            known:a.type === 'wild' ? 'visited' : 'reported', tags:[]};
    }
    return s;
}
function decide(s, plan) {
    return roadPulse(s,c,{type:'travel',leg:{seq:1,go:{to:plan.to},minute:s.clock.minute}},plan);
}

// Frozen on .313 before adding families. Only mechanical fields, never prose,
// family IDs or whole saves. Keep the denominator (including quiet journeys).
test('PULSE II · .313 timing, opening, coarse kinds and first stops on seven atlas routes', async () => {
    const s = await atlas();
    const samples = [];
    for (const [start,end] of routes) {
        s.scene.at = 'town.'+start;
        const plan = travelPlan(s,c,s.scene.at,'town.'+end);
        assert.ok(plan.legs.some(l=>l.kind==='road'));
        for (const minute of [540,1180,1380]) for (let seed=1;seed<=24;seed++) {
            s.rng.seed = seed;
            s.clock.minute = minute;
            const d = decide(s,plan);
            samples.push([plan.minutes,d?.road.checks,d?.p,d?.roll,d?.phase,d?.halt,d?.passing]);
        }
    }
    assert.equal(createHash('sha256').update(JSON.stringify(samples)).digest('hex'), '84a6a829762540ac68f96ff8fbb0f7266f4520c9754fd648cfe1733514005a42');
});
