// .302 memory filter: episodes that are only a way command leave the narrator's RELEVANT record to the player's
// earlier words with content (src/context.js wayCommandEpisode, Runtime V4 only). Stored memories and world stay.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs, { readFileSync } from 'node:fs';
import path from 'node:path';
import { loadProductContent, ROOT } from '../helpers.js';
import { foldChat } from '../../src/host.js';
import { wayCommandEpisode, retrieveRelevant } from '../../src/context.js';
import { normText } from '../../src/util.js';

const names = new Set(["Adventurers' Guild hall, Alderwatch", 'Old Crown Catacombs', 'Bell Vale', 'Mitre and Key', 'part 2 of level 1', 'Petitioner’s Bank', 'hall'].map((x) => normText(x)));
const ep = (said) => ({ kind: 'episode', text: `Somewhere: {pc}: "${said}"` });

test('the HUD way sentences to known places are way commands', () => {
    for (const said of [
        "I head for Adventurers' Guild hall, Alderwatch.",
        'I head for the gate of Old Crown Catacombs, keeping out of sight.',
        'I press on into the unexplored part 2 of level 1, keeping out of sight.',
        'I travel on to Bell Vale.',
        'I head back to Bell Vale.',
        'I enter Old Crown Catacombs.',
        'I enter the Old Crown Catacombs, keeping out of sight.',
        'I leave the hall and head on to Bell Vale.',
        'I head for Petitioner’s Bank, keeping out of sight.',
        'I continue on my way.',
    ]) assert.equal(wayCommandEpisode(ep(said), names), true, said);
});

test('words with any content stay episodes', () => {
    for (const said of [
        'I head for the Mitre and Key to find Volker.',
        'I head for Bell Vale and ask about wolves on the way.',
        'I head for the old mill.', // no known place: the player's own words
        'I head for the gate. "Anyone there?"',
        "I'm looking for Master Volker. Serra told me he might teach me a thing or two about wards.",
        'I enter the chapel and kneel.',
        '#rest until dawn',
    ]) assert.equal(wayCommandEpisode(ep(said), names), false, said);
    assert.equal(wayCommandEpisode({ kind: 'combat', text: 'x: {pc}: "I head for Bell Vale."' }, names), false, 'episodes only');
    assert.equal(wayCommandEpisode({ kind: 'episode', text: 'no quote' }, names), false);
});

test('retrieval skips them in Runtime V4 only; the stored memories stay', () => {
    const src = readFileSync(new URL('../../src/context.js', import.meta.url), 'utf8');
    const items = src.slice(src.indexOf('function retrievalItems('), src.indexOf('function retrievalItems(') + 1200);
    assert.match(items, /state\.meta\?\.runtime === 'v4' && wayCommandEpisode\(m,/);
    assert.ok(!/wayCommandEpisode/.test(readFileSync(new URL('../../src/engine.js', import.meta.url), 'utf8')), 'episodes are still recorded');
});

test('retrieval on a recorded V4 campaign: the way command is not retrieved, the words with content are, nothing stored changes', async () => {
    const product = await loadProductContent();
    const fx = JSON.parse(fs.readFileSync(path.join(ROOT, 'tests/v4/live_1018_weald.json'), 'utf8'));
    const { state } = foldChat(fx.messages, 63);
    assert.equal(state.meta.runtime, 'v4');
    const place = Object.values(state.places)[0].name;
    const episode = (id, said) => ({ id, turn: 6, minute: 600, text: `${place}: {pc}: "${said}"`, who: ['pc'], about: [], witnesses: ['pc'], seen: ['pc'], location: 'loc.ashbridge', place, importance: 3, kind: 'episode', msg: 12 });
    state.memories.push(episode('m.way', `I travel on to ${place}.`), episode('m.words', `I ask the ferryman about ${place} and its lamps.`));
    const before = JSON.stringify(state);
    const labels = (s) => retrieveRelevant(s, product, { input: `I travel on to ${place}.`, lastReply: '', pinnedIds: new Set() }).ranked.map((r) => r.item.label);
    const got = labels(state);
    assert.ok(!got.some((l) => l.includes(`"I travel on to ${place}."`)), 'the way command is not retrieved');
    assert.ok(got.some((l) => l.includes('ferryman about')), 'the words with content are');
    assert.equal(JSON.stringify(state), before, 'retrieval changes no stored memory and no world state');
    assert.ok(state.memories.some((m) => m.id === 'm.way'), 'the way command stays a stored memory');
});
