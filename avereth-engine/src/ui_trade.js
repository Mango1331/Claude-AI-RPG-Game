import {gearFeature} from './gear.js';
import { offerRows, tradePartners, tradePartnerOrder, localOffers, saleStock, tradeDraft, choosableOffer, remoteOffers } from './trade_input.js';
import { knownSeller } from './ui/model/visibility.js';
import { bidTerms, offerLocationWhy, heldUnits } from './v4/trade.js';
import { offerCard } from './v4/items.js';
import { appraisal } from './v4/counter.js';
import { learningNeed } from './v4/growth.js';

function element(tag, text) {
    const el = document.createElement(tag);
    if (text != null) el.textContent = text;
    return el;
}
// U28-08/24 (User28 T34–T69): every good its own row, the name first (it may wrap however long it is) and its control at
// the end of the same row, so the control is never read as the neighbour's. A single piece is added with one button, no
// quantity; a stack has its quantity (at most what may be chosen: his stock, or the offer's units) and "Alles"
function numberField(parent, id, title, maximum, step = 1, meta = '') {
    const row = element('div'), name = element('span', title), controls = element('span');
    row.className = 'avereth-qty-row'; name.className = 'avereth-qty-name'; controls.className = 'avereth-qty-controls';
    row.append(name);
    if (meta) { const m = element('span', meta); m.className = 'avereth-qty-meta av-dim'; row.append(m); }
    const full = title + (meta ? ' · ' + meta : '');
    if (maximum === 1 && step === 1) {
        const add = element('button', 'Add');
        add.type = 'button'; add.dataset.single = id; add.dataset.avAdd = id; add.disabled = maximum <= 0;
        add.setAttribute('aria-pressed', 'false'); add.setAttribute('aria-label', 'Add ' + full);
        add.addEventListener('click', () => {
            const on = add.getAttribute('aria-pressed') !== 'true';
            add.setAttribute('aria-pressed', String(on)); add.textContent = on ? '✓ Added' : 'Add';
            add.dispatchEvent(new Event('input', { bubbles: true }));
        });
        controls.append(add);
    } else {
        const input = element('input');
        input.type = 'number'; input.min = '0'; input.max = String(maximum); input.step = String(step);
        input.value = '0'; input.dataset.row = id; input.dataset.avQty = id; input.disabled = maximum <= 0;
        input.setAttribute('aria-label', 'Quantity ' + full);
        const all = element('button', 'All');
        all.type = 'button'; all.dataset.avAll = id; all.disabled = maximum <= 0;
        all.setAttribute('aria-label', 'All ' + full + ' (' + maximum + ')');
        all.addEventListener('click', () => { input.value = String(maximum - (maximum % step)); input.dispatchEvent(new Event('input', { bubbles: true })); });
        controls.append(input, all);
    }
    row.append(controls); parent.append(row);
}
function quantities(parent) {
    return [...parent.querySelectorAll('input[data-row]')].filter(el => !el.disabled && el.value !== '0' && el.value !== '')
        .map(el => ({id:el.dataset.row, units:el.valueAsNumber}))
        .concat([...parent.querySelectorAll('button[data-single][aria-pressed="true"]')].filter(el => !el.disabled).map(el => ({id:el.dataset.single, units:1})));
}
function button(text, click) {
    const b = element('button', text); b.type = 'button'; b.addEventListener('click', click); return b;
}

/** Current composer only. Reading, selecting and composing text have no game side effects. */
export function installTradePanel(parent, { revision, live, submit, draftText, notice }) {
    const trade = element('details'), title = element('summary','Trade');
    trade.id = 'avereth-trade'; trade.className = 'avereth-shop';
    const party = element('select'), source = element('select'), purse = element('span');
    party.setAttribute('aria-label','Other party'); source.setAttribute('aria-label','Goods and bids');
    const rows = element('div'), output = element('output'), buttons = element('div');
    rows.className = 'avereth-quantity-list'; buttons.className = 'avereth-trade-buttons';
    const confirm = button('Confirm', () => send(false));
    const ask = button('Negotiate', () => send(true));
    const free = button('Prepare chat message', () => {
        const result = currentChoice(false);
        if (result.ok) draftText(result.label);
        else notice(result.reason);
    });
    const companionLabel = element('label','Extra text is roleplay only ');
    const companion = element('input'); companion.type = 'checkbox'; companion.setAttribute('aria-label','Extra text is roleplay only'); companionLabel.append(companion);
    // HUD-07 (Mechanik-Naturtest: the trade tab opened eleven times in Phases 1–3, its offer rows never used through the HUD): the
    // controls carry ids like every other control of the composer (a quantity its data-av-qty), so a keyboard or test path
    // names them; a closed confirmation names its reason (the price line) for assistive technology. Nothing else changes.
    party.id = 'avereth-trade-party'; source.id = 'avereth-trade-offer'; output.id = 'avereth-trade-why';
    confirm.id = 'avereth-trade-confirm'; ask.id = 'avereth-trade-ask'; free.id = 'avereth-trade-draft'; companion.id = 'avereth-trade-roleplay';
    confirm.setAttribute('aria-describedby','avereth-trade-why'); free.setAttribute('aria-describedby','avereth-trade-why');
    // User29 P09: the open offers heard elsewhere, information only (no control buys from here)
    const elsewhere = element('details'), elsewhereTitle = element('summary'), elsewhereList = element('div');
    elsewhere.id = 'avereth-trade-elsewhere'; elsewhere.append(elsewhereTitle, elsewhereList); elsewhere.hidden = true;
    buttons.append(confirm,ask,free,companionLabel); trade.append(title,party,source,purse,rows,output,buttons,elsewhere); parent.append(trade);

    let s, content, stamp, offers = [], selectedLot = false, picked = false;
    const offer = () => offers.find(o => o.id === source.value);
    function choice(renegotiate) {
        const o = offer();
        if (renegotiate || source.value === 'catalog') return {kind:'trade.ask',party:party.value,offer:o?.id ?? null};
        if (!o) return {kind:'trade.ask',party:party.value,rows:quantities(rows)};
        const selected = selectedLot ? o.lines.map(l => ({id:l.id,units:l.qty})) : quantities(rows);
        return {kind:'trade.accept',party:party.value,offer:o.id,rows:selected};
    }
    function currentChoice(renegotiate) {
        if (stamp !== revision()) return {ok:false,reason:'The world has changed. Select again.'};
        return tradeDraft(live(),content,choice(renegotiate));
    }
    function send(renegotiate) {
        const result = currentChoice(renegotiate);
        if (!result.ok) return notice(result.reason);
        // Handel Stufe 1.7 (Fachplan Handel 11 §3.4, Kanon L363 in HF1): a pure click at a line of the ledger books locally
        // with a receipt, as at the stage's counter (the composer sends it as a routine only without words of his)
        submit(!renegotiate && result.routine ? {...result,direct:true} : result,stamp,!renegotiate && companion.checked);
        companion.checked = false;
    }
    function updatePrice() {
        const c = choice(false), result = tradeDraft(s,content,c);
        const empty = source.value === 'inventory' && !c.rows.length;
        confirm.disabled = !result.ok || empty;
        free.hidden = c.kind !== 'trade.accept';
        free.disabled = confirm.disabled;
        output.textContent = empty ? 'Add items to offer or choose a quantity.' : result.ok ? [result.label, result.estimate].filter(Boolean).join(' ') : result.reason;
        if (!offer()) confirm.textContent = source.value === 'catalog' ? 'Ask about stock' : 'Request a bid';
        else {
            const verb = offer().bid ? 'Sell' : 'Buy';
            confirm.textContent = result.ok ? verb + ' · ' + result.selection.total_gold + ' gold' : verb;
        }
        ask.hidden = !offer();
        companionLabel.hidden = !offer();
    }
    function drawRows() {
        rows.replaceChildren(); companion.checked = false;
        const o = offer();
        // User24: the rows and their quantities by the rule the hint of tradeDraft reads too (trade_input.js offerRows)
        const choosable = offerRows(s, o);
        selectedLot = choosable.lot;
        if (source.value === 'inventory') {
            for (const item of saleStock(s,content)) {
                const qty = heldUnits(s,item.id);
                numberField(rows,item.id,[item.name,gearFeature(s.objects[item.id]?.profile)].filter(Boolean).join(' · '),qty,1,'Stock ' + qty);
            }
        } else if (o) {
            const cards = !o.bid && (appraisal(s,content,o)
                ? o.lines.map(l => [l.what + ' ×' + l.qty, l.price_gold + ' gold', l.condition].join(' · '))
                : offerCard(s,content,o,{seller:knownSeller(s,content,o.seller)}));
            for (const [i,l] of o.lines.entries()) {
                // GV-07 (.317): a manual a learning goal still needs is named as such on the sale line
                const need = o.bid && learningNeed(s, content, l.object);
                const label = o.bid ? [l.what,gearFeature(s.objects[l.object]?.profile)].filter(Boolean).join(' · ') + ' ×' + l.qty + (Number.isInteger(l.price_gold) ? ' · ' + l.price_gold + ' gold' : '') + (need ? ' · ⚠ ' + need.text : '') : cards[i];
                const row = choosable.rows.find(r => r.line === l);
                if (!row) rows.append(element('div', label));
                else numberField(rows,l.id,label,row.max,l.price_gold % (l.qty ?? 1) === 0 ? 1 : l.qty);
            }
            if (selectedLot) rows.append(element('div','Bid for the entire lot.'));
            if (o.bid && (o.terms ?? 'firm') !== 'firm') rows.append(element('div',bidTerms(o)));
        }
        updatePrice();
    }
    // User29 P08: what can be chosen now comes first and is the default (the newest of it, else a bid, else his own
    // inventory); an offer with nothing to choose now stays in the list, last and marked as information. A choice he made
    // himself stays while it is still in the list (keep)
    function drawSources(keep = false) {
        const prev = source.value;
        const all = localOffers(s,party.value,content);
        const open = all.filter(o => choosableOffer(s,o)), info = all.filter(o => !choosableOffer(s,o));
        offers = [...open, ...info];
        source.replaceChildren();
        for (const o of offers) {
            const label = (o.bid ? 'Bid' : appraisal(s,content,o) ? 'Appraisal' : 'Buy') + ' · ' + o.lines.map(l=>l.what).join(', ') + (info.includes(o) ? ' · information only, unavailable for purchase' : '');
            source.add(new Option(label,o.id));
        }
        source.add(new Option('Sell from inventory','inventory'));
        source.add(new Option('Ask about stock','catalog'));
        const newest = open.reduce((a, o) => (!a || (o.turn ?? 0) >= (a.turn ?? 0) ? o : a), null);
        if (keep && picked && [...source.options].some(x => x.value === prev)) source.value = prev;
        else { picked = false; source.value = newest?.id || offers.find(o=>o.bid || appraisal(s,content,o))?.id || 'inventory'; }
        drawRows();
    }
    function drawElsewhere() {
        const far = remoteOffers(s);
        elsewhere.hidden = !far.length;
        elsewhereTitle.textContent = 'Open offers elsewhere (' + far.length + ')';
        elsewhereList.replaceChildren(...far.map(o => element('div', knownSeller(s,content,o.seller) + ' · ' + (s.places?.[o.at]?.name || 'another location') + ' · '
            + o.lines.map(l => l.what + (Number.isInteger(l.price_gold) ? ' ' + (l.qty > 1 ? l.qty + ' for ' : '') + l.price_gold + ' gold' : '') + ((l.terms ?? 'firm') !== 'firm' ? ' (nonbinding)' : '')).join(', ')
            + ' · past offer, may have changed')));
    }
    function draw(trading = trade.open) {
        const now = revision();
        if (now !== stamp) trading = trade.open;
        stamp = now; s = live();
        if (trading) {
            const prev = party.value;
            party.replaceChildren();
            for (const id of tradePartnerOrder(s)) party.add(new Option(knownSeller(s,content,id),id));
            if ([...party.options].some(o=>o.value===prev)) party.value = prev;
            purse.textContent = 'Balance ' + s.entities.pc.sheet.gold + ' gold';
            drawSources(true); drawElsewhere();
        }
    }
    trade.ontoggle = () => { if (trade.open && !trade.hidden) draw(true); };
    party.onchange = () => { picked = false; drawSources(); }; source.onchange = () => { picked = true; drawRows(); }; rows.oninput = updatePrice;
    return function refresh(state, data) {
        content = data; s = state;
        const partners = tradePartners(s);
        trade.hidden = !partners.length;
        if (trade.hidden) trade.open = false;
        // User29 P08: the title counts what can be chosen now; offers with nothing to choose are "Auskünfte"
        const here = Object.values(s.offers || {}).filter(o=>partners.includes(o.seller) && o.status==='open' && !o.gate && !offerLocationWhy(s,o,content));
        const count = here.filter(o => choosableOffer(s,o)).length, info = here.length - count;
        title.textContent = 'Trade' + (count ? ' · ' + count + (count === 1 ? ' Offer' : ' Offers') : '') + (info ? (count ? ' + ' : ' · ') + info + (info === 1 ? ' Information' : ' Details') : '');
        if (trade.open && stamp !== revision()) draw();
    };
}
