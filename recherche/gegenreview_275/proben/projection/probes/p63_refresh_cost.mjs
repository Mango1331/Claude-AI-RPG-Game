// What one redraw of the action area costs on top of the projection, on the state of the 843-message chat (and of
// User20 for comparison): the reading functions refresh() of the composer and of the hub call, and renderDebug's
// validateState. Medians. (The DOM work itself is not measured: no browser.)
import { foldChat, createProjection, timed, U20, LONG843, content, mod, availableActions } from './lib.mjs';
const travel = await mod('src/v4/travel_options.js');
const tradeIn = await mod('src/trade_input.js');
const panes = await mod('src/ui/model/panes.js');
const { statusModel } = await mod('src/ui/model/status.js');
const { growthModel } = await mod('src/ui/model/growth.js');
const { peopleModel } = await mod('src/ui/model/people.js');
const { restPlaceLine } = await mod('src/ui/model/rest.js');
const hub = await mod('src/ui/view/hub.js');
const party = await mod('src/party.js');
const { validateState } = await mod('src/validate.js');
const bg = await mod('src/ui/model/background.js');
const { perfSummary } = await mod('src/v4/runtime.js');
const { hasCampaign, messageEvents } = await mod('src/host.js');
for (const [name, chat] of [['User20 (53)', U20().chat], ['guild-warrior (843)', LONG843()]]) {
    const p = createProjection(); const s = p.current(chat).state;
    const row = {
        'state: places/entities/objects/quests/facts': [Object.keys(s.places || {}).length, Object.keys(s.entities || {}).length, Object.keys(s.objects || {}).length, Object.keys(s.quests || {}).length, (s.facts || []).length ?? Object.keys(s.facts || {}).length].join('/'),
        availableActions: timed(() => availableActions(s, content)).median,
        travelOptions: timed(() => travel.travelOptions(s, content)).median,
        statusModel: timed(() => statusModel(s, content)).median,
        'tabStates (quests+present+inventory models)': timed(() => hub.tabStates(s, content, { trade: 1, travel: 1 })).median,
        tradePartners: timed(() => tradeIn.tradePartners(s)).median,
        restPlaceLine: timed(() => restPlaceLine(s, content)).median,
        'inventory pane': timed(() => hub.inventoryHtml(panes.inventoryModel(s, content, { usable: [] }))).median,
        'quests pane': timed(() => hub.questsHtml(panes.questsModel(s, content), { travelTo: (id) => travel.travelById(s, content, id) })).median,
        'present pane (people cards)': timed(() => hub.presentHtml(panes.presentModel(s, content), peopleModel(s, content))).median,
        'sheet pane': timed(() => hub.sheetHtml(panes.sheetModel(s, content), growthModel(s, content), {})).median,
        'party lines': timed(() => party.partyView(s, content)).median,
        backgroundCandidates: timed(() => bg.backgroundCandidates(s, content, { manual: {}, campaign: 1 })).median,
        'renderDebug: validateState': timed(() => validateState(s, content)).median,
        'renderDebug: count events of the chat': timed(() => chat.reduce((a, m) => a + messageEvents(m).length, 0)).median,
        'renderDebug: perfSummary': timed(() => perfSummary(chat)).median,
        'hasCampaign(chat)': timed(() => hasCampaign(chat)).median,
        'projection.current (nothing changed)': timed(() => p.current(chat), { warm: 10, runs: 99 }).median,
    };
    console.log(`\n== ${name}`); for (const [k, v] of Object.entries(row)) console.log(`  ${k.padEnd(46)} ${typeof v === 'number' ? v + ' ms' : v}`);
}
