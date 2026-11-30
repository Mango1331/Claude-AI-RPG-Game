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
function scripted(queue) { return async ({ purpose }) => { const next = queue.shift(); assert.equal(next?.purpose, purpose, `unexpected ${purpose} call`); return next.content; }; }
const evs = (chat, i, t) => (rec(chat[i])?.events || []).filter((e) => e.t === t);
const outcomeOf = (chat, i) => rec(chat[i]).events.findLast((e) => e.t === 'outcome.recorded')?.d.outcome;
const HALL = 'loc.alderwatch.guild_hall', GATE = 'loc.old_crown_catacombs', Q = 'quest.clear_old_crown_catacombs_level_1';
const plans = {
  'GO gate + GO hall + turn-in': [{ seq: 1, type: 'go', to: GATE, quote: 'i turn back and exit the dungeon' }, { seq: 2, type: 'go', to: HALL, quote: 'I then make my way back to the guild hall' }, { seq: 3, type: 'quest.turn_in', quest: Q, quote: 'turn the quest in' }],
  'one GO hall + turn-in': [{ seq: 1, type: 'go', to: HALL, quote: 'I make my way back to the guild hall' }, { seq: 2, type: 'quest.turn_in', quest: Q, quote: 'turn the quest in' }],
};
for (const [name, commands] of Object.entries(plans)) test('lead C1d ' + name, async () => {
    const chat = upTo(50);
    delete chat[49].extra.avereth;
    await prepareGenerationAsync(chat, content, { type: 'normal', llm: scripted([{ purpose: 'plan', content: JSON.stringify({ commands }) }]) });
    const o = outcomeOf(chat, 49);
    const springs = o.conditionals.filter((k) => k.kind === 'spring');
    console.log(name, '| springs', JSON.stringify(springs.map((k) => ({ seq: k.seq, at: k.at.split('.').pop(), success: k.success, passed: k.passed, path: k.path.map((p) => p.split('.').pop()), index: k.index }))));
    const n = commands.length;
    const expected = Object.fromEntries(commands.map((c) => [String(c.seq), c.type === 'go' ? { arrived: true } : { handled_by: 'npc.counter_woman' }]));
    const report = { expected, deltas: [{ seq: 1, type: 'time', during: 'travel', evidence: 'the road back to Alderwatch', minutes: 95 }, { seq: 2, type: 'arrive', at: HALL, evidence: 'pushed open the Guild hall door' }] };
    delete chat[50].extra.avereth;
    assert.ok(processReplyAny(chat, 50, content, {}).extract);
    await runExtraction(chat, 50, content, scripted([{ purpose: 'extract', content: JSON.stringify(report) }]));
    const s = foldChat(chat).state;
    console.log('   => at', s.scene.at, '| feat.1', JSON.stringify({ status: s.features['feat.1']?.status, hidden: s.features['feat.1']?.hidden }), '| checks', evs(chat, 50, 'check.recorded').length, '| quest', s.quests[Q].status, '| coin', evs(chat, 50, 'coin.changed').reduce((a, e) => a + e.d.delta, 0), '| rejected', JSON.stringify(evs(chat, 50, 'delta.rejected').map((e) => [e.d.item?.type, e.d.rule])));
});
