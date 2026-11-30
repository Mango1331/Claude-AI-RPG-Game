// Forschung F · Kontextverdrängung: which sections of the narrator's engine block (product budget 1400/800) are delivered
// or dropped in long campaigns. Reads the product's own diagnostics (context.diagnostics: delivered, dropped, overflow)
// for the last K player turns before the end of each chat, and the mean tokens per turn of every delivered section
// (0 for turns where it was not delivered).
//   node kontext_verdraengung.mjs --engine <checkout>/avereth-engine --chats a.jsonl,b.jsonl [--k 30] [--json out.json]
import fs from 'node:fs';
import path from 'node:path';
const args = Object.fromEntries(process.argv.slice(2).reduce((a, x, i, all) => (x.startsWith('--') ? [...a, [x.slice(2), all[i + 1] && !all[i + 1].startsWith('--') ? all[i + 1] : true]] : a), []));
const ENGINE = path.resolve(args.engine);
const { turnBlock, foldChat } = await import(path.join(ENGINE, 'src/host.js'));
const { turnContext } = await import(path.join(ENGINE, 'src/engine.js'));
const { loadContentPack } = await import(path.join(ENGINE, 'src/content.js'));
const content = await loadContentPack(async (n) => JSON.parse(fs.readFileSync(path.join(ENGINE, 'content', n), 'utf8')));
const K = Number(args.k || 30);
const out = [];
for (const file of String(args.chats).split(',')) {
    const chat = fs.readFileSync(file, 'utf8').split('\n').filter(Boolean).slice(1).map((l) => JSON.parse(l));
    const users = chat.map((m, i) => (m.is_user && m.extra?.avereth?.events?.length ? i : -1)).filter((i) => i > 0).slice(-K);
    const delivered = {}, dropped = {}, tokens = [], trimmedDropped = {}, tokSum = {};
    let overflow = 0;
    for (const u of users) {
        // control: the same state with the scene trimmed to Alaric, one companion and one other person (natural crowd size)
        const st = structuredClone(foldChat(chat, u + 1).state), party = Object.keys(st.party?.members || {});
        st.scene.present = [...new Set(['pc', ...st.scene.present.filter((id) => party.includes(id)).slice(0, 1), ...st.scene.present.filter((id) => id !== 'pc' && !party.includes(id)).slice(0, 1)])];
        for (const x of turnContext(st, content, { input: chat[u].mes, budget: 1400, rulesBudget: 800, recentTurns: 4 }).diagnostics?.dropped || []) { const n = x.name || x; trimmedDropped[n] = (trimmedDropped[n] || 0) + 1; }
        const { context } = turnBlock(chat, u, content, { budget: 1400, rulesBudget: 800, recentTurns: 4 });
        const d = context.diagnostics || {};
        tokens.push(context.tokens);
        if (d.overflow) overflow++;
        for (const x of d.delivered || []) { delivered[x.name] = (delivered[x.name] || 0) + 1; tokSum[x.name] = (tokSum[x.name] || 0) + (x.tokens || 0); }
        for (const x of d.dropped || []) { const n = x.name || x; dropped[n] = (dropped[n] || 0) + 1; }
    }
    tokens.sort((a, b) => a - b);
    out.push({ chat: path.basename(path.dirname(file)) + '/' + path.basename(file), messages: chat.length, turns: users.length, tokens_median: tokens[Math.floor((tokens.length - 1) / 2)], tokens_max: tokens.at(-1), overflow_turns: overflow, dropped, dropped_with_small_crowd: trimmedDropped, delivered , tokens_avg_per_turn: Object.fromEntries(Object.entries(tokSum).map(([k, v]) => [k, Math.round(v / Math.max(1, users.length))]).sort((x, y) => y[1] - x[1]))});
}
if (args.json) fs.writeFileSync(args.json, JSON.stringify(out, null, 1));
for (const r of out) console.log(`${r.chat} (${r.messages} msgs, ${r.turns} turns) tokens median ${r.tokens_median} max ${r.tokens_max} overflow ${r.overflow_turns} dropped ${JSON.stringify(r.dropped)} | small crowd ${JSON.stringify(r.dropped_with_small_crowd)}`);
