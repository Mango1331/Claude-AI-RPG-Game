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
const evs = (chat, i, t) => (rec(chat[i])?.events || []).filter((e) => e.t === t);
const variants = {
  hall: (x) => x,
  town: (x) => { x.deltas.find((d) => d.type === 'arrive' && d.at === 'loc.alderwatch.guild_hall').at = 'loc.alderwatch'; x.expected['2'] = { arrived: false }; delete x.expected['3']; return x; },
  town_only: (x) => { x.deltas = x.deltas.filter((d) => !(d.type === 'arrive' && d.at === 'loc.old_crown_catacombs.l1_s3') && d.type !== 'feature'); x.deltas.find((d) => d.type === 'arrive').at = 'loc.alderwatch'; x.expected = { '1': { arrived: true }, '2': { arrived: false } }; return x; },
  gate: (x) => { x.deltas.find((d) => d.type === 'arrive' && d.at === 'loc.alderwatch.guild_hall').at = 'loc.old_crown_catacombs'; x.expected['2'] = { arrived: false }; delete x.expected['3']; return x; },
  s1: (x) => { x.deltas.find((d) => d.type === 'arrive' && d.at === 'loc.alderwatch.guild_hall').at = 'loc.old_crown_catacombs.l1_s1'; x.expected['2'] = { arrived: false }; delete x.expected['3']; return x; },
  s3only: (x) => { x.deltas = x.deltas.filter((d) => !(d.type === 'arrive' && d.at === 'loc.alderwatch.guild_hall') && d.type !== 'feature'); x.expected['2'] = { arrived: false }; delete x.expected['3']; return x; },
};
for (const [name, edit] of Object.entries(variants)) test('lead C1 variant ' + name, async () => {
    const chat = upTo(50);
    await playerAgain(chat, 49, FX.answers['49']);
    const ans = structuredClone(FX.answers['50']);
    ans[0].content = JSON.stringify(edit(JSON.parse(ans[0].content)));
    await replyAgain(chat, 50, ans);
    const f = foldChat(chat), s = f.state;
    console.log(name, '=> at', s.scene.at, '| feat.1', JSON.stringify({ status: s.features['feat.1']?.status, hidden: s.features['feat.1']?.hidden }), '| rejected', JSON.stringify(evs(chat, 50, 'delta.rejected').map((e) => [e.d.item?.type, e.d.item?.at, e.d.rule])), '| checks', evs(chat, 50, 'check.recorded').length, '| errors', f.errors?.length, f.failures?.length);
});
