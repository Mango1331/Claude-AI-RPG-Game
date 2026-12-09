// .280 R4 – small technical corrections (Fable code review .279 F13, F16, U1; F15 and §6.2 are in r280_party). The first
// report of a place he did not know is booked once (F13); the combat line's "before" is the first booked position of the
// window, read from the record's positions, never a point passed on the way (F16); the old character panel is built only
// when "Altes Charakter- und Party-HUD" is on, stored replies untouched (U1). "until .279" marks a case red on eddeb001.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { gunzipSync } from 'node:zlib';
import { loadProductContent } from '../helpers.js';
import { foldChat } from '../../src/host.js';
import { applyEvent } from '../../src/state.js';
import { applyWorld } from './adapted/world.js'; // ADAPTED MOCK (Arch-P4): old-contract answers converted (tools/extract_adapter.mjs)
import { combatLine } from '../../src/ui/model/combat_line.js';
import * as H from '../../src/hud.js';

const content = await loadProductContent();
const u22 = gunzipSync(fs.readFileSync(new URL('./fixtures/user22_277.jsonl.gz', import.meta.url))).toString().split('\n').filter(Boolean).slice(1).map((l) => JSON.parse(l));

test('F13: the first report of a place he did not know is booked once; a later report adds its source', () => {
    const s = structuredClone(foldChat(u22, 54).state);
    const target = Object.values(s.places).find((p) => p.known === 'unknown' && p.kind === 'settlement');
    const report = (where) => {
        const r = applyWorld(s, content, { scene: s.scene.at, expected: {}, deltas: [{ seq: 1, type: 'place.reported', place: target.id, by: null, how: 'told', where, false: null }] }, { msg: 109, prose: `"${target.name}," Maren says.` });
        for (const e of r.events) applyEvent(s, e);
        return r.events.filter((e) => e.t === 'place.updated' && e.d.id === target.id).length;
    };
    assert.equal(report('three days north'), 1, 'until .279: two events, two equal sources');
    assert.equal(s.places[target.id].known, 'reported');
    assert.equal(s.places[target.id].reports.length, 1);
    assert.equal(report('past the old ford'), 1, 'a later report');
    assert.equal(s.places[target.id].reports.length, 2);
});

const c = (id, side) => ({ id, side, current: { hp: 10 }, fixed: { max_hp: 10 } });
const lineOf = (log, x = { pc: 0, 'mon.a': 2 }) => ({ encounter: { line: { lo: -3, hi: 3, x }, combatants: { pc: c('pc', 'ally'), 'mon.a': c('mon.a', 'hostile') }, log } });
test('F16: closing in, striking and falling back to where he began leaves no "before" mark; the first booked position counts', () => {
    // as attackAction records it since .280: no net move, the step back with its positions
    const now = combatLine(lineOf([{ round: 1, actor: 'pc', kind: 'attack', strikes: [{ target: 'mon.a' }], after_move: { dir: 'away', from: 1, to: 0, change: '1 → 0' } }]), (id) => id);
    assert.equal(now.figures.find((f) => f.id === 'pc').before, null, 'until .279: a mark at x=1 (SHORT)');
    // an older record (text only) reads the same
    const old = combatLine(lineOf([{ round: 1, actor: 'pc', kind: 'attack', strikes: [{ target: 'mon.a' }], after_move: { dir: 'away', change: '1 → 0' } }]), (id) => id);
    assert.equal(old.figures.find((f) => f.id === 'pc').before, null, 'until .279: a mark at x=1');
    // protection: a net move is where he began; two steps in one window: the first position
    const net = combatLine(lineOf([{ round: 1, actor: 'pc', kind: 'attack', strikes: [{ target: 'mon.a' }], move: { from: 0, to: 1, bands: 1 } }], { pc: 1, 'mon.a': 2 }), (id) => id);
    assert.equal(net.figures.find((f) => f.id === 'pc').before, 0);
    const two = combatLine(lineOf([{ round: 1, actor: 'mon.a', kind: 'move', from: 3, to: 2 }, { round: 1, actor: 'mon.a', kind: 'move', from: 2, to: 1 }, { round: 2, actor: 'pc', kind: 'hold' }], { pc: 0, 'mon.a': 1 }), (id) => id);
    assert.equal(two.figures.find((f) => f.id === 'mon.a').before, null, 'his last action began after their steps');
});

test('U1: without the old HUD setting the character panel and party line are not built; the World panel stays; on, both are there', () => {
    const s = foldChat(u22, 41).state;
    assert.equal(typeof H.hudMode, 'function', 'until .279: no such mode');
    const off = H.renderHud(s, content, H.hudMode({ hud: 'closed', legacyHud: false }));
    const on = H.renderHud(s, content, H.hudMode({ hud: 'closed', legacyHud: true }));
    assert.equal((off.match(/<details class="avereth-hud/g) || []).length, 1);
    assert.match(off, /World/);
    assert.doesNotMatch(off, /avereth-party|L\d+ \w+ · HP/);
    assert.equal((on.match(/<details class="avereth-hud/g) || []).length, 2);
    assert.ok(off.length < on.length / 2, `${off.length} vs ${on.length}`);
    // a fight's panel is the same either way
    const fight = foldChat(u22, 44).state;
    assert.equal(H.renderHud(fight, content, H.hudMode({ hud: 'closed' })).includes('avereth-combat-hud'), true);
    assert.equal(H.renderHud(s, content, H.hudMode({ hud: 'off' })), '');
});
