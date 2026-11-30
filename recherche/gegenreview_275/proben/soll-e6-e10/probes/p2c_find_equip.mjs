import { content, SC, U20, foldChat, out } from './lib.mjs';
import { inventoryModel } from '../engine/src/ui/model/panes.js';
for (const [id, sc] of Object.entries(SC)) {
    const hits = [];
    for (let n = 5; n <= sc.chat.length; n += 2) {
        let s; try { s = foldChat(sc.chat, n).state; } catch { continue; }
        if (!s?.entities?.pc?.sheet || s.mode !== 'story' || s.encounter) continue;
        const m = inventoryModel(s, content);
        const eq = m.groups.flatMap((g) => g.items).filter((i) => i.equippable);
        if (eq.length) { hits.push([n, eq.map((i) => i.id).slice(0, 2)]); if (hits.length >= 2) break; }
    }
    out(id + ' len ' + sc.chat.length, hits);
}
