// F1 (travel-typed) / F3 (backcompat): at a Dungeon gate, what does .275 offer, and does free text still reach the
// room he left in one turn? Read-only on the checkout: the chat is cloned, nothing is written to disk.
// usage: node f1_gate_room.mjs <engine root> <chat (relative to testrun_10b) | SC:<id> | U20> <index> <room id> <free text>
import fs from 'node:fs'; import zlib from 'node:zlib'; import path from 'node:path'; import { pathToFileURL } from 'node:url';
const [root, src, idx, room, ...words] = process.argv.slice(2);
const mod = (p) => import(pathToFileURL(path.join(root, p)).href);
const { loadProductContent } = await mod('tests/helpers.js');
const { prepareGenerationAsync } = await mod('src/v4/runtime.js');
const { rec, foldChat } = await mod('src/host.js');
const content = await loadProductContent();
const is275 = fs.existsSync(path.join(root, 'src/v4/travel_options.js')) && !/p270/.test(root);
let chat;
if (src.startsWith('SC:')) chat = JSON.parse(zlib.gunzipSync(fs.readFileSync(path.join(root.replace(/p270/, 'p275'), 'tests/ui/fixtures/scenarios.json.gz')))).scenarios[src.slice(3)].chat;
else if (src === 'U20') chat = JSON.parse(zlib.gunzipSync(fs.readFileSync(path.join(root.replace(/p270/, 'p275'), 'tests/v4/fixtures/user20_270.json.gz')))).chat;
else { const full = path.join('/home/user/Claude-AI-RPG-Game/testrun_10b', src); const t = /\.gz$/.test(full) ? zlib.gunzipSync(fs.readFileSync(full)).toString('utf8') : fs.readFileSync(full, 'utf8'); chat = t.split('\n').filter((l) => l.trim()).map((l) => JSON.parse(l)).filter((m) => m && typeof m === 'object' && 'mes' in m); }
chat = structuredClone(chat.slice(0, Number(idx) + 1));
const s = foldChat(chat).state;
console.log(`== engine=${path.basename(path.dirname(root))} at=${s.scene.at} (${s.places[s.scene.at].name}) history(last3)=${JSON.stringify((s.scene.history || []).slice(-3))}`);
if (is275) {
    const { travelOptions, travelById } = await mod('src/v4/travel_options.js');
    const t = travelOptions(s, content);
    console.log(`  situation=${t.situation?.kind} options=${t.options.length}`);
    for (const o of t.options) console.log(`   [${o.group}] ${o.label} -> ${JSON.stringify(o.to)}${o.enter ? ' enter' : ''}${o.gate ? ' gate' : ''}${o.disabled ? ' DISABLED:' + o.disabled : ''}${o.more ? ' (Mehr)' : ''}`);
    console.log(`  travelById(${room}) = ${JSON.stringify(travelById(s, content, room))}`);
} else {
    const { knownRoutes } = await mod('src/v4/known_routes.js');
    console.log(`  .270 knownRoutes = ${JSON.stringify(knownRoutes(s))}`);
}
const text = words.join(' ');
const plan = JSON.stringify({ commands: [{ seq: 1, type: 'go', to: room, quote: text }] });
chat.push({ mes: text, is_user: true, is_system: false, extra: {} });
const calls = [];
const r = await prepareGenerationAsync(chat, content, { type: 'normal', llm: async ({ purpose }) => { calls.push(purpose); return purpose === 'plan' ? plan : '{}'; } });
const record = rec(chat.at(-1));
const o = record?.events?.findLast((e) => e.t === 'outcome.recorded')?.d.outcome;
console.log(`  free text "${text}" (planner scripted: go ${room}): action=${r.action} notice=${r.notice || ''} calls=${calls.join(',')}`);
if (o) { console.log('   resolutions:', JSON.stringify(o.resolutions.map((x) => ({ type: x.type, status: x.status, reason: x.reason })))); console.log('   gos:', JSON.stringify(o.auth.gos.map((g) => ({ to: g.to, mode: g.mode, stop: g.stop })))); console.log('   actions:', o.actions.join(' | ').slice(0, 300)); }
