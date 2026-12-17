import { mountCounter } from './counter.js';
import { counterOffers, tradePartnerOrder, localOffers, remoteOffers, choosableOffer, offerRows, saleStock, tradeDraft } from '../../trade_input.js';
import { heldUnits, linePrice } from '../../v4/trade.js';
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
        notes.append(el('summary', '', 'Warenkunde'), el('span', '', info));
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
        controls.append(el('span', 'g-bad', 'Nicht verfügbar'));
        return () => 0;
    }
    if (maximum === 1) {
        let picked = initial === 1;
        const toggle = button(null, () => { picked = !picked; paint(); update(); });
        function paint() {
            toggle.textContent = picked ? '✓ Entfernen' : 'Hinzufügen';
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
    input.setAttribute('aria-label', 'Menge · ' + title);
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
    minus.setAttribute('aria-label', 'Weniger · ' + title);
    plus.setAttribute('aria-label', 'Mehr · ' + title);
    input.addEventListener('input', change);
    input.addEventListener('focus', () => input.select());
    input.addEventListener('keydown', e => { if (e.key === 'Enter') e.preventDefault(); });
    controls.append(minus, input, plus);
    change(false);
    if (maximum !== Number.MAX_SAFE_INTEGER) {
        const all = button('Alle', () => set(cap));
        all.setAttribute('aria-label', 'Alle ' + cap + ' · ' + title);
        controls.append(all);
    }
    return units;
}

function price(line) {
    if (!Number.isSafeInteger(line.price_gold)) return '';
    return line.qty > 1 ? line.qty + ' für ' + gold(line.price_gold) : gold(line.price_gold);
}

function wares(box, s, content, source, who, update, initial) {
    const picks = [];
    function choose(row, id, label, max, step = 1) {
        const units = quantity(row, label, max, step, update, initial?.find(p => p.id === id)?.units);
        picks.push(() => ({ id, units: units() }));
    }
    const read = () => picks.map(get => get()).filter(p => p.units !== 0);
    if (source === 'catalog') {
        box.append(el('p', 'g-task', 'Nach Waren und Preisen fragen. Das Gespräch startet ohne Kauf.'));
    } else if (source === 'inventory') {
        const stock = saleStock(s, content);
        if (!stock.length) box.append(el('p', 'g-task', 'Im Gepäck ist keine Ware zum Anbieten.'));
        for (const item of stock) {
            const n = heldUnits(s, item.id);
            choose(ware(box, item.name, 'Bestand · ' + n), item.id, item.name, n);
        }
    } else {
        const { rows, lot } = offerRows(s, source);
        const info = !source.bid && offerCard(s, content, source, { seller: who });
        if (lot) box.append(el('p', 'g-highlight', 'Paketgebot · Nur zusammen als ganzes Los verkäuflich.'));
        if (source.bid && (source.terms ?? 'firm') !== 'firm') box.append(el('p', 'g-note', source.condition || 'Unverbindliches Gebot'));
        for (const [i, l] of source.lines.entries()) {
            const open = rows.find(row => row.line === l);
            const stock = open && open.max !== Number.MAX_SAFE_INTEGER ? 'Verfügbar ' + open.max : '';
            const state = lot ? 'Im Paket × ' + l.qty : !open ? 'Nur Auskunft' : stock;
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
    const mode = inventory ? 'Waren anbieten' : !offer ? 'Sortiment erfragen' : offer.bid ? 'Gebot' : 'Angebot';
    const sheet = el('div', 'g-sheet');
    const header = el('div', 'g-head');
    header.append(signet('trade'), heading(who, line(mode, offer && !choosableOffer(s, offer) && 'Nur Auskunft')));
    sheet.append(header);
    const foot = el('div', 'g-actions');
    const steps = el('div', 'g-steps');
    const output = el('output', 'g-output');
    output.setAttribute('aria-live', 'polite');
    output.id = 'avs-trade-terms';
    const companion = el('input');
    companion.type = 'checkbox';
    const label = el('label');
    label.append(companion, 'Zusatztext ist nur Rollenspiel');
    const submit = button(mode, e => send(e, 'send'), 'g-primary');
    const free = button('Als Freitext', e => send(e, 'free'));
    const negotiate = button('Verhandeln', e => send(e, 'ask'));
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
        if (inventory && !rows.length) return { ok: false, reason: 'Wähle die Waren aus, für die du ein Gebot möchtest.' };
        return tradeDraft(current, content, { kind: offer ? 'trade.accept' : 'trade.ask', party, offer: offer?.id, rows });
    }
    function update() {
        drafts?.set(key, { rows: read(), companion: companion.checked });
        shown = preview(s);
        const verb = !offer ? inventory ? 'Gebot erfragen' : mode : offer.bid ? 'Verkaufen' : 'Kaufen';
        submit.textContent = line(verb, gold(shown.selection?.total_gold));
        submit.disabled = free.disabled = api.blocked || !shown.ok;
        negotiate.disabled = !!api.blocked;
        output.textContent = shown.ok ? shown.label : shown.reason;
    }
    function send(event, how) {
        if (event.detail > 1 || api.blocked) return;
        const ask = how === 'ask';
        const stale = () => api.notify('Der Handel hat sich geändert. Öffne das Angebot erneut.');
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
    sheet.append(heading('Frühere Angebote', 'Nur Auskunft'),
        el('p', 'g-note', 'Preis und Vorrat können sich inzwischen geändert haben.'));
    for (const o of offers) {
        const at = el('div', 'g-way');
        at.append(el('strong', '', line(knownHandle(s, content, o.seller), placeName(s, o.at))),
            button('Im Atlas', () => api.open('atlas', o.at)));
        sheet.append(at);
        for (const l of o.lines) ware(sheet, l.what, line(price(l), (l.terms ?? 'firm') !== 'firm' && 'Unverbindlich'));
    }
    page.replaceChildren(sheet);
}

function payments(api, page, cards) {
    const sheet = el('div', 'g-sheet');
    sheet.append(heading('Offene Zahlungen', 'Für diesen Zug'));
    for (const p of cards) {
        const incoming = ['receipt', 'sale'].includes(p.route);
        const row = ware(sheet, line(p.payee, p.what), line(incoming ? 'Einnahme' : 'Ausgabe', p.amountText,
            p.enough ? 'Danach ' + p.afterText : 'Nicht genug Gold'));
        const buttons = el('div', 'g-steps');
        const ask = button('Prüfen …', () => {
            const no = button('Abbrechen', () => { buttons.replaceChildren(ask); ask.focus(); });
            const yes = button(incoming ? 'Annehmen' : 'Bezahlen', e => { if (e.detail <= 1) api.action('pay', p.id); }, 'g-primary');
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
    select.setAttribute('aria-label', 'Handelspartner');
    for (const id of partners) select.add(new Option(knownHandle(s, content, id), id));
    const initialParty = memory.party ?? api.focus;
    if (partners.includes(initialParty)) select.value = initialParty;
    const far = remoteOffers(s);
    const cards = paymentsModel(s, content);
    const notes = el('div', 'g-choices');
    const list = el('div', 'g-list');
    const page = el('div', 'g-page');
    if (partners.length) bar.append(el('span', 'g-label', 'Handel mit'), select);
    else bar.append(el('span', 'g-label', 'Kein Handelspartner vor Ort'));
    bar.append(wallet(api));
    notes.append(list);
    root.append(bar, notes, page);
    const paths = el('select', 'ct-paths');
    paths.setAttribute('aria-label','Handelswege');
    let stopCounter;
    function show() {
        const party = select.value;
        const offers = party ? localOffers(s, party) : [];
        const open = offers.filter(o => choosableOffer(s, o));
        const latest = open.reduce((a, o) => (!a || (o.turn ?? 0) >= (a.turn ?? 0) ? o : a), null);
        const pay = api.focus === 'payments' && cards.length;
        const counters = party ? counterOffers(s, content, party).filter(o => offerRows(s,o).rows.some(r => r.max > 0)) : [];
        const priority = latest && !counters.includes(latest) ? latest : null;
        const fallback = pay ? 'cards' : priority || (counters.length ? 'counter' : null) || latest || offers.find(o => o.bid) || (party ? 'inventory' : cards.length ? 'cards' : 'far');
        const choices = [];
        if (counters.length) choices.push(['counter', 'Am Tresen', 'Ansehen und handeln']);
        for (const o of [...open, ...offers.filter(o => !open.includes(o))]) {
            const what = o.lines.map(l => l.what).join(', ');
            const category = o.bid ? 'Gebot' : 'Angebot';
            choices.push([o, what, line(category, !open.includes(o) ? 'Nur Auskunft'
                : o.lines.length === 1 ? price(o.lines[0]) : o.lines.length + ' Positionen')]);
        }
        if (party) choices.push(['inventory', 'Eigene Waren', 'Gebot erfragen'], ['catalog', 'Sortiment', 'Preise erfragen']);
        if (cards.length) choices.unshift(['cards', 'Offene Zahlungen', cards.length + ' in diesem Zug']);
        if (far.length) choices.push(['far', 'Anderswo', far.length + ' frühere Angebote']);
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
                const change = next => {
                    choiceButtonsAgain(next);
                    pick(next);
                };
                paths.onchange = () => change(choices[+paths.value][0]);
                stopCounter=mountCounter(api,stamp,page,party,counters,change);
            }
            else if (source === 'far' && far.length) elsewhere(api, page, far);
            else if (source === 'cards') payments(api, page, cards);
            else if (party) shopPage(api, stamp, page, party, source);
            else page.replaceChildren(blank('Kein Handel vor Ort', 'Sobald jemand zum Handeln da ist, kannst du hier Waren anbieten und Preise erfragen.'));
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
