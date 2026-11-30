import { load, scenarios, user20 } from './lib.mjs';
const root = process.cwd();
const { rec } = await load(root);
const SC = scenarios(root), U = user20(root);
for (const [name, v] of [...Object.entries(SC), ['u20', U]]) {
    const chat = v.chat;
    let users = 0, withRaw = 0, withInput = 0, routes = {}, boards = 0, cmds = 0;
    for (const m of chat) { if (!m.is_user) continue; users++; const r = rec(m); if (!r) continue; if (r.plan?.raw?.length) withRaw++; if (m.extra?.avereth_action_input) withInput++; routes[r.route] = (routes[r.route] || 0) + 1; if (r.board) boards++; if (/^#/.test(m.mes)) cmds++; }
    console.log(name, 'source', JSON.stringify(v.source)?.slice(0, 120), 'msgs', chat.length, 'users', users, 'plan.raw', withRaw, 'action_input', withInput, 'routes', JSON.stringify(routes), 'boards', boards, '#cmds', cmds);
}
const m = SC.s01_stadt.chat.find((x) => x.is_user && rec(x)?.plan?.raw?.length);
const r = rec(m);
console.log(Object.keys(r), JSON.stringify(r.plan).slice(0, 700));
const rep = SC.s01_stadt.chat.find((x) => !x.is_user && rec(x)?.extraction);
console.log(Object.keys(rec(rep)), JSON.stringify(rec(rep).extraction).slice(0, 500));
