// D6 / E5.7 "lock and hand choice win": a hand mapping of the current place to a file of the player's backgrounds folder.
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { foldChat, content, FX, ENGINE } from './lib.mjs';
const B = await import(pathToFileURL(path.join(ENGINE, 'src/ui/model/background.js')).href);
const s = foldChat(FX.chat.slice(0, 11)).state;
const key = B.placeKey ? B.placeKey(s, content, s.scene.at, null) : s.scene.at;
for (const file of ['my_town.jpg', 'my_town.png', 'my_town.webp', 'my_town.jpeg', 'my_town.gif', 'my_town.avif']) {
    const cands = B.backgroundCandidates(s, content, { manual: { [key]: file }, campaign: null });
    const pick = B.pickBackground(cands, new Set([file, 'avereth_guild_hall.jpg']));
    console.log(`hand choice ${file.padEnd(14)} -> shown: ${JSON.stringify(pick?.file || pick)}`);
}
