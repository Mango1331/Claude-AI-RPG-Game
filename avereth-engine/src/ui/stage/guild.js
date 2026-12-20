import {cargoStatus} from '../../v4/battlefield.js';
import {huntSearchChoice} from '../../v4/quarry.js';
import { fieldOptions } from '../../v4/field.js';
import { boardHere, hereFirst, paymentsModel, questsModel } from '../model/panes.js';
import { contracts, membership, listedToday, placeName, today, hallOf } from '../../v4/domain.js';
import { knownPlace } from '../../v4/place_book.js';
import { promotion, goalText, proofText, huntRegion, feeOf } from '../../v4/guild.js';
import { travelById } from '../../v4/travel_options.js';
import { validateActionSelection, registrationClerks } from '../../action_input.js';
import { knownHandle } from '../model/visibility.js';
import { messageEvents } from '../../host.js';
import { el, line, gold, button, signet, heading, wallet, blank, choiceButtons } from './guild-widgets.js';
import { mountTrade } from './guild-trade.js';

const submitted = q => q.status === 'completed';
const posted = q => q.status === 'listed';
const partial = q => q.partial?.reached && q.partial.impossible;
const payable = q => q.ready || partial(q);
const price = q => q.turnIn?.pay ?? (partial(q) ? q.partial.pay : q.reward);

function status(q) {
    if (submitted(q)) return 'Paid';
    if (posted(q)) return 'Notice';
    if (q.ready) return 'Ready to turn in';
    if (partial(q)) return 'Claim partial reward';
    return q.status === 'offered' ? 'Offered' : 'Active';
}

// A shown notice is its own source. Neither an unshown board nor a map anchor
// grants knowledge of a destination. Avoid recomputing the panel for the pin.
function active(s, content) {
    // AP-16 (I311): after what can be paid out here, the contract of the place he stands at comes first (hereFirst)
    return hereFirst(s, questsModel(s, content)
        .filter(q => !s.quests[q.id].taker || s.quests[q.id].taker === 'pc'))
        .map((q, i) => [q, i])
        .sort(([a, i], [b, j]) => Number(!!payable(b)) - Number(!!payable(a)) || Number(a.status === 'offered') - Number(b.status === 'offered') || i - j)
        .map(([q]) => q);
}

function notices(s) {
    const hall = hallOf(s, s.scene?.at);
    return contracts(s).filter(q => q.shown && listedToday(s, q) && (!hall || q.source?.board === hall))
        .map(q => ({ id: q.id, title: q.title, rank: q.rank, status: q.status, reward: q.payout_gold, guild: true }));
}

function knownTerms(s, q) {
    const region = q.hunt?.area && huntRegion(s, q.hunt.area);
    return [region, q.clear?.dungeon, q.target?.dungeon].every(id => !id || knownPlace(s, id));
}

// Recorded results only. The pool on a notice does not predict the player's XP.
function ledger(s, chat) {
    const rows = new Map(contracts(s).filter(q => submitted(q) && q.taker === 'pc')
        .map(q => [q.id, { id: q.id, title: q.title, rank: q.rank, status: q.status, guild: true }]));
    if (rows.size) for (const msg of chat || []) {
        for (const { t, d } of messageEvents(msg)) {
            const row = rows.get(d?.quest);
            if (!row) continue;
            if (t === 'transaction.completed' && d.to === 'pc' && d.from === 'guild' && Number.isSafeInteger(d.gold)) {
                row.reward = (row.reward ?? 0) + d.gold;
            }
            if (t === 'xp.changed' && d.id === 'pc' && Number.isSafeInteger(d.amount)) {
                row.xp = (row.xp ?? 0) + d.amount;
            }
        }
    }
    return [...rows.values()].reverse();
}

function progress(s, q) {
    if (q.goals?.length) {
        const required = q.goals.filter((x) => !x.optional);
        if (required[0]?.counter) return required[0].counter;
        return required.filter((x) => x.done).length + '/' + required.length + ' Objectives';
    }
    if (q.ready) return 'To guild hall';
    if (q.goal && knownTerms(s, s.quests[q.id])) return q.goal.split(' · ')[0];
    return null;
}

function routine(api, kind, selection, label, title) {
    return { kind, label, title, disabled: !!api.blocked,
        run: () => !api.blocked && api.typed(selection, label, { immediate: true, guildRoutine: true }) };
}

export function registration(api, id = null) {
    const { state: s, content } = api;
    if (!boardHere(s) || membership(s)) return null;
    const clerks = registrationClerks(s, content);
    // More than one eligible clerk: let the player choose one on the stage.
    const clerk = id || (clerks.length === 1 ? clerks[0] : null);
    if (!clerk || !clerks.includes(clerk)) return null;
    const selection = { kind: 'guild.register', clerk, fee: feeOf(content) };
    const check = validateActionSelection({ id: 'preview', ...selection }, s, content);
    const title = 'Give your name to ' + knownHandle(s, content, clerk) + ' and pay the fee.';
    const action = routine(api, 'register', selection, 'Register – ' + gold(selection.fee), title);
    return check.ok ? action : { ...action, disabled: true, title: check.reason, run: () => false };
}

export function guildActions(api, q = active(api.state, api.content)[0]) {
    const { state: s, content } = api;
    const actions = [];
    if (!s.encounter && !s.pending_combat?.length && q) {
        if (q.turnIn?.ok) {
            const sel = { kind: 'quest.turn_in', quest: q.id };
            const probe = validateActionSelection({ id: 'preview', ...sel }, s, content);
            if (probe.ok) actions.push(routine(api, 'turn_in', sel, 'Turn in', line(q.title, gold(probe.preview.net), probe.preview.xp + ' XP')));
        }
        const search=huntSearchChoice(s,content,s.quests[q.id]);
        if(search)actions.push(routine(api,'search',search,'Search '+search.species,'Look for tracks or visible prey here'));
        // MV-02 (.317): the field work of the leading contract here (hereFirst puts the one at this place first) on the
        // pin too, the same typed step as its sheet; after it is done its option is gone, in a fight the pin offers none;
        // with the contract book open its sheet offers it, once
        if (api.book !== 'quests') for (const option of fieldOptions(s, s.quests[q.id]))
            actions.push({ kind: 'field', label: option.label, title: line(q.title, 'here'), disabled: !!api.blocked,
                run: () => !api.blocked && (option.act === 'clear' ? api.typed({kind:'field.clear',target:option.id}, option.label, {immediate:true}) : api.command(option.command)) });
        const target = payable(q) ? q.hall : q.target;
        if (target && knownPlace(s, target)) {
            const title = placeName(s, target);
            const way = travelById(s, content, target);
            if (way) actions.push({ kind: 'travel', label: payable(q) ? 'To hall' : 'To objective',
                title:line(title,way.minutes!=null && way.minutes+' Min.'), disabled: !!api.blocked, run: () => !api.blocked && api.go(way.key) });
            actions.push({ kind: 'atlas', label: 'Atlas', title: 'Show on map · ' + title,
                disabled: false, run: () => api.open('atlas', target) });
        }
    }
    const register = registration(api);
    if (register) actions.push(register);
    if (boardHere(s) && !notices(s).length) actions.push(routine(api, 'board', { kind: 'board.read' }, 'Read board', 'Read today’s notices'));
    return actions;
}

function shortcut(action, cls) {
    const node = button(action.label, e => { if (e.detail <= 1) action.run(); }, cls, action.disabled);
    node.title = action.title;
    node.dataset.avsGuild = action.kind;
    return node;
}

export function questPin(container, api) {
    const s = api.state;
    // Offers and previously read notices remain in the book while travelling.
    const list = active(s, api.content).filter(q => q.status === 'active');
    if (!list.length && !boardHere(s)) return container.replaceChildren();
    const q = list[0] ?? notices(s)[0];
    const pin = button(null, () => api.open('quests', q?.id), 'avs-questpin');
    const text = el('span', 'g-pin-text');
    pin.append(signet(q && payable(q) ? 'complete' : 'charter'), text);
    if (q) {
        const state = status(q);
        if (payable(q)) pin.classList.add('g-ready');
        text.append(el('small', '', line(state, gold(price(q)))), el('strong', '', q.title));
        const xp = q.turnIn?.ok && validateActionSelection({ id: 'preview', kind: 'quest.turn_in', quest: q.id }, s, api.content).preview?.xp;
        const job=s.quests[q.id]?.fieldJob;
        const lot=job && cargoStatus(s,job.cargo);
        const cargo=lot && ['carried','received'].includes(lot.phase) ?
            (lot.phase==='carried'?'Carrying ':'Delivered ')+lot.stock+' of '+lot.capacity : '';
        const note = q.turnIn?.ok ? line(cargo,'Turn in now', Number.isSafeInteger(xp) && xp + ' XP') : line(cargo,progress(s,q));
        if (note || list.length > 1) text.append(el('span', '', line(list.length > 1 && list.length + ' Quests', note)));
    } else {
        text.append(el('small', '', 'Guild ledger'), el('strong', '', 'Guild board'));
    }
    const shortcuts = guildActions(api, list[0] || null).filter(x => x.kind !== 'register' && (!q || x.kind !== 'board'));
    if (!shortcuts.length) return container.replaceChildren(pin);
    const tools = el('div', 'g-pin-tools');
    for (const action of shortcuts) tools.append(shortcut(action, 'g-quick'));
    container.replaceChildren(pin, tools);
}

function typed(api, selection, label) {
    return event => {
        if (event.detail <= 1 && !api.blocked) api.typed(selection, label, { immediate: true, guildRoutine: selection.kind !== 'quest.abandon' });
    };
}

function destinations(api, q, page) {
    const { state: s, content } = api;
    const routes = [[q.hall, 'To hall'], [q.target, 'To objective']];
    for (const [id, label] of routes) {
        if (!id || !knownPlace(s, id)) continue;
        const row = el('div', 'g-way');
        const travel = id === q.target && payable(q) ? null : travelById(s, content, id);
        row.append(el('span', '', line(id === s.scene?.at && 'Here', placeName(s, id), travel?.minutes!=null && travel.minutes+' Min.')),
            button('Show on map', () => api.open('atlas', id)));
        if (travel) row.append(button(label, e => { if (e.detail <= 1) api.go(travel.key); }, 'g-go', api.blocked));
        page.append(row);
    }
}

function abandon(api, q) {
    const zone = el('div', 'g-abandon');
    const ask = button('Abandon…', () => {
        const hint = q.abandon.guild
            ? (q.abandon.desk ? 'The slip goes back to the guild.' : 'Keep the slip until you return it at a guild hall.')
            : '';
        const no = button('Cancel', () => { zone.replaceChildren(ask); ask.focus(); });
        const yes = button('Yes, abandon', typed(api, { kind: 'quest.abandon', quest: q.id }, 'Abandon ' + q.title), 'g-danger');
        zone.replaceChildren(el('span', '', 'Abandon without reward? ' + hint), no, yes);
        no.focus();
    }, '', api.blocked);
    zone.append(ask);
    return zone;
}

function termLines(s, content, q, page) {
    const raw = s.quests[q.id];
    const safe = knownTerms(s, raw);
    const clearReason = raw.clear && !q.ready && q.readyText;
    if (q.guild && (raw.task || (safe && raw.desired_end_state))) page.append(el('p', 'g-task', raw.task || raw.desired_end_state));
    if (q.goals?.length) {
        const list = el('ul', 'g-goals');
        for (const goal of q.goals) {
            const kind = goal.done ? 'g-good' : goal.impossible ? 'g-bad' : '';
            const state = goal.done ? 'Complete' : goal.impossible ? 'Impossible' : 'Open';
            const row = el('li', kind);
            row.append(el('strong', '', state), el('span', '', goal.text));
            list.append(row);
        }
        page.append(list);
    } else if (!safe && raw.objectives?.length) {
        // The notice discloses a task even when its destination is not yet a known map pin.
        for (const o of raw.objectives) {
            if (o.block === 'DEFEAT') page.append(el('p', 'g-objective', `Defeat ${o.qty} ${o.what}`));
        }
    } else if (safe) {
        const goal = posted(q) ? goalText(s, content, raw, { board: true, danger: true })
            .replace(/^ — /, '').trim().replace(/^\(\d+\) · /, '')
            : clearReason ? clearReason.replace(/^NOT READY FOR TURN-IN: /, '') : q.goal;
        if (goal) page.append(el('p', 'g-objective', goal));
    }
    if (q.partial) {
        const t = q.partial;
        const rule = !t.reached ? 'Pending' : t.impossible ? 'Full objective impossible. Turn in for a partial reward.'
            : 'Reached. Claim it at a guild desk: the contract then ends as partially fulfilled.';
        page.append(el('p', 'g-highlight', line('Partial reward', t.name, gold(t.pay), rule)));
    }
    // Objective text comes from the disclosed contract. Internal readiness
    // reasons can name a different physical object or its whereabouts.
    if (q.readyText && safe && !q.goals && !raw.clear) {
        page.append(el('p', q.ready ? 'g-good' : 'g-note', q.readyText));
    }
    if (posted(q) && raw.client) page.append(el('div', 'g-label', 'Client'), el('p', '', raw.client));
    if (raw.proof?.length && q.guild) page.append(el('div', 'g-label', 'Proof'), el('p', '', proofText(raw)));
}

function contract(api, q, page) {
    const { state: s, content } = api;
    const raw = s.quests[q.id];
    const sheet = el('div', 'g-sheet');
    const head = el('div', 'g-head');
    const tag = submitted(q) || payable(q) ? 'complete' : 'charter';
    const branch = raw.source?.board;
    const place = posted(q) && knownPlace(s, branch) && placeName(s, branch);
    const level = Number.isSafeInteger(raw.level) && q.guild && 'Level ' + raw.level;
    head.append(signet(tag), heading(q.title, line(status(q), q.rank, level, place)));
    const facts = el('div', 'g-facts');
    if (price(q) != null) facts.append(el('strong', '', gold(price(q))));
    if (Number.isSafeInteger(q.xp)) facts.append(el('strong', 'g-good', q.xp + ' XP'));
    else if (!submitted(q) && q.guild && !q.turnIn?.ok) facts.append(el('span', '', 'XP on turn-in'));
    sheet.append(head, facts);
    const foot = el('div', 'g-actions');
    const actions = el('div', 'g-steps');
    if (submitted(q)) {
        sheet.append(el('p', '', facts.childNodes.length ? 'Reward paid by the guild.' : 'No payment details recorded.'));
    } else {
        termLines(s, content, q, sheet);
        destinations(api, q, sheet);
        const search=huntSearchChoice(s,content,raw);
        if(search)actions.append(shortcut(routine(api,'search',search,'Search '+search.species,'Search the hunting ground'),'g-go'));
        for (const option of fieldOptions(s, raw))
            actions.append(button(option.label, () => option.act === 'clear'
                ? api.typed({kind:'field.clear',target:option.id}, option.label, {immediate:true})
                : api.command(option.command), 'g-go', api.blocked));
        if (posted(q) || q.turnIn) {
            const selection = { kind: posted(q) ? 'quest.accept' : 'quest.turn_in', quest: q.id };
            const probe = validateActionSelection({ id: 'preview', ...selection }, s, content);
            const verb = posted(q) ? 'Accept' : 'Turn in';
            if (!probe.ok) {
                const why = q.turnIn?.reason || refusal(s, probe.reason);
                foot.append(el('span', 'g-note', why));
                if (probe.reason === 'not a Guild member' && paymentsModel(s, content).some(p => p.route === 'registration')) {
                    actions.append(button('Register', () => api.open('trade', 'payments')));
                }
            } else if (Number.isSafeInteger(probe.preview?.net) && probe.preview.net !== price(q)) {
                foot.append(el('span', 'g-note', 'Your share · ' + gold(probe.preview.net)));
            }
            if (Number.isSafeInteger(probe.preview?.xp)) facts.append(el('span', 'g-good', 'On turn-in · ' + probe.preview.xp + ' XP for you'));
            const label = posted(q) ? verb : line(verb, gold(price(q)));
            actions.append(button(label, typed(api, selection, verb + ': ' + q.title), 'g-primary', api.blocked || !probe.ok));
        }
        // MV-03 (.317): his explicit choice to settle a reached partial tier while the full goal is open (the handler's
        // typed field partial), never the default; away from a desk the reason stands in its place
        if (q.partial?.claim) {
            const sel = { kind: 'quest.turn_in', quest: q.id, partial: true };
            const probe = q.partial.claim.ok ? validateActionSelection({ id: 'preview', ...sel }, s, content) : { ok: false, reason: q.partial.claim.reason };
            const claim = line('Claim partial reward', gold(probe.preview?.pay ?? q.partial.pay));
            actions.append(button(claim, typed(api, sel, 'Claim partial reward: ' + q.title), 'g-go', api.blocked || !probe.ok));
            if (!probe.ok && probe.reason) foot.append(el('span', 'g-note', probe.reason));
        }
        if (q.abandon) actions.prepend(abandon(api, q));
    }
    if (actions.childNodes.length) foot.append(actions);
    page.replaceChildren(sheet);
    if (foot.childNodes.length) page.append(foot);
}

function refusal(s, reason) {
    if (s.encounter || s.pending_combat?.length) return 'Locked during combat.';
    if (!boardHere(s)) return 'Accept at the local guild board.';
    if (reason === 'not a Guild member') return 'Register with the guild first.';
    if (reason === 'rank too high') return 'Your guild rank is too low.';
    if (reason?.includes('already holds')) return 'You already have a quest for this objective.';
    if (reason?.includes('withdraws the notice')) return 'The guild withdrew this notice because the objective is no longer reachable.';
    return reason;
}

function quests(root, api) {
    const { state: s, content, memory = {} } = api;
    const focus = memory.quest ?? api.focus;
    const tabs = [
        ['On assignment', active(s, content), 'No active quests', 'Find notices under Board.'],
        ['Board', notices(s), 'No notices read today', boardHere(s) ? 'Read the board here in the hall.' : 'Visit a guild hall to read the board.'],
        ['Archive', ledger(s, api.chat), 'No payments yet', 'Completed quests and rewards appear here after turn-in.'],
    ];
    const bar = el('div', 'g-toolbar');
    const notes = el('div', 'g-choices');
    const page = el('div', 'g-page');
    root.append(bar, notes, page);
    const selected = tabs.findIndex(([, rows]) => rows.some(x => x.id === focus));
    const show = (ix, current) => {
        for (const [i, node] of controls.entries()) node.setAttribute('aria-pressed', String(i === ix));
        const [, rows, title, hint] = tabs[ix];
        const q = rows.find(row => row.id === current) ?? rows[0];
        memory.tab = ix;
        memory.quest = q?.id;
        notes.replaceChildren();
        const head = el('div', 'g-shelf');
        const rank = membership(s)?.rank;
        head.append(el('span', 'g-label', line(rank ? 'Rank ' + rank : 'Unranked', 'Day ' + today(s))));
        if(ix===1 && rank) {
            const p=promotion(s,content);
            head.append(el('span','g-note',p.text || p.reason));
            if(p.next && boardHere(s)){
                const action=routine(api,'promotion',{kind:'guild.promote',rank},'Apply for '+p.next,p.reason || 'The clerk checks the ledger and Powerstone');
                head.append(shortcut({...action,disabled:action.disabled || !p.eligible},'g-primary'));
            }
        }
        const register = registration(api);
        if (register) {
            head.append(shortcut(register, 'g-primary'), el('span', 'g-note', register.title));
        }
        if (boardHere(s)) head.append(button('Read guild board', typed(api, { kind: 'board.read' }, 'Read guild board'), 'g-go', api.blocked));
        notes.append(head);
        if (!q) {
            page.replaceChildren(blank(title, hint));
            return;
        }
        const list = el('div', 'g-list');
        notes.append(list);
        choiceButtons(list, rows.map(row => [row.id, row.title, line(posted(row) ? row.rank : status(row), gold(price(row)),
            submitted(row) ? Number.isSafeInteger(row.xp) && row.xp + ' XP' : !payable(row) && row.goals?.length && progress(s, row))]),
            q.id, id => { memory.quest = id; contract(api, rows.find(row => row.id === id), page); });
        contract(api, q, page);
    };
    const controls = tabs.map(([name, rows], i) => button(name + ' · ' + rows.length, () => show(i)));
    bar.append(...controls, wallet(api));
    show(selected >= 0 ? selected : memory.tab ?? (tabs[0][1].length ? 0 : 1), focus);
}

export function mountGuild(container, api) {
    const root = el('div', 'avs-guild');
    container.replaceChildren(root);
    if (api.book === 'trade') return mountTrade(root, api);
    else quests(root, api);
}
