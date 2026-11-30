// Q6: do the new UI models, the HTML builders and the projection of .275 return safely for every state an older chat
// can be in? Each chat is grown message by message in ONE array (as SillyTavern does), read through ONE projection in
// verify mode (every head compared with a full fold), and at every length every surface is built the way the host
// builds it (src/action_composer.js refresh, src/ui/view/hub.js refresh/drawBody, turncard.js, index.js scheduleBackground).
// "guarded": called under the host's own conditions (what really runs). "raw": the model called without those guards.
// Usage: node q6_models.mjs <set> [--limit N]     set = fixtures | sample | legacy | special
import fs from 'node:fs';
import { ROOTS, mod, productContent, loadJsonl, allExports, fixtures, REPO, R } from './lib.mjs';
const root = ROOTS.p275;
const [host, runtime, proj, status, panes, growth, dmap, people, rest, sysact, tc, bg, hub, turncard, mapsvg, travel, ai, trade, party] = await Promise.all([
    'src/host.js', 'src/v4/runtime.js', 'src/ui/projection.js', 'src/ui/model/status.js', 'src/ui/model/panes.js', 'src/ui/model/growth.js', 'src/ui/model/dungeon_map.js',
    'src/ui/model/people.js', 'src/ui/model/rest.js', 'src/ui/model/system_actions.js', 'src/ui/model/turn_changes.js', 'src/ui/model/background.js', 'src/ui/view/hub.js',
    'src/ui/view/turncard.js', 'src/ui/view/dungeon_map_svg.js', 'src/v4/travel_options.js', 'src/action_input.js', 'src/trade_input.js', 'src/v4/party_actions.js'].map((p) => mod(root, p)));
const content = await productContent(root);
const set = process.argv[2] || 'fixtures';
const LIMIT = Number((process.argv.find((a) => a.startsWith('--limit=')) || '').slice(8)) || Infinity;

const tally = {}; const samples = []; const odd = [];
function run(kind, name, where, fn) {
    const t = (tally[name] ||= { guarded: 0, guarded_throw: 0, raw: 0, raw_throw: 0 });
    t[kind]++;
    try {
        const v = fn();
        // what the player would read: no "undefined", "NaN" or "[object Object]" in any text a surface is built from
        if (kind === 'guarded' && v != null && name !== 'projection.current' && name !== 'projection.turns') {
            const text = typeof v === 'string' ? v : JSON.stringify(v instanceof Map ? [...v] : v) || '';
            const hit = /\bundefined\b|\bNaN\b|\[object Object\]/.exec(text);
            if (hit) { t.odd = (t.odd || 0) + 1; if (odd.filter((x) => x.name === name).length < 4) odd.push({ name, where, hit: text.slice(Math.max(0, hit.index - 90), hit.index + 60) }); }
        }
        return v;
    } catch (e) {
        t[`${kind}_throw`]++;
        if (samples.filter((x) => x.name === name && x.kind === kind).length < 3) samples.push({ kind, name, where, error: String(e?.stack || e).split('\n').slice(0, 3).join(' | ').slice(0, 400) });
        return undefined;
    }
}
const seedOf = (chat) => chat?.[0]?.extra?.avereth?.events?.find((e) => e.t === 'campaign.started')?.d?.seed ?? null;

/** Every surface for one state, as the host builds it. */
function surfaces(chat, s, where, projection) {
    const c = content;
    const started = !!s?.meta?.started, sheet = !!s?.entities?.pc?.sheet;
    const has = host.hasCampaign(chat), v4 = has && runtime.campaignRuntime(chat) === 'v4';
    const enabled = has && v4 && runtime.campaignPath(chat) === 'c' && !runtime.campaignSupport(chat);
    // ---- raw: every model on the bare state (no guard at all)
    for (const [name, fn] of [
        ['statusModel', () => status.statusModel(s, c)], ['questsModel', () => panes.questsModel(s, c)], ['presentModel', () => panes.presentModel(s, c)], ['inventoryModel', () => panes.inventoryModel(s, c)],
        ['sheetModel', () => panes.sheetModel(s, c)], ['paymentsModel', () => panes.paymentsModel(s, c)], ['boardHere', () => panes.boardHere(s)], ['growthModel', () => growth.growthModel(s, c)],
        ['dungeonMapModel', () => dmap.dungeonMapModel(s, c)], ['peopleModel', () => people.peopleModel(s, c)], ['restPlaceLine', () => rest.restPlaceLine(s, c)], ['travelOptions', () => travel.travelOptions(s, c)],
        ['backgroundCandidates', () => bg.backgroundCandidates(s, c, { manual: {}, campaign: seedOf(chat) })], ['tabStates', () => hub.tabStates(s, c, {})],
    ]) run('raw', name, where, fn);
    // ---- guarded: index.js scheduleBackground and the status line run for every chat
    run('guarded', 'backgroundCandidates', where, () => bg.backgroundCandidates(v4 ? s : null, c, { manual: {}, campaign: seedOf(chat) }));
    if (v4 && s?.scene?.at) run('guarded', 'placeKey', where, () => bg.placeKey(s, c, s.scene.at, seedOf(chat)));
    // ---- guarded: turn cards (index.js cards(): hasCampaign && v4), over the shared projection as decorateTurnCards does
    if (v4) {
        const pairs = turncard.turnPairs(chat);
        const models = run('guarded', 'projection.turns', where, () => projection.turns(chat, pairs, (before, after, u, r) => tc.turnChanges(before, after, chat[u].extra?.avereth || null, chat[r].extra?.avereth || null, c)));
        if (models) for (const [, r] of pairs) run('guarded', 'turnCardHtml', where, () => turncard.turnCardHtml(models.get(r)));
    }
    // ---- guarded: the composer and the hub (enabled() of index.js)
    if (!enabled) return { enabled, started, sheet };
    const projected = run('guarded', 'availableActions', where, () => ai.availableActions(s, c));
    run('guarded', 'partyControls', where, () => party.partyControls(s, c));
    const t = run('guarded', 'travelOptions', where, () => travel.travelOptions(s, c));
    if (t) for (const o of t.options) {
        run('guarded', 'travelCommands', where, () => travel.travelCommands(o, { stealth: !!travel.stealthOf(o) }));
        if (!o.disabled) {
            const sel = { id: 'probe', kind: 'go', move: o.kind, ...(o.kind === 'go' ? { to: o.to } : {}), ...(o.gate ? { gate: true } : {}), ...(o.enter ? { enter: true } : {}), label: o.label };
            const v = run('guarded', 'validate(go option)', where, () => ai.validateActionSelection(sel, s, c));
            if (v && !v.ok) { const k = (tally['OFFERED_BUT_REFUSED'] ||= { n: 0, samples: [] }); k.n++; if (k.samples.length < 5) k.samples.push({ where, key: o.key, reason: v.reason }); }
        }
    }
    run('guarded', 'tradePartners', where, () => trade.tradePartnerOrder(s, trade.tradePartners(s)));
    if (sheet) run('guarded', 'restPlaceLine', where, () => rest.restPlaceLine(s, c));
    const sm = started ? run('guarded', 'statusModel', where, () => status.statusModel(s, c)) : null;
    if (sm) { sm.payments = sheet ? run('guarded', 'paymentsModel', where, () => panes.paymentsModel(s, c)) || [] : []; }
    run('guarded', 'statusHtml', where, () => hub.statusHtml(sm));
    const counts = { travel: t ? t.options.filter((o) => !o.disabled).length : 0, travelBlocked: t?.blocked || null, trade: sheet ? (run('guarded', 'tradePartners#', where, () => trade.tradePartners(s).length) || 0) : 0,
        partyShown: !!s?.party || (s?.mode === 'story' && s?.meta?.ruleset >= 2), restOk: sheet };
    run('guarded', 'tabStates', where, () => hub.tabStates(s, c, counts));
    // every pane as if it were the open one (hub.js drawBody)
    if (!sheet) return { enabled, started, sheet };
    const usable = (projected?.actions || []).filter((a) => a.kind === 'use').map((a) => a.object);
    const q = run('guarded', 'questsModel', where, () => panes.questsModel(s, c));
    if (q) run('guarded', 'questsHtml', where, () => hub.questsHtml(q, { travelTo: (id) => travel.travelById(s, c, id), board: panes.boardHere(s), confirm: q[0]?.id }));
    const pm = run('guarded', 'presentModel', where, () => panes.presentModel(s, c)), pp = run('guarded', 'peopleModel', where, () => people.peopleModel(s, c));
    if (pm && pp) run('guarded', 'presentHtml', where, () => hub.presentHtml(pm, pp));
    const inv = run('guarded', 'inventoryModel', where, () => panes.inventoryModel(s, c, { usable }));
    if (inv) {
        const first = inv.groups[0]?.items[0]?.id;
        run('guarded', 'inventoryHtml', where, () => hub.inventoryHtml(inv, { pending: first ? { kind: 'give', id: first } : null }));
        run('guarded', 'inventoryHtml(drop)', where, () => hub.inventoryHtml(inv, { pending: first ? { kind: 'drop', id: first } : null }));
        // every system action the pane would offer, checked the way a click checks it (model/system_actions.js)
        for (const g of inv.groups) for (const it of g.items) {
            if (it.useAs === 'system') run('guarded', 'systemPreview(use)', where, () => sysact.systemPreview(s, c, { type: 'use', object: it.id, qty: 1 }));
            if (it.drop) run('guarded', 'systemPreview(drop)', where, () => sysact.systemPreview(s, c, { type: 'drop', object: it.id }));
            if (it.equippable) run('guarded', 'systemPreview(equip)', where, () => sysact.systemPreview(s, c, { type: 'equip', object: it.id }));
        }
        for (const w of inv.worn) { const r = s.entities.pc.sheet.equipment[w.slot], ref = typeof r === 'string' ? r : r?.object || r?.id; run('guarded', 'systemPreview(unequip)', where, () => sysact.systemPreview(s, c, { type: 'unequip', object: 'item.' + ref })); }
    }
    if (pm) for (const o of pm.ground) if (o.take) run('guarded', 'systemPreview(take)', where, () => sysact.systemPreview(s, c, { type: 'take', object: o.id }));
    const sh = run('guarded', 'sheetModel', where, () => panes.sheetModel(s, c)), g = run('guarded', 'growthModel', where, () => growth.growthModel(s, c));
    if (sh && g) run('guarded', 'sheetHtml', where, () => hub.sheetHtml(sh, g, { alloc: {}, confirm: g.offers[0] ? { kind: 'accept', id: g.offers[0].id } : null, duration: null, learnOpen: true }));
    const dm = run('guarded', 'dungeonMapModel', where, () => dmap.dungeonMapModel(s, c));
    run('guarded', 'dungeonMapHtml', where, () => mapsvg.dungeonMapHtml(dm));
    if (dm) run('guarded', 'mapLines', where, () => dmap.mapLines(dm));
    return { enabled, started, sheet };
}

const seen = { chats: 0, states: 0, enabled: 0, creation: 0, combat: 0, dead: 0, no_campaign: 0, unsupported: 0, fold_failures: 0 };
let mismatches = 0, projFolds = 0;
function sweep(name, chat) {
    seen.chats++;
    const projection = proj.createProjection({ verify: true });
    const live = [];
    for (let end = 0; end <= chat.length; end++) {
        if (end > 0) live.push(chat[end - 1]);
        const head = run('guarded', 'projection.current', `${name}@${end}`, () => projection.current(live));
        if (!head) continue;
        run('guarded', 'projection.revision', `${name}@${end}`, () => projection.revision(live));
        const s = head.state;
        seen.states++;
        if (head.failures.length) seen.fold_failures++;
        const r = surfaces(live, s, `${name}@${end}`, projection);
        if (r.enabled) seen.enabled++;
        if (!host.hasCampaign(live)) seen.no_campaign++;
        else if (runtime.campaignSupport(live)) seen.unsupported++;
        if (s.mode === 'creation') seen.creation++;
        if (s.encounter) seen.combat++;
        if (s.entities?.pc?.status === 'dead') seen.dead++;
    }
    const st = projection.stats();
    mismatches += st.mismatches.length; projFolds += st.folds;
}

const fx = fixtures();
if (set === 'fixtures') for (const [k, v] of Object.entries(fx)) sweep(`fixture:${k}`, v.chat);
if (set === 'sample') {
    const files = fs.readFileSync(`${R}/agents/backcompat/out/q6_sample.txt`, 'utf8').split('\n').filter(Boolean).slice(0, LIMIT);
    for (const f of files) sweep(f, loadJsonl(`${REPO}/${f}`));
}
if (set === 'legacy') {
    const list = JSON.parse(fs.readFileSync(`${R}/agents/backcompat/out/legacy_chats.json`, 'utf8')).filter((x) => x.ruleset === 1 && !x.file.endsWith('.gz'));
    for (const x of list.slice(0, LIMIT)) {
        const data = JSON.parse(fs.readFileSync(`${root}/tests/${x.file}`, 'utf8'));
        const chat = x.where.split('.').filter(Boolean).reduce((o, k) => o[k], data);
        sweep(`tests/${x.file}`, chat);
    }
}
if (set === 'special') {
    // no campaign at all: an empty chat, a chat of plain messages, a chat whose only record is foreign
    sweep('empty chat', []);
    sweep('plain chat', [{ mes: 'Hello there', is_user: false }, { mes: 'Hi', is_user: true }, { mes: 'How are you?', is_user: false, extra: {} }]);
    // a chat of another extension's messages: extra without our record, an empty record
    sweep('foreign extra', [{ mes: 'x', is_user: false, extra: { avereth: null, other: { a: 1 } } }, { mes: 'y', is_user: true, extra: { avereth: { v: 3, events: [] } } }, { mes: 'z', is_user: false, is_system: true, extra: { type: 'comment' } }]);
    // a dead hero: the end states of the fixtures with the PC dead (status and 0 HP), on the real chat (guards as the host sees it)
    for (const [k, v] of Object.entries(fx)) {
        const s = structuredClone(host.foldChat(v.chat).state);
        s.entities.pc.status = 'dead'; s.entities.pc.sheet.hp = 0;
        seen.states++; seen.dead++;
        surfaces(v.chat, s, `dead:${k}`, proj.createProjection());
        // and his death in a fight
        if (s.encounter) { const t = structuredClone(s); t.encounter = null; t.mode = 'story'; surfaces(v.chat, t, `dead-after-fight:${k}`, proj.createProjection()); }
    }
}
console.log(`set=${set}`, JSON.stringify(seen), 'projection: folds', projFolds, 'verify mismatches', mismatches);
const rows = Object.entries(tally).filter(([k]) => k !== 'OFFERED_BUT_REFUSED').map(([k, v]) => `${k}: guarded ${v.guarded} (throw ${v.guarded_throw}) · raw ${v.raw} (throw ${v.raw_throw})`);
console.log(rows.join('\n'));
if (tally.OFFERED_BUT_REFUSED) console.log('OFFERED_BUT_REFUSED', JSON.stringify(tally.OFFERED_BUT_REFUSED));
console.log('odd texts (undefined / NaN / [object Object]):', odd.length ? '' : 'none', Object.entries(tally).filter(([, v]) => v.odd).map(([k, v]) => `${k}:${v.odd}`).join(' '));
for (const x of odd) console.log('ODD', JSON.stringify(x));
console.log('exceptions:', samples.length ? '' : 'none');
for (const x of samples) console.log(JSON.stringify(x));
