// .266 residual probe: an outdoor creature.new WITH across at the journey stop before Old Crown (M48, scene.approaching set).
// Re-applies the archived M48 extraction with one added sentence and one added delta; variant ACROSS=null as control.
// node probe266_across.mjs <engineRoot> <chat.jsonl> <answers.json>
import fs from 'node:fs'; import path from 'node:path'; import {pathToFileURL} from 'node:url';
const [root, chatPath, answersPath] = process.argv.slice(2); const i = 48;
const {engineAt} = await import(pathToFileURL(path.join(root, 'tools/replay/replay.mjs')).href);
const {host, runtime, content} = await engineAt(root);
for (const across of ['the orchard', null]) {
    const chat = fs.readFileSync(chatPath, 'utf8').trim().split('\n').slice(1).map(JSON.parse).slice(0, i + 1);
    const before = host.foldChat(chat.slice(0, i)).state;
    const raw = JSON.parse(JSON.parse(fs.readFileSync(answersPath, 'utf8')).answers[i][0].content);
    const line = ' Across the orchard, a red deer watched him from the long grass, then went still.';
    chat[i].mes = chat[i].mes.replace('He was still a furlong', line.trim() + '\n\nHe was still a furlong');
    raw.deltas.push({seq: raw.deltas.length + 1, type: 'creature.new', ref: 'creature.orchard_deer', species: 'deer', anchor: 'deer',
        desc: ['a red deer in the long grass'], count: 1, present: true, band: 'MEDIUM', across, population: 'loc.orchard_track_below_the_ruined_chapel', life_stage: 'adult', threat: null, stronger: null});
    delete chat[i].extra.avereth;
    runtime.processReplyAny(chat, i, content, {});
    await runtime.runExtraction(chat, i, content, async () => JSON.stringify(raw));
    const ev = host.rec(chat[i]).events;
    console.log(JSON.stringify({across, approaching_before: before.scene.approaching || null, at_before: before.scene.at,
        approaching_after: host.foldChat(chat).state.scene.approaching || null, at_after: host.foldChat(chat).state.scene.at,
        deer: ev.filter(e => e.t === 'entity.created' && e.d.entity.kind === 'creature').map(e => e.d.entity.id),
        rejected: ev.filter(e => e.t === 'delta.rejected').map(e => `${e.d.item.type}:${e.d.rule}:${String(e.d.reason).slice(0, 90)}`)}));
}
