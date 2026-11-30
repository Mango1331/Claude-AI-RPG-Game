// Review probe (private copy only; not part of the product): the differential secrecy test of the place UI as one test
// file. Each case changes ONLY hidden state of a real archived state and expects everything the UI derives for the
// player (travel options with groups, order, labels, lock, "Mehr"; the pane markup; #go set; map model and SVG;
// background; ground and features; status; tabs) to stay byte-identical.
import test from 'node:test';
import assert from 'node:assert/strict';
import { foldChat, fixtures, uiSnapshot, ser, diffPaths, DOM } from '../../../probes/lib_ui.mjs';
import { MUTATIONS } from '../../../probes/mutations.mjs';

const FX = fixtures();
const at = (chat, n) => foldChat(chat, n).state;
const same = (s, mutate, name) => {
    const t = structuredClone(s);
    if (mutate(t) === false) return;
    const d = diffPaths(uiSnapshot(s), uiSnapshot(t));
    assert.deepEqual(d.slice(0, 5), [], name);
};
const INSIDE = [['U20@30', FX.U20.chat, 31], ['U20@35', FX.U20.chat, 36], ['U20@48', FX.U20.chat, 49], ['s07@68', FX.SC.s07_kampf.chat, 69], ['s01@44', FX.SC.s01_stadt.chat, 45]];
const OUTSIDE = [['s01@110 town', FX.SC.s01_stadt.chat, 111], ['s05@24 road', FX.SC.s05_pulse_halt.chat, 25], ['s10@88 gate', FX.SC.s10_charakter.chat, 89], ['U20@11 hall', FX.U20.chat, 12]];
const pick = (prefix) => Object.entries(MUTATIONS).find(([k]) => k.startsWith(prefix));

test('secrecy (covers the holes of the product tests): a hidden bar on the way next to him, hidden ways between known rooms and to the gate, creatures never seen, a disproved place', () => {
    for (const [name, chat, n] of [...INSIDE, ...OUTSIDE]) for (const p of ['F7b', 'F7 ', 'L3', 'L4', 'E1', 'E2', 'R1']) { const [k, fn] = pick(p); same(at(chat, n), fn, `${name} × ${k}`); }
});

test('secrecy: hidden traps (room, next part, destination), their state and place; the Dungeon\'s encounters, seals and companies ahead', () => {
    for (const [name, chat, n] of INSIDE) for (const p of ['F1', 'F2', 'F3', 'F4', 'F5', 'F9 ', 'F9b', 'F10', 'L1', 'L2', 'L5', 'T2', 'T4', 'T7', 'T8']) { const [k, fn] = pick(p); same(at(chat, n), fn, `${name} × ${k}`); }
});

test('secrecy (RED on d853050e, finding F1): a place whose Dungeon classification is hidden from him is offered like any other place', () => {
    const hide = (t) => {
        const realm = DOM.realmOf(t, t.scene.at);
        const p = Object.values(t.places).find((x) => x.kind === 'site' && x.id !== t.scene.at && !x.dungeon && !x.rooms && x.realm === realm && !DOM.settlementOf(t, x.id) && !(x.tags || []).includes('guild_hall'));
        if (!p) return false;
        // exactly what src/v4/world.js dungeonClass books for the extractor's {type: "dungeon", how: "hidden"}
        p.dungeon = { real: true, theme: 'barrow wights', rank: { min: 'D', max: 'C' }, levels: {}, control: null, hidden: ['theme', 'rank'], heard: [], guild: [] };
        p.rooms = true;
        return p.id;
    };
    for (const [name, chat, n] of OUTSIDE) same(at(chat, n), hide, `${name}: hidden classification of a known site`);
});
