// Every visible difference of the "longer track / more encounters / deeper level" mutations (T1, T3, T6) must lie at a
// state where he stands at the END of his level's track (the stub of his own place, plan §6.8); never elsewhere.
import { foldChat, fixtures, uiSnapshot, ser, T, SEC, D, content } from './lib_ui.mjs';
import { MUTATIONS } from './mutations.mjs';
import { listChatFiles, loadChat } from './lib_chats.mjs';
const muts = Object.entries(MUTATIONS).filter(([k]) => /^T(1|3|6) /.test(k));
let inside = 0, atEnd = 0, diffAtEnd = 0, diffElsewhere = 0, frontier = 0, frontierSame = 0;
const where = [];
for (const file of listChatFiles()) {
    let chat; try { chat = loadChat(file); } catch { continue; }
    if (chat.length < 4) continue;
    for (const n of [...new Set([0.35, 0.6, 0.8, 1].map((f) => Math.max(2, Math.round(chat.length * f))))]) {
        const s = foldChat(chat, n).state;
        if (!s?.scene?.at || !s.places?.[s.scene.at] || !s.entities?.pc?.sheet || !s.meta?.started || T.travelBlocked(s)) continue;
        const pos = SEC.positionOf(s, s.scene.at);
        if (!pos || !pos.k) continue;
        inside++;
        const len = SEC.trackLength(s, pos.root, pos.level);
        // his own step count on the track (an older save's rooms count as the first parts)
        const own = SEC.sectionsOf(s, pos.root, pos.level);
        const k = Number.isInteger(s.places[s.scene.at].section) ? s.places[s.scene.at].section : own.filter((id) => !Number.isInteger(s.places[id].section)).length;
        const end = k >= len;
        const nextKnown = own.some((id) => s.places[id].section === k + 1);
        if (end) atEnd++; else if (!nextKnown) frontier++;
        const before = ser(uiSnapshot(s));
        let any = false;
        for (const [, fn] of muts) { const t = structuredClone(s); if (fn(t) === false) continue; if (ser(uiSnapshot(t)) !== before) any = true; }
        if (any && end) diffAtEnd++;
        else if (any) { diffElsewhere++; where.push(`${file.split('testrun_10b/')[1]}@${n} at ${s.scene.at} k=${k}/${len}`); }
        else if (!end && !nextKnown) frontierSame++;
    }
}
console.log(JSON.stringify({ statesInsideALivingDungeon: inside, atTheEndOfTheLevel: atEnd, withDifferenceAtTheEnd: diffAtEnd, atTheFrontierBeforeTheEnd: frontier, frontierIdentical: frontierSame, withDifferenceElsewhere: diffElsewhere }));
for (const w of where) console.log('  elsewhere:', w);
