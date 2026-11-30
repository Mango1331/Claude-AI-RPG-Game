// Q1: two more quote heuristics of the GO handler a place NAME can trigger through the synthetic quote of the typed choice.
import { content, u20, chatOf, foldChat, rec, runGo, runTyped, selectionOf, outcome, last } from './lib.mjs';
import { travelOptions } from '../src/v4/travel_options.js';
const show = (name, chat) => { const o = outcome(chat); const cmd = rec(chat.at(-1)).events?.find((e) => e.t === 'cmd.interpreted')?.d.commands[0]; console.log(`  ${name}: quote=${JSON.stringify(cmd?.quote)} -> gos=${JSON.stringify((o?.auth.gos || []).map((g) => ({ to: g.to, newName: g.newName, way_in: g.way_in, enter_gate: g.enter?.gate, guild_candidate: g.guild_candidate })))} ${last(chat)?.action_error || ''} | line: ${(o?.actions || [''])[0].slice(0, 110)}`); };
// (a) guildJourney (domain.js:434): a settlement whose name begins with "Guild": "I go to Guild ..." reads as "to the Guild"
{
    const ID = 'loc.crownheart';
    const base = () => { const c = chatOf('s02_gildenbrett'); rec(c.at(-1)).events.push({ t: 'place.updated', d: { id: ID, set: { name: 'Guild Hollow' } } }); return c; };
    const o = travelOptions(foldChat(base()).state, content).options.find((x) => x.to === ID);
    console.log('(a) settlement renamed', JSON.stringify(o.label), o.sub);
    const a = base(); await runGo(a, ID); show('#go  ', a);
    const b = base(); await runTyped(b, selectionOf(o)); show('typed', b);
}
// (b) GATE_WORDS (movement.js:27) on the quote of a GO without gateFirst: the combined way out to another true Dungeon
{
    const B = 'loc.mossback_warrens';
    for (const NAME of ['Mossback Warrens', "Dragon's Mouth"]) {
        const base = () => { const c = u20(48); rec(c[48]).events.push({ t: 'place.updated', d: { id: B, set: { name: NAME } } }, { t: 'intent.set', d: { intent: { id: 'intent.9', goal: 'reach it', place: B, status: 'active', since: { turn: 20, minute: 700 }, updated: { turn: 20, minute: 700 }, quote: null, why: 'his decision' } } }); return c; };
        const o = travelOptions(foldChat(base()).state, content).options.find((x) => x.to === B);
        console.log('(b) other Dungeon named', JSON.stringify(NAME), '->', o.label);
        const a = base(); await runGo(a, B); show('#go  ', a);
        const b = base(); await runTyped(b, selectionOf(o)); show('typed', b);
    }
}
