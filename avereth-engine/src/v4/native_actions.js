import { gearLimits, limitResources } from '../gear.js';
import { fieldAction, playerPanelLine } from './field_action.js';
import { previewOnCopy } from './commands.js';
import { normText, hash32 } from '../util.js';
import { skillOf } from '../content.js';
import { carriedObjects, tradeObject, heldUnits } from './trade.js';
import { playerTurnV4 } from './turn.js';
import { groundAccess } from './features.js';
import { restoreOf, useOf } from './items.js';
import { quiverOf, sortInfo, sortText, quiverText } from './ammo.js';
import { traderHere } from './planner.js';
import { tacticalHere } from './scene_handles.js';
import { passiveOffers } from './passive_growth.js';
import { skillOffers } from './skill_growth.js';
import { classOffer } from './class_growth.js';

/**
 * F2 / GPR5 (UI masterplan E7): the pure administration a click does at once, without narration, planner or world
 * reading, through the very handler a planned command uses: equip, unequip, take a free object from the ground, drop,
 * an ordinary restorative or food outside a fight. Each books what the handler books and nothing else: no time passes
 * and no PULSE is drawn (as #equip); quest, learning and party rules are the handler's own. Anything that needs a
 * person's consent or a story (a hand-over, a keeper's thing, a shut container, a tool, a stone) is refused here and
 * stays a typed turn or free text. #rest keeps its PULSE and time rules.
 */
const ADMIN = new Set(['outfit', 'equip', 'unequip', 'take', 'drop', 'use', 'passives', 'class', 'skills', 'quiver']);
const GROWTH = new Set(['passives', 'class', 'skills']);

/**
 * User29 P16 (E5): "#passives accept <offer> [replace <Passive>]" and "#passives decline <offer>" answer an offered
 * Passive at once, through the very handlers the story uses (passive.accept / passive.decline): no planner, narrator,
 * extraction, time or PULSE. The offer is named by its id, its exact name or its number in #passives; with exactly one
 * Passive offered the name may be left out. Only a Passive offer: a Skill or the class choice keeps its own way.
 * Returns {command} | {refuse} | null (no answer word: the list command shows it).
 */
export function passiveAnswer(state, arg) {
    const m = /^(accept|decline)(?:\s+(.+?))?(?:\s+replace\s+(.+))?$/i.exec(String(arg || '').trim());
    if (!m) return null;
    const accept = m[1].toLowerCase() === 'accept';
    const offers = passiveOffers(state);
    const ref = (m[2] || '').trim();
    const list = offers.map((d, i) => `${i + 1}. ${d.passive.name} (${d.id})`).join('; ');
    if (!offers.length) return { refuse: `No Passive is offered to him now. Nothing changes.` };
    const offer = !ref ? (offers.length === 1 ? offers[0] : null)
        : /^\d{1,2}$/.test(ref) ? offers[Number(ref) - 1] || null
        : offers.find((d) => d.id === ref) || (offers.filter((d) => normText(d.passive.name) === normText(ref)).length === 1 ? offers.find((d) => normText(d.passive.name) === normText(ref)) : null);
    if (!offer) return { refuse: `${ref ? `No offered Passive "${ref.slice(0, 40)}".` : 'Which Passive?'} Name one: ${list}. Nothing changes.` };
    if (!accept && m[3]) return { refuse: 'Decline names only the offer: #passives decline <offer>. Nothing changes.' };
    return { command: accept ? { type: 'passive.accept', offer: offer.id, replace: m[3]?.trim() || null } : { type: 'passive.decline', offer: offer.id } };
}
/**
 * MV-07 (E3/G4, .317): the same answer for a Skill and the class choice: "#skills accept|decline <offer>" and
 * "#class choose <number, id or exact name>" run the story's own handlers (development.accept/decline) with no planner,
 * narrator, time or PULSE; "#class later" and "#class renew" are System commands (src/commands.js), no turn at all.
 * Returns {command} | {refuse} | null (not an answer: the list command shows it).
 */
export function growthAnswer(state, name, arg) {
    if (name === 'class') {
        const m = /^choose(?:\s+(.+))?$/i.exec(String(arg || '').trim());
        const d = m && classOffer(state);
        if (!d) return null;
        const ref = (m[1] || '').trim(), list = d.options.map((o, i) => `${i + 1}. ${o.name} (${o.id})`).join('; ');
        const named = d.options.filter((o) => normText(o.name) === normText(ref));
        const option = /^\d{1,2}$/.test(ref) ? d.options[Number(ref) - 1] : d.options.find((o) => o.id === ref) || (named.length === 1 ? named[0] : null);
        if (!option) return { refuse: `${ref ? `No class option "${ref.slice(0, 40)}".` : 'Which class?'} Choose one: ${list}. Nothing changes.` };
        return { command: { type: 'development.accept', offer: option.id } };
    }
    const m = /^(accept|decline)(?:\s+(.+))?$/i.exec(String(arg || '').trim());
    if (!m) return null;
    const offers = skillOffers(state), ref = (m[2] || '').trim();
    if (!offers.length) return { refuse: 'No Skill is offered to him now. Nothing changes.' };
    const nameOf = (d) => d.skill?.name || d.what || d.id;
    const named = offers.filter((d) => normText(nameOf(d)) === normText(ref));
    const offer = !ref ? (offers.length === 1 ? offers[0] : null) : /^\d{1,2}$/.test(ref) ? offers[Number(ref) - 1] || null
        : offers.find((d) => d.id === ref) || (named.length === 1 ? named[0] : null);
    if (!offer) return { refuse: `${ref ? `No offered Skill "${ref.slice(0, 40)}".` : 'Which Skill?'} Name one: ${offers.map((d, i) => `${i + 1}. ${nameOf(d)} (${d.id})`).join('; ')}. Nothing changes.` };
    return { command: { type: m[1].toLowerCase() === 'accept' ? 'development.accept' : 'development.decline', offer: offer.id } };
}
const objectQty = (arg) => { const m = /^(\S+)(?:\s+(\d{1,4}))?$/.exec(arg); return m ? { ref: m[1], qty: m[2] ? Number(m[2]) : null } : null; };
const ofQty = (qty) => (qty ? { qty } : {});

/**
 * .276 (review C4): a foe at hand (a hostile creature or a threat in the scene, an attack about to begin) answers what he
 * does there, so no administration goes by the silent system path then (equip, unequip, take, drop, a restorative or
 * food): the story or the fight's controls do it. Shared by the panes, the check before sending and #command itself.
 * #rest keeps its own time and PULSE rules. Returns 'foes' or null.
 */
export function adminBlocked(state) {
    return tacticalHere(state, { friendly: false }).length ? 'foes' : null;
}

/** .276 (review B2): the living people here who are not with him (a companion of his party is with him). */
function othersHere(state) {
    const members = state.party?.members || {};
    return (state.scene?.present || []).filter((id) => id !== 'pc' && state.entities[id]?.kind === 'npc' && state.entities[id].status !== 'dead'
        && !(members[id] && members[id].mode !== 'left'));
}

/**
 * F2 (review of .275): what #take moves at once is a free object nobody may keep: on the ground here, no holder, open
 * access and no foe at hand (the world could not answer a system action). .276 (review B2, GPR5): beside a person here
 * who is not with him, a thing he did not lay down himself may be theirs or in their keeping, so the story takes it (the
 * person can answer); a ware on a counter is a trader's. What he laid down himself (laid_by_pc) is his to take back.
 * Returns null when it may be taken at once, else why the story takes it instead (free text or a narrated turn):
 * 'kept' | 'foes' | 'trader' | 'person'.
 */
export function takeBlocked(state, o) {
    if (!o || o.holder?.entity || !groundAccess(state, o).ok) return 'kept';
    if (adminBlocked(state)) return 'foes';
    if (o.laid_by_pc) return null;
    const others = othersHere(state);
    if (!others.length) return null;
    return others.some((id) => traderHere(state, id)) ? 'trader' : 'person';
}

/**
 * E6 (action catalog §3.3): "until dawn" and "until morning" are the planner command's own `until` (the activity handler
 * books the same minutes through engineMinutes: rules.time.until dawn 06:00, morning 08:00); MV-17: the engine's other
 * ends of the day too, each to its next occurrence. #rest and #practice (U38-04): {minutes, until} or null.
 */
function durationArg(arg) {
    const until = /^until\s+(dawn|morning|noon|evening|night|end_of_day)$/i.exec(arg.trim());
    if (until) return {minutes:null,until:until[1].toLowerCase()};
    const duration = /^(\d{1,4})\s*(m|min|minutes?|h|hours?)?$/i.exec(arg.trim());
    const minutes = duration && Number(duration[1]) * (/^h/i.test(duration[2] || '') ? 60 : 1);
    return minutes && minutes <= 1440 ? {minutes} : null;
}

/** Direct controls reuse the story action handler and its ordinary event log. */
export function nativeAction(state, content, text, msg, { hintSlot = true } = {}) {
    const input = /^#(field|outfit|equip|unequip|take|drop|use|rest|practice|passives|class|skills|quiver)\b([^#]*)$/i.exec(text.trim());
    if (!input) return null;
    const name = input[1].toLowerCase();
    const arg = input[2].trim();
    // User29 P16: #passives without an answer word is the list command (src/commands.js); MV-07: #class and #skills too
    const answer = name === 'passives' ? passiveAnswer(state, arg) : GROWTH.has(name) ? growthAnswer(state, name, arg) : null;
    if (GROWTH.has(name) && !answer) return null;
    const title = name === 'passives' ? 'PASSIVE' : name === 'skills' ? 'SKILL' : name.toUpperCase();
    const panel = lines => ({events:[],command:{panels:[`[SYSTEM // ${title}]\n${lines}`],llm:null}});
    if (state.encounter || state.pending_combat?.length)
        return panel('Finish the current encounter before using this command.');
    // a dead PC: the campaign has ended, as on the V3 route of a dead PC (engine.js); nothing is resolved here either
    if (state.entities.pc?.status === 'dead')
        return panel('Alaric is dead (0 HP). The campaign has ended; nothing further is resolved.');
    // .276 (review C4): with a foe at hand the world answers: a turn of the story or the fight's controls instead
    if (ADMIN.has(name) && !GROWTH.has(name) && adminBlocked(state))
        return panel('Not with foes at hand: this is a turn of the story (or of the fight\'s controls). Nothing was done.');
    if (name === 'field') return fieldAction(state, content, arg, panel, tacticalHere(state, { friendly: false }));
    if (name === 'outfit') return outfitAction(state,content,arg,panel);
    let action;
    // .318: #quiver (show), #quiver fill, #quiver load|unload <sort> [n], #quiver use <sort>|plain, #quiver recover
    if (name === 'quiver') {
        const q = quiverCommand(state, content, arg);
        if (q.panel) return panel(q.panel);
        action = q.command;
    } else if (GROWTH.has(name)) {
        if (answer.refuse) return panel(answer.refuse);
        action = answer.command;
    } else if (name === 'equip') {
        const held = carriedObjects(state, content);
        const item = held.find(o => o.id === arg) || held.filter(o => arg && normText(o.name) === normText(arg));
        const object = Array.isArray(item) ? (item.length === 1 ? item[0].id : null) : item.id;
        if (!object) return panel('Use #equip <exact item name or inventory ID>. The item must be unique and in your bag.');
        action = {type:'equip',object};
    } else if (name === 'unequip') {
        // the slot or the worn piece (its item id, its object id or its exact name)
        const eq = state.entities.pc.sheet.equipment || {};
        const refOf = (r) => (typeof r === 'string' ? r : r?.object || r?.id || null);
        const nameOf = (r) => (typeof r === 'string' ? content.items.get(r)?.name || r : r?.name || '');
        const want = arg.replace(/^item\./, '');
        const slot = Object.keys(eq).find((k) => eq[k] && (k === want.toLowerCase() || refOf(eq[k]) === want || (want && normText(nameOf(eq[k])) === normText(want))));
        if (!slot) return panel('Use #unequip <slot or worn item>, e.g. #unequip weapon. Only what he wears now.');
        action = {type:'unequip',object:`item.${refOf(eq[slot])}`};
    } else if (name === 'take') {
        // only a free object on the ground here: nobody keeps it, no shut container (the handler refuses a ware on sale)
        const a = objectQty(arg), o = a && state.objects?.[a.ref];
        const blocked = takeBlocked(state, o);
        if (blocked === 'kept') return panel('Use #take <object id> [quantity] for a free object on the ground here. Something a person keeps, or in a shut container, is asked for or opened in the story.');
        if (blocked === 'trader') return panel(`A trader is here: what lies in a shop or by a seller is bought or asked for in the story. Nothing was taken.`);
        if (blocked === 'person') return panel('Someone is here: what lies by a person may be theirs or in their keeping; take it or ask for it in the story. Nothing was taken.');
        if (blocked === 'foes') return panel('Not with foes at hand: picking it up is a turn of the story. Nothing was taken.');
        if (a.qty !== null && (a.qty < 1 || a.qty > (o.qty ?? 1))) return panel(`There are ${o.qty ?? 1} of ${o.name} here.`);
        action = {type:'take',object:o.id,...ofQty(a.qty)};
    } else if (name === 'drop') {
        const a = objectQty(arg), o = a && tradeObject(state, content, a.ref);
        if (!o || o.holder?.entity !== 'pc' || !heldUnits(state, o.id)) return panel('Use #drop <inventory id> [quantity] for something in his pack (take worn gear off first with #unequip).');
        if (a.qty !== null && (a.qty < 1 || a.qty > heldUnits(state, o.id))) return panel(`He carries ${heldUnits(state, o.id)} of ${o.name}.`);
        action = {type:'drop',object:o.id,...ofQty(a.qty)};
    } else if (name === 'use') {
        // an ordinary restorative or food only; a tool, a stone, a manual or an attack item is a turn of its own
        const a = objectQty(arg), o = a && tradeObject(state, content, a.ref);
        if (!o || o.holder?.entity !== 'pc' || !heldUnits(state, o.id)) return panel('Use #use <inventory id> for a healing item or food he carries.');
        if (!restoreOf(content, o) && useOf(content, o) !== 'food') return panel(`#use is for healing items and food. ${o.name} is used in a turn of its own (the inventory's "Use" or free text).`);
        action = {type:'use',object:o.id,qty:1};
    } else if (name === 'practice') {
        // U38-04 (.321): practising a Skill he knows, mechanically like #rest: the same time and PULSE (a window outside
        // can cut it short, a sheltered room keeps it calm), its PP by the day rule for the minutes he practised; a panel
        // unless the window opens. A teacher, a manual or a new technique stays a turn of the story (Study & practice).
        const m = /^(.+?)\s+(until\s+\S+|\d{1,4}\s*(?:m|min|minutes?|h|hours?)?)$/i.exec(arg);
        const skills = state.entities.pc.sheet.skills || {};
        const ref = m?.[1].trim() || '';
        const key = skills[ref] ? ref : Object.keys(skills).find((k) => normText(skillOf(content, k, state)?.name || '') === normText(ref));
        const span = m && durationArg(m[2]);
        if (!key || !span) return panel('Use #practice <Skill he knows> <minutes, Nh or until …>, e.g. #practice Evasive Step 1h (up to one day). A teacher, a manual or a new technique is a turn of the story (Study & practice).');
        if (adminBlocked(state)) return panel('Not with foes at hand: this is a turn of the story (or of the fight\'s controls). Nothing was done.');
        action = {type:'activity',kind:'train',what:null,learn:key,learn_rank:null,teacher:null,tags:null,aspects:null,material:null,...span};
    } else {
        const span = durationArg(arg);
        if (!span) return panel('Use #rest <minutes>, e.g. #rest 30 or #rest 2h (up to one day), or #rest until dawn / morning / noon / evening / night.');
        action = {type:'activity',kind:'rest',...span};
    }
    // .281 Etappe 10 (Fachplan B 2F): the hint slot's switch reaches a #rest turn too (an open window is narrated).
    // Gegenreview 2 (Nr. 9): the turn is a panel below unless its window opens; only a narrated turn gets a hint
    const turn = playerTurnV4(state,content,text,{msg,commands:[{seq:1,quote:text,...action}],
        interp:{source:'native'},c:true,skipPulse:ADMIN.has(name),hintSlot,panelUnlessOpen:true});
    if (!turn.command && !turn.outcome?.auth?.pulse?.open) {
        // User29 P30: a step with a player line shows it instead of its narrator line and the engine's TIME/RECOVERY
        // lines (their content is in it); the narrator's lines in the record stay as they are
        const shown = turn.display || {};
        const lines = Object.keys(shown).length
            ? [...turn.outcome.actions.map((a) => { const seq = /^(\d+)\. /.exec(a)?.[1]; return seq && shown[seq] ? shown[seq] : a; }),
                ...(turn.outcome.engine_lines || []).filter((l) => !/^(TIME|RECOVERY|PRACTICE) — /.test(l))]
            : [...turn.outcome.actions,...(turn.outcome.engine_lines || [])];
        // AP-16: the same player-panel filter as #field (no internal ids, no direction to the narrator)
        turn.command = panel(lines.map(playerPanelLine).join('\n')).command;
    }
    return turn;
}

// One command, one private fold and one receipt. Candidate IDs must already be
// in the bag before any returns, so a change can never fund a later change.
/** The slots the outfit changes as one plan; the quiver since U38-02 (.321). */
export const OUTFIT_SLOTS = ['weapon','offhand','armor','clothing','quiver'];

export function previewOutfit(state, content, changes, expected) {
    const fail = reason => ({ok:false, events:[], reason});
    if (state.mode !== 'story' || state.encounter || state.pending_combat?.length ||
        state.entities.pc?.status === 'dead' || adminBlocked(state)) return fail('Equipment locked.');
    // U38-02 (.321): the quiver is a slot of the outfit like the four others (one plan, one validator, one guard)
    if (!Array.isArray(changes) || !changes.length || changes.length > OUTFIT_SLOTS.length) return fail('Invalid plan.');
    const sheet = state.entities.pc.sheet;
    const bag = new Map(carriedObjects(state, content).map(o => [o.id,o]));
    const slots = new Set(), ids = new Set(), steps = [];
    for (const pair of changes) {
        if (!Array.isArray(pair) || pair.length !== 2) return fail('Invalid entry.');
        const [slot,id] = pair;
        if (!OUTFIT_SLOTS.includes(slot) || slots.has(slot)) return fail('Invalid slot.');
        slots.add(slot);
        if (id === null) {
            const ref = sheet.equipment[slot];
            if (!ref) return fail('Empty slot.');
            steps.push({type:'unequip',slot,object:'item.'+(typeof ref === 'string' ? ref : ref.object || ref.id)});
        } else {
            if (typeof id !== 'string' || !bag.has(id) || ids.has(id) || !heldUnits(state,id)) return fail('Item unavailable.');
            ids.add(id);
            steps.push({type:'equip',slot,object:id});
        }
    }
    const guard = hash32(JSON.stringify([state.turn,sheet.equipment,sheet.level,changes,sheet.passives,sheet.evolution,sheet.hp,sheet.mp,sheet.sta,sheet.skills,sheet.stats,content.gear.equipment_effects.version,
        [...ids].map(id => [bag.get(id),heldUnits(state,id)])]));
    if (expected !== undefined && expected !== guard) return fail('Stock changed. Reopen.');
    const copy = structuredClone(state), events = [], lines = [];
    for (const step of steps) {
        const result = previewOnCopy(copy,content,step,{deferLimits:true});
        const worn = result.events.filter(e => e.t === 'item.equipped');
        if (result.status !== 'resolved' || worn.length !== 1 || worn[0].d.slot !== step.slot)
            return fail(result.line || 'Cannot change equipment.');
        events.push(...result.events);
        lines.push(result.line);
    }
    const last = events.findLast(e => e.t === 'item.equipped');
    if (events.some(e => e.d.limits)) {
        for (const e of events) delete e.d.limits;
        last.d.limits = gearLimits(copy.entities.pc.sheet,content);
        limitResources(copy.entities.pc.sheet,last.d.limits);
    }
    return {ok:true, state:copy, events, lines, command:'#outfit '+encodeURIComponent(JSON.stringify([guard,changes]))};
}

function outfitAction(state,content,arg,panel) {
    let order;
    try { order = JSON.parse(decodeURIComponent(arg)); } catch { /* malformed input */ }
    if (!Array.isArray(order) || order.length !== 2 || typeof order[0] !== 'string') return panel('Invalid equipment plan.');
    const result = previewOutfit(state,content,order[1],order[0]);
    if (!result.ok) return panel(result.reason);
    return {...panel(result.lines.join('\n')),events:result.events,state:result.state};
}

/**
 * .318: the words of #quiver. Without a word his quiver as it stands (a panel, nothing booked); a sort is named by its
 * key or its exact name ("fine F-Rank Arrow"); a number after it is how many.
 */
export function quiverCommand(state, content, arg) {
    const q = quiverOf(state, content, 'pc');
    if (!q) return { panel: 'He carries no quiver.' };
    const name = (k) => sortInfo(content, k, q.sorts.get(k)?.profile).name;
    const words = arg.trim().split(/\s+/).filter(Boolean);
    const verb = (words.shift() || '').toLowerCase();
    if (!verb || verb === 'show') {
        const row = (k, n) => `  ${name(k)} ×${n} · ${sortText(sortInfo(content, k, q.sorts.get(k)?.profile))}${k === q.active ? ' · shoots by choice' : ''}`;
        const at = Object.entries(q.load), spare = Object.entries(q.reserve);
        const lying = state.arrows_lying?.at === state.scene.at ? state.arrows_lying.arrows : [];
        return { panel: [`${q.profile ? `${q.piece?.name || q.profile.title} · ${quiverText(content, q.profile)}` : `No quiver: ${q.capacity} arrows loose at hand`}`,
            `At hand ${q.total}/${q.capacity}:`, ...(at.length ? at.map(([k, n]) => row(k, n)) : ['  none']),
            `Reserve (pouch):`, ...(spare.length ? spare.map(([k, n]) => row(k, n)) : ['  none']),
            ...(lying.length ? [`Arrows to gather here: ${lying.map((a) => `${a.qty} ${a.name}`).join(', ')} (#quiver recover)`] : []),
            'Commands: #quiver fill · #quiver load <arrow> [n] · #quiver unload <arrow> [n] · #quiver use <arrow>|plain · #quiver recover'].join('\n') };
    }
    if (verb === 'fill') return { command: { type: 'ammo.load', fill: true } };
    if (verb === 'recover') return { command: { type: 'ammo.recover' } };
    const n = /^\d+$/.test(words.at(-1) || '') ? Number(words.pop()) : null;
    const ref = words.join(' ');
    const key = q.sorts.has(ref) ? ref : [...q.sorts.keys()].find((k) => normText(name(k)) === normText(ref)) || null;
    if (verb === 'use') {
        if (/^plain$/i.test(ref)) return { command: { type: 'ammo.load', active: null } };
        return key ? { command: { type: 'ammo.load', active: key } } : { panel: 'Use #quiver use <arrow he carries> or #quiver use plain.' };
    }
    if (verb === 'load' || verb === 'unload') {
        if (!key) return { panel: `Use #quiver ${verb} <arrow he carries> [number].` };
        return { command: { type: 'ammo.load', ammo: key, ...(n ? { qty: n } : {}), ...(verb === 'unload' ? { unload: true } : {}) } };
    }
    return { panel: 'Use #quiver, #quiver fill, #quiver load|unload <arrow> [n], #quiver use <arrow>|plain or #quiver recover.' };
}
