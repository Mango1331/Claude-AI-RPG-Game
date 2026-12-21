import test from 'node:test';
import assert from 'node:assert/strict';
import { loadProductContent } from '../helpers.js';
import { campaign } from './patch8_lib.js';
import { turnContext } from '../../src/engine.js';
import { wildBrief } from '../../src/v4/local_context.js';

const content = await loadProductContent();
const state = (await campaign(content)).state();
const fields = 'loc.meridian_fields';
state.places[fields] = {id:fields, name:'Meridian Fields', kind:'wilderness', atlas:'cael-09c', known:'reported',
    realm:'realm.caelreth', parent:'realm.caelreth', tags:[]};
const hunt = {kind:'v4', auth:{c:true, pulse:{governs:true, rolled:true, open:false, exposure:'scene'}},
    search_checks:[{search:true, at:fields, stat:null, success:true}]};
const go = {kind:'v4', auth:{c:true, pulse:{...hunt.auth.pulse, exposure:'travel', leg:1},
    gos:[{seq:1, to:fields, mode:'travel'}]}};

test('P · narrator receives local hunting opportunities without a danger roll or a state change', () => {
    const s = structuredClone(state);
    s.scene.at = fields;
    const before = structuredClone(s);
    const context = (outcome, extra = {}) => turnContext(s,content,{input:'I look for game', outcome, ...extra}).text;
    assert.match(context(hunt), /WILD COUNTRY .*living quarry.*count.*hedges/);
    assert.match(context(hunt), /thorn runner/);
    assert.match(context(hunt), /Nobody new in this reply attacks/);
    assert.doesNotMatch(context(hunt,{hintSlot:false}), /WILD COUNTRY/);
    assert.doesNotMatch(context({...hunt,occasions:[{kind:'hint',line:'Existing thread'}]}), /WILD COUNTRY/);
    for (const patch of [{result:{kind:'contact'}}, {found:'feat.2'}, {stat:'PER'}, {success:false}]) {
        assert.equal(wildBrief(s,content,{...hunt,search_checks:[{...hunt.search_checks[0],...patch}]}),'');
    }
    assert.deepEqual(s,before);
});

test('P · only at the destination and never on top of a PULSE incident, a fight or an unknown route', () => {
    const s = structuredClone(state);
    assert.match(wildBrief(s,content,go), /Only on actual arrival, never en route/);
    for (const patch of [{open:true}, {halt:true}, {rolled:false}, {leg:2}]) {
        assert.equal(wildBrief(s,content,{...go,auth:{...go.auth,pulse:{...go.auth.pulse,...patch}}}),'');
    }
    assert.equal(wildBrief({...s,encounter:{}},content,go),'');
    s.places[fields].known = 'unknown';
    assert.equal(wildBrief(s,content,go),'');
});

test('C · the optional voice follows risk, actual signs and revisits, without changing travel or exposing a secret', async () => {
    const {chartedTrip} = await import('../../src/v4/atlas_access.js');
    const {applyEvent} = await import('../../src/state.js');
    const {rangePreview} = await import('../../src/v4/ranges.js');
    const {atlasPlaces} = await import('../../src/v4/geography.js');
    const sees = new Set();
    for (const [id,row] of atlasPlaces) {
        if (row.type!=='wild') continue;
        const r=rangePreview(id);
        const kind=r.camp?'camp':r.ruin?'ruin':r.adventurers?'voices':row.risk>=3?'risk':'edge';
        if (sees.has(kind)) continue;
        const s=structuredClone(state);
        const t=chartedTrip(s,content,row.name);
        if (!t?.events?.length) continue;
        t.events.forEach(e=>applyEvent(s,e));
        const place=s.places[t.id];
        if (place?.atlas!==id || place.umland_of) continue;
        const o=structuredClone(go);
        o.auth.gos[0].to=t.id;
        const before=structuredClone(s);
        const line=wildBrief(s,content,o);
        assert.deepEqual(s,before);
        assert.match(line,/Only on actual arrival, never en route/);
        if(r.camp || r.ruin) {
            assert.ok(line.includes((r.camp || r.ruin).sign));
            if (r.camp) for(const secret of [r.camp.name,r.camp.leader]) assert.ok(!line.includes(secret));
        } else if (r.adventurers) assert.match(line,/other travellers/);
        else if (row.risk>=3) assert.match(line,/High risk/);
        else assert.doesNotMatch(line,/High risk/);
        assert.equal(wildBrief(s,content,{...o,auth:{...o.auth,gos:o.auth.gos.concat(o.auth.gos)}}),'');
        for (const patch of [{sought:[{}]},{hunts:[{}]},{open:true},{halt:true}])
            assert.equal(wildBrief(s,content,{...o,auth:{...o.auth,pulse:{...o.auth.pulse,...patch}}}),'');
        place.known='visited';
        assert.match(wildBrief(s,content,o),/Returning ground/);
        sees.add(kind);
    }
    assert.deepEqual([...sees].sort(),['camp','edge','risk','ruin','voices']);
});
