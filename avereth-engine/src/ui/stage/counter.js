import { skillSummary } from '../../context.js';
import { restoreText } from '../../v4/items.js';
import {gearFeature} from '../../gear.js';
import { tradeDraft, offerRows } from '../../trade_input.js';
import { shopKind } from '../../v4/counter.js';
import { learningNeed } from '../../v4/growth.js';
import { knownHandle, knownRole } from '../model/visibility.js';
import { el, line, button } from './guild-widgets.js';
import { art } from './counter-art.js';
import { counter, ware } from './interlude-art.js';
import { rig, playRig } from './rig.js';
import { portrait, propType } from './portraits.js';
import { fitting } from './counter-fit.js';

const titles = {smith:'Weaponsmith', armor:'Armory', herbs:'Alchemy', arcane:'Arcane workshop',
    loot:'Monster loot', goods:'Travel supplies', shop:'Trading post'};
const grade = {common:'Common', fine:'Fine', superior:'High quality', exceptional:'Masterwork', crude:'Rough'};
const number = v => v == null ? '–' : v.toLocaleString('de-DE');
function engraving(l) {
    const p = l.profile;
    if (p?.kind === 'restore') return art('flask', 50, {hp:353,mp:208,sta:154}[p.resource]);
    if (p?.kind === 'gear') return art(p.slot === 'armor' ? 'heavy' : p.slot === 'weapon' ? propType(l.what) : 'shield',
        50, {fine:171,superior:209,exceptional:275}[p.quality]);
    return /claw/i.test(l.what) ? art('bone') : ware({name:l.what});
}
function difference(parent, [title, a, b]) {
    const row = el('div', 'ct-diff');
    row.append(el('span','',title), el('b',b != null && b > a ? 'ct-up' : 'ct-down', number(a) + ' → ' + number(b)));
    parent.append(row);
}
function face(parent, f, api, inspect = false) {
    for(const a of parent.getAnimations({subtree:true}))a.cancel();
    parent.innerHTML = rig(f);
    if (api.motion !== 'full' || globalThis.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return;
    playRig(parent,'idle', f.kind === 'pc' ? 3500 : 4050);
    if (inspect) playRig(parent, 'inspect', 790);
}

/**
 * GPT-HU-06: die Zeilen des Tresens. Ein Los, dessen Preis sich nicht auf ganze Gold je Stück teilt (2 Gold für 3), wird
 * in ganzen Losen gewählt und als Lospreis gezeigt (trade.js linePrice); ein Regal ohne Grenze (MAX_SAFE_INTEGER) ist
 * "vorrätig", keine Zahl, ohne Höchstmenge im Feld.
 */
export function counterRows(s, offers) {
    return offers.flatMap(offer => offerRows(s,offer).rows.filter(r => r.max > 0).map(r => {
        const lot = Math.max(1, r.line.qty ?? 1), step = r.line.price_gold % lot === 0 ? 1 : lot;
        return {...r, max:r.line.kind === 'service' ? 1 : r.max, offer, step, price:r.line.price_gold / lot,
            cost:n => step === 1 ? n * (r.line.price_gold / lot) : (n / lot) * r.line.price_gold,
            tag:step === 1 ? (r.line.price_gold / lot) + ' G' : r.line.price_gold + ' G je ' + lot};
    }));
}
export const unlimited = r => !Number.isSafeInteger(r.max) || r.max >= Number.MAX_SAFE_INTEGER;
export const stock = (r, where) => unlimited(r) ? 'in stock' : r.max + where;

// Only the order lives in this view. The host owns the turn, funds and stock.
export function mountCounter(api, stamp, page, party, offers, pick) {
    const { state:s, content, trade } = api;
    const kind = shopKind(s, party, content) || 'shop';
    const gold = s.entities.pc.sheet.gold;
    const all = counterRows(s, offers);
    const main = el('div','ct-main');
    const stage = el('div','ct-stage ct-'+kind);
    const hero = el('div','ct-hero'), vendor = el('div','ct-vendor'), desk = el('div','ct-desk'), sign = el('div','ct-sign');
    const who = knownHandle(s,content,party);
    sign.append(el('small','',s.scene.place),el('strong','',kind==='smith' && /\bfletcher\b/i.test(knownRole(s,party)) ? 'Fletcher' : titles[kind]));
    desk.innerHTML = counter;
    const token = el('div','ct-token');
    stage.append(sign, vendor, desk, token, hero, el('span','ct-name',who));
    face(vendor,portrait(s,api.chat,{id:party,kind:'npc',label:who},content),api);
    const detail = el('div','ct-detail'), shelf = el('div','ct-shelf'), scroll = el('div','ct-scroll');
    const nav = el('div','ct-nav'), tools = el('div','ct-tools'), goods = el('div','ct-goods');
    const foot = el('div','ct-foot g-steps'), tally = button('',()=>{
        review=!review;
        draw();
        tools.scrollIntoView({block:'nearest'});
    },'ct-tally'), money = el('div','ct-money');
    const tip = el('div','ct-tip');
    tip.setAttribute('role','status');
    let sale = !!all[0]?.offer.bid, chosen, affordable = false, compact = false, locked = false;
    let review=false;
    const cart = new Map(), controls = new Map(), invalid = new Map();
    const signature = JSON.stringify([stamp, party, offers, all.map(r=>r.max)]);
    const remembered = api.memory?.basket;
    if (remembered?.signature === signature) {
        sale = remembered.sale;
        compact = remembered.compact;
        affordable = remembered.affordable;
        review = remembered.review;
        chosen = all[remembered.chosen];
        for(const [index,value] of remembered.invalid) invalid.set(all[index],value);
        for (const [index,n] of remembered.rows) cart.set(all[index],n);
    }
    const search = el('input');
    if(remembered?.signature===signature) search.value=remembered.search;
    search.type = 'search';
    search.placeholder = 'Item, rank, quality…';
    search.setAttribute('aria-label','Search goods');
    search.addEventListener('input', draw);
    const filter = button('Affordable',() => { affordable = !affordable; draw(); });
    const layout = button('List',() => { compact = !compact; draw(); });
    tools.append(search,filter,layout);
    const talk = button('Conversation',() => {
        if (stamp !== trade.revision()) return api.notify('Scene changed.');
        if (trade.draftText(chosen ? 'I ask ' + who + ' about ' + chosen.line.what + '.' : 'I talk to ' + who + '.')) api.close();
    });
    function switchSide(next) {
        if(next===sale)return;
        if (!all.some(r => !!r.offer.bid === next)) return pick(next ? 'inventory' : 'catalog');
        sale = next;
        review=false;
        invalid.clear();
        chosen = null;
        affordable = false;
        search.value = '';
        cart.clear();
        draw();
    }
    const buy = button('Buy',() => switchSide(false)), sell = button('Sell',() => switchSide(true));
    if (!all.some(r => r.offer.bid)) sell.textContent = 'Request a bid';
    if (!all.some(r => !r.offer.bid)) buy.textContent = 'Ask about stock';
    nav.append(buy,sell,talk);
    const reset = button('Clear',() => { cart.clear(); invalid.clear(); review=false; draw(); });
    // CP317-04 (.317): a sale in the cart of a manual an open learning goal needs says so; selling his only source for it
    // asks once more for this very cart (no lock: the sale stays his choice)
    let armed = null;
    const needs = () => sale ? [...cart.keys()].map(r => r.line.object ? learningNeed(s, content, r.line.object) : null).filter(Boolean) : [];
    const cartKey = () => JSON.stringify(order(s)?.selection || null);
    const send = button('', e => {
        if (locked || invalid.size || e.detail > 1 || api.blocked) return;
        if (stamp !== trade.revision()) return api.notify('Scene changed. Reopen trade.');
        if (needs().some(n => n.last) && armed !== cartKey()) { armed = cartKey(); return update(); }
        const result = order(trade.live());
        if (!result?.ok || !result.routine || JSON.stringify(result.selection) !== JSON.stringify(order(s)?.selection))
            return api.notify('Stock or price changed. Select again.');
        locked = true;
        send.disabled = true;
        if (trade.submit({...result,direct:true},stamp,false)) api.close();
        else { locked = false; update(); }
    },'g-primary');
    const amounts = el('div','ct-amounts');
    amounts.append(tally,money,tip);
    foot.append(amounts,reset,send);
    scroll.append(nav,tools,goods);
    shelf.append(scroll,foot);
    main.append(stage,detail,shelf);
    page.replaceChildren(main);

    function order(state) {
        const first = cart.keys().next().value;
        if (!first) return null;
        const multi = [...cart.keys()].some(r=>r.offer.id !== first.offer.id);
        const rows = [...cart].map(([r,units]) => ({id:r.line.id, units, ...(multi ? {offer:r.offer.id} : {})}));
        return tradeDraft(state,content,{kind:'trade.accept',party,offer:multi ? null : first.offer.id,rows});
    }
    function update() {
        if (api.memory) api.memory.basket = {signature,sale,compact,review,affordable,search:search.value,
            chosen:all.indexOf(chosen),invalid:[...invalid].map(([r,v])=>[all.indexOf(r),v]),rows:[...cart].map(([r,n])=>[all.indexOf(r),n])};
        for (const [r, paint] of controls) paint(cart.get(r) || 0);
        const draft = order(s);
        const total = [...cart].reduce((n,[r,q]) => n + r.cost(q), 0);
        const after = gold + (sale ? total : -total);
        const count=new Set([...cart.keys(),...invalid.keys()]).size;
        tally.disabled=!count;
        tally.setAttribute('aria-pressed',String(review));
        tally.textContent=review?'‹ Back to offer':count?'View cart · '+count:'Empty cart';
        tally.title=[...cart].map(([r,n])=>n+' × '+r.line.what).join(' · ');
        money.textContent = gold + ' Gold  →  ' + after + ' Gold';
        money.classList.toggle('ct-down',after < 0);
        tip.textContent = after < 0 ? 'Short by ' + (-after) + ' Gold.' : draft?.reason || '';
        const need = needs(), last = need.some(n => n.last), confirm = last && armed === cartKey();
        if (need.length) tip.textContent = [tip.textContent, ...need.map(n => '⚠ ' + n.text.charAt(0).toUpperCase() + n.text.slice(1) + '.'), confirm ? 'Sell it anyway?' : ''].filter(Boolean).join(' ');
        send.disabled = !!api.blocked || !draft?.ok || !draft.routine || locked;
        reset.disabled = !count;
        if(invalid.size){
            const r=invalid.keys().next().value;
            const need = r.offer.bid && r.line.object ? learningNeed(s, content, r.line.object) : null;
            tip.textContent = r.line.what + ' · ' + (r.step > 1 ? 'Lots of ' + r.step : 'Full quantity') + (unlimited(r) ? ' to select.' : ' between 0 and ' + r.max + ' to select.') + (need ? ' ⚠ ' + need.text.charAt(0).toUpperCase() + need.text.slice(1) + '.' : '');
            send.disabled=true;
        }
        send.textContent = (sale ? (confirm ? 'Confirm sale' : 'Sell') : 'Buy') + (total ? ' · ' + total + ' Gold' : '');
    }
    function inspect(r, wear = false) {
        chosen = r;
        if(api.memory?.basket?.signature===signature)api.memory.basket.chosen=all.indexOf(r);
        const l = r?.line, p = l?.profile || s.objects[l?.object]?.profile;
        const fit = l && !sale && fitting(s,content,l);
        const tried = !!(fit?.preview && wear);
        face(hero,portrait(tried ? fit.preview : s,api.chat,{kind:'pc',id:'pc',look:api.look},content),api,tried);
        hero.dataset.grade = tried ? p.quality : '';
        token.innerHTML = l ? engraving({...l,profile:p || s.objects[l.object]?.profile}) : '';
        detail.replaceChildren();
        for (const [row,paint] of controls) paint(cart.get(row) || 0);
        if (!l) return;
        const head = el('div','ct-focus');
        head.append(el('strong','',l.what));
        const terms = button('Negotiate', event=>{
            if(locked || api.blocked || event.detail>1)return;
            const ask=state=>tradeDraft(state,content,{kind:'trade.ask',party,offer:r.offer.id,focus:l.id});
            if (trade.revision()!==stamp) return api.notify('Trade changed. Reopen the offer.');
            const now=ask(trade.live());
            if (!now.ok || JSON.stringify(now)!==JSON.stringify(ask(s))) return api.notify('Offer changed. Select again.');
            locked=true;
            if(trade.submit(now,stamp,false))api.close();
            else locked=false;
        });
        terms.title='Ask about this item. No purchase, sale or discount is confirmed.';
        terms.disabled=!!api.blocked;
        head.append(terms);
        if (fit?.preview) {
            const toggle = button(tried ? 'Reset' : 'Try on', () => {
                inspect(r,!tried);
                detail.querySelector('button').focus({preventScroll:true});
            });
            toggle.setAttribute('aria-pressed',String(tried));
            head.append(toggle);
        }
        detail.append(head);
        const feature=gearFeature(p||s.objects[l.object]?.profile);
        if (feature) detail.append(el('p','',feature));
        for (const note of fit?.notes||[]) if (note!==feature) detail.append(el('small','',note));
        if (fit) {
            detail.append(el('small','',line(tried ? 'Try on' : 'Compare','Equipped',fit.name)));
            if (fit.blocked) return detail.append(el('p','ct-down','Rank too low.'));
            for (const stat of fit.stats) difference(detail,stat);
            if (fit.skills.length) {
                detail.append(el('small','ct-caption','Learned · base power per hit'));
                for (const change of fit.skills) difference(detail,change);
            } else detail.append(el('small','','No change to the base power of learned attacks.'));
        } else if (p?.kind === 'restore') {
            detail.append(el('p','',line('On use','+' + restoreText(s,content,p),p.uses + ' Use')));
        } else if (p?.kind === 'skill_source') {
            const card=content.skills.get(p.skill);
            detail.append(el('p','',card ? skillSummary(card) : line(p.title, p.rank, p.fn)),
                el('small','',p.source==='manual' ? 'Study after purchase in Growth · Practice' : 'Purchase only · use separately to learn'));
        } else if (l.kind === 'service') {
            const info = {lodging:'Pay for lodging · rest separately',meal:'Pay for meal · eat separately',
                healing:'Immediate treatment · up to ' + content.rules.recovery.treatment_pct + ' % of max HP',
                training:'Pay for lessons · study separately'};
            detail.append(el('p','',info[l.service]));
        } else detail.append(el('p','',line(stock(r, sale ? ' in pack' : ' available'), r.step > 1 ? r.tag : r.price + ' gold each')));
        if (r.offer.stock === 'counter' && sale) detail.append(el('small','ct-caption',
            ((s.objects[l.object]?.kind === 'resource' && (s.objects[l.object]?.material || s.objects[l.object]?.source?.how === 'loot')) ? '¾ market price · rounded' : '½ market price · rounded down') + ' · capped at purchase price'));
    }
    function draw() {
        buy.setAttribute('aria-pressed',String(!sale));
        sell.setAttribute('aria-pressed',String(sale));
        filter.hidden = sale || review;
        search.hidden=review;
        filter.setAttribute('aria-pressed',String(affordable));
        layout.textContent = compact ? 'Regal' : 'List';
        goods.classList.toggle('ct-list',compact);
        goods.replaceChildren();
        controls.clear();
        const needle=search.value.trim().toLocaleLowerCase('de');
        const matches = all.filter(r => {
            if(review)return cart.has(r)||invalid.has(r);
            if(!!r.offer.bid!==sale || (affordable && r.price>gold))return false;
            const p=r.line.profile || s.objects[r.line.object]?.profile || {};
            return line(r.line.what,gearFeature(p),p.rank && 'Rank '+p.rank,grade[p.quality]).toLocaleLowerCase('de').includes(needle);
        });
        for (const r of matches) {
            const {line:l, max, price, step} = r;
            const endless = unlimited(r);
            const card = el('div','ct-card');
            const view = button('',() => inspect(r), 'ct-view');
            const symbol = el('span','ct-symbol');
            symbol.innerHTML = engraving({...l,profile:l.profile || s.objects[l.object]?.profile});
            const desc = el('span','ct-desc');
            const p = l.profile || s.objects[l.object]?.profile || s.objects[l.object] || {};
            card.dataset.grade = p.quality || '';
            desc.append(el('strong','',l.what),el('small','',line(p.rank && 'Rank '+p.rank,grade[p.quality],restoreText(s,content,p) || p.effects?.[0]?.name,stock(r,' available'))));
            const cost=el('b',price > gold && !sale ? 'ct-down' : '',r.tag);
            view.append(symbol,desc,cost);
            const qty = el('div','ct-qty');
            function set(n) {
                if (!Number.isSafeInteger(n) || n < 0 || n > max || n % step !== 0) {
                    invalid.set(r,input.value);
                    update();
                    return;
                }
                invalid.delete(r);
                if (n) cart.set(r,n);
                else cart.delete(r);
                if(review && !n){
                    if(!cart.size && !invalid.size)review=false;
                    draw();
                    (review?tally:search).focus({preventScroll:true});
                    return;
                }
                if (r !== chosen) inspect(r);
                update();
            }
            const minus = button('−',() => set((cart.get(r)||0)-step));
            const input = el('input');
            input.type = 'number';
            input.min = 0;
            if (!endless) input.max = max;
            input.step = step;
            input.setAttribute('aria-label','Quantity ' + l.what);
            input.addEventListener('input',() => {
                const empty = !input.value;
                set(input.validity.badInput || (empty && review) ? NaN : +input.value);
                if (empty) input.value = '';
            });
            input.addEventListener('blur',() => updateInput());
            const plus = button('+',() => set((cart.get(r)||0)+step));
            const take = button(max === 1 ? 'Add' : 'All',() => set(cart.get(r) === max ? 0 : max));
            minus.setAttribute('aria-label','Less ' + l.what);
            plus.setAttribute('aria-label','More ' + l.what);
            if (max > 1) qty.append(minus,input,plus);
            if (!endless) qty.append(take);
            const updateInput = () => {
                input.setAttribute('aria-invalid',String(invalid.has(r)));
                if(input!==document.activeElement || !invalid.has(r))input.value = invalid.get(r) ?? cart.get(r) ?? 0;
            };
            controls.set(r,n => {
                view.setAttribute('aria-pressed',String(chosen === r));
                card.classList.toggle('ct-picked',n > 0);
                if(review)cost.textContent=invalid.has(r)?'–':step > 1 ? n+' × ('+r.tag+') = '+r.cost(n)+' G' : n+' × '+price+' = '+r.cost(n)+' G';
                updateInput();
                minus.disabled = !n;
                plus.disabled = n + step > max;
                take.textContent = n === max ? 'Remove' : max === 1 ? 'Add' : 'All';
                take.setAttribute('aria-label',take.textContent + ' ' + l.what);
            });
            card.append(view,qty);
            goods.append(card);
        }
        if (!matches.length) goods.append(el('p','','No matching goods.'));
        if (!matches.includes(chosen) || !detail.childElementCount) inspect(matches.includes(chosen)?chosen:matches[0]);
        update();
    }
    draw();
    let timer;
    const receipt = api.memory?.lastTrade;
    if (receipt?.party === party) {
        const note = el('div','ct-receipt', (receipt.direction === 'sell' ? 'Sold  +' : 'Bought  −') + receipt.total_gold + ' Gold');
        note.setAttribute('role','status');
        stage.append(note);
        if (api.motion === 'full' && !globalThis.matchMedia?.('(prefers-reduced-motion: reduce)').matches) {
            playRig(vendor,'nod',750);
            for (let j = 0; j < 5; j++) {
                const coin = el('i','ct-coin');
                stage.append(coin);
                const x = receipt.direction === 'sell' ? -80 : 80;
                coin.animate([{transform:'translate('+(-x)+'px,0)'},{transform:'translate(0,-70px)'},
                    {transform:'translate('+x+'px,0)',opacity:0}],{duration:570,delay:j*65,fill:'backwards'}).finished.then(()=>coin.remove(),()=>coin.remove());
            }
        }
        timer=setTimeout(() => note.remove(),2400);
        delete api.memory.lastTrade;
    }
    return ()=>{
        clearTimeout(timer);
        for(const a of stage.getAnimations({subtree:true}))a.cancel();
    };
}
