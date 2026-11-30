// What the archived chats look like (size, records, failures of the plain fold, support).
import { foldChat, rec, U20, SCENARIOS, LONG843, MAGE353, mod } from './lib.mjs';
const runtime = await mod('src/v4/runtime.js');
const rows = [['user20', U20().chat], ...Object.entries(SCENARIOS()).map(([k, v]) => [k, v.chat]), ['warrior843', LONG843()], ['mage353', MAGE353()]];
for (const [name, chat] of rows) {
    const t0 = performance.now(); const f = foldChat(chat); const t = performance.now() - t0;
    console.log(name.padEnd(18), String(chat.length).padStart(4), 'msgs', 'records', chat.filter((m) => rec(m)).length, 'inactive', chat.filter((m) => m.avereth_inactive).length,
        'unplayed', chat.filter((m) => m.avereth_unplayed).length, 'failures', f.failures.length, f.failures[0] ? JSON.stringify(f.failures[0]).slice(0, 110) : '', 'support', runtime.campaignSupport(chat)?.reason || 'ok',
        'runtime', runtime.campaignRuntime(chat), 'fold ms', Math.round(t * 10) / 10, 'state KB', Math.round(JSON.stringify(f.state).length / 1024));
}
