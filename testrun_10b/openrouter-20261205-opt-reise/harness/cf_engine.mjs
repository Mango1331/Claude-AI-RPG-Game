// Offline counterfactual of one engine build on recorded runs: every narrator reply with a recorded extractor answer is
// applied again (from the recorded chat before it: per-turn, not cumulative) with the given engine, under its own
// content.rules.movement (or an override), product semantics (Decision Ownership assertion off). Writes one signature per
// turn: where he is after it, the places made, every refused delta (type:rule), who entered and who is present.
//   node cf_engine.mjs <engine root> <out.json> <run dir> [...]      (AVERETH_MOVEMENT='{"authority":"open"}' to override)
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const [engine, out, ...dirs] = process.argv.slice(2);
const imp = (p) => import(pathToFileURL(path.join(engine, p)).href);
const { loadProductContent } = await imp('tests/helpers.js');
const { processReplyAny, runExtraction } = await imp('src/v4/runtime.js');
const { foldChat } = await imp('src/host.js');
const { assertOwnership } = await imp('src/v4/world.js');
assertOwnership(false);
const content = await loadProductContent();
if (process.env.AVERETH_MOVEMENT) content.rules.movement = JSON.parse(process.env.AVERETH_MOVEMENT);
const rec = (m) => m?.extra?.avereth || {};
const sig = (r, st) => ({
    at: st.scene.at,
    created: (r.events || []).filter((e) => e.t === 'place.created').map((e) => `${e.d.place.id}<${e.d.place.parent}`),
    rejected: (r.events || []).filter((e) => e.t === 'delta.rejected').map((e) => `${e.d.item?.type || '?'}:${e.d.rule}`),
    entered: (r.events || []).filter((e) => e.t === 'scene.entered').map((e) => e.d.id),
    present: [...(st.scene.present || [])].filter((id) => id !== 'pc').sort(),
    persons: (r.events || []).filter((e) => e.t === 'entity.created' && e.d?.entity?.kind === 'npc').map((e) => e.d.entity.id),
    status: r.extraction?.status || null,
});
const result = {};
for (const dir of dirs) {
    const chat = fs.readFileSync(path.join(dir, 'chat.jsonl'), 'utf8').split('\n').filter(Boolean).map((l) => JSON.parse(l)).filter((m) => !m.chat_metadata);
    const turns = [];
    let n = 0;
    for (let u = 0; u < chat.length; u++) {
        if (!chat[u].is_user) continue;
        n++;
        const x = u + 1;
        if (!chat[x] || chat[x].is_user || chat[x].is_system) continue;
        const raw = rec(chat[x]).extraction?.raw;
        if (!raw) continue;
        const recorded = sig(rec(chat[x]), foldChat(chat.slice(0, x + 1)).state);
        let replay;
        try {
            const c2 = structuredClone(chat.slice(0, x));
            c2.push({ ...structuredClone(chat[x]), extra: {} });
            processReplyAny(c2, x, content, {});
            await runExtraction(c2, x, content, async () => JSON.stringify(raw));
            replay = sig(rec(c2[x]), foldChat(c2).state);
        } catch (e) { replay = { error: String(e.message).slice(0, 200) }; }
        turns.push({ turn: n, recorded, replay });
    }
    result[path.basename(path.dirname(dir)) + '/' + path.basename(dir)] = turns;
}
fs.writeFileSync(out, JSON.stringify(result));
for (const [run, turns] of Object.entries(result)) {
    const same = turns.filter((t) => !t.replay.error && JSON.stringify(t.recorded) === JSON.stringify(t.replay)).length;
    console.log(run, 'turns', turns.length, 'identical to the record', same, 'errors', turns.filter((t) => t.replay.error).length);
}
