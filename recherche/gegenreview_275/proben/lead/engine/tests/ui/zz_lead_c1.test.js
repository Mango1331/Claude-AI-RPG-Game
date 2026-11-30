import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { gunzipSync } from 'node:zlib';
import { loadProductContent } from '../helpers.js';
import { prepareGenerationAsync, processReplyAny, runExtraction } from '../../src/v4/runtime.js';
import { rec, foldChat } from '../../src/host.js';
const content = await loadProductContent();
const FX = JSON.parse(gunzipSync(fs.readFileSync(new URL('../v4/fixtures/user20_270.json.gz', import.meta.url))));
const upTo = (n) => structuredClone(FX.chat.slice(0, n + 1));
function scripted(queue, calls = []) { return async ({ purpose }) => { calls.push(purpose); const next = queue.shift(); assert.equal(next?.purpose, purpose, `unexpected ${purpose} call`); return next.content; }; }
async function playerAgain(chat, i, answers) { delete chat[i].extra.avereth; return prepareGenerationAsync(chat, content, { type: 'normal', llm: scripted(structuredClone(answers)) }); }
async function replyAgain(chat, i, answers) { delete chat[i].extra.avereth; assert.ok(processReplyAny(chat, i, content, {}).extract); await runExtraction(chat, i, content, scripted(structuredClone(answers))); }
const outcomeOf = (chat, i) => rec(chat[i]).events.findLast((e) => e.t === 'outcome.recorded')?.d.outcome;
test('lead C1: inspect M49/M50', async () => {
    const chat = upTo(50);
    console.log('M49 text:', JSON.stringify(chat[49].mes).slice(0, 300));
    console.log('answers49:', JSON.stringify(FX.answers['49']).slice(0, 1500));
    console.log('answers50:', JSON.stringify(FX.answers['50']).slice(0, 3000));
    await playerAgain(chat, 49, FX.answers['49']);
    const o = outcomeOf(chat, 49);
    console.log('gos:', JSON.stringify(o.auth.gos));
    console.log('conditionals:', JSON.stringify(o.conditionals));
});
