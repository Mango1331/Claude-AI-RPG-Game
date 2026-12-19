// The Now bar: the up to seven actions that matter most right now (the action catalog, ranked), each one click or one
// digit key away. What it plays is exactly what the palette and the panels play: a typed HUD selection (hud_roleplay,
// the engine resolves it), a '#' command, or a panel to open. Disabled entries say why.
import { catalog, rank, inputFor } from '../src/ui/model/action_catalog.js';

const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const typing = (el) => !!el?.closest?.('input, textarea, select, [contenteditable="true"], dialog[open]');

/**
 * @param {object} o
 * @param {HTMLElement} o.root
 * @param {object} o.session
 * @param {() => object} o.state the folded state (the shared projection)
 * @param {() => boolean} o.offline
 * @param {(text: string, opts: object) => void} o.play
 * @param {(pane: string) => void} o.open
 * @param {() => void} o.more opens the action search
 */
export function createNowBar({ root, session, state, offline, play, open, more }) {
    let entries = [];
    function render() {
        const s = state();
        entries = s ? rank(catalog(s, session.content, { offline: offline() }), 7) : [];
        root.innerHTML = entries.map((e, i) => `<button type="button" class="avc-now${e.attention ? ' avc-attn' : ''}" data-i="${i}" ${e.disabled ? 'aria-disabled="true"' : ''} aria-keyshortcuts="${i + 1}" title="${esc(e.disabled ? `Not now: ${e.reason}` : e.detail || e.label)}"><kbd aria-hidden="true">${i + 1}</kbd><span class="avc-now-l">${esc(e.label)}</span>${e.disabled ? `<small>${esc(e.reason)}</small>` : e.detail ? `<small>${esc(e.detail)}</small>` : ''}</button>`).join('')
            + '<button type="button" class="avc-now avc-more" data-more aria-keyshortcuts="Control+K">More… <kbd>Ctrl K</kbd></button>';
        root.hidden = !s;
    }
    // one press, one turn: a held key, a double click or a second press of the same entry while its turn is still queued
    // or running is ignored (a '#' command has no revision stamp that would drop the duplicate)
    let fired = null;
    const busy = () => session.queued > 0 || session.status === 'resolving' || session.status === 'narrating';
    function trigger(e) {
        if (!e || e.disabled || !e.play) return false;
        if (e.play.kind !== 'view' && e.play.kind !== 'draft') {
            if (fired === e.id && busy()) return false;
            fired = e.id;
        }
        if (e.play.kind === 'view') { open(e.play.pane); return true; }
        if (e.play.kind === 'draft') {
            const field = document.getElementById('send_textarea');
            field.value = e.play.text; field.focus(); field.setSelectionRange(field.value.length, field.value.length);
            return true;
        }
        const x = inputFor(e, state(), session.content, session.chat);
        if (!x) return false;
        play(x.text, x.actionInput ? { actionInput: x.actionInput } : {});
        return true;
    }
    root.addEventListener('click', (ev) => {
        const b = ev.target.closest('button');
        if (!b) return;
        if (b.dataset.more != null) return more();
        const e = entries[Number(b.dataset.i)];
        if (e?.disabled) { b.title = `Not now: ${e.reason}`; return; }
        trigger(e);
    });
    // digits 1-7 while no field has the focus (play mode); never with a modifier (Alt+digit switches browser tabs)
    document.addEventListener('keydown', (ev) => {
        if (ev.repeat || ev.altKey || ev.ctrlKey || ev.metaKey || !/^[1-7]$/.test(ev.key) || typing(document.activeElement) || root.hidden) return;
        const e = entries[Number(ev.key) - 1];
        if (!e) return;
        ev.preventDefault();
        trigger(e);
    });
    return { render, trigger, entries: () => entries };
}
