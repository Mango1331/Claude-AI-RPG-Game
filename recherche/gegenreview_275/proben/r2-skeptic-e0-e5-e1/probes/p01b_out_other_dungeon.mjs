// As p01, but the reply reports the engine's first section id of the other Dungeon (what the X prompt asks for:
// "If the reply ends just inside, report <firstSection> for the first section").
import { foldChat, upTo, content, planned, reply, typed, hashGo, outcomeOf, evs, rec, ENGINE } from './lib.mjs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
const TO = await import(pathToFileURL(path.join(ENGINE, 'src/v4/travel_options.js')).href);
const MV = await import(pathToFileURL(path.join(ENGINE, 'src/v4/movement.js')).href);
const OTHER = process.argv[2] || 'loc.mossback_warrens';
async function base() {
    const chat = upTo(48);
    await planned(chat, 'I decide to make for that other dungeon after this.', { commands: [{ seq: 1, type: 'intent.set', goal: 'reach the other dungeon', to: OTHER, quote: 'I decide to make for that other dungeon after this' }] });
    await reply(chat, 'He settles it with himself and looks back along the gallery.', { scene: 'here', expected: {}, deltas: [], memory: null });
    return chat;
}
const chat0 = await base();
const run = async (label, send, start = chat0) => {
    const chat = structuredClone(start);
    await send(chat);
    const i = chat.length - 1;
    const o = outcomeOf(chat, i);
    if (!o) { console.log(label, 'NO OUTCOME:', rec(chat[i])?.action_error); return; }
    const before = foldChat(chat).state;
    const first = MV.firstSection(before, OTHER);
    console.log(`\n[${label}] go:`, JSON.stringify(o.auth.gos.map((g) => ({ to: g.to, mode: g.mode, enter: g.enter, way_in: g.way_in }))), 'resolutions:', JSON.stringify(o.resolutions.map((r) => [r.type, r.status, r.reason || ''])));
    console.log(`[${label}] target lines:`, JSON.stringify(MV.travelTargetLines(before, content, o, true)));
    await reply(chat, 'He climbs out of the catacombs, crosses the land and walks straight in past the mouth of the other dungeon into its first gallery.', {
        scene: 'here', expected: { 1: { arrived: true, at: first, with: null } },
        deltas: [{ seq: 1, type: 'arrive', at: first, with: null, forced_by: null }], memory: null });
    const s = foldChat(chat).state;
    const j = chat.length - 1;
    console.log(`[${label}] reported ${first}; now at: ${s.scene.at} (${s.places[s.scene.at]?.name}); rejected:`, JSON.stringify(evs(chat, j, 'delta.rejected').map((e) => [e.d.rule, String(e.d.reason || e.d.why || '').slice(0, 160)])));
    console.log(`[${label}] coin delta:`, evs(chat, j, 'coin.changed').reduce((n, e) => n + e.d.delta, 0), '| inside the other Dungeon:', s.scene.at !== OTHER && s.scene.at.startsWith(OTHER));
};
const s0 = foldChat(chat0).state;
const opt = TO.travelOptions(s0, content).options.find((o) => o.to === OTHER);
await run('typed "Hinaus und weiter" from inside', (c) => typed(c, { id: 'sel-1', kind: 'go', move: 'go', to: OTHER, label: opt.label }));
await run('#go from inside', (c) => hashGo(c, OTHER));
// contrast: the same destination chosen from outside (a gate step). He first walks out to the hall.
const out = structuredClone(chat0);
await hashGo(out, 'loc.alderwatch.guild_hall');
await reply(out, 'He walks out and back to the hall.', { scene: 'here', expected: { 1: { arrived: true, at: 'loc.alderwatch.guild_hall', with: null } }, deltas: [{ seq: 1, type: 'arrive', at: 'loc.alderwatch.guild_hall', with: null, forced_by: null }], memory: null });
console.log('\ncontrast start:', foldChat(out).state.scene.at);
const og = TO.travelById(foldChat(out).state, content, OTHER);
await run(`typed "${og.label}" from the town`, (c) => typed(c, { id: 'sel-2', kind: 'go', move: 'go', to: OTHER, gate: true, label: og.label }), out);
