// Shared loader for the review probes of the dimension "xss-robustness". Product code is imported unmodified from the
// engine root in $ENGINE (default: the private copy of d853050e next to this directory). Nothing is written there.
import fs from 'node:fs';
import path from 'node:path';
import zlib from 'node:zlib';
import { fileURLToPath, pathToFileURL } from 'node:url';

const HERE = path.dirname(fileURLToPath(import.meta.url));
export const ROOT = path.resolve(process.env.ENGINE || path.join(HERE, '..', 'engine'));
export const REPO = '/home/user/Claude-AI-RPG-Game';
const mod = (p) => import(pathToFileURL(path.join(ROOT, p)).href);

export async function load() {
    const [contentMod, host, hub, components, turncard, mapSvg, status, panes, growth, people, dmap, background, rest, sysact, changes, projection, travel, actionInput, runtime, util, state] = await Promise.all([
        mod('src/content.js'), mod('src/host.js'), mod('src/ui/view/hub.js'), mod('src/ui/view/components.js'), mod('src/ui/view/turncard.js'), mod('src/ui/view/dungeon_map_svg.js'),
        mod('src/ui/model/status.js'), mod('src/ui/model/panes.js'), mod('src/ui/model/growth.js'), mod('src/ui/model/people.js'), mod('src/ui/model/dungeon_map.js'), mod('src/ui/model/background.js'),
        mod('src/ui/model/rest.js'), mod('src/ui/model/system_actions.js'), mod('src/ui/model/turn_changes.js'), mod('src/ui/projection.js'), mod('src/v4/travel_options.js'), mod('src/action_input.js'),
        mod('src/v4/runtime.js'), mod('src/util.js'), mod('src/state.js'),
    ]);
    const contentFile = async (name) => JSON.parse(fs.readFileSync(path.join(ROOT, 'content', name), 'utf8'));
    const content = await contentMod.loadContentPack(contentFile);
    return { content, contentMod, host, hub, components, turncard, mapSvg, status, panes, growth, people, dmap, background, rest, sysact, changes, projection, travel, actionInput, runtime, util, state, mod };
}

const gunzipJson = (f) => JSON.parse(zlib.gunzipSync(fs.readFileSync(f)));
export const scenarios = () => gunzipJson(path.join(ROOT, 'tests/ui/fixtures/scenarios.json.gz')).scenarios;
export const user20 = () => gunzipJson(path.join(ROOT, 'tests/v4/fixtures/user20_270.json.gz'));

/** A SillyTavern JSONL export (first line: header) as a chat array. */
export function loadJsonl(file) {
    const full = path.isAbsolute(file) ? file : path.join(REPO, file);
    const text = /\.gz$/.test(full) ? zlib.gunzipSync(fs.readFileSync(full)).toString('utf8') : fs.readFileSync(full, 'utf8');
    return text.split('\n').filter((l) => l.trim()).map((l) => JSON.parse(l)).filter((m) => m && typeof m === 'object' && 'mes' in m);
}

/** Every prefix state of a chat: yields {end, state, failures} for end = 0..chat.length, continued folds (clone per step). */
export function* prefixStates(host, chat, { step = 1, from = 0 } = {}) {
    let prev = null;
    for (let end = 0; end <= chat.length; end++) {
        let r = prev && !prev.failed ? host.foldChat(chat, end, { state: prev.state, index: prev.end }) : host.foldChat(chat, end);
        const failed = r.failures.length > 0 || r.errors.length > 0;
        prev = { state: r.state, end, failed };
        if (end >= from && (end % step === 0 || end === chat.length)) yield { end, state: r.state, failures: r.failures, errors: r.errors };
    }
}

export function deepFreeze(o, seen = new Set()) {
    if (!o || typeof o !== 'object' || seen.has(o)) return o;
    seen.add(o);
    if (o instanceof Map || o instanceof Set) return o;
    for (const v of Object.values(o)) deepFreeze(v, seen);
    return Object.freeze(o);
}

/**
 * Every pure model and view of the hub for one state, each guarded on its own. Returns [{name, html?, model?, error?, ms}].
 * The variants cover the second steps (confirm rows, give rows, point allocation, the open payment confirmation).
 */
export function renderPure(L, s, { variants = true } = {}) {
    const { content, hub, mapSvg, status, panes, growth, people, dmap, background, rest, travel } = L;
    const out = [];
    const run = (name, fn) => {
        const t0 = performance.now();
        try { const r = fn(); out.push({ name, ...(typeof r === 'string' ? { html: r } : { model: r }), ms: performance.now() - t0 }); return r; }
        catch (error) { out.push({ name, error, ms: performance.now() - t0 }); return undefined; }
    };
    const started = !!s?.meta?.started, sheet = !!s?.entities?.pc?.sheet;
    // status bar (hub.refresh: statusModel when started; payments when a sheet exists)
    const sm = run('statusModel', () => (started ? status.statusModel(s, content) : null));
    let pays = [];
    if (sm) { pays = run('paymentsModel', () => (sheet ? panes.paymentsModel(s, content) : [])) || []; sm.payments = pays; }
    run('statusHtml', () => hub.statusHtml(sm ?? null));
    if (sm && variants) for (const p of pays) run('statusHtml+payConfirm', () => hub.statusHtml({ ...sm, payConfirm: p.id }));
    run('tabStates', () => hub.tabStates(s, content, { trade: 1, travel: 1, partyShown: true, map: true }));
    run('tabStates+generating', () => hub.tabStates(s, content, { generating: true }));
    run('travelOptions', () => travel.travelOptions(s, content));
    if (!sheet) return out; // drawBody: "Noch kein Charakter."
    const q = run('questsModel', () => panes.questsModel(s, content));
    if (q) {
        run('questsHtml', () => hub.questsHtml(q, { travelTo: () => ({}), board: panes.boardHere(s) }));
        if (variants) for (const x of q) run('questsHtml+confirm', () => hub.questsHtml(q, { travelTo: () => ({}), board: true, confirm: x.id }));
    }
    const pm = run('presentModel', () => panes.presentModel(s, content));
    const pe = run('peopleModel', () => people.peopleModel(s, content));
    if (pm) { run('presentHtml', () => hub.presentHtml(pm, pe ?? null)); if (variants) run('presentHtml(plain)', () => hub.presentHtml(pm)); }
    const im = run('inventoryModel', () => panes.inventoryModel(s, content, { usable: [] }));
    if (im) {
        run('inventoryHtml', () => hub.inventoryHtml(im, {}));
        if (variants) for (const g of im.groups) for (const i of g.items.slice(0, 40)) {
            run('inventoryHtml+drop', () => hub.inventoryHtml(im, { pending: { kind: 'drop', id: i.id } }));
            run('inventoryHtml+give', () => hub.inventoryHtml(im, { pending: { kind: 'give', id: i.id }, to: im.people[0]?.id ?? null, qty: '2' }));
        }
    }
    const shm = run('sheetModel', () => panes.sheetModel(s, content));
    const gm = run('growthModel', () => growth.growthModel(s, content));
    if (shm) {
        run('sheetHtml', () => hub.sheetHtml(shm, gm ?? null, { alloc: {}, confirm: null, duration: null, learnOpen: true }));
        if (variants && gm) {
            const key = gm.stats[0]?.key;
            run('sheetHtml+assign', () => hub.sheetHtml(shm, gm, { alloc: key ? { [key]: 1 } : {}, confirm: { kind: 'assign', id: 'points' }, learnOpen: true }));
            for (const o of gm.offers) {
                run('sheetHtml+accept', () => hub.sheetHtml(shm, gm, { alloc: {}, confirm: { kind: 'accept', id: o.id }, learnOpen: true }));
                run('sheetHtml+decline', () => hub.sheetHtml(shm, gm, { alloc: {}, confirm: { kind: 'decline', id: o.id }, learnOpen: true }));
                for (const x of o.options || []) run('sheetHtml+acceptOption', () => hub.sheetHtml(shm, gm, { alloc: {}, confirm: { kind: 'accept', id: x.id }, learnOpen: true }));
            }
        }
    }
    const mm = run('dungeonMapModel', () => dmap.dungeonMapModel(s, content));
    run('dungeonMapHtml', () => mapSvg.dungeonMapHtml(mm ?? null));
    run('backgroundCandidates', () => background.backgroundCandidates(s, content, { manual: {}, campaign: 'seed' }));
    run('restPlaceLine', () => rest.restPlaceLine(s, content));
    return out;
}

export const fmtErr = (e) => `${e?.name || 'Error'}: ${String(e?.message || e).slice(0, 160)} @ ${String(e?.stack || '').split('\n').slice(1, 3).map((l) => l.trim().replace(/^at /, '').replace(/file:\/\/.*avereth-engine\/|file:\/\/.*\/engine\//, '')).join(' < ')}`;
