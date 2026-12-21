import test from 'node:test';
import assert from 'node:assert/strict';
import { loadProductContent } from '../helpers.js';
import { campaign } from './patch8_lib.js';
import { turnContext } from '../../src/engine.js';
import { wildBrief } from '../../src/v4/local_context.js';
import { chartedTrip } from '../../src/v4/atlas_access.js';
import { applyEvent } from '../../src/state.js';
import { arrivalEvents } from '../../src/v4/arrival.js';
import { rangePreview } from '../../src/v4/ranges.js';
import { atlasPlaces } from '../../src/v4/geography.js';
import { wildChoices } from '../../src/v4/wild_search.js';
import { validateActionSelection } from '../../src/action_input.js';
import { playerTurnV4 } from '../../src/v4/turn.js';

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
    assert.match(context(hunt), /WILD COUNTRY .*living quarry.*count/);
    assert.match(context(hunt), /Meridian Fields .*Hedges.*local risk guarded/);
    assert.ok(context(hunt).includes(rangePreview(s.places[fields].atlas).camp.sign));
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
        // Visiting a child can mark its parent. Neither that nor an
        // unseen animal or a corpse establishes a previous encounter.
        place.known='visited';
        for(const status of ['alive','dead']) {
            s.entities.test={at:t.id,kind:'creature',status};
            assert.equal(wildBrief(s,content,o),line);
        }
        s.scene.history=[t.id];
        const back=wildBrief(s,content,o);
        assert.match(back,/Returning ground.*cleared positions/);
        if (r.camp || r.ruin) assert.ok(back.includes((r.camp || r.ruin).sign));
        sees.add(kind);
    }
    assert.deepEqual([...sees].sort(),['camp','edge','risk','ruin','voices']);
});

function land(name) {
    const s=structuredClone(state);
    const t=chartedTrip(s,content,name);
    t.events.forEach(e=>applyEvent(s,e));
    const o=structuredClone(go);
    o.auth.gos[0].to=t.id;
    return {s,o,at:t.id};
}

const walk={kind:'v4',auth:hunt.auth,resolutions:[{type:'other',status:'resolved'}]};

test('D2 · a free step in an E habitat gets real ranges and danger, never an extra attack permit', () => {
    const {s,o,at}=land('Kingless Heights');
    const risk=atlasPlaces.get(s.places[at].atlas).risk;
    const context=outcome=>turnContext(s,content,{input:'I walk on',outcome}).text;
    assert.ok(risk>=3);
    assert.match(context(o),/Authorized destination .*Kingless Heights.*local risk (dangerous|severe)/);
    assert.match(context(o),/Rank E\), typically /);
    o.auth.pulse={...o.auth.pulse,rolled:false,reason:'between_windows'};
    assert.match(context(o),/WILD COUNTRY .*Only on actual arrival, never en route/);
    arrivalEvents(s,content,{to:at}).forEach(e=>applyEvent(s,e));
    const before=structuredClone(s);
    assert.match(context(walk),/WILD COUNTRY .*High risk.*way round/);
    assert.doesNotMatch(context(walk),/LOCAL INITIATIVE/);
    const step=structuredClone(walk);
    step.auth.localInitiative={at};
    assert.match(wildBrief(s,content,step),/Show detection/);
    assert.doesNotMatch(wildBrief(s,content,step),/clue/);
    for(const patch of [{open:true},{exposure:'pause'},{rolled:false,reason:'held'},{hunts:[{}]}])
        assert.equal(wildBrief(s,content,{...walk,auth:{pulse:{...walk.auth.pulse,...patch}}}),'');
    for(const type of ['talk','move','take','trade'])
        assert.equal(wildBrief(s,content,{...walk,resolutions:[{type,status:'resolved'}]}),'');
    assert.deepEqual(s,before);
});

for (const [area,key] of [['Quiet Chase','camp'],['Crownless Horns','ruin']]) {
    test('D2 · '+key+' clue is replaced by the mapped target, never a new arrival', () => {
        const {s,o,at}=land(area);
        const site=rangePreview(s.places[at].atlas)[key];
        assert.ok(wildBrief(s,content,o).includes(site.sign));
        arrivalEvents(s,content,{to:at}).forEach(e=>applyEvent(s,e));
        assert.ok(wildChoices(s,content).every(x=>x.key.startsWith('hunt.')&&!x.hint.includes(site.sign)));
        const option={label:'local landmarks'};
        const v=validateActionSelection({id:'s',kind:'area.explore',at,tracks:false},s,content);
        assert.ok(v.ok);
        const {state:after,outcome}=playerTurnV4(s,content,option.label,{c:true,msg:24,commands:v.mapped.commands});
        assert.equal(wildBrief(after,content,outcome),'');
        const found=after.places[outcome.search_checks[0].expedition.at];
        assert.equal(after.scene.at,at);
        assert.equal(found.parent,at);
        const ctx=turnContext(after,content,{input:option.label,outcome}).text;
        if (key==='camp') assert.ok(ctx.includes('Scouted camp · '+found.name+' · levels '+site.levels.join('-')));
        else assert.doesNotMatch(ctx,/Scouted camp/);
        const line=wildBrief(after,content,walk);
        assert.ok(line.includes(found.name));
        assert.ok(!line.includes(site.sign));
        assert.match(line,/separate choice/);
        assert.ok(!site.leader || !line.includes(site.leader));
        found.known='unknown';
        assert.ok(!wildBrief(after,content,walk).includes(found.name));
    });
}

test('D2 · a local walk stays local and gives way to stealth, an active roster or a halt', () => {
    const {s,at,o}=land('Kingless Heights');
    const local={...walk,resolutions:[{type:'go',status:'resolved',reason:'within the place'}]};
    arrivalEvents(s,content,{to:at}).forEach(e=>applyEvent(s,e));
    assert.match(wildBrief(s,content,local),/exploring here/);
    assert.equal(wildBrief(s,content,{...local,auth:{...local.auth,sneak:{at}}}),'');
    s.scene.place='On the way to the ford';
    assert.equal(wildBrief(s,content,local),'');
    s.scene.place=s.places[at].name;
    const choice=wildChoices(s,content).find(x=>x.key.startsWith('hunt.'));
    const v=validateActionSelection({id:'s',kind:'wild.search',at,key:choice.key,label:choice.label},s,content);
    assert.ok(v.ok);
    const {state:after}=playerTurnV4(s,content,choice.label,{c:true,msg:24,commands:v.mapped.commands});
    arrivalEvents(after,content,{to:state.scene.at}).forEach(e=>applyEvent(after,e));
    const line=wildBrief(after,content,o);
    assert.match(line,/arrival roster/);
    assert.ok(!line.includes(rangePreview(s.places[at].atlas).camp.sign));
});

test('D2 · known countryside without a visit marker gets the safe arrival cue', () => {
    const s=structuredClone(state);
    const p=Object.values(s.places).find(p=>p.umland_of);
    assert.ok(p);
    delete p.known;
    const o=structuredClone(go);
    o.auth.gos[0].to=p.id;
    assert.match(wildBrief(s,content,o),/Settled edge/);
    p.known='false';
    assert.equal(wildBrief(s,content,o),'');
});
