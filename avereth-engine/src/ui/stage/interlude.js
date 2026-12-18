import { esc } from '../view/components.js';
import { portrait } from './portraits.js';
import { art } from './figures.js';
import { rig, playRig } from './rig.js';
import { tradeScene } from './interlude-model.js';
import { counter, ware } from './interlude-art.js';
import { goldPile } from './interlude-gold.js';

const dust = Array.from({ length: 28 }, (_, i) =>
    `<i style="left:${(i * 37 + 4) % 97}%;top:${(i * 61 + 9) % 99}%;--n:${i % 5};--t:-${i * .71}s"></i>`).join('');

// The pen is a repeating flourish, not a progress meter or countdown.
const pen = `<svg aria-hidden="true" viewBox="0 0 52 38" fill="none" stroke="currentColor">
    <path d="M2 32q12-8 9-1t10-2q2-4 3 2t8-2l9 1" pathLength="1" stroke-dasharray="1" />
    <g fill="#e1bd73"><path d="M10 31Q21 4 41 2L38 8l-7 1 4 1-3 5-7 1 3 1-4 4-7 1z"/>
    <path d="M7 34Q22 12 35 6" stroke="#655329" stroke-width="1.5"/></g></svg>`;

// Prefer different silhouettes. A stack can stand for a second example,
// but a single purchase must not produce another object on the table.
export function wares(goods) {
    const chosen=new Set();
    for (const o of goods) {
        chosen.add(ware(o));
        if (chosen.size===3) break;
    }
    const icons=[...chosen];
    if (icons.length===1 && (goods.length>1 || goods[0].units>1)) icons.push(icons[0]);
    return icons.map((icon,i) => `<div style="--j:${i}">${icon}</div>`).join('');
}

function stall(scene, api) {
    const { sale, shop, change, goods } = scene;
    const client={...api.hero,id:'pc',kind:'pc',look:api.look,stowed:true};
    const figure=rig(portrait(api.state || {},api.chat,client,api.content));
    return `<div class="avi-stall ${sale ? 'avi-sale' : 'avi-buy'}" aria-hidden="true">
        <div class="avi-counter">
            <div class="avi-client">${figure}</div>
            <div class="avi-vendor">${shop.resident?rig(shop):(api.art || art)(shop)}</div>
            ${counter}
            <div class="avi-caption"><span><em>${sale ? 'Sold' : 'Purchased'} · </em>${Math.abs(change)} Gold</span><b>${esc(shop.label)}</b></div>
            <div class="avi-goods">${wares(goods)}</div>${goldPile(change)}
        </div></div>`;
}

export function playInterlude(el, api) {
    return playCounter(el, api, api.motion === 'off' ? null : tradeScene(api));
}

export function playCounter(el, api, scene) {
    const rate = [1,2,3].includes(api.pace) ? api.pace : 1;
    const animated = api.motion === 'full' && !globalThis.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    const node = el.ownerDocument.createElement('div');
    node.className = 'avi-interlude' + (animated ? ' avi-moving' : '');
    node.style.setProperty('--avi-beat', (1000 / rate) + 'ms');
    node.innerHTML = (animated ? `<div class="avi-air" aria-hidden="true">${dust}</div>` : '') +
        (scene ? stall(scene, api) : '') +
        `<div class="avi-ink" role="status">${pen}<span></span></div>`;
    el.replaceChildren(node);
    const label = node.querySelector('.avi-ink span');
    let closing = false, disposed = false;
    const timers = [], animations = [];
    function later(ms, fn) {
        timers.push(setTimeout(() => {
            if (!disposed && node.parentNode === el) fn();
        }, ms / rate));
    }
    function update(phase) {
        if (closing || disposed) return;
        const text = (api.gesture==='trail' && !scene ? 'Tracking · ' : '') + (phase || 'Turn in progress');
        if (label.textContent !== text) label.textContent = text;
    }
    update(api.phase);
    if (scene && animated) {
        const pc = node.querySelector('.avi-client');
        const pose = (action, ms) => animations.push(...playRig(pc, action, ms / rate));
        pose('inspect', 1050);
        const seller=node.querySelector('.avi-vendor');
        if(seller?.querySelector?.('[data-resident]')){
            animations.push(...playRig(seller,'offer',1820/rate));
            later(1820,()=>animations.push(...playRig(seller,'idle',4100)));
        }
        later(1080, () => pose('trade', 1570));
        later(2750, () => pose('nod', 950));
        later(3720, () => pose('idle', 3250));
        // The separate, persistent gold plate already owns gain/pay.
        if (scene.change) later(1330, () => api.sfx?.('trade', { gain:.55, key:'counter' }));
    }
    function cancel() {
        if (disposed) return;
        disposed = true;
        timers.forEach(clearTimeout);
        animations.forEach(a => a.cancel());
        node.remove();
    }
    function finish() {
        if (closing || disposed) return;
        closing = true;
        timers.forEach(clearTimeout);
        node.classList.add('avi-going');
        later(animated ? 260 : 0, () => { cancel(); api.onDone?.(); });
    }
    return { trade:!!scene, update, finish, cancel };
}
