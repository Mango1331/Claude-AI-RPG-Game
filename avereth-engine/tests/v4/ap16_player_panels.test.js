// AP-16 Spielerpanels (Abschließende Problemliste .298; Ivo II-B I311, I365–I369): ein Feldpanel zeigt keine interne ID und
// keine Erzähler-Regie; der #field-Befehl in der Nachricht liest sich als Klartext (die ID-Form bleibt gültige Eingabe);
// bei zwei Aufträgen führt der des aktuellen Ortes Buch und Pin an. Ohne Modell.
import test from 'node:test';
import assert from 'node:assert/strict';
import { registered, listed, content } from './chain_lib.js';
import { applyEvent } from '../../src/state.js';
import { following } from '../../src/party.js';
import { today } from '../../src/v4/domain.js';
import { FAMILIES, bookOffer, worldView, offerWhy } from '../../src/v4/quests/index.js';
import { acceptContract } from '../../src/v4/guild.js';
import { latchEvents, watchWindows } from '../../src/v4/objectives.js';
import { nativeAction } from '../../src/v4/native_actions.js';
import { playerPanelLine } from '../../src/v4/field_action.js';
import { fieldOptions } from '../../src/v4/field.js';
import { arrivalEvents } from '../../src/v4/arrival.js';
import { hereFirst, questsModel } from '../../src/ui/model/panes.js';

const { g } = await registered({ board: null });
const branch = listed(g)[0].source.branch;
const base = g.state();

/** Two accepted field contracts (as the board books them), and a step to a place. */
function contracts(families, seed = 42) {
    const s = structuredClone(base);
    s.rng.seed = seed;
    const watch = watchWindows(s, content, (e) => emit(e));
    const emit = (e) => { applyEvent(s, e); watch(e); };
    const need = { branch, rank: 'Novice', day: today(s) };
    // the first offer of each family he can hold beside the ones before (not for the same thing at the same place)
    const takes = (t, offer, family) => {
        const tw = watchWindows(t, content, (e) => te(e));
        const te = (e) => { applyEvent(t, e); tw(e); };
        const { id } = bookOffer(t, content, need, { ...offer, family }, `quest.field.${family}`, te);
        return acceptContract(t, content, t.quests[id], te).ok;
    };
    const qs = families.map((family) => {
        const w = worldView(s, content, need);
        const offer = FAMILIES.find((x) => x.id === family).offers(w).find((x) => !offerWhy(w, x, new Set()) && takes(structuredClone(s), x, family));
        assert.ok(offer, family);
        const { id } = bookOffer(s, content, need, { ...offer, family }, `quest.field.${family}`, emit);
        assert.ok(acceptContract(s, content, s.quests[id], emit).ok);
        return s.quests[id];
    });
    const go = (to) => {
        const party = following(s).map((m) => m.who);
        const evs = arrivalEvents(s, content, { to, party });
        evs.forEach(emit);
        emit({ t: 'time.advanced', d: { minutes: 15, why: 'travel' } });
        latchEvents(s, evs, { company: () => party }).forEach(emit);
    };
    return { s, qs, go };
}

test('AP-16 I228/I232 (original lines): the player panel drops the id in brackets and the narrator direction, nothing else', () => {
    const fails = 'FAILS — the jammed logs (feature.field.loc.alderwatch.umland.bell_vale.the_low_press.the_jammed_logs), "Beseitigen · the jammed logs": STR 5 vs easy 3: 62.5% (d100 100) → FAILURE. It is not made harmless; no harm. It stays as it was; another way, a tool or more care may still work. Tell exactly this.';
    const makes = 'MAKES HARMLESS — the jammed logs (feature.field.loc.alderwatch.umland.bell_vale.the_low_press.the_jammed_logs), "Beseitigen · the jammed logs": STR 5 vs easy 3: 62.5% (d100 26) → SUCCESS. It stays so; tell it as done, no harm.';
    assert.equal(playerPanelLine(fails), 'FAILS — the jammed logs, "Beseitigen · the jammed logs": STR 5 vs easy 3: 62.5% (d100 100) → FAILURE. It is not made harmless; no harm. It stays as it was; another way, a tool or more care may still work.');
    assert.equal(playerPanelLine(makes), 'MAKES HARMLESS — the jammed logs, "Beseitigen · the jammed logs": STR 5 vs easy 3: 62.5% (d100 26) → SUCCESS. It stays so.');
    const hidden = 'HIDDEN DANGER — a loose stone (feature.trap.x1), part of what he handles, which he had not found, springs: his reaction DEX 4 → SUCCESS; he avoids it, unharmed. It is spent now and known to him. Tell exactly this; no other harm.';
    assert.equal(playerPanelLine(hidden), 'HIDDEN DANGER — a loose stone, part of what he handles, which he had not found, springs: his reaction DEX 4 → SUCCESS; he avoids it, unharmed. It is spent now and known to him.');
    // counterexamples: a player's own words and an ordinary bracket stay
    assert.equal(playerPanelLine('RESTS — 30 minutes (he sits by the fire). HP 12/14.'), 'RESTS — 30 minutes (he sits by the fire). HP 12/14.');
    assert.equal(playerPanelLine('Use #take <object id> [quantity] for a free object on the ground here.'), 'Use #take <object id> [quantity] for a free object on the ground here.');
});

test('AP-16: a field choice reads as words in his message; the id form stays valid and books the same; the panel has no id and no direction', () => {
    const { s, qs: [q], go } = contracts(['open']);
    const o = q.objectives.find((x) => x.block === 'DISABLE') || q.objectives.find((x) => x.work);
    go(o.site);
    const a = fieldOptions(s, q).find((x) => x.act === 'clear') || fieldOptions(s, q)[0];
    assert.ok(a, JSON.stringify(fieldOptions(s, q)));
    assert.equal(a.act, 'clear', 'the I365 case: clearing a feature');
    assert.doesNotMatch(a.command, /\b(?:feature|npc|mon|loc)\./, a.command);
    assert.match(a.command, new RegExp(`^#field ${a.act} [a-z]`));
    assert.match(a.legacy, /^#field \w+ (?:feature|npc|mon|loc|work|obj)\.|^#field \w+ \S+\.\S+/);
    const said = nativeAction(structuredClone(s), content, a.command);
    const legacy = nativeAction(structuredClone(s), content, a.legacy);
    const upper = nativeAction(structuredClone(s), content, a.command.toUpperCase().replace('#FIELD', '#field'));
    assert.ok(said.events.length, said.command?.panels?.[0]);
    const mechanics = (r) => r.events.filter((e) => e.t !== 'turn.begun');
    assert.deepEqual(mechanics(said), mechanics(legacy), 'the same choice, the same booking');
    assert.deepEqual(mechanics(upper), mechanics(said));
    const panel = said.command.panels[0];
    assert.doesNotMatch(panel, /\((?:feature|npc|mon|loc)\./, panel);
    assert.doesNotMatch(panel, /Tell exactly this|tell it as done/i, panel);
    // counterexample: a choice that does not exist here is refused and lists the choices as words
    const none = nativeAction(structuredClone(s), content, '#field clear the moon');
    assert.equal(none.events.length, 0);
    assert.ok(none.command.panels[0].includes(a.command), none.command.panels[0]);
});

test('AP-16 I311: with two contracts the book and the pin open the one of the place he stands at; elsewhere the order stays', () => {
    const { s, qs: [first, second], go } = contracts(['reclaim', 'guard']);
    const before = questsModel(s, content).map((x) => x.id);
    assert.deepEqual(hereFirst(s, questsModel(s, content)).map((x) => x.id), before, 'at the hall: the order as it was');
    const site = second.objectives.find((x) => x.site)?.site;
    assert.ok(site && site !== first.objectives.find((x) => x.site)?.site, 'two different places');
    go(site);
    const rows = questsModel(s, content);
    assert.equal(rows[0].id, first.id, 'the model\'s own order puts the other contract first');
    assert.equal(hereFirst(s, rows)[0].id, second.id, JSON.stringify(rows.map((x) => [x.id, x.target])));
    assert.equal(hereFirst(s, rows).length, rows.length);
});
