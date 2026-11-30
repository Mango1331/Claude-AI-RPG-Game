// E4 (UI masterplan §6.5): the turn card under an answer, from the change model of its turn (src/ui/model/turn_changes.js)
// over the shared projection's cache. Display only: inserted after the message text and again after every re-render;
// never stored, no display_text changed, no model asked. The existing System panel of the answer stays; the card adds
// the plain summary. Only the active revision of a message gets a card (SillyTavern shows only that one).
import { esc, chip, disclosure } from './components.js';
import { turnChanges } from '../model/turn_changes.js';

const ICON = { where: '⌖', time: '◷', res: '♥', xp: '✦', coin: '◎', items: '⚱', quest: '✉', people: '☉', check: '⚄', note: '!' };
export const TURN_CARDS = 12;

/** The card HTML of a change model ('' when there is nothing to show: D5). */
export function turnCardHtml(model) {
    if (!model || (!model.items.length && !model.world)) return '';
    const chips = model.items.map((i) => chip(`${ICON[i.group] || ''} ${i.text}`.trim(), i.tone)).join(' ');
    const more = model.details.length ? disclosure(`Details (${model.details.length})`, `<ul class="av-list">${model.details.map((d) => `<li>${esc(d)}</li>`).join('')}</ul>`, { cls: 'av-more av-turncard-details' }) : '';
    return `<div class="av-turncard-head">Was hat sich geändert?</div><div class="av-turncard-chips">${chips}</div>${more}`;
}

/** The turns of the chat: [player message, its answer] for the last `limit` answered player messages. */
export function turnPairs(chat, limit = TURN_CARDS) {
    const out = [];
    for (let u = chat.length - 2; u >= 0 && out.length < limit; u--) {
        const m = chat[u];
        if (!m?.is_user || m.avereth_inactive) continue;
        const r = chat.findIndex((x, i) => i > u && !x.is_user && !x.avereth_inactive);
        // .276 (review C1): a player message of an old branch (an edit and a new reply after it) is no turn in between
        if (r < 0 || chat.slice(u + 1, r).some((x) => x.is_user && !x.avereth_inactive)) continue;
        const rec = m.extra?.avereth;
        if (!rec || (!rec.events?.length && !rec.action_error)) continue;
        out.push([u, r]);
    }
    return out.reverse();
}

/** Put the cards of the last turns into the rendered chat (and take away the ones no longer due). */
export function decorateTurnCards({ chat, projection, content, root = document }) {
    const pairs = turnPairs(chat);
    const models = projection.turns(chat, pairs, (before, after, u, r) => turnChanges(before, after, chat[u].extra?.avereth || null, chat[r].extra?.avereth || null, content));
    const due = new Set();
    for (const [, r] of pairs) {
        const html = turnCardHtml(models.get(r));
        const mes = root.querySelector(`#chat .mes[mesid="${r}"]`);
        if (!mes) continue;
        let card = mes.querySelector('.av-turncard');
        if (!html) { card?.remove(); continue; }
        due.add(String(r));
        if (!card) {
            card = root.createElement('div');
            card.className = 'av-turncard av-ui';
            card.setAttribute('role', 'note');
            card.setAttribute('aria-label', 'Was hat sich geändert');
            (mes.querySelector('.mes_text') || mes).after(card);
        }
        if (card.dataset.averethTurncard !== String(r) || card.dataset.html !== String(html.length) || card.innerHTML !== html) {
            card.dataset.averethTurncard = String(r);
            card.dataset.html = String(html.length);
            card.innerHTML = html;
        }
    }
    for (const card of root.querySelectorAll('#chat .av-turncard')) if (!due.has(card.dataset.averethTurncard)) card.remove();
    return due.size;
}
