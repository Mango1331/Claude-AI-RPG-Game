// Everything the new surfaces of my dimension show of one folded state, as named strings (models as JSON, panes as HTML).
// Pure product code of the engine under ENGINE; nothing is written.
import { mod } from './lib.mjs';
const hub = await mod('src/ui/view/hub.js');
const { statusModel } = await mod('src/ui/model/status.js');
const panes = await mod('src/ui/model/panes.js');
const { growthModel } = await mod('src/ui/model/growth.js');
const { peopleModel } = await mod('src/ui/model/people.js');
const { restPlaceLine } = await mod('src/ui/model/rest.js');
const pa = await mod('src/v4/party_actions.js');
const party = await mod('src/party.js');
const ti = await mod('src/trade_input.js');
const ai = await mod('src/action_input.js');
const { sceneHandle } = await mod('src/v4/scene_handles.js');
const { personLabel } = await mod('src/v4/catalog.js');

export function renderAll(s, content) {
    const out = {};
    const safe = (k, fn) => { try { out[k] = fn(); } catch (e) { out[k] = `THROW ${e.message}`; } };
    if (!s?.meta?.started || !s.entities?.pc?.sheet) return out;
    safe('status', () => { const m = statusModel(s, content); if (m) { m.payments = panes.paymentsModel(s, content); } return hub.statusHtml(m); });
    safe('quests', () => hub.questsHtml(panes.questsModel(s, content), { board: panes.boardHere(s) }));
    safe('peopleModel', () => JSON.stringify(peopleModel(s, content)));
    safe('present', () => hub.presentHtml(panes.presentModel(s, content), peopleModel(s, content)));
    safe('presentModel', () => JSON.stringify(panes.presentModel(s, content)));
    safe('inventory', () => { const m = panes.inventoryModel(s, content); const first = m.groups.flatMap((g) => g.items).find((i) => i.give); return hub.inventoryHtml(m) + (first ? hub.inventoryHtml(m, { pending: { kind: 'give', id: first.id } }) : ''); });
    safe('sheet', () => hub.sheetHtml(panes.sheetModel(s, content), growthModel(s, content), {}));
    safe('growthModel', () => JSON.stringify(growthModel(s, content)));
    safe('rest', () => restPlaceLine(s, content));
    safe('partyControls', () => JSON.stringify(pa.partyControls(s, content)));
    safe('tactics', () => JSON.stringify(party.membersOf(s).map((m) => pa.tacticOptions(s, m.who, content))));
    safe('partyView', () => JSON.stringify(party.partyView(s, content, false)));
    safe('tradeOrder', () => JSON.stringify(ti.tradePartnerOrder(s).map((id) => personLabel(s, content, id))));
    safe('fightTargets', () => JSON.stringify(ai.availableActions(s, content).targets));
    safe('tabs', () => JSON.stringify(hub.tabStates(s, content, {})));
    return out;
}
export { sceneHandle };
