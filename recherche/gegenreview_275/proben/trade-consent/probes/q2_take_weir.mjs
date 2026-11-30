// Q2 (take): a real archived state: s01_stadt after message 98: the fisher's weir basket lies at the weirs, the fisher stands there.
import { load, scenarios, root } from './lib.mjs';
import { makeTurns } from './turn.mjs';
const rootName = process.argv[2] || 'p275';
const E = await load(rootName); const T = makeTurns(E); const SC = scenarios();
const BASKET = 'obj.t94.intact_weir_basket', WORKER = 'npc.npcweirworker';
const chat = structuredClone(SC.s01_stadt.chat.slice(0, 99));
const s = T.state(chat);
const handles = await import(`${root(rootName)}/src/v4/scene_handles.js`);
console.log(`state: at=${s.scene.at} present=${JSON.stringify(s.scene.present.filter((id) => s.entities[id]?.status !== 'dead'))} enc=${!!s.encounter} pending=${(s.pending_combat || []).length}`);
console.log('worker:', JSON.stringify({ label: handles.sceneHandle(s, E.content, WORKER), descriptors: s.entities[WORKER].descriptors, side: handles.sideOf(s, WORKER), at: s.entities[WORKER].at }));
console.log('basket:', JSON.stringify(s.objects[BASKET]));
if (rootName !== 'p270') {
    const panes = await import(`${root(rootName)}/src/ui/model/panes.js`), hub = await import(`${root(rootName)}/src/ui/view/hub.js`), na = await import(`${root(rootName)}/src/v4/native_actions.js`);
    const pm = panes.presentModel(s, E.content);
    console.log('pane ground:', JSON.stringify(pm.ground), 'takeBlocked:', na.takeBlocked(s, s.objects[BASKET]));
    console.log('pane html has the button:', /data-av-take="obj\.t94\.intact_weir_basket"/.test(hub.presentHtml(pm)));
}
const before = T.state(chat);
const r = await T.system(chat, `#take ${BASKET}`, async ({ purpose }) => { console.log('  (model asked:', purpose + ')'); return JSON.stringify({ commands: [] }); });
const after = T.state(chat);
console.log('#take ->', r.action || r.thrown, '|', (T.record(chat)?.command?.panels || []).join(' ').replace(/\n/g, ' ⏎ ').slice(0, 200));
console.log('   basket holder', JSON.stringify(before.objects[BASKET].holder), '->', JSON.stringify(after.objects[BASKET].holder), '| minute', before.clock.minute, '->', after.clock.minute, '| events', T.events(chat).map((x) => x.t).join(','));
