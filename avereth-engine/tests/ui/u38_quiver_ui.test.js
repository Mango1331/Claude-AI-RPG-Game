// U38-02/06 (.321): the quiver as a slot of the one outfit plan (fitting room preview, confirm, take off) on the
// original U38 state (i57: bow worn, the bought quiver still in the pack), the readable quiver buttons of the hero
// workshop, "0 of N" arrows on the reward plate, gathering held back while foes are at hand, and the short notice when
// he leaves arrows behind. Engine projections only; the real browser check is the living stage lab. No model call.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { loadProductContent, Game } from '../helpers.js';
import { applyEvent } from '../../src/state.js';
import { scaleCreature } from '../../src/npcgen.js';
import { playerTurn } from '../../src/engine.js';
import { nativeAction, previewOutfit, OUTFIT_SLOTS } from '../../src/v4/native_actions.js';
import { quiverView } from '../../src/v4/ammo.js';
import { outfitSummary, slotText } from '../../src/ui/model/outfit.js';
import { atelierModel } from '../../src/ui/stage/atelier/model.js';
import { rewardModel, arrowsLeft } from '../../src/ui/stage/rewards-model.js';
import { rewardsHtml } from '../../src/ui/stage/rewards.js';
import { u38At } from '../v4/u38_lib.js';

const c = await loadProductContent();
const QUIVER = 'obj.t55.common_f_rank_quiver';
const model = (s) => atelierModel({ state: s, content: c, chat: [], profile: 'u38' });

test('U38-02 original i57: the bought quiver is a piece of the fitting room; preview, confirm and take off by the one outfit plan', () => {
    const s = u38At(57);
    assert.equal(s.entities.pc.sheet.equipment.quiver ?? null, null, 'i57: no quiver worn (only the bow was put on)');
    assert.deepEqual(OUTFIT_SLOTS, ['weapon', 'offhand', 'armor', 'clothing', 'quiver']);
    assert.equal(slotText.quiver, 'Quiver');
    const m = model(s);
    const piece = m.pack.find((x) => x.id === QUIVER);
    assert.equal(piece.slot, 'quiver');
    assert.equal(piece.on, true, 'the workshop offers it (was on:null: slot not in the outfit)');
    assert.equal(piece.capacity, 20);
    assert.match(piece.feature, /Capacity 20/);
    assert.equal(m.quiver.capacity, 5, 'before: 5 loose at hand');
    assert.equal(m.quiverWhy, null, 'calm, no foe: the quiver actions are open');
    // the fitting room's preview: arrows at hand 5/5 → 8/20, the command the confirm sends
    const plan = m.project({ quiver: piece.anchor });
    assert.equal(plan.quiver.capacity, 20);
    assert.equal(plan.quiver.total, 8, 'all 8 bought arrows at hand in the quiver');
    assert.match(plan.command, /^#outfit /);
    // confirm: the same command the "Apply changes" button sends
    const on = nativeAction(s, c, plan.command, 1);
    const worn = on.events.find((e) => e.t === 'item.equipped');
    assert.equal(worn.d.slot, 'quiver');
    assert.equal(outfitSummary(on.events, c), 'Quiver → common F-Rank Quiver');
    const view = quiverView(on.state, c);
    assert.deepEqual([view.name, view.total, view.capacity, view.rows[0].reserve], ['common F-Rank Quiver', 8, 20, 0]);
    // worn now: the workshop lists it as worn, with its capacity; take off by the same plan
    const after = model(on.state);
    const w = after.worn.find((x) => x.slot === 'quiver');
    assert.equal(w.name, 'common F-Rank Quiver');
    assert.match(w.feature, /Capacity 20/);
    const off = nativeAction(on.state, c, after.project({ quiver: null }).command, 1);
    assert.equal(off.state.entities.pc.sheet.equipment.quiver ?? null, null);
    const loose = quiverView(off.state, c);
    assert.deepEqual([loose.total, loose.capacity, loose.rows[0].reserve], [5, 5, 3], 'back to 5 loose, 3 in the pouch; no arrow lost');
    assert.ok(model(off.state).pack.some((x) => x.id === QUIVER && x.on), 'in the pack again, ready to put on');
    // five changes at once are one plan (the four others and the quiver), six are not
    assert.equal(previewOutfit(s, c, [['quiver', QUIVER], ['quiver', null]]).reason, 'Invalid slot.');
});

test('U38-02: the workshop quiver uses readable text buttons that wrap (not the 29px icon squares), unavailable ones keep their reason', () => {
    const app = fs.readFileSync(new URL('../../src/ui/stage/atelier/app.js', import.meta.url), 'utf8');
    const css = fs.readFileSync(new URL('../../src/ui/stage/atelier/atelier.css', import.meta.url), 'utf8');
    const box = app.slice(app.indexOf('function quiverBox(){'), app.indexOf('function spread(){'));
    assert.ok(box.length > 200);
    assert.doesNotMatch(box, /'mini'/, 'no quiver button with the 29px .mini class');
    assert.match(box, /'qbtn'/);
    assert.match(box, /Put on quiver/);
    assert.match(box, /Quiver full/);
    const rule = css.match(/\.qbtn\{([^}]*)\}/)?.[1] || '';
    assert.match(rule, /min-height:30px/);
    assert.match(rule, /white-space:normal/);
    assert.doesNotMatch(rule, /width:29px/);
    assert.match(css, /\.qActions\{[^}]*flex-wrap:wrap/);
    assert.match(css, /\.qbtn:disabled\{/);
});

// ------------------------------------------------------------------------------------------------ arrows after a fight
function ranger(plain) {
    const g = new Game(c);
    g.turn('Warrior');
    g.turn('Heavy Slash and Guard');
    const s = g.state, sh = s.entities.pc.sheet;
    sh.skills['ranger.aimed_shot'] = { ...sh.skills['warrior.heavy_slash'] };
    sh.equipment.weapon = 'starter_shortbow';
    sh.equipment.quiver = 'starter_quiver';
    sh.inventory.standard_arrow = plain;
    return s;
}
function foe(s, id, band, { aware = true, level = 1 } = {}) {
    const profile = scaleCreature(c.anchors.get('boar'), level, 'normal', c);
    applyEvent(s, { t: 'entity.created', d: { entity: { id, kind: 'creature', name: null, descriptors: ['boar'], anchor: 'boar', species: 'boar', status: 'alive', location: s.scene.location, profile } } });
    applyEvent(s, { t: 'scene.entered', d: { id, band, cover: 'none' } });
    applyEvent(s, { t: 'scene.awareness', d: { id, level: aware ? 'aware' : 'unaware' } });
}
function fight(s) {
    if (!s.entities['mon.a']) foe(s, 'mon.a', 'LONG');
    let r, before, n = 0;
    while (s.encounter || n === 0) {
        before = s;
        r = playerTurn(s, c, 'I shoot the boar.', { intent: { kind: 'attack', skill: 'ranger.aimed_shot', target: 'mon.a' }, c: true });
        s = r.state;
        if (++n > 14) break;
    }
    assert.equal(s.encounter, null, 'the fight ended');
    return { before, s, r };
}
function withRecovery(chance, fn) {
    const table = c.gear.ammunition.recovery, keep = structuredClone(table);
    for (const k of Object.keys(table.quality)) table.quality[k] = chance;
    table.per_rank = 0;
    try { return fn(); } finally { Object.assign(table, keep); }
}

test('U38-06: the plate says "0 of N" when none came back (nothing to gather), and N of M with the gather button otherwise', () => {
    withRecovery(0, () => {
        const { before, s, r } = fight(ranger(20));
        const back = r.events.find((e) => e.t === 'ammo.recoverable');
        assert.ok(back, 'counted even when none came back');
        assert.deepEqual(back.d.arrows, []);
        assert.ok(back.d.fired >= 1);
        assert.equal(s.arrows_lying ?? null, null, 'nothing lies here, nothing can be gathered');
        const m = rewardModel({ before, after: s, events: r.events }, c);
        assert.deepEqual([m.arrows.got, m.arrows.n], [0, 0]);
        const html = rewardsHtml(m);
        assert.match(html, new RegExp(`Arrows: 0 of ${back.d.fired} can be gathered\\.`));
        assert.ok(!html.includes('data-avr-recover'), 'no gather button for nothing');
    });
    withRecovery(0.9, () => {
        const { before, s, r } = fight(ranger(20));
        const back = r.events.find((e) => e.t === 'ammo.recoverable');
        const got = back.d.arrows.reduce((n, a) => n + a.qty, 0);
        assert.ok(got >= 1 && got <= back.d.fired);
        const m = rewardModel({ before, after: s, events: r.events }, c);
        const html = rewardsHtml(m);
        assert.match(html, new RegExp(`Arrows: ${got} of ${back.d.fired} can be gathered · once, here; gone when he leaves\\.`));
        assert.match(html, /data-avr-recover(?![^>]*disabled)/);
        // leaving without gathering: one short notice, no dialog; after gathering none
        const moved = structuredClone(s);
        applyEvent(moved, { t: 'scene.moved', d: { at: 'loc.elsewhere' } });
        assert.equal(moved.arrows_lying ?? null, null, 'gone once he leaves (unchanged .318 rule)');
        assert.match(arrowsLeft(s, moved, []), new RegExp(`^${got} arrows? left behind \\(${got} Standard Arrow\\): lost\\.$`));
        const gathered = nativeAction(s, c, '#quiver recover', 1);
        assert.equal(arrowsLeft(s, gathered.state, gathered.events), null);
        assert.equal(arrowsLeft(s, s, []), null, 'still here: nothing to say');
    });
});

test('U38-06: with a foe still at hand the plate holds gathering back with its reason (the #quiver recover rule)', () => {
    withRecovery(0.9, () => {
        const s0 = ranger(20);
        foe(s0, 'mon.a', 'LONG');
        foe(s0, 'mon.far', 'LONG', { aware: false });
        const { before, s, r } = fight(s0);
        const m = rewardModel({ before, after: s, events: r.events }, c);
        assert.ok(m.arrows.n >= 1, 'arrows lie here');
        assert.equal(s.entities['mon.far'].status, 'alive', 'the unaware boar far off stays out of the fight (no ambush)');
        assert.equal(m.arrows.blocked, 'Not while foes are at hand');
        const html = rewardsHtml(m);
        assert.match(html, /data-avr-recover disabled/);
        assert.match(html, /Not while foes are at hand\./);
    });
});
