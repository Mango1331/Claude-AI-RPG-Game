// The building blocks of the Avereth design system (D2, UI masterplan §6.3) as escaped HTML strings, for every surface
// (composer, hub panes, turn card, map). Presentation only: no state is read here and nothing is sent; the caller
// passes what to show. Styles: style.css, "2 blocks" (.av-*).

export const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (ch) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]));
const attrs = (o = {}) => Object.entries(o).filter(([, v]) => v !== undefined && v !== null && v !== false)
    .map(([k, v]) => (v === true ? ` ${k}` : ` ${k}="${esc(v)}"`)).join('');
const data = (d = {}) => Object.fromEntries(Object.entries(d).map(([k, v]) => [`data-${k}`, v]));

/** A tag: "besucht", "gehört" (dashed), "Auftrag"/"Ziel" (gold), "Dungeon" (red). */
export const tag = (text) => `<span class="av-tag av-tag-${esc(String(text).toLowerCase().replace(/\s+/g, '-'))}">${esc(text)}</span>`;
/** A badge (state of a quest, a person): tone good | gold | bad | dim. */
export const badge = (text, tone = 'dim') => `<span class="av-badge av-badge-${esc(tone)}">${esc(text)}</span>`;
/** A change chip of the turn card: tone good | bad | gold | warn | dim. */
export const chip = (text, tone = 'dim', { title = null } = {}) => `<span class="av-chip av-chip-${esc(tone)}"${attrs({ title })}>${esc(text)}</span>`;
/** A button; kind: '' | 'quiet' | 'small' | 'send'; disabled with a visible reason is the caller's (why()). */
export function button(label, { kind = '', data: d = {}, disabled = false, pressed = null, aria = null, title = null } = {}) {
    return `<button type="button" class="av-btn${kind ? ` av-btn-${esc(kind)}` : ''}"${attrs({ ...data(d), disabled, 'aria-disabled': disabled ? 'true' : null, 'aria-pressed': pressed === null ? null : String(!!pressed), 'aria-label': aria, title })}>${esc(label)}</button>`;
}
/** The visible reason of a closed action (never only a tooltip). */
export const why = (text) => (text ? `<span class="av-why">${esc(text)}</span>` : '');
/** An option card (travel, quest, person, item): a button with title, sub line, tags and the reason when closed. */
export function optionCard({ title, sub = '', tags = [], disabled = null, pressed = false, data: d = {} }) {
    return `<button type="button" class="av-option"${attrs({ ...data(d), disabled: !!disabled, 'aria-disabled': disabled ? 'true' : null, 'aria-pressed': String(!!pressed) })}>`
        + `<span class="av-option-title">${esc(title)}</span>${sub ? `<span class="av-option-sub">${esc(sub)}</span>` : ''}`
        + `${tags.length ? `<span class="av-tags">${tags.map(tag).join('')}</span>` : ''}${disabled ? why(`Gesperrt: ${disabled}`) : ''}</button>`;
}
/** A card (not a button): title, meta line, body HTML (already escaped by its builder), actions HTML. */
export function card({ title, meta = '', body = '', actions = '', badges = [], cls = '' }) {
    return `<article class="av-card${cls ? ` ${esc(cls)}` : ''}"><header><span class="av-card-title">${esc(title)}</span>${badges.join('')}</header>`
        + `${meta ? `<div class="av-card-meta">${esc(meta)}</div>` : ''}${body}${actions ? `<div class="av-actions">${actions}</div>` : ''}</article>`;
}
/** A resource meter (HP red, MP blue, STA green, XP gold) with its number: role meter with its values. */
export function meter(kind, value, max, { label = kind.toUpperCase() } = {}) {
    const v = Math.max(0, Number(value) || 0), m = Math.max(1, Number(max) || 1);
    const pct = Math.max(0, Math.min(100, Math.round((v / m) * 100)));
    return `<div class="av-meter av-meter-${esc(kind)}" role="meter" aria-label="${esc(label)}" aria-valuemin="0" aria-valuemax="${m}" aria-valuenow="${v}" aria-valuetext="${esc(`${label} ${v} von ${m}`)}">`
        + `<span class="av-meter-label">${esc(label)}</span><span class="av-meter-track"><span class="av-meter-fill" style="width:${pct}%"></span></span>`
        + `<span class="av-meter-num">${v}<small>/${m}</small></span></div>`;
}
/** A heading of a group. */
export const heading = (text, count = null) => `<div class="av-h">${esc(text)}${count === null ? '' : ` <small>${esc(count)}</small>`}</div>`;
/** A note line (hint, explanation). */
export const note = (text, { dim = true } = {}) => `<div class="av-note${dim ? ' av-dim' : ''}">${esc(text)}</div>`;
/** The empty state of a pane. */
export const empty = (text) => `<div class="av-empty">${esc(text)}</div>`;
/** A disclosure (aufklapper) with escaped summary and inner HTML. */
export const disclosure = (summary, inner, { open = false, cls = 'av-more', data: d = {} } = {}) =>
    `<details class="${esc(cls)}"${attrs({ ...data(d), open })}><summary>${esc(summary)}</summary>${inner}</details>`;
/** The confirm row of an irreversible step (loss of goods or money, a final character decision). */
export function confirmRow(text, { confirm = 'Bestätigen', cancel = 'Abbrechen', data: d = {} } = {}) {
    return `<div class="av-confirm" role="group" aria-label="Bestätigung">${esc(text)} ${button(confirm, { kind: 'small', data: { ...d, 'av-confirm': 'yes' } })} ${button(cancel, { kind: 'quiet', data: { ...d, 'av-confirm': 'no' } })}</div>`;
}
/** A list of plain rows. */
export const list = (rows) => `<ul class="av-list">${rows.map((r) => `<li>${esc(r)}</li>`).join('')}</ul>`;
