import { load, scenarios, user20 } from './lib.mjs';
const root = process.cwd();
const { content, foldChat, rec } = await load(root);
const SC = scenarios(root), U = user20(root);
const [name, from, to] = [process.argv[2], Number(process.argv[3]), Number(process.argv[4])];
const chat = name === 'u20' ? U.chat : SC[name].chat;
for (let i = from; i <= to && i < chat.length; i++) {
    const m = chat[i], r = rec(m);
    console.log(`\n[${i}] ${m.is_user ? 'USER' : m.is_system ? 'SYSTEM' : 'REPLY'}: ${String(m.mes).slice(0, 300).replace(/\n/g, ' ')}`);
    if (m.extra?.avereth_action_input) console.log('   action_input:', JSON.stringify(m.extra.avereth_action_input).slice(0, 400));
    if (r) {
        console.log('   record: route', r.route, 'events', (r.events || []).map((e) => e.t).join(','));
        const ci = (r.events || []).find((e) => e.t === 'cmd.interpreted'); if (ci) console.log('   commands:', JSON.stringify(ci.d.commands).slice(0, 700));
        for (const e of (r.events || []).filter((e) => e.t === 'cmd.resolved')) console.log('   resolved:', JSON.stringify(e.d).slice(0, 300));
        if (r.action_error) console.log('   action_error', r.action_error);
    }
}
