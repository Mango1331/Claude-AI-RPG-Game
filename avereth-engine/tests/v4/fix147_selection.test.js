import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import zlib from 'node:zlib';
import { loadProductContent } from '../helpers.js';
import { playerTurnV4 } from './adapted/turn.js';
import { applyEvent } from '../../src/state.js';
// ADAPTED (Arch-P3, area model): the recordings' hunts predate areas (no migration of old saves); exactly they are excepted
import { validateRecorded as validateState } from '../helpers/area_model.js';

const content = await loadProductContent();
const f = JSON.parse(zlib.gunzipSync(fs.readFileSync(new URL('./fixtures/batch22_fix147.json.gz', import.meta.url))));
const accept = (quote, lines = ['l4']) => ({ seq: 1, type: 'offer.accept', offer: f.offer.id, lines, quote, agreed_gold: 80 });
const economic = r => r.events.filter(e => ['transaction.completed', 'coin.changed', 'object.created'].includes(e.t));

for (const input of f.inputs) test(`.147 original T${input.turn} wording buys the common dagger once`, () => {
    // Isolate article selection: the independently reported "Smith B" party alias is outside this fix.
    const command = { ...input.command, party_words: null };
    const r = playerTurnV4(f.before, content, input.text, { commands: [command], c: true, msg: 149 });
    assert.equal(r.events.filter(e => e.t === 'transaction.completed').length, 1);
    assert.equal(r.state.entities.pc.sheet.gold, f.before.entities.pc.sheet.gold - 80);
    const goods = r.events.filter(e => e.t === 'object.created');
    assert.equal(goods.length, 1);
    assert.match(goods[0].d.object.name, /common.*dagger/i);
    const reloaded = structuredClone(f.before);
    r.events.forEach(e => applyEvent(reloaded, JSON.parse(JSON.stringify(e))));
    assert.deepEqual(reloaded, r.state);
    assert.deepEqual(validateState(reloaded, content), []);
    const again = playerTurnV4(reloaded, content, input.text, { commands: [command], c: true, msg: 151 });
    assert.equal(economic(again).length, 0);
});

// Stufe 3: '.147 quoted offer prose cannot become another article order' entfernt – prüfte die entfernte Wortprüfung acceptanceWhy/selectionWhy; die Zeilenwahl ist Planner-Vertrag (BOOK-Zeile).

// Stufe 3: '.147 shared article names retain their explicit quality' entfernt – prüfte die entfernte Wortprüfung acceptanceWhy/selectionWhy; die Zeilenwahl ist Planner-Vertrag (BOOK-Zeile).

// Stufe 3: the incomplete-pair half (quote words against the selection, selectionWhy) is removed with that check.
test('.147 real compound article and complete pair remain selectable', () => {
    for (const quote of ['I buy the common dagger and the common hand-axe.', 'I buy the common dagger. Please add the hand axe.']) {
        const full = { ...accept(quote, ['l3', 'l4']), agreed_gold: 160 };
        // Original purse is too small for the pair: test the real booking boundary with sufficient funds.
        const s = structuredClone(f.before); s.entities.pc.sheet.gold = 200;
        const r = playerTurnV4(s, content, quote, { commands: [full], c: true, msg: 149 });
        assert.equal(r.events.filter(e => e.t === 'transaction.completed').length, 1);
        assert.equal(r.events.filter(e => e.t === 'object.created').length, 2);
        assert.equal(r.state.entities.pc.sheet.gold, 40);
    }
});

// Stufe 3: '.147 comments and explicit exclusions cannot authorize additional goods' entfernt – prüfte die entfernte Wortprüfung acceptanceWhy/selectionWhy; die Zeilenwahl ist Planner-Vertrag (BOOK-Zeile).
