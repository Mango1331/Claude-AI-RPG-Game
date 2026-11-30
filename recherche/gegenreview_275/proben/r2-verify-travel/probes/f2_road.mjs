// F2: a journey told over several replies. T1 typed card from town; the reply stops at a new place on the road; then
// the card offered for the same destination is sent again (T2), the reply stops again, and once more (T3).
// run: ENGINE=<p275 root> node probes/f2_road.mjs [scenario] [destination id]
import { content, chatOf, foldChat, travel, runTyped, runPlanned, reply, selectionOf, pulseOf, last } from './lib.mjs';
const sc = process.argv[2] || 's02_gildenbrett', DEST = process.argv[3] || 'loc.crownheart';
const show = (name, chat) => console.log(`  ${name.padEnd(36)} text=${JSON.stringify(chat.at(-1).mes).padEnd(42)} pulse=${JSON.stringify(pulseOf(chat))} ${last(chat)?.action_error || ''}`);
const card = (chat) => travel.travelOptions(foldChat(chat).state, content).options.find((x) => x.to === DEST && !x.disabled);
const stopOnRoad = async (chat, name) => {
    const s = foldChat(chat).state;
    const realm = Object.values(s.places).find((p) => p.kind === 'realm' && (s.places[s.scene.at] && (function up(id) { let x = id; while (x && s.places[x]) { if (s.places[x].kind === 'realm') return s.places[x].id; x = s.places[x].parent; } return null; })(s.scene.at) === p.id))?.id;
    const r = await reply(chat, `He takes the road; by dusk he reaches ${name} and makes camp there for the night.`, { scene: 'here', expected: { 1: { arrived: false, at: null, with: null } }, deltas: [{ seq: 1, type: 'arrive', at: { new: { name, kind: 'wilderness', parent: realm } }, forced_by: null, with: null }, { seq: 2, type: 'time', minutes: 180 }], memory: null });
    const s2 = foldChat(chat).state;
    console.log(`    reply: now at ${s2.scene.at} (${s2.places[s2.scene.at]?.name}) approaching=${s2.scene.approaching} intents=${JSON.stringify(Object.values(s2.intents || {}).map((i) => [i.place, i.status]))}`);
    return r;
};
console.log(`=== ${sc} -> ${DEST}`);
const c = chatOf(sc);
let o = card(c); console.log(`    card T1: ${JSON.stringify(o?.label)} group=${o?.group}`);
await runTyped(c, selectionOf(o)); show('T1 typed', c);
await stopOnRoad(c, 'a milestone on the high road');
o = card(c); console.log(`    card T2: ${JSON.stringify(o?.label)} group=${o?.group}`);
await runTyped(c, selectionOf(o)); show('T2 typed (card offered now)', c);
await stopOnRoad(c, 'a ford below a willow stand');
o = card(c); console.log(`    card T3: ${JSON.stringify(o?.label)} group=${o?.group}`);
const c3 = structuredClone(c); await runTyped(c3, selectionOf(o)); show('T3 typed, the same card again', c3);
const c4 = structuredClone(c); await runPlanned(c4, 'I break camp and walk on.', [{ seq: 1, type: 'go', to: DEST, quote: 'I break camp and walk on' }]); show('T3 free text, own words', c4);
