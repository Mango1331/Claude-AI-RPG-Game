// F2 repro: in archived fight states, the distance on each foe's card (Anwesende pane, readable in a fight) against the
// distance the combat HUD of the same state shows (encounter.combatants[id].current.band; hud.js combatHud).
import { mod, content as loadContent } from './lib.mjs';
import { chatSet } from './chats.mjs';
const { foldChat } = await mod('src/host.js');
const { peopleModel } = await mod('src/ui/model/people.js');
const { presentModel } = await mod('src/ui/model/panes.js');
const content = await loadContent();
let fightStates = 0, statesWrong = 0, cards = 0, wrong = 0, wrongPane = 0, chats = new Set(), nearer = 0, farther = 0;
const B = ['ENGAGED', 'SHORT', 'MEDIUM', 'LONG'];
for (const [name, chat] of chatSet()) {
    if (!chat) continue;
    let prev = null;
    for (let i = 0; i < chat.length; i++) {
        const f = prev ? foldChat(chat, i + 1, { state: prev, index: i }) : foldChat(chat, i + 1); prev = f.state; const s = f.state;
        if (!s?.encounter || chat[i].is_user) continue;
        fightStates++; let any = false;
        const pm = new Map(presentModel(s, content).people.map((p) => [p.id, p]));
        for (const p of peopleModel(s, content)) {
            const c = s.encounter.combatants?.[p.id];
            if (!c || p.dead || c.current.defeated || c.current.escaped) continue;
            cards++;
            if (p.band !== c.current.band) { wrong++; any = true; chats.add(name); if (B.indexOf(p.band) > B.indexOf(c.current.band)) nearer++; else farther++; }
            if (pm.get(p.id)?.band !== c.current.band) wrongPane++;
        }
        if (any) statesWrong++;
    }
}
console.log({ fightStates, fightStatesWithAWrongCard: statesWrong, foeCards: cards, cardDistanceDiffersFromCombatHud: wrong, foeActuallyNearerThanCardSays: nearer, foeActuallyFartherThanCardSays: farther, chatsAffected: chats.size });
