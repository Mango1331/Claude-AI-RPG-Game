// Q9: a typed selection is stamped with projection.revision when it is chosen (action_composer.js stampNow). What
// happens to it when the prefix changes before it is sent: a system action, an edit, a swipe, a hidden message. For each:
// the composer's own check at sending (refusal(): d.base_revision !== stampNow()), its binding check
// (bind(): actionPrefix(chat, index) !== base_revision) and the turn path (prepareGenerationAsync) if the message were
// bound all the same. Emulated with the product's functions (the composer itself needs a browser DOM).
import { foldChat, createProjection, actionPrefix, rec, same, U20, content, mod } from './lib.mjs';
const runtime = await mod('src/v4/runtime.js');
const Q = 'quest.clear_old_crown_catacombs_level_1';
const fx = U20(), label = 'Annehmen: Clear Old Crown Catacombs Level 1';
const selection = { id: 'sel-1', kind: 'quest.accept', quest: Q };
const cases = {
    'nothing changed': async () => {},
    'system action (#status) before sending': async (chat) => {
        chat.push({ name: 'User', is_user: true, is_system: false, mes: '#status', extra: {} });
        const r = await runtime.prepareGenerationAsync(chat, content, { type: 'normal', llm: async () => { throw new Error('none'); } });
        if (r.action === 'panels') { chat[r.index].is_system = true; chat.push({ name: 'Avereth System', is_user: false, is_system: true, mes: '```\n' + r.panels.join('\n\n') + '\n```', extra: { type: 'comment', avereth_panel: true } }); }
        return r.action;
    },
    'text of an earlier answer edited': async (chat) => { chat[8].mes += ' He nods.'; runtime.onEditedV4(chat, 8, content, { hud: 'closed' }); },
    'last answer swiped to another text': async (chat) => { const m = chat.at(-1); m.swipe_id = 1; m.mes = 'Another answer.'; m.extra = structuredClone(m.extra); runtime.onSwipedV4(chat, chat.length - 1); },
    'an old message hidden (/hide), game state unchanged': async (chat) => { chat[6].is_system = true; },
    'a record field that is no event replaced (telemetry)': async (chat) => { chat[10].extra.avereth = { ...rec(chat[10]), narration: { ms: 1 } }; },
};
for (const [name, change] of Object.entries(cases)) {
    const chat = structuredClone(fx.chat.slice(0, 13));
    const p = createProjection();
    const stateBefore = foldChat(chat).state;
    const base = p.revision(chat);                                  // the draft's stamp
    const note = await change(chat);
    const sameWorld = same(JSON.parse(JSON.stringify(foldChat(chat).state, (k, v) => (k === 'turn' ? undefined : v))), JSON.parse(JSON.stringify(stateBefore, (k, v) => (k === 'turn' ? undefined : v))));
    const composerSends = p.revision(chat) === base;                // refusal(): "Die Welt hat sich geändert. Aktion erneut auswählen."
    chat.push({ name: 'User', is_user: true, is_system: false, mes: label, extra: {} });
    const index = chat.length - 1;
    const bindOk = actionPrefix(chat, index) === base;              // bind(): "HUD-Eingabe passt nicht zur gespeicherten Nachricht"
    chat[index].extra.avereth_action_input = { v: 1, id: 'in-1', revision: 1, base_revision: base, encounter: null, mode: 'hud_roleplay', selection, text: label, label };
    const r = await runtime.prepareGenerationAsync(chat, content, { type: 'normal', llm: async () => { throw new Error('none'); } });
    console.log(`${name.padEnd(52)} game state unchanged: ${String(sameWorld).padEnd(5)} | composer would send: ${String(composerSends).padEnd(5)} | bind accepts: ${String(bindOk).padEnd(5)} | turn path: ${r.action}${r.notice ? ' (' + r.notice + ')' : ''}, events booked ${rec(chat[index]).events.length}, quest ${foldChat(chat).state.quests[Q]?.status}`);
}
