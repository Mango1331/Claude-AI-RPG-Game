// Fachplan §4.2 (R3a) / case 43: once a stop of a GO step is fixed, no line of this turn names the arrival at the
// destination as a task. Situations the suite does not play: the stealth switch on the combined way out
// ("Leise ankommen", scope destination), the mixed mode with a turn-in, a turn-in sequenced BEFORE the GO.
import { foldChat, upTo, content, typed, planned, outcomeOf, text, scores, NEVER, FX, S2, HALL, QUEST, rec, ENGINE } from './lib.mjs';
const DRIVE = /until he arrives|until they reach|until the actual established destination is reached|carry (?:the|routine) (?:way|travel)[^.]*forward|when he reaches|THE ROAD/i;
const show = (name, o) => {
    const all = text(o);
    const lines = all.split('\n');
    const stop = /walk stops in|the walk ends in/.test(all);
    const hits = lines.filter((l) => DRIVE.test(l));
    console.log(`\n[${name}] stop fixed: ${stop} (go.stop=${o.auth.gos.map((g) => g.stop || '-').join(',')}) | resolutions: ${o.resolutions.map((r) => `${r.type}:${r.status}${r.reason ? '(' + r.reason + ')' : ''}`).join(', ')}`);
    console.log(`   lines that drive on to the destination beside the stop: ${hits.length}`);
    for (const h of hits) console.log('     > ' + h.slice(0, 330));
};
console.log('engine:', ENGINE);
await scores({ moderate: NEVER }, async () => {
    // 1 typed, hud_roleplay, stealth on (the one switch: "Leise ankommen")
    let chat = upTo(48);
    await typed(chat, { id: 'sel-1', kind: 'go', move: 'go', to: HALL, label: "Hinaus und weiter: Adventurers' Guild hall, Alderwatch", stealth: true });
    show('typed combined way out + "Leise ankommen", trap catches him', outcomeOf(chat, 49));
    // 2 typed, no stealth (control)
    chat = upTo(48);
    await typed(chat, { id: 'sel-1', kind: 'go', move: 'go', to: HALL, label: "Hinaus und weiter: Adventurers' Guild hall, Alderwatch" });
    show('typed combined way out, no stealth, trap catches him', outcomeOf(chat, 49));
    // 3 planned free text, the turn-in sequenced before the GO
    chat = upTo(48);
    await planned(chat, 'I will turn the quest in, so I head back to the guild hall.', { commands: [{ seq: 1, type: 'quest.turn_in', quest: QUEST, quote: 'I will turn the quest in' }, { seq: 2, type: 'go', to: HALL, quote: 'I head back to the guild hall' }] });
    const o3 = outcomeOf(chat, 49);
    if (o3) show('planned: turn-in (seq 1) before the GO (seq 2), trap catches him', o3); else console.log('\n[planned turn-in first] no outcome:', rec(chat[49])?.action_error);
    // 4 planned stealth GO by free text (planner sets manner scope destination)
    chat = upTo(48);
    await planned(chat, 'I sneak out and back to the guild hall.', { commands: [{ seq: 1, type: 'go', to: HALL, quote: 'I sneak out and back to the guild hall', manner: { kind: 'stealth', scope: 'destination' } }] });
    const o4 = outcomeOf(chat, 49);
    if (o4) show('planned free text with manner stealth/destination, trap catches him', o4); else console.log('\n[planned stealth] no outcome:', rec(chat[49])?.action_error);
});
