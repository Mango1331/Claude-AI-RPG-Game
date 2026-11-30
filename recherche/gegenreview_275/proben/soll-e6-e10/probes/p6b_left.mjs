import { content, SC, U20, foldChat, out } from './lib.mjs';
import { dungeonMapModel } from '../engine/src/ui/model/dungeon_map.js';
import { dungeonMapHtml } from '../engine/src/ui/view/dungeon_map_svg.js';
let hits = 0, sealed = 0, blockedEdges = 0, unvisited = 0;
for (const [id, chat] of [...Object.entries(SC).map(([k, v]) => [k, v.chat]), ['U20', U20]]) {
    for (let n = 3; n <= chat.length; n++) {
        let s; try { s = foldChat(chat, n).state; } catch { continue; }
        if (!s?.scene?.at) continue;
        const m = dungeonMapModel(s, content);
        if (!m) continue;
        if (m.nodes.some((x) => x.danger) && hits < 2) { hits++; out(`${id}@${n} danger`, m.nodes.filter((x) => x.danger).map((x) => [x.name, x.danger, x.here])); const h = dungeonMapHtml(m); out('  html has ☠ and "bekannte Gefahr"', [h.includes('☠'), /bekannte Gefahr/.test(h)]); }
        if (m.stubs.some((x) => x.disabled) && sealed < 2) { sealed++; out(`${id}@${n} closed stub`, m.stubs); }
        if (m.edges.some((e) => e.blocked) && blockedEdges < 2) { blockedEdges++; out(`${id}@${n} blocked edge`, m.edges.filter((e) => e.blocked)); }
        if (m.nodes.some((x) => !x.visited) && unvisited < 1) { unvisited++; out(`${id}@${n} seen-not-entered`, m.nodes.filter((x) => !x.visited).map((x) => x.name)); }
    }
}
out('totals danger/sealed/blocked/unvisited states found', [hits, sealed, blockedEdges, unvisited]);
