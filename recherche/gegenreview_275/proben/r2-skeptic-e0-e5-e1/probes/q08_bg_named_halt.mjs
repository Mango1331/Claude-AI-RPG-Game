// §6.7: "Unterwegs zählt auch der Reichshalt (scene.at ist das Reich, scene.place 'On the way to …') und der benannte Halt aus .270."
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { foldChat, content, SC, ENGINE } from './lib.mjs';
const B = await import(pathToFileURL(path.join(ENGINE, 'src/ui/model/background.js')).href);
const chat = SC.s05_pulse_halt.chat;
const seen = new Set();
for (let n = 1; n < chat.length; n++) {
    if (chat[n].is_user) continue;
    const s = foldChat(chat.slice(0, n + 1)).state;
    const at = s?.scene?.at; if (!at || seen.has(at)) continue; seen.add(at);
    const p = s.places[at];
    const c = B.backgroundCandidates(s, content, {}).map((x) => x.stem).filter((x) => !/_night|_evening/.test(x));
    console.log(`#${n} at=${at} kind=${p?.kind} place="${s.scene.place || ''}" -> ${c.join(' > ')}`);
}
