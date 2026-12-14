import { esc } from '../view/components.js';
import { statusModel } from '../model/status.js';
import { growthModel } from '../model/growth.js';
import { sheetModel, inventoryModel, presentModel } from '../model/panes.js';
import { pointPreview } from '../../commands.js';
import { journal, storyPages, personIndex } from './books-model.js';
import { heroBook } from './books-hero.js';
import { packBook, peopleBook, partyBook, chronicleBook } from './books-world.js';

// Internal indices instead of engine IDs in data attributes and select values.
// All selections and previews belong to this mount and expire with its revision.
export function mountBook(container, api) {
    const { state: s, content: c, book } = api;
    const root = document.createElement('div');
    root.className = 'avs-books';
    container.replaceChildren(root);
    const pc = statusModel(s, c);
    if (!pc || pc.creation) {
        root.textContent = 'Das Buch öffnet sich nach der Charaktererstellung.';
        return;
    }
    const ui = { tab: '', search: '', offset: 0, selected: null, qty: 1, picks: {}, invites: new Set() };
    let closed = false, inFlight = false, answer = null, handlers = [];
    const locked = api.blocked || pc.dead;
    const entries = ['people', 'chronicle'].includes(book) ? journal(s, c) : [];
    const model = {};
    if (['character', 'growth'].includes(book)) {
        model.growth = growthModel(s, c);
        model.sheet = sheetModel(s, c);
        ui.tab = book === 'growth' ? (model.growth.offers.length && !model.growth.free ? 'offers' : 'stats') : 'hero';
    }
    if (book === 'inventory') {
        model.inventory = inventoryModel(s, c);
        model.present = presentModel(s, c);
        ui.receiver = Math.max(0, model.inventory.people.findIndex(p => p.id === api.focus));
    }
    if (book === 'people') {
        model.people = personIndex(s, c, entries);
        ui.selected = model.people.find(p => p.id === api.focus);
        ui.tab = ui.selected?.remembered || !model.people.some(p => !p.remembered) ? 'known' : 'here';
    }
    if (book === 'chronicle') model.pages = storyPages(api.chat);

    function on(fn) { return handlers.push(fn) - 1; }
    function button(text, fn, { style = '', disabled, label, html, current, key } = {}) {
        return `<button type="button" class="${style}" data-bclick="${on(fn)}"${disabled ? ' disabled' : ''}
            ${key ? `data-bkey="${esc(key)}"` : ''} ${label ? `aria-label="${esc(label)}"` : ''}
            ${current == null ? '' : `aria-pressed="${!!current}"`}>${html ?? esc(text)}</button>`;
    }
    function select(label, rows, value, fn) {
        return `<label class="bb-field">${esc(label)}<select data-bchange="${on(el => fn(el.selectedIndex))}">
            ${rows.map((r, i) => `<option value="${i}"${i === value ? ' selected' : ''}>${esc(r)}</option>`).join('')}</select></label>`;
    }
    function issue(method, ...args) {
        if (closed || locked || inFlight) return;
        inFlight = true;
        // The shared composer owns revision checks, draft protection and sending.
        const result = api[method](...args);
        if (result === false) inFlight = false;
    }
    const action = (...args) => issue('action', ...args);
    const command = text => issue('command', text);
    const act = (text, fn, style = '', disabled = false) => button(text, fn, { style, disabled: locked || disabled });
    function ask(question, yes, fn) {
        if (locked || answer || closed) return;
        const oldFocus = document.activeElement;
        const layer = document.createElement('div');
        layer.className = 'bb-shade';
        layer.setAttribute('role', 'alertdialog');
        layer.setAttribute('aria-label', question);
        layer.innerHTML = `<section><p>${esc(question)}</p><div class="bb-row"><button type="button">Abbrechen</button>
            <button type="button" class="bb-highlight">${esc(yes)}</button></div></section>`;
        const [cancel, confirm] = layer.querySelectorAll('button');
        const page = root.firstElementChild;
        page.inert = true;
        root.append(layer);
        answer = () => { answer = null; layer.remove(); page.inert = false; oldFocus?.focus(); };
        cancel.onclick = () => answer?.();
        confirm.onclick = e => { if (!answer || e.detail > 1) return; answer(); fn(); };
        cancel.focus();
    }
    function tabs(rows) {
        if (!ui.tab) ui.tab = rows[0][0];
        return `<nav class="bb-tabs" aria-label="Kapitel">${rows.map(([key, text]) => button(text, () => {
            Object.assign(ui, { tab: key, selected: null, offset: 0, search: '', qty: 1 });
            render('tab-' + key, true);
        }, { current: ui.tab === key, key: 'tab-' + key })).join('')}</nav>`;
    }
    function split(index, detail, style = '') {
        return `<div class="bb-spread ${style}"><div class="bb-index" tabindex="0">${index}</div>
            <div class="bb-leaf" tabindex="0">${detail}</div></div>`;
    }
    const note = text => text ? `<p class="bb-note">${esc(text)}</p>` : '';
    const title = (over, text) => `<div class="bb-eyebrow">${esc(over)}</div><h3>${esc(text)}</h3>`;
    const seal = person => `<div class="bb-seal" aria-hidden="true">${api.art(person)}</div>`;
    // Keep only a page of buttons even in a long campaign. Search the entire source.
    function browse(rows, name, subtitle, detail, { heading = '', empty = 'Keine Einträge.', terms = name } = {}) {
        const needle = ui.search.trim().toLocaleLowerCase();
        const matches = needle ? rows.filter(r => terms(r).toLocaleLowerCase().includes(needle)) : rows;
        const size = 24;
        if (ui.selected && matches.includes(ui.selected)) ui.offset = Math.floor(matches.indexOf(ui.selected) / size) * size;
        if (ui.offset >= matches.length) ui.offset = 0;
        const page = matches.slice(ui.offset, ui.offset + size);
        if (!page.includes(ui.selected)) Object.assign(ui, { selected: page[0], tactic: 0, replacement: 0, qty: 1 });
        const move = step => { ui.selected = null; ui.offset += step; render('entry-0', true); };
        const pagination = matches.length > size ? `<div class="bb-row bb-pages">${button('‹', () => move(-size),
            { label: 'Vorige Seite', disabled: ui.offset === 0 })}${ui.offset + 1}–${ui.offset + page.length} / ${matches.length}
            ${button('›', () => move(size), { label: 'Nächste Seite', disabled: ui.offset + size >= matches.length })}</div>` : '';
        const find = rows.length > 5 || ui.search ? `<input type="search" aria-label="Einträge durchsuchen" placeholder="Suchen …"
            data-bkey="search" value="${esc(ui.search)}">` : '';
        const buttons = page.map((r, i) => button('', () => {
            ui.selected = r; ui.qty = 1; ui.replacement = 0; ui.tactic = 0; render('entry-' + i);
            root.querySelector('.bb-leaf').scrollTop = 0;
        }, { style: 'bb-entry', current: ui.selected === r, key: 'entry-' + i,
            html: `<strong>${esc(name(r))}</strong><small>${esc(subtitle(r))}</small>` })).join('');
        return split(`<div class="bb-tools">${heading}${find}${pagination}</div>${buttons}`,
            ui.selected ? detail(ui.selected) : note(needle ? 'Keine Treffer.' : empty));
    }
    const ctx = { api, s, c, pc, model, entries, ui, button, act, ask, action, command, select, on,
        tabs, split, browse, note, title, seal, render, preview: () => pointPreview(s, c, ui.picks) };
    function render(key, reset = false) {
        if (closed || answer) return;
        const scroll = reset ? [] : [...root.querySelectorAll('.bb-index,.bb-leaf,.bb-scroll')].map(e => e.scrollTop);
        handlers = [];
        const draw = ({ character: heroBook, growth: heroBook, inventory: packBook, people: peopleBook,
            party: partyBook, chronicle: chronicleBook })[book];
        root.innerHTML = `<div class="bb-body">${locked ? note(pc.dead ? 'Die Reise ist zu Ende.' : 'Nur zum Lesen, bis die laufende Aktion abgeschlossen ist.') : ''}${draw(ctx)}</div>`;
        root.querySelectorAll('.bb-index,.bb-leaf,.bb-scroll').forEach((el, i) => { el.scrollTop = scroll[i] || 0; });
        if (key) {
            const target = [...root.querySelectorAll('[data-bkey]')].find(e => e.dataset.bkey === key);
            (target?.disabled ? root.querySelector('.bb-leaf') : target)?.focus({ preventScroll: true });
        }
    }
    root.onclick = e => {
        const el = e.target.closest('[data-bclick]');
        if (el && !answer && !closed && !el.disabled && root.contains(el)) handlers[el.dataset.bclick]?.(el);
    };
    root.onchange = e => { if (!answer && !closed) handlers[e.target.dataset.bchange]?.(e.target); };
    root.oninput = e => {
        if (e.target.dataset.bkey !== 'search' || e.isComposing || closed) return;
        const { selectionStart, selectionEnd, value } = e.target;
        Object.assign(ui, { search: value, selected: null, offset: 0, qty: 1 });
        render('search', true);
        root.querySelector('input[type=search]')?.setSelectionRange(selectionStart, selectionEnd);
    };
    root.onkeydown = e => {
        if (e.key === 'Escape' && answer) { e.preventDefault(); e.stopPropagation(); answer(); }
        if (e.key === 'Enter' && e.repeat) e.preventDefault();
    };
    render();
    return () => { closed = true; root.remove(); };
}
