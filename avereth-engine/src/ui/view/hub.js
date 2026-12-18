// E3 (UI masterplan §6.4, D1 Layout A): the central action area above the input: a permanent status bar, one tab row
// and at most one open pane. The existing panels (Wege & Ziele, Rasten, Party, Handel) become panes as the very same
// DOM nodes with their ids and their own logic; Aufträge, Anwesende, Inventar and Charakter are display panes with the
// existing actions. Opening, reading, choosing a tab and closing change nothing in the game and call nothing (§4 rule 4);
// every action goes through the composer's one send path. In a fight its controls stay in the last fight message (F3).
import { esc, meter, badge, button, heading, note, empty, disclosure, card } from './components.js';
import { statusModel } from '../model/status.js';
import { questsModel, presentModel, inventoryModel, sheetModel, boardHere, paymentsModel } from '../model/panes.js';
import { growthModel, durationFields } from '../model/growth.js';
import { dungeonMapModel } from '../model/dungeon_map.js';
import { peopleModel } from '../model/people.js';
import { dungeonMapHtml } from './dungeon_map_svg.js';

export const TABS = [
    { key: 'travel', label: 'Wege & Ziele', icon: '➶', pane: 'avereth-travel' },
    { key: 'quests', label: 'Aufträge', icon: '✉', pane: 'avereth-quests' },
    { key: 'present', label: 'Anwesende', icon: '☉', pane: 'avereth-present' },
    { key: 'inventory', label: 'Inventar', icon: '⚱', pane: 'avereth-inventory' },
    { key: 'party', label: 'Party', icon: '⚑', pane: 'avereth-party-panel' },
    { key: 'trade', label: 'Handel', icon: '⚖', pane: 'avereth-trade' },
    { key: 'rest', label: 'Rasten', icon: '☾', pane: 'avereth-rest' },
    { key: 'map', label: 'Karte', icon: '⌖', pane: 'avereth-map' },
    { key: 'sheet', label: 'Charakter', icon: '✦', pane: 'avereth-sheet' },
];
const FIGHT_CLOSED = new Set(['travel', 'quests', 'trade', 'rest']);

/** The status bar as HTML (pure; tested against archived states). */
export function statusHtml(m) {
    if (!m) return '';
    const hints = [m.freePoints ? `${m.freePoints} freie Attributpunkte` : '', m.offers ? `${m.offers} offene${m.offers === 1 ? 's' : ''} Angebot${m.offers === 1 ? '' : 'e'}` : ''].filter(Boolean);
    const party = m.party.map((p) => `<span class="av-mark${p.here ? '' : ' av-off'}" title="${esc(p.mode === 'wait' ? 'wartet' : p.here ? 'folgt' : 'nicht hier')}">${esc(p.label)}${p.here && p.hp !== null ? ` <small>${p.hp}/${p.max}</small>` : ''}</span>`).join('');
    return `<div class="av-status${m.dead ? ' av-dead' : ''}">`
        + `<div class="av-status-id"><span class="av-status-name">${esc(m.name)}</span><span class="av-status-meta">Stufe ${esc(m.level)} · ${esc(m.cls)} · Rang ${esc(m.power)}${m.guild ? ` · Gilde ${esc(m.guild)}` : ''}${m.combat ? ' · <b class="av-fight">Kampf läuft</b>' : ''}</span></div>`
        + `<div class="av-status-bars">${meter('hp', m.hp.v, m.hp.max)}${meter('mp', m.mp.v, m.mp.max)}${meter('sta', m.sta.v, m.sta.max)}${meter('xp', m.xp.v, m.xp.max)}</div>`
        + `<div class="av-status-world"><span class="av-coin">${esc(m.coin)}</span><span>${esc(m.place)}${m.town ? ` · ${esc(m.town)}` : ''}</span><span>${esc(m.clock)} · ${esc(m.dayPart)}</span></div>`
        + `${hints.length || party ? `<div class="av-status-extra">${hints.map((h) => `<span class="av-attn">${esc(h)}</span>`).join('')}${party ? `<span class="av-party-marks">${party}</span>` : ''}</div>` : ''}`
        + paymentsHtml(m.payments || [], { confirm: m.payConfirm || null })
        + '</div>';
}

/**
 * E8 (action catalog §3.4): an open payment card of this turn and place: "Bezahlen…" asks again in the same row (D3),
 * then sends exactly #pay <id> (the card's own rules decide; nothing else is paid).
 */
export function paymentsHtml(list, { confirm = null } = {}) {
    if (!list.length) return '';
    // Mechanikrunde N9 B (ENT-425): a purchase, sale or receipt card in the same row, with its own words; the second
    // click sends exactly #pay <id> as before (the card lapses with his next action or a change of place)
    const words = (p) => p.route === 'sale' ? { open: `Verkauf offen: ${esc(p.what || 'Ware')} an ${esc(p.payee)} für <b>${esc(p.amountText)}</b>`, ask: 'Wirklich verkaufen?', yes: 'Ja, verkaufen', go: 'Verkaufen…' }
        : p.route === 'receipt' ? { open: `Übergabe offen: <b>${esc(p.amountText)}</b> von ${esc(p.payee)}${p.what ? ` (${esc(p.what)})` : ''}`, ask: 'Annehmen und buchen?', yes: 'Ja, annehmen', go: 'Annehmen…' }
            : { open: `${p.route === 'offer' ? 'Kauf' : 'Zahlung'} offen: <b>${esc(p.amountText)}</b> an ${esc(p.payee)}${p.what ? ` für ${esc(p.what)}` : ''}`, ask: 'Wirklich zahlen?', yes: 'Ja, zahlen', go: 'Bezahlen…' };
    return `<div class="av-payments" role="group" aria-label="Offene Zahlungen">${list.map((p) => { const w = words(p); return `<div class="av-payment">`
        + `<span>${w.open}</span> `
        + (confirm === p.id
            ? `<span class="av-confirm"><span>${esc(p.enough ? `${w.ask} Geldbeutel danach ${p.afterText}.` : 'Nicht genug Münzen.')}</span> ${p.enough ? button(w.yes, { kind: 'danger', data: { 'av-pay-yes': p.id } }) : ''} ${button('Abbrechen', { kind: 'small', data: { 'av-pay-no': p.id } })}</span>`
            : button(w.go, { kind: 'small', data: { 'av-pay': p.id }, disabled: p.enough ? false : 'Nicht genug Münzen' }))
        + '</div>'; }).join('')}</div>`;
}

/**
 * The amount of an open give row (review of .275): without an amount field (a single unit) no quantity; 1 to max as that
 * quantity (1 included: without a quantity the give handler moves the whole stack); anything else is refused in the row.
 */
export function giveAmount(raw, max) {
    if (raw == null) return { ok: true, qty: null };
    const n = Number(raw);
    return String(raw).trim() !== '' && Number.isInteger(n) && n >= 1 && n <= Number(max) ? { ok: true, qty: n } : { ok: false, reason: `Menge zwischen 1 und ${max} wählen.` };
}

/** Which tab is there, which is closed and why, its count and attention mark (the situation of this state). */
export function tabStates(s, content, { generating = false, trade = 0, travel = 0, travelBlocked = null, partyShown = false, map = false, restOk = true } = {}) {
    // review of .275: an attack about to begin (pending_combat) is a fight for every engine gate, so for the tabs too (F3)
    const fight = !!s?.encounter || !!s?.pending_combat?.length;
    const q = s?.meta?.started ? questsModel(s, content) : [];
    const p = s?.meta?.started ? presentModel(s, content) : { people: [], ground: [] };
    const inv = s?.entities?.pc?.sheet ? inventoryModel(s, content) : { count: 0 };
    const sh = s?.entities?.pc?.sheet;
    const members = Object.values(s?.party?.members || {}).filter((m) => m.mode !== 'left').length;
    const out = {
        // review of .275: travel blocked for another reason (a dead PC, no known place) is closed with its reason
        travel: { shown: true, count: travel, ...(travelBlocked ? { disabled: travelBlocked } : {}) },
        quests: { shown: true, count: q.length, attn: q.some((x) => x.ready) },
        present: { shown: true, count: p.people.length + p.ground.length },
        inventory: { shown: true, count: inv.count },
        party: { shown: partyShown, count: members },
        trade: { shown: trade > 0, count: trade },
        rest: { shown: true, ...(restOk ? {} : { disabled: 'Jetzt keine Rast möglich.' }) },
        map: { shown: !!map },
        sheet: { shown: true, attn: !!(sh?.free_points) || (s?.decisions || []).some((d) => ['passive', 'skill', 'class'].includes(d.kind)) },
    };
    for (const [k, t] of Object.entries(out)) if (fight && FIGHT_CLOSED.has(k)) t.disabled = 'Nicht während eines Kampfes.';
    if (s?.mode === 'creation') for (const t of Object.values(out)) t.disabled = 'Charaktererstellung läuft.';
    if (generating) for (const t of Object.values(out)) t.busy = true; // readable; the actions inside stay locked
    return out;
}

/**
 * E6: the contracts with their actions (action catalog §3.1): "Abgeben" sends at once in a hall when ready, else it is
 * shown closed with its reason (and "Zur Halle" outside one); "Aufgeben…" asks again in the same row (D3); "Gildenbrett
 * lesen" in a hall. `confirm`: the id whose giving up waits for the second step.
 */
export function questsHtml(list, { travelTo = () => null, board = false, confirm = null } = {}) {
    const head = board ? `<div class="av-row">${button('Gildenbrett lesen', { kind: 'small', data: { 'av-board': '1' } })}</div>` : '';
    if (!list.length) return head + empty('Keine angenommenen Aufträge.');
    const actions = (q) => {
        const out = [];
        // .281 Gegenreview 2: what this turn-in pays (a contract v2's partial tier T1 its own amount), else the notice's payout
        const pay = Number.isInteger(q.turnIn?.pay) ? q.turnIn.pay : q.reward;
        if (q.turnIn) out.push(q.turnIn.ok ? button(`Abgeben${Number.isInteger(pay) ? ` (${pay} gold)` : ''}`, { kind: 'primary', data: { 'av-turnin': q.id } })
            : button('Abgeben', { kind: 'small', disabled: q.turnIn.reason }));
        if (q.hall && travelTo(q.hall)) out.push(button(`Zur Halle: ${q.hallName}`, { kind: 'small', data: { 'av-travel-to': q.hall } }));
        if (q.target && travelTo(q.target)) out.push(button(`Zum Ziel: ${q.targetName}`, { kind: 'small', data: { 'av-travel-to': q.target } }));
        if (q.abandon) out.push(confirm === q.id
            ? `<span class="av-confirm" role="group" aria-label="Aufgeben bestätigen"><span>${esc(q.abandon.guild ? (q.abandon.desk ? 'Wirklich aufgeben? Keine Auszahlung; der Schein geht an die Gilde zurück.' : 'Wirklich aufgeben? Keine Auszahlung; der Schein bleibt bei ihm, bis er ihn in einer Halle zurückgibt.') : 'Wirklich aufgeben? Keine Belohnung.')}</span> `
                + `${button('Ja, aufgeben', { kind: 'danger', data: { 'av-abandon-yes': q.id } })} ${button('Abbrechen', { kind: 'small', data: { 'av-abandon-no': q.id } })}</span>`
            : button('Aufgeben…', { kind: 'small', data: { 'av-abandon': q.id } }));
        return out.join(' ');
    };
    return head + `<div class="av-cards">${list.map((q) => card({ title: q.title, cls: q.ready ? 'av-card-ready' : '',
        badges: [q.ready ? badge('bereit', 'gold') : badge(q.status === 'active' ? 'aktiv' : 'angeboten', q.status === 'active' ? 'good' : 'dim')],
        meta: [q.rank, Number.isInteger(q.reward) ? `${q.reward} gold` : null].filter(Boolean).join(' · '),
        // .281 Etappe 12 Teil C (D1a; Fachplan D §8.2): a contract v2's goal lines with ✓ and its partial tier
        body: `${q.goals ? `<ul class="av-goals">${q.goals.map((x) => `<li>${x.done ? '✓' : x.impossible ? '✗' : '○'} ${esc(x.text)}</li>`).join('')}</ul>${q.partial ? `<p class="av-dim">Teilstufe: ${esc(q.partial.name)} — ${q.partial.reached ? `erreicht; ${q.partial.impossible ? 'Vollziel unerfüllbar, bei der Abgabe abgerechnet' : 'auf ausdrücklichen Wunsch abrechenbar'} (${q.partial.pay} gold)` : 'nicht erreicht'}</p>` : ''}` : q.goal ? `<p>${esc(q.goal)}</p>` : ''}${q.readyText ? `<p class="av-dim">${esc(q.readyText)}</p>` : ''}${q.turnIn && !q.turnIn.ok ? `<p class="av-why">${esc(q.turnIn.reason)}</p>` : ''}`,
        actions: actions(q) })).join('')}</div>`
        + note('Abgeben und Aufgeben sind Spielzüge mit Erzählung; die Engine prüft Nachweis und Ort beim Senden erneut.');
}

const AWARE = { aware: 'bemerkt ihn', unaware: 'ahnungslos', suspicious: 'misstrauisch' };
// .277 (User21 UI-03): a draft (✎) only fills his input field; "…" means a choice or a question follows before anything
// is sent. One legend says it where such buttons are.
export const DRAFT_TITLE = 'Entwurf: füllt nur dein Eingabefeld, nichts wird gesendet';
export const DRAFT_LEGEND = '✎ Entwurf: füllt nur das Eingabefeld und sendet nichts · „…“: es folgt eine Auswahl oder Rückfrage.';
/**
 * E10 (§6.9, F9): a card per person or creature: label, work, distance, awareness, party standing, the open agreements
 * between them and the last shared moments (as Alaric remembers them), and the jumps of the card.
 */
export function personCardsHtml(people) {
    if (!people.length) return empty('Außer Alaric ist niemand hier.');
    const act = (x) => [
        x.actions.talk ? button('✎ Ansprechen', { kind: 'small', data: { 'av-talk': x.id }, title: DRAFT_TITLE }) : '',
        x.actions.trade ? button('Handel', { kind: 'small', data: { 'av-trade-with': x.id } }) : '',
        x.actions.give ? button('Geben…', { kind: 'small', data: { 'av-give-to': x.id }, title: 'wählt Gegenstand und Menge; gesendet wird erst danach' }) : '',
        x.actions.invite ? button('Einladen', { kind: 'small', data: { 'av-invite': x.id }, title: 'eine Anfrage: die Person entscheidet' }) : '',
        x.actions.attack ? button('Angreifen…', { kind: 'small', data: { 'av-attack': x.id }, title: 'markiert das Ziel unter „Kampf beginnen“; greift nicht an' }) : '',
    ].filter(Boolean).join(' ');
    return `<div class="av-cards av-cards-people">${people.map((x) => card({ title: x.label,
        badges: [x.dead ? badge('tot', 'dim') : x.hostile ? badge('feindlich', 'bad') : '', x.party ? badge(x.party === 'wait' ? 'wartet' : 'folgt', 'good') : ''].filter(Boolean),
        meta: [x.role, x.band, x.awareness && x.awareness !== 'unknown' ? AWARE[x.awareness] || x.awareness : null].filter(Boolean).join(' · '),
        body: `${x.agreements.length ? `<ul class="av-list av-agreements">${x.agreements.map((t) => `<li>${esc(t.length > 160 ? `${t.slice(0, 159)}…` : t)}</li>`).join('')}</ul>` : ''}`
            // .278 C-0: the shared history (as Alaric lived it) above the latest moments
            + `${x.history || x.moments.length ? disclosure('Gemeinsam erlebt', `${x.history ? `<p class="av-dim av-history">${esc(x.history)}</p>` : ''}${x.moments.length ? `<ul class="av-list">${x.moments.map((m) => `<li><small class="av-dim">${esc(m.when)}</small> ${esc(m.text.length > 160 ? `${m.text.slice(0, 159)}…` : m.text)}</li>`).join('')}</ul>` : ''}`) : ''}`,
        actions: act(x) })).join('')}</div>`;
}

export function presentHtml(m, people = null) {
    const cards = people ? personCardsHtml(people) : m.people.length ? `<div class="av-cards av-cards-people">${m.people.map((x) => card({ title: x.label,
        badges: [x.dead ? badge('tot', 'dim') : x.hostile ? badge('feindlich', 'bad') : '', x.party ? badge(x.party === 'wait' ? 'wartet' : 'folgt', 'good') : ''].filter(Boolean),
        meta: [x.role, x.band, x.awareness && x.awareness !== 'unknown' ? `Wahrnehmung: ${x.awareness}` : null].filter(Boolean).join(' · ') })).join('')}</div>` : empty('Außer Alaric ist niemand hier.');
    // E7 (F2): a free object is taken at once (system action); a ware on sale is bought in the trade pane
    const ground = m.ground.length ? heading('Am Boden', m.ground.length) + `<ul class="av-list">${m.ground.map((o) => `<li>${esc(o.name)}${o.qty > 1 ? ` ×${o.qty}` : ''}${o.unit ? ` ${esc(o.unit)}` : ''} `
        + `${o.take ? button('Aufheben', { kind: 'small', data: { 'av-take': o.id } }) : o.sale ? '<small class="av-dim">Ware: über den Handel kaufen</small>'
            : o.why === 'trader' ? '<small class="av-dim">Ein Händler ist hier: kaufen oder im eigenen Text erfragen</small>'
            // .276 (review B2): beside someone who is not with him it may be theirs: the story takes it (the person answers)
            : o.why === 'person' ? '<small class="av-dim">Jemand ist hier: im eigenen Text nehmen oder erfragen</small>'
            : o.why === 'foes' ? '<small class="av-dim">Gegner in der Nähe: im eigenen Text nehmen</small>' : ''}</li>`).join('')}</ul>` : '';
    // E8 (action catalog §3.5): a known obstacle or feature as a draft of his own words (how he tries it is his: the
    // planner reads it); nothing is booked by the button
    const draft = (label, text) => `<button type="button" class="avereth-draft av-btn av-btn-small" data-avereth-draft="${esc(text)}" title="${esc(DRAFT_TITLE)}">${esc(label)}</button>`;
    const features = m.features.length ? heading('Bekannt hier', m.features.length) + `<ul class="av-list">${m.features.map((f) => `<li>${esc(f.name)} <small class="av-dim">${esc(f.status)}</small> `
        + `${f.kind === 'obstacle' && f.status === 'active' ? draft('✎ Versuchen', `I try to get past the ${f.name}.`) + ' ' : ''}${draft('✎ Untersuchen', `I examine the ${f.name}.`)}</li>`).join('')}</ul>` : '';
    return heading('Personen und Kreaturen', m.people.length) + cards + ground + features + (m.people.length || m.features.length ? note(DRAFT_LEGEND) : '');
}

/**
 * E7 (action catalog §3.2, F2, D3): the inventory with its actions. `pending`: the one row waiting for its second step
 * ({kind:'drop'|'give', id}): dropping a contract's piece is asked again; giving names the person here (and how many).
 */
export function inventoryHtml(m, { pending = null, to = null, qty = null } = {}) {
    const toLabel = to ? m.people.find((p) => p.id === to)?.label : null;
    const worn = m.worn.length ? `<div class="av-equipped">${m.worn.map((w) => `<span class="av-chip av-chip-gold">${esc(w.slot)}: ${esc(w.name)}${w.feature ? " · "+esc(w.feature) : ""}`
        + `${w.unequip ? ` ${button('Ablegen', { kind: 'small', data: { 'av-unequip': w.slot }, aria: `${w.name} ablegen` })}` : ''}</span>`).join('')}</div>` : '';
    const row = (i) => {
        if (pending?.id === i.id && pending.kind === 'drop') return `<span class="av-confirm" role="group" aria-label="Fallen lassen bestätigen"><span>${esc(`${i.name} gehört zu einem Auftrag. Wirklich hier liegen lassen?`)}</span> `
            + `${button('Ja, fallen lassen', { kind: 'danger', data: { 'av-drop-yes': i.id } })} ${button('Abbrechen', { kind: 'small', data: { 'av-cancel': i.id } })}</span>`;
        if (pending?.id === i.id && pending.kind === 'give') return `<span class="av-confirm" role="group" aria-label="Übergabe bestätigen"><label>an <select data-av-give-select="${esc(i.id)}">${m.people.map((p) => `<option value="${esc(p.id)}"${p.id === to ? ' selected' : ''}>${esc(p.label)}</option>`).join('')}</select></label>`
            + `${i.units > 1 ? ` <label>Menge <input type="number" min="1" max="${i.units}" value="${esc(qty ?? 1)}" data-av-give-qty="${esc(i.id)}"></label>` : ''}`
            + ` <span>Geht sofort in ihren Besitz über.</span> ${button('Übergeben', { kind: 'danger', data: { 'av-give-yes': i.id } })} ${button('Abbrechen', { kind: 'small', data: { 'av-cancel': i.id } })}</span>`;
        const acts = [
            i.useAs === 'system' ? button('Benutzen', { kind: 'small', data: { 'av-use-now': i.id }, title: 'sofort, ohne Erzählung' }) : '',
            i.useAs === 'turn' ? button('✎ Benutzen', { kind: 'small', data: { 'av-use-turn': i.id }, title: `${DRAFT_TITLE} (ein Spielzug mit Erzählung, erst „Aktion senden“ spielt ihn)` }) : '',
            i.equippable ? button('Ausrüsten', { kind: 'small', data: { 'av-equip': i.id } }) : '',
            i.drop ? button('Fallen lassen', { kind: 'small', data: { [i.quest ? 'av-drop-ask' : 'av-drop']: i.id } }) : '',
            i.give ? button('Geben…', { kind: 'small', data: { 'av-give': i.id }, title: 'wählt Menge und Empfänger; gesendet wird erst danach' }) : '',
        ].filter(Boolean).join(' ');
        return acts;
    };
    const groups = m.groups.map((g) => heading(g.label, g.items.length) + `<ul class="av-list">${g.items.map((i) => `<li>${esc(i.name)}${i.units > 1 ? ` ×${i.units}` : ''}${i.quest ? ' <span class="av-tag av-tag-auftrag">Auftrag</span>' : ''}`
        + ` ${row(i)}${i.hint ? ` <span class="av-dim">${esc(i.hint)}</span>` : ''}${i.compare ? disclosure('Vergleich', `<div class="av-dim">${esc(i.compare)}</div>`) : ''}</li>`).join('')}</ul>`).join('');
    return (toLabel ? note(`Geben an ${toLabel}: einen Gegenstand mit „Geben…“ wählen.`) : '')
        // .276 (review C4): with a foe at hand the silent system path is closed, with its reason
        + (m.foes ? note('Gegner in der Nähe: Ausrüsten, Ablegen und Fallenlassen jetzt nur im eigenen Text; Heilen und Essen als Spielzug („✎ Benutzen“).') : '')
        + heading('Ausgerüstet') + (worn || empty('Nichts ausgerüstet.')) + (groups || empty('Er trägt nichts weiter bei sich.'))
        + (m.calm === false ? note('Im Kampf handelt die Kampfsteuerung der letzten Kampfnachricht.') : '')
        + (m.groups.some((g) => g.items.some((i) => i.useAs === 'turn' || i.give)) ? note(DRAFT_LEGEND) : '');
}

/**
 * E8 (action catalog §3.6, §3.7): the Charakter pane: the developments offered (accept or decline for good, asked again;
 * with full Passive slots the one he gives up), the free Stat Points as a hint for #assign (.277), learning with a
 * duration (a turn with its story, as a draft), then the sheet. `ui`: {confirm, duration} of the hub (.277: no point distribution area, ENT-40).
 */
export function sheetHtml(m, g = null, ui = {}) {
    // .277 (UI-05, ENT-40): stats and combat values, his Skills each in its own disclosure, Passives, effects; the free
    // Stat Points as a hint for #assign (the separate distribution area is gone: the player types the command)
    const row = (r) => `<dt>${esc(r.label)}</dt><dd>${esc(r.value).replaceAll('\n', '<br>')}</dd>`;
    const top = m.rows.filter((r) => ['Stats', 'Combat'].includes(r.key)), rest = m.rows.filter((r) => !['Stats', 'Combat'].includes(r.key));
    const skills = (m.skills || []).length ? heading('Fähigkeiten', m.skills.length) + `<div class="av-skills">${m.skills.map((k) => disclosure(k.title,
        `${k.more ? `<p class="av-dim">${esc(k.more)}</p>` : ''}${k.detail ? `<pre class="av-skill-detail">${esc(k.detail)}</pre>` : ''}`, { cls: 'av-skill' })).join('')}</div>` : '';
    // .281 Etappe 7 (ENT-357): in a fight #assign waits; the hint says when it works again
    const points = m.freePoints ? note(g && g.calm === false ? `${m.freePoints} freie Attributpunkte – nach dem Kampf verteilen mit #assign (im Kampf wird nichts verteilt).` : `${m.freePoints} freie Attributpunkte – verteilen mit #assign (z. B. #assign INT 2 WIL 1).`) : '';
    const rows = `<dl class="av-sheet">${top.map(row).join('')}</dl>${skills}${rest.length ? `<dl class="av-sheet">${rest.map(row).join('')}</dl>` : ''}`;
    if (!g) return points + rows;
    const c = ui.confirm || null;
    const ask = (kind, id, text, yes, extra = '') => `<span class="av-confirm" role="group"><span>${esc(text)}</span>${extra} ${button(yes, { kind: 'danger', data: { [`av-${kind}-yes`]: id } })} ${button('Abbrechen', { kind: 'small', data: { 'av-growth-no': id } })}</span>`;
    const offers = g.offers.map((o) => {
        if (o.kind === 'class') return card({ title: o.name, body: `<p class="av-dim">${esc(o.text)}</p>`, badges: [badge('Angebot', 'gold')],
            actions: o.options.map((x) => `<div class="av-option-row"><b>${esc(x.name)}</b> <small class="av-dim">${esc(x.text)}</small> `
                + (c?.kind === 'accept' && c.id === x.id ? ask('accept', x.id, `${x.name} endgültig wählen?`, 'Ja, wählen') : button('Wählen…', { kind: 'small', data: { 'av-accept': x.id }, disabled: g.calm ? false : 'Nicht während eines Kampfes' })) + '</div>').join('')
                + (c?.kind === 'decline' && c.id === o.id ? ask('decline', o.id, 'Die Klassenwahl verschieben? Sie bleibt in #class verfügbar.', 'Ja, später') : button('Später', { kind: 'small', data: { 'av-decline': o.id }, disabled: g.calm ? false : 'Nicht während eines Kampfes' })) });
        const accept = c?.kind === 'accept' && c.id === o.id
            ? ask('accept', o.id, `${o.name} endgültig annehmen?${o.replace ? ' Dafür gibt er dieses Passiv für immer auf:' : ''}`, 'Ja, annehmen', o.replace ? ` <select data-av-replace="${esc(o.id)}">${o.replace.map((p) => `<option value="${esc(p.id)}"${p.id === ui.replace ? ' selected' : ''}>${esc(p.name)}</option>`).join('')}</select>` : '')
            : button('Annehmen…', { kind: 'small', data: { 'av-accept': o.id }, disabled: o.blocked || (g.calm ? false : 'Nicht während eines Kampfes') });
        const decline = c?.kind === 'decline' && c.id === o.id ? ask('decline', o.id, `${o.name} endgültig ablehnen? Das Angebot kommt nicht wieder.`, 'Ja, ablehnen') : button('Ablehnen…', { kind: 'small', data: { 'av-decline': o.id }, disabled: g.calm ? false : 'Nicht während eines Kampfes' });
        return card({ title: o.name, badges: [badge(o.kind === 'passive' ? 'Passiv' : o.evolution ? 'Evolution' : 'Fähigkeit', 'gold')], body: `${o.text ? `<p class="av-dim">${esc(o.text)}</p>` : ''}${o.blocked ? `<p class="av-why">${esc(o.blocked)}</p>` : ''}`, actions: `${accept} ${decline}` });
    }).join('');
    // .276 (review B8): the durations of now ("Bis zum Abend" only before 18:00, with its end and length)
    const L = g.learning, D = g.durations, dur = D.some((d) => d.value === ui.duration) ? ui.duration : D[0].value;
    const learnBtn = (label, data, title = null) => button(label, { kind: 'small', data, title, disabled: g.calm ? false : 'Nicht während eines Kampfes' });
    const learning = g.calm ? disclosure('Lernen und Üben', `<label class="av-row">Dauer <select data-av-learn-duration>${D.map((d) => `<option value="${esc(d.value)}"${d.value === dur ? ' selected' : ''}>${esc(d.label)}</option>`).join('')}</select></label>`
        // .281 Etappe 7 (ENT-356): a goal can be given up for good (confirmed; the System command #abandon <id>)
        + (L.goals.length ? heading('Lernziele', L.goals.length) + `<ul class="av-list">${L.goals.map((x) => `<li>${esc(x.label)} ${learnBtn('Weiterlernen', { 'av-learn': `train|learn|${x.id}` })} ${c?.kind === 'goal-abandon' && c.id === x.id
            ? ask('goal-abandon', x.id, `Lernziel ${x.label} endgültig aufgeben? Der Fortschritt verfällt, der Platz wird frei.`, 'Ja, aufgeben')
            : button('Aufgeben…', { kind: 'small', data: { 'av-goal-abandon': x.id } })}</li>`).join('')}</ul>` : '')
        + (L.manuals.length ? heading('Handbücher', L.manuals.length) + `<ul class="av-list">${L.manuals.map((x) => `<li>${esc(x.name)} ${learnBtn('Studieren', { 'av-learn': `study|material|${x.id}` })}</li>`).join('')}</ul>` : '')
        // review of .275: a lesson needs what to learn, which only his words name (catalog §3.7: asking and agreeing is free
        // text); a goal already begun with a teacher goes on under "Weiterlernen"
        + (L.teachers.length ? heading('Lehrer hier', L.teachers.length) + `<ul class="av-list">${L.teachers.map((x) => `<li>${esc(x.label)} ${learnBtn('✎ Um Unterricht bitten', { 'av-teach': x.id }, DRAFT_TITLE)}</li>`).join('')}</ul>` : '')
        + heading('Fähigkeiten üben', L.skills.length) + `<ul class="av-list">${L.skills.map((x) => `<li>${esc(x.name)} ${learnBtn('Üben', { 'av-learn': `train|learn|${x.id}` })}</li>`).join('')}</ul>`
        + heading('Eigenschaften trainieren') + `<div class="av-row">${L.stats.map((x) => learnBtn(x.label, { 'av-learn': `train|learn|${x.key}` })).join(' ')}</div>`
        + note('Lernen ist ein Spielzug mit Erzählung; die Engine bucht Zeit und Fortschritt.'), { cls: 'av-more', open: !!ui.learnOpen, data: { 'av-learn-box': '1' } }) : '';
    return (offers ? heading('Angebote', g.offers.length) + `<div class="av-cards">${offers}</div>` : '') + points + learning + rows;
}

/**
 * Install the hub into the composer box. panes: the existing details elements by tab key; actions: what a click on a
 * display pane's button does (all through the composer: travel(id), use(id), equip(id)).
 */
export function installHub(box, { state, content, generating, panes, counts, actions, tell }) {
    const bar = document.createElement('div'); bar.id = 'avereth-statusbar'; bar.className = 'av-statusbar';
    const tabs = document.createElement('div'); tabs.id = 'avereth-tabs'; tabs.className = 'av-tabs'; tabs.setAttribute('role', 'tablist'); tabs.setAttribute('aria-label', 'Aktionsbereich');
    const reason = document.createElement('div'); reason.className = 'av-tabs-why av-dim'; reason.setAttribute('role', 'status');
    const host = document.createElement('div'); host.id = 'avereth-panes'; host.className = 'av-panes';
    // Fachplan IMM §8.1 (O3-A): the atmosphere bar's own element right under the status bar (never inside it: the status
    // bar is rewritten on every refresh); atmosphere_bar.js draws into it, hidden while there is nothing to show
    const atmo = document.createElement('div'); atmo.id = 'avereth-atmosphere'; atmo.className = 'av-atmo-host'; atmo.hidden = true;
    box.prepend(bar, atmo, tabs, reason, host);
    const made = {};
    for (const t of TABS) {
        let pane = panes[t.key] || document.getElementById(t.pane);
        if (!pane) { pane = document.createElement('details'); pane.id = t.pane; pane.className = 'avereth-shop av-pane'; pane.innerHTML = `<summary>${esc(t.label)}</summary><div class="av-pane-body"></div>`; made[t.key] = pane; }
        pane.classList.add('av-pane');
        pane.dataset.avTab = t.key;
        pane.setAttribute('role', 'tabpanel');
        pane.setAttribute('aria-labelledby', `avereth-tab-${t.key}`);
        host.append(pane);
        pane.open = false;
        const b = document.createElement('button');
        b.type = 'button'; b.id = `avereth-tab-${t.key}`; b.className = 'av-tab'; b.dataset.avTab = t.key;
        b.setAttribute('role', 'tab'); b.setAttribute('aria-controls', t.pane); b.setAttribute('aria-selected', 'false'); b.tabIndex = -1;
        b.innerHTML = `<span class="av-tab-icon" aria-hidden="true">${t.icon}</span><span class="av-tab-label">${esc(t.label)}</span><small class="av-tab-count"></small>`;
        tabs.append(b);
        // a pane opened by its own code (#party, a smoke, a link) is the one open pane; one closed by its code is closed
        pane.addEventListener('toggle', () => { if (pane.open) select(t.key, { fromPane: true }); else if (active === t.key) { active = null; mark(); } });
    }
    let active = null, last = null;
    const paneOf = (k) => host.querySelector(`[data-av-tab="${k}"]`);
    const tabOf = (k) => tabs.querySelector(`[data-av-tab="${k}"]`);
    const staged = key => bookTabs.has(key) || key==='travel' && document.body.classList.contains('avs-routes');
    const bookTabs = new Set(['quests','present','inventory','sheet','map','rest']);
    function mark() {
        // Keep a pane reached via a direct command closable. The same hidden state
        // also excludes the other redundant tabs from roving keyboard focus.
        const stage = document.body.classList.contains('avs-active');
        for (const b of tabs.querySelectorAll('.av-tab')) {
            if(last)b.hidden=!last[b.dataset.avTab].shown || (stage && staged(b.dataset.avTab) && active!==b.dataset.avTab);
        }
        for (const b of tabs.querySelectorAll('.av-tab')) {
            const on = b.dataset.avTab === active;
            b.setAttribute('aria-selected', String(on)); b.classList.toggle('av-tab-active', on);
            b.tabIndex = on || (!active && b === tabs.querySelector('.av-tab:not([hidden]):not(:disabled)')) ? 0 : -1;
        }
    }
    // a second step (confirm row, give row, chosen Passive) belongs to its pane as it was drawn: leaving the pane cancels
    // it (review of .275: a row stayed armed after Esc, a switch of tabs or a pane closed by a fight)
    function cancelSteps() { confirming = null; pending = null; sheetUi.confirm = null; rowChoice = {}; }
    function select(key, { fromPane = false } = {}) {
        const t = last?.[key];
        if (!t?.shown || t.disabled) { if (fromPane) paneOf(key).open = false; return; }
        if (active && active !== key) cancelSteps();
        active = key;
        for (const p of host.querySelectorAll('.av-pane')) if (p.dataset.avTab !== key && p.open) p.open = false;
        const pane = paneOf(key);
        if (!pane.open) pane.open = true;
        drawPane(key);
        mark();
    }
    function close() { if (!active) return; const k = active; active = null; cancelSteps(); paneOf(k).open = false; mark(); tabOf(k)?.focus(); }
    tabs.addEventListener('click', (e) => {
        const b = e.target.closest('.av-tab'); if (!b || b.disabled) return;
        if (active === b.dataset.avTab) close(); else select(b.dataset.avTab);
    });
    tabs.addEventListener('keydown', (e) => {
        const list = [...tabs.querySelectorAll('.av-tab:not([hidden]):not(:disabled)')];
        const i = list.indexOf(document.activeElement);
        if (i < 0) return;
        const go = e.key === 'ArrowRight' ? list[(i + 1) % list.length] : e.key === 'ArrowLeft' ? list[(i - 1 + list.length) % list.length] : e.key === 'Home' ? list[0] : e.key === 'End' ? list.at(-1) : null;
        // .276 (review B5): a key the tab row uses goes no further (SillyTavern swipes on the arrows when no text field has
        // the focus); the composer box keeps the area's other keys the same way (src/ui/view/guard.js)
        if (go) { e.preventDefault(); e.stopPropagation(); go.focus(); }
        // review of .275: an Escape the hub uses goes no further (SillyTavern's document handler stops a running generation)
        if (e.key === 'Escape' && active) { e.preventDefault(); e.stopPropagation(); close(); }
    });
    box.addEventListener('keydown', (e) => { if (e.key === 'Escape' && active && host.contains(e.target)) { e.preventDefault(); e.stopPropagation(); close(); } });
    // E9: a map node is a button (Enter or Space chooses its travel option)
    host.addEventListener('keydown', (e) => {
        const g = e.target.closest?.('[data-av-map-travel]');
        if (g && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); actions.travelKey?.(g.dataset.avMapTravel); }
    });
    let confirming = null; // E6: the contract whose giving up waits for its second step (D3), per pane drawing
    let pending = null;    // E7: the inventory row waiting for its second step ({kind: 'drop'|'give', id})
    let giveDefault = null; // E10: the person a card's "Geben…" chose (the recipient the give row starts with)
    // review of .275: what he chose in an open second step (recipient, amount, the Passive he gives up) survives a redraw
    let rowChoice = {};
    // E8: the Charakter pane's points chosen, its step waiting for confirmation, the learning duration; a payment card's
    let sheetUi = { confirm: null, duration: null, learnOpen: false }, payConfirm = null;
    bar.addEventListener('click', (e) => {
        const pay = e.target.closest('[data-av-pay]'), yes = e.target.closest('[data-av-pay-yes]'), no = e.target.closest('[data-av-pay-no]');
        if (pay) { e.preventDefault(); payConfirm = pay.dataset.avPay; refresh(); bar.querySelector('[data-av-pay-no]')?.focus(); }
        else if (no) { e.preventDefault(); payConfirm = null; refresh(); }
        else if (yes) { e.preventDefault(); const id = yes.dataset.avPayYes; payConfirm = null; refresh(); actions.pay?.(id); }
    });
    host.addEventListener('change', (e) => {
        const d = e.target.closest('[data-av-learn-duration]');
        if (d) sheetUi.duration = d.value;
        const to = e.target.closest('[data-av-give-select]'), rep = e.target.closest('[data-av-replace]');
        if (to) rowChoice[`to:${to.dataset.avGiveSelect}`] = to.value;
        if (rep) rowChoice[`replace:${rep.dataset.avReplace}`] = rep.value;
    });
    host.addEventListener('input', (e) => {
        const q = e.target.closest('[data-av-give-qty]');
        if (q) rowChoice[`qty:${q.dataset.avGiveQty}`] = q.value;
    });
    host.addEventListener('toggle', (e) => { if (e.target.matches?.('[data-av-learn-box]')) sheetUi.learnOpen = e.target.open; }, true);
    host.addEventListener('click', (e) => {
        const hit = (k) => e.target.closest(`[data-${k}]`);
        const to = hit('av-travel-to'), use = hit('av-use'), equip = hit('av-equip'), mapGo = hit('av-map-travel');
        if (mapGo) { e.preventDefault(); actions.travelKey?.(mapGo.dataset.avMapTravel); return; }
        // E10: the jumps of a person card
        const talk = hit('av-talk'), tradeWith = hit('av-trade-with'), giveTo = hit('av-give-to'), attack = hit('av-attack'), invite = hit('av-invite'), teach = hit('av-teach');
        if (talk) { e.preventDefault(); actions.talk?.(talk.dataset.avTalk); return; }
        if (teach) { e.preventDefault(); actions.teach?.(teach.dataset.avTeach); return; }
        if (tradeWith) { e.preventDefault(); select('trade'); actions.tradeWith?.(tradeWith.dataset.avTradeWith); return; }
        if (giveTo) { e.preventDefault(); giveDefault = giveTo.dataset.avGiveTo; select('inventory'); return; }
        if (attack) { e.preventDefault(); close(); actions.attackTarget?.(attack.dataset.avAttack); return; }
        if (invite) { e.preventDefault(); actions.invite?.(invite.dataset.avInvite); return; }
        const board = hit('av-board'), turnIn = hit('av-turnin'), ask = hit('av-abandon'), yes = hit('av-abandon-yes'), no = hit('av-abandon-no');
        const useNow = hit('av-use-now'), useTurn = hit('av-use-turn'), unequip = hit('av-unequip'), take = hit('av-take');
        const drop = hit('av-drop'), dropAsk = hit('av-drop-ask'), dropYes = hit('av-drop-yes'), give = hit('av-give'), giveYes = hit('av-give-yes'), cancel = hit('av-cancel');
        const again = (k, sel) => { drawPane(k); host.querySelector(sel)?.focus(); };
        if (to) { e.preventDefault(); actions.travel(to.dataset.avTravelTo); }
        else if (use) { e.preventDefault(); actions.use(use.dataset.avUse); }
        else if (equip) { e.preventDefault(); actions.equip(equip.dataset.avEquip); }
        else if (board) { e.preventDefault(); actions.board?.(); }
        else if (turnIn) { e.preventDefault(); actions.turnIn?.(turnIn.dataset.avTurnin); }
        else if (ask) { e.preventDefault(); confirming = ask.dataset.avAbandon; again('quests', '[data-av-abandon-no]'); }
        else if (no) { e.preventDefault(); confirming = null; again('quests', `[data-av-abandon="${CSS.escape(no.dataset.avAbandonNo)}"]`); }
        else if (yes) { e.preventDefault(); const id = yes.dataset.avAbandonYes; confirming = null; drawPane('quests'); actions.abandon?.(id); }
        else if (useNow) { e.preventDefault(); actions.useNow?.(useNow.dataset.avUseNow); }
        else if (useTurn) { e.preventDefault(); actions.useTurn?.(useTurn.dataset.avUseTurn); }
        else if (unequip) { e.preventDefault(); actions.unequip?.(unequip.dataset.avUnequip); }
        else if (take) { e.preventDefault(); actions.take?.(take.dataset.avTake); }
        else if (drop) { e.preventDefault(); actions.drop?.(drop.dataset.avDrop); }
        else if (dropAsk) { e.preventDefault(); pending = { kind: 'drop', id: dropAsk.dataset.avDropAsk }; again('inventory', '[data-av-cancel]'); }
        else if (dropYes) { e.preventDefault(); const id = dropYes.dataset.avDropYes; pending = null; drawPane('inventory'); actions.drop?.(id); }
        else if (give) { e.preventDefault(); rowChoice = {}; pending = { kind: 'give', id: give.dataset.avGive }; again('inventory', '[data-av-give-select]'); }
        else if (giveYes) {
            e.preventDefault();
            const id = giveYes.dataset.avGiveYes, sel = host.querySelector(`[data-av-give-select="${CSS.escape(id)}"]`), n = host.querySelector(`[data-av-give-qty="${CSS.escape(id)}"]`);
            // a cleared or invalid amount is refused here (the row stays as he set it, the recipient included)
            const amount = giveAmount(n ? n.value : null, n?.max);
            if (!amount.ok) { tell?.(amount.reason); n.focus(); return; }
            giveDefault = null; pending = null; drawPane('inventory');
            actions.give?.(id, sel?.value, amount.qty);
        }
        else if (cancel) { e.preventDefault(); const id = cancel.dataset.avCancel; pending = null; drawPane('inventory'); host.querySelector(`[data-av-drop-ask="${CSS.escape(id)}"], [data-av-give="${CSS.escape(id)}"]`)?.focus(); }
        // E8: the Charakter pane
        const acc = hit('av-accept'), accYes = hit('av-accept-yes'), dec = hit('av-decline'), decYes = hit('av-decline-yes'), gNo = hit('av-growth-no'), learn = hit('av-learn');
        const gab = hit('av-goal-abandon'), gabYes = hit('av-goal-abandon-yes');
        if (acc) { e.preventDefault(); sheetUi.confirm = { kind: 'accept', id: acc.dataset.avAccept }; drawPane('sheet'); host.querySelector('[data-av-growth-no]')?.focus(); }
        else if (accYes) {
            e.preventDefault();
            const id = accYes.dataset.avAcceptYes, sel = host.querySelector(`[data-av-replace="${CSS.escape(id)}"]`);
            sheetUi.confirm = null; drawPane('sheet'); actions.accept?.(id, sel?.value || null);
        }
        else if (dec) { e.preventDefault(); sheetUi.confirm = { kind: 'decline', id: dec.dataset.avDecline }; drawPane('sheet'); host.querySelector('[data-av-growth-no]')?.focus(); }
        else if (decYes) { e.preventDefault(); const id = decYes.dataset.avDeclineYes; sheetUi.confirm = null; drawPane('sheet'); actions.decline?.(id); }
        else if (gNo) { e.preventDefault(); sheetUi.confirm = null; drawPane('sheet'); }
        else if (gab) { e.preventDefault(); sheetUi.confirm = { kind: 'goal-abandon', id: gab.dataset.avGoalAbandon }; drawPane('sheet'); host.querySelector('[data-av-growth-no]')?.focus(); }
        else if (gabYes) { e.preventDefault(); const id = gabYes.dataset.avGoalAbandonYes; sheetUi.confirm = null; drawPane('sheet'); actions.abandonGoal?.(id); }
        else if (learn) {
            e.preventDefault();
            const [kind, field, value] = learn.dataset.avLearn.split('|');
            // the duration as the pane shows it now (label with end and length); checked again when it is sent
            const sel = host.querySelector('[data-av-learn-duration]'), d = sel?.value || '60';
            actions.learn?.({ kind, [field]: value, ...durationFields(d) }, learn.closest('li')?.firstChild?.textContent?.trim() || learn.textContent.trim(), sel?.selectedOptions?.[0]?.textContent || '');
        }
    });
    // the control he is on, found again after a redraw by its first data-av-* attribute (review of .275: focus was lost)
    const focusKey = (el) => { const a = [...(el?.attributes || [])].find((x) => x.name.startsWith('data-av-')); return a ? `[${a.name}="${CSS.escape(a.value)}"]` : null; };
    function drawPane(key) {
        const pane = made[key] && paneOf(key);
        if (!pane || !pane.open) return;
        const act = document.activeElement, keep = act && pane.contains(act) ? focusKey(act) : null;
        drawBody(key, pane);
        if (keep && document.activeElement !== act) pane.querySelector(keep)?.focus();
    }
    function drawBody(key, pane) {
        const s = state(), body = pane.querySelector('.av-pane-body');
        if (!s?.entities?.pc?.sheet) { body.innerHTML = empty('Noch kein Charakter.'); return; }
        if (key === 'quests') {
            const list = questsModel(s, content());
            if (confirming && !list.some((q) => q.id === confirming && q.abandon)) confirming = null;
            body.innerHTML = questsHtml(list, { travelTo: actions.travelOption, board: boardHere(s), confirm: confirming });
        }
        else if (key === 'present') body.innerHTML = presentHtml(presentModel(s, content()), peopleModel(s, content()));
        else if (key === 'inventory') {
            const m = inventoryModel(s, content(), { usable: actions.usable() });
            if (pending && !m.groups.some((g) => g.items.some((i) => i.id === pending.id && (pending.kind === 'drop' ? i.drop : i.give)))) pending = null;
            body.innerHTML = inventoryHtml(m, { pending, to: (pending && rowChoice[`to:${pending.id}`]) || giveDefault, qty: pending ? rowChoice[`qty:${pending.id}`] ?? null : null });
        }
        else if (key === 'sheet') {
            const g = growthModel(s, content());
            // a confirm of an offer gone ends
            if (sheetUi.confirm && !g.offers.some((o) => o.id === sheetUi.confirm.id || (o.options || []).some((x) => x.id === sheetUi.confirm.id))) sheetUi.confirm = null;
            body.innerHTML = sheetHtml(sheetModel(s, content()), g, { ...sheetUi, replace: sheetUi.confirm ? rowChoice[`replace:${sheetUi.confirm.id}`] ?? null : null });
        }
        else if (key === 'map') body.innerHTML = dungeonMapHtml(dungeonMapModel(s, content()));
    }
    let lastBar;
    function refresh() {
        const s = state();
        const sm = s?.meta?.started ? statusModel(s, content()) : null;
        if (sm) {
            sm.payments = s.entities?.pc?.sheet ? paymentsModel(s, content()) : [];
            if (payConfirm && !sm.payments.some((p) => p.id === payConfirm)) payConfirm = null;
            sm.payConfirm = payConfirm;
        }
        const barFocus = bar.contains(document.activeElement) ? focusKey(document.activeElement) : null;
        const html = statusHtml(sm);
        if (lastBar !== html) {
            bar.innerHTML = html;
            lastBar = html;
            if (barFocus) bar.querySelector(barFocus)?.focus();
        }
        last = tabStates(s, content(), { generating: generating(), ...counts(s) });
        for (const t of TABS) {
            const st = last[t.key], b = tabOf(t.key), pane = paneOf(t.key);
            b.hidden = !st.shown; pane.hidden = !st.shown;
            b.disabled = !!st.disabled;
            b.title = st.disabled || '';
            b.classList.toggle('av-tab-attn', !!st.attn);
            b.querySelector('.av-tab-count').textContent = Number.isInteger(st.count) && st.count > 0 ? String(st.count) : '';
            if ((!st.shown || st.disabled) && active === t.key) { active = null; cancelSteps(); pane.open = false; }
        }
        const closed = TABS.filter((t) => last[t.key].shown && last[t.key].disabled &&
            (!document.body.classList.contains('avs-active') || !staged(t.key)));
        reason.textContent = closed.length ? `${closed.map((t) => t.label).join(', ')}: ${closed[0] && last[closed[0].key].disabled}` : '';
        if (active) drawPane(active);
        mark();
    }
    function reset() { active = null; confirming = null; pending = null; giveDefault = null; rowChoice = {}; sheetUi = { confirm: null, duration: null, learnOpen: false }; payConfirm = null; for (const p of host.querySelectorAll('.av-pane')) p.open = false; mark(); }
    // .277 (decision E3): a narrated turn that has started closes the open pane so the story can be read; a second step
    // still waiting in it (a confirm row, a give or drop row, a payment, a development) keeps it open, and the focus stays
    // where it is (the input field)
    function closeForTurn() {
        if (!active || confirming || pending || sheetUi.confirm || payConfirm) return false;
        const k = active; active = null; cancelSteps(); paneOf(k).open = false; mark();
        return true;
    }
    return { refresh, reset, select, close, closeForTurn, active: () => active };
}
