// Q4: the background model: manual precedence, unknown ids, files of other types, a hidden Dungeon classification.
import { foldChat, fixtures, B, content } from './lib_ui.mjs';
const FX = fixtures();
const stems = (s, o = {}) => B.backgroundCandidates(s, content, o).map((c) => `${c.stem}(${c.why})`).join(' > ');
const hall = foldChat(FX.SC.s02_gildenbrett.chat, 10).state;
console.log('1 hall, automatic              :', stems(hall));
for (const file of ['my_hall.png', 'my_hall.jpeg', 'my_hall.gif', 'my_hall.avif', 'My Hall.JPG', 'my.hall.v2.webp']) {
    const manual = { 'loc.alderwatch.guild_hall': file };
    const cands = B.backgroundCandidates(hall, content, { manual });
    const pick = B.pickBackground(cands, [file, 'avereth_guild_hall.jpg', 'avereth_city.jpg']);
    console.log(`2 manual "${file}" (the file exists) -> shown: ${pick?.file} (${pick?.why})${pick?.file === file ? '' : '   <== his own choice is NOT shown'}`);
}
console.log('3 unknown place id in the scene:', stems({ ...hall, scene: { ...hall.scene, at: 'loc.nowhere' } }));
console.log('3 manual key of an unknown id   :', stems(hall, { manual: { 'loc.nowhere': 'x.png', 'camp:loc.gone': 'y.png' } }));
console.log('3 manual value not a string     :', stems(hall, { manual: { 'loc.alderwatch.guild_hall': 42 } }), '|', stems(hall, { manual: { 'loc.alderwatch.guild_hall': '' } }));
console.log('3 null state                    :', stems(null));
// a draft never decides: the model reads scene.at only (code reading); night and day of one place
const night = structuredClone(hall); night.clock.minute = Math.floor(night.clock.minute / 1440) * 1440 + 23 * 60;
console.log('4 the same hall at 23:00        :', stems(night));
// 5 hidden Dungeon classification where he stands (out in the land)
const out = structuredClone(foldChat(FX.SC.s01_stadt.chat, 91).state);
console.log('5 out in the land, plain        :', stems(out));
out.places[out.scene.at].dungeon = { real: true, theme: 'x', rank: null, levels: {}, control: null, hidden: ['theme'], heard: [], guild: [] }; out.places[out.scene.at].rooms = true;
console.log('5 same place, a true Dungeon he does not know of:', stems(out));
// 6 the trade of the place from people: a person found there (place trade), also one he never met
const kettle = foldChat(FX.SC.s01_stadt.chat, 75).state;
console.log('6 the Copper Kettle             :', stems(kettle), '| people whose place it is:', Object.values(kettle.entities).filter((e) => e.kind === 'npc' && (e.at === kettle.scene.at || kettle.scene.present.includes(e.id))).map((e) => `${e.name || e.descriptors?.[0]} [${(Object.values(kettle.facts || {}).filter((f) => f.s === e.id && f.p === 'occupation').map((f) => f.o + (f.visibility ? ':' + f.visibility : ''))).join('/')}; ${e.descriptors?.[0]}]`).join(', '));
