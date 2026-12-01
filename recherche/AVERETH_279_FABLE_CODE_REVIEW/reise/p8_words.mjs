// Probe 8: the word readings of 1D (shelterOf, watchersOf) on ordinary player phrasings.
import { lib, content, P } from './lib.mjs';
const { shelterOf, watchersOf, pauseSafety } = await import(`${P}/src/v4/pulse.js`);
const { clone } = await import(`${P}/src/util.js`);
const REALM = 'realm.valedorn_crown';
const s = clone((await lib.campaign(content)).state());
s.scene.at = REALM; s.scene.present = ['pc'];
s.objects['obj.tent'] = { id: 'obj.tent', name: 'canvas tent', kind: 'item', stack: false, qty: 1, unit: null, holder: { entity: 'pc' }, marks: [], for_quests: [], source: { how: 'bought' } };
const ACT = (kind, quote) => ({ type: 'activity', kind, what: null, minutes: 120, until: null, quote });
for (const q of ['I pitch my tent and sleep till dawn', 'I sleep under the stars; the tent stays in my pack', 'I sleep in the open, my tent still rolled up', 'I sleep beside the fire and keep the tent packed', 'Ich schlage mein Zelt auf und schlafe'])
    console.log('shelter:', JSON.stringify(shelterOf(s, content, s.scene.at, ACT('sleep', q))?.how ?? null).padEnd(8), '|', q);
for (const q of ['I keep watch over the camp', 'I wait for Doran to take the watch', 'I wait until the town guard has passed', 'I wait and watch the road', 'I sit by the fire and stay awake, listening'])
    console.log('pc watches:', String(watchersOf(s, content, ACT('wait', q)).some((w) => w.id === 'pc')).padEnd(6), '|', q);
for (const n of ['Sleepy Hollow farm', 'Bluffside pasture', 'Old Mill ruins', 'Burnt-out watchtower', 'Hollow oak clearing']) {
    s.places['x'] = { id: 'x', name: n, kind: 'wilderness', parent: REALM, realm: REALM, tags: [] }; s.scene.at = 'x';
    console.log('pauseSafety:', pauseSafety(s, content, 'x', ACT('sleep', 'I sleep')).padEnd(10), '|', n);
}
