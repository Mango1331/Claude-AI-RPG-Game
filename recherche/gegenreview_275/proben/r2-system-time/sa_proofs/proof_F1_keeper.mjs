// PROOF F1 (system-actions review): "#take"/"Aufheben" takes a thing lying by its keeper at once, without narration,
// when the keeper is no "trader" of the word list (planner.js TRADER) and has no open offer.
// Real archived state: the user's campaign of 29.11.2026 (.268), Guild hall of Ashbridge, the clerk's brass measuring rod.
// Usage: node proof_F1_keeper.mjs <engine dir>      (R/p275/avereth-engine: red; R/p270/avereth-engine: for comparison)
// Read-only: imports the engine, writes nothing.
import fs from 'node:fs';
const dir = process.argv[2];
const { loadProductContent } = await import(`${dir}/tests/helpers.js`);
const { prepareGenerationAsync } = await import(`${dir}/src/v4/runtime.js`);
const { rec, foldChat } = await import(`${dir}/src/host.js`);
const content = await loadProductContent();
const CHAT = '/home/user/Claude-AI-RPG-Game/testrun_10b/user-20261129-004725-268/originals/chat.jsonl';
const chat = fs.readFileSync(CHAT, 'utf8').split('\n').filter((l) => l.trim()).map((l) => JSON.parse(l)).filter((o) => 'mes' in o);
const ROD = 'obj.t8.brass_measuring_rod';
const base = () => structuredClone(chat.slice(0, 9)); // the state after message 8 (the reply of his first Guild scene)
const s = foldChat(base()).state;
const npcs = s.scene.present.filter((id) => id !== 'pc' && s.entities[id]?.kind === 'npc' && s.entities[id].status !== 'dead');
console.log(`engine: ${dir.split('/').slice(-2)[0]}`);
console.log(`place: ${s.places[s.scene.at].name} | object: ${s.objects[ROD].name} holder ${JSON.stringify(s.objects[ROD].holder)} source ${JSON.stringify(s.objects[ROD].source)}`);
console.log(`present: ${npcs.map((id) => `${id} (${(s.entities[id].descriptors || []).join('; ')})`).join(' | ')}`);
console.log(`open offers: ${Object.values(s.offers || {}).filter((o) => o.status === 'open').length}`);
let pane = null;
try {
    const { presentModel } = await import(`${dir}/src/ui/model/panes.js`);
    const { presentHtml } = await import(`${dir}/src/ui/view/hub.js`);
    const m = presentModel(s, content), g = m.ground.find((x) => x.id === ROD);
    pane = { take: g.take, why: g.why ?? null, button: presentHtml(m).includes(`data-av-take="${ROD}"`) };
} catch (e) { pane = `no such pane in this build (${e.code || e.message})`; }
console.log('pane "Anwesende":', JSON.stringify(pane));
// 1. the system action
{
    const c = base(); c.push({ mes: `#take ${ROD}`, is_user: true, is_system: false, extra: {} });
    const calls = [];
    const r = await prepareGenerationAsync(c, content, { type: 'normal', llm: async ({ purpose }) => { calls.push(purpose); throw new Error('unexpected model call'); } });
    const ev = (rec(c.at(-1))?.events || []);
    console.log(`\n1. "#take ${ROD}" → ${r.action} | model calls ${JSON.stringify(calls)} | panel ${JSON.stringify(r.panels)}`);
    console.log(`   events: ${ev.map((e) => e.t).join(' ') || '-'}`);
    console.log(`   holder after: ${JSON.stringify(foldChat(c).state.objects[ROD].holder)}`);
}
// 2. the planned take of the same thing in the same state (what the "Take…" draft of .270 leads to)
{
    const c = base(); const quote = 'I take the brass measuring rod.'; c.push({ mes: quote, is_user: true, is_system: false, extra: {} });
    const calls = [];
    const r = await prepareGenerationAsync(c, content, { type: 'normal', llm: async ({ purpose }) => { calls.push(purpose); if (purpose === 'plan') return JSON.stringify({ commands: [{ seq: 1, type: 'take', object: ROD, quote }] }); throw new Error(`unexpected ${purpose} call`); } });
    const ev = (rec(c.at(-1))?.events || []);
    console.log(`\n2. planned take → ${r.action} (a story turn: the narrator and the world reading follow) | model calls before the narration ${JSON.stringify(calls)}`);
    console.log(`   events: ${ev.map((e) => e.t).join(' ')}`);
    console.log(`   holder after: ${JSON.stringify(foldChat(c).state.objects[ROD].holder)}`);
    const lines = (r.context?.text || '').split('\n').filter((l) => /TAKES —|HERE NOW/.test(l)).map((l) => '   narrator: ' + l.slice(0, 200));
    console.log(lines.join('\n'));
}
// 3. the guard follows the offers, not the keeper: the same rod along the chat
try {
    const { presentModel } = await import(`${dir}/src/ui/model/panes.js`);
    const out = [];
    for (const n of [9, 11, 13, 15]) {
        const st = foldChat(structuredClone(chat.slice(0, n))).state;
        const g = presentModel(st, content).ground.find((x) => x.id === ROD);
        out.push(`after message ${n - 1}: ${g ? (g.take ? 'Aufheben offered' : `no button (${g.why})`) : 'not here'}; open offers of the clerk ${Object.values(st.offers || {}).filter((o) => o.status === 'open' && o.seller === npcs[0]).map((o) => o.id).join(',') || 'none'}`);
    }
    console.log('\n3. ' + out.join('\n   '));
} catch { /* .270 has no pane */ }
