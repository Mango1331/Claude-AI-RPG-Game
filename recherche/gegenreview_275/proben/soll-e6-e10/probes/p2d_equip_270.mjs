// Probe 2b: the same turn side effects with the system action .270 already had (#equip), on a chosen checkout.
// usage: node p2b_equip_270.mjs <path to avereth-engine>
import fs from 'node:fs';
import { gunzipSync } from 'node:zlib';
import { pathToFileURL } from 'node:url';
const root = pathToFileURL(process.argv[2].replace(/\/?$/, '/'));
const { loadProductContent } = await import(new URL('tests/helpers.js', root));
const { prepareGenerationAsync } = await import(new URL('src/v4/runtime.js', root));
const { rec, foldChat } = await import(new URL('src/host.js', root));
const content = await loadProductContent();
const SC = JSON.parse(gunzipSync(fs.readFileSync(new URL('../engine/tests/ui/fixtures/scenarios.json.gz', import.meta.url)))).scenarios;
const llm = async ({ purpose }) => { throw new Error(`unexpected ${purpose}`); };
const send = async (chat, text) => { chat.push({ mes: text, is_user: true, is_system: false, extra: {} }); return prepareGenerationAsync(chat, content, { type: 'normal', llm }); };
const ev = (chat) => rec(chat.at(-1))?.events || [];
const pulse = (chat) => { const p = ev(chat).findLast((e) => e.t === 'outcome.recorded')?.d.outcome?.auth?.pulse; return p && { rolled: p.rolled, reason: p.reason }; };
const base = structuredClone(SC.s01_stadt.chat.slice(0, 29));
const s = foldChat(base).state;
const worn = s.entities.pc.sheet.equipment.weapon, ref = typeof worn === 'string' ? worn : worn?.object || worn?.id;
console.log('version', (await import(new URL('src/util.js', root))).ENGINE_VERSION, 'worn weapon', ref, 'turn', s.turn);
const a = structuredClone(base);
await send(a, '#rest 30'); const p1 = pulse(a);
await send(a, '#rest 30'); const p2 = pulse(a);
console.log('rest,rest:', JSON.stringify([p1, p2]));
const b = structuredClone(base);
await send(b, '#rest 30');
const r = await send(b, '#equip obj.loot.enc_t10.mon_mossback_warrens_c1_l1_e1_2.1');
console.log('#equip panel:', (r.panels || []).join(' | ').slice(0, 160), '| events:', ev(b).map((e) => e.t).join(','), '| turn', foldChat(b).state.turn);
await send(b, '#rest 30');
console.log('rest,#equip,rest: 2nd rest', JSON.stringify(pulse(b)));
