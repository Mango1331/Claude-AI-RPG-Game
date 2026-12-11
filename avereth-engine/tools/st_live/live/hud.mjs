// Mechanikrunde N10 B (ENT-426, Fachplan Naturtest-Mechanikverbesserungen §12.6): the HUD as the test player sees and
// uses it. The runner reads the controls the page shows (the action draft, its combat panel, the tab row and the open
// pane, the payment row) and gives each a stable key; the player's decision names keys, and the driver performs them as
// real browser actions (Playwright click, selectOption, check, fill) in the page, never by calling the extension's code
// or sending its commands as text. Nothing here reads the engine's state: only the page.
//
// A key is the control's own name in the page (a folded section's head: "open:" and the section's name):
//   - the id of an Avereth control without its "avereth-" prefix: action-send, action-mode, tab-trade, minor, order …
//   - otherwise its first data-av-* / data-avereth-* attribute without the prefix, with its value: pay:dec.pay.t16.s1,
//     pay-yes:dec.pay.t16.s1, select-skill:mage.flame_lance, select-target:mon.barkscorpion_1, take:obj.x …
// A step is a key ("pay:dec.pay.t16.s1") or a key with a value for a choice or a field ("action-mode=hud_roleplay",
// "give-qty:obj.x=2", "travel-stealth=on"). A step that sends (its click puts a message into the chat) ends the steps.

/** The scan, run in the page (page.evaluate): every Avereth control a player can see now, in page order. */
export function scanHud() {
    const roots = [
        document.getElementById('avereth-action-composer'),
        ...document.querySelectorAll('.avereth-action-controls'),
        document.getElementById('avereth-tabs'),
        ...document.querySelectorAll('[role="tabpanel"][aria-labelledby^="avereth-tab-"]'),
    ].filter(Boolean);
    // the newest combat panel in the chat (the composer's own; older ones are history)
    const panels = [...document.querySelectorAll('#chat :is(.avereth-combat-hud,.custom-avereth-combat-hud)')];
    if (panels.length) roots.push(panels.at(-1));
    // HUD-09 (M3-R-32049-T1 turns 5–7): the newest Guild board in the chat ("Annehmen" per contract, data-avereth-quest), as a
    // player sees and clicks it under the reply that read it
    const boards = [...document.querySelectorAll('#chat :is(.avereth-board,.custom-avereth-board)')];
    if (boards.length) roots.push(boards.at(-1));
    // Nutzertest 11.12.2026 (N1-B-41003 turn 10): the newest "On the ground" list (World panel of the newest HUD, which the
    // view unfolds): "✎ Take" per item (data-avereth-draft) puts "I take …" into the input; it was in his screen text but
    // no control of his
    const grounds = [...document.querySelectorAll('#chat :is(.avereth-ground,.custom-avereth-ground)')];
    if (grounds.length) roots.push(grounds.at(-1));
    const seen = new Set();
    const shown = (el) => !!el && (typeof el.checkVisibility === 'function' ? el.checkVisibility() : el.getClientRects().length > 0) && !el.closest('[hidden]');
    const keyOf = (el) => {
        // a folded section's own head (<summary>): "open:" and the section's id or Avereth class (open:combat-start, open:travel)
        if (el.tagName === 'SUMMARY') {
            const box = el.parentElement;
            const name = box?.id?.startsWith('avereth-') ? box.id.slice(8) : [...(box?.classList || [])].find((c) => c.startsWith('avereth-'))?.slice(8);
            return name ? `open:${name}` : null;
        }
        const own = el.id && el.id.startsWith('avereth-') ? el.id.slice(8) : null;
        if (own) return own;
        for (const a of el.attributes) {
            const m = /^data-(?:av|avereth)-(.+)$/.exec(a.name);
            if (m && m[1] !== 'runner-target') return a.value ? `${m[1]}:${a.value}` : m[1];
        }
        // a checkbox inside a labelled Avereth control (e.g. "Leise gehen" in #avereth-travel-stealth)
        const label = el.closest('label[id^="avereth-"]');
        return label ? label.id.slice(8) : null;
    };
    const text = (el) => String(el.getAttribute('aria-label') || el.innerText || el.textContent || el.title || '').replace(/\s+/g, ' ').trim().slice(0, 120);
    const where = (el) => {
        const pane = el.closest('[role="tabpanel"][aria-labelledby^="avereth-tab-"]');
        if (pane) return pane.getAttribute('aria-labelledby').slice('avereth-tab-'.length);
        if (el.closest('#avereth-tabs')) return 'tabs';
        if (el.closest('.avereth-board, .custom-avereth-board')) return 'board';
        if (el.closest('.avereth-ground, .custom-avereth-ground')) return 'ground';
        if (el.closest('#chat')) return 'combat';
        return 'draft';
    };
    const out = [];
    for (const root of roots) {
        for (const el of root.querySelectorAll('button, select, input[type="checkbox"], input[type="number"], input[type="text"], details > summary')) {
            if (seen.has(el) || !shown(el)) continue;
            seen.add(el);
            const key = keyOf(el);
            if (!key) continue;
            const disabled = el.disabled || el.getAttribute('aria-disabled') === 'true';
            // HUD-07: a reason the control names itself (aria-describedby, e.g. the rest pane's "#avereth-rest-reason") counts
            const described = (el.getAttribute('aria-describedby') || '').split(/\s+/).filter(Boolean).map((id) => document.getElementById(id)?.textContent || '').join(' ').trim();
            const why = disabled ? (el.title || described || el.closest('div,li,section')?.querySelector('.av-why')?.textContent || 'closed').replace(/\s+/g, ' ').trim().slice(0, 120) : null;
            const tag = el.tagName.toLowerCase();
            const kind = tag === 'select' ? 'choice' : tag === 'input' ? (el.type === 'checkbox' ? 'toggle' : 'field') : 'button';
            const item = { key, kind, label: text(el), where: where(el), ...(why ? { closed: why } : {}) };
            if (tag === 'summary') item.open = !!el.parentElement?.open;
            if (kind === 'choice') Object.assign(item, { value: el.value, options: [...el.options].filter((o) => !o.disabled).map((o) => ({ value: o.value, label: o.text.replace(/\s+/g, ' ').trim().slice(0, 80) })) });
            if (kind === 'toggle') item.value = el.checked ? 'on' : 'off';
            if (kind === 'field') Object.assign(item, { value: el.value, ...(el.min ? { min: el.min } : {}), ...(el.max ? { max: el.max } : {}) });
            if (el.getAttribute('aria-pressed') === 'true' || el.getAttribute('aria-selected') === 'true') item.pressed = true;
            // the newest of controls with the same key counts (an older combat panel above it is history)
            const at = out.findIndex((x) => x.key === key);
            if (at >= 0) out.splice(at, 1);
            out.push(item);
        }
    }
    return out;
}

/** Mark the newest visible control of this key in the page for one real action (data-avereth-runner-target). */
export function markHud([key, mark]) {
    const all = [...document.querySelectorAll('button, select, input, details > summary')];
    const keyOf = (el) => {
        if (el.tagName === 'SUMMARY') {
            const box = el.parentElement;
            const name = box?.id?.startsWith('avereth-') ? box.id.slice(8) : [...(box?.classList || [])].find((c) => c.startsWith('avereth-'))?.slice(8);
            return name ? `open:${name}` : null;
        }
        if (el.id && el.id.startsWith('avereth-')) return el.id.slice(8);
        for (const a of el.attributes) {
            const m = /^data-(?:av|avereth)-(.+)$/.exec(a.name);
            if (m && m[1] !== 'runner-target') return a.value ? `${m[1]}:${a.value}` : m[1];
        }
        const label = el.closest('label[id^="avereth-"]');
        return label ? label.id.slice(8) : null;
    };
    const shown = (el) => (typeof el.checkVisibility === 'function' ? el.checkVisibility() : el.getClientRects().length > 0) && !el.closest('[hidden]');
    for (const el of document.querySelectorAll('[data-avereth-runner-target]')) el.removeAttribute('data-avereth-runner-target');
    const hit = all.filter((el) => keyOf(el) === key && shown(el)).at(-1);
    if (!hit) return null;
    if (hit.disabled || hit.getAttribute('aria-disabled') === 'true') return { closed: true };
    hit.setAttribute('data-avereth-runner-target', mark);
    return { tag: hit.tagName.toLowerCase(), type: hit.type || null, ...(hit.tagName === 'SUMMARY' ? { open: !!hit.parentElement?.open } : {}) };
}

/** A step of the player's decision: {key, value}; null for anything else. */
export function parseStep(step) {
    if (typeof step !== 'string') return null;
    const s = step.trim();
    if (!s || s.length > 160) return null;
    const eq = s.indexOf('=');
    // a value only after the key (a key holds ":" and ".", never "="); no step without its key
    if (eq === 0) return null;
    return eq > 0 ? { key: s.slice(0, eq).trim(), value: s.slice(eq + 1).trim() } : { key: s, value: null };
}

/** The HUD as text for the player: one line per control, with its key; closed ones with their reason. */
export function hudText(actions, { max = 60 } = {}) {
    if (!actions?.length) return '';
    const names = { draft: 'action draft', combat: 'combat panel', tabs: 'tab row', board: 'Guild board (in the chat)', ground: 'On the ground (World panel; puts the words into your input, sent with your turn)' };
    const line = (a) => {
        const label = a.label ? ` — "${a.label}"` : '';
        if (a.kind === 'choice') return `- ${a.key}=<value>${label} (now ${a.value || '—'}; values: ${a.options.map((o) => `${o.value} "${o.label}"`).join(', ')})`;
        if (a.kind === 'toggle') return `- ${a.key}=on|off${label} (now ${a.value})`;
        if (a.kind === 'field') return `- ${a.key}=<number>${label}${a.min || a.max ? ` (${a.min ?? ''}–${a.max ?? ''})` : ''}`;
        if (a.open !== undefined) return `- ${a.key}${label} (a folded section: ${a.open ? 'open' : 'closed'}; using it ${a.open ? 'folds' : 'opens'} it)`;
        return `- ${a.key}${label}${a.pressed ? ' [selected]' : ''}${a.closed ? ` (closed: ${a.closed})` : ''}`;
    };
    const groups = new Map();
    for (const a of actions.slice(0, max)) groups.set(a.where, [...(groups.get(a.where) || []), a]);
    return [...groups].map(([w, list]) => `${names[w] || `pane "${w}"`}:\n${list.map(line).join('\n')}`).join('\n')
        + (actions.length > max ? `\n(${actions.length - max} more not shown)` : '');
}

/** How to use the controls, said with them on the screen (players.mjs screenText): the system prompt stays as it was. */
export const HUD_HOWTO = 'To use them, add "hud": [keys in order] to your JSON, with or without "message" (your words go with the controls); "<key>=<value>" sets a choice or a field (a listed key, e.g. action-mode=hud_free; never the word "key"). A control that sends (e.g. action-send, pay-yes:<id>) plays the turn; a tab or a selection alone shows you the screen again first. Only keys listed here; a closed one says why.';

const sendKeys = /^(?:action-send|quest:|pay-yes:|take:|attack:|use-now:|equip:|unequip:|turnin:|board|talk:|invite:|give-yes:|drop-yes:|abandon-yes:|travel-to:|map-travel:|accept:|decline:|tactic-send)/;
/** Whether a step's control usually sends (a hint for the report; the driver checks the chat itself). */
export const sendsByKey = (key) => sendKeys.test(String(key || ''));
