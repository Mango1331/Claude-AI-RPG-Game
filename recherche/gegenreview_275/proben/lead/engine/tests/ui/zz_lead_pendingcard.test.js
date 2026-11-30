import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { gunzipSync } from 'node:zlib';
import { loadProductContent } from '../helpers.js';
import { prepareGenerationAsync, processReplyAny, runExtraction } from '../../src/v4/runtime.js';
import { rec, foldChat } from '../../src/host.js';
import { turnChanges } from '../../src/ui/model/turn_changes.js';
import { turnCardHtml, turnPairs } from '../../src/ui/view/turncard.js';
const content = await loadProductContent();
const FX = JSON.parse(gunzipSync(fs.readFileSync(new URL('../v4/fixtures/user20_270.json.gz', import.meta.url))));
function scripted(queue) { return async ({ purpose }) => { const next = queue.shift(); assert.equal(next?.purpose, purpose, `unexpected ${purpose} call`); return next.content; }; }
const card = (chat, u, r) => { const before = foldChat(chat.slice(0, u)).state, after = foldChat(chat.slice(0, r + 1)).state; const m = turnChanges(before, after, rec(chat[u]), rec(chat[r]) || null, content); return { items: m.items.map((i) => i.text), html: !!turnCardHtml(m), world: m.world }; };
test('lead: turn card of a journey while the world reading of its reply is still pending (User20 M49/M50)', async () => {
    const chat = structuredClone(FX.chat.slice(0, 51));
    delete chat[49].extra.avereth;
    await prepareGenerationAsync(chat, content, { type: 'normal', llm: scripted(structuredClone(FX.answers['49'])) });
    // (a) the reply row exists, no record yet (streaming)
    const stored = chat[50].extra.avereth; delete chat[50].extra.avereth;
    console.log('pairs', JSON.stringify(turnPairs(chat)));
    console.log('(a) reply without a record      :', JSON.stringify(card(chat, 49, 50)));
    // (b) the host's stream placeholder record
    chat[50].extra.avereth = { events: [], extraction: { status: 'incomplete' } };
    console.log('(b) stream placeholder record   :', JSON.stringify(card(chat, 49, 50)));
    // (c) reply processed, world reading pending
    delete chat[50].extra.avereth;
    assert.ok(processReplyAny(chat, 50, content, {}).extract);
    console.log('(c) reading pending (' + rec(chat[50]).extraction?.status + ')        :', JSON.stringify(card(chat, 49, 50)));
    // (d) reading applied
    await runExtraction(chat, 50, content, scripted(structuredClone(FX.answers['50'])));
    console.log('(d) reading applied             :', JSON.stringify(card(chat, 49, 50)));
});
