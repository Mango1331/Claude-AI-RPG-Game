import { esc } from '../view/components.js';
import { rewardModel } from './rewards-model.js';

// The burst, engraving and orbiting sparks are scenery, not part of game time.
// There is one self-contained presentation for a receipt, no action queue.
const sprite = icon => `<i class="avr-art avr-${icon}" aria-hidden="true"></i>`;
const signed = n => (n > 0 ? '+' : '−') + Math.abs(n);
const lootLine = o => `${o.count > 1 ? o.count + ' × ' : ''}${o.name}`;
const join = rows => rows.filter(Boolean).join(' · ');
const details = o => join([o.quality, o.rank && 'Rang ' + o.rank, o.effects, o.worth != null && 'Richtwert ' + o.worth + ' Gold']);

function ordinaryLoot(items) {
    // Two drops with the same label but different effects are still distinct.
    const rows = new Map();
    for (const o of items) {
        if (o.special) continue;
        const key = JSON.stringify([o.name, o.icon, details(o)]);
        const total = (rows.get(key)?.count || 0) + o.count;
        rows.set(key, { name: o.name, count: total });
    }
    return join([...rows.values()].slice(0, 3).map(lootLine).concat(rows.size > 3 && '+' + (rows.size - 3) + ' weitere'));
}
function heading(m) {
    if (m.special) return 'Besondere Beute';
    if (m.rank) return 'Rangaufstieg';
    if (m.levels.length > 1) return 'Mehrfachaufstieg';
    if (m.levels.length) return 'Stufenaufstieg';
    if (m.learned.length) return m.learned[0][0];
    if (m.registered) return 'Bei der Gilde registriert';
    if (m.guild) return 'Gildenrang';
    if (m.dungeon) return 'Ebene geschafft';
    if (m.completed) return 'Auftrag erfüllt';
    if (m.accepted) return 'Auftrag angenommen';
    if (m.victory) return 'Sieg';
    if (m.offers) return 'Entwicklung verfügbar';
    if (m.gold) return m.gold < 0 ? 'Bezahlt' : 'Erhalten';
    if (m.received) return 'Erhalten';
    if (m.transfer) return 'Übergeben';
    return m.items.length ? 'Beute' : 'Erfahrung';
}
function engraving() {
    // Radial ticks, a pair of curved gilded fronds and a crown, all original artwork.
    const ticks = Array.from({ length: 60 }, (_, i) =>
        `<path transform="rotate(${i * 6} 100 100)" d="M100 17v${i % 5 ? 2 : 6}"/>`).join('');
    const laurel = Array.from({ length: 9 }, (_, i) =>
        `<path transform="rotate(${i * 8} 100 100)" d="M86 188Q75 183 73 171Q81 175 86 188M84 187Q71 186 63 189Q69 194 84 187"/>`).join('');
    return `<svg aria-hidden="true" viewBox="0 0 200 200" fill="none" stroke="currentColor">
        <circle cx="100" cy="100" r="87"/><circle cx="100" cy="100" r="75" opacity=".55"/>
        <g class="avr-dial">${ticks}</g>
        <g fill="currentColor" stroke="none">${laurel}<g transform="translate(200) scale(-1 1)">${laurel}</g>
        <path d="M100 177l6 10-6 10-6-10zm-13-5L100 149l13 23-13-8z"/></g>
        <path fill="#604128" d="M100 1l7 14 14-7-8 16H87L79 8l14 7z"/><path fill="#ffefbd" d="M100 7l4 9-4 5-4-5z"/>
    </svg>`;
}
function medallion(m, animated) {
    const level = m.levels.at(-1);
    const icon = m.special?.icon || (m.learned.length ? 'book' : m.items.length ? 'chest' : 'shield');
    const lights = animated ? Array.from({ length: 22 }, (_, i) => {
        const a = i * 2.4, r = 65 + i % 7 * 12;
        return `<i style="--dx:${Math.round(r * Math.cos(a))}px;--dy:${Math.round(r * Math.sin(a))}px;--delay:${(i % 5) * 60}ms"></i>`;
    }).join('') : '';
    return `<div class="avr-crest" aria-hidden="true"><div class="avr-rays"></div>
        <div class="avr-orb">${level && !m.special ? `<span>Stufe<b>${esc(level)}</b></span>` : sprite(icon)}</div>
        ${engraving()}<div class="avr-sparks">${lights}</div></div>`;
}

export function rewardsHtml(m, animated = true) {
    const rich = !!(m.victory || m.levels.length || m.rank || m.dungeon || m.special || m.learned.length || (m.guild && !m.registered));
    const title = heading(m);
    const prompt = m.levels.length && m.free ? 'points' : m.offers ? 'offers' : '';
    const subtitle = join([m.victory && title !== 'Sieg' && 'Sieg',
        m.dungeon && m.dungeon.name + (m.dungeon.floor ? ' · Ebene ' + m.dungeon.floor + ' geschafft' : ''),
        m.completed && (title === 'Auftrag erfüllt' ? m.completed : 'Auftrag erfüllt · ' + m.completed)]);
    const rewards = [
        m.rank && 'Rang ' + m.rank, m.guild && 'Gilde · ' + m.guild,
        ...m.learned.map(([type, name]) => title === type ? name : type + ' · ' + name),
    ].filter(Boolean);
    const levels = m.levels.length ? `<div class="avr-route">
        <span>Stufe ${esc(m.prior)}</span>${m.levels.map((lv, idx) =>
            `<strong style="--reveal:${Math.min(idx, 5) * 350 + 310}ms">→ ${esc(lv)}</strong>`).join('')}</div>` : '';
    const main = m.special;
    const itemText = ordinaryLoot(m.items);
    const icon = !rich && (m.registered || m.accepted || m.offers ? 'book' : m.gold ? 'coins' : 'chest');
    const special = main ? [main, ...m.items.filter(o => o.special && o !== main)].map(o =>
        `<div class="avr-gem"><strong>${esc(lootLine(o))}</strong><span>${esc(details(o))}</span></div>`).join('') : '';
    return `<article class="avr-toast ${rich ? 'avr-festival' : 'avr-brief'}${main ? ' avr-rare' : ''}${animated ? ' avr-animate' : ''}">
        <button type="button" class="avr-close" aria-label="Meldung schließen">×</button>
        ${rich ? medallion(m, animated) : sprite(icon)}
        <div class="avr-main">
            <div role="status" aria-atomic="true">
                ${subtitle ? `<div class="avr-cap">${esc(subtitle)}</div>` : ''}
                <div class="avr-head">${esc(title)}</div>
                ${m.accepted ? `<div class="avr-itemline">${esc(m.accepted)}</div>${m.slip ? '<small>Gildenschein im Gepäck</small>' : ''}` : ''}
                ${special}
                ${rewards.length ? `<div class="avr-learned">${esc(join(rewards))}</div>` : ''}
                <div class="avr-numbers">${levels}
                    ${m.xp ? `<strong class="avr-xp">${signed(m.xp)} XP</strong>` : ''}
                    ${m.gold ? `<strong>${signed(m.gold)} Gold</strong>` : ''}
                </div>
                ${itemText ? `<div class="avr-itemline">${esc(itemText)}</div>` : ''}
            </div>
            ${prompt ? `<button type="button" class="avr-cta" data-avs-open="character" data-avs-focus="${prompt}">${prompt === 'points' ?
                esc(m.free + (m.free === 1 ? ' Punkt verteilen' : ' Punkte verteilen')) : 'Entwicklung ansehen'} <span aria-hidden="true">›</span></button>` : ''}
        </div></article>`;
}

export function playRewards(host, api) {
    const m = rewardModel(api.receipt, api.content);
    if (!m) return;
    const animated = api.motion === 'full';
    host.innerHTML = rewardsHtml(m, animated);
    const plate = host.firstElementChild;
    // Keep both sizes until dismissed or invalidated. An older frame's cleanup
    // must target only its own plate, even if a new receipt has taken its place.
    const finish = () => plate.remove();
    plate.querySelector('.avr-close').onclick = finish;
    // The frame opens the selected book through the ordinary delegated click.
    plate.querySelector('.avr-cta')?.addEventListener('click', () => queueMicrotask(finish));
    api.onReward?.(m);
    return finish;
}
