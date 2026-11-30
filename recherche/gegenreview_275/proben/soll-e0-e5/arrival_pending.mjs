// Reviewer probe (read-only): the turn card line "… – die Ankunft steht noch aus" (a step refused with reason
// "arrival pending" before the narration) on archived turns: how often did the walk of the same turn ARRIVE in the answer?
import fs from 'node:fs'; import path from 'node:path'; import zlib from 'node:zlib'; import { pathToFileURL } from 'node:url';
const [root] = process.argv.slice(2);
const mod = (p) => import(pathToFileURL(path.join(root, p)).href);
const { foldChat, rec } = await mod('src/host.js');
const { turnChanges } = await mod('src/ui/model/turn_changes.js');
const { turnPairs } = await mod('src/ui/view/turncard.js');
const { loadProductContent } = await mod('tests/helpers.js');
const content = await loadProductContent();
const gz = (p) => JSON.parse(zlib.gunzipSync(fs.readFileSync(path.join(root, p))));
const SC = gz('tests/ui/fixtures/scenarios.json.gz').scenarios, U20 = gz('tests/v4/fixtures/user20_270.json.gz').chat;
const rows = [];
for (const [name, chat] of [['user20', U20], ...Object.entries(SC).map(([k, v]) => [k, v.chat])]) {
    for (const [u, r] of turnPairs(chat, 1000)) {
        const pr = rec(chat[u]), ar = rec(chat[r]);
        const o = (pr?.events || []).findLast((e) => e.t === 'outcome.recorded')?.d?.outcome;
        const pending = (o?.resolutions || []).filter((x) => x.status === 'refused' && x.reason === 'arrival pending');
        if (!pending.length) continue;
        const before = foldChat(chat, u).state, after = foldChat(chat, r + 1).state;
        const m = turnChanges(before, after, pr || null, ar || null, content);
        const gos = (o?.auth?.gos || []).map((g) => g.to);
        const moved = (ar?.events || []).filter((e) => e.t === 'scene.moved').map((e) => e.d.at);
        const arrived = after.scene.at !== before.scene.at && (gos.includes(after.scene.at) || gos.includes(null) || moved.length > 0);
        rows.push({ turn: `${name} ${u}/${r}`, arrivedInThisTurn: arrived, placeChip: m.items.find((i) => i.group === 'where' && /^Ort:/.test(i.text))?.text || null,
            interrupted: m.items.some((i) => /^Reise unterbrochen/.test(i.text)), pendingLines: m.items.filter((i) => /Ankunft steht noch aus/.test(i.text)).map((i) => i.text) });
    }
}
const withLine = rows.filter((x) => x.pendingLines.length);
console.log(JSON.stringify({ turnsWithArrivalPendingRefusal: rows.length, cardsSayingArrivalPending: withLine.length, ofThoseArrivedInTheSameTurn: withLine.filter((x) => x.arrivedInThisTurn && !x.interrupted).length, rows }, null, 1));
