// F5 (Fachplan F, Kontextmatrix): Kontextverdraengung auf .279 messen, wie kontext_verdraengung.mjs (Forschung F),
// zusaetzlich die .278-Diagnose diagnostics.social (KNOWN PEOPLE: Anteil, Eintraege, verworfene Personen) und
// die Groesse der Abschnitte quests / companions / party / npc_compact.
//   node f5_kontext279.mjs --engine <avereth-engine> --chats a.jsonl,b.jsonl [--k 30] [--json out.json]
// Liest nur: Engine-Module und Chats. Schreibt nur die JSON-Ausgabe.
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
const inc = (o, k, n = 1) => { o[k] = (o[k] || 0) + n; };
for (const file of String(args.chats).split(',')) {
    const chat = fs.readFileSync(file, 'utf8').split('\n').filter(Boolean).slice(1).map((l) => JSON.parse(l));
    const users = chat.map((m, i) => (m.is_user && m.extra?.avereth?.events?.length ? i : -1)).filter((i) => i > 0).slice(-K);
    const delivered = {}, dropped = {}, tokens = [], trimmedDropped = {}, tokSum = {}, priority0 = [];
    const social = { turns_with_continuity: 0, allowance_zero: 0, entries_kept: 0, entries_dropped: 0, turns_all_dropped: 0, turns_some_dropped: 0, allowance_sum: 0 };
    const smallSocial = { turns_with_continuity: 0, allowance_zero: 0, entries_kept: 0, entries_dropped: 0, turns_all_dropped: 0 };
    let overflow = 0, overflowSmall = 0;
    for (const u of users) {
        const st = structuredClone(foldChat(chat, u + 1).state), party = Object.keys(st.party?.members || {});
        st.scene.present = [...new Set(['pc', ...st.scene.present.filter((id) => party.includes(id)).slice(0, 1), ...st.scene.present.filter((id) => id !== 'pc' && !party.includes(id)).slice(0, 1)])];
        const small = turnContext(st, content, { input: chat[u].mes, budget: 1400, rulesBudget: 800, recentTurns: 4 }).diagnostics || {};
        for (const x of small.dropped || []) inc(trimmedDropped, x.name || x);
        if (small.overflow) overflowSmall++;
        const ss = small.social;
        if (ss && (ss.entries.length || ss.dropped.length)) {
            smallSocial.turns_with_continuity++;
            if (!ss.allowance) smallSocial.allowance_zero++;
            smallSocial.entries_kept += ss.entries.length; smallSocial.entries_dropped += ss.dropped.length;
            if (!ss.entries.length) smallSocial.turns_all_dropped++;
        }
        const { context } = turnBlock(chat, u, content, { budget: 1400, rulesBudget: 800, recentTurns: 4 });
        const d = context.diagnostics || {};
        tokens.push(context.tokens);
        if (d.overflow) overflow++;
        for (const x of d.delivered || []) { inc(delivered, x.name); inc(tokSum, x.name, x.tokens || 0); }
        for (const x of d.dropped || []) inc(dropped, x.name || x);
        priority0.push(d.budgetedTokens ?? null);
        const s = d.social;
        if (s && (s.entries.length || s.dropped.length)) {
            social.turns_with_continuity++;
            if (!s.allowance) social.allowance_zero++;
            social.allowance_sum += s.allowance;
            social.entries_kept += s.entries.length; social.entries_dropped += s.dropped.length;
            if (!s.entries.length) social.turns_all_dropped++;
            else if (s.dropped.length) social.turns_some_dropped++;
        }
    }
    tokens.sort((a, b) => a - b);
    out.push({ chat: path.basename(path.dirname(file)) + '/' + path.basename(file), engine: ENGINE, messages: chat.length, turns: users.length,
        tokens_median: tokens[Math.floor((tokens.length - 1) / 2)], tokens_max: tokens.at(-1), overflow_turns: overflow, overflow_turns_small: overflowSmall,
        dropped, dropped_with_small_crowd: trimmedDropped, delivered, social, social_small_crowd: smallSocial,
        tokens_avg_per_turn: Object.fromEntries(Object.entries(tokSum).map(([k, v]) => [k, Math.round(v / Math.max(1, users.length))]).sort((x, y) => y[1] - x[1])) });
    const r = out.at(-1);
    console.log(`${r.chat} (${r.messages} msgs, ${r.turns} turns) median ${r.tokens_median} max ${r.tokens_max} overflow ${r.overflow_turns} dropped ${JSON.stringify(r.dropped)} | small ${JSON.stringify(r.dropped_with_small_crowd)} | social ${JSON.stringify(r.social)} | small social ${JSON.stringify(r.social_small_crowd)}`);
}
if (args.json) fs.writeFileSync(args.json, JSON.stringify(out, null, 1));
