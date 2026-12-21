import {commissions,claims} from '../../v4/workshop.js';
import { mountCounter } from './counter.js';
import { counterOffers, tradePartnerOrder, localOffers, remoteOffers, choosableOffer, offerRows, saleStock, tradeDraft } from '../../trade_input.js';
import { bidTerms, heldUnits, linePrice } from '../../v4/trade.js';
import { appraisal } from '../../v4/counter.js';
import { offerCard } from '../../v4/items.js';
import { placeName } from '../../v4/domain.js';
import { paymentsModel } from '../model/panes.js';
import { knownHandle } from '../model/visibility.js';
import { el, line, gold, button, signet, heading, wallet, blank, choiceButtons } from './guild-widgets.js';

function ware(box, title, meta, info) {
    const row = el('div', 'g-ware');
    const words = el('div', 'g-stock');
    words.append(el('strong', '', title), el('small', '', meta));
    if (info) {
        const notes = el('details');
        notes.append(el('summary', '', 'Item lore'), el('span', '', info));
        words.append(notes);
    }
    row.append(words);
    box.append(row);
    return row;
}

// "Alle" means the available stock, never the unbounded sentinel of a service
// or a guild manual. Singletons toggle on the row, no intermediate dialog.
function quantity(row, title, maximum, step, update, initial = 0) {
    const controls = el('div', 'g-quantity');
    row.append(controls);
    if (!(maximum >= step)) {
        controls.append(el('span', 'g-bad', 'Unavailable'));
        return () => 0;
    }
    if (maximum === 1) {
        let picked = initial === 1;
        const toggle = button(null, () => { picked = !picked; paint(); update(); });
        function paint() {
            toggle.textContent = picked ? '✓ Remove' : 'Add';
            toggle.setAttribute('aria-pressed', String(picked));
            toggle.setAttribute('aria-label', toggle.textContent + ' · ' + title);
            row.classList.toggle('g-picked', picked);
        }
        paint();
        controls.append(toggle);
        return () => Number(picked);
    }
    const input = el('input');
    const cap = maximum - maximum % step;
    input.type = 'number';
    input.inputMode = 'numeric';
    input.min = '0';
    if (maximum !== Number.MAX_SAFE_INTEGER) input.max = String(cap);
    input.step = String(step);
    input.value = String(Number.isSafeInteger(initial) && initial >= 0 && initial <= cap && initial % step === 0 ? initial : 0);
    input.setAttribute('aria-label', 'Quantity · ' + title);
    const units = () => input.value === '' && !input.validity.badInput ? 0 : input.valueAsNumber;
    const change = (notify = true) => {
        const n = units();
        minus.disabled = n === 0;
        plus.disabled = n >= cap;
        row.classList.toggle('g-picked', n > 0);
        input.setAttribute('aria-invalid', String(!input.validity.valid));
        if (notify) update();
    };
    const set = n => { input.value = String(Math.max(0, Math.min(cap, n))); change(); };
    const minus = button('−', () => set((Math.ceil((units() || 0) / step) - 1) * step), '', true);
    const plus = button('+', () => set((Math.floor((units() || 0) / step) + 1) * step));
    minus.setAttribute('aria-label', 'Less · ' + title);
    plus.setAttribute('aria-label', 'More · ' + title);
    input.addEventListener('input', change);
    input.addEventListener('focus', () => input.select());
    input.addEventListener('keydown', e => { if (e.key === 'Enter') e.preventDefault(); });
    controls.append(minus, input, plus);
    change(false);
    if (maximum !== Number.MAX_SAFE_INTEGER) {
        const all = button('All', () => set(cap));
        all.setAttribute('aria-label', 'All ' + cap + ' · ' + title);
        controls.append(all);
    }
    return units;
}

function price(line) {
    if (!Number.isSafeInteger(line.price_gold)) return '';
    return line.qty > 1 ? line.qty + ' for ' + gold(line.price_gold) : gold(line.price_gold);
}

function wares(box, s, content, source, who, update, initial) {
    const picks = [];
    function choose(row, id, label, max, step = 1) {
        const units = quantity(row, label, max, step, update, initial?.find(p => p.id === id)?.units);
        picks.push(() => ({ id, units: units() }));
    }
    const read = () => picks.map(get => get()).filter(p => p.units !== 0);
    if (source === 'catalog') {
        box.append(el('p', 'g-task', 'Ask about goods and prices without buying.'));
    } else if (source === 'inventory') {
        const stock = saleStock(s, content);
        if (!stock.length) box.append(el('p', 'g-task', 'No goods to offer.'));
        for (const item of stock) {
            const n = heldUnits(s, item.id);
            choose(ware(box, item.name, 'Stock · ' + n), item.id, item.name, n);
        }
    } else {
        const { rows, lot } = offerRows(s, source);
        const estimate = appraisal(s, content, source);
        const info = !source.bid && !estimate && offerCard(s, content, source, { seller: who });
        if (estimate) box.append(el('p', 'g-note', 'Conditional appraisal. Request a firm bid before selling.'));
        if (lot) box.append(el('p', 'g-highlight', 'Bundle bid · sell the whole lot together.'));
        if (source.bid && (source.terms ?? 'firm') !== 'firm') box.append(el('p', 'g-note', bidTerms(source)));
        for (const [i, l] of source.lines.entries()) {
            const open = rows.find(row => row.line === l);
            const stock = open && open.max !== Number.MAX_SAFE_INTEGER ? 'Available ' + open.max : '';
            const state = lot ? 'In bundle × ' + l.qty : !open ? 'Information only × ' + (l.qty ?? 1) : stock;
            const meta = line(price(l), state, l.condition);
            const row = ware(box, l.what, meta, info?.[i]);
            if (open) choose(row, l.id, l.what, open.max, linePrice(l, 1).error ? l.qty : 1);
        }
        if (lot) return () => source.lines.map(l => ({ id: l.id, units: l.qty }));
    }
    return read;
}

function shopPage(api, stamp, page, party, source) {
    const { state: s, content, trade } = api;
    const who = knownHandle(s, content, party);
    const offer = typeof source === 'object' ? source : null;
    const inventory = source === 'inventory';
    const mode = inventory ? 'Offer goods' : !offer ? 'Ask about stock' : offer.bid ? 'Bid' : appraisal(s, content, offer) ? 'Appraisal' : 'Offer';
    const sheet = el('div', 'g-sheet');
    const header = el('div', 'g-head');
    header.append(signet('trade'), heading(who, line(mode, offer && !choosableOffer(s, offer) && 'Information only')));
    sheet.append(header);
    const foot = el('div', 'g-actions');
    const steps = el('div', 'g-steps');
    const output = el('output', 'g-output');
    output.setAttribute('aria-live', 'polite');
    output.id = 'avs-trade-terms';
    const companion = el('input');
    companion.type = 'checkbox';
    const label = el('label');
    label.append(companion, 'Extra text is roleplay only');
    const submit = button(mode, e => send(e, 'send'), 'g-primary');
    const free = button('Free text', e => send(e, 'free'));
    const negotiate = button('Negotiate', e => send(e, 'ask'));
    submit.setAttribute('aria-describedby', output.id);
    free.setAttribute('aria-describedby', output.id);
    // Only the open book owns this draft. A new partner, price, lot or set
    // of terms discards it. No previous confirmation or live revision is reused.
    const key = JSON.stringify([party, source]);
    const drafts = api.memory && (api.memory.drafts ??= new Map());
    const draft = drafts?.get(key);
    companion.checked = !!draft?.companion;
    companion.addEventListener('change', update);
    const read = wares(sheet, s, content, source, who, update, draft?.rows);
    let shown;
    function preview(current, ask = false) {
        if (ask || source === 'catalog') return tradeDraft(current, content, { kind: 'trade.ask', party, offer: offer?.id });
        const rows = read();
        if (inventory && !rows.length) return { ok: false, reason: 'Choose items to request a bid.' };
        return tradeDraft(current, content, { kind: offer ? 'trade.accept' : 'trade.ask', party, offer: offer?.id, rows });
    }
    function update() {
        drafts?.set(key, { rows: read(), companion: companion.checked });
        shown = preview(s);
        const verb = !offer ? inventory ? 'Request a bid' : mode : offer.bid ? 'Sell' : 'Buy';
        submit.textContent = line(verb, gold(shown.selection?.total_gold));
        submit.disabled = free.disabled = api.blocked || !shown.ok;
        negotiate.disabled = !!api.blocked;
        output.textContent = shown.ok ? [shown.label, shown.estimate].filter(Boolean).join(' ') : shown.reason;
    }
    function send(event, how) {
        if (event.detail > 1 || api.blocked) return;
        const ask = how === 'ask';
        const stale = () => api.notify('Trade changed. Reopen the offer.');
        if (trade.revision() !== stamp) return stale();
        const result = preview(trade.live(), ask);
        if (!result.ok) return api.notify(result.reason);
        // The composer rechecks the stamp, existing input, busy state and draft.
        // Never submit a changed price or terms, even if a stale DOM is retained.
        if (JSON.stringify(result) !== JSON.stringify(ask ? preview(s, true) : shown)) return stale();
        const ok = how === 'free' ? trade.draftText(result.label)
            : trade.submit(result.routine ? {...result,direct:true} : result, stamp, !ask && !!offer && companion.checked);
        if (ok) api.close();
    }
    if (offer) {
        if (choosableOffer(s, offer)) steps.append(label, free);
        steps.append(negotiate);
    }
    if (!offer || choosableOffer(s, offer)) steps.append(submit);
    foot.append(output, steps);
    page.replaceChildren(sheet, foot);
    update();
}

function elsewhere(api, page, offers) {
    const { state: s, content } = api;
    const sheet = el('div', 'g-sheet');
    sheet.append(heading('Earlier offers', 'Information only'),
        el('p', 'g-note', 'Prices and stock may have changed.'));
    for (const o of offers) {
        const at = el('div', 'g-way');
        at.append(el('strong', '', line(knownHandle(s, content, o.seller), placeName(s, o.at))),
            button('Show on map', () => api.open('atlas', o.at)));
        sheet.append(at);
        for (const l of o.lines) ware(sheet, l.what, line(price(l), (l.terms ?? 'firm') !== 'firm' && 'Nonbinding'));
    }
    page.replaceChildren(sheet);
}

function payments(api, page, cards) {
    const sheet = el('div', 'g-sheet');
    sheet.append(heading('Pending payments', 'This turn'));
    for (const p of cards) {
        const incoming = ['receipt', 'sale'].includes(p.route);
        const row = ware(sheet, line(p.payee, p.what), line(incoming ? 'Income' : 'Expense', p.amountText,
            p.enough ? 'Afterwards ' + p.afterText : 'Not enough gold'));
        const buttons = el('div', 'g-steps');
        const ask = button('Review…', () => {
            const no = button('Cancel', () => { buttons.replaceChildren(ask); ask.focus(); });
            const yes = button(incoming ? 'Accept' : 'Pay', e => { if (e.detail <= 1) api.action('pay', p.id); }, 'g-primary');
            buttons.replaceChildren(no, yes);
            no.focus();
        }, '', !p.enough || api.blocked);
        buttons.append(ask);
        row.append(buttons);
    }
    page.replaceChildren(sheet);
}

export function mountTrade(root, api) {
    const { state: s, content } = api;
    const stamp = api.trade.revision();
    const memory = api.memory ?? {};
    const bar = el('div', 'g-toolbar');
    const partners = tradePartnerOrder(s);
    const select = el('select');
    select.setAttribute('aria-label', 'Trading partner');
    for (const id of partners) select.add(new Option(knownHandle(s, content, id), id));
    const initialParty = memory.party ?? api.focus;
    if (partners.includes(initialParty)) select.value = initialParty;
    const far = remoteOffers(s);
    const cards = paymentsModel(s, content);
    const notes = el('div', 'g-choices');
    const list = el('div', 'g-list');
    const page = el('div', 'g-page');
    if (partners.length) bar.append(el('span', 'g-label', 'Trade with'), select);
    else bar.append(el('span', 'g-label', 'No trader here'));
    bar.append(wallet(api));
    notes.append(list);
    root.append(bar, notes, page);
    const paths = el('select', 'ct-paths');
    paths.setAttribute('aria-label','Trade options');
    let stopCounter;
    function show() {
        const party = select.value;
        const offers = party ? localOffers(s, party, content) : [];
        const open = offers.filter(o => choosableOffer(s, o));
        const latest = open.reduce((a, o) => (!a || (o.turn ?? 0) >= (a.turn ?? 0) ? o : a), null);
        const pay = api.focus === 'payments' && cards.length;
        const counters = party ? counterOffers(s, content, party).filter(o => offerRows(s,o).rows.some(r => r.max > 0)) : [];
        const priority = latest && !counters.includes(latest) ? latest : null;
        const fallback = pay ? 'cards' : priority || (counters.length ? 'counter' : null) || latest || offers.find(o => o.bid || appraisal(s, content, o)) || (party ? 'inventory' : cards.length ? 'cards' : 'far');
        const choices = [];
        const orders=[...claims(s,content),...(party?commissions(s,content,party):[])];
        if(orders.length) choices.push(['workshop','Workshop','Commissions and collections']);
        if (counters.length) choices.push(['counter', 'At the counter', 'View and trade']);
        for (const o of [...open, ...offers.filter(o => !open.includes(o))]) {
            const what = o.lines.map(l => l.what).join(', ');
            const category = o.bid ? 'Bid' : appraisal(s, content, o) ? 'Appraisal' : 'Offer';
            choices.push([o, what, line(category, !open.includes(o) ? 'Information only'
                : o.lines.length === 1 ? price(o.lines[0]) : o.lines.length + ' Items')]);
        }
        if (party) choices.push(['inventory', 'Your goods', 'Request a bid'], ['catalog', 'Stock', 'Ask for prices']);
        if (cards.length) choices.unshift(['cards', 'Pending payments', cards.length + ' this turn']);
        if (far.length) choices.push(['far', 'Elsewhere', far.length + ' past offers']);
        const key = source => typeof source === 'object' ? source.id : source;
        const previous = memory.party === party && choices.find(([source]) => key(source) === memory.choice);
        const current = previous ? previous[0] : fallback;
        function pick(source) {
            stopCounter?.();stopCounter=null;
            memory.party = party;
            memory.choice = key(source);
            root.classList.toggle('ct-active',source === 'counter');
            paths.remove();
            if (source === 'counter') {
                bar.insertBefore(paths,bar.lastChild);
                paths.replaceChildren();
                choices.forEach(([,label],i) => paths.add(new Option(label,String(i))));
                paths.selectedIndex=choices.findIndex(([item])=>item===source);
                const change = next => {
                    choiceButtonsAgain(next);
                    pick(next);
                };
                paths.onchange = () => change(choices[+paths.value][0]);
                stopCounter=mountCounter(api,stamp,page,party,counters,change);
            }
            else if (source==='workshop') {
                page.replaceChildren();
                for (const q of orders) {
                    const row=ware(page,q.order?.name || 'Paid order',q.text);
                    if(!q.command) continue;
                    const ask=button(q.order?'Order…':q.command.split(' ')[0],()=>{
                        const yes=button(q.order?'Confirm · '+q.order.gold+' G':'Confirm',()=>{
                            if(api.trade.revision()!==stamp) return api.notify('Reopen the workshop.');
                            api.action('workshop',q.command);
                        },'g-primary',api.blocked);
                        ask.replaceWith(yes);
                    },'',api.blocked || q.canPay===false);
                    row.append(ask);
                }
            }
            else if (source === 'far' && far.length) elsewhere(api, page, far);
            else if (source === 'cards') payments(api, page, cards);
            else if (party) shopPage(api, stamp, page, party, source);
            else page.replaceChildren(blank('No local trade', 'When a trader is present, offer goods and request prices here.'));
        }
        function choiceButtonsAgain(active) {
            list.replaceChildren();
            choiceButtons(list, choices, active, pick);
        }
        choiceButtonsAgain(current);
        pick(current);
    }
    select.addEventListener('change', show);
    show();
    return ()=>stopCounter?.();
}
