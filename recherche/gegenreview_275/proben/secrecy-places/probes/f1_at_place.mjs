// F1, the part where he stands at the place: every visible difference (no cut).
import { foldChat, fixtures, uiSnapshot, diffPaths } from './lib_ui.mjs';
const FX = fixtures();
const s = foldChat(FX.SC.s01_stadt.chat, 91).state;
const t = structuredClone(s);
const p = t.places[t.scene.at];
p.dungeon = { real: true, theme: 'barrow wights', rank: { min: 'D', max: 'C' }, levels: {}, control: null, hidden: ['theme', 'rank'], heard: [], guild: [] }; p.rooms = true;
const a = uiSnapshot(s), b = uiSnapshot(t);
console.log('at', s.scene.at);
console.log('situation:', a.travel.situation.kind, '=>', b.travel.situation.kind);
console.log('first card:', JSON.stringify(a.travel.groups[0].options[0].label), '=>', JSON.stringify(b.travel.groups[0].options[0].label), '| sub', JSON.stringify(b.travel.groups[0].options[0].sub), '| tags', JSON.stringify(b.travel.groups[0].options[0].tags));
console.log('note under the pane (gate):', /Eine Reise zum Tor/.test(a.travelPane.html), '=>', /Eine Reise zum Tor/.test(b.travelPane.html));
console.log('tab "Karte" shown:', a.tabs.map.shown, '=>', b.tabs.map.shown, '| map model:', a.map === null ? 'none' : 'yes', '=>', b.map === null ? 'none' : `nodes ${b.map.nodes.map((n) => n.name).join(', ')}`);
console.log('background:', a.background.map((x) => x.stem).join(' > '), '=>', b.background.map((x) => x.stem).join(' > '));
console.log('status place:', a.status.place, '=>', b.status.place, '| rest line:', a.rest, '=>', b.rest);
console.log('all differing keys:', [...new Set(diffPaths(a, b, '', [], 500).map((x) => x.split(':')[0].split('.')[0]))].join(', '));
