// q6b: on a chosen checkout, does a refused "#equip <carried non-gear item>" count as a turn (free turn increment that
// shifts the next PULSE draw) already on .270? usage: node q6b_equip_turn_270.mjs <path to avereth-engine>
import fs from 'node:fs';
import { gunzipSync } from 'node:zlib';
import { pathToFileURL } from 'node:url';
const root = pathToFileURL(process.argv[2].replace(/\/?$/, '/'));
const { loadProductContent } = await import(new URL('tests/helpers.js', root));
const { prepareGenerationAsync } = await import(new URL('src/v4/runtime.js', root));
const { rec, foldChat } = await import(new URL('src/host.js', root));
const { ENGINE_VERSION } = await import(new URL('src/util.js', root));
const content = await loadProductContent();
const SC = JSON.parse(gunzipSync(fs.readFileSync(new URL('../engine/tests/ui/fixtures/scenarios.json.gz', import.meta.url)))).scenarios;
const llm = async ({ purpose }) => { throw new Error(`unexpected ${purpose}`); };
const send = async (chat, text) => { chat.push({ mes: text, is_user: true, is_system: false, extra: {} }); return prepareGenerationAsync(chat, content, { type: 'normal', llm }); };
const chat = structuredClone(SC.s01_stadt.chat.slice(0, 27)), s = foldChat(chat).state;
const item = Object.values(s.objects).find((o) => o.holder?.entity === 'pc' && !o.for_quests?.length && o.id !== 'obj.guild_plate');
const r = await send(chat, `#equip ${item.id}`);
console.log(ENGINE_VERSION, 'item', item.id, '| panel', (r.panels || []).join(' | ').slice(0, 110).replace(/\n/g, ' '), '| events', (rec(chat.at(-1))?.events || []).map((e) => e.t).join(','), '| turn', s.turn, '->', foldChat(chat).state.turn);
