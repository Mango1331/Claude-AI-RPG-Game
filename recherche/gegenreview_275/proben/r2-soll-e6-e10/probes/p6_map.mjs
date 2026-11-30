// Probe 6 (E9, F8): what the map model and its drawing carry on the archived states; the annotations F8 names.
import { content, SC, U20, foldChat, out } from './lib.mjs';
import { dungeonMapModel, mapLines } from '../engine/src/ui/model/dungeon_map.js';
import { dungeonMapHtml } from '../engine/src/ui/view/dungeon_map_svg.js';
import { mapText, dungeonOf } from '../engine/src/v4/dungeon.js';
import { hudRows } from '../engine/src/v4/living.js';
import { travelOptions } from '../engine/src/v4/travel_options.js';
const STATES = [['U20@35', U20, 35], ['U20@53', U20, 53], ['s07@81 two levels', SC.s07_kampf.chat, 81], ['s01@61 Mossback', SC.s01_stadt.chat, 61], ['s06@27', SC.s06_dungeon.chat, 27]];
for (const [name, chat, n] of STATES) {
    const s = foldChat(chat, n).state, m = dungeonMapModel(s, content);
    if (!m) { out(`\n== ${name}`, 'no map'); continue; }
    out(`\n== ${name}`, { dungeon: m.name, known: m.known, here: m.here });
    out('  nodes', m.nodes.map((x) => [x.name, 'L' + x.level, 's' + x.section, x.visited ? 'v' : 'seen', x.notes.map((f) => f.name + ':' + f.status), 'danger ' + x.danger, x.travel ? (x.travel.disabled ? 'closed:' + x.travel.disabled : 'go') : '-']));
    out('  edges', m.edges.map((e) => [e.from.split('.').pop(), e.to.split('.').pop(), e.dir, e.oneWay ? '1way' : '', e.blocked || '']));
    out('  back', m.back.map((x) => x.split('.').pop()));
    out('  stubs', m.stubs);
    out('  lines (accessible twin)', mapLines(m));
    out('  HUD rows of the living dungeon', (() => { try { return hudRows(s); } catch (e) { return 'err ' + e.message; } })());
    // objects he left lying in known rooms other than here, and whether the map carries them
    const left = Object.values(s.objects || {}).filter((o) => o.holder?.loc && m.nodes.some((x) => x.id === o.holder.loc));
    const html = dungeonMapHtml(m);
    out('  objects lying in known rooms', left.map((o) => [o.name, o.holder.loc.split('.').pop(), html.includes(o.name) ? 'ON MAP' : 'not on map']));
    out('  html carries dungeonText / level state', [m.known ? html.includes(m.known) : 'n/a', /threats dealt with|CLEARED|geräumt|Bedrohung/.test(html)]);
    out('  #map', mapText(s, dungeonOf(s, s.scene.at)).split('\n').slice(0, 9).join(' // ').slice(0, 500));
    out('  travel options with to.new', travelOptions(s, content).options.filter((o) => o.to && typeof o.to === 'object').map((o) => [o.key, o.label, o.disabled || '']));
}
