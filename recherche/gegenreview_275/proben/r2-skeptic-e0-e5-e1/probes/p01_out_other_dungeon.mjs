// Fachplan §3.5: "Zum Tor: X" (from outside, gateFirst) and "Eintreten" stay separate; a journey is never consent to entry.
// Probe: inside the Catacombs with another true Dungeon as his goal; the combined way out to it.
import { foldChat, upTo, content, planned, reply, typed, hashGo, outcomeOf, text, evs, rec, ENGINE } from './lib.mjs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
const TO = await import(pathToFileURL(path.join(ENGINE, 'src/v4/travel_options.js')).href);
const OTHER = process.argv[2] || 'loc.mossback_warrens';

async function base() {
    const chat = upTo(48);
    // a natural turn: he decides on a goal (planner command intent.set), nothing else
    await planned(chat, 'I decide to make for that other dungeon after this.', { commands: [{ seq: 1, type: 'intent.set', goal: 'reach the other dungeon', to: OTHER, quote: 'I decide to make for that other dungeon after this' }] });
    await reply(chat, 'He settles it with himself and looks back along the gallery.', { scene: 'here', expected: {}, deltas: [], memory: null });
    return chat;
}
const chat0 = await base();
const s0 = foldChat(chat0).state;
console.log('intents:', Object.values(s0.intents).map((i) => `${i.goal} -> ${i.place} [${i.status}]`).join('; '));
const t = TO.travelOptions(s0, content);
for (const o of t.options) console.log(`  option group=${o.group} key=${o.key} label="${o.label}" gate=${o.gate} enter=${o.enter} scope=${o.scope} disabled=${o.disabled || ''}`);
const opt = t.options.find((o) => o.to === OTHER);
console.log('command of the option:', JSON.stringify(TO.travelCommands(opt)));
// from OUTSIDE the same destination is a gate step
const outside = structuredClone(s0); outside.scene.at = 'loc.alderwatch.guild_hall';
const og = TO.travelById(outside, content, OTHER);
console.log('from outside (town): label=', og?.label, 'gate=', og?.gate, 'cmd=', JSON.stringify(og && TO.travelCommands(og)));

for (const way of ['typed', '#go']) {
    const chat = structuredClone(chat0);
    if (way === 'typed') await typed(chat, { id: 'sel-1', kind: 'go', move: 'go', to: OTHER, label: opt.label });
    else await hashGo(chat, OTHER);
    const i = chat.length - 1;
    const o = outcomeOf(chat, i);
    if (!o) { console.log(way, 'NO OUTCOME', rec(chat[i])?.action_error); continue; }
    console.log(`\n[${way}] auth.gos:`, JSON.stringify(o.auth.gos.map((g) => ({ to: g.to, mode: g.mode, enter: g.enter, way_in: g.way_in, stop: g.stop }))));
    console.log(`[${way}] GOES line:`, (o.actions || []).join(' | ').slice(0, 300));
    // the reply walks him out, across the land and INTO the first part of the other Dungeon
    const first = `${OTHER}.l1_s1`;
    await reply(chat, 'He climbs out of the catacombs, crosses the land and walks straight in past the mouth of the other dungeon into its first gallery.', {
        scene: 'here', expected: { 1: { arrived: true, at: OTHER, with: null } },
        deltas: [{ seq: 1, type: 'arrive', at: OTHER, with: null, forced_by: null }, { seq: 2, type: 'arrive', at: { new: { name: 'first gallery', kind: 'interior', parent: OTHER } }, with: null, forced_by: null }], memory: null });
    const s = foldChat(chat).state;
    const j = chat.length - 1;
    console.log(`[${way}] now at: ${s.scene.at} (${s.places[s.scene.at]?.name}); rejected:`, JSON.stringify(evs(chat, j, 'delta.rejected').map((e) => [e.d.rule, String(e.d.reason || e.d.why || '').slice(0, 140)])));
    console.log(`[${way}] coin events:`, evs(chat, j, 'coin.changed').length, 'dungeon.entered events:', (rec(chat[j]).events || []).filter((e) => /dungeon\.(entered|part)/.test(e.t)).map((e) => e.t).join(','));
}
