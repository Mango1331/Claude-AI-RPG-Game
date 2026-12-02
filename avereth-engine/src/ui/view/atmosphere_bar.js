// Fachplan IMM §8 (Build .283; O3-A = ENT-387): the compact black-and-gold atmosphere bar under the status bar of the
// Avereth box. One line, folded out on request (template IMM10): per channel its title and category, mute, next title,
// lock, the volume; "Automatik", "Atmosphäre aus". Two independent channels. barModel/barHtml are pure (tests T9);
// mountAtmosphereBar binds one delegated handler to #avereth-atmosphere (made by hub.js installHub) and draws the player's
// state (audio_engine.js state()). Nothing here touches the game: it only calls the player's own controls.
import { esc } from './components.js';
import { MEDIA_CATALOG as C } from '../model/media_catalog.js';

const ICON = { music: '♫', ambient: '≋' };
const NAME = { music: 'Musik', ambient: 'Umgebung' };
const LIVE = new Set(['waiting', 'missing', 'unavailable']);

/** What the bar shows, from the player's state (state()) and its preferences; null: no bar. */
export function barModel(st, prefs, { clock = '', visible = true, offFromBar = false } = {}) {
    if (!visible || !prefs?.bar || !st) return null;
    if (!prefs.on) return offFromBar ? { off: true } : null;
    const one = (name) => {
        const c = st[name] || {}, p = prefs[name] || {};
        const text = c.status === 'missing' ? 'keine Datei gefunden – Einstellungen › Mediendateien prüfen'
            : c.status === 'silent' ? '– Stille –' : c.status === 'unavailable' ? 'Wiedergabe nicht verfügbar' : c.title || '–';
        return { name, icon: ICON[name], label: NAME[name], status: c.status, title: text, cat: c.label || '', vol: p.vol ?? c.vol ?? 0, muted: !!p.muted,
            lock: !!p.lock, hand: c.held === 'hand', titles: c.titles || 0, list: (c.list || []).map((id) => ({ id, title: C.tracks[id].title, cat: C.tracks[id].cat, label: C.labels[name][C.tracks[id].cat] || C.tracks[id].cat })), current: c.track };
    };
    return { off: false, expanded: !!prefs.expanded, clock, dynamic: !!st.dynamic, waiting: !!st.waiting, music: one('music'), ambient: one('ambient') };
}

const btn = (label, act, ch, { pressed = null, aria, title = null, disabled = false, cls = '' } = {}) =>
    `<button type="button" class="av-atmo-btn${cls ? ` ${cls}` : ''}" data-av-atmo="${act}"${ch ? ` data-ch="${ch}"` : ''}${pressed === null ? '' : ` aria-pressed="${pressed}"`} aria-label="${esc(aria)}"${title ? ` title="${esc(title)}"` : ''}${disabled ? ' disabled aria-disabled="true"' : ''}>${label}</button>`;

function channelHtml(c, { expanded, listOpen }) {
    const nextOff = c.lock || c.titles < 2;
    // the channel's sign inside the mute button: in a narrow box only it is left (§8.7)
    const mute = btn(`<span class="av-atmo-mute-ch" aria-hidden="true">${c.icon}</span><span class="av-atmo-mute-sp" aria-hidden="true">${c.muted ? '🔇' : '🔈'}</span>`, 'mute', c.name, { pressed: c.muted, aria: `${c.label} stumm`, title: c.muted ? `${c.label}: Ton an` : `${c.label}: stumm`, cls: `av-atmo-mute${c.muted ? ' av-atmo-muted' : ''}` });
    const next = btn('⏭', 'next', c.name, { aria: `${c.label}: nächster Titel`, title: c.lock ? 'gesperrt: erst entsperren' : c.titles < 2 ? 'nur ein passender Titel' : 'nächster Titel derselben Art', disabled: nextOff, cls: 'av-atmo-next' });
    const lock = btn(c.lock ? '🔒' : '🔓', 'lock', c.name, { pressed: c.lock, aria: `${c.label}: Titel sperren`, title: c.lock ? 'gesperrt (Rechtsklick: Automatik)' : 'diesen Titel festhalten', cls: `av-atmo-lock${c.lock ? ' av-atmo-locked' : ''}` });
    const mark = c.lock ? '<span class="av-atmo-mark" title="gesperrt">🔒</span>' : c.hand ? '<span class="av-atmo-mark" title="von Hand gewählt">•</span>' : '';
    const live = LIVE.has(c.status);
    const title = `<button type="button" class="av-atmo-title" data-av-atmo="list" data-ch="${c.name}" aria-expanded="${listOpen === c.name}" aria-label="${esc(`${c.label}: ${c.title}. Titelliste`)}" title="Titel wählen (sperrt den Kanal)">${esc(c.title)}</button>`;
    const cat = c.cat ? `<span class="av-atmo-cat">${esc(c.cat)}${expanded ? ` · ${esc(c.label)}` : ''}</span>` : '';
    const list = listOpen === c.name ? listHtml(c) : '';
    if (!expanded) {
        return `<div class="av-atmo-ch av-atmo-${c.name}" role="group" aria-label="${esc(c.label)}" data-status="${esc(c.status || '')}">`
            + `<span class="av-atmo-icon" aria-hidden="true">${c.icon}</span>`
            + `<span class="av-atmo-text">${title}${mark}${cat ? `<span class="av-atmo-sep-dot"> · </span>${cat}` : ''}</span>`
            + `${live ? `<span class="av-atmo-live" aria-live="polite">${c.status === 'waiting' ? 'wartet' : ''}</span>` : ''}`
            + `<span class="av-atmo-btns">${mute}${c.name === 'music' ? next : ''}${lock}</span>${list}</div>`;
    }
    const pct = Math.round(c.vol);
    return `<div class="av-atmo-ch av-atmo-${c.name} av-atmo-row" role="group" aria-label="${esc(c.label)}" data-status="${esc(c.status || '')}">`
        + `<div class="av-atmo-line"><span class="av-atmo-icon-big" aria-hidden="true">${c.icon}</span><span class="av-atmo-text">${title}${mark}</span>`
        + `<span class="av-atmo-pct">${pct} %</span><span class="av-atmo-btns">${mute}${next}${lock}</span></div>`
        + `<div class="av-atmo-sub">${cat || `<span class="av-atmo-cat">${esc(c.label)}</span>`}${live ? `<span class="av-atmo-live" aria-live="polite">${c.status === 'waiting' ? ' · wartet auf Klick' : ''}</span>` : ''}</div>`
        + `<input type="range" class="av-atmo-range" min="0" max="100" step="1" value="${pct}" data-av-atmo="vol" data-ch="${c.name}" aria-label="${esc(`${c.label} Lautstärke`)}" aria-valuetext="${pct} Prozent">${list}</div>`;
}

function listHtml(c) {
    if (!c.list.length) return `<div class="av-atmo-list" role="listbox" aria-label="${esc(`${c.label}: Titel`)}"><div class="av-atmo-empty">keine Datei gefunden – Einstellungen › Mediendateien prüfen</div></div>`;
    const groups = {};
    for (const t of c.list) (groups[t.label] ||= []).push(t);
    return `<div class="av-atmo-list" role="listbox" aria-label="${esc(`${c.label}: Titel`)}">${Object.entries(groups).map(([label, ts]) => `<div class="av-atmo-group"><span class="av-atmo-group-head">${esc(label)}</span>`
        + ts.map((t) => `<button type="button" role="option" class="av-atmo-pick" data-av-atmo="pick" data-ch="${c.name}" data-track="${esc(t.id)}" aria-selected="${t.id === c.current}">${esc(t.title)}</button>`).join('') + '</div>').join('')}</div>`;
}

/** The bar's HTML (empty: no bar). listOpen: the channel whose title list is open. */
export function barHtml(m, { listOpen = null } = {}) {
    if (!m) return '';
    if (m.off) return `<div class="av-atmo av-atmo-offline">${btn('♫ Atmosphäre aus – einschalten', 'on', null, { aria: 'Atmosphäre einschalten', cls: 'av-atmo-on' })}</div>`;
    const banner = m.dynamic ? `<div class="av-atmo-banner" role="status">Dynamic Audio ist aktiv – Avereth-Atmosphäre pausiert</div>`
        : m.waiting ? `<div class="av-atmo-banner" aria-live="polite">${btn('▶ Atmosphäre starten', 'start', null, { aria: 'Atmosphäre starten', cls: 'av-atmo-start' })}</div>` : '';
    const toggle = btn(m.expanded ? '▴' : '▾', m.expanded ? 'collapse' : 'expand', null, { aria: m.expanded ? 'Audioleiste einklappen' : 'Audioleiste ausklappen', cls: 'av-atmo-toggle' });
    if (!m.expanded) {
        return `<div class="av-atmo av-atmo-collapsed">${banner}<div class="av-atmo-strip">${channelHtml(m.music, { expanded: false, listOpen })}<span class="av-atmo-sep" aria-hidden="true">│</span>${channelHtml(m.ambient, { expanded: false, listOpen })}${toggle}</div></div>`;
    }
    return `<div class="av-atmo av-atmo-open"><div class="av-atmo-head"><span class="av-atmo-brand">♫ Avereth · Atmosphäre</span><span class="av-atmo-clock">${esc(m.clock)}</span></div>${banner}`
        + `${channelHtml(m.music, { expanded: true, listOpen })}<div class="av-atmo-rule" aria-hidden="true"></div>${channelHtml(m.ambient, { expanded: true, listOpen })}`
        + `<div class="av-atmo-foot">${btn('↺ Automatik', 'auto', null, { aria: 'Automatik für beide Kanäle', title: 'Sperren und Handwahl aufheben' })}${btn('⏻ Atmosphäre aus', 'off', null, { aria: 'Atmosphäre ausschalten' })}${toggle}</div></div>`;
}

/**
 * Draw the bar into #avereth-atmosphere and bind its controls once. player: the atmosphere (audio_engine.js);
 * clock(): the status bar's clock text; visible(): an active V4 campaign with the engine on.
 */
export function mountAtmosphereBar({ player, clock = () => '', visible = () => true, doc = globalThis.document }) {
    let listOpen = null, offFromBar = false, dragging = false;
    const node = () => doc?.getElementById?.('avereth-atmosphere') || null;
    function bind(el) {
        if (el.dataset.avAtmoBound) return;
        el.dataset.avAtmoBound = '1';
        el.addEventListener('click', (ev) => {
            const b = ev.target?.closest?.('[data-av-atmo]');
            if (!b || b.disabled || b.dataset.avAtmo === 'vol') return;
            const ch = b.dataset.ch, act = b.dataset.avAtmo;
            if (act === 'mute') player.toggleMute(ch);
            else if (act === 'next') player.next(ch);
            else if (act === 'lock') player.toggleLock(ch);
            else if (act === 'list') listOpen = listOpen === ch ? null : ch;
            else if (act === 'pick') { player.pick(ch, b.dataset.track); listOpen = null; }
            else if (act === 'expand' || act === 'collapse') player.setPref('expanded', act === 'expand');
            else if (act === 'auto') player.auto();
            else if (act === 'off') { offFromBar = true; listOpen = null; player.setOn(false); }
            else if (act === 'on') { offFromBar = false; player.setOn(true); }
            else if (act === 'start') player.start();
            render();
        });
        el.addEventListener('contextmenu', (ev) => {
            const b = ev.target?.closest?.('[data-av-atmo="lock"]');
            if (!b) return;
            ev.preventDefault();
            player.autoChannel(b.dataset.ch);
            render();
        });
        el.addEventListener('input', (ev) => {
            const r = ev.target?.closest?.('[data-av-atmo="vol"]');
            if (!r) return;
            dragging = true;
            player.setVolume(r.dataset.ch, Number(r.value));
            r.setAttribute('aria-valuetext', `${r.value} Prozent`);
            const pct = r.closest('.av-atmo-row')?.querySelector('.av-atmo-pct');
            if (pct) pct.textContent = `${r.value} %`;
        });
        el.addEventListener('change', (ev) => { if (ev.target?.closest?.('[data-av-atmo="vol"]')) { dragging = false; render(); } });
        el.addEventListener('keydown', (ev) => { if (ev.key === 'Escape' && listOpen) { listOpen = null; render(); } });
    }
    function render() {
        const el = node();
        if (!el) return;
        bind(el);
        if (dragging) return; // a volume slider in use is never redrawn under the pointer
        const prefs = player.prefs(), st = player.state();
        const m = barModel(st, prefs, { clock: clock(), visible: visible(), offFromBar });
        const html = barHtml(m, { listOpen });
        el.hidden = !html;
        if (el.dataset.avAtmoHtml === html) return;
        // the focus stays on the same control after a redraw
        const f = doc.activeElement && el.contains(doc.activeElement) ? doc.activeElement : null;
        const key = f ? `[data-av-atmo="${f.dataset.avAtmo}"]${f.dataset.ch ? `[data-ch="${f.dataset.ch}"]` : ''}${f.dataset.track ? `[data-track="${f.dataset.track}"]` : ''}` : null;
        el.innerHTML = html;
        el.dataset.avAtmoHtml = html;
        if (key) el.querySelector(key)?.focus();
    }
    return { render };
}
