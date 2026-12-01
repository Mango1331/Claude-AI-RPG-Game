// .279 K4 – the combat line in the HUD and "Taktik anfragen" in the action draft (User22 R4/R5, counter-review §5/§8, U4).
// K4.1: positions are enc.line.x, every band the product's lineBand (no second geometry); figures stacked where they
// stand, a mark where one stood before it moved since Alaric's last action, a foe's move without an attack named.
// GPT-279-06: a passive overview, markers and names on a thin track, no buttons and no HP; the same figures and handles
// as the table, whose buttons stay the only target choice; attacks carry their reach for the composer's marking.
// K4.2: the tactic request of the party tab (same options, same command), in a fight his turn (hold), never a claim of
// agreement; protecting a person is no interception.
// The composer's marking and the dialog in the host are checked by tools/st_live/line279_smoke.mjs.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { gunzipSync } from 'node:zlib';
import { loadProductContent } from '../helpers.js';
import { foldChat } from '../../src/host.js';
import { renderHud } from '../../src/hud.js';
import { lineBand } from '../../src/party_line.js';
import { combatLine } from '../../src/ui/model/combat_line.js';
import { tacticAsk } from '../../src/ui/model/tactic_ask.js';
import { tacticOptions } from '../../src/v4/party_actions.js';
import { targetLabel } from '../../src/combat.js';

const content = await loadProductContent();
const chat = gunzipSync(fs.readFileSync(new URL('./fixtures/user22_277.jsonl.gz', import.meta.url))).toString().split('\n').filter(Boolean).slice(1).map((l) => JSON.parse(l));
const CHIEF = 'mon.mossback_warrens_c1_l1_e3', DOLE = 'npc.dole', A = 'mon.mossback_warrens_c1_l1_e1_1', B = 'mon.mossback_warrens_c1_l1_e1_2';
const at = (end) => structuredClone(foldChat(chat, end).state);
const label = (s) => (id) => targetLabel(s, id, (x) => x);

test('K4.1 User22 M43: the line is enc.line.x with every band from lineBand; Dole and the Chief stacked, where they stood before, the Chief\'s move without an attack', () => {
    const s = at(44), enc = s.encounter;
    const line = combatLine(s, label(s));
    assert.deepEqual([line.lo, line.hi, line.pcX], [enc.line.lo, enc.line.hi, enc.line.x.pc]);
    for (const f of line.figures) assert.equal(f.x, enc.line.x[f.id], f.id);
    for (const c of line.cells) assert.equal(c.band, lineBand({ x: { pc: enc.line.x.pc, p: c.x } }, 'pc', 'p'));
    for (const [a, row] of Object.entries(line.bands)) for (const [b, band] of Object.entries(row)) assert.equal(band, lineBand(enc.line, a, b), `${a}→${b}`);
    const fig = Object.fromEntries(line.figures.map((f) => [f.id, f]));
    assert.deepEqual([fig.pc.x, fig[DOLE].x, fig[CHIEF].x], [-1, 0, 0], 'stacked: Dole and the Chief on one point');
    assert.deepEqual([fig[DOLE].before, fig[CHIEF].before, fig.pc.before], [1, 1, 0], 'his last action began at round 1: Alaric stepped 0 → -1, they 1 → 0');
    assert.equal(fig[CHIEF].moveOnly, true);
    assert.equal(fig[DOLE].moveOnly, false, 'a companion is no foe; and Dole struck');
    assert.deepEqual(line.moved.map((m) => [m.label, m.from, m.to, m.dir, m.moveOnly]), [['Dole', 'MEDIUM', 'SHORT', 'closer', false], ['Palisade Chief', 'MEDIUM', 'SHORT', 'closer', true]]);
});

test('K4.1 User22 M25: Goblin Lookout B walked off Dole without an attack (the original turn), A and Dole still ENGAGED', () => {
    const s = at(26), line = combatLine(s, label(s));
    const fig = Object.fromEntries(line.figures.map((f) => [f.id, f]));
    assert.equal(fig[B].moveOnly, true);
    assert.equal(fig[A].moveOnly, false);
    assert.equal(line.bands[A][DOLE], 'ENGAGED');
    assert.equal(line.bands[B].pc, 'SHORT');
});

test('K4.1 / GPT-279-06 the HUD: a passive line between his resources and the table; markers and names, no buttons, no HP; the same figures and names as the table; attacks carry their reach', () => {
    const s = at(44);
    const html = renderHud(s, content, 'closed');
    const [, rest] = html.split('<div class="avereth-combat-resources">');
    const lineHtml = rest.split('<div class="avereth-combat-table">')[0];
    assert.match(lineHtml, /<div class="avereth-line" data-line-bands="\{&quot;pc&quot;:/);
    assert.equal((lineHtml.match(/class="avereth-line-point/g) || []).length, 7, 'seven points on one track');
    // passive: no target buttons, no second HP; choosing stays with the table and the skill row
    assert.doesNotMatch(lineHtml.split('<div class="avereth-line"')[1], /<button|data-avereth-select|\d+\/\d+/);
    const named = [...lineHtml.matchAll(/class="avereth-line-name [^"]*" data-line-id="([^"]+)"[^>]*>([^<]+)/g)].map((m) => [m[1], m[2].trim()]).filter(([id]) => id !== 'pc').sort();
    const table = rest.split('<div class="avereth-combat-table">')[1].split('Turn order')[0];
    const buttons = [...table.matchAll(/data-avereth-select-target="([^"]+)"[^>]*>([^<]+)/g)].map((m) => [m[1], m[2].trim()]).sort();
    assert.deepEqual(named, buttons, 'the same figures under the same handles as the table');
    assert.equal((lineHtml.match(/class="avereth-line-dot avereth-line-(?:pc|ally|hostile|other)" data-line-id=/g) || []).length, 3, 'one marker per figure');
    // Dole and the Chief on one point: two markers side by side, both names under it
    assert.match(lineHtml, /class="avereth-line-point avereth-line-stack" data-line-reach="1" title="SHORT from Alaric"><span class="avereth-line-band">SHORT<\/span><span class="avereth-line-dots"><span class="avereth-line-dot avereth-line-ally" data-line-id="npc\.dole"[^>]*><\/span><span class="avereth-line-dot avereth-line-hostile" data-line-id="mon\.mossback_warrens_c1_l1_e3"/);
    assert.match(lineHtml, /<span class="avereth-line-names"><span class="avereth-line-name avereth-line-ally" data-line-id="npc\.dole"[^>]*>Dole<\/span><span class="avereth-line-name avereth-line-hostile" data-line-id="mon\.mossback_warrens_c1_l1_e3"[^>]*>Palisade Chief<\/span><\/span>/);
    // where one stood before: only a faint ring without a name
    assert.match(lineHtml, /<span class="avereth-line-dot avereth-line-ghost avereth-line-hostile" title="Palisade Chief stood here before moving"><\/span>/);
    assert.match(lineHtml, /Since your last action: Dole MEDIUM → SHORT · Palisade Chief MEDIUM → SHORT <span class="avereth-line-moveonly-note">\(moved, no attack\)<\/span>/);
    assert.match(html, /data-avereth-select-skill="mage\.flame_lance" data-avereth-skill-reach="3">Flame Lance/);
    assert.match(html, /data-avereth-select-skill="mage\.basic_attack" data-avereth-skill-reach="2">Basic Attack/);
    assert.match(table, /<small class="avereth-line-to" data-line-of="npc\.dole"><\/small>/, 'the band to a chosen target is filled by the composer');
    // nothing of this outside a line fight
    assert.doesNotMatch(renderHud(at(41), content, 'closed'), /avereth-line/);
});

test('K4.2 "Taktik anfragen" in the draft: the party tab\'s options and command; his turn in a fight, the drafted action not carried out; no agreement claimed', () => {
    const s = at(44);
    const ask = tacticAsk(s, content, { draft: true });
    const own = tacticOptions(s, DOLE, content).map((o) => [DOLE, o.kind, o.target].filter(Boolean).join(' '));
    assert.deepEqual(ask.options.map((o) => o.value), own, 'the same requests as the party tab');
    assert.equal(ask.summary, 'Taktik an Dole …');
    assert.equal(ask.button, 'Statt der Aktion fragen');
    assert.match(ask.note, /^Fragen ist Alarics Zug: Er wartet ab, die gewählte Aktion wird nicht ausgeführt\. Ob Dole zustimmt, entscheidet Dole selbst; es gilt erst die Antwort im Kampfbericht\.( „Person schützen“: .*)?$/);
    assert.equal(tacticAsk(s, content, { draft: false }).button, 'Fragen und Zug abwarten');
    assert.doesNotMatch(JSON.stringify(ask), /agreed|zugestimmt|stimmt zu\b|folgt/i);
    // protecting a person is going for who struck them, never stepping into the blows
    const protect = ask.options.find((o) => o.value === `${DOLE} protect pc`);
    // .280 (Fable §6.2): the explanation once in the note under the choice, the option itself short
    assert.equal(protect.label, 'Person schützen · Alaric');
    assert.match(ask.note, /„Person schützen“: greift an, wer diese Person trifft; fängt keine Angriffe ab\./);
    assert.doesNotMatch(ask.options.map((o) => o.label).join('\n'), /abfangen\b(?!.*kein)|interc/i);
    // only at his turn, only for a companion who follows; none without one
    const wait = at(44); wait.encounter.current = CHIEF;
    assert.equal(tacticAsk(wait, content), null);
    const alone = at(44); alone.party.members[DOLE].mode = 'wait';
    assert.equal(tacticAsk(alone, content), null);
});
