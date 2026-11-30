// Cases 27, 45 (H in the plan; here the host functions in Node): a typed travel turn with a passed trap under
// regenerate, swipe and an edit of the player message: the choice follows the revision, the roll stays the player
// turn's, nothing is booked twice.
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { foldChat, upTo, content, typed, outcomeOf, evs, rec, scripted, prepareGenerationAsync, processReplyAny, runExtraction, HALL, S2, QUEST, FX, ENGINE } from './lib.mjs';
const RT = await import(pathToFileURL(path.join(ENGINE, 'src/v4/runtime.js')).href);
const X = { scene: 'here', expected: { 1: { arrived: true, at: HALL, with: null } }, deltas: [{ seq: 1, type: 'arrive', at: HALL, with: null, forced_by: null }], memory: null };
const readReply = async (chat, i) => { assert(processReplyAny(chat, i, content, {}).extract, 'extract wanted'); await runExtraction(chat, i, content, scripted([{ purpose: 'extract', content: JSON.stringify(X) }])); };
function assert(c, m) { if (!c) throw new Error(m); }
const snap = (chat) => { const s = foldChat(chat).state; return `at=${s.scene.at.split('.').slice(-1)} minute=${s.clock.minute} trap=${s.features['feat.1'].status} hp=${s.entities.pc.sheet.hp} checks=${chat.reduce((n, m) => n + (rec(m)?.events || []).filter((e) => e.t === 'check.recorded' && e.d.feature === 'feat.1').length, 0)}`; };
const chat = upTo(48);
await typed(chat, { id: 'sel-1', kind: 'go', move: 'go', to: HALL, label: "Hinaus und weiter: Adventurers' Guild hall, Alderwatch" });
const roll0 = JSON.stringify(outcomeOf(chat, 49).conditionals);
const ev0 = JSON.stringify(rec(chat[49]).events);
chat.push({ mes: 'He walks out and back to the hall.', is_user: false, is_system: false, extra: {}, swipe_id: 0, swipes: ['He walks out and back to the hall.'] });
await readReply(chat, 50);
console.log('first reply     :', snap(chat));
// regenerate: ST drops the reply and generates again for the same player message
{
    const c = structuredClone(chat); c.pop();
    const calls = [];
    const r = await prepareGenerationAsync(c, content, { type: 'regenerate', llm: scripted([], calls) });
    console.log(`regenerate      : action=${r?.action} calls=[${calls}] player record unchanged=${JSON.stringify(rec(c[49]).events) === ev0} same roll=${JSON.stringify(outcomeOf(c, 49).conditionals) === roll0}`);
    c.push({ mes: 'He climbs out and returns to the hall by the lower gate.', is_user: false, is_system: false, extra: {} });
    await readReply(c, 50);
    console.log('  after it      :', snap(c));
}
// swipe: a second reply text for the same message
{
    const c = structuredClone(chat);
    const calls = [];
    c[50].swipes.push('Another telling of the same walk to the hall.'); c[50].swipe_id = 1; c[50].mes = c[50].swipes[1]; delete c[50].extra.avereth;
    const r = await prepareGenerationAsync(c.slice(0, 50).concat([]), content, { type: 'swipe', llm: scripted([], calls) }).catch((e) => ({ action: 'threw ' + e.message }));
    await readReply(c, 50);
    console.log(`swipe           : prepare action=${r?.action} calls=[${calls}] same roll=${JSON.stringify(outcomeOf(c, 49).conditionals) === roll0}`);
    console.log('  after it      :', snap(c));
}
// edit of the typed player message (its text no longer the stored input's)
{
    const c = structuredClone(chat); c.pop();
    c[49].mes = 'Reise: somewhere else entirely';
    let edited; try { edited = RT.onEditedV4(c, 49, content); } catch (e) { edited = { threw: e.message }; }
    const calls = [];
    const r = await prepareGenerationAsync(c, content, { type: 'normal', llm: scripted([], calls) }).catch((e) => ({ action: 'threw ' + e.message }));
    const s = foldChat(c).state;
    console.log(`edit            : onEditedV4=${JSON.stringify(edited).slice(0, 160)} prepare action=${r?.action} notice=${JSON.stringify(String(r?.notice || rec(c[49])?.action_error || '').slice(0, 120))} calls=[${calls}]`);
    console.log(`  after it      : at=${s.scene.at.split('.').slice(-1)} trap=${s.features['feat.1'].status} unplayed=${!!c[49].avereth_unplayed} active events of the edited message=${(rec(c[49])?.events || []).length}`);
}
