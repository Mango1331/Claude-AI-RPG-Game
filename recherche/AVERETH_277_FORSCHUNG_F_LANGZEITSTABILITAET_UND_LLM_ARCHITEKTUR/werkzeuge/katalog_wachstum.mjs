// Forschung F · Katalogwachstum: which sections of the planner and extractor requests grow with the campaign. Plays one
// ordinary narrated turn on top of each given chat (product runtime, scripted answers) and records the physical P and X
// messages; splits their dynamic (user) part by section headers.
//   node katalog_wachstum.mjs --engine <checkout>/avereth-engine --chats a.jsonl,b.jsonl,... [--json out.json]
import fs from 'node:fs';
import path from 'node:path';
const args = Object.fromEntries(process.argv.slice(2).reduce((a, x, i, all) => (x.startsWith('--') ? [...a, [x.slice(2), all[i + 1] && !all[i + 1].startsWith('--') ? all[i + 1] : true]] : a), []));
const ENGINE = path.resolve(args.engine);
const imp = (p) => import(path.join(ENGINE, p));
const { prepareGenerationAsync, processReplyAny, runExtraction } = await imp('src/v4/runtime.js');
const { foldChat } = await imp('src/host.js');
const { loadContentPack } = await imp('src/content.js');
const content = await loadContentPack(async (n) => JSON.parse(fs.readFileSync(path.join(ENGINE, 'content', n), 'utf8')));
const HDR = /^([A-Z][A-Z0-9 &/'’()\-]{2,48}?)(:| —| \(|$)/;
function sections(text) {
    const out = {}; let cur = '(start)';
    for (const ln of String(text).split('\n')) { const m = HDR.exec(ln.trim()); if (m && ln.trim().length > 2) cur = m[1].trim(); out[cur] = (out[cur] || 0) + ln.length + 1; }
    return out;
}
const result = [];
for (const file of String(args.chats).split(',')) {
    const chat = fs.readFileSync(file, 'utf8').split('\n').filter(Boolean).slice(1).map((l) => JSON.parse(l));
    const s = foldChat(chat).state;
    const seen = {};
    const llm = async ({ purpose, messages }) => {
        if (!seen[purpose]) seen[purpose] = messages.slice(1).map((m) => m.content).join('\n');
        return purpose.startsWith('plan') ? '{"commands":[]}' : purpose.startsWith('extract') ? '{"expected":{},"deltas":[]}' : null;
    };
    chat.push({ name: 'Alaric', is_user: true, is_system: false, mes: '*I look around for a moment.*', extra: {} });
    await prepareGenerationAsync(chat, content, { type: 'normal', settings: { planner: true }, llm });
    const text = 'The day went on around him, ordinary and unhurried.';
    chat.push({ name: 'Avereth', is_user: false, is_system: false, mes: text, extra: {}, swipes: [text], swipe_id: 0, swipe_info: [{ extra: {} }] });
    const id = chat.length - 1;
    if (processReplyAny(chat, id, content, {}).extract) await runExtraction(chat, id, content, llm);
    result.push({ chat: path.basename(path.dirname(file)) + '/' + path.basename(file), messages: chat.length - 2,
        known_places: Object.values(s.places || {}).filter((p) => p.known !== 'unknown').length, objects_held: Object.values(s.objects || {}).filter((o) => o.holder?.entity === 'pc').length, npcs: Object.values(s.entities).filter((e) => e.kind === 'npc').length, quests: Object.keys(s.quests).length,
        planner_user_chars: (seen.plan || '').length, extractor_user_chars: (seen.extract || '').length, planner: sections(seen.plan || ''), extractor: sections(seen.extract || '') });
}
if (args.json) fs.writeFileSync(args.json, JSON.stringify(result, null, 1));
for (const r of result) {
    const top = (o) => Object.entries(o).sort((a, b) => b[1] - a[1]).slice(0, 8).map(([k, v]) => `${k} ${v}`).join(' · ');
    console.log(`${r.chat} msgs ${r.messages} places ${r.known_places} held ${r.objects_held} npcs ${r.npcs} quests ${r.quests}\n  P ${r.planner_user_chars}: ${top(r.planner)}\n  X ${r.extractor_user_chars}: ${top(r.extractor)}`);
}
