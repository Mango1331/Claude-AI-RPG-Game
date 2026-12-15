import { tradeDraft, offerRows } from '../../trade_input.js';
import { shopKind } from '../../v4/counter.js';
import { knownHandle } from '../model/visibility.js';
import { el, line, button } from './guild-widgets.js';
import { art } from './counter-art.js';
import { counter, ware } from './interlude-art.js';
import { rig, playRig } from './rig.js';
import { portrait, propType } from './portraits.js';
import { fitting } from './counter-fit.js';

const titles = {smith:'Waffenschmiede', armor:'Rüstkammer', herbs:'Alchemie', arcane:'Arkanes Atelier',
    loot:'Monsterbeute', goods:'Reisebedarf', shop:'Warenhandel'};
const grade = {common:'Gewöhnlich', fine:'Fein', superior:'Hochwertig', exceptional:'Meisterlich', crude:'Grob'};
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
// Stage costumes illustrate the disclosed trade only. They are never NPC facts.
function costume(kind, person) {
    const suit = {
        armor:['warrior','short','blond','coal','steel'], smith:['warrior','tied','copper','crimson','bronze'],
        herbs:['mage','braid','silver','pine','jade'], arcane:['mage','curls','black','plum','gold'],
        goods:['rogue','short','ash','ivory','iron'], loot:['rogue','swept','copper','coal','bronze'],
    }[kind];
    if (!suit) return person;
    const [archetype,hair,hairColor,cloth,armor] = suit;
    return {kind:'shopkeeper', archetype, weapon:'', look:{hair,hairColor,cloth,armor}};
}

function face(parent, f, api, inspect = false) {
    parent.innerHTML = rig(f);
    if (api.motion !== 'full' || globalThis.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return;
    playRig(parent,'idle', f.kind === 'pc' ? 3500 : 4050);
    if (inspect) playRig(parent, 'inspect', 790);
}

// Only the order lives in this view. The host owns the turn, funds and stock.
export function mountCounter(api, stamp, page, party, offers, pick) {
    const { state:s, content, trade } = api;
    const kind = shopKind(s, party, content) || 'shop';
    const gold = s.entities.pc.sheet.gold;
    const all = offers.flatMap(offer => offerRows(s,offer).rows.filter(r => r.max > 0).map(r =>
        ({...r, max:r.line.kind === 'service' ? 1 : r.max, offer, price:r.line.price_gold / r.line.qty})));
    const main = el('div','ct-main');
    const stage = el('div','ct-stage ct-'+kind);
    const hero = el('div','ct-hero'), vendor = el('div','ct-vendor'), desk = el('div','ct-desk'), sign = el('div','ct-sign');
    const who = knownHandle(s,content,party);
    sign.append(el('small','',s.scene.place),el('strong','',titles[kind]));
    desk.innerHTML = counter;
    const token = el('div','ct-token');
    stage.append(sign, vendor, desk, token, hero, el('span','ct-name',who));
    face(vendor, costume(kind, portrait(s,api.chat,{id:party,kind:'npc',label:who},content)),api);
    const detail = el('div','ct-detail'), shelf = el('div','ct-shelf'), scroll = el('div','ct-scroll');
    const nav = el('div','ct-nav'), tools = el('div','ct-tools'), goods = el('div','ct-goods');
    const foot = el('div','ct-foot g-steps'), tally = el('div','ct-tally'), money = el('div','ct-money');
    const tip = el('div','ct-tip');
    tip.setAttribute('role','status');
    let sale = !!all[0]?.offer.bid, chosen, affordable = false, compact = false, locked = false;
    const cart = new Map(), controls = new Map();
    const signature = JSON.stringify([stamp, party, offers, all.map(r=>r.max)]);
    const remembered = api.memory?.basket;
    if (remembered?.signature === signature) {
        sale = remembered.sale;
        compact = remembered.compact;
        for (const [index,n] of remembered.rows) cart.set(all[index],n);
    }
    const search = el('input');
    search.type = 'search';
    search.placeholder = 'Ware suchen …';
    search.setAttribute('aria-label','Ware suchen');
    search.addEventListener('input', draw);
    const filter = button('Bezahlbar',() => { affordable = !affordable; draw(); });
    const layout = button('Liste',() => { compact = !compact; draw(); });
    tools.append(search,filter,layout);
    const talk = button('Gespräch',() => {
        if (stamp !== trade.revision()) return api.notify('Die Szene hat sich geändert.');
        if (trade.draftText(chosen ? 'I ask ' + who + ' about ' + chosen.line.what + '.' : 'I talk to ' + who + '.')) api.close();
    });
    function switchSide(next) {
        if (!all.some(r => !!r.offer.bid === next)) return pick(next ? 'inventory' : 'catalog');
        sale = next;
        chosen = null;
        affordable = false;
        search.value = '';
        cart.clear();
        draw();
    }
    const buy = button('Kaufen',() => switchSide(false)), sell = button('Verkaufen',() => switchSide(true));
    if (!all.some(r => r.offer.bid)) sell.textContent = 'Gebot erfragen';
    if (!all.some(r => !r.offer.bid)) buy.textContent = 'Sortiment erfragen';
    nav.append(buy,sell,talk);
    const reset = button('Leeren',() => { cart.clear(); update(); });
    const send = button('', e => {
        if (locked || e.detail > 1 || api.blocked) return;
        if (stamp !== trade.revision()) return api.notify('Die Szene hat sich geändert. Handel erneut öffnen.');
        const result = order(trade.live());
        if (!result?.ok || !result.routine || JSON.stringify(result.selection) !== JSON.stringify(order(s)?.selection))
            return api.notify('Bestand oder Preis geändert. Bitte neu auswählen.');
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
        if (api.memory) api.memory.basket = {signature,sale,compact,rows:[...cart].map(([r,n])=>[all.indexOf(r),n])};
        for (const [r, paint] of controls) paint(cart.get(r) || 0);
        const draft = order(s);
        const total = [...cart].reduce((n,[r,q]) => n + r.price*q, 0);
        const after = gold + (sale ? total : -total);
        tally.textContent = cart.size ? [...cart].map(([r,n]) => n + ' × ' + r.line.what).join(' · ') : 'Warenkorb leer';
        money.textContent = gold + ' Gold  →  ' + after + ' Gold';
        money.classList.toggle('ct-down',after < 0);
        tip.textContent = after < 0 ? 'Es fehlen ' + (-after) + ' Gold.' : draft?.reason || '';
        send.disabled = !!api.blocked || !draft?.ok || !draft.routine || locked;
        reset.disabled = !cart.size;
        send.textContent = (sale ? 'Verkaufen' : 'Kaufen') + (total ? ' · ' + total + ' Gold' : '');
    }
    function inspect(r, wear = false) {
        chosen = r;
        const l = r?.line, p = l?.profile;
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
        if (fit?.preview) {
            const toggle = button(tried ? 'Zurücksetzen' : 'Anprobieren', () => {
                inspect(r,!tried);
                detail.querySelector('button').focus({preventScroll:true});
            });
            toggle.setAttribute('aria-pressed',String(tried));
            head.append(toggle);
        }
        detail.append(head);
        if (fit) {
            detail.append(el('small','',line(tried ? 'Anprobe' : 'Vergleich','Getragen',fit.name)));
            if (fit.blocked) return detail.append(el('p','ct-down','Rang zu niedrig.'));
            for (const stat of fit.stats) difference(detail,stat);
            if (fit.skills.length) {
                detail.append(el('small','ct-caption','Erlernt · Rohkraft je Treffer'));
                for (const change of fit.skills) difference(detail,change);
            } else detail.append(el('small','','Keine Änderung der Rohkraft erlernter Angriffe.'));
        } else if (p?.kind === 'restore') {
            detail.append(el('p','',line('Bei Verwendung','+' + p.amount + ' ' + p.resource.toUpperCase(),p.uses + ' Anwendung')));
        } else if (p?.kind === 'skill_source') {
            detail.append(el('p','',line(p.title, p.rank, p.fn)),el('small','','Erwerb ohne Lernerfolg · separat verwenden'));
        } else if (l.kind === 'service') {
            const info = {lodging:'Unterkunft bezahlen · Rast separat',meal:'Mahlzeit bezahlen · Verzehr separat',
                healing:'Sofortige Behandlung · bis zu ' + content.rules.recovery.treatment_pct + ' % der maximalen HP',
                training:'Unterricht bezahlen · Lernen separat'};
            detail.append(el('p','',info[l.service]));
        } else detail.append(el('p','',line(r.max + (sale ? ' im Gepäck' : ' verfügbar'), r.price + ' Gold je Stück')));
        if (r.offer.stock === 'counter' && sale) detail.append(el('small','ct-caption',
            ((s.objects[l.object]?.kind === 'resource' && (s.objects[l.object]?.material || s.objects[l.object]?.source?.how === 'loot')) ? '¾ Richtwert · gerundet' : '½ Richtwert · abgerundet') + ' · Kaufpreis als Obergrenze'));
    }
    function draw() {
        buy.setAttribute('aria-pressed',String(!sale));
        sell.setAttribute('aria-pressed',String(sale));
        filter.hidden = sale;
        filter.setAttribute('aria-pressed',String(affordable));
        layout.textContent = compact ? 'Regal' : 'Liste';
        goods.classList.toggle('ct-list',compact);
        goods.replaceChildren();
        controls.clear();
        const matches = all.filter(r => !!r.offer.bid === sale && (!affordable || r.price <= gold)
            && r.line.what.toLowerCase().includes(search.value.trim().toLowerCase()));
        for (const r of matches) {
            const {line:l, max, price} = r;
            const card = el('div','ct-card');
            const view = button('',() => inspect(r), 'ct-view');
            const symbol = el('span','ct-symbol');
            symbol.innerHTML = engraving({...l,profile:l.profile || s.objects[l.object]?.profile});
            const desc = el('span','ct-desc');
            const p = l.profile || s.objects[l.object]?.profile || s.objects[l.object] || {};
            card.dataset.grade = p.quality || '';
            desc.append(el('strong','',l.what),el('small','',line(p.rank && 'Rang '+p.rank,grade[p.quality],max+' verfügbar')));
            view.append(symbol,desc,el('b',price > gold && !sale ? 'ct-down' : '',price + ' G'));
            const qty = el('div','ct-qty');
            function set(n) {
                if (!Number.isSafeInteger(n) || n < 0 || n > max) {
                    cart.delete(r);
                    update();
                    tip.textContent = l.what + ' · Ganze Menge zwischen 0 und ' + max + ' wählen.';
                    send.disabled = true;
                    return;
                }
                if (n) cart.set(r,n);
                else cart.delete(r);
                if (r !== chosen) inspect(r);
                update();
            }
            const minus = button('−',() => set((cart.get(r)||0)-1));
            const input = el('input');
            input.type = 'number';
            input.min = 0;
            input.max = max;
            input.setAttribute('aria-label','Menge ' + l.what);
            input.addEventListener('input',() => {
                const empty = !input.value;
                set(input.validity.badInput ? NaN : +input.value);
                if (empty) input.value = '';
            });
            input.addEventListener('blur',() => updateInput());
            const plus = button('+',() => set((cart.get(r)||0)+1));
            const take = button(max === 1 ? 'Einlegen' : 'Alle',() => set(cart.get(r) === max ? 0 : max));
            minus.setAttribute('aria-label','Weniger ' + l.what);
            plus.setAttribute('aria-label','Mehr ' + l.what);
            if (max > 1) qty.append(minus,input,plus);
            qty.append(take);
            const updateInput = () => { input.value = cart.get(r) || 0; };
            controls.set(r,n => {
                view.setAttribute('aria-pressed',String(chosen === r));
                card.classList.toggle('ct-picked',n > 0);
                updateInput();
                minus.disabled = !n;
                plus.disabled = n === max;
                take.textContent = n === max ? 'Entfernen' : max === 1 ? 'Einlegen' : 'Alle';
                take.setAttribute('aria-label',take.textContent + ' ' + l.what);
            });
            card.append(view,qty);
            goods.append(card);
        }
        if (!matches.length) goods.append(el('p','','Keine passenden Waren.'));
        if (!matches.includes(chosen)) inspect(matches[0]);
        update();
    }
    draw();
    const receipt = api.memory?.lastTrade;
    if (receipt?.party === party) {
        const note = el('div','ct-receipt', (receipt.direction === 'sell' ? 'Verkauft  +' : 'Gekauft  −') + receipt.total_gold + ' Gold');
        note.setAttribute('role','status');
        stage.append(note);
        if (api.motion === 'full' && !globalThis.matchMedia?.('(prefers-reduced-motion: reduce)').matches) {
            playRig(vendor,'nod',750);
            for (let j = 0; j < 5; j++) {
                const coin = el('i','ct-coin');
                stage.append(coin);
                const x = receipt.direction === 'sell' ? -80 : 80;
                coin.animate([{transform:'translate('+(-x)+'px,0)'},{transform:'translate(0,-70px)'},
                    {transform:'translate('+x+'px,0)',opacity:0}],{duration:570,delay:j*65,fill:'backwards'}).finished.then(()=>coin.remove());
            }
        }
        setTimeout(() => note.remove(),2400);
        delete api.memory.lastTrade;
    }
}
