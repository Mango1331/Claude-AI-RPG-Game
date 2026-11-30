// Probe 12: "Zur Halle" / "Zum Ziel" as the travel option of that place; the comparison text on an item; D3 send kinds in the markup.
import { content, SC, foldChat, out } from './lib.mjs';
import { questsModel, inventoryModel } from '../engine/src/ui/model/panes.js';
import { questsHtml, inventoryHtml } from '../engine/src/ui/view/hub.js';
import { travelById } from '../engine/src/v4/travel_options.js';
for (const n of [17, 53, 67]) {
    const s = foldChat(SC.s01_stadt.chat, n).state, list = questsModel(s, content);
    const html = questsHtml(list, { travelTo: (id) => travelById(s, content, id), board: false });
    out(`s01_stadt@${n} buttons`, [...html.matchAll(/<button[^>]*>([^<]*)<\/button>/g)].map((m) => m[1]));
    for (const q of list) for (const id of [q.hall, q.target].filter(Boolean)) { const o = travelById(s, content, id); out('   travel option of ' + id, o ? { key: o.key, label: o.label, disabled: o.disabled || null } : null); }
}
const s = foldChat(SC.s01_stadt.chat, 29).state, m = inventoryModel(s, content);
const it = m.groups.flatMap((g) => g.items).filter((i) => i.compare);
out('\ncomparison texts', it.map((i) => [i.name, i.compare]));
out('rendered as a disclosure "Vergleich"', /<summary>Vergleich<\/summary>/.test(inventoryHtml(m)));
