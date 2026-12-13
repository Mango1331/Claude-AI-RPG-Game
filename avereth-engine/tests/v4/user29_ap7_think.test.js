// User29 AP7 · P35: reasoning markup in narrator prose (Fachplan §6 P35).
// #22 of the User29 run carried a lone </think> between two valid halves of the story. Complete <think>…</think> blocks
// are removed, a lone tag loses only the tag; what was removed stays with the reply ({at, text[, put]}) and rebuilds the
// original byte for byte. Display, extraction and text_hash read the cleaned prose; each swipe keeps its own list.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import zlib from 'node:zlib';
import { loadProductContent } from '../helpers.js';
import { stripReasoning, restoreReasoning, hash32 } from '../../src/util.js';
import { processReplyAny, runExtraction, reasoningNotes } from '../../src/v4/runtime.js';
import { rec } from '../../src/host.js';
import { campaign, say, GO } from './patch8_lib.js';

const content = await loadProductContent();
const fixture = JSON.parse(zlib.gunzipSync(fs.readFileSync(new URL('./fixtures/user29_287.json.gz', import.meta.url))));
const U22 = fixture.chat[22].mes;

test('P35 #22: the lone </think> goes, both halves of the story stay, the original is rebuilt exactly', () => {
    assert.equal((U22.match(/<\/?think>/g) || []).length, 1, 'fixture precondition: one lone tag');
    const at = U22.indexOf('</think>');
    const r = stripReasoning(U22);
    assert.ok(!/<\/?think>/i.test(r.text));
    assert.ok(r.text.includes(U22.slice(0, at)), 'the 1,447 characters before the tag stay');
    assert.ok(r.text.includes(U22.slice(at + 8)), 'the text after the tag stays');
    assert.ok(r.text.includes('Then it came.\n\nThe boar'), 'the glued words get a paragraph break');
    assert.deepEqual(r.removed, [{ at, text: '</think>', put: '\n\n' }]);
    assert.equal(restoreReasoning(r.text, r.removed), U22);
});

test('P35: valid prose before a lone </think> with a long rest is not cut', () => {
    const before = 'He walked the ridge for an hour. '.repeat(20);
    const after = 'The gate stood open. '.repeat(30);
    const t = `${before}\n\n</think>\n\n${after}`;
    const r = stripReasoning(t);
    assert.equal(r.text, `${before}\n\n${after}`);
    assert.equal(restoreReasoning(r.text, r.removed), t);
});

test('P35: a complete block is removed with its position; several pieces rebuild in order', () => {
    const t = '<think>He should mention the boar.\nKeep it short.</think>\n\nThe boar snorted.<think>x</think>It charged.</think>';
    const r = stripReasoning(t);
    assert.equal(r.text, 'The boar snorted.\n\nIt charged.');
    assert.equal(r.removed[0].at, 0);
    assert.equal(r.removed[0].text, '<think>He should mention the boar.\nKeep it short.</think>\n\n');
    assert.equal(r.removed.length, 3);
    assert.equal(restoreReasoning(r.text, r.removed), t);
});

test('P35 protection: no tag, other tags and words about thinking stay as they are', () => {
    for (const t of ['"I think so," she said. <b>Think</b> again.', 'He thinks </thinking> is odd.', 'Plain prose.']) {
        const r = stripReasoning(t);
        assert.equal(r.text, t);
        assert.deepEqual(r.removed, []);
    }
});

async function scene() {
    const g = await campaign(content);
    await say(g, '*I look around*', { type: 'look', quote: 'I look around' });
    const asked = [];
    const llm = g.llm;
    g.llm = async (req) => { if (req.purpose?.startsWith?.('extract')) asked.push(JSON.stringify(req.messages)); return llm(req); };
    return { g, asked };
}

test('P35 runtime: the reply is stored cleaned, text_hash and extraction read the cleaned prose, #audit notes it', async () => {
    const { g, asked } = await scene();
    const prose = 'He waited.</think>The square was quiet.';
    const r = await g.reply(prose);
    const msg = g.chat[r.id];
    assert.equal(msg.mes, 'He waited.\n\nThe square was quiet.');
    assert.equal(r.record.text_hash, hash32(msg.mes));
    assert.deepEqual(msg.extra.avereth_removed_reasoning, [{ at: 10, text: '</think>', put: '\n\n' }]);
    assert.equal(restoreReasoning(msg.mes, msg.extra.avereth_removed_reasoning), prose);
    assert.ok(asked.length >= 1 && asked.every(a => !a.includes('think>')), 'the extractor never sees the tag');
    // processing the same reply again books nothing new and keeps the list
    assert.equal(processReplyAny(g.chat, r.id, content, {}).changed, false);
    assert.deepEqual(msg.extra.avereth_removed_reasoning, [{ at: 10, text: '</think>', put: '\n\n' }]);
    const notes = reasoningNotes(g.chat);
    assert.equal(notes.length, 1);
    assert.match(notes[0], new RegExp(`^message ${r.id}: reasoning markup removed .*1 piece, 8 characters: "</think>"`));
    // #audit shows it beside the integrity scan
    await say(g, '#audit');
    const panel = g.chat.at(-1).mes;
    assert.match(panel, /Note: message \d+: reasoning markup removed from the narrator's reply/);
});

test('P35 runtime: an empty rest after a block is the empty reply, not an extraction', async () => {
    const { g, asked } = await scene();
    const r = await g.reply('<think>I will describe the square.</think>\n');
    assert.equal(g.chat[r.id].mes, '');
    assert.equal(r.process.empty, true);
    assert.equal(asked.length, 0);
    // the outer whitespace was already trimmed with the tracker blocks before (unchanged): the piece is the block
    assert.equal(g.chat[r.id].extra.avereth_removed_reasoning[0].text, '<think>I will describe the square.</think>');
});

test('P35 swipe/revision: each swipe keeps its own list; a clean swipe has none; an edit is cleaned again', async () => {
    const { g } = await scene();
    const r = await g.reply('He waited.</think>The square was quiet.');
    const msg = g.chat[r.id];
    const first = msg.extra;
    // ST swaps in the next swipe with its own extra
    msg.mes = 'The square lay empty in the noon heat.';
    msg.extra = {};
    processReplyAny(g.chat, r.id, content, {});
    assert.equal(msg.extra.avereth_removed_reasoning, undefined);
    assert.ok(first.avereth_removed_reasoning, 'the first swipe keeps its own list');
    // the player edits the reply and a stray block appears: cleaned again, list for this text only
    msg.mes = '<think>redo</think>The square lay empty.';
    processReplyAny(g.chat, r.id, content, {});
    assert.equal(msg.mes, 'The square lay empty.');
    assert.deepEqual(msg.extra.avereth_removed_reasoning, [{ at: 0, text: '<think>redo</think>' }]);
    // and back to a clean edit: the stale list goes
    msg.mes = 'The square lay empty, and hot.';
    processReplyAny(g.chat, r.id, content, {});
    assert.equal(msg.extra.avereth_removed_reasoning, undefined);
});

test('P35 streaming end: the stream\'s final text goes through processReplyAny (index.js), the same cleaning', () => {
    const src = fs.readFileSync(new URL('../../index.js', import.meta.url), 'utf8');
    assert.match(src, /processReplyAny\(/);
    assert.ok(!/stripReasoning|<\/think>/.test(src), 'no second, diverging cleaner in the extension');
});
