// A report that proved false (place.known === 'false'): never offered, not by #go, not as goal, contract site or
// journey goal; the rest of the choices stays as it was. On real states with reported places.
import { foldChat, fixtures, T, P, H, content } from './lib_ui.mjs';
const FX = fixtures();
let checked = 0, bad = 0;
for (const [name, chat, n] of [['U20@11', FX.U20.chat, 12], ['s01@110', FX.SC.s01_stadt.chat, 111], ['s01@90', FX.SC.s01_stadt.chat, 91], ['s05@24', FX.SC.s05_pulse_halt.chat, 25], ['s09', FX.SC.s09_party.chat, 41], ['U20@48 inside', FX.U20.chat, 49]]) {
    const s = foldChat(chat, n).state;
    const before = T.travelOptions(s, content).options;
    for (const p of Object.values(s.places).filter((x) => x.known === 'reported')) {
        const t = structuredClone(s);
        t.places[p.id].known = 'false';
        // and the worst cases: it is also his goal, the journey's goal and an active contract's site
        t.intents = { ...(t.intents || {}), 'intent.x': { id: 'intent.x', goal: 'reach it', place: p.id, status: 'active' } };
        t.scene.approaching = p.id; t.scene.approaching_at = t.scene.at;
        const q = Object.values(t.quests).find((x) => x.hunt?.at === p.id); if (q) q.status = 'active';
        const after = T.travelOptions(t, content);
        checked++;
        const offered = after.options.filter((o) => o.to === p.id).length, byGo = T.travelById(t, content, p.id);
        const quests = H.questsHtml(P.questsModel(t, content), { travelTo: (id) => T.travelById(t, content, id) });
        const button = quests.includes(`data-av-travel-to="${p.id}"`);
        const others = before.filter((o) => o.to !== p.id).map((o) => o.key).join('|') === after.options.map((o) => o.key).join('|');
        if (offered || byGo || button || !others) { bad++; console.log('NOT CLEAN', name, p.id, { offered, byGo: !!byGo, button, others }); }
    }
}
console.log(`disproved places checked: ${checked}; offered, reachable by #go, or with a "Zum Ziel" button: ${bad}`);
