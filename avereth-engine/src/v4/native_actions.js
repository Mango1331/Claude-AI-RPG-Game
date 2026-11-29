import { normText } from '../util.js';
import { carriedObjects, tradeObject, heldUnits } from './trade.js';
import { playerTurnV4 } from './turn.js';
import { groundAccess } from './features.js';
import { restoreOf, useOf } from './items.js';

/**
 * F2 / GPR5 (UI masterplan E7): the pure administration a click does at once, without narration, planner or world
 * reading, through the very handler a planned command uses: equip, unequip, take a free object from the ground, drop,
 * an ordinary restorative or food outside a fight. Each books what the handler books and nothing else: no time passes
 * and no PULSE is drawn (as #equip); quest, learning and party rules are the handler's own. Anything that needs a
 * person's consent or a story (a hand-over, a keeper's thing, a shut container, a tool, a stone) is refused here and
 * stays a typed turn or free text. #rest keeps its PULSE and time rules.
 */
const ADMIN = new Set(['equip', 'unequip', 'take', 'drop', 'use']);
const objectQty = (arg) => { const m = /^(\S+)(?:\s+(\d{1,4}))?$/.exec(arg); return m ? { ref: m[1], qty: m[2] ? Number(m[2]) : null } : null; };
const ofQty = (qty) => (qty ? { qty } : {});

/** Direct controls reuse the story action handler and its ordinary event log. */
export function nativeAction(state, content, text, msg) {
    const input = /^#(equip|unequip|take|drop|use|rest)\b([^#]*)$/i.exec(text.trim());
    if (!input) return null;
    const name = input[1].toLowerCase();
    const arg = input[2].trim();
    const panel = lines => ({events:[],command:{panels:[`[SYSTEM // ${name.toUpperCase()}]\n${lines}`],llm:null}});
    if (state.encounter || state.pending_combat?.length)
        return panel('Finish the current encounter before using this command.');
    let action;
    if (name === 'equip') {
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
        if (!o || o.holder?.entity || !groundAccess(state, o).ok) return panel('Use #take <object id> [quantity] for a free object on the ground here. Something a person keeps, or in a shut container, is asked for or opened in the story.');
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
        if (!restoreOf(content, o) && useOf(content, o) !== 'food') return panel(`#use is for healing items and food. ${o.name} is used in a turn of its own (the inventory's "Benutzen" or free text).`);
        action = {type:'use',object:o.id,qty:1};
    } else {
        // E6 (action catalog §3.3): "until dawn" and "until morning" are the planner command's own `until` (the activity
        // handler books the same minutes through engineMinutes: rules.time.until dawn 06:00, morning 08:00)
        const until = /^until\s+(dawn|morning)$/i.exec(arg);
        const duration = /^(\d{1,4})\s*(m|min|minutes?|h|hours?)?$/i.exec(arg);
        const minutes = duration && Number(duration[1]) * (/^h/i.test(duration[2] || '') ? 60 : 1);
        if (until) action = {type:'activity',kind:'rest',minutes:null,until:until[1].toLowerCase()};
        else if (!minutes || minutes > 1440) return panel('Use #rest <minutes>, e.g. #rest 30 or #rest 2h (up to one day), or #rest until dawn / #rest until morning.');
        else action = {type:'activity',kind:'rest',minutes};
    }
    const turn = playerTurnV4(state,content,text,{msg,commands:[{seq:1,quote:text,...action}],
        interp:{source:'native'},c:true,skipPulse:ADMIN.has(name)});
    if (!turn.command && !turn.outcome?.auth?.pulse?.open) {
        const lines = [...turn.outcome.actions,...(turn.outcome.engine_lines || [])];
        turn.command = panel(lines.join('\n')).command;
    }
    return turn;
}
