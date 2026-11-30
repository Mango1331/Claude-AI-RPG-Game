// d9 F4 contrast: in the same state (part 3, goal "reach the hall" active, feat.1 hidden in part 2) what does the panel
// offer, and does its "Hinaus und weiter" (a GO) roll the trap? .275 only.
import { S3, HALL, NEVER, upTo, player, reply, plan, extract, outcomeOf, foldChat, scores, arr, springs, content } from './d9lib.mjs';
import { travel, runTyped, selectionOf } from './lib.mjs';
const MES = 'I leave the dungeon and make my way back to the guild hall';
const chat = upTo(50);
await player(chat, 49, MES, plan([{ seq: 1, type: 'go', to: HALL, quote: MES }]));
await reply(chat, 50, 'He climbs back through the dark to part 3 of the level and stops to listen.', extract({ expected: { 1: { arrived: false, at: S3, with: null } }, deltas: [arr(S3)] }));
chat.length = 51;
const t = travel.travelOptions(foldChat(chat).state, content);
console.log('situation', t.situation.kind, '| options:', JSON.stringify(t.options.map((o) => `${o.kind}:${o.label}${o.disabled ? ' (disabled)' : ''}`)));
const o = t.options.find((x) => x.group === 'out' && x.to === HALL);
await scores({ moderate: NEVER }, async () => {
    await runTyped(chat, selectionOf(o));
    const oc = outcomeOf(chat, chat.length - 1);
    console.log(`typed "${o.label}": ${oc.resolutions.map((r) => `${r.type}:${r.status}`).join(' ')} springs ${JSON.stringify(springs(oc).map((k) => `${k.feature}@${k.at}:${k.success ? 'pass' : 'FAIL'}`))} stop ${oc.auth.gos[0].stop?.split('.').at(-1) || '-'}`);
});
