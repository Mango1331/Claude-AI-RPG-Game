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
