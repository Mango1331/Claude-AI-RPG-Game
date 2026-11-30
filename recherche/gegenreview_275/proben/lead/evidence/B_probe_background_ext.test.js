import test from 'node:test';
import fs from 'node:fs';
import { gunzipSync } from 'node:zlib';
import { loadProductContent } from '../helpers.js';
import { foldChat } from '../../src/host.js';
import { backgroundCandidates, pickBackground, placeKey } from '../../src/ui/model/background.js';
const content = await loadProductContent();
const SC = JSON.parse(gunzipSync(fs.readFileSync(new URL('./fixtures/scenarios.json.gz', import.meta.url)))).scenarios;
test('lead: a hand-chosen background with each file ending', () => {
    const s = foldChat(SC.s01_stadt.chat.slice(0, 60)).state;
    const at = s.scene.at, key = placeKey(s, content, at, null);
    for (const file of ['my_hall.png', 'my_hall.jpg', 'my_hall.webp', 'my_hall.jpeg', 'my_hall.JPEG', 'my_hall.gif', 'my_hall.avif']) {
        const files = new Set([file, 'avereth_default.jpg', 'avereth_city.jpg', 'avereth_guild_hall.jpg', 'avereth_street.jpg', 'avereth_market.jpg']);
        const pick = pickBackground(backgroundCandidates(s, content, { manual: { [key]: file } }), files);
        console.log(file.padEnd(14), '->', pick?.file, `(${pick?.why})`);
    }
});
