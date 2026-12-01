// coin.changed stores an absolute `value` AND a `delta`; the reducer (state.js:287) applies only `value`, nothing checks
// value === balance + delta. What does the fold of a real chat give when the player deletes an earlier message pair in
// SillyTavern (a coin-earning turn)? Chat: the product's own fixture tests/v4/fixtures/user22_277.jsonl.gz.
import fs from 'node:fs'; import { gunzipSync } from 'node:zlib';
import { ROOT, imp } from './lib.mjs';
const { foldChat, rec } = await imp('src/host.js');
const load = () => gunzipSync(fs.readFileSync(`${ROOT}/tests/v4/fixtures/user22_277.jsonl.gz`)).toString().split('\n').filter(Boolean).slice(1).map((l) => JSON.parse(l));
const chat = load();
const coinMsgs = [];
chat.forEach((m, i) => { for (const e of rec(m)?.events || []) if (e.t === 'coin.changed' && e.d.id === 'pc') coinMsgs.push({ i, delta: e.d.delta, value: e.d.value, why: e.d.why, user: !!m.is_user }); });
console.log('coin events of the PC in this chat:'); for (const c of coinMsgs) console.log(`  msg ${c.i} (${c.user ? 'player' : 'reply'}): ${c.delta >= 0 ? '+' : ''}${c.delta} -> ${c.value}  (${c.why})`);
const full = foldChat(chat);
console.log('fold of the whole chat: purse', full.state.entities.pc.sheet.coin_cp, '| failures', full.failures.length);
// delete the message that carries the FIRST coin event (and nothing else)
const first = coinMsgs[0];
for (const victim of [coinMsgs[0], coinMsgs[3]]) {
    const cut = load(); cut.splice(victim.i, 1);
    const f = foldChat(cut);
    const start = full.state.entities.pc.sheet.coin_cp - coinMsgs.reduce((n, c) => n + c.delta, 0);
    const expected = start + coinMsgs.filter(c => c.i !== victim.i).reduce((n, c) => n + c.delta, 0);
    const member = !!f.state.guild?.membership; console.log(`delete msg ${victim.i} (${victim.delta >= 0 ? '+' : ''}${victim.delta}): fold purse = ${f.state.entities.pc.sheet.coin_cp}; sum of the remaining deltas would be ${expected}; Guild member: ${member}; failures: ${f.failures.length}${f.failures.length ? ' ' + JSON.stringify(f.failures[0]).slice(0, 160) : ''}`);
}
