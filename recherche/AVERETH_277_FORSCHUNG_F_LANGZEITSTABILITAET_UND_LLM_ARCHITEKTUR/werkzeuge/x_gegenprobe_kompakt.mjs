// Forschung F · Offline-Gegenprobe zum kompakten Extractor-Format: replays every archived extractor answer of a natural
// run through the product parser and firewall (runExtraction with the archived answer as the "model"), once as archived
// and once with all null-valued fields removed (also "scene": null). Compares the booked events and the folded state.
// Answers only whether the FORMAT is mechanically lossless; whether a model writes the same content in the compact
// format is a separate (paid) A/B question.
//   node x_gegenprobe_kompakt.mjs --engine <checkout>/avereth-engine --chat <natural chat.jsonl> [--json out.json]
import fs from 'node:fs';
import path from 'node:path';
const args = Object.fromEntries(process.argv.slice(2).reduce((a, x, i, all) => (x.startsWith('--') ? [...a, [x.slice(2), all[i + 1] && !all[i + 1].startsWith('--') ? all[i + 1] : true]] : a), []));
const ENGINE = path.resolve(args.engine);
const imp = (p) => import(path.join(ENGINE, p));
const { foldChat, rec, messageEvents } = await imp('src/host.js');
const { processReplyAny, runExtraction } = await imp('src/v4/runtime.js');
const { loadContentPack } = await imp('src/content.js');
const content = await loadContentPack(async (n) => JSON.parse(fs.readFileSync(path.join(ENGINE, 'content', n), 'utf8')));
const chat = fs.readFileSync(args.chat, 'utf8').split('\n').filter(Boolean).slice(1).map((l) => JSON.parse(l));

const stripNulls = (v) => Array.isArray(v) ? v.map(stripNulls) : v && typeof v === 'object' ? Object.fromEntries(Object.entries(v).filter(([, x]) => x !== null).map(([k, x]) => [k, stripNulls(x)])) : v;
const norm = (events) => JSON.stringify(events.filter((e) => e.t !== 'extract.applied').map((e) => ({ t: e.t, d: e.d })));
const normWorld = (events) => JSON.stringify(events.filter((e) => e.t !== 'extract.applied' && e.t !== 'delta.rejected').map((e) => ({ t: e.t, d: e.d })));
async function replay(i, answer) {
    const c = structuredClone(chat.slice(0, i + 1));
    delete c[i].extra.avereth; delete c[i].extra.display_text;
    const p = processReplyAny(c, i, content, {});
    if (!p.extract) return null;
    await runExtraction(c, i, content, async ({ purpose }) => (purpose.startsWith('extract') ? JSON.stringify(answer) : null));
    const st = foldChat(c).state; const world = structuredClone(st); delete world.last; // the refusal records keep the refused item as written
    return { events: messageEvents(c[i]), rejected: rec(c[i])?.rejected || [], state: JSON.stringify(st), world: JSON.stringify(world) };
}
const rows = [];
for (let i = 0; i < chat.length; i++) {
    const r = rec(chat[i]);
    if (chat[i].is_user || !r?.extraction?.raw || r.extraction.status !== 'applied') continue;
    const raw = r.extraction.raw;
    const a = await replay(i, raw), b = await replay(i, stripNulls(raw));
    if (!a || !b) continue;
    const chars = [JSON.stringify(raw).length, JSON.stringify(stripNulls(raw)).length];
    rows.push({ msg: i, deltas: (raw.deltas || []).length, chars_archived: chars[0], chars_compact: chars[1], same_events: norm(a.events) === norm(b.events), same_state: a.state === b.state, same_world_events: normWorld(a.events) === normWorld(b.events), same_world_state: a.world === b.world, same_rejections: JSON.stringify(a.rejected.map((x) => [x.type, x.rule])) === JSON.stringify(b.rejected.map((x) => [x.type, x.rule])), replay_equals_original: norm(a.events) === norm(messageEvents(chat[i])) });
}
const sum = (k) => rows.reduce((x, r) => x + r[k], 0);
const out = { chat: args.chat.split('/').slice(-3).join('/'), answers: rows.length, same_state: rows.filter((r) => r.same_state).length, same_events: rows.filter((r) => r.same_events).length, same_world_events: rows.filter((r) => r.same_world_events).length, same_world_state: rows.filter((r) => r.same_world_state).length, replay_equals_original: rows.filter((r) => r.replay_equals_original).length,
    chars_archived: sum('chars_archived'), chars_compact: sum('chars_compact'), saving: +(1 - sum('chars_compact') / sum('chars_archived')).toFixed(3), differing: rows.filter((r) => !r.same_state || !r.same_events).map((r) => r.msg), rows };
if (args.json) fs.writeFileSync(args.json, JSON.stringify(out, null, 1));
console.log(JSON.stringify({ ...out, rows: undefined }));
