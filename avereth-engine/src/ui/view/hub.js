// E3 (UI masterplan §6.4, D1 Layout A): the central action area above the input: a permanent status bar, one tab row
// and at most one open pane. The existing panels (Wege & Ziele, Rasten, Party, Handel) become panes as the very same
// DOM nodes with their ids and their own logic; Aufträge, Anwesende, Inventar and Charakter are display panes with the
// existing actions. Opening, reading, choosing a tab and closing change nothing in the game and call nothing (§4 rule 4);
// every action goes through the composer's one send path. In a fight its controls stay in the last fight message (F3).
import { esc, meter, badge, button, heading, note, empty, disclosure, card } from './components.js';
import { statusModel } from '../model/status.js';
import { questsModel, presentModel, inventoryModel, sheetModel } from '../model/panes.js';

export const TABS = [
    { key: 'travel', label: 'Wege & Ziele', icon: '➶', pane: 'avereth-travel' },
    { key: 'quests', label: 'Aufträge', icon: '✉', pane: 'avereth-quests' },
    { key: 'present', label: 'Anwesende', icon: '☉', pane: 'avereth-present' },
    { key: 'inventory', label: 'Inventar', icon: '⚱', pane: 'avereth-inventory' },
    { key: 'party', label: 'Party', icon: '⚑', pane: 'avereth-party-panel' },
    { key: 'trade', label: 'Handel', icon: '⚖', pane: 'avereth-trade' },
    { key: 'rest', label: 'Rasten', icon: '☾', pane: 'avereth-rest' },
    { key: 'map', label: 'Karte', icon: '⌖', pane: 'avereth-map' },
    { key: 'sheet', label: 'Charakter', icon: '✦', pane: 'avereth-sheet' },
];
const FIGHT_CLOSED = new Set(['travel', 'quests', 'trade', 'rest']);

/** The status bar as HTML (pure; tested against archived states). */
export function statusHtml(m) {
    if (!m) return '';
    const hints = [m.freePoints ? `${m.freePoints} freie Attributpunkte` : '', m.offers ? `${m.offers} offene${m.offers === 1 ? 's' : ''} Angebot${m.offers === 1 ? '' : 'e'}` : ''].filter(Boolean);
    const party = m.party.map((p) => `<span class="av-mark${p.here ? '' : ' av-off'}" title="${esc(p.mode === 'wait' ? 'wartet' : p.here ? 'folgt' : 'nicht hier')}">${esc(p.label)}${p.hp !== null ? ` <small>${p.hp}/${p.max}</small>` : ''}</span>`).join('');
    return `<div class="av-status${m.dead ? ' av-dead' : ''}">`
        + `<div class="av-status-id"><span class="av-status-name">${esc(m.name)}</span><span class="av-status-meta">Stufe ${esc(m.level)} · ${esc(m.cls)} · Rang ${esc(m.power)}${m.guild ? ` · Gilde ${esc(m.guild)}` : ''}${m.combat ? ' · <b class="av-fight">Kampf läuft</b>' : ''}</span></div>`
        + `<div class="av-status-bars">${meter('hp', m.hp.v, m.hp.max)}${meter('mp', m.mp.v, m.mp.max)}${meter('sta', m.sta.v, m.sta.max)}${meter('xp', m.xp.v, m.xp.max)}</div>`
        + `<div class="av-status-world"><span class="av-coin">${esc(m.coin)}</span><span>${esc(m.place)}${m.town ? ` · ${esc(m.town)}` : ''}</span><span>${esc(m.clock)} · ${esc(m.dayPart)}</span></div>`
        + `${hints.length || party ? `<div class="av-status-extra">${hints.map((h) => `<span class="av-attn">${esc(h)}</span>`).join('')}${party ? `<span class="av-party-marks">${party}</span>` : ''}</div>` : ''}`
        + '</div>';
}

/** Which tab is there, which is closed and why, its count and attention mark (the situation of this state). */
export function tabStates(s, content, { generating = false, trade = 0, travel = 0, partyShown = false, map = false, restOk = true } = {}) {
    const fight = !!s?.encounter;
    const q = s?.meta?.started ? questsModel(s, content) : [];
    const p = s?.meta?.started ? presentModel(s, content) : { people: [], ground: [] };
    const inv = s?.entities?.pc?.sheet ? inventoryModel(s, content) : { count: 0 };
    const sh = s?.entities?.pc?.sheet;
    const members = Object.values(s?.party?.members || {}).filter((m) => m.mode !== 'left').length;
    const out = {
        travel: { shown: true, count: travel },
        quests: { shown: true, count: q.length, attn: q.some((x) => x.ready) },
        present: { shown: true, count: p.people.length + p.ground.length },
        inventory: { shown: true, count: inv.count },
        party: { shown: partyShown, count: members },
        trade: { shown: trade > 0, count: trade },
        rest: { shown: true, ...(restOk ? {} : { disabled: 'Jetzt keine Rast möglich.' }) },
        map: { shown: !!map },
        sheet: { shown: true, attn: !!(sh?.free_points) || (s?.decisions || []).some((d) => ['passive', 'skill', 'class'].includes(d.kind)) },
    };
    for (const [k, t] of Object.entries(out)) if (fight && FIGHT_CLOSED.has(k)) t.disabled = 'Nicht während eines Kampfes.';
    if (s?.mode === 'creation') for (const t of Object.values(out)) t.disabled = 'Charaktererstellung läuft.';
    if (generating) for (const t of Object.values(out)) t.busy = true; // readable; the actions inside stay locked
    return out;
}

export function questsHtml(list, { travelTo = () => null } = {}) {
    if (!list.length) return empty('Keine angenommenen Aufträge.');
    return `<div class="av-cards">${list.map((q) => card({ title: q.title, cls: q.ready ? 'av-card-ready' : '',
        badges: [q.ready ? badge('bereit', 'gold') : badge(q.status === 'active' ? 'aktiv' : 'angeboten', q.status === 'active' ? 'good' : 'dim')],
        meta: [q.rank, Number.isInteger(q.reward) ? `${q.reward} cp` : null].filter(Boolean).join(' · '),
        body: `${q.goal ? `<p>${esc(q.goal)}</p>` : ''}${q.readyText ? `<p class="av-dim">${esc(q.readyText)}</p>` : ''}`,
        actions: q.target && travelTo(q.target) ? button(`Zum Ziel: ${q.targetName}`, { kind: 'small', data: { 'av-travel-to': q.target } }) : '' })).join('')}</div>`
        + note('Abgeben wird in einer Gildenhalle; die Engine prüft den Nachweis.');
}

export function presentHtml(m) {
    const people = m.people.length ? `<div class="av-cards av-cards-people">${m.people.map((x) => card({ title: x.label,
        badges: [x.dead ? badge('tot', 'dim') : x.hostile ? badge('feindlich', 'bad') : '', x.party ? badge(x.party === 'wait' ? 'wartet' : 'folgt', 'good') : ''].filter(Boolean),
        meta: [x.role, x.band, x.awareness && x.awareness !== 'unknown' ? `Wahrnehmung: ${x.awareness}` : null].filter(Boolean).join(' · ') })).join('')}</div>` : empty('Außer Alaric ist niemand hier.');
    const ground = m.ground.length ? heading('Am Boden', m.ground.length) + `<ul class="av-list">${m.ground.map((o) => `<li>${esc(o.name)}${o.qty > 1 ? ` ×${o.qty}` : ''}${o.unit ? ` ${esc(o.unit)}` : ''} `
        + `<button type="button" class="avereth-draft av-btn av-btn-small" data-avereth-draft="${esc(`I take "${o.name}"${m.ground.some((x) => x !== o && x.name === o.name) ? ` (object ${o.id})` : ''} from the ground.`)}">Aufheben…</button></li>`).join('')}</ul>` : '';
    const features = m.features.length ? heading('Bekannt hier', m.features.length) + `<ul class="av-list">${m.features.map((f) => `<li>${esc(f.name)} <small class="av-dim">${esc(f.status)}</small></li>`).join('')}</ul>` : '';
    return heading('Personen und Kreaturen', m.people.length) + people + ground + features;
}

export function inventoryHtml(m) {
    const worn = m.worn.length ? `<div class="av-equipped">${m.worn.map((w) => `<span class="av-chip av-chip-gold">${esc(w.slot)}: ${esc(w.name)}</span>`).join('')}</div>` : '';
    const groups = m.groups.map((g) => heading(g.label, g.items.length) + `<ul class="av-list">${g.items.map((i) => `<li>${esc(i.name)}${i.units > 1 ? ` ×${i.units}` : ''}${i.quest ? ' <span class="av-tag av-tag-auftrag">Auftrag</span>' : ''}`
        + `${i.usable ? ` ${button('Benutzen', { kind: 'small', data: { 'av-use': i.id } })}` : ''}${i.equippable ? ` ${button('Ausrüsten', { kind: 'small', data: { 'av-equip': i.id } })}` : ''}`
        + `${i.compare ? disclosure('Vergleich', `<div class="av-dim">${esc(i.compare)}</div>`) : ''}</li>`).join('')}</ul>`).join('');
    return heading('Ausgerüstet') + (worn || empty('Nichts ausgerüstet.')) + (groups || empty('Er trägt nichts weiter bei sich.'));
}

export function sheetHtml(m) {
    return `<dl class="av-sheet">${m.rows.map((r) => `<dt>${esc(r.label)}</dt><dd>${esc(r.value).replaceAll('\n', '<br>')}</dd>`).join('')}</dl>`
        + (m.freePoints ? note(`${m.freePoints} freie Attributpunkte – verteilen mit #assign (z. B. #assign INT 2 WIL 1).`) : '');
}

/**
 * Install the hub into the composer box. panes: the existing details elements by tab key; actions: what a click on a
 * display pane's button does (all through the composer: travel(id), use(id), equip(id)).
 */
export function installHub(box, { state, content, generating, panes, counts, actions, tell }) {
    const bar = document.createElement('div'); bar.id = 'avereth-statusbar'; bar.className = 'av-statusbar';
    const tabs = document.createElement('div'); tabs.id = 'avereth-tabs'; tabs.className = 'av-tabs'; tabs.setAttribute('role', 'tablist'); tabs.setAttribute('aria-label', 'Aktionsbereich');
    const reason = document.createElement('div'); reason.className = 'av-tabs-why av-dim'; reason.setAttribute('role', 'status');
    const host = document.createElement('div'); host.id = 'avereth-panes'; host.className = 'av-panes';
    box.prepend(bar, tabs, reason, host);
    const made = {};
    for (const t of TABS) {
        let pane = panes[t.key] || document.getElementById(t.pane);
        if (!pane) { pane = document.createElement('details'); pane.id = t.pane; pane.className = 'avereth-shop av-pane'; pane.innerHTML = `<summary>${esc(t.label)}</summary><div class="av-pane-body"></div>`; made[t.key] = pane; }
        pane.classList.add('av-pane');
        pane.dataset.avTab = t.key;
        pane.setAttribute('role', 'tabpanel');
        pane.setAttribute('aria-labelledby', `avereth-tab-${t.key}`);
        host.append(pane);
        pane.open = false;
        const b = document.createElement('button');
        b.type = 'button'; b.id = `avereth-tab-${t.key}`; b.className = 'av-tab'; b.dataset.avTab = t.key;
        b.setAttribute('role', 'tab'); b.setAttribute('aria-controls', t.pane); b.setAttribute('aria-selected', 'false'); b.tabIndex = -1;
        b.innerHTML = `<span class="av-tab-icon" aria-hidden="true">${t.icon}</span><span class="av-tab-label">${esc(t.label)}</span><small class="av-tab-count"></small>`;
        tabs.append(b);
        // a pane opened by its own code (#party, a smoke, a link) is the one open pane; one closed by its code is closed
        pane.addEventListener('toggle', () => { if (pane.open) select(t.key, { fromPane: true }); else if (active === t.key) { active = null; mark(); } });
    }
    let active = null, last = null;
    const paneOf = (k) => host.querySelector(`[data-av-tab="${k}"]`);
    const tabOf = (k) => tabs.querySelector(`[data-av-tab="${k}"]`);
    function mark() {
        for (const b of tabs.querySelectorAll('.av-tab')) {
            const on = b.dataset.avTab === active;
            b.setAttribute('aria-selected', String(on)); b.classList.toggle('av-tab-active', on);
            b.tabIndex = on || (!active && b === tabs.querySelector('.av-tab:not([hidden]):not(:disabled)')) ? 0 : -1;
        }
    }
    function select(key, { fromPane = false } = {}) {
        const t = last?.[key];
        if (!t?.shown || t.disabled) { if (fromPane) paneOf(key).open = false; return; }
        active = key;
        for (const p of host.querySelectorAll('.av-pane')) if (p.dataset.avTab !== key && p.open) p.open = false;
        const pane = paneOf(key);
        if (!pane.open) pane.open = true;
        drawPane(key);
        mark();
    }
    function close() { if (!active) return; const k = active; active = null; paneOf(k).open = false; mark(); tabOf(k)?.focus(); }
    tabs.addEventListener('click', (e) => {
        const b = e.target.closest('.av-tab'); if (!b || b.disabled) return;
        if (active === b.dataset.avTab) close(); else select(b.dataset.avTab);
    });
    tabs.addEventListener('keydown', (e) => {
        const list = [...tabs.querySelectorAll('.av-tab:not([hidden]):not(:disabled)')];
        const i = list.indexOf(document.activeElement);
        if (i < 0) return;
        const go = e.key === 'ArrowRight' ? list[(i + 1) % list.length] : e.key === 'ArrowLeft' ? list[(i - 1 + list.length) % list.length] : e.key === 'Home' ? list[0] : e.key === 'End' ? list.at(-1) : null;
        if (go) { e.preventDefault(); go.focus(); }
        if (e.key === 'Escape') { e.preventDefault(); close(); }
    });
    box.addEventListener('keydown', (e) => { if (e.key === 'Escape' && active && host.contains(e.target)) { e.preventDefault(); close(); } });
    host.addEventListener('click', (e) => {
        const to = e.target.closest('[data-av-travel-to]'), use = e.target.closest('[data-av-use]'), equip = e.target.closest('[data-av-equip]');
        if (to) { e.preventDefault(); actions.travel(to.dataset.avTravelTo); }
        else if (use) { e.preventDefault(); actions.use(use.dataset.avUse); }
        else if (equip) { e.preventDefault(); actions.equip(equip.dataset.avEquip); }
    });
    function drawPane(key) {
        const pane = made[key] && paneOf(key);
        if (!pane || !pane.open) return;
        const s = state(), body = pane.querySelector('.av-pane-body');
        if (!s?.entities?.pc?.sheet) { body.innerHTML = empty('Noch kein Charakter.'); return; }
        if (key === 'quests') body.innerHTML = questsHtml(questsModel(s, content()), { travelTo: actions.travelOption });
        else if (key === 'present') body.innerHTML = presentHtml(presentModel(s, content()));
        else if (key === 'inventory') body.innerHTML = inventoryHtml(inventoryModel(s, content(), { usable: actions.usable() }));
        else if (key === 'sheet') body.innerHTML = sheetHtml(sheetModel(s, content()));
        else if (key === 'map') body.innerHTML = actions.map ? actions.map(s) : empty('Keine Karte hier.');
    }
    function refresh() {
        const s = state();
        bar.innerHTML = statusHtml(s?.meta?.started ? statusModel(s, content()) : null);
        last = tabStates(s, content(), { generating: generating(), ...counts(s) });
        for (const t of TABS) {
            const st = last[t.key], b = tabOf(t.key), pane = paneOf(t.key);
            b.hidden = !st.shown; pane.hidden = !st.shown;
            b.disabled = !!st.disabled;
            b.title = st.disabled || '';
            b.classList.toggle('av-tab-attn', !!st.attn);
            b.querySelector('.av-tab-count').textContent = Number.isInteger(st.count) && st.count > 0 ? String(st.count) : '';
            if ((!st.shown || st.disabled) && active === t.key) { active = null; pane.open = false; }
        }
        const closed = TABS.filter((t) => last[t.key].shown && last[t.key].disabled);
        reason.textContent = closed.length ? `${closed.map((t) => t.label).join(', ')}: ${closed[0] && last[closed[0].key].disabled}` : '';
        if (active) drawPane(active);
        mark();
    }
    function reset() { active = null; for (const p of host.querySelectorAll('.av-pane')) p.open = false; mark(); }
    return { refresh, reset, select, close, active: () => active };
}
