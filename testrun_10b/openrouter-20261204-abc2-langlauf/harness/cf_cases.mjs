// A / C-offen / C-modified comparison: the turns where the three policies book differently on identical model answers
// (counterfactual3.mjs output), as cases for a judge – the player's message, the narrator's reply, X's arrivals with their
// evidence (narrated: verbatim in the reply), the place records involved, and the three outcomes, with neutral labels
// (P1/P2/P3 in a shuffled order per case, so the judge cannot tell the policies apart).
//   node cf_cases.mjs <engine root> <counterfactual json> [...]  > cases.json   (also writes cases_key.json beside it: label → policy)
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { pathToFileURL } from 'node:url';

const [engine, ...files] = process.argv.slice(2);
const { foldChat } = await import(pathToFileURL(path.join(engine, 'src', 'host.js')).href);
const runsRoot = '/tmp/claude-0/-home-user-Claude-AI-RPG-Game/82cc645d-d76d-5ca7-ab0a-a11fdc79e17d/scratchpad/abc2/runs';
const cases = [], key = {};
for (const f of files) for (const run of JSON.parse(fs.readFileSync(f, 'utf8'))) {
    const dir = path.join(runsRoot, run.run);
    const chat = fs.readFileSync(path.join(dir, 'chat.jsonl'), 'utf8').split('\n').filter(Boolean).map((l) => JSON.parse(l)).filter((m) => !m.chat_metadata);
    for (const t of run.turns.filter((x) => x.differs && !x.error)) {
        let n = 0, u = -1;
        for (let i = 0; i < chat.length; i++) if (chat[i].is_user && ++n === t.turn) { u = i; break; }
        const before = foldChat(chat.slice(0, u)).state;
        const placeOf = (id) => { const p = before.places?.[id]; if (!p) return { id, known_before: false }; const chain = []; for (let q = p, k = 0; q && k < 5; q = before.places[q.parent], k++) chain.push(q.name); return { id, known_before: true, name: p.name, kind: p.kind, chain: chain.join(' < '), reported: (p.reports || []).map((r) => r.where) }; };
        const ids = new Set([before.scene.at, t.strict.at, t.open.at, t.checked.at, ...t.arrivals.map((a) => (typeof a.at === 'string' ? a.at : null)).filter(Boolean)]);
        const order = ['strict', 'open', 'checked'];
        for (let i = order.length - 1; i > 0; i--) { const j = crypto.randomInt(i + 1); [order[i], order[j]] = [order[j], order[i]]; }
        const id = `case-${cases.length + 1}`;
        key[id] = { run: run.run, turn: t.turn, ...Object.fromEntries(order.map((p, i) => [`P${i + 1}`, p])) };
        cases.push({
            case: id, player: chat[u].mes, reply: chat[u + 1]?.mes || '',
            where_before: placeOf(before.scene.at), arrivals: t.arrivals,
            places: [...ids].map(placeOf),
            outcomes: Object.fromEntries(order.map((p, i) => [`P${i + 1}`, { ends_at: t[p].at, refused_arrivals: t[p].refused, created: t[p].created }])),
        });
    }
}
const out = files[0].replace(/\.json$/, '');
fs.writeFileSync(`${out}_cases_key.json`, JSON.stringify(key, null, 1));
console.log(JSON.stringify(cases, null, 1));
