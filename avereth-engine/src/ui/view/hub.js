// E3 (UI masterplan §6.4, D1 Layout A): the central action area above the input: a permanent status bar, one tab row
// and at most one open pane. The existing panels (Wege & Ziele, Rasten, Party, Handel) become panes as the very same
// DOM nodes with their ids and their own logic; Aufträge, Anwesende, Inventar and Charakter are display panes with the
// existing actions. Opening, reading, choosing a tab and closing change nothing in the game and call nothing (§4 rule 4);
// every action goes through the composer's one send path. In a fight its controls stay in the last fight message (F3).
import { esc, meter, badge, button, heading, note, empty, disclosure, card } from './components.js';
import { statusModel } from '../model/status.js';
import { questsModel, presentModel, inventoryModel, sheetModel, boardHere } from '../model/panes.js';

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

/**
 * E6: the contracts with their actions (action catalog §3.1): "Abgeben" sends at once in a hall when ready, else it is
 * shown closed with its reason (and "Zur Halle" outside one); "Aufgeben…" asks again in the same row (D3); "Gildenbrett
 * lesen" in a hall. `confirm`: the id whose giving up waits for the second step.
 */
export function questsHtml(list, { travelTo = () => null, board = false, confirm = null } = {}) {
    const head = board ? `<div class="av-row">${button('Gildenbrett lesen', { kind: 'small', data: { 'av-board': '1' } })}</div>` : '';
    if (!list.length) return head + empty('Keine angenommenen Aufträge.');
    const actions = (q) => {
        const out = [];
        if (q.turnIn) out.push(q.turnIn.ok ? button(`Abgeben${Number.isInteger(q.reward) ? ` (${q.reward} cp)` : ''}`, { kind: 'primary', data: { 'av-turnin': q.id } })
            : button('Abgeben', { kind: 'small', disabled: q.turnIn.reason }));
        if (q.hall && travelTo(q.hall)) out.push(button(`Zur Halle: ${q.hallName}`, { kind: 'small', data: { 'av-travel-to': q.hall } }));
        if (q.target && travelTo(q.target)) out.push(button(`Zum Ziel: ${q.targetName}`, { kind: 'small', data: { 'av-travel-to': q.target } }));
        if (q.abandon) out.push(confirm === q.id
            ? `<span class="av-confirm" role="group" aria-label="Aufgeben bestätigen"><span>${esc(q.abandon.guild ? (q.abandon.desk ? 'Wirklich aufgeben? Keine Auszahlung; der Schein geht an die Gilde zurück.' : 'Wirklich aufgeben? Keine Auszahlung; der Schein bleibt bei ihm, bis er ihn in einer Halle zurückgibt.') : 'Wirklich aufgeben? Keine Belohnung.')}</span> `
                + `${button('Ja, aufgeben', { kind: 'danger', data: { 'av-abandon-yes': q.id } })} ${button('Abbrechen', { kind: 'small', data: { 'av-abandon-no': q.id } })}</span>`
            : button('Aufgeben…', { kind: 'small', data: { 'av-abandon': q.id } }));
        return out.join(' ');
    };
    return head + `<div class="av-cards">${list.map((q) => card({ title: q.title, cls: q.ready ? 'av-card-ready' : '',
        badges: [q.ready ? badge('bereit', 'gold') : badge(q.status === 'active' ? 'aktiv' : 'angeboten', q.status === 'active' ? 'good' : 'dim')],
        meta: [q.rank, Number.isInteger(q.reward) ? `${q.reward} cp` : null].filter(Boolean).join(' · '),
        body: `${q.goal ? `<p>${esc(q.goal)}</p>` : ''}${q.readyText ? `<p class="av-dim">${esc(q.readyText)}</p>` : ''}${q.turnIn && !q.turnIn.ok ? `<p class="av-why">${esc(q.turnIn.reason)}</p>` : ''}`,
        actions: actions(q) })).join('')}</div>`
        + note('Abgeben und Aufgeben sind Spielzüge mit Erzählung; die Engine prüft Nachweis und Ort beim Senden erneut.');
}

export function presentHtml(m) {
    const people = m.people.length ? `<div class="av-cards av-cards-people">${m.people.map((x) => card({ title: x.label,
        badges: [x.dead ? badge('tot', 'dim') : x.hostile ? badge('feindlich', 'bad') : '', x.party ? badge(x.party === 'wait' ? 'wartet' : 'folgt', 'good') : ''].filter(Boolean),
        meta: [x.role, x.band, x.awareness && x.awareness !== 'unknown' ? `Wahrnehmung: ${x.awareness}` : null].filter(Boolean).join(' · ') })).join('')}</div>` : empty('Außer Alaric ist niemand hier.');
    // E7 (F2): a free object is taken at once (system action); a ware on sale is bought in the trade pane
    const ground = m.ground.length ? heading('Am Boden', m.ground.length) + `<ul class="av-list">${m.ground.map((o) => `<li>${esc(o.name)}${o.qty > 1 ? ` ×${o.qty}` : ''}${o.unit ? ` ${esc(o.unit)}` : ''} `
        + `${o.take ? button('Aufheben', { kind: 'small', data: { 'av-take': o.id } }) : o.sale ? '<small class="av-dim">Ware: über den Handel kaufen</small>' : ''}</li>`).join('')}</ul>` : '';
    const features = m.features.length ? heading('Bekannt hier', m.features.length) + `<ul class="av-list">${m.features.map((f) => `<li>${esc(f.name)} <small class="av-dim">${esc(f.status)}</small></li>`).join('')}</ul>` : '';
    return heading('Personen und Kreaturen', m.people.length) + people + ground + features;
}

/**
 * E7 (action catalog §3.2, F2, D3): the inventory with its actions. `pending`: the one row waiting for its second step
 * ({kind:'drop'|'give', id}): dropping a contract's piece is asked again; giving names the person here (and how many).
 */
export function inventoryHtml(m, { pending = null } = {}) {
    const worn = m.worn.length ? `<div class="av-equipped">${m.worn.map((w) => `<span class="av-chip av-chip-gold">${esc(w.slot)}: ${esc(w.name)}`
        + `${w.unequip ? ` ${button('Ablegen', { kind: 'small', data: { 'av-unequip': w.slot }, aria: `${w.name} ablegen` })}` : ''}</span>`).join('')}</div>` : '';
    const row = (i) => {
        if (pending?.id === i.id && pending.kind === 'drop') return `<span class="av-confirm" role="group" aria-label="Fallen lassen bestätigen"><span>${esc(`${i.name} gehört zu einem Auftrag. Wirklich hier liegen lassen?`)}</span> `
            + `${button('Ja, fallen lassen', { kind: 'danger', data: { 'av-drop-yes': i.id } })} ${button('Abbrechen', { kind: 'small', data: { 'av-cancel': i.id } })}</span>`;
        if (pending?.id === i.id && pending.kind === 'give') return `<span class="av-confirm" role="group" aria-label="Übergabe bestätigen"><label>an <select data-av-give-to="${esc(i.id)}">${m.people.map((p) => `<option value="${esc(p.id)}">${esc(p.label)}</option>`).join('')}</select></label>`
            + `${i.units > 1 ? ` <label>Menge <input type="number" min="1" max="${i.units}" value="1" data-av-give-qty="${esc(i.id)}"></label>` : ''}`
            + ` <span>Geht sofort in ihren Besitz über.</span> ${button('Übergeben', { kind: 'danger', data: { 'av-give-yes': i.id } })} ${button('Abbrechen', { kind: 'small', data: { 'av-cancel': i.id } })}</span>`;
        const acts = [
            i.useAs === 'system' ? button('Benutzen', { kind: 'small', data: { 'av-use-now': i.id }, title: 'sofort, ohne Erzählung' }) : '',
            i.useAs === 'turn' ? button('Benutzen…', { kind: 'small', data: { 'av-use-turn': i.id }, title: 'als Spielzug mit Erzählung' }) : '',
            i.equippable ? button('Ausrüsten', { kind: 'small', data: { 'av-equip': i.id } }) : '',
            i.drop ? button('Fallen lassen', { kind: 'small', data: { [i.quest ? 'av-drop-ask' : 'av-drop']: i.id } }) : '',
            i.give ? button('Geben…', { kind: 'small', data: { 'av-give': i.id } }) : '',
        ].filter(Boolean).join(' ');
        return acts;
    };
    const groups = m.groups.map((g) => heading(g.label, g.items.length) + `<ul class="av-list">${g.items.map((i) => `<li>${esc(i.name)}${i.units > 1 ? ` ×${i.units}` : ''}${i.quest ? ' <span class="av-tag av-tag-auftrag">Auftrag</span>' : ''}`
        + ` ${row(i)}${i.compare ? disclosure('Vergleich', `<div class="av-dim">${esc(i.compare)}</div>`) : ''}</li>`).join('')}</ul>`).join('');
    return heading('Ausgerüstet') + (worn || empty('Nichts ausgerüstet.')) + (groups || empty('Er trägt nichts weiter bei sich.'))
        + (m.calm === false ? note('Im Kampf handelt die Kampfsteuerung der letzten Kampfnachricht.') : '');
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
    let confirming = null; // E6: the contract whose giving up waits for its second step (D3), per pane drawing
    let pending = null;    // E7: the inventory row waiting for its second step ({kind: 'drop'|'give', id})
    host.addEventListener('click', (e) => {
        const hit = (k) => e.target.closest(`[data-${k}]`);
        const to = hit('av-travel-to'), use = hit('av-use'), equip = hit('av-equip');
        const board = hit('av-board'), turnIn = hit('av-turnin'), ask = hit('av-abandon'), yes = hit('av-abandon-yes'), no = hit('av-abandon-no');
        const useNow = hit('av-use-now'), useTurn = hit('av-use-turn'), unequip = hit('av-unequip'), take = hit('av-take');
        const drop = hit('av-drop'), dropAsk = hit('av-drop-ask'), dropYes = hit('av-drop-yes'), give = hit('av-give'), giveYes = hit('av-give-yes'), cancel = hit('av-cancel');
        const again = (k, sel) => { drawPane(k); host.querySelector(sel)?.focus(); };
        if (to) { e.preventDefault(); actions.travel(to.dataset.avTravelTo); }
        else if (use) { e.preventDefault(); actions.use(use.dataset.avUse); }
        else if (equip) { e.preventDefault(); actions.equip(equip.dataset.avEquip); }
        else if (board) { e.preventDefault(); actions.board?.(); }
        else if (turnIn) { e.preventDefault(); actions.turnIn?.(turnIn.dataset.avTurnin); }
        else if (ask) { e.preventDefault(); confirming = ask.dataset.avAbandon; again('quests', '[data-av-abandon-no]'); }
        else if (no) { e.preventDefault(); confirming = null; again('quests', `[data-av-abandon="${CSS.escape(no.dataset.avAbandonNo)}"]`); }
        else if (yes) { e.preventDefault(); const id = yes.dataset.avAbandonYes; confirming = null; drawPane('quests'); actions.abandon?.(id); }
        else if (useNow) { e.preventDefault(); actions.useNow?.(useNow.dataset.avUseNow); }
        else if (useTurn) { e.preventDefault(); actions.useTurn?.(useTurn.dataset.avUseTurn); }
        else if (unequip) { e.preventDefault(); actions.unequip?.(unequip.dataset.avUnequip); }
        else if (take) { e.preventDefault(); actions.take?.(take.dataset.avTake); }
        else if (drop) { e.preventDefault(); actions.drop?.(drop.dataset.avDrop); }
        else if (dropAsk) { e.preventDefault(); pending = { kind: 'drop', id: dropAsk.dataset.avDropAsk }; again('inventory', '[data-av-cancel]'); }
        else if (dropYes) { e.preventDefault(); const id = dropYes.dataset.avDropYes; pending = null; drawPane('inventory'); actions.drop?.(id); }
        else if (give) { e.preventDefault(); pending = { kind: 'give', id: give.dataset.avGive }; again('inventory', '[data-av-give-to]'); }
        else if (giveYes) {
            e.preventDefault();
            const id = giveYes.dataset.avGiveYes, sel = host.querySelector(`[data-av-give-to="${CSS.escape(id)}"]`), n = host.querySelector(`[data-av-give-qty="${CSS.escape(id)}"]`);
            const qty = n ? Number(n.value) : null;
            pending = null; drawPane('inventory');
            actions.give?.(id, sel?.value, Number.isInteger(qty) && qty > 1 ? qty : null);
        }
        else if (cancel) { e.preventDefault(); const id = cancel.dataset.avCancel; pending = null; drawPane('inventory'); host.querySelector(`[data-av-drop-ask="${CSS.escape(id)}"], [data-av-give="${CSS.escape(id)}"]`)?.focus(); }
    });
    function drawPane(key) {
        const pane = made[key] && paneOf(key);
        if (!pane || !pane.open) return;
        const s = state(), body = pane.querySelector('.av-pane-body');
        if (!s?.entities?.pc?.sheet) { body.innerHTML = empty('Noch kein Charakter.'); return; }
        if (key === 'quests') {
            const list = questsModel(s, content());
            if (confirming && !list.some((q) => q.id === confirming && q.abandon)) confirming = null;
            body.innerHTML = questsHtml(list, { travelTo: actions.travelOption, board: boardHere(s), confirm: confirming });
        }
        else if (key === 'present') body.innerHTML = presentHtml(presentModel(s, content()));
        else if (key === 'inventory') {
            const m = inventoryModel(s, content(), { usable: actions.usable() });
            if (pending && !m.groups.some((g) => g.items.some((i) => i.id === pending.id && (pending.kind === 'drop' ? i.drop : i.give)))) pending = null;
            body.innerHTML = inventoryHtml(m, { pending });
        }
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
    function reset() { active = null; confirming = null; pending = null; for (const p of host.querySelectorAll('.av-pane')) p.open = false; mark(); }
    return { refresh, reset, select, close, active: () => active };
}
