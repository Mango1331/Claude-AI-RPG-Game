// PROOF F2 (system-actions review): an administration command is booked as a whole turn (turn.begun … outcome.recorded).
// Rules that count turns or end "with his next action" see it:
//   a) an open free payment card lapses (commands.js:2220, native_pay.js:37), silently
//   b) the extractor's RECENT DEAD list (catalog.js:422-423, the dead of the last three turns) runs out
//   c) a refused command that reaches the handler books a turn as well
// Usage: node proof_F2_turn.mjs <engine dir>     (R/p275/avereth-engine; R/p270/avereth-engine for comparison)
import fs from 'node:fs'; import zlib from 'node:zlib';
const dir = process.argv[2];
const { loadProductContent } = await import(`${dir}/tests/helpers.js`);
const { prepareGenerationAsync } = await import(`${dir}/src/v4/runtime.js`);
const { rec, foldChat } = await import(`${dir}/src/host.js`);
const { extractorCatalog } = await import(`${dir}/src/v4/catalog.js`);
const content = await loadProductContent();
const R = '/tmp/claude-0/-home-user-Claude-AI-RPG-Game/03cc9e30-4747-5268-b433-1a213f9614d1/scratchpad/r275';
const U20 = JSON.parse(zlib.gunzipSync(fs.readFileSync(`${R}/p275/avereth-engine/tests/v4/fixtures/user20_270.json.gz`))).chat;
const WARRIOR = zlib.gunzipSync(fs.readFileSync('/home/user/Claude-AI-RPG-Game/testrun_10b/archiv/batch-20261103-171839Z/originals/001-guild-warrior.chat.jsonl.gz')).toString('utf8').split('\n').filter((l) => l.trim()).map((l) => JSON.parse(l)).filter((o) => 'mes' in o);
async function send(chat, text) {
    chat.push({ mes: text, is_user: true, is_system: false, extra: {} });
    const calls = [];
    const r = await prepareGenerationAsync(chat, content, { type: 'normal', llm: async ({ purpose }) => { calls.push(purpose); throw new Error('unexpected model call'); } });
    const index = chat.length - 1;
    if (r.action === 'panels') { chat[index].is_system = true; chat.push({ name: 'Avereth System', is_user: false, is_system: true, mes: '```\n' + r.panels.join('\n\n') + '\n```', extra: { type: 'comment', avereth_panel: true } }); }
    return { ...r, calls, events: (rec(chat[index])?.events || []), index };
}
const first = (r) => (r.panels || ['']).join(' / ').split('\n').slice(1).join(' ').slice(0, 170);
console.log(`engine: ${dir.split('/').slice(-2)[0]}`);

// a) Hessa's smithy (message 182): the card "3 Silver → Hessa for closing the rings of the mail shirt" is open; he has taken his armour off
{
    const base = () => structuredClone(WARRIOR.slice(0, 183));
    const s = foldChat(base()).state;
    const card = s.decisions.find((d) => d.kind === 'payment' && d.state === 'needs_confirmation');
    console.log(`\na) ${s.places[s.scene.at].name}, turn ${s.turn}: open card ${card.id} (${card.amount_cp} cp to ${card.seller}, "${card.what}")`);
    for (const cmd of ['#bag', '#equip item.starter_heavy_armor', '#use obj.t72.bowl_of_stew_with_brown_bread', '#unequip clothing']) {
        const c = base();
        const r1 = await send(c, cmd);
        const st = foldChat(c).state;
        const still = st.decisions.some((d) => d.id === card.id && d.state === 'needs_confirmation');
        const r2 = await send(c, `#pay ${card.id}`);
        console.log(`   ${cmd.padEnd(46)} → ${first(r1).slice(0, 70).padEnd(70)} | turn ${s.turn}→${st.turn} | card ${still ? 'open' : 'GONE (' + (r1.events.find((e) => e.t === 'decision.closed')?.d.status || 'n/a') + ')'} | then #pay: ${first(r2).slice(0, 60)}`);
    }
}
// b) User20 after the fight with the three skeletons (message 24): RECENT DEAD for the extractor
{
    const c = structuredClone(U20.slice(0, 25));
    const line = (s) => (/RECENT DEAD[^\n]*/.exec(extractorCatalog(s, content, { c: true }).text || '') || ['(no RECENT DEAD line)'])[0].slice(0, 96);
    let s = foldChat(c).state;
    console.log(`\nb) U20 after message 24, turn ${s.turn}: ${line(s)}`);
    for (const cmd of ['#take obj.t20.rusted_old_sword', '#unequip weapon', '#equip item.starter_arcane_staff_r2', '#drop obj.t20.rusted_old_sword']) {
        const r = await send(c, cmd); s = foldChat(c).state;
        console.log(`   ${cmd.padEnd(38)} → ${first(r).slice(0, 44).padEnd(44)} | turn ${s.turn} | ${line(s)}`);
    }
}
// c) a refusal that reaches the handler
{
    const c = structuredClone(U20.slice(0, 25)); const s0 = foldChat(c).state;
    const r = await send(c, '#equip obj.guild_plate');
    console.log(`\nc) "#equip obj.guild_plate" → ${first(r)} | turn ${s0.turn}→${foldChat(c).state.turn} | events ${r.events.map((e) => e.t).join(' ') || '-'}`);
}
