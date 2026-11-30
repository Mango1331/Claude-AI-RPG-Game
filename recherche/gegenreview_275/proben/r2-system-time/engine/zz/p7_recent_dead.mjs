// P7: the extractor's RECENT DEAD list (catalog.js:421-423: the dead here of the last three TURNS) after system actions.
// U20 after the skeleton fight (message 24, three dead skeletons here). k system actions, then one narrated free-text
// turn and its reply: is RECENT DEAD in the extractor's real request (runtime.js extractionRequest)? Compare the same
// administration done as one free-text message.
import { content, U20, clone, system, planned, foldChat, processReplyAny, rec } from './lib2.mjs';
import { extractionRequest } from '../src/v4/runtime.js';
const SWORD = 'obj.t20.rusted_old_sword';
const ADMIN = [`#take ${SWORD}`, '#unequip weapon', '#equip item.starter_arcane_staff_r2', `#drop ${SWORD}`];
const LOOK = { type: 'other', what: 'looks around the crypt' };
async function narrated(chat) {
    await planned(chat, LOOK, 'I look around the crypt.');
    chat.push({ mes: 'Alaric looks over the crypt. The broken bones of the three skeletons lie scattered across the flagstones.', is_user: false, is_system: false, extra: {} });
    const id = chat.length - 1;
    processReplyAny(chat, id, content, {});
    const req = extractionRequest(chat, id, content);
    const text = JSON.stringify(req?.messages || '');
    const m = /RECENT DEAD[^\\]*/.exec(text);
    return { turn: foldChat(chat, id).state.turn, line: m ? m[0].slice(0, 110) : '(no RECENT DEAD line)' };
}
const s0 = foldChat(clone(U20.slice(0, 25))).state;
const dead = s0.scene.present.filter((id) => s0.entities[id]?.status === 'dead');
console.log(`U20 after message 24: turn ${s0.turn}; dead here ${dead.length}`);
for (let k = 0; k <= 4; k++) {
    const c = clone(U20.slice(0, 25));
    for (const cmd of ADMIN.slice(0, k)) await system(c, cmd);
    const r = await narrated(c);
    console.log(`${k} system action(s) first -> narrated turn ${r.turn}: ${r.line}`);
}
{
    const c = clone(U20.slice(0, 25));
    await planned(c, [{ type: 'take', object: SWORD }, { type: 'unequip', object: 'item.starter_arcane_staff_r2' }, { type: 'equip', object: 'item.starter_arcane_staff_r2' }, { type: 'drop', object: SWORD }], 'I pick up the rusted sword, put my staff away and take it up again, then lay the sword down.');
    c.push({ mes: 'He does so.', is_user: false, is_system: false, extra: {} });
    processReplyAny(c, c.length - 1, content, {});
    const r = await narrated(c);
    console.log(`the same four steps as ONE free-text message, then the narrated turn ${r.turn}: ${r.line}`);
}
