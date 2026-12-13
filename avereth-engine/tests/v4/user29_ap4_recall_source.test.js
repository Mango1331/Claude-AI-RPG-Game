// User29 AP4 · P21: the sources of private recall entries (Fachplan §6 P21, GPT-FP07).
// User28 T65: the clerk spoke of a rumour Alaric had from Harsk. Each recalled entry now says where Alaric has it from,
// from the fields the record keeps (report.by, source.kind, place, time); an entry without them says so.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import zlib from 'node:zlib';
import { loadProductContent } from '../helpers.js';
import { foldChat } from '../../src/host.js';
import { buildContext, recallSource } from '../../src/context.js';

const content = await loadProductContent();
const chat = JSON.parse(zlib.gunzipSync(fs.readFileSync(new URL('./fixtures/user29_287.json.gz', import.meta.url)))).chat;
const text = (s) => JSON.stringify(buildContext(s, content, { v4: true, outcome: s.last.outcome })).replace(/\\n/g, '\n');

test('P21 the recall block of #136 names its sources and the new heading', () => {
    const s = foldChat(chat, 136).state;
    const t = text(s);
    assert.match(t, /Private recall; the source says where Alaric learned this, not what other people know\. Others know only from their own established evidence\./);
    assert.ok(!t.includes('Others know only what they witnessed.'));
    assert.match(t, /\nsign \(seen by Alaric at [^)]*Day \d\): The goblin horn lies silent/);
    assert.match(t, /\nmystery \(heard by Alaric at [^)]*Day \d; teller not recorded\): The Palisade Chief says/);
    assert.match(t, /Reported for Clear Mossback Warrens, Level 1 \(engine status: active; Guild record\): /);
});

test('P21 each kind of source, and no invented one', () => {
    const s = foldChat(chat, 136).state;
    const rumor = Object.values(s.threads).find((t) => t.report?.by === 'npc.scarred_adventurer');
    assert.match(recallSource(s, rumor), /^heard from .+ at .+, Day 1$/);
    assert.equal(recallSource(s, { kind: 'rumor', text: 'x' }), 'source not recorded');
    assert.equal(recallSource(s, { kind: 'promise', text: 'x', source: { kind: 'engine' } }), 'source not recorded');
    assert.match(recallSource(s, { kind: 'promise', text: 'x', report: { by: 'pc', at: { minute: 600 } } }), /^his own words/);
});
