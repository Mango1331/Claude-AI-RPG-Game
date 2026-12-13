// User29 AP1 · P05: where a companion starts on the party line (Fachplan §6 P05, §10 F3, GPT-FP01).
// Until AP1 every one but Alaric stood at +band, the foes' side: a companion SHORT to Alaric between him and a foe at MEDIUM,
// one at MEDIUM beside that foe ("hinter dem Eber"). Now: rear behind Alaric as before, front one step toward the foes,
// without a formation beside him (no band or ENGAGED) or on his side at the very distance the scene gives (SHORT stays SHORT).
// Who joins a fight already under way stands by the same rule from Alaric's x as it is now, within the line's bounds.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { gunzipSync } from 'node:zlib';
import { loadProductContent } from '../helpers.js';
import { foldChat } from '../../src/host.js';
import { startLine, memberX, lineBand } from '../../src/party_line.js';
import { addCombatant } from '../../src/combat.js';

const content = await loadProductContent();
const chat = gunzipSync(fs.readFileSync(new URL('./fixtures/user22_277.jsonl.gz', import.meta.url))).toString().split('\n').filter(Boolean).slice(1).map((l) => JSON.parse(l));
const CHIEF = 'mon.mossback_warrens_c1_l1_e3', DOLE = 'npc.dole';
const at43 = foldChat(chat, 43).state; // User22 #43: Dole SHORT to Alaric, the Chief MEDIUM, before the fight starts

/** the line a fight starting at state s gives (the members as the party has them; formation/band changed where asked) */
function lineAt(s, { formation, band } = {}) {
    const state = structuredClone(s);
    if (band) state.scene.positions[DOLE] = { band, cover: 'none' };
    const members = Object.values(state.party.members).map((m) => ({ ...m, formation: formation === undefined ? m.formation : formation }));
    const enc = { combatants: { pc: { side: 'pc' }, [DOLE]: { side: 'ally' }, [CHIEF]: { side: 'hostile' } } };
    return startLine(state, enc, members);
}

test('P05 start: a companion SHORT stays SHORT on Alaric\'s side (x −1), never between him and the foe; one MEDIUM not beside a foe MEDIUM', () => {
    const line = lineAt(at43);
    assert.equal(line.x[CHIEF], 2, 'a foe stays at +band');
    assert.equal(line.x[DOLE], -1, 'Dole SHORT: on Alaric\'s side');
    assert.equal(lineBand(line, 'pc', DOLE), 'SHORT', 'SHORT stays SHORT, not ENGAGED');
    assert.equal(lineBand(line, DOLE, CHIEF), 'LONG', 'and not between Alaric and the Chief');
    const medium = lineAt(at43, { band: 'MEDIUM' });
    assert.equal(medium.x[DOLE], -2);
    assert.notEqual(medium.x[DOLE], medium.x[CHIEF], 'red until AP1: Dole MEDIUM stood beside the Chief MEDIUM (x +2)');
    assert.equal(lineBand(medium, 'pc', DOLE), 'MEDIUM');
    for (const band of ['ENGAGED', undefined]) {
        const s = structuredClone(at43);
        if (band) s.scene.positions[DOLE] = { band, cover: 'none' }; else delete s.scene.positions[DOLE];
        assert.equal(lineAt(s).x[DOLE], 0, `${band || 'no band'}: beside Alaric`);
    }
    assert.equal(lineAt(at43, { band: 'LONG' }).x[DOLE], -3);
});

test('P05 formation: front one step toward the foes (at most to the nearest foe), rear behind Alaric as before (−band)', () => {
    assert.equal(lineAt(at43, { formation: 'front' }).x[DOLE], 1);
    assert.equal(lineAt(at43, { formation: 'rear' }).x[DOLE], -1, 'rear SHORT: x −1 as before');
    assert.equal(lineAt(at43, { formation: 'rear', band: 'MEDIUM' }).x[DOLE], -2, 'rear MEDIUM: −2 as before (−band, unchanged)');
    assert.equal(memberX(0, 'SHORT', 'front', [0]), 0, 'a foe at Alaric\'s own x: front no further than that foe');
    assert.equal(memberX(0, 'SHORT', 'front', [-2]), -1, 'the foes on the other side: front toward them');
    assert.equal(memberX(0, 'MEDIUM', null, [-2, 3]), 2, 'foes on both sides: the side away from the nearest foe');
    assert.equal(memberX(2, 'LONG', null, [3], { lo: -3, hi: 3 }), -1, 'from Alaric\'s x, not from the origin');
    assert.equal(memberX(-2, 'LONG', null, [1], { lo: -3, hi: 3 }), -3, 'within the bounds: the nearest x of that side');
});

test('P05 joining a fight under way: from Alaric\'s current x, also after he moved and at the edge of the line', () => {
    // User22 #44: the fight with the Chief under way; Dole taken out of it and joining again
    const base = foldChat(chat, 45).state;
    assert.ok(base.encounter?.line, 'a fight on the line');
    const join = (pcX, edit = () => {}) => {
        const s = structuredClone(base), enc = s.encounter;
        delete enc.combatants[DOLE]; delete enc.line.x[DOLE];
        enc.line.x.pc = pcX; edit(s, enc);
        addCombatant(enc, s, content, DOLE, 'ally', null, { c: true });
        return enc.line;
    };
    const band = base.scene.positions[DOLE]?.band;
    for (const pcX of [0, 1, -2]) {
        const line = join(pcX);
        const foes = Object.keys(line.x).filter((k) => base.encounter.combatants[k]?.side === 'hostile' && !base.encounter.combatants[k].current.defeated).map((k) => line.x[k]);
        assert.equal(line.x[DOLE], memberX(pcX, band, base.party.members[DOLE].formation, foes, line), `Alaric at ${pcX}`);
    }
    const edge = join(-3, (s) => { s.scene.positions[DOLE] = { band: 'MEDIUM', cover: 'none' }; s.party.members[DOLE].formation = null; });
    assert.deepEqual([edge.x[DOLE], edge.lo], [-3, -3], 'Alaric at the edge: Dole MEDIUM on his side, at the nearest x there (the line not widened)');
});
