import test from 'node:test';
import assert from 'node:assert/strict';
import { playerTurnV4, replyTurnV4 } from '../../src/v4/turn.js';
import { negotiationReaction } from '../../src/engine.js';
import { GO } from './patch8_lib.js';
import { registered, listed, content, withForce, QUIET } from './chain_lib.js';
import { applyEvent } from '../../src/state.js';
import { validateState } from '../../src/validate.js';
import { following } from '../../src/party.js';
import { today } from '../../src/v4/domain.js';
import { FAMILIES, bookOffer, worldView, contractKeys, offerWhy, boundKeys } from '../../src/v4/quests/index.js';
import { acceptContract, completeContract, impossibleEvents, listingsGone } from '../../src/v4/guild.js';
import { goalState, latchEvents, watchWindows, windowEvents } from '../../src/v4/objectives.js';
import { nativeAction } from '../../src/v4/native_actions.js';
import { fieldOptions, occupation, ward } from '../../src/v4/field.js';
import { pausePlan } from '../../src/v4/stays.js';
import { travelPlan } from '../../src/v4/routes.js';
import { goalText, abandonContract } from '../../src/v4/guild.js';
import { arrivalFloor, arrivalEvents } from '../../src/v4/arrival.js';
import { bindAnchorEvents } from '../../src/v4/anchors.js';

const { g } = await registered({ board: null });
const branch = listed(g)[0].source.branch;
const base = g.state();
const hall = base.scene.at;
function scenario(family, seed = 42, rank = 'Novice', edit = null, tiers = null) {
    const s = structuredClone(base);
    s.rng.seed = seed;
    const initial = structuredClone(s);
    const events = [];
    const watch = watchWindows(s, content, e => emit(e));
    const emit = e => {
        if (e.t === 'quest.created' && tiers) e.d.quest.tiers.full = tiers;
        applyEvent(s, e);
        events.push(e);
        watch(e);
    };
    const need = { branch, rank, day: today(s) };
    const w = worldView(s, content, need);
    const f = FAMILIES.find(x => x.id === family);
    const offer = f.offers(w).find(x => !offerWhy(w, x, new Set()));
    assert.ok(offer, family + ' ' + rank);
    edit?.(offer);
    const id = 'quest.field.' + family;
    assert.deepEqual(bookOffer(s, content, need, { ...offer, family }, id, emit), { id });
    const q = s.quests[id];
    assert.equal(q.status, 'listed');
    assert.ok(offer.keys.every(k => contractKeys(s, q).includes(k)));
    assert.ok(acceptContract(s, content, q, emit).ok);
    assert.equal(q.status, 'active');
    assert.equal(goalState(s, content, q).ready, false);
    const finish = () => { windowEvents(s, content, emit); impossibleEvents(s, content, emit); };
    const advance = minutes => emit({ t: 'time.advanced', d: { minutes, why: 'travel' } });
    function go(to, minutes = 15) {
        const start = events.length;
        const party = following(s).map(m => m.who);
        arrivalEvents(s, content, { to, party }).forEach(emit);
        advance(minutes);
        latchEvents(s, events.slice(start), { company: () => party }).forEach(emit);
        finish();
    }
    function act() {
        const a = fieldOptions(s, q)[0];
        assert.ok(a, q.status);
        const r = nativeAction(s, content, a.command);
        assert.ok(r.events.length, r.command.panels[0]);
        for (const e of r.events) { applyEvent(s, e); events.push(e); }
    }
    function settle() {
        if (s.scene.at !== hall) go(hall);
        const gold = s.entities.pc.sheet.gold;
        const { pay_gold, xp } = q.settle.full;
        assert.ok(goalState(s, content, q).ready, JSON.stringify(goalState(s, content, q)));
        assert.ok(completeContract(s, content, q, emit, { c: true }).ok);
        assert.equal(q.status, 'completed');
        assert.equal(completeContract(s, content, q, emit, { c: true }).ok, false);
        assert.equal(s.entities.pc.sheet.gold, gold + pay_gold);
        assert.deepEqual(events.filter(e => e.t === 'xp.changed' && e.d.quest === id).map(e => e.d.amount), [xp]);
        assert.ok(xp > 0 && pay_gold > 0);
        assert.deepEqual(validateState(s, content), []);
        events.forEach(e => applyEvent(initial, e));
        assert.deepEqual(initial, s);
    }
    const supply = (id, qty, how = 'bought') => emit({ t: 'object.created', d: { object: {
        id, qty, name: 'travel rations', stack: true, holder: { entity: 'pc' }, source: { how } } } });
    return { s, q, o: q.objectives.at(-1), emit, go, act, finish, advance, settle, supply };
}

for (const family of ['reclaim', 'guard', 'drive', 'rescue', 'escort', 'capture', 'open', 'interrupt', 'recover', 'supply'])
    test(`${family}: notice → acceptance → work → one settlement and identical fold`, () => {
        const { s, q, o, go, act, emit, settle, supply } = scenario(family);
        if (family === 'recover') {
            const id = q.anchors[o.anchor];
            go(s.anchors[id].place);
            assert.equal(goalState(s, content, q).ready, false);
            bindAnchorEvents(s, id, { how: 'search', holder: { entity: 'pc' } }).events.forEach(emit);
        } else if (family === 'supply') {
            supply('obj.a', 1);
            supply('obj.b', 4);
        } else {
            if (o.from !== hall) go(o.from || o.site);
            for (let i = 0; i < 16 && fieldOptions(s, q).length; i++) act();
            if (o.to) {
                const id = ward(s, q, o);
                go(o.to);
                assert.ok(q.latched?.[o.id]);
                if (o.animal) assert.equal(s.entities[id].custody, 'guild');
                else assert.equal(s.party.members[id].mode, 'left');
            }
        }
        settle();
        if (family === 'supply') {
            assert.equal(s.objects['obj.a'].holder.consumed, 'guild');
            assert.equal(s.objects['obj.b'].qty, 2);
        }
    });

test('watch: leaving once fails, jumping over an unanswered alarm destroys the asset, a quiet shift is possible', () => {
    const a = scenario('guard');
    a.go(a.o.site);
    a.go(hall);
    assert.equal(a.q.status, 'failed');
    const seen = new Set();
    for (let seed = 0; seed < 10 && seen.size < 2; seed++) {
        const { s, q, o, go, advance, finish } = scenario('guard', seed);
        go(o.site);
        const alarm = occupation(s, o).alarm;
        seen.add(!!alarm);
        advance(o.window.end + 1);
        finish();
        assert.equal(q.status, alarm ? 'failed' : 'active');
        assert.equal(s.features[o.feature].status, alarm ? 'destroyed' : 'active');
        assert.equal(goalState(s, content, q).ready, !alarm);
    }
    assert.equal(seen.size, 2);
});

test('one population, persistent individuals: death is final for DRIVE, never sufficient for a group', () => {
    for (const id of ['drive', 'reclaim']) {
        const { s, q, o, go, emit, finish } = scenario(id);
        const term = q.objectives[0];
        assert.deepEqual(occupation(s, term).members, []);
        go(o.site);
        const [one, two] = occupation(s, term).members;
        assert.ok(s.entities[one].population);
        emit({ t: 'entity.status', d: { id: one, status: 'dead' } });
        finish();
        assert.equal(goalState(s, content, q).ready, false);
        if (id === 'drive') assert.equal(q.status, 'failed');
        else {
            go(hall);
            go(o.site);
            assert.deepEqual(occupation(s, term).members, [one, two]);
            emit({ t: 'entity.updated', d: { id: two, set: { surrendered_to: 'pc' } } });
            assert.equal(goalState(s, content, q).ready, true);
            emit({ t: 'feature.set', d: { feature: { ...s.features[o.feature], status: 'destroyed' } } });
            finish();
            assert.equal(q.status, 'failed');
        }
    }
});

test('a late rescue, a missing traveller and a dead specimen never earn credit', () => {
    const a = scenario('rescue');
    a.go(a.o.from);
    a.act();
    a.go(hall, a.o.window.end);
    assert.equal(a.q.status, 'failed');
    const b = scenario('escort');
    b.go(b.o.to);
    assert.equal(goalState(b.s, content, b.q).ready, false);
    const c = scenario('capture');
    assert.match(c.q.task, /Capture alive.*Agility.*alive to the guild hall/);
    c.go(c.o.from);
    c.emit({ t: 'entity.status', d: { id: ward(c.s, c.q, c.o), status: 'dead' } });
    c.finish();
    assert.equal(c.q.status, 'failed');
});

test('real travel takes a ward along through the V4 command and reply routes', async () => {
    await withForce(QUIET, async () => {
        const { s, q, o, act } = scenario('escort');
        act();
        const text = 'I walk with the farrier to ' + s.places[o.to].name;
        const p = playerTurnV4(s, content, text, { c: true, commands: [{ seq: 1, ...GO(o.to, text) }] });
        const r = replyTurnV4(p.state, content, { deltas: [], expected: {} });
        assert.equal(r.state.scene.at, o.to);
        assert.equal(goalState(r.state, content, r.state.quests[q.id]).ready, true);
        assert.deepEqual(r.state.quests[q.id].standard_workers || [], []);
    });
});

test('SUPPLY reserves units across terms and respects provenance, including on partial stacks', () => {
    const { s, q, supply, settle } = scenario('supply', 1, 'Novice', offer => {
        offer.parts.push({ ...offer.parts[0], qty: 2, source: { how: 'bought' } });
    });
    supply('obj.x', 2);
    supply('obj.y', 2, 'loot');
    assert.equal(goalState(s, content, q).ready, false);
    supply('obj.z', 2, 'loot');
    settle();
    assert.equal(s.objects['obj.x'].holder.consumed, 'guild');
    assert.equal(s.objects['obj.z'].qty, 1);
});

test('passing a signal is not disabling it and work started too late misses the deadline', () => {
    const { s, q, o, go, emit, act } = scenario('interrupt');
    go(o.site, o.window.end - 1);
    emit({ t: 'feature.set', d: { feature: { ...s.features[o.feature], status: 'passed' } } });
    assert.equal(goalState(s, content, q).ready, false);
    act();
    assert.equal(q.status, 'failed');
});

test('the negotiation reply settles an expired clock even on a counteroffer', () => {
    const { s, q, o } = scenario('interrupt');
    s.clock.minute += o.window.end + 1;
    s.encounter = { negotiation: { stage: 'offered', id: 'terms' }, combatants: {} };
    const r = negotiationReaction(s, content, { choice: 'counter', offer: 'terms' });
    assert.equal(r.state.quests[q.id].status, 'failed');
    assert.equal(r.events.filter(e => e.t === 'quest.impossible').length, 1);
});

test('alternative full tiers: a missed deadline leaves delivery open, only the selected goods are taken', () => {
    const addDelivery = offer => offer.parts.push({ block: 'SUPPLY', keys: [], what: 'rations', qty: 2, client: 'drovers' });
    const { s, q, advance, finish, supply, settle } = scenario('interrupt', 13, 'Proven', addDelivery, [['o1'], ['o2']]);
    advance(q.objectives[0].window.end + 1);
    finish();
    assert.ok(q.impossible.o1);
    assert.equal(q.status, 'active');
    supply('obj.food', 3);
    assert.deepEqual(goalState(s, content, q).full, ['o2']);
    settle();
    assert.equal(s.objects['obj.food'].qty, 1);
});

test('a second supply contract must find fresh units at settlement', () => {
    const { s, q, emit, supply, settle } = scenario('supply');
    const other = structuredClone(q);
    other.id += '_other';
    other.client = other.objectives[0].client = 'another kitchen';
    emit({ t: 'quest.created', d: { quest: other } });
    supply('obj.shared', 4);
    settle();
    assert.equal(completeContract(s, content, s.quests[other.id], emit, { c: true }).ok, false);
    assert.equal(s.objects['obj.shared'].qty, 1);
});

test('expired and withdrawn postings share one real asset, including its history and permanent loss', () => {
    for (const family of ['open', 'guard', 'reclaim', 'interrupt']) {
        const s = structuredClone(base);
        const need = { branch, rank: 'Novice', day: today(s) };
        const view = () => worldView(s, content, need);
        // .300 AP-06: an offer no notice of the hall's first board binds (that board may list a contract of this family
        // since quiet contracts have their place; its asset would exist before the first posting here)
        const offer = { ...FAMILIES.find(x => x.id === family).offers(view()).find(x => !offerWhy(view(), x, boundKeys(s))), family };
        const events = [];
        const emit = e => { events.push(e); applyEvent(s, e); };
        const post = n => bookOffer(s, content, need, offer, 'quest.repeat' + n, emit);
        const term = n => s.quests['quest.repeat' + n].objectives.at(-1);
        assert.equal(post(1).error, undefined);
        const id = term(1).feature;
        const original = { ...s.features[id], status: 'passed', history: [{ what: 'crossed', turn: 1 }] };
        emit({ t: 'feature.set', d: { feature: original } });
        for (const [i, why] of ['expired', 'withdrawn'].entries()) {
            listingsGone(s, ['quest.repeat' + (i + 1)], why, 'board', emit);
            assert.equal(offerWhy(view(), offer, new Set()), null);
            assert.equal(post(i + 2).error, undefined);
            assert.equal(term(i + 2).feature, id);
            assert.deepEqual(s.features[id], original);
        }
        assert.equal(events.filter(e => e.t === 'feature.set').length, 2);
        emit({ t: 'feature.set', d: { feature: { ...original, status: family === 'guard' ? 'destroyed' : 'disabled' } } });
        assert.equal(acceptContract(s, content, s.quests['quest.repeat3'], emit).ok, false);
        assert.equal(s.quests['quest.repeat3'].status, 'withdrawn');
        assert.ok(offerWhy(view(), offer, new Set()));
        const before = events.length;
        assert.ok(post(4).error);
        assert.equal(events.length, before);
        const restored = structuredClone(base);
        events.forEach(e => applyEvent(restored, e));
        assert.deepEqual(restored, s);
        // An independent world feature stays independent even if it matches the notice wording.
        const other = structuredClone(s);
        delete other.features[id];
        other.features.story = { ...original, id: 'story', work: null, hidden: true };
        assert.ok(offerWhy(worldView(other, content, need), offer, new Set()));
        assert.ok(bookOffer(other, content, need, offer, 'quest.repeat5', emit).error);
        assert.equal(events.length, before);
    }
});

test('local offers respect atlas landmarks, work sites and passable terrain', () => {
    const w = worldView(base, content, { branch, rank: 'Novice', day: today(base) });
    const sites = id => FAMILIES.find(f => f.id === id).offers(w).map(x => x.parts[0].site);
    assert.ok(sites('reclaim').some(x => x.detail === 'mill'));
    assert.ok(sites('guard').some(x => x.detail === 'farm'));
    for (const id of ['reclaim', 'guard', 'open', 'interrupt', 'drive', 'escort']) {
        assert.ok(sites(id).length);
        assert.ok(sites(id).every(p => !['R', 'H'].includes(p.type) && !['shrine', 'root'].includes(p.detail)), id);
    }
    assert.ok(sites('capture').every(p => !['mill', 'farm', 'shrine'].includes(p.detail)));
});

for (const mode of ['clear','escort','both','abandon']) test('Crossing · '+mode+' · real route, one receipt and optional next notice', () => {
    const { s, q, o, go, act, emit, advance, settle } = scenario('open');
    const before = travelPlan(s, content, hall, o.site);
    assert.ok(before.minutes > 0);
    assert.match(goalText(s, content, q), / OR /);
    assert.deepEqual(q.tiers.full, [['o2'], ['o1']]);
    const escort = mode === 'escort' || mode === 'both';
    if (escort) act();
    go(o.site, before.minutes);
    if (escort) assert.equal(s.party.members[ward(s, q, q.objectives[0])].mode, 'left');
    if (mode !== 'escort') for (let i=0; i<16 && fieldOptions(s,q).length; i++) act();
    const after = travelPlan(s, content, o.site, hall);
    assert.equal(after.minutes < before.minutes, mode !== 'escort');
    assert.equal(arrivalFloor(s,content,o.site,hall), after.minutes);
    assert.equal(completeContract(s, content, q, emit).ok, false);
    if (mode === 'abandon') {
        abandonContract(s, q, emit);
        assert.equal(q.status, 'abandoned');
        assert.equal(q.receipt, undefined);
        assert.equal(travelPlan(s, content, o.site, hall).minutes, after.minutes);
        return;
    }
    go(hall, after.minutes);
    const stale = structuredClone(q);
    settle();
    assert.equal(completeContract(s,content,stale,emit).ok, false);
    assert.deepEqual(q.receipt.metPaths, mode === 'both' ? ['clear','escort'] : [mode]);
    assert.equal(pausePlan(s,content,'sleep',480).ok,escort);
    assert.equal(q.receipt.chosenPath, mode === 'escort' ? 'escort' : 'clear');
    assert.equal(s.facts[q.receipt.reportFact].source.receiptId, q.id);
    assert.equal(travelPlan(JSON.parse(JSON.stringify(s)), content, hall, o.site).minutes, after.minutes);
    const need = () => ({ branch, rank:q.rank, day:today(s) });
    const leads = () => FAMILIES.find(x => x.id==='recover').offers(worldView(s,content,need())).filter(x=>x.predecessor===q.id);
    assert.equal(leads().length,0);
    advance(1440);
    assert.equal(leads().length,1);
    const follow = { ...leads()[0], family:'recover' };
    assert.deepEqual(bookOffer(s,content,need(),follow,'quest.ledger',emit),{id:'quest.ledger'});
    assert.equal(leads().length,0);
    assert.equal(s.quests['quest.ledger'].status,'listed');
    const noDuplicate = ()=>{
        assert.equal(leads().length,0);
        assert.equal(bookOffer(s,content,need(),follow,'quest.clone',emit).error,'stale report');
    };
    noDuplicate();
    const end=Math.max(...Object.values(s.quests).map(x=>x.source?.listed?.until || 0));
    advance((end+1-today(s))*1440);
    listingsGone(s,['quest.ledger'],'expired','board',emit);
    assert.equal(s.quests['quest.ledger'].status,'expired');
    const fact=s.facts[q.receipt.reportFact];
    fact.until=s.clock.minute;
    noDuplicate();
    delete fact.until;
    assert.equal(leads().length,1);
    const fresh={...leads()[0],family:'recover'};
    assert.equal(offerWhy(worldView(s,content,need()),fresh,boundKeys(s)),null);
    const id='quest.ledger2';
    assert.deepEqual(bookOffer(s,content,need(),fresh,id,emit),{id});
    noDuplicate();
    if(mode==='escort') {
        listingsGone(s,[id],'withdrawn','board',emit);
        noDuplicate();
    } else {
        const ledger=s.quests[id];
        assert.ok(acceptContract(s,content,ledger,emit).ok);
        noDuplicate();
        if(mode==='clear') abandonContract(s,ledger,emit);
        else {
            const anchor=ledger.anchors[ledger.objectives.find(x=>x.block==='RECOVER').anchor];
            go(s.anchors[anchor].place);
            bindAnchorEvents(s,anchor,{how:'search',holder:{entity:'pc'}}).events.forEach(emit);
            go(hall);
            assert.ok(completeContract(s,content,ledger,emit,{c:true}).ok);
        }
        advance(1440);
        noDuplicate();
    }
    assert.equal(q.status,'completed');
});

test('Path validation rejects missing, empty, duplicate, subsumed and unclaimed objectives before publishing', () => {
    const w=worldView(base,content,{branch,rank:'Novice',day:today(base)});
    const o=FAMILIES.find(x=>x.id==='open').offers(w)[0];
    for(const needs of [[[0],[2]], [[0],[]], [[0],[0]], [[0],[0,1]], [[0,0],[1]], [[1]]]){
        const bad={...o,fullPaths:needs.map((n,i)=>({key:String(i),needs:n}))};
        assert.ok(offerWhy(w,bad,new Set()));
        assert.ok(bookOffer(base,content,w,bad,'quest.bad',()=>assert.fail()).error);
    }
});

test('Loss of the scout still allows the clearing path', () => {
    const {s,q,o,go,emit,finish,act,settle}=scenario('open');
    emit({t:'entity.status',d:{id:ward(s,q,q.objectives[0]),status:'dead'}});
    finish();
    assert.equal(q.status,'active');
    assert.ok(goalState(s,content,q).objectives.o1.impossible);
    go(o.site);
    for(let i=0;i<16 && fieldOptions(s,q).length;i++) act();
    settle();
    assert.deepEqual(q.receipt.metPaths,['clear']);
});
