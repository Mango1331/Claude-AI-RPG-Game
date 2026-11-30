// Q1: can a place NAME inside the synthetic quote of the typed choice trigger a quote heuristic of the GO handler?
// travelsAlone (commands.js:310, used at :840): /\b(?:alone|on my own|by myself)\b/ on c.quote -> go.solo -> the standard
// followers stay behind on arrival (world.js:3237).
import { content, chatOf, foldChat, rec, runGo, runTyped, runPlanned, reply, selectionOf, outcome, last } from './lib.mjs';
import { travelOptions } from '../src/v4/travel_options.js';
import { following } from '../src/party.js';
const NAME = process.argv[2] || 'the Alone Oak by the road';
const ID = 'loc.alderwatch.verge';
const base = () => { const c = chatOf('s08_handel'); rec(c.at(-1)).events.push({ t: 'place.updated', d: { id: ID, set: { name: NAME } } }); return c; };
const s0 = foldChat(base()).state;
console.log('place', ID, '=>', JSON.stringify(s0.places[ID].name), '| at', s0.scene.at, '| following', following(s0).map((m) => `${m.who} standard=${m.standard}`));
const o = travelOptions(s0, content).options.find((x) => x.to === ID);
console.log('option:', o.key, JSON.stringify(o.label), 'scope', o.scope, 'party', o.party);
const arrive = { scene: 'here', expected: { 1: { arrived: true, at: ID, with: null } }, deltas: [{ seq: 1, type: 'arrive', at: ID, with: null, forced_by: null }], memory: null };
const run = async (name, fn) => {
    const chat = base();
    await fn(chat);
    const out = outcome(chat);
    if (!out) { console.log(name, 'NOT PLAYED', last(chat)?.action_error); return; }
    const go = out.auth.gos[0];
    const cmd = rec(chat.at(-1)).events.find((e) => e.t === 'cmd.interpreted').d.commands[0];
    await reply(chat, 'Alaric walks over to it and stops there.', arrive);
    const s = foldChat(chat).state;
    console.log(`${name}: quote=${JSON.stringify(cmd.quote)} go.mode=${go.mode} go.followers=${JSON.stringify(go.followers)} go.solo=${go.solo} | after confirmed arrival: at=${s.scene.at} present=${JSON.stringify(s.scene.present)} ossen.at=${s.entities['npc.ossen'].at}`);
};
await run('#go   ', (c) => runGo(c, ID));
await run('typed ', (c) => runTyped(c, selectionOf(o)));
await run('planned', (c) => runPlanned(c, `We walk to ${NAME}.`, [{ seq: 1, type: 'go', to: ID, quote: `We walk to ${NAME}` }]));
