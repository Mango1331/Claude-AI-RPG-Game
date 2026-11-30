// Probe 11: a rest with living foes in the scene but no fight: native (#rest) against the planned rest; .275 and .270.
// Usage: node zz/p11_rest_foes.mjs <engine dir>
import fs from 'node:fs'; import { gunzipSync } from 'node:zlib';
const dir = process.argv[2];
const { loadProductContent } = await import(`${dir}/tests/helpers.js`);
const { prepareGenerationAsync } = await import(`${dir}/src/v4/runtime.js`);
const { rec, foldChat } = await import(`${dir}/src/host.js`);
const content = await loadProductContent();
const SC = JSON.parse(gunzipSync(fs.readFileSync('/tmp/claude-0/-home-user-Claude-AI-RPG-Game/03cc9e30-4747-5268-b433-1a213f9614d1/scratchpad/r275/p275/avereth-engine/tests/ui/fixtures/scenarios.json.gz'))).scenarios;
const base = SC.s01_stadt.chat.slice(0, 95);
const s0 = foldChat(structuredClone(base)).state;
const foes = s0.scene.present.filter((id) => s0.entities[id]?.kind === 'creature' && s0.entities[id].status !== 'dead');
console.log(`engine ${dir.split('/').slice(-2)[0]}: place "${s0.places[s0.scene.at].name}", living creatures here ${foes.length} (${foes.map((id) => s0.scene.positions?.[id]?.band).join(',')}), encounter ${!!s0.encounter}, pending ${s0.pending_combat?.length || 0}, MP ${s0.entities.pc.sheet.mp}`);
const sheet = (c) => { const s = foldChat(c).state; return `clock +${s.clock.minute - s0.clock.minute} min, MP ${s.entities.pc.sheet.mp}`; };
for (const text of ['#rest 60', '#rest 480', '#rest until morning']) {
    const c = structuredClone(base); c.push({ mes: text, is_user: true, is_system: false, extra: {} });
    const calls = [];
    const r = await prepareGenerationAsync(c, content, { type: 'normal', llm: async ({ purpose }) => { calls.push(purpose); throw new Error('no model call expected'); } });
    const o = (rec(c.at(-1))?.events || []).findLast((e) => e.t === 'outcome.recorded')?.d.outcome;
    console.log(` ${text.padEnd(20)} → ${r.action} | calls ${JSON.stringify(calls)} | ${sheet(c)} | pulse ${JSON.stringify(o?.auth?.pulse || null)} | ${r.panels ? JSON.stringify(r.panels[0].split('\n')[1]).slice(0, 120) : ''}`);
}
{
    const c = structuredClone(base); const quote = 'I rest for an hour.'; c.push({ mes: quote, is_user: true, is_system: false, extra: {} });
    const r = await prepareGenerationAsync(c, content, { type: 'normal', llm: async ({ purpose }) => JSON.stringify({ commands: [{ seq: 1, type: 'activity', kind: 'rest', minutes: 60, quote }] }) });
    console.log(` planned rest 60      → ${r.action} | ${sheet(c)}`);
    console.log('   narrator is told:', r.context.text.split('\n').filter((l) => /STILL HERE|RESTS for/.test(l)).map((l) => l.slice(0, 230)).join('\n                     '));
}
