import { esc } from '../view/components.js';
import { knownHandle, visibleHere } from '../model/visibility.js';
import { partyControls, tacticOptions } from '../model/party_visible.js';
import { tacticalLead } from '../../v4/party_actions.js';
import { partyView } from '../../party.js';
import { carriedObjects } from '../../v4/trade.js';
import { restoreOf, restoreEffect, profileOf, gearText, sourceText, rankRefusal } from '../../v4/items.js';
import { itemOf } from '../../derived.js';
import { pools } from './books-hero.js';
import { when } from './books-model.js';

// Inventory emblems illustrate categories, never an inferred rarity or recipe.
const marks = {
    equipment: 'M8 3Q12 10 16 3L22 7 19 12 17 10 18 21H6L7 10 5 12 2 7Z M7 16Q12 18 17 16 M12 8V13',
    food: 'M3 17Q2 14 6 9L11 5Q17 0 21 7 23 10 20 14L15 19Q7 24 3 17Z M8 8 11 12 M12 5 15 9 M5 12 8 16',
    consumable: 'M8 3H16L14 8Q20 11 20 16 20 22 12 22 4 22 4 16 4 11 10 8Z M8 8H16 M8 12Q12 14 16 12 M8 15V17',
    restore: 'M8 2H16V5H8Z M10 5V9A7 7 0 1 0 14 9V5 M9 15H15M12 12V18',
    tool: 'M4 20 14 10Q12 2 20 3L17 6 18 9 21 10Q20 14 16 13L7 22Z M4 3 8 4 7 6 12 11 10 13 5 8 3 9Z',
    quest: 'M5 8Q2 8 2 5T5 2H18Q21 2 21 5V18H9Q9 21 6 21L18 21Q21 21 21 18 M6 21Q3 21 4 18L6 5 M10 7H17 M10 11H16',
};
function itemHeader(heading, kind) {
    return `<div class="bb-person"><div class="bb-emblem"><svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor"
        stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round"><path d="${marks[kind] || marks.consumable}"/></svg></div>
        <div>${heading}</div></div>`;
}

function packItem({ ui, model, s, c, pc, act, ask, action, title, note, select, button, render }, item) {
    const bag = model.inventory;
    const o = model.objects.get(item.id);
    const fx = restoreOf(c, o);
    const p = o && profileOf(c, o);
    const gear = p || (o?.template && c.items.get(o.template));
    const sh = s.entities.pc.sheet;
    const restore = fx && bag.calm && restoreEffect(c, fx, { level: sh.level, current: sh,
        max: { hp: pc.hp.max, mp: pc.mp.max, sta: pc.sta.max } });
    const requirement = item.equippable && rankRefusal(c, sh.level, gear);
    const receiver = () => bag.people[ui.receiver];
    const give = () => ask(`${ui.qty} × ${item.name} an ${receiver().label} geben? Ohne Begleittext wird die Übergabe sofort gesendet.`,
        'Jetzt übergeben', () => action('give', item.id, receiver().id, item.units > 1 ? ui.qty : null));
    const drop = () => ask(item.name + ' fallen lassen?' + (item.quest ? ' Dieses Stück gehört zu einem Auftrag.' : ''),
        'Fallen lassen', () => action('drop', item.id));
    const qty = (text, n, key) => button(text, () => { ui.qty = n; render(key); }, { key, disabled: n < 1 || n > item.units });
    const kind = fx ? 'restore' : item.quest ? 'quest' : item.use;
    return itemHeader(title(item.group + (item.quest ? ' · Auftrag' : ''), item.name + ' × ' + item.units), kind) +
        (restore ? note(restore.refused || 'Vorschau · ' + restore.resource.toUpperCase() + ' ' + restore.before + ' → ' + restore.after + ' / ' + restore.max) : '') +
        note(!restore && fx ? '+' + fx.amount + ' ' + fx.resource.toUpperCase() : p ? gearText(p) || sourceText(p) : '') +
        (item.compare ? '<h4>Vergleich mit der Ausrüstung</h4>' + note(item.compare) : '') + note(item.hint) +
        `<div class="bb-row">${item.equippable ? act('Ausrüsten', () => action('equip', item.id), 'bb-highlight', !!requirement) : ''}
        ${item.useAs ? act(item.useAs === 'turn' ? 'Als Zug vorbereiten' : 'Jetzt benutzen', () =>
            action(item.useAs === 'turn' ? 'useTurn' : 'useNow', item.id), 'bb-highlight', !!restore?.refused) : ''}
        ${item.drop ? act('Fallen lassen …', drop, 'bb-warn') : ''}</div>` +
        (item.give && bag.people.length ? '<h4>Übergeben</h4>' +
            select('Empfänger', ui.receiver < 0 ? ['Neu auswählen', ...bag.people.map(r => r.label)] : bag.people.map(r => r.label),
                Math.max(0, ui.receiver), i => {
                    if (ui.receiver < 0) { ui.receiver = i - 1; render(); } else ui.receiver = i;
                }) +
            `<div class="bb-row">${item.units > 1 ? qty('−', ui.qty - 1, 'fewer') + '<strong>' + ui.qty + '</strong>' +
                qty('+', ui.qty + 1, 'more') + qty('Alle', item.units, 'all') : ''}${act('Geben …', give, '', !receiver())}</div>` : '') +
        note(!bag.calm ? 'Im Kampf sind Gegenstände über die Kampfaktionen verfügbar.' : bag.foes ? 'In Gefahr ist die Ausrüstung gesperrt.' : '');
}
export function packBook(ctx) {
    const { pc, model, s, c, ui, button, api, act, action, title, note, tabs, browse } = ctx;
    const bag = model.inventory;
    model.objects ??= new Map(carriedObjects(s, c).map(o => [o.id, o]));
    model.items ??= bag.groups.flatMap(g => g.items.map(i => ({ ...i, group: g.label })));
    const nav = tabs([['bag', 'Gepäck · ' + bag.count], ['worn', 'Angelegt · ' + bag.worn.length],
        ['ground', 'Vor Ort · ' + model.present.ground.length]]);
    const heading = `<div class="bb-eyebrow">◈ ${esc(pc.coin)}</div>`;
    if (ui.tab === 'ground') return nav + browse(model.present.ground, x => x.name, x => x.sale ? 'Verkaufsware' : '× ' + x.qty,
        x => title('Vor Ort', x.name) + note(x.why || (x.sale ? 'Verkaufsware' : !bag.calm ? 'Aufnehmen ist nach dem Kampf möglich.' : '')) +
            (x.take ? act('Aufnehmen', () => action('take', x.id), 'bb-highlight') : ''),
        { heading: heading + button('Umgebung ansehen', () => api.hub('present')), empty: 'Nichts zum Aufnehmen in Sicht.' });
    if (ui.tab === 'worn') return nav + browse(bag.worn, x => x.name, x => x.slot, x => {
        const gear = itemOf(s.entities.pc.sheet.equipment[x.slot], c);
        const stats = ['atk', 'matk', 'def', 'mdef'].filter(k => gear?.[k]).map(k => k.toUpperCase() + ' ' + gear[k]);
        return itemHeader(title(x.slot, x.name), 'equipment') + note([gear?.rank, ...stats].filter(Boolean).join(' · ')) +
            (x.unequip ? act('Ablegen', () => action('unequip', x.slot)) : note('Ablegen ist in Gefahr gesperrt.'));
    }, { heading, empty: 'Keine Ausrüstung angelegt.' });
    return nav + browse(model.items, x => x.name, x => x.group + ' · × ' + x.units, x => packItem(ctx, x),
        { heading, terms: x => x.name + ' ' + x.group, empty: 'Das Gepäck ist leer.' });
}

function notes(rows) {
    return rows.map(x => `<div class="bb-rule"><small>${esc([x.when, x.stance].filter(Boolean).join(' · '))}</small><p>${esc(x.text)}</p></div>`).join('');
}
export function peopleBook(ctx) {
    const { model, ui, entries, act, action, button, api, seal, title, note, tabs, browse } = ctx;
    const local = model.people.filter(p => !p.remembered);
    const nav = tabs([['here', 'Vor Ort · ' + local.length], ['known', 'Bekannt & erinnert']]);
    const normalized = text => String(text || '').toLocaleLowerCase().replace(/[^\p{L}\p{N}]+/gu, '');
    const status = p => {
        const presence = p.remembered ? 'Erinnerung' : p.dead ? 'Verstorben' : p.hostile ? 'Feindlich' : p.party ? 'Party' : 'Vor Ort';
        return !p.role || normalized(p.label) === normalized(p.role) ? presence : presence + ' · ' + p.role;
    };
    return nav + browse(ui.tab === 'here' ? local : model.people, p => p.label, status, p => {
        const a = p.actions, id = p.id;
        const awareness = ({ aware: 'Aufmerksam', unaware: 'Ahnungslos', suspicious: 'Misstrauisch' })[p.awareness];
        const facts = entries.filter(r => r.subject === id || r.other === id);
        return `<div class="bb-person">${seal({ id, label: p.label, kind: p.kind === 'npc' ? 'npc' : 'monster', side: p.hostile ? 'hostile' : 'ally' })}
            <div>${title(status(p), p.label)}${note([p.band, awareness].filter(Boolean).join(' · '))}</div></div>
            <div class="bb-row">${a.talk ? act('Ansprechen', () => action('talk', id), 'bb-highlight') : ''}
            ${a.trade ? button('Handeln', () => api.open('trade', id)) : ''}
            ${a.give ? button('Gegenstand geben', () => api.open('inventory', id)) : ''}
            ${a.invite ? act('Einladen', () => action('invite', id)) : ''}
            ${a.attack ? act('Als Ziel markieren', () => action('attackTarget', id), 'bb-warn') : ''}
            ${p.party ? button('Zur Party', () => api.open('party', id)) : ''}</div>
            ${p.agreements.length ? '<h4>Offene Absprachen</h4>' + p.agreements.map(note).join('') : ''}
            ${p.history || p.moments.length ? '<h4>Gemeinsame Geschichte</h4>' + note(p.history) + notes(p.moments) : ''}
            ${facts.length ? '<h4>Wissen</h4>' + notes(facts) : ''}`;
    }, { terms: p => p.label + ' ' + status(p), empty: 'Keine bekannten Personen in diesem Kapitel.' });
}

function partner(ctx, m) {
    const { s, c, api, ui, button, command, title, note, select, act, seal } = ctx;
    const id = m.id;
    const options = m.here && !s.pending_combat?.length ? tacticOptions(s, id, c) : [];
    const lead = tacticalLead(s, id);
    const request = () => {
        const o = options.find(o => key(o) === ui.tactic) || options[0];
        command(['#party tactic', id, o.kind, o.target].filter(Boolean).join(' '));
    };
    const key = o => JSON.stringify([o.kind, o.target]);
    const choose = options.length ? '<h4>Taktik</h4>' + select('Auswahl', options.map(o => o.label), Math.max(0, options.findIndex(o => key(o) === ui.tactic)), i => { ui.tactic = key(options[i]); }) +
        note(s.encounter ? lead ? 'Führung vereinbart. Die Anweisung gilt sofort und kostet keinen Zug.' :
            'Fragen verbraucht deinen Kampfzug. Die Person entscheidet selbst.' : 'Die Person entscheidet über deine Bitte.') +
        note(options.some(o => o.kind === 'protect') ? 'Wer schützt, greift die Angreifer der gewählten Person an und fängt keine Schläge ab.' : '') +
        act(s.encounter && lead ? 'Anweisen' : 'Taktik anfragen', request) : '';
    const details = partyView(s, c, false, id).slice(1).filter(line => !line.startsWith('HP '));
    return `<div class="bb-person">${seal({ id, label: m.label, kind: 'npc', side: 'ally' })}<div>
        ${title(m.mode === 'wait' ? 'Wartet' : 'Folgt', m.label)}${m.here ? button('Person ansehen', () => api.open('people', id)) :
            note('Letzter bekannter Stand ' + when(m.lastSeen))}</div></div>
        ${pools([['HP', m.hp, m.max], ['MP', m.mp, m.maxMp], ['STA', m.sta, m.maxSta]])}
        ${choose}${details.length ? '<h4>Erfahrung & Vereinbarungen</h4>' + details.map(note).join('') : ''}`;
}

export function partyBook(ctx) {
    const { s, c, pc, ui, api, model, act, ask, command, tabs, split, browse, on, title, note } = ctx;
    const name = id => knownHandle(s, c, id);
    model.controls ??= partyControls(s, c).filter(a => !s.pending_combat?.length && (!s.encounter || a.act === 'help'));
    const controls = model.controls;
    const invites = controls.filter(a => a.act === 'invite');
    ui.invites = new Set(invites.filter(a => ui.invites.has(a.ref)).map(a => a.ref));
    const helps = controls.filter(a => a.act === 'help');
    const helpers = Object.entries(s.helpers || {}).filter(([id, h]) => h.phase === 'accepted' && h.at === s.scene.at && visibleHere(s, id));
    if (!ui.tab) {
        ui.tab = pc.party.length ? 'members' : 'guests';
        ui.selected = pc.party.find(m => m.id === api.focus);
    }
    const nav = tabs([['members', 'Party · ' + pc.party.length], ['guests', 'Einladungen & Hilfe'], ['controls', 'Verwalten']]);
    function control(a) {
        const send = () => command(['#party', a.act, a.ref].filter(Boolean).join(' '));
        const danger = ['pay', 'remove', 'disband', 'accept'].includes(a.act);
        return act(a.label, danger ? () => ask(a.label + '?', 'Bestätigen', send) : send,
            ['remove', 'disband'].includes(a.act) ? 'bb-warn' : '');
    }
    if (ui.tab === 'members') return nav + browse(pc.party, m => m.label, m => m.here ? 'Vor Ort' : 'Letzter bekannter Stand',
        m => partner(ctx, m), { empty: 'Noch keine Gefährten. Unter „Einladungen & Hilfe“ kannst du Anwesende ansprechen.' });
    if (ui.tab === 'controls') return nav + '<div class="bb-scroll" tabindex="0">' + title('Party', 'Absprachen & Organisation') +
        `<div class="bb-stack">${controls.filter(a => !['invite', 'help'].includes(a.act)).map(control).join('') ||
            note(s.encounter || s.pending_combat?.length ? 'Organisation ist nach der Begegnung möglich.' : 'Keine offenen Entscheidungen.')}</div></div>`;
    const invite = () => {
        if (!ui.invites.size) return api.notify('Wähle mindestens eine Person.');
        command('#party invite ' + [...ui.invites].join(','));
    };
    return nav + split(title('Gemeinsam reisen', 'Einladen') + (invites.length ?
        invites.map(a => `<label class="bb-check"><input type="checkbox" data-bchange="${on(el => el.checked ? ui.invites.add(a.ref) : ui.invites.delete(a.ref))}"
        ${ui.invites.has(a.ref) ? 'checked' : ''}>${esc(name(a.ref))}</label>`).join('') + act('Auswahl einladen', invite, 'bb-highlight') :
        note('Gerade ist keine Einladung möglich.')),
    title('Für eine Begegnung', 'Kampfhilfe') + helpers.map(([id]) => note(name(id) + ' · zugesagt')).join('') +
        `<div class="bb-stack">${helps.map(control).join('') || note('Keine weiteren Anfragen möglich.')}</div>` +
        note('Über die Hilfe entscheidet jede Person selbst. Im Kampf kostet die Anfrage deinen Zug.'));
}

export function chronicleBook({ model, entries, tabs, ui, title, browse }) {
    const nav = tabs([['story', 'Erzählungen'], ['knowledge', 'Wissen']]);
    const excerpt = text => text.length > 78 ? text.slice(0, 76).trimEnd() + '…' : text;
    if (ui.tab === 'knowledge') return nav + browse(entries, x => excerpt(x.text), x => x.stance + ' · ' + x.when,
        x => title(x.stance, x.when || 'Aufzeichnung') + '<p>' + esc(x.text) + '</p>', { terms: x => x.text, empty: 'Keine Einträge im Wissensbuch.' });
    return nav + browse(model.pages, x => 'Eintrag ' + x.number, x => excerpt(x.text),
        x => title('Chronik', 'Eintrag ' + x.number) + `<div class="bb-story">${esc(x.text)}</div>`,
        { terms: x => x.text, empty: 'Noch keine abgeschlossenen Erzählungen.' });
}
