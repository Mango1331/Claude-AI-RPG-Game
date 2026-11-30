import test from 'node:test';
import fs from 'node:fs';
import { gunzipSync } from 'node:zlib';
import { loadProductContent } from '../helpers.js';
import { foldChat } from '../../src/host.js';
import { peopleModel } from '../../src/ui/model/people.js';
import { presentModel } from '../../src/ui/model/panes.js';
import { availableActions } from '../../src/action_input.js';
const content = await loadProductContent();
const FX = JSON.parse(gunzipSync(fs.readFileSync(new URL('../v4/fixtures/user20_270.json.gz', import.meta.url))));
const SC = JSON.parse(gunzipSync(fs.readFileSync(new URL('./fixtures/scenarios.json.gz', import.meta.url)))).scenarios;
test('lead: foe distance on person cards in a fight vs the fight targets', () => {
    let fights = 0, wrong = 0, cards = 0, shown = 0;
    for (const [name, chat] of [['user20', FX.chat], ...Object.entries(SC).map(([k, v]) => [k, v.chat])]) {
        for (let n = 1; n <= chat.length; n++) {
            const s = foldChat(chat.slice(0, n)).state;
            if (!s.encounter || !s.entities?.pc?.sheet) continue;
            fights++;
            const targets = new Map(availableActions(s, content).targets.map((t) => [t.id, t.band]));
            const people = peopleModel(s, content), present = new Map(presentModel(s, content).people.map((p) => [p.id, p.band]));
            for (const p of people.filter((x) => x.hostile && targets.has(x.id))) {
                cards++;
                if (p.band !== targets.get(p.id) || present.get(p.id) !== targets.get(p.id)) { wrong++; if (shown++ < 4) console.log(name, 'msg', n - 1, p.label, '| card band', p.band, '| pane band', present.get(p.id), '| fight band', targets.get(p.id), '| encounter.current', JSON.stringify(s.encounter.combatants?.[p.id]?.current?.band ?? null)); }
            }
        }
    }
    console.log('fight states', fights, '| hostile cards', cards, '| cards with a band different from the fight control', wrong);
});
