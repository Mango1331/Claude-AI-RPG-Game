// Q5: what the projection keeps after several hundred turns. The 843-message chat is grown message by message; at every
// step the head is read, the revision stamp asked for and the turn cards built (as the host does after every message).
// Heap (after a forced GC) is compared with a control run that grows the same chat WITHOUT a projection, so the
// difference is what the projection retains. Then a long session on a chat that stays the same length is simulated
// (500 swipes of the last answer): the retained heap must not grow.
// usage: node --expose-gc p61_memory.mjs
import { foldChat, createProjection, rec, LONG843, content, mod } from './lib.mjs';
const { turnChanges } = await mod('src/ui/model/turn_changes.js');
const { turnPairs } = await mod('src/ui/view/turncard.js');
const heap = () => { globalThis.gc(); globalThis.gc(); return process.memoryUsage().heapUsed / 1048576; };
const src = LONG843();
const build = (c) => (b, a, u, r) => turnChanges(b, a, c[u].extra?.avereth || null, c[r].extra?.avereth || null, content);
const marks = [100, 200, 400, 600, 843];
function grow(withProjection) {
    const chat = [], p = withProjection ? createProjection() : null, out = {};
    const base = heap();
    for (const m of src) {
        chat.push(structuredClone(m));
        if (p) { p.current(chat); p.revision(chat); p.turns(chat, turnPairs(chat), build(chat)); }
        if (marks.includes(chat.length)) out[chat.length] = heap() - base;
    }
    return { chat, p, out };
}
const control = grow(false);
const run = grow(true);
console.log('retained heap (MB) while growing the chat: with the projection / control without / difference; state size (KB JSON)');
for (const n of marks) console.log(`  ${String(n).padStart(4)} messages: ${run.out[n].toFixed(1)} / ${control.out[n].toFixed(1)} / ${(run.out[n] - control.out[n]).toFixed(1)}   state ${Math.round(JSON.stringify(foldChat(src, n).state).length / 1024)} KB`);
const st = run.p.stats();
console.log(`after ${src.length} messages: checkpoints ${JSON.stringify(st.checkpoints)} (states kept: head + ${st.checkpoints.length}), turn models kept ${st.memo}, folds ${st.folds} (from message 0: ${st.full}, continued: ${st.resumed}), reads ${st.reads}`);
// a long session at constant length: 500 swipes of the last answer, each read with revision and cards
const { chat, p } = run;
const before = heap();
const last = chat.length - 1;
for (let k = 0; k < 500; k++) {
    chat[last].swipe_id = k + 1; chat[last].mes = `Swipe ${k}. ` + src[last].mes.slice(0, 200); chat[last].extra = structuredClone(chat[last].extra);
    p.current(chat); p.revision(chat); p.turns(chat, turnPairs(chat), build(chat));
}
const after = heap();
console.log(`500 swipes of the last answer at constant length: retained heap ${before.toFixed(1)} -> ${after.toFixed(1)} MB (difference ${(after - before).toFixed(2)} MB); checkpoints ${JSON.stringify(p.stats().checkpoints)}, turn models ${p.stats().memo}`);
// 300 edits in the middle (each a full fold)
const mid = chat.findIndex((m, i) => i > 400 && !m.is_user && rec(m)?.events?.length);
const b2 = heap();
for (let k = 0; k < 300; k++) { chat[mid].extra = structuredClone(chat[mid].extra); p.current(chat); if (k % 10 === 0) p.turns(chat, turnPairs(chat), build(chat)); }
console.log(`300 record changes in the middle: retained heap ${b2.toFixed(1)} -> ${heap().toFixed(1)} MB; checkpoints ${JSON.stringify(p.stats().checkpoints)}, turn models ${p.stats().memo}`);
// another chat array (a chat change without invalidate): everything of the old chat is dropped
const other = structuredClone(src.slice(0, 50));
p.current(other); run.chat.length = 0; control.chat.length = 0;
console.log(`after a switch to a 50-message chat (old arrays emptied): retained heap ${heap().toFixed(1)} MB; checkpoints ${JSON.stringify(p.stats().checkpoints)}, turn models ${p.stats().memo}`);
