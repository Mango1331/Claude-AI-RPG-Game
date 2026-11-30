// Q4: five free-text turns of the fixtures, each prompt on both builds: bytes and hash (from the full replay dumps).
import fs from 'node:fs';
const a = JSON.parse(fs.readFileSync(process.argv[2], 'utf8')).turns, b = JSON.parse(fs.readFileSync(process.argv[3], 'utf8')).turns;
const pick = ['fixture:user20#15', 'fixture:s01_stadt#109', 'fixture:s05_pulse_halt#23', 'fixture:s08_handel#51', 'fixture:s09_party#39', 'fixture:s06_dungeon#25', 'fixture:s10_charakter#87', 'fixture:user20#49'];
const row = (t) => { const plan = t.player.calls.find((c) => c.purpose === 'plan'); const ext = t.replyB?.request || t.replyA?.request; return { planSys: plan?.messages[0], planUser: plan?.messages[1], ctx: t.player.result?.context, extA: t.replyA?.request?.messages.at(-1), extB: t.replyB?.request?.messages.at(-1), extSys: ext?.messages[0] }; };
console.log('turn | planner system | planner user | narrator block | extractor system | extractor user (stored record) | extractor user (fresh record)');
for (const k of pick) {
    const x = row(a[k]), y = row(b[k]);
    const cell = (p, q) => (p && q ? `${p.bytes}/${q.bytes} B ${p.sha === q.sha && p.text === q.text ? 'identical' : 'DIFFERENT'}` : '-');
    console.log(`${k.replace('fixture:', '')} "${a[k].input.slice(0, 38)}" | ${cell(x.planSys, y.planSys)} | ${cell(x.planUser, y.planUser)} | ${cell(x.ctx, y.ctx)} | ${cell(x.extSys, y.extSys)} | ${cell(x.extA, y.extA)} | ${cell(x.extB, y.extB)}`);
}
// totals over the fixtures only
let turns = 0, plans = 0, ctx = 0, ext = 0, same = 0, bytes = 0;
for (const k of Object.keys(a)) { if (!k.startsWith('fixture:')) continue; turns++; const x = a[k], y = b[k];
    for (const [cx, cy] of [[x.player.calls, y.player.calls], [x.replyA?.calls || [], y.replyA?.calls || []], [x.replyB?.calls || [], y.replyB?.calls || []]]) cx.forEach((c, i) => c.messages.forEach((m, j) => { bytes += m.bytes; if (c.purpose.startsWith('plan')) plans += j === 0 ? 1 : 0; if (c.purpose.startsWith('extract')) ext += j === 0 ? 1 : 0; if (m.text !== cy[i]?.messages[j]?.text) same++; }));
    if (x.player.result?.context) { ctx++; bytes += x.player.result.context.bytes; if (x.player.result.context.text !== y.player.result?.context?.text) same++; } }
console.log(JSON.stringify({ fixture_player_turns: turns, planner_requests: plans, narrator_blocks: ctx, extractor_requests: ext, bytes_compared_as_text: bytes, texts_that_differ: same }));
