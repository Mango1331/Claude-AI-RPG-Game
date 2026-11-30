// User22 Gegenreview · Gegenproben zu R7 (M54: Doles Abschiedsthread nach seinem leave) und zur M36-Erinnerung
// (falsche Todesablehnung). Echte Extractor-Antworten aus daten/extractor_antworten.json, Originalstand gefaltet.
// Aufruf: node probe_kleinbefunde.mjs <engine-root> <originals/chat.jsonl> <daten/extractor_antworten.json>
import fs from 'node:fs';
const [E, CHAT, ANS] = process.argv.slice(2);
const { loadProductContent } = await import(E + '/tests/helpers.js');
const { foldChat } = await import(E + '/src/host.js');
const { replyTurnV4 } = await import(E + '/src/v4/turn.js');
const { assertOwnership } = await import(E + '/src/v4/world.js');
assertOwnership(false);
const content = await loadProductContent();
const chat = fs.readFileSync(CHAT, 'utf8').split('\n').filter(Boolean).slice(1).map((l) => JSON.parse(l));
const A = Object.fromEntries(JSON.parse(fs.readFileSync(ANS, 'utf8')).map((x) => [x.M, x.answer]));
const run = (M, answer) => { const r = replyTurnV4(foldChat(chat, M).state, content, answer, { msg: M, prose: chat[M].mes });
    return { rejected: r.rejected.map((x) => `${x.rule}#${x.seq}: ${x.why}`), threads: r.events.filter((e) => e.t === 'thread.set').map((e) => e.d.thread.text.slice(0, 70)), memories: r.events.filter((e) => e.t === 'memory.recorded' && e.d.memory.kind === 'narrated').map((e) => e.d.memory.text.slice(0, 90)) }; };
const swap = structuredClone(A[54]); const lv = swap.deltas.find((d) => d.type === 'leave'), th = swap.deltas.find((d) => d.reporter === 'npc.dole');
[lv.seq, th.seq] = [th.seq, lv.seq]; swap.deltas.sort((a, b) => a.seq - b.seq);
const mem = (text) => { const a = structuredClone(A[36]); a.deltas.find((d) => d.type === 'memory').text = text; return a; };
const out = [
    { case: 'M54_original', why: 'Original: leave (seq 2) vor Doles Thread (seq 3)', ...run(54, A[54]) },
    { case: 'M54_reihenfolge_wie_prosa', why: 'gleiche Deltas, Thread vor leave (wie in der Prosa: erst Satz an der Tür, dann geht er)', ...run(54, swap) },
    { case: 'M36_original', why: 'Original-Erinnerung mit "Alaric\'s" und "cut down the staggered survivor himself"', ...run(36, A[36]) },
    { case: 'M36_ohne_alaric', why: 'gleiche Erinnerung ohne den Namen Alaric', ...run(36, mem('Dole saw the widening ring of arcane force fell two goblins at once from the tunnel mouth, and cut down the staggered survivor himself')) },
    { case: 'M36_goblin_genannt', why: 'gleiche Erinnerung, Überlebender als goblin benannt', ...run(36, mem("Dole saw Alaric's widening ring of arcane force fell two goblins at once from the tunnel mouth, and cut down the staggered goblin himself")) },
];
console.log(JSON.stringify(out, null, 1));
