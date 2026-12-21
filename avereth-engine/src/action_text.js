// User29 P27 (Fachplan §6 P27, GPT-FP09): the message a HUD choice sends when the player wrote nothing is a short natural
// sentence in Alaric's own voice (English, as the players write), not the HUD's label ("Näher gehen → Heavy Slash → Wolf A ·
// 10 STA"). Fixed templates per kind, no model. They name only what was chosen and speak as intent, never as done ("I try
// …", "I go for …", "I ask … what they'd give"): the typed selection stays the authority for what is executed and booked,
// the label and its costs are shown small beneath (action_composer.js displayInput), and the machine context the label
// carried (the bid's "The goods stay mine until I accept.") goes to the models in the HUD mode line, never as his words.
// A kind without a template keeps its label (as before).
import { actionLabel, registrationCommand } from './action_input.js';
import { skillOf } from './content.js';
import { knownHandle } from './ui/model/visibility.js';
import { tradeDraft } from './trade_input.js';
import { travelChoice } from './v4/travel_options.js';
import { placeName } from './v4/domain.js';

const clean = (t) => String(t ?? '').replace(/[`<>]/g, '').replace(/\s+/g, ' ').trim();
const units = (n, name) => (n > 1 ? `${n} × ${clean(name)}` : clean(name));

/** one step of a fight or scene choice, as the rest of a sentence after "I" (null: no template) */
function step(s, state, content) {
    const who = (id) => clean(actionLabel(state, content, id));
    const travel=s.direction ? ' to the '+s.direction : '';
    const skill = s.skill ? skillOf(content, s.skill, state) : null;
    const named = skill?.name ? clean(skill.name) : null;
    const basic = !skill || /(^|\.)basic_attack$/.test(s.skill || '');
    switch (s.kind) {
        case 'attack': {
            if (s.link) return 'use '+named+' with Linked '+(s.link.mode==='ward'?'Ward':'Pierce')+' on '+who(s.target);
            // GPT-U29-02: his step goes where its own aim says (User29 P02 move_target; null: no one in particular), told
            // apart from the attack's anchor; a selection without the field keeps the attacked foe as before
            const own = s.approach && Object.hasOwn(s, 'move_target');
            const aim = !s.approach ? null : own ? s.move_target : s.target;
            const close = !s.approach ? '' : travel ? 'close in'+travel+(aim?' toward '+who(aim):'')+' and ' : aim ? `close in on ${who(aim)} and ` : own ? 'close in and ' : '';
            const same = Boolean(aim) && aim === s.target;
            const them = same ? 'them' : who(s.target);
            if (s.aim === 'band' && s.band) return `${close}try ${named || 'an attack'} on the ${s.band} band where ${same ? 'they stand' : `${who(s.target)} stands`}`;
            if (s.target == null) return `try ${named || 'an attack'}`;
            return basic ? `${close}go for ${them}` : `${close}try ${named} on ${them}`;
        }
        case 'skill': {
            const where = s.dir === 'closer' ? ' moving closer' : s.dir === 'away' ? ' falling back' : '';
            return `try ${named || 'my skill'}${s.target && s.target !== 'pc' ? ` on ${who(s.target)}` : ''}${where}`;
        }
        case 'move': return s.dir === 'away' ? `fall back${travel}${s.target ? ` from ${who(s.target)}` : ''}` : `move closer${travel}${s.target ? ` to ${who(s.target)}` : ''}`;
        case 'sprint': return s.dir === 'away' ? `sprint away${travel}${s.target ? ` from ${who(s.target)}` : ''}` : `sprint${travel}${s.target ? ` at ${who(s.target)}` : ' forward'}`;
        case 'use': {
            const o = state.objects?.[s.object];
            return `try to use ${clean(o?.name) || 'it'}${s.target && s.target !== 'pc' ? ` on ${who(s.target)}` : ''}`;
        }
        case 'switch_weapon': return 'draw '+clean(state.objects?.[s.object]?.name || content.items.get(s.object.slice(5))?.name || 'my weapon');
        case 'secure': return 'secure the wagon rope';
        case 'sidestep': return 'try to sidestep';
        case 'hold': return 'hold position and wait';
        case 'flee': return s.together ? 'try to get us away' : 'try to get away';
        case 'surrender': return s.target ? `offer ${who(s.target)} terms to end the fight` : 'offer terms to end the fight';
        default: return null;
    }
}

/**
 * The natural sentence for a HUD selection, or null where there is no template (the label stays the message).
 * @param {object} selection the typed selection (the authority; nothing here changes it)
 */
export function naturalText(selection, state, content) {
    const said = sentence(selection, state, content);
    // a name that ends its own sentence ("Is the boundary stone still standing?") takes no second stop
    return said ? said.replace(/([.!?…])\.$/, '$1') : said;
}

function sentence(selection, state, content) {
    const s = selection || {};
    try {
        if (s.kind === 'phase') {
            const parts = (s.steps || []).map((x) => step(x, state, content));
            return parts.length === 2 && parts.every(Boolean) ? `I ${parts[0]}, then ${parts[1]}.` : null;
        }
        const one = step(s, state, content);
        if (one) return `I ${one}.`;
        const who = (id) => clean(knownHandle(state, content, id));
        switch (s.kind) {
            case 'negotiation_answer': return s.accept ? 'I accept their terms.' :
                state.encounter?.negotiation?.stage==='offered' ? 'I withdraw my offer.' : 'I turn their terms down.';
            case 'wild.search': return 'I '+clean(s.label).replace(/^./, c=>c.toLowerCase())+'.';
            case 'area.explore': return s.tracks?'I search for wildlife tracks.':'I search for local landmarks.';
            case 'hunt.search': return 'I search for '+clean(s.species)+'.';
            case 'guild.promote': return 'I ask the clerk to check my record and test my rank with the Powerstone.';
            case 'field.clear': return `I remove ${clean(state.features[s.target].name)}.`;
            case 'quest.accept': return `I take on the contract: ${clean(state.quests?.[s.quest]?.title) || 'this one'}.`;
            // MV-03 (.317): his explicit claim of the reached partial tier reads as that, never as a full hand-in
            case 'quest.turn_in': return s.partial === true ? `I settle only the part of the contract I reached: ${clean(state.quests?.[s.quest]?.title) || 'this one'}.`
                : `I hand in the contract: ${clean(state.quests?.[s.quest]?.title) || 'this one'}.`;
            case 'quest.abandon': return `I give up the contract: ${clean(state.quests?.[s.quest]?.title) || 'this one'}.`;
            case 'guild.register': return registrationCommand(s).quote;
            case 'board.read': return 'I read the notices on the board.';
            // User30 .289 (B4, C30-10): what the chosen way is, as the travel options say it (never the card's German
            // label); a way no longer open: the place it led to
            case 'go': {
                const o = travelChoice(state, content, { kind: s.move === 'continue' ? 'continue' : 'go', to: s.to ?? null, gate: !!s.gate, enter: !!s.enter });
                const name = typeof s.to === 'string' && state.places?.[s.to] ? placeName(state, s.to) : null;
                const said = o?.say || (name ? `head for ${/^\p{Ll}/u.test(name) && !/^(?:the|a|an)\s/i.test(name) ? `the ${name}` : name}` : null);
                return said ? `I ${clean(said)}${s.stealth ? ', keeping out of sight' : ''}.` : null;
            }
            case 'give': {
                const o = state.objects?.[s.object];
                return o && s.to ? `I hand ${units(s.qty ?? 1, o.name)} to ${who(s.to)}.` : null;
            }
            case 'trade.ask': case 'trade.accept': {
                const { id, ...choice } = s;
                const d = tradeDraft(state, content, choice);
                if (!d.ok) return null;
                const party = who(s.party);
                if (s.kind === 'trade.ask') {
                    if (s.focus) return d.label;
                    if (s.offer) {
                        const o = (state.offers || {})[s.offer] || Object.values(state.offers || {}).find((x) => x.id === s.offer);
                        const what = (o?.lines || []).map((l) => clean(l.what)).filter(Boolean).join(', ');
                        return `I ask ${party} for better terms${what ? ` on ${what}` : ''}.`;
                    }
                    if (s.rows?.length) {
                        const what = s.rows.map((r) => units(r.units, state.objects?.[r.id]?.name)).join(', ');
                        return `I ask ${party} what they'd give for my ${what}.`;
                    }
                    return `I ask ${party} what wares they have and at what prices.`;
                }
                const what = (d.selection.terms || []).map((t) => units(t.units, t.name)).join(', ');
                return d.selection.direction === 'sell'
                    ? `I'd sell ${party} my ${what} for ${d.selection.total_gold} gold in all.`
                    : `I'd take ${what} from ${party} for ${d.selection.total_gold} gold in all.`;
            }
            default: return null;
        }
    } catch {
        return null;
    }
}
