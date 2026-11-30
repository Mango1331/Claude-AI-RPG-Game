// The cached head state is ONE object handed to every reader until the next change (projection.js:81, :106). Does any
// surface write into it? The projected state of many prefixes of the scenario chats, User20 and the long chat is
// deep-frozen (ES modules are strict: a write throws) and every reading function the composer, the hub, the panes, the
// turn card, the background and the status line call is run on it. A throw is reported with the function.
import { foldChat, createProjection, rec, same, U20, SCENARIOS, LONG843, content, mod, validateActionSelection, availableActions } from './lib.mjs';
const ai = await mod('src/action_input.js');
const travel = await mod('src/v4/travel_options.js');
const tradeIn = await mod('src/trade_input.js');
const panes = await mod('src/ui/model/panes.js');
const { statusModel } = await mod('src/ui/model/status.js');
const { growthModel } = await mod('src/ui/model/growth.js');
const { dungeonMapModel, mapLines } = await mod('src/ui/model/dungeon_map.js');
const { peopleModel } = await mod('src/ui/model/people.js');
const { restPlaceLine } = await mod('src/ui/model/rest.js');
const { systemPreview } = await mod('src/ui/model/system_actions.js');
const { turnChanges } = await mod('src/ui/model/turn_changes.js');
const bg = await mod('src/ui/model/background.js');
const hub = await mod('src/ui/view/hub.js');
const party = await mod('src/party.js');
const partyActions = await mod('src/v4/party_actions.js');
const surrender = await mod('src/v4/surrender.js');
const { validateState } = await mod('src/validate.js');
const { combatSlot } = await mod('src/combat.js');
const { dungeonOf } = await mod('src/v4/dungeon.js');
const { tradeObject, carriedObjects } = await mod('src/v4/trade.js');
const { sceneHandle } = await mod('src/v4/scene_handles.js');
const { renderHud } = await mod('src/hud.js');
const { turnPairs } = await mod('src/ui/view/turncard.js');

const deepFreeze = (o, seen = new Set()) => { if (!o || typeof o !== 'object' || seen.has(o)) return o; seen.add(o); for (const v of Object.values(o)) deepFreeze(v, seen); return Object.freeze(o); };
const writes = new Map(); let calls = 0, states = 0, changed = 0, otherErrors = new Map();
function run(name, fn) {
    calls++;
    try { return fn(); } catch (e) {
        const frozen = e instanceof TypeError && /read only|not extensible|Cannot (assign|add|delete|define)|object is not extensible/i.test(e.message);
        const key = `${name}: ${String(e.message).slice(0, 110)}`;
        const where = String(e.stack).split('\n').slice(1, 4).map((l) => l.trim().replace(/file:\/\/.*\/engine\//, '')).join(' < ');
        (frozen ? writes : otherErrors).set(key, { n: ((frozen ? writes : otherErrors).get(key)?.n || 0) + 1, where });
        return null;
    }
}
function surfaces(s, chat) {
    states++;
    const acts = run('availableActions', () => availableActions(s, content)) || { actions: [], targets: [] };
    for (const a of acts.actions) {
        run('combatSlot', () => combatSlot(a, content, s));
        const sel = { id: 'x', kind: a.kind, ...(a.skill ? { skill: a.skill } : {}), ...(a.object ? { object: a.object } : {}), ...(a.dir ? { dir: a.dir } : {}), ...(a.kind === 'attack' ? { approach: false } : {}) };
        run('actionBands', () => ai.actionBands(sel, s, content));
        for (const t of acts.targets.slice(0, 4)) run(`validateActionSelection ${a.kind}`, () => validateActionSelection({ ...sel, target: t.id, band: t.band }, s, content));
        run(`validateActionSelection ${a.kind} (no target)`, () => validateActionSelection(sel, s, content));
        // a two-step phase (major + sidestep) as the composer composes it
        for (const t of acts.targets.filter((x) => x.hostile).slice(0, 2)) run('validateActionSelection phase', () => validateActionSelection({ id: 'x', kind: 'phase', steps: [{ ...sel, target: t.id }, { kind: 'sidestep', id: 'y' }] }, s, content));
    }
    for (const t of acts.targets) run('actionLabel', () => ai.actionLabel(s, content, t.id));
    const tr = run('travelOptions', () => travel.travelOptions(s, content));
    for (const o of tr?.options || []) {
        run('travelById', () => travel.travelById(s, content, o.to || o.key));
        run('stealthOf', () => travel.stealthOf(o));
        const selection = { id: 'x', kind: 'go', move: o.kind, ...(o.kind === 'go' ? { to: o.to } : {}), ...(o.gate ? { gate: true } : {}), ...(o.enter ? { enter: true } : {}), label: o.label };
        run('validateActionSelection go', () => validateActionSelection(selection, s, content));
        run('validateActionSelection go stealth', () => validateActionSelection({ ...selection, stealth: true }, s, content));
    }
    if (s.meta?.started) {
        run('statusModel', () => statusModel(s, content));
        const q = run('questsModel', () => panes.questsModel(s, content)) || [];
        for (const x of q) { run('validate quest.turn_in', () => validateActionSelection({ id: 'x', kind: 'quest.turn_in', quest: x.id }, s, content)); run('validate quest.abandon', () => validateActionSelection({ id: 'x', kind: 'quest.abandon', quest: x.id }, s, content)); }
        for (const id of Object.keys(s.quests || {}).slice(0, 8)) run('validate quest.accept', () => validateActionSelection({ id: 'x', kind: 'quest.accept', quest: id }, s, content));
        run('validate board.read', () => validateActionSelection({ id: 'x', kind: 'board.read' }, s, content));
        run('presentModel', () => panes.presentModel(s, content));
        run('peopleModel', () => peopleModel(s, content));
        run('boardHere', () => panes.boardHere(s));
        run('tabStates', () => hub.tabStates(s, content, { trade: 1, travel: 1 }));
        run('validateState', () => validateState(s, content));
        run('backgroundCandidates', () => bg.backgroundCandidates(s, content, { manual: {}, campaign: 1 }));
        if (s.scene?.at) { run('placeKey', () => bg.placeKey(s, content, s.scene.at, 1)); run('dungeonOf', () => dungeonOf(s, s.scene.at)); if (dungeonOf(s, s.scene.at)) run('dungeonMapModel', () => mapLines(dungeonMapModel(s, content))); }
        run('statusHtml', () => hub.statusHtml(statusModel(s, content)));
    }
    if (s.entities?.pc?.sheet) {
        run('paymentsModel', () => panes.paymentsModel(s, content));
        const inv = run('inventoryModel', () => panes.inventoryModel(s, content, { usable: acts.actions.filter((a) => a.kind === 'use').map((a) => a.object) }));
        run('sheetModel', () => panes.sheetModel(s, content));
        const g = run('growthModel', () => growthModel(s, content));
        run('restPlaceLine', () => restPlaceLine(s, content));
        run('renderHud', () => renderHud(s, content, 'closed'));
        for (const o of run('carriedObjects', () => carriedObjects(s, content)) || []) {
            run('tradeObject', () => tradeObject(s, content, o.id));
            for (const type of ['equip', 'drop', 'use']) run(`systemPreview ${type}`, () => systemPreview(s, content, { type, object: o.id, ...(type === 'use' ? { qty: 1 } : {}) }));
            run('validate use', () => validateActionSelection({ id: 'x', kind: 'use', object: o.id }, s, content));
            const to = (s.scene?.present || []).find((id) => id !== 'pc');
            if (to) run('validate give', () => validateActionSelection({ id: 'x', kind: 'give', object: o.id, to }, s, content));
        }
        for (const [slot, r] of Object.entries(s.entities.pc.sheet.equipment || {})) { const ref = typeof r === 'string' ? r : r?.object || r?.id; if (ref) run('systemPreview unequip', () => systemPreview(s, content, { type: 'unequip', object: 'item.' + ref })); }
        for (const o of Object.values(s.objects || {}).filter((o) => !o.holder?.entity).slice(0, 6)) run('systemPreview take', () => systemPreview(s, content, { type: 'take', object: o.id }));
        for (const d of s.decisions || []) { run('validate development.accept', () => validateActionSelection({ id: 'x', kind: 'development.accept', offer: d.id }, s, content)); run('validate development.decline', () => validateActionSelection({ id: 'x', kind: 'development.decline', offer: d.id }, s, content)); }
        for (const k of ['STR', 'INT']) run('validate train', () => validateActionSelection({ id: 'x', kind: 'train', learn: k, minutes: 60 }, s, content));
        const partners = run('tradePartners', () => tradeIn.tradePartners(s)) || [];
        run('tradePartnerOrder', () => tradeIn.tradePartnerOrder(s));
        run('saleStock', () => tradeIn.saleStock(s, content));
        for (const id of partners) {
            const offers = run('localOffers', () => tradeIn.localOffers(s, id)) || [];
            for (const o of offers) run('tradeDraft offer', () => tradeIn.tradeDraft(s, content, { kind: 'offer', party: id, offer: o.id, rows: o.lines.map((l, k) => ({ index: k, qty: 1 })) }));
            run('tradeDraft catalog', () => tradeIn.tradeDraft(s, content, { kind: 'catalog', party: id }));
            const stock = tradeIn.saleStock(structuredClone(s), content) || [];
            if (stock[0]) run('tradeDraft sell', () => tradeIn.tradeDraft(s, content, { kind: 'sell', party: id, rows: [{ object: stock[0].id, qty: 1, price: 1 }] }));
        }
        run('membersOf', () => party.membersOf(s));
        for (const m of party.membersOf(s)) { run('partyView', () => party.partyView(s, content, false, m.who)); run('tacticOptions', () => partyActions.tacticOptions(s, m.who, content)); }
        run('partyView all', () => party.partyView(s, content));
        run('partyControls', () => partyActions.partyControls(s, content));
        run('negotiators', () => surrender.negotiators(s));
        run('surrenderAssets', () => surrender.surrenderAssets(s, content));
        for (const id of (s.scene?.present || [])) run('sceneHandle', () => sceneHandle(s, content, id));
    }
}
const sets = [['user20', U20().chat, 1], ...Object.entries(SCENARIOS()).map(([k, v]) => [k, v.chat, 1]), ['warrior843', LONG843(), 9]];
for (const [name, chat, step] of sets) {
    const p = createProjection(), growing = [];
    for (let i = 0; i < chat.length; i++) {
        growing.push(chat[i]);
        if (i % step && i < chat.length - 3) continue;
        const head = p.current(growing);
        const was = JSON.stringify(head.state);
        // (1) unfrozen: a write a function swallows in its own try/catch would still change the state
        surfaces(head.state, growing);
        if (JSON.stringify(head.state) !== was) { changed++; console.log(`  STATE CHANGED (unfrozen run) ${name}@${i}`); }
        // (2) frozen: a write throws
        deepFreeze(head.state);
        surfaces(head.state, growing);
    }
    // the turn-card build on frozen states (before/after are chained inside turns())
    const pairs = turnPairs(chat, 40);
    for (const [u, r] of pairs) {
        const b = deepFreeze(foldChat(chat, u).state), a = deepFreeze(foldChat(chat, r + 1).state);
        run('turnChanges', () => turnChanges(b, a, chat[u].extra?.avereth || null, chat[r].extra?.avereth || null, content));
    }
}
console.log(`states ${states / 2} (each unfrozen and frozen), calls ${calls}; states changed by a reader in the unfrozen run: ${changed}`);
console.log(`writes into the frozen projected state: ${writes.size}`);
for (const [k, v] of writes) console.log(`  ${v.n}x ${k}\n      at ${v.where}`);
console.log(`other errors (not writes): ${otherErrors.size}`);
for (const [k, v] of [...otherErrors].slice(0, 12)) console.log(`  ${v.n}x ${k}\n      at ${v.where}`);
