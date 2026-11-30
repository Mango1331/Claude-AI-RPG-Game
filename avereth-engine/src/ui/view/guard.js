// .276 (review of .275, B5–B7): the action area keeps its keys and its clicks to itself.
//
// Keys (B5): SillyTavern's document handlers swipe on ArrowLeft/ArrowRight whenever no text field has the focus (a
// button or a select list does not count), regenerate on Ctrl+Enter and continue on Alt+Enter. A key pressed on a control
// of the action area (tab row, select lists, buttons, panes, the fight controls) is the area's own and goes no further;
// outside the area SillyTavern's keyboard stays as it is. Escape stays with the hub (it closes an open pane there and
// otherwise reaches SillyTavern, which stops a running generation).
//
// Clicks (B6, B7): a click can redraw the area under the pointer (a confirmation takes the place of its button, a pane
// opened by a tab pushes the tab row up). The second click of a double-click, and a quick second click at about the same
// place, act only on the control the first click hit; an action that appeared there in between (a confirmation, a
// button of the pane, a travel card) ignores it. Opening or closing a disclosure or a tab that appeared there sends and
// books nothing, so it acts. A deliberate click later, and every keyboard activation, act as before; no ordinary action
// gets a dialog of its own.

/** The keys the area handles itself (moving in the tab row and in select lists, activating a control). */
export const AREA_KEYS = new Set(['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown', 'Home', 'End', 'PageUp', 'PageDown', 'Enter', ' ', 'Spacebar']);

/** Keep the area's keys inside `el` (bubbling: the area's own handlers below it run first). Installed once per element. */
export function keepKeys(el) {
    if (!el || el.__avKeys) return el;
    el.addEventListener('keydown', (e) => { if (AREA_KEYS.has(e.key)) e.stopPropagation(); });
    Object.defineProperty(el, '__avKeys', { value: true });
    return el;
}

/** What counts as a control for the pointer guard (a click elsewhere in the area does nothing that needs guarding). */
export const CONTROLS = 'button, summary, a[href], [role="button"], [role="tab"], input[type="checkbox"], input[type="radio"], [data-av-map-travel]';
/** Toggles: the second click of a double-click is never a second toggle (a double-click on a tab opens it). */
const TOGGLES = '[role="tab"], summary';

/** The identity of a control across redraws: its id, else its data attributes, else its tag and text. */
export function controlKey(el) {
    if (!el) return '';
    if (el.id) return `#${el.id}`;
    const data = [...(el.attributes || [])].filter((a) => a.name.startsWith('data-')).map((a) => `${a.name}=${a.value}`).join('|');
    return data || `${el.tagName}:${String(el.textContent || '').trim().slice(0, 80)}`;
}

/**
 * The pointer guard (pure; time and keys are given): `check(click)` is false for a click that must not act.
 * click: {detail, x, y, t, key, toggle}. A click continues the sequence of the first click when it is at about the same
 * place and either the browser counts it as part of a double-click (detail > 1, within `sequence` ms) or it comes within
 * `within` ms. A keyboard activation (detail 0) always acts and starts no sequence.
 */
export function clickGuard({ within = 600, sequence = 1500, radius = 12 } = {}) {
    let first = null; // the click a sequence started with: {key, x, y, t}
    return function check(c) {
        if (!c.detail) { first = null; return true; }
        const close = first && Math.hypot(c.x - first.x, c.y - first.y) <= radius;
        const again = close && c.t - first.t <= (c.detail > 1 ? sequence : within);
        if (again) {
            // an action new under the pointer is not what he clicked; a disclosure or a tab only shows something
            if (c.key !== first.key) return !!c.toggle;
            if (c.toggle && c.detail > 1) return false; // a double-click on a tab or a disclosure toggles once
            first = { ...first, t: c.t };
            return true;
        }
        first = { key: c.key, x: c.x, y: c.y, t: c.t };
        return true;
    };
}

/**
 * Install both guards on the area's containers (the composer box, and the controls when they live in the fight message).
 * `tell`: a short status line for a click that was held back (so a held-back click is not silent).
 */
export function guardArea(list, { tell = null, now = () => performance.now() } = {}) {
    const check = clickGuard();
    const seen = new WeakSet();
    let roots = [];
    const onClick = (e) => {
        if (seen.has(e)) return;
        seen.add(e);
        const control = e.target?.closest?.(CONTROLS);
        if (!control || !roots.some((r) => r.contains(control))) return;
        const ok = check({ detail: e.detail || 0, x: e.clientX, y: e.clientY, t: now(), key: controlKey(control), toggle: control.matches(TOGGLES) });
        if (ok) return;
        e.preventDefault(); e.stopImmediatePropagation();
        if (tell && !control.matches(TOGGLES)) tell('Doppelklick: Der zweite Klick wurde nicht ausgeführt.');
    };
    /** A further container of the area (the fight controls of the last fight message); one guard for the whole area. */
    function add(r) {
        if (!r || roots.includes(r)) return;
        roots = [...roots.filter((x) => x.isConnected !== false), r];
        if (r.__avClicks) return;
        r.addEventListener('click', onClick, true);
        Object.defineProperty(r, '__avClicks', { value: true });
        keepKeys(r);
    }
    for (const r of list) add(r);
    return { check, add };
}
