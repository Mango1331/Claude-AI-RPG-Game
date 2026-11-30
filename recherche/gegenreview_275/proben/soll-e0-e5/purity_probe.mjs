// Reviewer probe (read-only): §5.4 point 4 "the state is read only": every model of src/ui/model and the hub's HTML
// builders run on the projection's head state of archived chats; the state must be unchanged afterwards (the product
// test checks travelOptions and availableActions only, the background test backgroundCandidates).
import fs from 'node:fs'; import path from 'node:path'; import zlib from 'node:zlib'; import { pathToFileURL } from 'node:url';
const [root] = process.argv.slice(2);
const mod = (p) => import(pathToFileURL(path.join(root, p)).href);
const { createProjection } = await mod('src/ui/projection.js');
const { statusModel } = await mod('src/ui/model/status.js');
const P = await mod('src/ui/model/panes.js');
const { growthModel } = await mod('src/ui/model/growth.js');
const { dungeonMapModel } = await mod('src/ui/model/dungeon_map.js');
const { peopleModel } = await mod('src/ui/model/people.js');
const { restPlaceLine } = await mod('src/ui/model/rest.js');
const { backgroundCandidates } = await mod('src/ui/model/background.js');
const H = await mod('src/ui/view/hub.js');
const { dungeonMapHtml } = await mod('src/ui/view/dungeon_map_svg.js');
const { availableActions } = await mod('src/action_input.js');
const { travelOptions } = await mod('src/v4/travel_options.js');
const { loadProductContent } = await mod('tests/helpers.js');
const content = await loadProductContent();
const gz = (p) => JSON.parse(zlib.gunzipSync(fs.readFileSync(path.join(root, p))));
const SC = gz('tests/ui/fixtures/scenarios.json.gz').scenarios, U20 = gz('tests/v4/fixtures/user20_270.json.gz').chat;
let states = 0, changed = [], errors = [];
for (const [name, chat] of [['user20', U20], ...Object.entries(SC).map(([k, v]) => [k, v.chat])]) {
    for (let n = 2; n <= chat.length; n += 1) {
        const p = createProjection();
        const s = p.current(chat.slice(0, n)).state;
        if (!s.entities?.pc?.sheet || !s.meta?.started) continue;
        states++;
        const was = JSON.stringify(s);
        try {
            const use = availableActions(s, content).actions.filter((a) => a.kind === 'use').map((a) => a.object);
            const tr = travelOptions(s, content);
            const sm = statusModel(s, content); if (sm) { sm.payments = P.paymentsModel(s, content); H.statusHtml(sm); }
            H.tabStates(s, content, { travel: tr.options.length, travelBlocked: tr.blocked || null, trade: 1, map: true, partyShown: true });
            if (s.mode !== 'creation') {
                H.questsHtml(P.questsModel(s, content), { board: P.boardHere(s) });
                H.presentHtml(P.presentModel(s, content), peopleModel(s, content));
                H.inventoryHtml(P.inventoryModel(s, content, { usable: use }));
                H.sheetHtml(P.sheetModel(s, content), growthModel(s, content), {});
                dungeonMapHtml(dungeonMapModel(s, content));
                restPlaceLine(s, content);
                backgroundCandidates(s, content, {});
            }
        } catch (e) { errors.push(`${name}@${n}: ${String(e.message).slice(0, 120)}`); }
        if (JSON.stringify(s) !== was) changed.push(`${name}@${n}`);
    }
}
console.log(JSON.stringify({ states, changedStates: changed.length, firstChanged: changed.slice(0, 5), modelErrors: errors.length, firstErrors: errors.slice(0, 5) }, null, 1));
