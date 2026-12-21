import { rescueLine } from '../../v4/rescue.js';
import { esc } from '../view/components.js';
import { knownHandle, visibleHere } from '../model/visibility.js';
import { partyControls, tacticOptions } from '../model/party_visible.js';
import { tacticalLead } from '../../v4/party_actions.js';
import { partyView } from '../../party.js';
import { carriedObjects } from '../../v4/trade.js';
import { restoreOf, restoreEffect, profileOf, gearText, sourceText } from '../../v4/items.js';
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

// The value belongs to the displayed item only. Validate at the action
// boundary, before opening a confirmation or involving the composer.
function stack(ctx, units, verb, submit, style) {
    const {act,button}=ctx;
    if(!Number.isSafeInteger(units) || units<=1)return act(verb,()=>submit(),style);
    const max=Math.min(units,9999);
    const field=b=>b.closest('.bb-quantity').querySelector('input');
    const adjust=(label,step,description)=>button(label,b=>{
        const input=field(b);
        input.value=step?Math.min(max,Math.max(1,(input.valueAsNumber||0)+step)):max;
    },{label:description});
    return `<div class="bb-quantity bb-row" role="group" aria-label="Quantity">
        ${adjust('−',-1,'One less')}
        <input aria-label="Quantity" type="number" inputmode="numeric" min="1" max="${max}" required step="1" value="1">
        ${adjust('+',1,'One more')}
        ${adjust(max===units?'All':'Max.',0,'Maximum quantity · '+max)}
        ${act(verb,b=>{const input=field(b);if(input.reportValidity())submit(input.valueAsNumber);},style)}
    </div>`;
}
function packItem(ctx, item) {
    const { ui, model, s, c, pc, act, ask, action, title, note, select, button, render } = ctx;
    const bag = model.inventory;
    const o = model.objects.get(item.id);
    const fx = restoreOf(c, o);
    const p = o && profileOf(c, o);
    const sh = s.entities.pc.sheet;
    const restore = fx && bag.calm && restoreEffect(c, fx, { level: sh.level, current: sh,
        max: { hp: pc.hp.max, mp: pc.mp.max, sta: pc.sta.max } });
    const recipient = select('Recipient', 'receiver', item.receivers ? bag.people.filter(p=>item.receivers.includes(p.id)) : bag.people);
    const receiver = recipient.current;
    const give = () => ask(`${ui.qty} × ${item.name} to ${receiver().label} give now? Without a message, the item is sent immediately.`,
        'Give now', () => action('give', item.id, receiver().id, item.units > 1 ? ui.qty : null));
    const drop = n => ask((n ? n+' × ' : '') + item.name + ' drop?' + (item.quest ? ' This item is linked to a quest.' : ''),
        'Drop', () => action('drop', item.id,n));
    const qty = (text, n, key) => button(text, () => { ui.qty = n; render(key); }, { key, disabled: n < 1 || n > item.units });
    const kind = fx ? 'restore' : item.quest ? 'quest' : item.use;
    return itemHeader(title(item.group + (item.quest ? ' · Quest' : ''), item.name + ' × ' + item.units), kind) +
        (restore ? note(restore.refused || 'Preview · ' + restore.resource.toUpperCase() + ' ' + restore.before + ' → ' + restore.after + ' / ' + restore.max) : '') +
        note(p ? gearText(p,{burden:!item.compare,feature:!item.compare}) || sourceText(p) : '') +
        (item.compare ? '<h4>Compare equipment</h4>' + note(item.compare) : '') + note(item.hint) +
        `<div class="bb-row">${item.useAs ? act(item.useAs === 'turn' ? 'Prepare turn' : 'Use now', () =>
            action(item.useAs === 'turn' ? 'useTurn' : 'useNow', item.id), 'bb-highlight', !!restore?.refused) : ''}
        ${item.drop ? stack(ctx,item.units,'Drop…',drop,'bb-warn') : ''}</div>` +
        (item.give && bag.people.length ? '<h4>Hand over</h4>' +
            recipient.html +
            `<div class="bb-row">${item.units > 1 ? qty('−', ui.qty - 1, 'fewer') + '<strong>' + ui.qty + '</strong>' +
                qty('+', ui.qty + 1, 'more') + qty('All', item.units, 'all') : ''}${act('Give…', give, '', !receiver())}</div>` : '') +
        note(!bag.calm ? 'Use combat actions for items during battle.' : bag.foes ? 'Equipment locked in danger.' : '');
}
export function itemActions(ctx) {
    const { model, s, c, api, ui, title, note, act, action, browse, button, pc } = ctx;
    if (api.book === 'item') {
        model.objects ??= new Map(carriedObjects(s,c).map(o=>[o.id,o]));
        return `<div class="bb-scroll">${packItem(ctx,api.item)}</div>`;
    }
    const bag = model.inventory;
    const heading = `<div class="bb-eyebrow">◈ ${esc(pc.coin)}</div>`;
    const blocked={
        trader:'A merchant is here. Buy the item or ask in chat.',
        person:'Someone is here. Describe what you want to take in chat.',
        foes:'Enemies nearby. Describe your action in chat.',
        kept:'You cannot take this item directly.',
    };
    return browse(model.present.ground, x => x.name, x => x.sale ? 'For sale' : '× ' + x.qty,
        x => title('Nearby', x.name) + note(blocked[x.why] || (x.sale ? 'For sale' : !bag.calm ? 'Pick up items after combat.' : '')) +
            (x.take ? stack(ctx,x.qty,'Pick up',n=>action('take',x.id,n),'bb-highlight') : ''),
        { heading: heading + button('Look around', () => api.hub('present')), empty: 'Nothing to pick up.' });
}

function notes(rows) {
    return rows.map(x => `<div class="bb-rule"><small>${esc([x.when, x.stance].filter(Boolean).join(' · '))}</small><p>${esc(x.text)}</p></div>`).join('');
}
export function peopleBook(ctx) {
    const { model, ui, entries, act, action, button, api, seal, title, note, tabs, browse } = ctx;
    const local = model.people.filter(p => !p.remembered);
    const nav = tabs([['here', 'Nearby · ' + local.length], ['known', 'Known & remembered']]);
    const normalized = text => String(text || '').toLocaleLowerCase().replace(/[^\p{L}\p{N}]+/gu, '');
    const status = p => {
        const presence = p.remembered ? 'Memory' : p.dead ? 'Dead' : p.hostile ? 'Hostile' : p.party ? 'Party' : 'Nearby';
        return !p.role || normalized(p.label) === normalized(p.role) ? presence : presence + ' · ' + p.role;
    };
    return nav + browse(ui.tab === 'here' ? local : model.people, p => p.label, status, p => {
        const a = p.actions, id = p.id;
        const awareness = ({ aware: 'Aware', unaware: 'Unaware', suspicious: 'Suspicious' })[p.awareness];
        const facts = entries.filter(r => r.subject === id || r.other === id);
        return `<div class="bb-person">${seal({ id, label: p.label, kind: p.kind === 'npc' ? 'npc' : 'monster', side: p.hostile ? 'hostile' : 'ally' })}
            <div>${title(status(p), p.label)}${note([p.band, awareness].filter(Boolean).join(' · '))}</div></div>
            <div class="bb-row">${a.talk ? act('Talk', () => action('talk', id), 'bb-highlight') : ''}
            ${a.trade ? button('Trade', () => api.open('trade', id)) : ''}
            ${a.give ? button('Give item', () => api.open('inventory', id)) : ''}
            ${a.invite ? act('Invite', () => action('invite', id)) : ''}
            ${a.attack ? act('Mark as target', () => action('attackTarget', id), 'bb-warn') : ''}
            ${p.party ? button('Party', () => api.open('party', id)) : ''}</div>
            ${p.agreements.length ? '<h4>Open agreements</h4>' + p.agreements.map(note).join('') : ''}
            ${p.history || p.moments.length ? '<h4>Shared history</h4>' + note(p.history) + notes(p.moments) : ''}
            ${facts.length ? '<h4>Knowledge</h4>' + notes(facts) : ''}`;
    }, { terms: p => p.label + ' ' + status(p), empty: 'No known people in this chapter.' });
}

function partner(ctx, m) {
    const { s, c, api, button, command, title, note, select, act, seal } = ctx;
    const id = m.id;
    const options = m.here && !s.pending_combat?.length ? tacticOptions(s, id, c) : [];
    const tactic = select('Selection', 'tactic', options, o => JSON.stringify([o.kind, o.target]));
    const lead = tacticalLead(s, id);
    const request = () => {
        const o = tactic.current();
        command(['#party tactic', id, o.kind, o.target].filter(Boolean).join(' '));
    };
    const choose = options.length ? '<h4>Tactics</h4>' + tactic.html +
        note(s.encounter ? lead ? 'Agreed command. Orders take effect immediately without using a turn.' :
            'Asking uses your combat turn. They decide whether to help.' : 'They decide whether to accept.') +
        note(options.some(o => o.kind === 'protect') ? 'Protectors attack anyone who hits the selected person. They do not intercept blows.' : '') +
        act(s.encounter && lead ? 'Order' : 'Request tactics', request, '', !tactic.current()) : '';
    const details = partyView(s, c, false, id).slice(1).filter(line => !line.startsWith('HP ') && line!==m.separated);
    const follow = s.party.members[id]?.lastContact && ctx.model.controls.find(a=>a.act==='follow' && a.ref===id);
    return `<div class="bb-person">${seal({ id, label: m.label, kind: 'npc', side: 'ally' })}<div>
        ${title(m.separated ? 'Left behind' : m.mode === 'wait' ? 'Waiting' : 'Following', m.label)}${m.here ? button('View person', () => api.open('people', id)) :
            note('Last known status ' + when(m.lastSeen))}</div></div>
        ${m.separated ? note(m.separated) : ''}
        ${follow ? act(follow.label, () => command('#party follow '+id),'bb-highlight') : ''}
        ${pools([['HP', m.hp, m.max], ['MP', m.mp, m.maxMp], ['STA', m.sta, m.maxSta]])}
        ${choose}${details.length ? '<h4>Experience & agreements</h4>' + details.map(note).join('') : ''}`;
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
    const nav = tabs([['members', 'Party · ' + pc.party.length], ['guests', 'Invites & help'], ['controls', 'Manage']]);
    function control(a) {
        const send = () => command(['#party', a.act, a.ref].filter(Boolean).join(' '));
        const danger = ['pay', 'remove', 'disband', 'accept'].includes(a.act);
        return act(a.label, danger ? () => ask(a.label + '?', 'Confirm', send) : send,
            ['remove', 'disband'].includes(a.act) ? 'bb-warn' : '');
    }
    if (ui.tab === 'members') return nav + browse(pc.party, m => m.label, m => m.here ? 'Nearby' : m.separated ? 'Left behind' : 'Last known status',
        m => partner(ctx, m), { empty: 'No companions yet. Meet people under “Invites & help”.' });
    if (ui.tab === 'controls') return nav + '<div class="bb-scroll" tabindex="0">' + title('Party', 'Agreements & management') +
        `<div class="bb-stack">${controls.filter(a => !['invite', 'help'].includes(a.act)).map(control).join('') ||
            note(s.encounter || s.pending_combat?.length ? 'Manage your party after the encounter.' : 'No pending decisions.')}</div></div>`;
    const invite = () => {
        if (!ui.invites.size) return api.notify('Choose at least one person.');
        command('#party invite ' + [...ui.invites].join(','));
    };
    return nav + split(title('Travel together', 'Invite') + (invites.length ?
        invites.map(a => `<label class="bb-check"><input type="checkbox" data-bchange="${on(el => el.checked ? ui.invites.add(a.ref) : ui.invites.delete(a.ref))}"
        ${ui.invites.has(a.ref) ? 'checked' : ''}>${esc(name(a.ref))}</label>`).join('') + act('Invite selection', invite, 'bb-highlight') :
        note('Invitations unavailable.')),
    title('One encounter', 'Combat support') +
        Object.values(s.rescues || {}).filter(r=>!s.scene.concealed?.includes(r.personRef)).map(r=>note(rescueLine(s,r,name(r.personRef)))).join('') +
        helpers.map(([id]) => note(name(id) + ' · agreed')).join('') +
        `<div class="bb-stack">${helps.map(control).join('') || note('No further requests available.')}</div>` +
        note('Each person decides whether to help. In combat, asking costs your turn. For independent travel use #party help Name -> Destination.'));
}

export function chronicleBook({ model, entries, tabs, ui, title, browse }) {
    const nav = tabs([['story', 'Stories'], ['knowledge', 'Knowledge']]);
    const excerpt = text => text.length > 78 ? text.slice(0, 76).trimEnd() + '…' : text;
    if (ui.tab === 'knowledge') return nav + browse(entries, x => excerpt(x.text), x => x.stance + ' · ' + x.when,
        x => title(x.stance, x.when || 'Record') + '<p>' + esc(x.text) + '</p>', { terms: x => x.text, empty: 'No lore entries.' });
    return nav + browse(model.pages, x => 'Entry ' + x.number, x => excerpt(x.text),
        x => title('Stories', 'Entry ' + x.number) + `<div class="bb-story">${esc(x.text)}</div>`,
        { terms: x => x.text, empty: 'No completed stories yet.' });
}
