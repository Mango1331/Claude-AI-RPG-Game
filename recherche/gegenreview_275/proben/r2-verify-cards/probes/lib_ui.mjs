// The differential harness: everything the new place-related UI of .275 derives for the player, serialised.
// ENGINE: the checkout to load (default: the private copy of d853050e). Nothing is written.
import fs from 'node:fs';
import path from 'node:path';
import { gunzipSync } from 'node:zlib';

export const ENGINE = process.env.ENGINE || new URL('../engine/', import.meta.url).pathname;
const imp = (p) => import(path.join(ENGINE, p));
export const { foldChat, rec } = await imp('src/host.js');
export const { loadProductContent } = await imp('tests/helpers.js');
export const content = await loadProductContent();
export const T = await imp('src/v4/travel_options.js');
export const D = await imp('src/v4/dungeon.js');
export const M = await imp('src/ui/model/dungeon_map.js');
export const MS = await imp('src/ui/view/dungeon_map_svg.js');
export const B = await imp('src/ui/model/background.js');
export const P = await imp('src/ui/model/panes.js');
export const ST = await imp('src/ui/model/status.js');
export const H = await imp('src/ui/view/hub.js');
export const RS = await imp('src/ui/model/rest.js');
export const PB = await imp('src/v4/place_book.js');
export const KR = await imp('src/v4/known_routes.js');
export const CAT = await imp('src/v4/catalog.js');
export const SEC = await imp('src/v4/sections.js');
export const LIV = await imp('src/v4/living.js');
export const DOM = await imp('src/v4/domain.js');
export const FEAT = await imp('src/v4/features.js');
export const HUD = await imp('src/hud.js');

export const fixtures = () => ({
    U20: JSON.parse(gunzipSync(fs.readFileSync(path.join(ENGINE, 'tests/v4/fixtures/user20_270.json.gz')))),
    SC: JSON.parse(gunzipSync(fs.readFileSync(path.join(ENGINE, 'tests/ui/fixtures/scenarios.json.gz')))).scenarios,
});

const escape = (t) => String(t ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
/**
 * REPLICA of src/action_composer.js:99–132 (travelCard, drawTravel) of d853050e without the DOM: the markup of the pane
 * "Wege & Ziele" with no filter typed and no "Mehr" opened (the composer's closure cannot run in Node without a page).
 */
export function travelPaneHtml(s, t, { want = '' } = {}) {
    const SHOWN = 6, OUT_SHOWN = T.OUT_SHOWN;
    const travelCard = (o) => {
        const tags = (o.tags || []).map((x) => `<span class="av-tag av-tag-${escape(x.toLowerCase())}">${escape(x)}</span>`).join('');
        return `<button type="button" class="av-option" data-avereth-travel="${escape(o.key)}" aria-pressed="false"${o.disabled ? ' disabled aria-disabled="true"' : ''}>`
            + `<span class="av-option-title">${escape(o.label)}</span>${o.sub ? `<span class="av-option-sub">${escape(o.sub)}</span>` : ''}`
            + `${tags ? `<span class="av-tags">${tags}</span>` : ''}${o.disabled ? `<span class="av-why">Gesperrt: ${escape(o.disabled)}</span>` : ''}</button>`;
    };
    if (t.blocked) return { hidden: true, count: '', html: '' };
    const match = (o) => !want || `${o.label} ${o.sub}`.toLowerCase().includes(want);
    const party = [t.party.follow.length ? `Folgt dir: ${t.party.follow.map((f) => escape(f.label)).join(', ')} (reist mit)` : '',
        t.party.wait.length ? `Wartet: ${t.party.wait.map((w) => escape(w.label) + (w.at && s.places[w.at] ? ` (${escape(s.places[w.at].name)})` : '')).join(', ')} (bleibt)` : ''].filter(Boolean).join(' · ');
    const html = [party ? `<div class="av-note av-dim">${party}</div>` : ''];
    if (t.options.length >= 10) html.push('<input type="search" class="av-search" aria-label="Ziel suchen" placeholder="Ziel suchen" value="">');
    for (const g of t.groups) {
        const list = g.options.filter(match);
        if (!list.length) continue;
        const shown = want ? list : g.key === 'out' ? list.filter((o) => !o.more).slice(0, OUT_SHOWN) : list.filter((o) => !o.more).slice(0, SHOWN);
        const more = list.filter((o) => !shown.includes(o));
        html.push(`<div class="av-group" data-group="${g.key}"><div class="av-h">${escape(g.label)}</div><div class="av-options">${shown.map(travelCard).join('')}</div>`
            + (more.length ? `<details class="av-more" data-more="${g.key}"><summary>Mehr (${more.length})</summary><div class="av-options">${more.map(travelCard).join('')}</div></details>` : '') + '</div>');
    }
    if (t.situation?.kind === 'gate') html.push('<div class="av-note av-dim">Eine Reise zum Tor ist keine Zustimmung zum Eintritt oder zur Gebühr; das Tor fragt beim Eintreten.</div>');
    return { hidden: false, count: String(t.options.filter((o) => !o.disabled).length), html: html.join('') };
}

/** Everything the place-related UI derives for the player from (state, content). */
export function uiSnapshot(s, { manual = {}, campaign = 'camp-A' } = {}) {
    const out = {};
    const safe = (k, fn) => { try { out[k] = fn(); } catch (e) { out[k] = { THREW: String(e?.message || e) }; } };
    let t = null;
    safe('travel', () => { t = T.travelOptions(s, content); return t; });
    safe('travelPane', () => travelPaneHtml(s, t));
    safe('stealth', () => t.options.map((o) => [o.key, T.stealthOf(o)]));
    safe('go', () => Object.keys(s.places || {}).map((id) => [id, T.travelById(s, content, id)?.key || null]).filter(([, k]) => k));
    safe('blocked', () => T.travelBlocked(s));
    let m = null;
    safe('map', () => { m = M.dungeonMapModel(s, content); return m; });
    safe('mapHtml', () => (m ? MS.dungeonMapHtml(m) : null));
    safe('mapLines', () => M.mapLines(m));
    safe('background', () => B.backgroundCandidates(s, content, { manual, campaign }));
    safe('present', () => { const p = P.presentModel(s, content); return { ground: p.ground, features: p.features, people: p.people }; });
    safe('presentHtml', () => H.presentHtml(P.presentModel(s, content)));
    safe('status', () => ST.statusModel(s, content));
    safe('statusHtml', () => H.statusHtml(ST.statusModel(s, content)));
    safe('quests', () => P.questsModel(s, content));
    safe('questsHtml', () => H.questsHtml(P.questsModel(s, content), { travelTo: (id) => T.travelById(s, content, id), board: P.boardHere(s) }));
    safe('rest', () => RS.restPlaceLine(s, content));
    safe('tabs', () => H.tabStates(s, content, { travel: t.options.filter((o) => !o.disabled).length, travelBlocked: t.blocked || null, map: !!(s?.scene?.at && D.dungeonOf(s, s.scene.at)) }));
    return out;
}
export const ser = (x) => JSON.stringify(x, (k, v) => (v === undefined ? '__undef__' : v));

/** A small differ: the paths at which two JSON values differ. */
export function diffPaths(a, b, at = '', out = [], limit = 30) {
    if (out.length >= limit) return out;
    if (ser(a) === ser(b)) return out;
    const isO = (x) => x && typeof x === 'object';
    if (!isO(a) || !isO(b) || Array.isArray(a) !== Array.isArray(b)) {
        const cut = (x) => { const t = typeof x === 'string' ? x : ser(x); return t && t.length > 400 ? firstDiff(a, b, x) : t; };
        out.push(`${at || '(root)'}: ${cut(a)}  =>  ${cut(b)}`);
        return out;
    }
    const keys = new Set([...Object.keys(a), ...Object.keys(b)]);
    for (const k of keys) diffPaths(a[k], b[k], at ? `${at}.${k}` : k, out, limit);
    return out;
}
function firstDiff(a, b, x) {
    const A = typeof a === 'string' ? a : ser(a), Bs = typeof b === 'string' ? b : ser(b), X = typeof x === 'string' ? x : ser(x);
    let i = 0; while (i < A.length && i < Bs.length && A[i] === Bs[i]) i++;
    return `…${X.slice(Math.max(0, i - 120), i + 220)}…`;
}
/** Compare the UI of a state with the UI after a hidden-only mutation. Returns the list of visible differences. */
export function differential(s, mutate, opts) {
    const before = uiSnapshot(s, opts);
    const t = structuredClone(s);
    const note = mutate(t);
    if (note === false) return { skipped: true };
    const after = uiSnapshot(t, opts);
    return { diffs: diffPaths(before, after), note };
}
