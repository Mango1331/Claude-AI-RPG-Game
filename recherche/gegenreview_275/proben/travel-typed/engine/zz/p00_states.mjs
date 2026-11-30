import { content, SC, U20, foldChat } from './lib.mjs';
import { travelOptions } from '../src/v4/travel_options.js';
const show = (name, chat) => {
    const s = foldChat(chat).state;
    const t = travelOptions(s, content);
    console.log(`\n== ${name}: msgs=${chat.length} at=${s.scene.at} sit=${t.situation?.kind} blocked=${t.blocked} approaching=${s.scene.approaching || '-'}/${s.scene.approaching_at || '-'} party=${JSON.stringify(t.party)}`);
    for (const o of t.options) console.log(`  [${o.group}] ${o.key} | ${o.label} | scope=${o.scope}${o.gate ? ' gate' : ''}${o.enter ? ' enter' : ''}${o.more ? ' more' : ''}${o.disabled ? ' DISABLED:' + o.disabled : ''} | ${o.sub} | ${o.tags.join(',')}`);
};
for (const [id, sc] of Object.entries(SC)) show(id, sc.chat);
for (const n of [12, 24, 36, 48, 52]) show('U20 M' + n, U20.chat.slice(0, n + 1));
