// User22 Gegenreview: die 24 echten Extractor-Antworten (daten/extractor_antworten.json, aus dem ST-Log) auf den vor der
// jeweiligen Antwort gefalteten Originalstand anwenden (replyTurnV4 → applyWorld). Validiert den Replay gegen die
// Original-Ablehnungen (.277) und zeigt, welche Ablehnungen ein anderer Build (.278-Lesestand) anders entscheidet.
// Ohne Kampfchronik (chronicle = null) und ohne Liste ungültiger Orte; Abweichungen dadurch werden ausgewiesen.
// Aufruf: node replay_extractor.mjs <engine-root> <originals/chat.jsonl> <daten/extractor_antworten.json>
import fs from 'node:fs';
const [E, CHAT, ANS] = process.argv.slice(2);
const { loadProductContent } = await import(E + '/tests/helpers.js');
const { foldChat } = await import(E + '/src/host.js');
const { replyTurnV4 } = await import(E + '/src/v4/turn.js');
const { assertOwnership } = await import(E + '/src/v4/world.js');
assertOwnership(false); // wie im Produkt
const content = await loadProductContent();
const chat = fs.readFileSync(CHAT, 'utf8').split('\n').filter(Boolean).slice(1).map((l) => JSON.parse(l));
const answers = JSON.parse(fs.readFileSync(ANS, 'utf8'));
const key = (rule, item) => `${rule}:${item?.type ?? 'expected'}#${item?.seq ?? 0}`;
const out = [];
for (const { M, answer } of answers) {
    const orig = (chat[M].extra.avereth.events || []).filter((e) => e.t === 'delta.rejected').map((e) => key(e.d.rule, e.d.item)).sort();
    let replay, error = null;
    try {
        const s = foldChat(chat, M).state;
        const r = replyTurnV4(s, content, answer, { msg: M, prose: chat[M].mes });
        replay = r.rejected.map((x) => ({ k: key(x.rule, { type: x.type, seq: x.seq }), why: x.why }));
    } catch (e) { error = String(e.message || e).slice(0, 200); replay = []; }
    const rk = replay.map((x) => x.k).sort();
    out.push({ M, original: orig, replay: rk, same: JSON.stringify(orig) === JSON.stringify(rk), error, reasons: replay });
}
console.log(JSON.stringify(out, null, 1));
