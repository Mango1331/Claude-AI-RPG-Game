// Handel 11 §8, V2/V3: Erzähler (O3–O5) und Extractor (O6–O7) auf dem Produktpfad des aktuellen Builds.
//   V2: je Szene ein Planner-Aufruf (Produktpfad prepareGenerationAsync), dann der Erzähler mit derselben Anfrage n-mal:
//       Preset "Avereth Narrator V4" (Stil zuerst, Ausgabevertrag zuletzt), Karte = Erzählervertrag v4, Lore über die
//       World-Info-Nachbildung (tools/wi_sim.mjs) mit den Lore-Schlüsseln der Engine, Verlauf, Engine-Block in Tiefe 0.
//   V3: der Extractor (runExtraction) auf jeder V2-Antwort (O6) und auf 10 Erstkontakten und 2 Unikatszenen (O7).
// Modell und Route wie im Produkt (run.mjs complete). Sollwerte: v23_scenes.json, vor dem Lauf festgelegt.
//   node tools/trade_compare/v23.mjs --dry | --run [--limit-usd 0.45] [--jobs 3] [--only id,id]
import fs from 'node:fs';
import path from 'node:path';
import { ENG, OUT, content, prefixOf, chatOf, input, readJson } from './lib.mjs';
import { complete } from './run.mjs';

const { prepareGenerationAsync, processReplyAny, runExtraction } = await import(ENG + '/src/v4/runtime.js');
const { foldChat, rec } = await import(ENG + '/src/host.js');
const { tradeDraft, counterOffers } = await import(ENG + '/src/trade_input.js');
const { actionPrefix } = await import(ENG + '/src/action_input.js');
const { shopChat, party } = await import(ENG + '/tests/v4/counter_fixture.js');
const { activate, loadLorebook, lorebookEntries } = await import(ENG + '/tools/wi_sim.mjs');

const HERE = path.dirname(new URL(import.meta.url).pathname);
const args = process.argv.slice(2);
const opt = (k, d) => { const i = args.indexOf(k); return i >= 0 ? args[i + 1] : d; };
const SCENES = readJson(path.join(HERE, 'v23_scenes.json'));
const FILE = path.join(OUT, 'v23_results.jsonl');

// ------------------------------------------------------------------------------------------------ narrator request
const preset = JSON.parse(fs.readFileSync(path.join(ENG, 'presets', 'Avereth Narrator V4.json'), 'utf8'));
const promptOf = (id) => preset.prompts.find((p) => p.identifier === id)?.content || '';
const STYLE = promptOf('main'), OUTPUT = promptOf('jailbreak');
const CONTRACT = fs.readFileSync(path.join(ENG, 'content', 'narrator', 'Avereth_Narrator_Contract_v4.txt'), 'utf8');
const LORE = lorebookEntries(loadLorebook(path.join(ENG, 'lorebook', 'Avereth_World_Lore_v0.15.json')));
const PERSONA = 'Alaric, the player character: a young adventurer newly registered with the Adventurers\' Guild.';
const macro = (t) => String(t).replaceAll('{{user}}', 'Alaric').replaceAll('{{char}}', 'Avereth');
const strip = (t) => String(t).replace(/<avereth>[\s\S]*?<\/avereth>/g, '').trim();
const HISTORY = 16;

export function narratorMessages(chat, ctx) {
    const visible = chat.filter((m) => !m.is_system && String(m.mes || '').trim());
    const wi = activate(LORE, visible.map((m) => ({ name: m.is_user ? 'Alaric' : 'Avereth', mes: strip(m.mes) })), { inject: [(ctx.loreKeys || []).join('\n')] });
    const sys = (content) => ({ role: 'system', content: macro(content) });
    return [
        sys(STYLE), ...(wi.before ? [sys(wi.before)] : []), sys(CONTRACT), ...(wi.after ? [sys(wi.after)] : []), sys(PERSONA),
        ...visible.slice(-HISTORY).map((m) => ({ role: m.is_user ? 'user' : 'assistant', content: strip(m.mes) })),
        sys(ctx.context.text), sys(OUTPUT),
    ];
}

// ------------------------------------------------------------------------------------------------ scenes
const quiet = structuredClone(content);
quiet.rules.pulse.force = { open: false, kind: 'life' }; // no world pulse in a test scene (as the fixture's click)
const BUYER = 'npc.buyer';
function market() {
    const chat = shopChat(content);
    const at = foldChat(chat).state.scene.at;
    rec(chat.at(-1)).events.push({ t: 'entity.created', d: { entity: { id: BUYER, name: 'Brann', kind: 'npc', status: 'alive', descriptors: ['merchant'], location: 'loc.ashbridge', at, template: 'commoner' } } },
        { t: 'scene.entered', d: { id: BUYER, band: 'SHORT' } },
        { t: 'fact.asserted', d: { fact: { id: 'f.buyer', s: BUYER, p: 'occupation', o: 'hide buyer', visibility: 'public', since: { turn: 3, minute: 540 } } } });
    return chat;
}
/** A click at the counter's first sale line (as the HUD sends it, direct): local booking with its receipt. */
async function click(chat, units = 2) {
    const s = foldChat(chat).state;
    const o = counterOffers(s, content, party).find((x) => !x.bid);
    const d = tradeDraft(s, content, { kind: 'trade.accept', party, offer: o.id, rows: [{ id: o.lines[0].id, units }] });
    if (!d.routine) throw new Error(`click: ${d.reason}`);
    const a = { v: 1, id: `i${chat.length}`, revision: 1, selection: { id: `s${chat.length}`, ...d.selection }, mode: 'hud_roleplay', base_revision: actionPrefix(chat), text: d.label, label: d.label, tradeRoutine: true };
    chat.push({ is_user: true, mes: a.text, extra: { avereth_action_input: a } });
    const r = await prepareGenerationAsync(chat, quiet, { llm: async () => { throw new Error('no model for a click'); } });
    if (r.action !== 'panels') throw new Error(`click: ${r.action}`);
    chat[r.index].is_system = true;
    chat.push({ name: 'Avereth System', is_user: false, is_system: true, mes: r.panels.join('\n\n'), extra: { type: 'comment', avereth_panel: true } });
}
async function baseChat(base) {
    if (base === 'shop') return shopChat(content);
    if (base === 'market') return market();
    if (base === 'market+click') { const c = market(); await click(c); return c; }
    const [run, i] = base.split('#');
    return structuredClone(prefixOf(run, Number(i)));
}

/** The player's turn on the product path; plan calls go to the model (or a script for --dry). */
async function playerTurn(scene, planner) {
    const chat = await baseChat(scene.base);
    chat.push(input(scene.text));
    const asked = [];
    const llm = async (req) => {
        if (!/^plan/.test(req.purpose)) return null;
        const a = await planner(req);
        asked.push({ purpose: req.purpose, content: a.content, usage: a.usage ?? null });
        return a;
    };
    const ctx = await prepareGenerationAsync(chat, quiet, { type: 'normal', settings: { planner: true }, llm });
    return { chat, ctx, asked };
}

/** The extractor on a reply (product path): the reply appended, then runExtraction; extract calls go to the model. */
async function extractOn(chat, reply, tag, extractor) {
    const c = structuredClone(chat);
    c.push({ is_user: false, name: 'Avereth', mes: reply, extra: {} });
    const id = c.length - 1;
    const p = processReplyAny(c, id, quiet, {});
    const asked = [];
    await runExtraction(c, id, quiet, async (req) => {
        if (!/^extract/.test(req.purpose)) return null;
        const a = await extractor(req, `${tag}:${req.purpose}`);
        asked.push({ purpose: req.purpose, content: a.content, usage: a.usage ?? null });
        return a;
    });
    const s = foldChat(c).state;
    const r = rec(c[id]) || {};
    return { asked, process: p?.extract ?? null, state: s, events: r.events || [], system: r.system || null, rejected: r.rejected || null };
}

/** What V3 needs of the state after an extraction: open lines with prices, told, persons with their trade. */
function worldView(s, before) {
    const lines = Object.values(s.offers || {}).filter((o) => o.status === 'open')
        .flatMap((o) => (o.lines || []).map((l) => ({ offer: o.id, line: l.id, seller: o.seller, bid: !!o.bid, what: l.what, qty: l.qty ?? 1, price_gold: l.price_gold, src: l.src ?? null, key: l.key ?? null, isNew: !before?.offers?.[o.id] })));
    const persons = Object.values(s.entities || {}).filter((e) => e.kind === 'npc' && !before?.entities?.[e.id])
        .map((e) => ({ id: e.id, name: e.name ?? null, trade: e.trade ?? null, descriptors: e.descriptors || [] }));
    return { lines, told: s.told || [], persons, gold: s.entities?.pc?.sheet?.gold ?? null };
}

// ------------------------------------------------------------------------------------------------ run
const scriptPlan = async () => ({ content: JSON.stringify({ commands: [] }) });
const modelPlan = (tag) => async (req) => complete(req.messages, { temperature: req.temperature, maxTokens: req.maxTokens, tag: `${tag}:${req.purpose}` });
const modelExtract = async (req, tag) => complete(req.messages, { temperature: req.temperature, maxTokens: req.maxTokens, tag });
const NARRATOR = { temperature: Number(preset.temperature ?? 0.9), maxTokens: Number(preset.openai_max_tokens ?? 4096) };

function done() {
    if (!fs.existsSync(FILE)) return new Map();
    return new Map(fs.readFileSync(FILE, 'utf8').trim().split('\n').filter(Boolean).map((l) => JSON.parse(l)).filter((x) => !x.error).map((x) => [x.key, x]));
}
const save = (x) => fs.appendFileSync(FILE, JSON.stringify(x) + '\n');

async function dry() {
    for (const sc of SCENES.v2) {
        const { ctx } = await playerTurn(sc, scriptPlan);
        const chat = (await playerTurn(sc, scriptPlan)).chat;
        const msgs = narratorMessages(chat, ctx);
        const chars = msgs.reduce((a, m) => a + m.content.length, 0);
        console.log(`\n===== ${sc.id} (${sc.o}, ×${sc.reps}) · action ${ctx.action} · narrator request ${msgs.length} messages, ${chars} chars`);
        console.log(String(ctx.context?.text || "").slice(0, Number(opt("--chars", "2500"))));
    }
    for (const fc of SCENES.v3) {
        const chat = fc.base ? await baseChat(fc.base) : null;
        console.log(`\n----- ${fc.id} (${fc.o}) base ${fc.base || fc.at}: ${fc.reply ? fc.reply.slice(0, 120) : String(chatOf(fc.at.split('#')[0])[Number(fc.at.split('#')[1])].mes).slice(0, 120)}`);
    }
}

async function run() {
    const have = done();
    const only = opt('--only', null)?.split(',');
    const jobs = Number(opt('--jobs', '3'));
    const tasks = [];
    // V2 + V3 (O6): one player turn per scene, then reps × (narrator, extractor)
    for (const sc of SCENES.v2) {
        if (only && !only.includes(sc.id)) continue;
        tasks.push(async () => {
            const turnKey = `turn:${sc.id}`;
            let turn = have.get(turnKey);
            const live = await playerTurn(sc, turn ? async () => ({ content: turn.asked.find((a) => a.purpose === 'plan')?.content ?? '{"commands":[]}' }) : modelPlan(`V2:${sc.id}`));
            // a stored turn keeps its plan; its context is the current build's (saved again when it changed)
            if (!turn || turn.context !== (live.ctx.context?.text ?? null)) {
                turn = { key: turnKey, id: sc.id, action: live.ctx.action, asked: turn ? turn.asked : live.asked, context: live.ctx.context?.text ?? null, panels: live.ctx.panels ?? null };
                save(turn); have.set(turnKey, turn);
            }
            if (live.ctx.action !== 'context') { console.log(`${sc.id}: ${live.ctx.action} (no narrator turn)`); return; }
            if (args.includes('--turns-only')) return;
            const messages = narratorMessages(live.chat, live.ctx);
            const before = foldChat(live.chat).state;
            for (let k = 1; k <= sc.reps; k++) {
                const key = `v2:${sc.id}:${k}`;
                if (have.has(key)) continue;
                try {
                    const a = await complete(messages, { ...NARRATOR, tag: `V2:${sc.id}:${k}` });
                    const x = await extractOn(live.chat, a.content ?? '', `V3:${sc.id}:${k}`, modelExtract);
                    save({ key, id: sc.id, o: sc.o, rep: k, reply: a.content, finish: a.finish_reason, usage: a.usage, extract: x.asked, process: x.process, world: worldView(x.state, before), system: x.system, rejected: x.rejected });
                } catch (e) { save({ key, id: sc.id, rep: k, error: String(e.message || e) }); if (e.code === 'CAP') throw e; }
            }
        });
    }
    // V3 (O7): first contacts and unique items, the extractor once each
    for (const fc of args.includes('--turns-only') ? [] : SCENES.v3) {
        if (only && !only.includes(fc.id)) continue;
        const key = `v3:${fc.id}`;
        if (have.has(key)) continue;
        tasks.push(async () => {
            try {
                let chat, reply;
                if (fc.at) { const [r, i] = fc.at.split('#'); chat = structuredClone(prefixOf(r, Number(i))); reply = String(chatOf(r)[Number(i)].mes); }
                else { chat = await baseChat(fc.base); chat.push(input(fc.player)); await prepareGenerationAsync(chat, quiet, { type: 'normal', settings: { planner: true }, llm: scriptPlan }); reply = fc.reply; }
                // the reply's own turn: the user message before it was read as recorded (its record stays), the reply is new
                const before = foldChat(chat).state;
                const x = await extractOn(chat, reply, `V3:${fc.id}`, modelExtract);
                save({ key, id: fc.id, o: fc.o, extract: x.asked, process: x.process, world: worldView(x.state, before), system: x.system, rejected: x.rejected });
            } catch (e) { save({ key, id: fc.id, error: String(e.message || e) }); if (e.code === 'CAP') throw e; }
        });
    }
    let next = 0;
    const worker = async () => { while (next < tasks.length) { const t = tasks[next++]; try { await t(); } catch (e) { if (e.code === 'CAP') { console.log('CAP', e.message); next = tasks.length; } else console.log('ERR', e.message); } } };
    await Promise.all(Array.from({ length: jobs }, worker));
    console.log('done', JSON.parse(fs.readFileSync(path.join(OUT, 'spent.json'), 'utf8')));
}

/** --replay: the V3 extractions again on the current build from their recorded answers, no model call (a product correction
 *  after the run, such as the person trade of Stufe 1.1, is evaluated on the same answers); appended as `replayed`, the
 *  evaluator reads the last record per key. */
async function replay() {
    const have = done();
    for (const fc of SCENES.v3) {
        const r = have.get(`v3:${fc.id}`);
        if (!r) continue;
        let chat, reply;
        if (fc.at) { const [run_, i] = fc.at.split('#'); chat = structuredClone(prefixOf(run_, Number(i))); reply = String(chatOf(run_)[Number(i)].mes); }
        else { chat = await baseChat(fc.base); chat.push(input(fc.player)); await prepareGenerationAsync(chat, quiet, { type: 'normal', settings: { planner: true }, llm: scriptPlan }); reply = fc.reply; }
        const before = foldChat(chat).state;
        const answers = r.extract.slice();
        const x = await extractOn(chat, reply, `replay:${fc.id}`, async (req) => {
            const a = answers.shift();
            if (!a || a.purpose !== req.purpose) throw new Error(`${fc.id}: no recorded answer for ${req.purpose}`);
            return { content: a.content, usage: a.usage };
        });
        save({ ...r, replayed: true, process: x.process, world: worldView(x.state, before), system: x.system, rejected: x.rejected });
        console.log(fc.id, 'replayed', x.state && worldView(x.state, before).persons.map((p) => `${p.id}:${p.trade}`).join(' '));
    }
}

if (import.meta.url === `file://${process.argv[1]}`) await (args.includes('--dry') ? dry() : args.includes('--replay') ? replay() : run());
