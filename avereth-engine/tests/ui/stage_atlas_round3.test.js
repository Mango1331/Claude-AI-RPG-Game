// The stage can replace the old travel tab only if the available keys are
// exactly the same, even for an archive, a gate, or a combined way out.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { gunzipSync } from 'node:zlib';
import { loadProductContent } from '../helpers.js';
import { foldChat } from '../../src/host.js';
import { travelOptions, travelCommands } from '../../src/v4/travel_options.js';
import { atlasModel, atlasTrail } from '../../src/ui/stage/atlas-model.js';
import { nearbyWays } from '../../src/ui/stage/encounters.js';

const content = await loadProductContent();
const chat = JSON.parse(gunzipSync(fs.readFileSync(new URL('../v4/fixtures/user30_288.json.gz',import.meta.url)))).chat;
const state = n => structuredClone(foldChat(chat,n).state);

test('Atlas III | every group and restriction survives projection. The shortcuts offer only open drafts', () => {
    for (const n of [65,81,83,89,93,97,99,199]) {
        const s = state(n), before = structuredClone(s);
        const travel = travelOptions(s,content);
        const model = atlasModel(s,content);
        assert.deepEqual(model.groups,travel.groups);
        assert.deepEqual(model.party,travel.party);
        const keys = model.groups.flatMap(g=>g.options.map(o=>o.key));
        assert.deepEqual(keys.sort(),travel.options.map(o=>o.key).sort());
        const ways = nearbyWays(s,content);
        for (const w of ways) assert.ok(travel.options.some(o=>o.key===w.key && !o.disabled));
        assert.deepEqual(s,before);
        if (n===81) assert.deepEqual(ways,[]);
        if (n===89) {
            assert.ok(ways.some(w=>w.route==='back' && w.key==='go:loc.old_crown_catacombs.l1_s2:'));
            assert.ok(ways.some(w=>w.route==='exit' && w.key==='go:loc.old_crown_catacombs:'));
            assert.ok(ways.some(w=>w.route==='steps' && w.key==='go:new:on'));
        }
        if (n===97) {
            assert.ok(ways.some(w=>w.key==='go:loc.alderwatch.guild_hall:'));
            for (const [key,scope] of [['go:new:down','action'],['go:loc.alderwatch.guild_hall:','destination']]) {
                const o = travel.options.find(o=>o.key===key);
                assert.deepEqual(travelCommands(o,{stealth:true})[0].manner,{kind:'stealth',scope});
            }
        }
        if (n===99) assert.equal(ways.find(w=>w.route==='door')?.key,'go:loc.old_crown_catacombs:enter');
    }
});

test('Atlas III | survey marks connect only consecutive visible journal stops, never inferred roads', () => {
    const m = atlasModel(state(97),content);
    const town = 'loc.alderwatch', hall = town+'.guild_hall', vault = 'loc.old_crown_catacombs';
    const region = town+'.umland';
    const sheet = new Set([town,vault]);
    const trail = (...recent)=>atlasTrail({...m,recent},sheet);
    assert.deepEqual(trail(hall,town),[]);
    assert.deepEqual(trail(town,region,vault),[]);
    assert.deepEqual(trail(hall,vault,m.here,hall),[[town,vault]]);
    assert.deepEqual(trail(vault,m.here,hall),[[vault,town]]);
});
