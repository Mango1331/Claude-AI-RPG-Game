// Action search (Ctrl+K): every action the engine offers right now, one keystroke away and one step to play.
//
// The playable entries come from the one action catalog (src/ui/model/action_catalog.js: the guild desk, contracts,
// the hunt, foes in sight, ways, rest, offers), the same list the Now bar ranks; a selection is played as a typed HUD
// selection (hud_roleplay: the engine resolves it, no planner). Look-ups open their panel and are no turn; the rest of
// the '#' commands, the hub's panels and the session's own commands follow.
import { catalog, inputFor } from '../src/ui/model/action_catalog.js';

const GROUP = { attention: 'Needs you', combat: 'Fight', guild: 'Guild', quest: 'Contract ways', hunt: 'Hunt', rest: 'Rest', travel: 'Travel', view: 'People' };
const ICON = { attention: '★', combat: '⚔', guild: '⚖', quest: '⌖', hunt: '⚲', rest: '☾', travel: '⌖', view: '☉' };
// a look-up with a panel of its own opens that panel (no story line, no time)
const VIEWS = [['sheet', 'Character sheet', 'Stats, skills, development offers'], ['inventory', 'Inventory', 'Bag, equipment, coin'], ['quests', 'Quests', 'Contracts and the board'], ['map', 'Map', 'Places you know']];
const INFO = [
    ['#journal', 'Journal', 'Goals, places, threads'], ['#passives', 'Passives', 'Slots and offers'], ['#effects', 'Effects', 'Active effects'],
    ['#feats', 'Feats', 'Career deeds'], ['#log', 'Memories', 'Recent memories'], ['#goal', 'Travel goals', 'Open goals'], ['#help', 'Commands', 'Every # command'],
];
const REST = [['#rest 30', 'Rest 30 minutes'], ['#rest until morning', 'Rest until morning (08:00)'], ['#rest until evening', 'Rest until evening']];

/** The entries for the current state: {id, icon, label, sub, group, input?(), open?, command?, disabled?} */
export function paletteEntries({ state, content, chat, hubTabs = [], session, offline = false }) {
    const out = [];
    const s = state;
    for (const e of catalog(s, content, { offline })) {
        out.push({ id: e.id, icon: ICON[e.attention ? 'attention' : e.group] || '·', group: GROUP[e.attention ? 'attention' : e.group] || 'Actions', label: e.label, sub: e.detail || '',
            disabled: e.disabled ? e.reason : null,
            ...(e.play?.kind === 'view' ? { open: e.play.pane } : { input: () => inputFor(e, s, content, chat) }) });
    }
    if (s?.entities?.pc?.sheet && s.mode !== 'creation' && !s.encounter) for (const [cmd, label] of REST) out.push({ id: cmd, icon: '☾', group: 'Rest', label, sub: cmd, input: () => ({ text: cmd }) });
    const tabs = new Map(hubTabs.map((t) => [t.key, t]));
    for (const [key, label, sub] of VIEWS) if (tabs.has(key)) out.push({ id: `view:${key}`, icon: 'ⓘ', group: 'Look up (no time passes)', label, sub, open: key, disabled: tabs.get(key).disabled ? (tabs.get(key).why || 'Not available now') : null });
    for (const [cmd, label, sub] of INFO) out.push({ id: cmd, icon: 'ⓘ', group: 'Look up (no time passes)', label, sub: `${sub} · ${cmd}`, input: () => ({ text: cmd }) });
    for (const t of hubTabs) out.push({ id: `tab:${t.key}`, icon: '▤', group: 'Open panel', label: t.label, sub: t.why || '', disabled: t.disabled ? (t.why || 'Not available now') : null, open: t.key });
    if (session) {
        out.push({ id: 'session:renarrate', icon: '↻', group: 'Story', label: 'Narrate the last turn again', sub: 'A new telling; the engine results stay', command: 'renarrate' });
        out.push({ id: 'session:timeline', icon: '↶', group: 'Story', label: 'Timeline & rewind', sub: 'Go back to before any turn', command: 'timeline' });
        out.push({ id: 'session:export', icon: '⤓', group: 'Story', label: 'Export save', sub: 'Download this campaign', command: 'export' });
    }
    return out;
}

/** Ranking: every word of the query must occur (label, group or sub); label prefix matches first. */
export function filterEntries(entries, query) {
    const words = String(query || '').toLowerCase().split(/\s+/).filter(Boolean);
    if (!words.length) return entries;
    const scored = [];
    for (const e of entries) {
        const hay = `${e.label} ${e.group} ${e.sub || ''}`.toLowerCase();
        if (!words.every((w) => hay.includes(w))) continue;
        const label = e.label.toLowerCase();
        scored.push([e, (label.startsWith(words[0]) ? 0 : label.includes(words[0]) ? 1 : 2) + (e.disabled ? 3 : 0)]);
    }
    return scored.sort((a, b) => a[1] - b[1]).map((x) => x[0]);
}

/** The dialog behaviour. `run(entry, {own})` plays the entry (own: into the input for the player's own words). */
export function installPalette({ dialog, input, list, entries, run }) {
    let shown = [], sel = 0;
    const esc = (s) => String(s ?? '').replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
    function paint() {
        shown = filterEntries(entries(), input.value).slice(0, 80);
        sel = Math.min(sel, Math.max(0, shown.length - 1));
        let group = null;
        list.innerHTML = shown.map((e, i) => {
            const head = e.group !== group ? (group = e.group, `<li role="presentation" class="avc-pg" style="grid-template-columns:1fr;min-height:auto;cursor:default">${esc(e.group)}</li>`) : '';
            return `${head}<li role="option" id="avc-pe-${i}" data-i="${i}" aria-selected="${i === sel}" ${e.disabled ? 'aria-disabled="true"' : ''}><span class="avc-pi">${esc(e.icon)}</span><span class="avc-pl"><b>${esc(e.label)}</b>${e.sub || e.disabled ? `<small>${esc(e.disabled ? `Not now: ${e.disabled}` : e.sub)}</small>` : ''}</span><span class="avc-pg"></span></li>`;
        }).join('') || '<li class="avc-note" style="grid-template-columns:1fr">Nothing matches. Write it in your own words in the input instead.</li>';
        input.setAttribute('aria-activedescendant', `avc-pe-${sel}`);
        list.querySelector('[aria-selected="true"]')?.scrollIntoView({ block: 'nearest' });
    }
    function choose(i, own = false) {
        const e = shown[i];
        if (!e || e.disabled) return;
        dialog.close();
        run(e, { own });
    }
    input.addEventListener('input', () => { sel = 0; paint(); });
    input.addEventListener('keydown', (ev) => {
        if (ev.key === 'ArrowDown') { sel = Math.min(sel + 1, shown.length - 1); paint(); ev.preventDefault(); }
        else if (ev.key === 'ArrowUp') { sel = Math.max(sel - 1, 0); paint(); ev.preventDefault(); }
        else if (ev.key === 'Enter') { ev.preventDefault(); choose(sel, ev.shiftKey); }
    });
    list.addEventListener('click', (ev) => { const li = ev.target.closest('li[data-i]'); if (li) choose(Number(li.dataset.i), ev.shiftKey); });
    return {
        open(q = '') { input.value = q; sel = 0; paint(); dialog.showModal(); input.focus(); },
        paint,
    };
}
