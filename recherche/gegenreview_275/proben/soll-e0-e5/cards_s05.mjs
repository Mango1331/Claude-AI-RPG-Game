import fs from 'node:fs'; import path from 'node:path'; import zlib from 'node:zlib'; import { pathToFileURL } from 'node:url';
const [root] = process.argv.slice(2);
const mod = (p) => import(pathToFileURL(path.join(root, p)).href);
const { foldChat, rec } = await mod('src/host.js');
const { turnChanges } = await mod('src/ui/model/turn_changes.js');
const { turnPairs } = await mod('src/ui/view/turncard.js');
const { loadProductContent } = await mod('tests/helpers.js');
const content = await loadProductContent();
const SC = JSON.parse(zlib.gunzipSync(fs.readFileSync(path.join(root, 'tests/ui/fixtures/scenarios.json.gz')))).scenarios;
const chat = SC.s05_pulse_halt.chat;
for (const [u, r] of turnPairs(chat, 100).slice(-4)) {
    const o = (rec(chat[u])?.events || []).findLast((e) => e.t === 'outcome.recorded')?.d?.outcome;
    const m = turnChanges(foldChat(chat, u).state, foldChat(chat, r + 1).state, rec(chat[u]) || null, rec(chat[r]) || null, content);
    console.log(JSON.stringify({ turn: `${u}/${r}`, input: String(chat[u].mes).slice(0, 90), gos: (o?.auth?.gos || []).map((g) => ({ to: g.to, stop: g.stop ?? null })), pulse: o?.auth?.pulse ? { reason: o.auth.pulse.reason ?? null, rolled: o.auth.pulse.rolled ?? null } : null,
        scene: { at: foldChat(chat, r + 1).state.scene.at, place: foldChat(chat, r + 1).state.scene.place }, card: m.items.map((i) => i.text), details: m.details }, null, 1));
}
