// U19 continuation probe on the original save (no provider): (1) edit M20 prose to drop the Mossback claim and re-apply
// the archived M20 X answer; (2) drop M22 and re-run the archived M21 plan; (3) apply a synthetic M22 X answer that
// arrives at a new interior below the den (the canonical reading) and, as control, the archived M22 answer.
import fs from 'node:fs'; import path from 'node:path'; import {pathToFileURL} from 'node:url';
const [root, chatPath, answersPath] = process.argv.slice(2);
const {engineAt} = await import(pathToFileURL(path.join(root, 'tools/replay/replay.mjs')).href);
const {actionPrefix} = await import(pathToFileURL(path.join(root, 'src/action_input.js')).href);
const {host, runtime, content} = await engineAt(root);
const A = JSON.parse(fs.readFileSync(answersPath, 'utf8')).answers;
const base = fs.readFileSync(chatPath, 'utf8').trim().split('\n').slice(1).map(JSON.parse);
const den = 'loc.the_fork_on_the_old_quarry_track.the_flooded_den_under_the_brambles';
const synth = {expected: {'1': {arrived: true}}, deltas: [
  {seq: 1, type: 'time', during: 'travel', evidence: 'they took him down in a slow spiral', minutes: 10},
  {seq: 2, type: 'arrive', at: {new: {name: 'the stair below the stone door', kind: 'interior', parent: den}}, evidence: 'The spiral ended at a landing and a short passage', with: null}]};
for (const variant of ['synthetic', 'archived']) {
  const chat = structuredClone(base).slice(0, 23);
  chat[20].mes = chat[20].mes.replace("Mossback Warrens' true entrance, or a way into it, though the pool", 'A way on, though the pool');
  delete chat[20].extra.avereth;
  runtime.processReplyAny(chat.slice(0, 21), 20, content, {});
  await runtime.runExtraction(chat.slice(0, 21), 20, content, async () => A[20][0].content);
  const r20 = host.rec(chat[20]).events.filter(e => e.t === 'delta.rejected').map(e => e.d.item.type + ':' + e.d.rule);
  delete chat[21].extra.avereth;
  const q = structuredClone(A[21]);
  await runtime.prepareGenerationAsync(chat.slice(0, 22), content, {type: 'normal', llm: async () => q.shift().content});
  delete chat[22].extra.avereth;
  runtime.processReplyAny(chat, 22, content, {});
  await runtime.runExtraction(chat, 22, content, async () => variant === 'synthetic' ? JSON.stringify(synth) : A[22][0].content);
  const ev = host.rec(chat[22]).events, s = host.foldChat(chat).state;
  console.log(JSON.stringify({variant, m20_rejected: r20, at: s.scene.at, parent: s.places[s.scene.at]?.parent, minute: s.clock.minute,
    approaching: s.scene.approaching || null, m22_rejected: ev.filter(e => e.t === 'delta.rejected').map(e => e.d.item.type + ':' + e.d.rule)}));
}
