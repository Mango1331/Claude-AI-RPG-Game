// Checks the World Info block SillyTavern really sent against tools/wi_sim.mjs, for the narrator requests a mock smoke
// recorded (tools/st_live/run_c.mjs with AVERETH_LOREBOOK_DUMP=1 writes narrator_prompts.json into its sandbox output).
// For every request: the World Info message (preset "Avereth Narrator V4": the system message right before the narrator
// contract) must be exactly the activated entries' contents, joined by '\n' in SillyTavern's insertion order, and the
// entries must be the ones the simulator activates on the same chat (the request's chat messages as "Name: text", depth 2)
// with the Lore Bridge read back from the engine header (realm and place; a site's town is added when the lorebook knows
// it). No model is called; nothing is written.
// Usage: node tools/lorebook_st_check.mjs <narrator_prompts.json> [lorebook=lorebook/Avereth_World_Lore_v0.15.json]
//          [--budget 1800] [--depth 2] [--user Alaric] [--char "Avereth V4"]
import { readFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { lorebookEntries, activate, matchKey } from './wi_sim.mjs';

const ROOT = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const args = process.argv.slice(2);
const opt = (f, d) => { const i = args.indexOf(f); if (i < 0) return d; const v = args[i + 1]; args.splice(i, 2); return v; };
const budget = Number(opt('--budget', 1800));
const depth = Number(opt('--depth', 2));
const USER = opt('--user', 'Alaric');
const CHAR = opt('--char', 'Avereth V4');
const [dumpPath, bookPath = 'lorebook/Avereth_World_Lore_v0.15.json'] = args;
if (!dumpPath) { console.error('usage: node tools/lorebook_st_check.mjs <narrator_prompts.json> [lorebook.json]'); process.exit(2); }
const entries = lorebookEntries(JSON.parse(readFileSync(path.resolve(ROOT, bookPath), 'utf8')));
const requests = JSON.parse(readFileSync(path.resolve(dumpPath), 'utf8'));
const CONTRACT = /^AVERETH RPG — SANDBOX NARRATOR CONTRACT/;
const ENGINE = /^\[AVERETH ENGINE/;
// the names the Lore Bridge can send: every realm and city key of the lorebook (REALM / LOCATION SEED entries)
const bridgeNames = entries.filter((e) => /^(REALM|LOCATION SEED) — /.test(e.comment)).flatMap((e) => e.key);

let exact = 0; let same = 0; const rows = [];
for (const [n, req] of requests.entries()) {
    const msgs = req.messages || [];
    const c = msgs.findIndex((m) => CONTRACT.test(String(m.content)));
    const wi = c > 0 && msgs[c - 1].role === 'system' && !/^AVERETH NARRATOR — STYLE/.test(msgs[c - 1].content) ? String(msgs[c - 1].content) : '';
    // the chat as SillyTavern scanned it: the user and assistant messages between the card and the engine block
    const e = msgs.findIndex((m) => ENGINE.test(String(m.content)));
    const chat = msgs.slice(c + 1, e < 0 ? undefined : e).filter((m) => m.role === 'user' || m.role === 'assistant')
        .map((m) => ({ name: m.role === 'user' ? USER : CHAR, mes: String(m.content), is_system: false }));
    // the Lore Bridge from the engine header ("Day N, hh:mm (...) | Place, Realm | mode: ..."): realm, then place
    const header = e >= 0 ? String(msgs[e].content).split('\n')[1] || '' : '';
    const where = header.split(' | ')[1] || '';
    const bridge = bridgeNames.filter((k) => matchKey(where, k));
    const sim = activate(entries, chat, { depth, budget, inject: [[...bridge, where].join('\n')] });
    const seen = entries.filter((x) => wi.includes(x.content));
    const order = seen.slice().sort((a, b) => wi.indexOf(a.content) - wi.indexOf(b.content));
    const rebuilt = order.map((x) => x.content).join('\n');
    const isExact = rebuilt === wi;
    const simSet = sim.kept.map((x) => x.e.uid).sort((a, b) => a - b).join(',');
    const seenSet = seen.map((x) => x.uid).sort((a, b) => a - b).join(',');
    if (isExact) exact += 1;
    if (simSet === seenSet && sim.before === wi) same += 1;
    rows.push({ n: n + 1, lastUser: String(req.lastUser || '').slice(-60), where, sent: order.map((x) => x.comment), exact: isExact, simulated: simSet === seenSet && sim.before === wi, ...(simSet === seenSet ? {} : { simOnly: sim.kept.filter((x) => !seen.includes(x.e)).map((x) => x.e.comment), sentOnly: seen.filter((x) => !sim.kept.some((k) => k.e === x)).map((x) => x.comment) }) });
}
for (const r of rows) console.log(`${String(r.n).padStart(3)} ${r.exact ? 'block ok ' : 'BLOCK?   '} ${r.simulated ? 'sim ok ' : 'SIM DIFF'} [${r.where}] ${r.sent.map((s) => s.replace(/^[A-Z ]+— /, '')).join('; ')}${r.simOnly ? ` | sim only: ${r.simOnly.join('; ')} | sent only: ${r.sentOnly.join('; ')}` : ''}  ← ${r.lastUser}`);
console.log(`\n${requests.length} narrator requests: World Info block rebuilt from lorebook entries ${exact}/${requests.length}; identical to tools/wi_sim.mjs ${same}/${requests.length}`);
process.exit(exact === requests.length ? 0 : 1);
