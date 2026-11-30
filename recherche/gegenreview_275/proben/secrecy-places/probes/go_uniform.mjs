// "#go <id>": an existing room he does not know and an id that does not exist are refused alike, without a turn.
import fs from 'node:fs';
import path from 'node:path';
import { gunzipSync } from 'node:zlib';
import { foldChat, rec, content, T, ENGINE } from './lib_ui.mjs';
const { prepareGenerationAsync } = await import(path.join(ENGINE, 'src/v4/runtime.js'));
const FX = JSON.parse(gunzipSync(fs.readFileSync(path.join(ENGINE, 'tests/v4/fixtures/user20_270.json.gz'))));
const SECRET = 'loc.old_crown_catacombs.secret_vault';
for (const id of [SECRET, 'loc.nowhere', 'loc.old_crown_catacombs.l1_s9']) {
    const chat = structuredClone(FX.chat.slice(0, 49));
    // the unknown room and its hidden way exist in the world (events of the last record)
    rec(chat[48]).events.push({ t: 'place.created', d: { place: { id: SECRET, name: 'secret vault', kind: 'interior', parent: 'loc.old_crown_catacombs', realm: 'realm.valedorn_crown', tags: [], by: 'test', level: 1 } } });
    rec(chat[48]).events.push({ t: 'link.set', d: { link: { id: 'link.9', a: 'loc.old_crown_catacombs.l1_s4', b: SECRET, name: 'hidden door', both: true, hidden: true, feature: null, dir: null, by: 'test' } } });
    const s = foldChat(chat).state;
    const before = JSON.stringify(s);
    chat.push({ mes: '#go ' + id, is_user: true, is_system: false, extra: {} });
    await prepareGenerationAsync(chat, content, { type: 'normal', llm: async () => { throw new Error('no model call expected'); } });
    const r = rec(chat[49]);
    console.log(`#go ${id}: exists in the world ${!!s.places[id]}; option ${JSON.stringify(T.travelById(s, content, id))}; record: action_error ${JSON.stringify(r?.action_error || null)}; events ${r?.events?.length ?? 0}; state unchanged ${JSON.stringify(foldChat(chat).state.scene) === JSON.stringify(s.scene)}`);
}
