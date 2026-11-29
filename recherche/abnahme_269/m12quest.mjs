// .269 check (AP6): re-apply the archived M12 X answer; the margin-note fact on the listed Millpond contract and the
// legitimate serpent note; then the narrator facts of M18 on the original save (old stored fact rendered as a note).
import fs from 'node:fs'; import path from 'node:path'; import {pathToFileURL} from 'node:url';
const [root, chatPath, answersPath] = process.argv.slice(2);
const {engineAt} = await import(pathToFileURL(path.join(root, 'tools/replay/replay.mjs')).href);
const {host, runtime, content} = await engineAt(root);
const A = JSON.parse(fs.readFileSync(answersPath, 'utf8')).answers;
const all = fs.readFileSync(chatPath, 'utf8').trim().split('\n').slice(1).map(JSON.parse);
const chat = structuredClone(all).slice(0, 13);
delete chat[12].extra.avereth;
runtime.processReplyAny(chat, 12, content, {});
await runtime.runExtraction(chat, 12, content, async () => A[12][0].content);
const r = host.rec(chat[12]); const s = host.foldChat(chat).state;
const q = s.quests['quest.thin_the_millpond_snappers'];
console.log(JSON.stringify({rejected: r.events.filter(e => e.t === 'delta.rejected').map(e => e.d.item.type + ':' + e.d.rule), corrections: r.corrections,
  millpond: q?.status, millpond_facts: Object.values(s.facts || {}).filter(f => f.s === q?.id).length,
  serpent_notes: s.quests['quest.kill_the_barrow_field_serpent']?.notes}, null, 1));
// original save (stored fact from .268): how the narrator context shows it at T11
const orig = structuredClone(all).slice(0, 22); delete orig[21].extra.avereth;
const qq = structuredClone(A[21]);
const step = await runtime.prepareGenerationAsync(orig, content, {type: 'normal', llm: async () => qq.shift().content, settings: {budget: 1400, rulesBudget: 800, recentTurns: 4}});
const t = JSON.stringify(step.context || step); const k = t.indexOf('millpond');
console.log('T11 narrator sees:', k >= 0 ? t.slice(Math.max(0, k - 120), k + 200) : '-');
