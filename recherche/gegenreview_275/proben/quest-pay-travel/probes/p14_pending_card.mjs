// Probe 14: the turn card while the world reading of the reply is still running (the record processReplyAny writes:
// events [], extraction pending). (1) what it says about the journey of archived travel turns that DID arrive;
// (2) the failed against the passed hidden roll in that phase.
import { engine, rootOf, U20, SC, scripted, scores, NEVER, say, sys, typed, panelLines, card, summary, show, outcomeOf } from './lib.mjs';
const E = await engine(rootOf(process.argv[2]));
const turncard = await E.imp('src/ui/view/turncard.js');
const HALL = 'loc.alderwatch.guild_hall', QUEST = 'quest.clear_old_crown_catacombs_level_1';
// (1) archived turns of the fixtures: the reply's stored record says he arrived at the GO's place; the same turn with the
// reply's record as it stands while the reading runs
let total = 0, falseLine = 0; const examples = [];
for (const [name, chat0] of [['U20', U20.chat], ...Object.entries(SC).map(([k, v]) => [k, v.chat])]) {
    for (const [u, r] of turncard.turnPairs(chat0, 1000)) {
        const o = outcomeOf(E, chat0, u);
        const gos = (o?.auth?.gos || []).filter((g) => g.to);
        const moved = (E.rec(chat0[r])?.events || []).filter((e) => e.t === 'scene.moved').map((e) => e.d.at);
        if (!gos.length || !gos.every((g) => moved.includes(g.to))) continue; // only turns whose every GO arrived
        total++;
        const chat = structuredClone(chat0.slice(0, r + 1));
        delete chat[r].extra.avereth; delete chat[r].extra.display_text;
        const p = E.processReplyAny(chat, r, E.content, {});
        const m = E.turnChanges(E.foldChat(chat, u).state, E.foldChat(chat, r + 1).state, E.rec(chat[u]), E.rec(chat[r]), E.content);
        const bad = m.items.filter((i) => /Reise unterbrochen/.test(i.text));
        if (bad.length) { falseLine++; if (examples.length < 5) examples.push({ chat: name, user: u, input: String(chat0[u].mes).slice(0, 90), pending: E.rec(chat[r]).extraction.status, card: m.items.map((i) => i.text), html: turncard.turnCardHtml(m).replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').slice(0, 260) }); }
    }
}
show('1. archived travel turns that arrived: the card while the world reading runs', { turns: total, withFalseInterrupted: falseLine, examples });
// (2) the hidden roll while the reading runs
for (const fail of [false, true]) {
    const body = async () => {
        const chat = structuredClone(U20.chat.slice(0, 49));
        await say(E, chat, 'I go to the guild hall and turn the contract in.', [{ seq: 1, type: 'go', to: HALL, quote: 'I go to the guild hall' }, { seq: 2, type: 'quest.turn_in', quest: QUEST, quote: 'turn the contract in' }]);
        const u = chat.length - 1;
        chat.push({ mes: 'He starts up the stair.', is_user: false, is_system: false, extra: {} });
        E.processReplyAny(chat, u + 1, E.content, {});
        show(`2. hidden roll ${fail ? 'FAILED' : 'passed'}: card and panel while the reading runs`, { status: E.rec(chat[u + 1]).extraction.status, card: card(E, chat, u, u + 1).items, panel: panelLines(chat, u + 1) });
    };
    if (fail) await scores(E.content, { moderate: NEVER }, body); else await body();
}
