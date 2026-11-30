// Probe: the state the host smoke travel271 is in at its step 9 (R1 check "noOldCombatLabel"): is anyone attackable there?
// Run from inside an engine checkout: node <this file> <engineDir>
import fs from 'node:fs';
import path from 'node:path';
import { gunzipSync } from 'node:zlib';
const E = path.resolve(process.argv[2]);
const imp = (p) => import(path.join(E, p));
const { loadProductContent } = await imp('tests/helpers.js');
const { prepareGenerationAsync, processReplyAny, runExtraction } = await imp('src/v4/runtime.js');
const { foldChat } = await imp('src/host.js');
const { actionPrefix, availableActions } = await imp('src/action_input.js');
const content = await loadProductContent();
const fx = JSON.parse(gunzipSync(fs.readFileSync(path.join(E, 'tests/v4/fixtures/user20_270.json.gz'))));
const scripted = (q) => async ({ purpose }) => { const n = q.shift(); if (n?.purpose !== purpose) throw new Error('unexpected ' + purpose); return n.content; };
const chat = structuredClone(fx.chat.slice(0, 49));
const HALL = 'loc.alderwatch.guild_hall';
const label = "Reise: Hinaus und weiter: Adventurers' Guild hall, Alderwatch";
const selection = { id: 's', kind: 'go', move: 'go', to: HALL, label: label.slice(7) };
const typedKnown = (await imp('src/action_input.js')).SELECTION_TYPES;
if (typedKnown) {
    chat.push({ mes: label, is_user: true, is_system: false, extra: { avereth_action_input: { v: 1, id: 'in', revision: 1, base_revision: actionPrefix(chat), encounter: null, mode: 'hud_roleplay', selection, text: label, label } } });
} else chat.push({ mes: '#go ' + HALL, is_user: true, is_system: false, extra: {} });
await prepareGenerationAsync(chat, content, { type: 'normal', llm: scripted([]) });
chat.push({ mes: fx.chat[50].mes, is_user: false, is_system: false, extra: {} });
processReplyAny(chat, chat.length - 1, content, {});
await runExtraction(chat, chat.length - 1, content, scripted(structuredClone(fx.answers['50'])));
let s = foldChat(chat).state;
console.log('after the walk: at', s.scene.at, 'present', s.scene.present);
chat.push({ mes: '#go loc.old_crown_catacombs', is_user: true, is_system: false, extra: {} });
await prepareGenerationAsync(chat, content, { type: 'normal', llm: scripted([]) });
chat.push({ mes: 'He walks out to the catacombs and stops at the gate.', is_user: false, is_system: false, extra: {} });
processReplyAny(chat, chat.length - 1, content, {});
await runExtraction(chat, chat.length - 1, content, scripted([{ purpose: 'extract', content: JSON.stringify({ scene: 'here', expected: { 1: { arrived: true, at: 'loc.old_crown_catacombs', with: null } }, deltas: [{ seq: 1, type: 'arrive', at: 'loc.old_crown_catacombs', with: null, forced_by: null }], memory: null }) }]));
if (process.argv[3]) fs.writeFileSync(process.argv[3], JSON.stringify(chat));
s = foldChat(chat).state;
const a = availableActions(s, content);
console.log('step 9 state: at', s.scene.at, 'present', JSON.stringify(s.scene.present), 'targets', a.targets.length, 'tactical', a.tactical, 'attack actions', a.actions.filter((x) => x.kind === 'attack').length);
console.log('=> "Kampf beginnen" (.275) / "Weitere Aktionen / Ziele" (.270) is drawn only with targets.length > 0:', a.targets.length > 0);
