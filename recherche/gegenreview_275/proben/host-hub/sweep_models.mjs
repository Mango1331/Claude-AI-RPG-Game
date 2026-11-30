// Q10: does any model or view of the hub throw for a state a real chat reaches? Every prefix of the archived scenario
// chats, of User20 and of the supported real chats under testrun_10b (argument: a list file) runs through everything
// the composer's refresh() and the panes call. A throw here would abort turns (index.js: renderDebug() inside the
// interceptor's try, see probe_isolation.mjs).
import path from 'node:path';
import fs from 'node:fs';
import { gunzipSync } from 'node:zlib';
import { pathToFileURL } from 'node:url';
import { COPY, SC, U20 } from './harness/lib.mjs';

const imp = (rel) => import(pathToFileURL(path.join(COPY, rel)).href);
const { foldChat, hasCampaign } = await imp('src/host.js');
const { campaignRuntime, campaignPath, campaignSupport } = await imp('src/v4/runtime.js');
const { loadContentPack } = await imp('src/content.js');
const content = await loadContentPack(async (name) => JSON.parse(fs.readFileSync(path.join(COPY, 'content', name), 'utf8')));
const P = await imp('src/ui/model/panes.js');
const { statusModel } = await imp('src/ui/model/status.js');
const { growthModel } = await imp('src/ui/model/growth.js');
const { peopleModel } = await imp('src/ui/model/people.js');
const { dungeonMapModel } = await imp('src/ui/model/dungeon_map.js');
const { restPlaceLine } = await imp('src/ui/model/rest.js');
const { dungeonMapHtml } = await imp('src/ui/view/dungeon_map_svg.js');
const H = await imp('src/ui/view/hub.js');
const { travelOptions, travelById } = await imp('src/v4/travel_options.js');
const { availableActions } = await imp('src/action_input.js');
const { tradePartners, tradePartnerOrder, localOffers } = await imp('src/trade_input.js');
const { dungeonOf } = await imp('src/v4/dungeon.js');
const { partyControls, tacticOptions } = await imp('src/v4/party_actions.js');
const { partyView, membersOf } = await imp('src/party.js');
const { turnChanges } = await imp('src/ui/model/turn_changes.js');
const { turnCardHtml, turnPairs } = await imp('src/ui/view/turncard.js');
const { backgroundCandidates } = await imp('src/ui/model/background.js');

function everything(s) {
    const started = s?.meta?.started;
    if (started) statusModel(s, content);
    const sm = started ? statusModel(s, content) : null;
    if (sm) { sm.payments = s.entities?.pc?.sheet ? P.paymentsModel(s, content) : []; H.statusHtml(sm); }
    const t = travelOptions(s, content);
    H.tabStates(s, content, { travel: t.options.length, travelBlocked: t.blocked || null, trade: s?.entities?.pc?.sheet ? tradePartners(s).length : 0,
        partyShown: !!s?.party, restOk: true, map: !!(s?.scene?.at && dungeonOf(s, s.scene.at)) });
    availableActions(s, content);
    membersOf(s); partyControls(s, content);
    for (const m of membersOf(s)) { partyView(s, content, false, m.who); tacticOptions(s, m.who, content); }
    if (s?.entities?.pc?.sheet) {
        restPlaceLine(s, content);
        for (const id of tradePartnerOrder(s)) localOffers(s, id);
        const q = P.questsModel(s, content);
        H.questsHtml(q, { travelTo: (id) => travelById(s, content, id), board: P.boardHere(s) });
        for (const x of q) H.questsHtml(q, { travelTo: () => null, confirm: x.id });
        const pm = P.presentModel(s, content), people = peopleModel(s, content);
        H.presentHtml(pm, people);
        const inv = P.inventoryModel(s, content, { usable: [] });
        H.inventoryHtml(inv);
        for (const i of inv.groups.flatMap((g) => g.items)) { if (i.give) H.inventoryHtml(inv, { pending: { kind: 'give', id: i.id } }); if (i.quest) H.inventoryHtml(inv, { pending: { kind: 'drop', id: i.id } }); }
        const g = growthModel(s, content);
        H.sheetHtml(P.sheetModel(s, content), g, { alloc: {}, confirm: null });
        for (const o of g.offers) { H.sheetHtml(P.sheetModel(s, content), g, { confirm: { kind: 'accept', id: o.id } }); H.sheetHtml(P.sheetModel(s, content), g, { confirm: { kind: 'decline', id: o.id } }); }
        dungeonMapHtml(dungeonMapModel(s, content));
        backgroundCandidates(s, content, { manual: {}, campaign: 1 });
    }
}

const chats = [...Object.entries(SC).map(([k, v]) => [k, v.chat]), ['user20', U20]];
const listFile = process.argv[2];
if (listFile) for (const file of fs.readFileSync(listFile, 'utf8').split('\n').filter(Boolean)) {
    try {
        const raw = file.endsWith('.gz') ? gunzipSync(fs.readFileSync(file)).toString('utf8') : fs.readFileSync(file, 'utf8');
        const lines = raw.split('\n').filter(Boolean).map((l) => JSON.parse(l));
        chats.push([path.relative('/home/user/Claude-AI-RPG-Game/testrun_10b', file), lines.slice(1)]);
    } catch (err) { console.log('unreadable', file, String(err).slice(0, 80)); }
}
let states = 0, used = 0, skipped = 0, cards = 0;
const thrown = new Map();
for (const [name, chat] of chats) {
    const on = hasCampaign(chat) && campaignRuntime(chat) === 'v4' && campaignPath(chat) === 'c' && !campaignSupport(chat);
    if (!on) { skipped++; continue; }
    used++;
    for (let n = 1; n <= chat.length; n++) {
        const s = foldChat(chat, n).state;
        states++;
        try { everything(s); } catch (err) {
            const key = String(err.stack).split('\n').slice(0, 3).join(' | ');
            if (!thrown.has(key)) thrown.set(key, []);
            thrown.get(key).push(`${name}@${n}`);
        }
    }
    // the turn cards of the whole chat (the model and its HTML), as decorateTurnCards asks for them
    try {
        for (const [u, r] of turnPairs(chat, 9999)) { turnCardHtml(turnChanges(foldChat(chat, u).state, foldChat(chat, r + 1).state, chat[u].extra?.avereth || null, chat[r].extra?.avereth || null, content)); cards++; }
    } catch (err) { const key = `turn card: ${String(err.stack).split('\n').slice(0, 3).join(' | ')}`; if (!thrown.has(key)) thrown.set(key, []); thrown.get(key).push(name); }
}
console.log(JSON.stringify({ chats: chats.length, supported: used, skipped, states, cards }));
if (!thrown.size) console.log('no model or view threw for any state');
for (const [k, v] of thrown) console.log(`THROW ×${v.length}: ${k}\n   at ${v.slice(0, 8).join(' ')}`);
