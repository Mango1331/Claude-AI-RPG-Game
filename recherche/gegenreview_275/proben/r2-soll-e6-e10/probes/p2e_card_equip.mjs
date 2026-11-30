// Probe 2e: an open payment card and the system action .270 already had (#equip), on a chosen checkout.
// usage: node p2e_card_equip.mjs <path to avereth-engine>
import fs from 'node:fs';
import { gunzipSync } from 'node:zlib';
import { pathToFileURL } from 'node:url';
const root = pathToFileURL(process.argv[2].replace(/\/?$/, '/'));
const { loadProductContent } = await import(new URL('tests/helpers.js', root));
const { prepareGenerationAsync, processReplyAny, runExtraction } = await import(new URL('src/v4/runtime.js', root));
const { rec, foldChat } = await import(new URL('src/host.js', root));
const { ENGINE_VERSION } = await import(new URL('src/util.js', root));
const content = await loadProductContent();
const SC = JSON.parse(gunzipSync(fs.readFileSync(new URL('../engine/tests/ui/fixtures/scenarios.json.gz', import.meta.url)))).scenarios;
const GEAR = 'obj.t31.fine_e_rank_arcane_staff_dark_ashwood_with_caged_focus_crystal';
const chat = structuredClone(SC.s07_kampf.chat.slice(0, 33)), s = foldChat(chat).state;
const seller = s.scene.present.find((id) => id !== 'pc' && s.entities[id]?.kind === 'npc' && s.entities[id]?.name);
if (!seller) { console.log(ENGINE_VERSION, 'no named person here'); process.exit(0); }
const name = s.entities[seller].name, m = `I leave five copper on the counter for ${name}.`;
chat.push({ mes: m, is_user: true, is_system: false, extra: {} });
await prepareGenerationAsync(chat, content, { type: 'normal', llm: async ({ purpose }) => { if (purpose !== 'plan') throw new Error(purpose); return JSON.stringify({ commands: [{ seq: 1, type: 'pay', to: seller, amount_cp: 5, for: null, money: { quote: 'five copper', currency_quote: null }, recipient_quote: name, quote: m }] }); } });
chat.push({ mes: `${name} looks at the coins.`, is_user: false, is_system: false, extra: {} });
const i = chat.length - 1;
if (processReplyAny(chat, i, content, {})?.extract) await runExtraction(chat, i, content, async () => JSON.stringify({ scene: 'here', expected: {}, deltas: [], memory: null }));
const open = (c) => (foldChat(c).state.decisions || []).filter((d) => d.kind === 'payment' && d.state === 'needs_confirmation').map((d) => d.id);
console.log(ENGINE_VERSION, 'cards open before', open(chat));
chat.push({ mes: `#equip ${GEAR}`, is_user: true, is_system: false, extra: {} });
const r = await prepareGenerationAsync(chat, content, { type: 'normal', llm: async ({ purpose }) => { throw new Error(purpose); } });
console.log('  #equip:', (r.panels || []).join(' | ').slice(0, 90), '| events', (rec(chat.at(-1))?.events || []).map((e) => e.t).join(','));
console.log('  cards open after', open(chat));
