// U38-03 (.321): his first noticeable attack alerts the other foes at hand in the same place, with or without a group.
// The original (U38 i62–73): four mill rats, three of one group at SHORT, a bulkier one without the group at MEDIUM in
// partial cover. The attack on B fought the three, the fourth stayed unaware; the victory and the arrows' offer came while
// "foes at hand" still held the gathering back, and the fourth was a second Ambush later. Now one fight of all four (the
// Ambush opening on B kept), one XP, loot and arrow booking. A true Ambush (he is hidden), a party apart (another knot,
// far off and unaware, hidden from him) and a creature the story marked as no foe stay out. One release rule for the
// buttons, the reward plate and the engine's own gathering. No model call.
import test from 'node:test';
import assert from 'node:assert/strict';
import { loadProductContent, Game } from '../helpers.js';
import { applyEvent } from '../../src/state.js';
import { scaleCreature } from '../../src/npcgen.js';
import { playerTurn } from '../../src/engine.js';
import { groupJoiners } from '../../src/v4/group_combat.js';
import { adminBlocked, nativeAction } from '../../src/v4/native_actions.js';
import { rewardModel } from '../../src/ui/stage/rewards-model.js';
import { u38At } from './u38_lib.js';
import { previewCommand } from '../../src/v4/commands.js';

const c = await loadProductContent();
const RATS = ['mon.crmillrats_1', 'mon.crmillrats_2', 'mon.crmillrats_3', 'mon.crmillrat_bulky'];
const shoot = (s, target) => playerTurn(s, c, `I try Bow Shot on ${target}.`, { intent: { kind: 'attack', skill: 'weapon.bow_shot', target }, c: true });

test('U38-03 original i62: the Bow Shot on rat B opens one fight of all four rats; one booking of XP, loot and arrows; then he may gather', () => {
    let s = u38At(62);
    assert.equal(s.entities['mon.crmillrat_bulky'].group, undefined, 'the bulky rat has no group');
    assert.equal(s.scene.awareness['mon.crmillrat_bulky'], 'unaware');
    assert.equal(s.scene.positions['mon.crmillrat_bulky'].band, 'MEDIUM');
    const events = [];
    let r = shoot(s, 'mon.crmillrats_1');
    events.push(...r.events);
    s = r.state;
    assert.deepEqual(Object.keys(s.encounter.combatants).sort(), ['mon.crmillrat_bulky', ...RATS.slice(0, 3), 'pc'].sort());
    const opening = r.events.find((e) => e.t === 'encounter.started')?.d.encounter;
    assert.ok(opening, 'one fight begun');
    assert.equal(opening.ambush, true, 'the Ambush opening on the unaware target is kept');
    let before;
    for (let n = 0; s.encounter && n < 10; n++) {
        const next = RATS.find((id) => s.entities[id].status !== 'dead');
        before = s;
        r = shoot(s, next);
        events.push(...r.events);
        s = r.state;
    }
    assert.equal(s.encounter, null);
    assert.ok(RATS.every((id) => s.entities[id].status === 'dead'), 'all four fought and defeated in it');
    assert.equal(events.filter((e) => e.t === 'encounter.started').length, 1, 'no second fight (no second Ambush on rat A)');
    assert.equal(events.filter((e) => e.t === 'encounter.ended').length, 1);
    const back = events.filter((e) => e.t === 'ammo.recoverable');
    assert.equal(back.length, 1, 'the arrows booked once');
    const shots = events.filter((e) => e.t === 'encounter.ended')[0].d.summary;
    assert.equal(shots.defeated.length, 4);
    assert.equal(adminBlocked(s), null, 'no foe left at hand');
    // the plate offers the gathering, open; the gathering works once
    const m = rewardModel({ before, after: s, events: r.events }, c);
    assert.ok(m.victory);
    assert.equal(m.arrows.blocked, null);
    const got = back[0].d.arrows.reduce((n, a) => n + a.qty, 0);
    if (got) {
        const g = nativeAction(s, c, '#quiver recover', 1);
        assert.ok(g.events.some((e) => e.t === 'ammo.recovered'));
        const again = nativeAction(g.state, c, '#quiver recover', 1).events;
        assert.ok(!again.some((e) => e.t === 'ammo.recovered' || e.t === 'item.changed'), 'once');
    }
});

test('U38-03: the recorded original i67 (old build) had a foe at hand after the victory; the engine refuses the gathering there as the buttons do', () => {
    const s = u38At(67);
    assert.equal(s.encounter, null);
    assert.equal(s.entities['mon.crmillrat_bulky'].status, 'alive');
    assert.equal(adminBlocked(s), 'foes');
    // the shared rule: the #quiver button refuses here (the story's turn), and the engine's own handler the planner books
    // for free text refuses too (it used to look only at a running fight)
    assert.ok(!nativeAction(s, c, '#quiver recover', 1).events.some((e) => e.t === 'ammo.recovered'));
    const lying = structuredClone(s);
    applyEvent(lying, { t: 'ammo.recoverable', d: { encounter: 'enc.x', at: lying.scene.at, arrows: [{ key: 'standard_arrow', qty: 2, profile: null, name: 'Standard Arrow' }], fired: 3 } });
    const result = previewCommand(lying, c, { type: 'ammo.recover' });
    assert.equal(result.status, 'refused');
    assert.equal(result.reason, 'foes at hand');
    assert.deepEqual(result.events, []);
});

// ------------------------------------------------------------------------------------------------ constructed scenes
function hero() {
    const g = new Game(c);
    g.turn('Warrior');
    g.turn('Heavy Slash and Guard');
    return g.state;
}
function put(s, id, { band = 'SHORT', aware = false, group = null, cluster = null, anchor = 'boar', threat, kind = 'creature' } = {}) {
    const profile = scaleCreature(c.anchors.get(anchor), 1, 'normal', c);
    applyEvent(s, { t: 'entity.created', d: { entity: { id, kind, name: null, descriptors: [anchor], anchor, species: anchor, status: 'alive', location: s.scene.location, profile,
        ...(group ? { group } : {}), ...(threat === false ? { threat: false } : {}) } } });
    applyEvent(s, { t: 'scene.entered', d: { id, band, cover: 'none', ...(cluster ? { cluster } : {}) } });
    applyEvent(s, { t: 'scene.awareness', d: { id, level: aware ? 'aware' : 'unaware' } });
    if (cluster) s.scene.positions[id].cluster = cluster;
}

test('U38-03: who the first attack alerts – near unaware and aware foes join; far-off or apart unaware ones, the hidden and no-foes stay out', () => {
    const s = hero();
    put(s, 'mon.t', { band: 'SHORT' });
    put(s, 'mon.near', { band: 'MEDIUM' });                       // unaware, near, no group: alerted (the bulky rat)
    put(s, 'mon.far', { band: 'LONG' });                          // unaware and far off: stays out
    put(s, 'mon.watch', { band: 'LONG', aware: true });           // aware of him, far: in
    put(s, 'mon.deer', { band: 'SHORT', anchor: 'deer', threat: false }); // no foe: out
    put(s, 'mon.veiled', { band: 'SHORT' });
    s.scene.concealed = ['mon.veiled'];                           // hidden from him: out
    const j = groupJoiners(s, c, ['mon.t'], { c: true, pcAttacks: true });
    assert.deepEqual(j.now.sort(), ['mon.near', 'mon.watch']);
    assert.deepEqual(j.later, []);
    // only his attack alerts this way; a foe's own commitment pulls in only its kin (the story chose who attacks)
    assert.deepEqual(groupJoiners(s, c, ['mon.t'], { c: true }).now, []);
    // the V3 path keeps its own rule
    assert.deepEqual(groupJoiners(s, c, ['mon.t'], { c: false, pcAttacks: true }).now, []);
});

test('U38-03: a party in another knot of the scene that has not noticed him stays apart; the same knot is alerted', () => {
    const s = hero();
    put(s, 'mon.t', { band: 'SHORT', cluster: 'k1' });
    put(s, 'mon.mate', { band: 'MEDIUM', cluster: 'k1' });
    put(s, 'mon.other', { band: 'SHORT', cluster: 'k2' });
    put(s, 'mon.other_aware', { band: 'SHORT', cluster: 'k2', aware: true });
    const j = groupJoiners(s, c, ['mon.t'], { c: true, pcAttacks: true });
    assert.deepEqual(j.now.sort(), ['mon.mate', 'mon.other_aware']);
});

test('U38-03: a true Ambush stays – while he is hidden an unaware foe enters only if the fight goes on past its opening', () => {
    const s = hero();
    put(s, 'mon.t', { band: 'SHORT' });
    put(s, 'mon.near', { band: 'MEDIUM' });
    s.scene.concealed = ['pc'];
    const j = groupJoiners(s, c, ['mon.t'], { c: true, pcAttacks: true });
    assert.deepEqual(j.now, []);
    assert.deepEqual(j.later, ['mon.near']);
});

test('.338: only an attack on this company supersedes a wait, and only where perceived', () => {
    for (const intent of ['hold','parley','take_cover']) {
        const s = hero(), pack = {group:'pack',cluster:'here',threat:false};
        for (const id of ['lead','mate','hidden','covered','gone','bound','yield','flee','surrender']) put(s,id,pack);
        put(s,'other',{...pack,group:'other'});
        put(s,'far',{...pack,band:'LONG'});
        put(s,'apart',{...pack,cluster:'there'});
        s.pending_intents = Object.fromEntries(s.scene.present.map(id=>[id,intent]));
        Object.assign(s.pending_intents,{flee:'flee',surrender:'surrender'});
        s.scene.concealed=['hidden'];
        s.scene.positions.covered.cover='full';
        s.entities.gone.fled=true;
        s.entities.bound.custody=true;
        s.entities.yield.surrendered_to='pc';
        const before=structuredClone(s);
        assert.deepEqual(groupJoiners(s,c,['lead'],{c:true}),{now:[],later:[]});
        assert.deepEqual(groupJoiners(s,c,['lead'],{c:true,pcAttacks:true}),{now:['mate'],later:[]});
        assert.deepEqual(s,before);
        s.scene.concealed.push('pc');
        assert.deepEqual(groupJoiners(s,c,['lead'],{c:true,pcAttacks:true}),{now:[],later:['mate']});
    }
});
