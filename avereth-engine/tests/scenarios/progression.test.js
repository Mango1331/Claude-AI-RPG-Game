// A large campaign history (10k+ events): the event log alone folds fast and retrieval still finds an old memory.
import test from 'node:test';
import assert from 'node:assert/strict';
import { loadContent, Game } from '../helpers.js';
import { fold } from '../../src/state.js';
import { buildContext } from '../../src/context.js';

const content = await loadContent();

test('large history: 12,000 events fold fast and retrieval still finds the one relevant old memory', () => {
    const g = new Game(content, { seed: 99 }).ranger();
    g.turn('I meet an old sailor.', { new: [{ ref: 'Old Tam', name: 'Old Tam', kind: 'npc', desc: ['sailor', 'old man'] }] });
    g.turn('I buy his compass.', { memory: [{ text: 'Old Tam sold Alaric a tarnished silver compass that always points to the drowned bell tower', who: ['Old Tam', 'pc'], imp: 8 }] });
    const base = g.log.slice();
    const topics = ['grain prices', 'the harbour tax', 'a lost goat', 'rain on the pass', 'guild notices', 'a quarrel at the well', 'fishing nets', 'a wedding feast'];
    const events = [];
    for (let i = 0; i < 12000; i++) {
        const turn = 10 + Math.floor(i / 3);
        if (i % 3 === 0) events.push({ t: 'turn.begun', d: { turn, input: `day ${i}` } });
        events.push({ t: 'memory.recorded', d: { memory: { id: `m.bulk.${i}`, turn, minute: 600 + turn * 30, text: `{pc} listened to villagers complain about ${topics[i % topics.length]} (#${i})`, who: ['pc'], witnesses: ['pc'], seen: ['pc'], location: 'loc.tidecross', place: 'market', importance: 2 + (i % 4), kind: 'narrated' } } });
    }
    const t0 = performance.now();
    const state = fold([...base, ...events, { t: 'scene.entered', d: { id: 'npc.old_tam' } }]);
    const foldMs = performance.now() - t0;
    assert.equal(state.memories.length > 12000, true);
    const t1 = performance.now();
    const ctx = buildContext(state, content, { input: '"Tam! The silver compass you sold me points somewhere strange."', budget: 1400 });
    const ctxMs = performance.now() - t1;
    assert.match(ctx.text, /tarnished silver compass/);
    assert.ok(ctx.tokens < 2200, `${ctx.tokens} tokens`);
    assert.ok(foldMs < 2000, `fold took ${foldMs.toFixed(0)} ms`);
    assert.ok(ctxMs < 1500, `context took ${ctxMs.toFixed(0)} ms`);
});
