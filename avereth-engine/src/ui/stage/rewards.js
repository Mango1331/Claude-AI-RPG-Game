import { esc } from '../view/components.js';
import { rewardModel } from './rewards-model.js';
export { arrowsLeft } from './rewards-model.js';
import { rig, playRig } from './rig.js';

// The burst, engraving and orbiting sparks are scenery, not part of game time.
// There is one self-contained presentation for a receipt, no action queue.
const sprite = icon => `<i class="avr-art avr-${icon}" aria-hidden="true"></i>`;
const signed = n => (n > 0 ? '+' : '−') + Math.abs(n);
const lootLine = o => `${o.count > 1 ? o.count + ' × ' : ''}${o.name}`;
const join = rows => rows.filter(Boolean).join(' · ');
const details = o => join([o.quality, o.rank && 'Rank ' + o.rank, o.effects, o.worth != null && 'Market price ' + o.worth + ' Gold']);

function ordinaryLoot(items) {
    // Two drops with the same label but different effects are still distinct.
    const rows = new Map();
    for (const o of items) {
        if (o.special) continue;
        const key = JSON.stringify([o.name, o.icon, details(o)]);
        const total = (rows.get(key)?.count || 0) + o.count;
        rows.set(key, { name: o.name, count: total });
    }
    return join([...rows.values()].slice(0, 3).map(lootLine).concat(rows.size > 3 && '+' + (rows.size - 3) + ' more'));
}
const victoryTitle = m => m.boss ? 'Boss defeated' : m.elite ? 'Elite victory' : 'Victory';
function skillLine({ name, from, to, need }) {
    const promoted = to.prof > from.prof;
    const mastered = to.prof === 5;
    const level = promoted ? `P${from.prof} → P${to.prof}` : `P${to.prof}`;
    const amount = mastered ? 'Mastered' : `${promoted ? '' : from.pp + ' → '}${to.pp}/${need} PP`;
    return `<div class="avr-pp${promoted ? ' avr-up' : ''}${mastered ? ' avr-mastered' : ''}">
        <span>${esc(name)}</span><b>${esc(level)}</b><span>${esc(amount)}</span>
        <div aria-hidden="true" style="--avr-from:${from.pp / need};--avr-to:${mastered ? 1 : to.pp / need}"></div>
    </div>`;
}

function heading(m) {
    if (m.special) return 'Special loot';
    if (m.rank) return 'Rank up';
    if (m.levels.length > 1) return 'Multiple levels gained';
    if (m.levels.length) return 'Level up';
    if (m.learned.length) return m.learned[0][0];
    if (m.registered) return 'Registered with the guild';
    if (m.guild) return 'Guild rank';
    if (m.dungeon) return 'Floor cleared';
    if (m.completed) return 'Quest complete';
    if (m.accepted) return 'Quest accepted';
    if (m.victory) return victoryTitle(m);
    if (m.offers) return 'Upgrade available';
    if (m.gold) return m.gold < 0 ? 'Paid' : 'Received';
    if (m.received) return 'Received';
    if (m.transfer) return 'Hand over';
    return m.items.length ? 'Loot' : 'Experience';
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
function emblem(m, icon, animated) {
    // Let each legitimately gained level cross the centre of the seal. The
    // separate text route stays available at every frame and without motion.
    if (m.levels.length && !m.special) {
        const run = animated ? m.levels.slice(-8) : m.levels.slice(-1);
        const numbers = run.map((n, i) => `<b style="--at:${i * .56}">${esc(n)}</b>`).join('');
        return `<span>Level<span class="avr-count">${numbers}</span></span>`;
    }
    if (/\btrophy\b/i.test(m.special?.name)) {
        return `<svg class="avr-trophy" viewBox="0 0 100 100" stroke="#573018" stroke-width="2">
            <path fill="none" stroke="#d7a353" stroke-width="6" d="M25 25H8Q9 55 38 55M75 25H92Q91 55 62 55"/>
            <path fill="#edb64a" d="M42 54H58L55 72L70 79V86H30V79L45 72Z"/>
            <path fill="#dda14f" d="M23 18H77Q73 59 50 62Q27 59 23 18"/>
            <path fill="#865026" stroke="none" d="M57 23H71Q69 52 50 57Q59 44 57 23"/>
            <path fill="#fff1a7" stroke="none" d="M29 22H37L40 50Q32 46 29 22"/>
            <path fill="#fff1a7" d="M20 14H80V22H20Z M26 80H74V88H26Z"/>
            <path fill="#51ecff" d="M50 28L58 38 50 51 42 38Z"/>
        </svg>`;
    }
    return sprite(icon);
}
function medallion(m, animated) {
    const icon = m.special?.icon || (m.learned.length ? 'book' : m.items.length ? 'chest' : 'shield');
    const lights = animated ? Array.from({ length: m.boss ? 50 : m.elite ? 34 : 18 }, (_, i) => {
        const a = i * 2.4, r = 65 + i % 7 * 12;
        return `<i style="--dx:${Math.round(r * Math.cos(a))}px;--dy:${Math.round(r * Math.sin(a))}px;--delay:${(i % 5) * 60}ms"></i>`;
    }).join('') : '';
    const cameo = m.victory || m.learned.length || m.levels.length;
    const award = emblem(m, icon, animated);
    const flying = m.boss || m.elite || m.dungeon;
    return `<div class="avr-crest${cameo ? ' avr-cameo' : ''}" aria-hidden="true">
        ${flying ? '<i class="avr-banner"></i><i class="avr-banner avr-opposite"></i>' : ''}
        <div class="avr-rays"></div><div class="avr-orb">${cameo ? '' : award}</div>
        ${m.boss ? '<div class="avr-corona"></div><div class="avr-corona avr-echo"></div>' : ''}
        ${engraving()}<div class="avr-sparks">${lights}</div>
        ${cameo ? `<div class="avr-champion">${rig(m.hero)}</div><div class="avr-award">${award}</div>` : ''}
        </div>`;
}

const charter=`<svg viewBox="0 0 64 72" class="avr-charter" aria-hidden="true">
    <g transform="rotate(-9 30 32)" stroke="#874728" stroke-linejoin="round">
        <path fill="#f3d099" d="M8 5H49Q54 5 54 14H48V53Q48 60 41 60H9Q4 58 4 52H9V7Z"/>
        <path fill="#bc824d" d="M4 52H38Q38 60 43 60H9Q4 59 4 52M48 14V6Q54 5 54 14Z"/>
        <path fill="none" stroke-width="2" d="M15 17H40M15 23H32M15 29H38M15 35H29"/>
    </g>
    <g class="avr-wax">
        <path fill="#b33329" stroke="#4a171e" d="M38 43L31 68 39 63 42 70 48 53 53 68 56 60 63 63 55 42Z"/>
        <circle cx="46" cy="42" r="14" fill="#932330" stroke="#ffc780" stroke-width="1.5"/>
        <circle cx="46" cy="42" r="10.5" stroke="#e56945" fill="none"/>
        <path fill="#ffd57e" d="M46 32L49 39 55 42 49 45 46 52 43 45 37 42 43 39Z"/>
    </g></svg>`;

export function rewardsHtml(m, animated = true, pace = 1) {
    const rich = !!(m.victory || m.levels.length || m.rank || m.dungeon || m.special || m.learned.length || (m.guild && !m.registered));
    const title = heading(m);
    const review = m.choices?.length ? m.choices.map(o=>`<div><b>${esc(o.name)}</b> ${esc(o.reason || '')}</div>`).join('') : '';
    const subtitle = join([m.victory && title !== victoryTitle(m) && victoryTitle(m),
        m.dungeon && m.dungeon.name + (m.dungeon.floor ? ' · Floor ' + m.dungeon.floor + ' cleared' : ''),
        m.completed && (title === 'Quest complete' ? m.completed : 'Quest complete · ' + m.completed)]);
    const rewards = [
        m.rank && 'Rank ' + m.rank, m.guild && 'Guild · ' + m.guild,
        ...m.learned.map(([type, name]) => title === type ? name : type + ' · ' + name),
    ].filter(Boolean);
    const levels = m.levels.length ? `<div class="avr-route">
        <span>Level ${esc(m.prior)}</span>${m.levels.map((lv, idx) =>
            `<strong style="--reveal:${Math.max(0, idx - Math.max(0, m.levels.length - 8)) * .56 + .75}">→ ${esc(lv)}</strong>`).join('')}</div>` : '';
    const main = m.special;
    const itemText = ordinaryLoot(m.items);
    const icon = !rich && (m.registered || m.accepted || m.offers ? 'book' : m.gold ? 'coins' : 'chest');
    const special = main ? [main, ...m.items.filter(o => o.special && o !== main)].map(o =>
        `<div class="avr-gem"><strong>${esc(lootLine(o))}</strong><span>${esc(details(o))}</span></div>`).join('') : '';
    const kind = m.boss ? 'boss' : m.elite ? 'elite' : m.learned.length ? 'study' : m.levels.length ? 'level' : m.victory ? 'victory' : 'ordinary';
    return `<article class="avr-toast ${rich ? 'avr-festival' : 'avr-brief'}${main ? ' avr-rare' : ''}${animated ? ' avr-animate' : ''}"
        data-honor="${kind}" style="--avr-step:${1000 / ([1,2,3].includes(pace) ? pace : 1)}ms">
        <button type="button" class="avr-close" aria-label="Dismiss">×</button>
        ${rich ? medallion(m, animated) : m.registered || m.accepted || m.completed ? charter : sprite(icon)}
        <div class="avr-main">
            <div role="status" aria-atomic="true">
                ${subtitle ? `<div class="avr-cap">${esc(subtitle)}</div>` : ''}
                <div class="avr-head">${esc(title)}</div>
                ${m.accepted ? `<div class="avr-itemline">${esc(m.accepted)}</div>${m.slip ? '<small>Guild slip in pack</small>' : ''}` : ''}
                ${review ? `<div class="avr-learned">Growth · review now or later${review}</div>` : ''}
                ${special}
                ${rewards.length ? `<div class="avr-learned">${esc(join(rewards))}</div>` : ''}
                <div class="avr-numbers">${levels}
                    ${m.xp ? `<strong class="avr-xp">${signed(m.xp)} XP</strong>` : ''}
                    ${m.gold ? `<strong>${signed(m.gold)} Gold</strong>` : ''}
                </div>
                ${itemText ? `<div class="avr-itemline">${esc(itemText)}</div>` : ''}
                ${(m.progress || []).map(skillLine).join('')}
                ${(m.missed || []).map(x => `<div class="avr-pp avr-pp-missed"><span>${esc(x.name)}</span><b>No PP</b><span>${esc(x.why)}</span></div>`).join('')}
                ${m.arrows ? `<div class="avr-arrows" data-avr-arrows>${esc(arrowLine(m.arrows))}</div>` : ''}
            </div>
            <div class="avr-choices">
            ${m.levels.length && m.free ? `<button type="button" class="avr-cta" data-avs-open="character" data-avs-focus="points">${esc('Assign ' + m.free + (m.free === 1 ? ' point' : ' points'))}</button>` : ''}
            ${m.offers ? '<button type="button" class="avr-cta" data-avs-open="character" data-avs-focus="offers">Review growth</button>' : ''}
            ${m.arrows?.n ? `<button type="button" class="avr-cta" data-avr-recover ${m.arrows.blocked ? 'disabled aria-disabled="true"' : ''} title="${esc(m.arrows.blocked || m.arrows.text + ' · quiver first, the rest into the pouch')}">${esc('Gather ' + m.arrows.n + (m.arrows.n === 1 ? ' arrow' : ' arrows'))}</button>` : ''}
            </div>
        </div></article>`;
}

// U38-06 (.321): "Arrows: 2 of 3 can be gathered here · once, gone when he leaves" (also "0 of 3"), and why not yet
function arrowLine(a) {
    const head = `Arrows: ${a.got} of ${a.fired} can be gathered`;
    if (!a.n) return head + '.';
    const all = a.n > a.got ? ` (${a.n} lying here in all)` : '';
    return head + all + (a.blocked ? ` · ${a.blocked}.` : ' · once, here; gone when he leaves.');
}

export function playRewards(host, api) {
    return playPlate(host, api, rewardModel(api.receipt, api.content));
}

export function playPlate(host, api, m) {
    if (!m) return;
    const animated = api.motion === 'full' && !globalThis.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    const view = api.look && m.hero ? {...m,hero:{...m.hero,look:api.look}} : m;
    host.innerHTML = rewardsHtml(view, animated, api.pace);
    const plate = host.firstElementChild;
    const actor = animated && plate.querySelector('.avr-champion');
    const animations = actor ? playRig(actor, m.victory ? 'victory' : m.learned.length ? 'inspect' : 'nod',
        (m.boss ? 3480 : m.victory ? 2510 : 1950) / (api.pace || 1)) : [];
    // Keep both sizes until dismissed or invalidated. An older frame's cleanup
    // must target only its own plate, even if a new receipt has taken its place.
    // Naturtest .307 N2: over the combat board the plate lets clicks through to the figures (rewards.css); the player's next
    // step on the board (a figure, a skill, a movement) closes it: the receipt was seen. Elsewhere it waits as before.
    const field = host.parentElement;
    const onward = (e) => {
        if (!plate.contains(e.target) && field.closest('#avs-stage')?.classList.contains('avs-fighting')) finish();
    };
    const finish = () => {
        for (const handle of animations) handle.cancel();
        field?.removeEventListener?.('pointerdown', onward, true);
        plate.remove();
    };
    field?.addEventListener?.('pointerdown', onward, true);
    plate.querySelector('.avr-close').onclick = finish;
    // The frame opens the selected book through the ordinary delegated click.
    // .318: gathering the arrows is the #quiver recover command (booked once; the plate closes with it)
    plate.querySelector('[data-avr-recover]')?.addEventListener('click', () => api.command?.('#quiver recover'));
    plate.addEventListener('click', e => { if (e.target.closest('.avr-cta')) queueMicrotask(finish); });
    api.onReward?.(m);
    return finish;
}
