import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { gunzipSync } from 'node:zlib';
import { loadProductContent } from '../helpers.js';
import { prepareGenerationAsync, processReplyAny, runExtraction } from '../../src/v4/runtime.js';
import { rec, foldChat } from '../../src/host.js';
import { lineage } from '../../src/v4/domain.js';
import { turnChanges } from '../../src/ui/model/turn_changes.js';
import { dungeonMapModel } from '../../src/ui/model/dungeon_map.js';
const content = await loadProductContent();
const FX = JSON.parse(gunzipSync(fs.readFileSync(new URL('../v4/fixtures/user20_270.json.gz', import.meta.url))));
const upTo = (n) => structuredClone(FX.chat.slice(0, n + 1));
function scripted(queue, calls = []) { return async ({ purpose }) => { calls.push(purpose); const next = queue.shift(); assert.equal(next?.purpose, purpose, `unexpected ${purpose} call`); return next.content; }; }
async function playerAgain(chat, i, answers) { delete chat[i].extra.avereth; return prepareGenerationAsync(chat, content, { type: 'normal', llm: scripted(structuredClone(answers)) }); }
async function replyAgain(chat, i, answers) { delete chat[i].extra.avereth; assert.ok(processReplyAny(chat, i, content, {}).extract); await runExtraction(chat, i, content, scripted(structuredClone(answers))); }
const evs = (chat, i, t) => (rec(chat[i])?.events || []).filter((e) => e.t === t);
const outcomeOf = (chat, i) => rec(chat[i]).events.findLast((e) => e.t === 'outcome.recorded')?.d.outcome;
test('lead C1c: places and realm', async () => {
    const s = foldChat(upTo(48)).state;
    console.log('lineage hall', JSON.stringify(lineage(s, 'loc.alderwatch.guild_hall')), 'lineage cata', JSON.stringify(lineage(s, 'loc.old_crown_catacombs')));
    console.log('places', JSON.stringify(Object.values(s.places).filter((p) => !/l\d_s\d/.test(p.id)).map((p) => [p.id, p.kind, p.parent || p.in || null])).slice(0, 1500));
});
const variants = {
  market: (x, s) => { const m = Object.values(s.places).find((p) => p.id !== 'loc.alderwatch.guild_hall' && lineage(s, p.id).includes('loc.alderwatch') && p.id !== 'loc.alderwatch'); x.deltas.find((d) => d.type === 'arrive' && d.at === 'loc.alderwatch.guild_hall').at = m.id; x.expected['2'] = { arrived: false }; delete x.expected['3']; return x; },
  realm: (x, s) => { const r = lineage(s, 'loc.alderwatch').find((id) => s.places[id]?.kind === 'realm'); x.deltas.find((d) => d.type === 'arrive' && d.at === 'loc.alderwatch.guild_hall').at = r; x.expected['2'] = { arrived: false }; delete x.expected['3']; return x; },
};
for (const [name, edit] of Object.entries(variants)) test('lead C1c variant ' + name, async () => {
    const chat = upTo(50);
    const before = foldChat(chat.slice(0, 49)).state;
    await playerAgain(chat, 49, FX.answers['49']);
    const ans = structuredClone(FX.answers['50']);
    ans[0].content = JSON.stringify(edit(JSON.parse(ans[0].content), before));
    await replyAgain(chat, 50, ans);
    const f = foldChat(chat), s = f.state;
    console.log(name, '=> at', s.scene.at, '| feat.1', JSON.stringify({ status: s.features['feat.1']?.status, hidden: s.features['feat.1']?.hidden }), '| rejected', JSON.stringify(evs(chat, 50, 'delta.rejected').map((e) => [e.d.item?.type, e.d.item?.at, e.d.rule])), '| checks', evs(chat, 50, 'check.recorded').length, '| expired', JSON.stringify(evs(chat, 50, 'cmd.expired').map((e) => e.d)));
    const tc = turnChanges(before, s, rec(chat[49]), rec(chat[50]), content);
    console.log('  card', JSON.stringify(tc.items.map((i) => i.text)), JSON.stringify(tc.details));
});
