// User29 AP4 · P20: his name learned despite a slip in his own introduction (Fachplan §6 P20, GPT-FP07).
// User28 M149: "First of its Alaric. …" to Harsk; Harsk calls him Alaric in M150, and the learn line was refused
// ("his own message does not introduce him by this name"). A short spoken introduction with a slip or a clipped formula
// counts, after nothing but a short opener; who hears it stays the one check of every introduction (pcNameRecipients).
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import zlib from 'node:zlib';
import { loadProductContent } from '../helpers.js';
import { foldChat } from '../../src/host.js';
import { applyWorld } from '../../src/v4/world.js';
import { pcSaysName, pcNameRecipients } from '../../src/knowledge.js';

const content = await loadProductContent();
const chat = JSON.parse(zlib.gunzipSync(fs.readFileSync(new URL('./fixtures/user28_287_trade.json.gz', import.meta.url)))).chat;
const HARSK = 'npc.exchange_buyer';
const before150 = () => foldChat(chat, 150).state;

test('P20 User28 M149/M150: the learn line of Harsk is booked', () => {
    const s = before150();
    assert.equal(s.entities[HARSK] && s.scene.present.includes(HARSK), true, 'precondition: Harsk is here');
    const raw = chat[150].extra.avereth.extraction.raw;
    const w = applyWorld(s, content, raw, { msg: 150, prose: chat[150].mes });
    const refused = w.events.filter((e) => e.t === 'delta.rejected' && e.d.item?.type === 'learn');
    assert.deepEqual(refused.map((e) => e.d.reason), []);
    assert.equal(pcNameRecipients(s, chat[149].mes, 'Alaric').hearers.includes(HARSK), true);
});

test('P20 the clipped forms after a short opener count', () => {
    const s = before150();
    for (const t of ['First of its Alaric.', 'First off, it\'s Alaric.', 'Well, the name\'s Alaric.', 'Harsk, its Alaric.', '"Hello, names Alaric," *i say*']) {
        assert.equal(pcSaysName(s, t, 'Alaric').spoken, true, t);
    }
});

test('P20 GPT-FP07: thought, action, someone else\'s line, denial, a question about another, no formula: not learned', () => {
    const s = before150();
    for (const t of [
        '*its Alaric, i think to myself*',
        '*i wonder if it is Alaric he means*',
        'he says it\'s Alaric who did it',
        'do not tell him its Alaric',
        'don\'t tell him it\'s Alaric',
        'is it Alaric you want, or someone else?',
        'I think its Alaric who should pay',
        'Alaric. When we are in business we use names.',
    ]) assert.equal(pcSaysName(s, t, 'Alaric').spoken, false, t);
    // an unknown surname is no introduction of it, the loose branch is not for surnames
    assert.equal(pcSaysName(s, 'its Alaric Red', 'Red', { naming: true }).spoken, false);
});

test('P20 the same recipient check: a whisper to another, nobody aware here', () => {
    const s = before150();
    // whispered to someone else: Harsk does not hear it
    const other = Object.keys(s.entities).find((id) => id !== HARSK && s.entities[id].kind === 'npc' && s.entities[id].name);
    if (other) {
        const name = s.entities[other].name.split(/\s+/)[0];
        const r = pcNameRecipients({ ...s, scene: { ...s.scene, present: [...s.scene.present, other], awareness: { ...s.scene.awareness, [other]: 'aware' } } }, `"Its Alaric," I whisper to ${name}`, 'Alaric');
        assert.equal(r.hearers.includes(HARSK), false);
    }
    const alone = { ...s, scene: { ...s.scene, awareness: { ...s.scene.awareness, [HARSK]: 'unaware' } } };
    assert.equal(pcNameRecipients(alone, 'First of its Alaric.', 'Alaric').hearers.includes(HARSK), false);
});
