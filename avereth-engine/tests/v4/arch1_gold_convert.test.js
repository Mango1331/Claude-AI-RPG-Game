// Architekturtransformation Paket 1C, Nachkorrektur: der wertgleiche Konverter (tools/gold/convert.mjs) liest Münzen, nie
// Maße. Bis zur Nachkorrektur machte er aus Sekunden und Lebensaltern Silber und damit Gold ("in 2 s" zu "in 20 gold",
// "| 50s, political" zu "| 500 gold, political") in Testtiteln, Werkzeugmeldungen und einer Fixture. Die echten
// Kurzformen der Aufzeichnungen (ein Kupfer "2 c", ein Silber "1s") bleiben Geld und werden wertgleich Gold.
import test from 'node:test';
import assert from 'node:assert/strict';
import { text } from '../../tools/gold/convert.mjs';

test('1C converter: seconds and ages by decade are measures, not silver', () => {
    for (const s of [
        'a new category cross-fades in 2.5 s (music) and 3 s (ambient)',
        'the turn did not end within 900 s (extraction pending)',
        'SillyTavern did not start within 180 s; see the log',
        'Jorey — son, deckhand on a river barge | early 20s, distant, writes twice a year',
        'Hulde — his superior at the temple precinct | 50s, political, wants the matter quiet',
    ]) assert.equal(text(s), s);
});

test('1C converter: the short forms of the recordings stay money, value-equal in gold', () => {
    assert.equal(text('chalked board by the door: bunks 2 c'), 'chalked board by the door: bunks 2 gold');
    assert.equal(text("I'll take it for 1s."), "I'll take it for 10 gold.");
    assert.equal(text('daggers (common 10s, fine 14s, superior 18s in the back)'), 'daggers (common 100 gold, fine 140 gold, superior 180 gold in the back)');
    assert.equal(text('Two pilgrims missing on the river road — temple bill at 40 silver, information only'), 'Two pilgrims missing on the river road — temple bill at 400 gold, information only');
});
