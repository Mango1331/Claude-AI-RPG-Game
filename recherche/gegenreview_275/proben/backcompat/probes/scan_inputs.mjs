// Which archived chats carry typed selections (extra.avereth_action_input), of which kinds and modes; which special record fields exist.
import { loadJsonl, allExports, fixtures, REPO } from './lib.mjs';
const kinds = {}, perChat = [];
const keysSeen = {}, extraKeys = {}, recKeys = {}, condKinds = {}, goKeys = {};
const scan = (name, chat) => {
    const here = {};
    chat.forEach((m, i) => {
        for (const k of Object.keys(m.extra || {})) extraKeys[k] = (extraKeys[k] || 0) + 1;
        const r = m.extra?.avereth;
        if (r) for (const k of Object.keys(r)) recKeys[k] = (recKeys[k] || 0) + 1;
        const o = r?.events?.findLast?.((e) => e.t === 'outcome.recorded')?.d.outcome;
        for (const k of o?.conditionals || []) { const key = `${k.kind}:${Object.keys(k).sort().join(',')}`; condKinds[key] = (condKinds[key] || 0) + 1; }
        for (const g of o?.auth?.gos || []) for (const k of Object.keys(g)) goKeys[k] = (goKeys[k] || 0) + 1;
        const a = m.extra?.avereth_action_input;
        if (!a) return;
        const k = `${a.selection?.kind}/${a.mode}`;
        kinds[k] = (kinds[k] || 0) + 1; here[k] = (here[k] || 0) + 1;
        for (const f of Object.keys(a)) keysSeen[f] = (keysSeen[f] || 0) + 1;
    });
    if (Object.keys(here).length) perChat.push([name, chat.length, here]);
};
for (const [k, v] of Object.entries(fixtures())) scan(`fixture:${k}`, v.chat);
for (const f of allExports()) scan(f.slice(REPO.length + 1), loadJsonl(f));
console.log('selection kinds/modes:', JSON.stringify(kinds));
console.log('input keys:', JSON.stringify(keysSeen));
console.log('message.extra keys:', JSON.stringify(extraKeys));
console.log('record keys:', JSON.stringify(recKeys));
console.log('conditional shapes:', JSON.stringify(condKinds, null, 1));
console.log('auth.gos keys:', JSON.stringify(goKeys));
console.log('chats with selections:', perChat.length);
for (const p of perChat) console.log('  ', JSON.stringify(p));
