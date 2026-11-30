// Reviewer probe (read-only): are items offered for use in two places outside a fight (the composer's own "Gegenstände"
// list of availableActions and the Inventar pane)?
import fs from 'node:fs'; import path from 'node:path'; import zlib from 'node:zlib'; import { pathToFileURL } from 'node:url';
const [root] = process.argv.slice(2);
const mod = (p) => import(pathToFileURL(path.join(root, p)).href);
const { foldChat } = await mod('src/host.js');
const { availableActions } = await mod('src/action_input.js');
const { inventoryModel } = await mod('src/ui/model/panes.js');
const { loadProductContent } = await mod('tests/helpers.js');
const content = await loadProductContent();
const gz = (p) => JSON.parse(zlib.gunzipSync(fs.readFileSync(path.join(root, p))));
const SC = gz('tests/ui/fixtures/scenarios.json.gz').scenarios, U20 = gz('tests/v4/fixtures/user20_270.json.gz').chat;
const rows = [];
for (const [name, chat] of [['user20', U20], ...Object.entries(SC).map(([k, v]) => [k, v.chat])]) {
    let both = 0, calmStates = 0, example = null;
    for (let n = 2; n <= chat.length; n++) {
        const s = foldChat(chat, n).state;
        if (!s.entities?.pc?.sheet || s.mode === 'creation' || s.encounter || s.pending_combat?.length) continue;
        calmStates++;
        const use = availableActions(s, content).actions.filter((a) => a.kind === 'use').map((a) => a.object);
        const inv = inventoryModel(s, content, { usable: use });
        const paneUse = inv.groups.flatMap((g) => g.items).filter((i) => i.useAs).map((i) => i.id);
        const dup = use.filter((id) => paneUse.includes(id));
        if (dup.length) { both++; example ??= { at: n, composerList: use, pane: paneUse }; }
    }
    rows.push({ name, calmStates, statesWithSameItemInBothSurfaces: both, example });
}
console.log(JSON.stringify(rows, null, 1));
