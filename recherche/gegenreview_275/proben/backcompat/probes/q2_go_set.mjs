// Q2 (#go): every destination the "#go <id>" of .270 accepted (knownRoutes of the state before the turn, a living PC, story
// mode, ruleset 2) against the target set of .275 (travelById). Run over every prefix state of the archived chats.
import { ROOTS, mod, productContent, loadJsonl, allExports, fixtures, REPO } from './lib.mjs';
const root = ROOTS.p275;
const host = await mod(root, 'src/host.js');
const kr = await mod(root, 'src/v4/known_routes.js');
const kr270 = await mod(ROOTS.p270, 'src/v4/known_routes.js');
const to = await mod(root, 'src/v4/travel_options.js');
const content = await productContent(root);
const only = process.argv[2] ? Number(process.argv[2]) : Infinity;
const chats = [...Object.entries(fixtures()).map(([k, v]) => [`fixture:${k}`, v.chat]), ...allExports().map((f) => [f.slice(REPO.length + 1), null, f])];
let states = 0, withRoutes = 0, ids = 0, refused = 0, changedStep = 0, n = 0, usedGo = 0;
const refusedList = [], stepKinds = {};
for (const [name, c0, file] of chats) {
    if (n++ >= only) break;
    const chat = c0 || loadJsonl(file);
    let prev = null;
    for (let end = 1; end <= chat.length; end++) {
        // the state before a player message is what #go sees; fold each prefix that ends before a user message or at the head
        if (end < chat.length && !chat[end].is_user) continue;
        const s = host.foldChat(chat, end).state;
        if (!s.meta?.started || s.mode !== 'story' || s.entities.pc?.status === 'dead' || (s.meta.ruleset || 1) < 2) continue;
        states++;
        const a = kr270.knownRoutes(s), b = kr.knownRoutes(s);
        if (JSON.stringify(a) !== JSON.stringify(b)) throw new Error('knownRoutes differs between builds');
        if (a.length) withRoutes++;
        for (const id of a) {
            ids++;
            const choice = to.travelById(s, content, id);
            if (!choice) { refused++; refusedList.push({ chat: name, before_message: end, at: s.scene.at, id, option: to.travelOptions(s, content).options.filter((o) => o.to === id).map((o) => ({ key: o.key, disabled: o.disabled })), blocked: to.travelOptions(s, content).blocked }); continue; }
            const cmd = to.travelCommands(choice, { quote: '#go ' + id })[0];
            const k = `${choice.group}${choice.gate ? '+gate' : ''}${choice.enter ? '+enter' : ''}${cmd.gateFirst ? '+gateFirst' : ''}`;
            stepKinds[k] = (stepKinds[k] || 0) + 1;
            if (cmd.gateFirst || Object.keys(cmd).some((x) => !['seq', 'type', 'to', 'quote'].includes(x))) changedStep++;
        }
        if (end < chat.length && /^#go\s+\S+$/i.test(String(chat[end].mes).trim())) usedGo++;
    }
}
console.log(JSON.stringify({ chats: Math.min(n, chats.length), states_before_a_player_turn: states, states_where_270_offered_routes: withRoutes, route_ids_270: ids, refused_by_275: refused, same_plain_go_command: ids - refused - changedStep, command_differs: changedStep, archived_player_messages_that_were_go: usedGo }));
console.log('step kinds on .275 for the .270 ids:', JSON.stringify(stepKinds));
for (const r of refusedList.slice(0, 25)) console.log('REFUSED', JSON.stringify(r));
