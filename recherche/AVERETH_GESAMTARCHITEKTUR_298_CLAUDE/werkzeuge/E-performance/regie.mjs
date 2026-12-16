// Forschung F · Kampagnenregie: plays long synthetic campaigns through the REAL product runtime (.277, cd5a9536)
// the way index.js does (player message -> prepareGenerationAsync -> narrator reply -> processReplyAny -> runExtraction),
// with scripted model answers chosen from the folded state by a profile. No provider, no network, nothing written into
// the product. Reproducible: same --engine, --profile, --seed and --messages give the same chat.
//
//   node kampagnen_regie.mjs --engine <checkout>/avereth-engine --profile mixed --messages 1000 --seed 1 \
//        --checkpoints 100,300,500,1000 --out <dir> [--corpus <repo-root>]
//
// Output: <dir>/<profile>_<seed>/chat_<n>.jsonl at every checkpoint (ST chat format: metadata line + messages),
// calls.jsonl (prompt sizes of every scripted model call), turns.jsonl (one line per turn: scene, outcome, rejections,
// folds/fold ms, wall ms), summary.json.
import fs from 'node:fs';
import path from 'node:path';
import { performance } from 'node:perf_hooks';

const args = Object.fromEntries(process.argv.slice(2).reduce((a, x, i, all) => (x.startsWith('--') ? [...a, [x.slice(2), all[i + 1] && !all[i + 1].startsWith('--') ? all[i + 1] : true]] : a), []));
const ENGINE = path.resolve(args.engine || '.');
const PROFILE = args.profile || 'mixed';
const SEED = Number(args.seed || 1);
const TARGET = Number(args.messages || 300);
const CHECKS = String(args.checkpoints || '100,300').split(',').map(Number).filter((n) => n <= TARGET);
const OUT = path.resolve(args.out || './out', `${PROFILE}_${SEED}`);
const CORPUS = args.corpus ? path.resolve(args.corpus) : null;
fs.mkdirSync(OUT, { recursive: true });

const imp = (p) => import(path.join(ENGINE, p));
const { ensureCampaign, foldChat, rec, foldStats } = await imp('src/host.js');
const { prepareGenerationAsync, processReplyAny, runExtraction } = await imp('src/v4/runtime.js');
const { loadContentPack } = await imp('src/content.js');
const { toJsonLines } = await imp('tools/extract_adapter.mjs');
const content = await loadContentPack(async (name) => JSON.parse(fs.readFileSync(path.join(ENGINE, 'content', name), 'utf8')));

// ------------------------------------------------------------------------------------------- deterministic chance
let rs = (SEED * 2654435761) >>> 0 || 1;
const rnd = () => { rs ^= rs << 13; rs >>>= 0; rs ^= rs >>> 17; rs ^= rs << 5; rs >>>= 0; return rs / 4294967296; };
const pick = (a) => a[Math.floor(rnd() * a.length)];
const chance = (p) => rnd() < p;
const weighted = (w) => { const t = Object.values(w).reduce((a, b) => a + b, 0); let x = rnd() * t; for (const [k, v] of Object.entries(w)) { x -= v; if (x <= 0) return k; } return Object.keys(w)[0]; };

// ------------------------------------------------------------------------------------------- narration filler
// Real narrator paragraphs of the archived natural runs (testrun_10b user runs .263–.277) give the replies a realistic
// length and texture; each reply also carries the sentences the scripted fact report needs (names, places).
function loadFiller() {
    const runs = ['user-20261128-051828-263', 'user-20261128-163231-265', 'user-20261129-004725-268', 'user-20261129-173129-270', 'user-20261130-143042-276', 'user-20261130-195255-277'];
    const out = [];
    if (CORPUS) for (const r of runs) {
        const dir = path.join(CORPUS, 'testrun_10b', r);
        const walk = (d) => (fs.existsSync(d) ? fs.readdirSync(d, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? walk(path.join(d, e.name)) : e.name.endsWith('.jsonl') ? [path.join(d, e.name)] : [])) : []);
        for (const f of walk(dir)) for (const l of fs.readFileSync(f, 'utf8').split('\n').slice(1)) {
            let m; try { m = JSON.parse(l); } catch { continue; }
            if (m.is_user || m.is_system) continue;
            for (const p of String(m.mes || '').split('\n\n').map((x) => x.trim())) if (p.length >= 120 && p.length <= 700 && !p.startsWith('<') && !p.includes('`') && !/NOT ARRIVED|BLOCKED/.test(p)) out.push(p);
        }
    }
    return out.length ? [...new Set(out)] : ['The day went on around him, ordinary and unhurried: carts, voices, the smell of smoke and bread, a dog barking somewhere behind the houses. Nobody paid him more mind than a stranger is owed.'];
}
const FILLER = loadFiller();
const prose = (needed, paras = 3) => [...needed, ...Array.from({ length: paras }, () => pick(FILLER))].join('\n\n');

// ------------------------------------------------------------------------------------------- names
const FIRST = ['Maren', 'Dole', 'Tamsin', 'Oswin', 'Brenna', 'Corwin', 'Edda', 'Halvar', 'Isolde', 'Jory', 'Kesta', 'Lothar', 'Mirelle', 'Nyle', 'Orla', 'Piet', 'Quenna', 'Rurik', 'Sabine', 'Tobin', 'Ulla', 'Varn', 'Wenna', 'Yorick', 'Zelda', 'Alwin', 'Berit', 'Cael', 'Dagny', 'Eamon', 'Fenna', 'Gisli', 'Hesper', 'Ivo', 'Jutta', 'Kael', 'Lisbet', 'Magnus', 'Nell', 'Odo',
    'Agna', 'Bram', 'Cora', 'Dietl', 'Elsa', 'Folke', 'Greta', 'Hagen', 'Ilse', 'Jonas', 'Katla', 'Lenz', 'Marit', 'Niels', 'Oda', 'Pim', 'Runa', 'Sten', 'Tilde', 'Ulf', 'Vigdis', 'Wolf', 'Ysolde', 'Arne', 'Britt', 'Conn', 'Dela', 'Egil', 'Frida', 'Gorm', 'Hilde', 'Ingo', 'Jarla', 'Kolbe', 'Liv', 'Mads', 'Nora', 'Ottar', 'Pella', 'Rasmus', 'Siri', 'Torvald', 'Una', 'Viggo', 'Wilma', 'Asger', 'Bodil', 'Calla', 'Dreng', 'Embla', 'Finn', 'Gunhild', 'Hakon', 'Inga', 'Jens', 'Kari', 'Leif', 'Malin', 'Njal', 'Oline', 'Per', 'Ragna', 'Sune', 'Thyra', 'Ugo', 'Valda', 'Wigand', 'Yrsa', 'Abel', 'Bettina', 'Claes', 'Dorte', 'Erland', 'Freja', 'Gunnar', 'Helga', 'Ivar', 'Jorunn'];
const LAST = ['Merrow', 'Ashdown', 'Brook', 'Carrow', 'Dunmore', 'Ellery', 'Fenwick', 'Garrow', 'Hale', 'Ivers', 'Jarrow', 'Kell', 'Lowe', 'Marsh', 'Northby', 'Orme', 'Penn', 'Quill', 'Rook', 'Stave', 'Thorne', 'Underhill', 'Vane', 'Wexley', 'Yarrow', 'Alder', 'Birch', 'Cobb', 'Dray', 'Eske'];
const ROLES = [['innkeeper', 'innkeeper with flour on her sleeves'], ['blacksmith', 'broad-shouldered smith'], ['merchant', 'travelling cloth merchant'], ['guard', 'town guard in a quilted jack'], ['farmer', 'farmer with a mud-caked cart'], ['priest', 'priest of the road shrine'], ['hunter', 'hunter with a longbow'], ['scholar', 'ink-stained scholar'], ['woodcutter', 'wiry woodcutter'], ['herbalist', 'herbalist with a basket of roots'], ['ferryman', 'ferryman'], ['miller', 'dusty miller'], ['fisher', 'fisher mending nets'], ['carter', 'carter with two mules'], ['bard', 'travelling bard']];
const SITES = ['the old mill', 'the market square', 'the river landing', 'the shrine of the road', 'the tannery yard', 'the east watchtower', 'the stone bridge', 'the herb garden', 'the smithy', 'the ferry stage', 'the granary', 'the north gate', 'the fish market', 'the chapel', 'the stables', 'the cooper\'s yard', 'the well square', 'the lantern inn', 'the weavers\' row', 'the old quarry', 'the woodcutters\' camp', 'the hunting lodge', 'the ruined tower', 'the crossroads shrine', 'the toll house'];
const ITEMS = [['smoked eel', 2], ['bread loaf', 1], ['wool cloak', 12], ['waterskin', 3], ['rope coil', 4], ['candle bundle', 2], ['iron pot', 9], ['dried apples', 1], ['whetstone', 3], ['lantern', 8]];
const TOPICS = ['the price of grain this season', 'a wolf seen near the north road', 'a lost ring at the river', 'the Guild rumours from the capital', 'a cousin who went to the mines', 'the bridge toll', 'old songs about the border wars', 'a sick mule', 'a debt owed to a miller', 'trouble with the tannery stink', 'a strange light on the hill', 'the next market day'];
let nameN = 0;
const usedNames = new Set();
const firstRefs = new Map(); // first name -> the ref of the first person who carries it (distinct_from for namesakes)
function newName() {
    // first every first name once, then full names; a later namesake is told apart with distinct_from like the extractor does
    for (let i = 0; i < 2000; i++) {
        const f = pick(FIRST);
        const n = usedNames.size < FIRST.length && !firstRefs.has(f) ? f : `${f} ${pick(LAST)}`;
        if (!usedNames.has(n)) { usedNames.add(n); return n; }
    }
    return `Stranger ${++nameN}`;
}
const slug = (s) => String(s).toLowerCase().replace(/[^a-z0-9]+/g, '_').replace(/^_|_$/g, '');

// ------------------------------------------------------------------------------------------- profiles
// Weights of the scene kinds. All profiles share the guild start; "mixed" is the default campaign shape.
const PROFILES = {
    mixed:     { hunt: 8, sell: 3, meet: 10, talk: 16, travel: 12, local: 6, rest: 6, trade: 8, buy: 6, guild: 8, fight: 10, party: 3, give: 3, remember: 6, report: 6 },
    kampf:     { hunt: 25, meet: 4, talk: 6, travel: 6, local: 3, rest: 10, trade: 3, buy: 3, guild: 8, fight: 50, party: 3, give: 1, remember: 2, report: 1 },
    npc:       { hunt: 2, meet: 24, talk: 36, travel: 5, local: 6, rest: 4, trade: 3, buy: 2, guild: 3, fight: 3, party: 4, give: 4, remember: 12, report: 4 },
    party:     { hunt: 10, meet: 10, talk: 18, travel: 10, local: 4, rest: 8, trade: 4, buy: 3, guild: 8, fight: 18, party: 14, give: 6, remember: 6, report: 3 },
    handel:    { hunt: 14, sell: 12, meet: 8, talk: 10, travel: 8, local: 6, rest: 5, trade: 22, buy: 22, guild: 4, fight: 4, party: 2, give: 4, remember: 3, report: 3 },
    reisen:    { hunt: 4, meet: 8, talk: 10, travel: 34, local: 14, rest: 8, trade: 4, buy: 3, guild: 4, fight: 6, party: 2, give: 1, remember: 4, report: 10 },
    quest:     { hunt: 30, meet: 6, talk: 10, travel: 12, local: 4, rest: 8, trade: 3, buy: 3, guild: 26, fight: 18, party: 3, give: 1, remember: 3, report: 3 },
    gegenstaende: { hunt: 12, sell: 6, meet: 6, talk: 8, travel: 8, local: 6, rest: 5, trade: 16, buy: 20, guild: 6, fight: 8, party: 2, give: 14, remember: 3, report: 2 },
    erinnerung: { hunt: 2, meet: 12, talk: 30, travel: 6, local: 4, rest: 4, trade: 3, buy: 2, guild: 3, fight: 3, party: 3, give: 3, remember: 30, report: 3 },
};
const W = PROFILES[PROFILE];
if (!W) throw new Error(`unknown profile ${PROFILE}: ${Object.keys(PROFILES).join(', ')}`);

// ------------------------------------------------------------------------------------------- chat + scripted model
const GREETING = 'SYSTEM INITIALIZATION COMPLETE\n`Location: Public roadside verge outside Ashbridge, Duskreach`';
const chat = [{ name: 'Avereth', is_user: false, is_system: false, send_date: 'synthetic', mes: GREETING, extra: {}, swipes: [GREETING], swipe_id: 0, swipe_info: [{ send_date: 'synthetic', extra: {} }] }];
ensureCampaign(chat, content, { seed: SEED, runtime: 'v4', planner: true });
// written line by line (appendFileSync): the generator never yields to the event loop, a stream would only flush at exit
const appender = (file) => { fs.writeFileSync(file, ''); return { write: (line) => fs.appendFileSync(file, line), end: () => {} }; };
const callsOut = appender(path.join(OUT, 'calls.jsonl'));
const turnsOut = appender(path.join(OUT, 'turns.jsonl'));
const msgChars = (ms) => (ms || []).reduce((a, m) => a + String(m.content || '').length, 0);

let script = { commands: [], extract: () => ({ expected: {}, deltas: [] }), board: null, party: 'accept' };
let turnNo = 0;
async function llm({ messages, purpose }) {
    callsOut.write(JSON.stringify({ turn: turnNo, msgs: chat.length, purpose, chars: msgChars(messages), sys: String(messages?.[0]?.content || '').length, user: msgChars(messages?.slice(1)) }) + '\n');
    if (purpose.startsWith('plan') || purpose.startsWith('interpret')) return JSON.stringify({ commands: script.commands });
    if (purpose.startsWith('extract')) return toJsonLines(JSON.stringify(script.extract(messages))) || '{"type":"nothing"}';
    if (purpose === 'board') return JSON.stringify(boardAnswer(messages));
    if (purpose.startsWith('party')) { let j = {}; try { j = JSON.parse(String(messages.at(-1)?.content || '{}')); } catch { /* none */ } return JSON.stringify({ invitation: j.invitation, who: j.who, decision: script.party }); }
    return null;
}

// Board generator: answers in the real generator format (User22 .277 board answer as template): Novice hunts with a
// habitat, as many as the request asks ("WRITE: n new listings").
const HUNTS = [['boar', 'boar', 'boars', 'the old quarry track'], ['giant rat', 'rat', 'rats', 'the granary cellars'], ['hill hawk', 'raptor', 'hawks', 'the sheep downs'], ['roe buck', 'deer', 'bucks', 'the orchard edge'], ['marsh rat', 'rat', 'rats', 'the reedbeds at the eel-weirs'], ['moor stag', 'deer', 'stags', 'the heather moor'], ['wild sow', 'boar', 'sows', 'the beech mast wood'], ['crow hawk', 'raptor', 'hawks', 'the stubble fields'], ['sewer rat', 'rat', 'rats', 'the tannery drains'], ['red hind', 'deer', 'hinds', 'the bracken slopes']];
let boardN = 0;
function boardAnswer(messages) {
    const user = String(messages.at(-1)?.content || '');
    const n = Math.max(1, Math.min(5, Number(/WRITE:\s*(\d+)/.exec(user)?.[1] || 4)));
    const town = /BRANCH:\s*([^,(\n]+)/.exec(user)?.[1]?.trim() || 'Ashbridge';
    const active = (/ACTIVE HUNTS[^\n]*/.exec(user)?.[0] || '') + (/ON THE BOARD ALREADY[^\n]*/.exec(user)?.[0] || '');
    const free = HUNTS.filter(([species, , unit, site]) => !active.toLowerCase().includes(species) && !active.toLowerCase().includes(unit) && !active.toLowerCase().includes(site.replace(/^the /, '')));
    const pool = free.length >= n ? free : HUNTS;
    const base = boardN; boardN += n;
    return { listings: Array.from({ length: n }, (_, i) => {
        const [species, anchor, unit, site] = pool[(base + i) % pool.length];
        const qty = 1 + ((base + i) % 3), level = 1 + ((base + i) % 2);
        const where = `${site} near ${town}`;
        return { title: `Cull the ${species}s of ${site}`, client: `Folk of ${town}`, rank: 'Novice', level, qtype: 'standard', payout_cp: 40 + 20 * qty,
            task: `Hunt and cull ${qty} ${unit} at ${where}.`, desired_end_state: `${qty} ${unit} at ${where} are dealt with.`,
            objectives: [{ verb: 'DEFEAT', what: unit, qty, unit, where, delivery: null }], proof: [],
            habitat: { species, anchor, min_level: 1, max_level: level === 1 ? 1 : 3, life_stage: 'adult', place: where } };
    }) };
}

// ------------------------------------------------------------------------------------------- turn mechanics
const state = () => foldChat(chat).state;
const metrics = { rejected: {}, scenes: {}, outcomes: {}, blocked: 0, deaths: 0 };
const bump = (o, k, n = 1) => { o[k] = (o[k] || 0) + n; };

async function player(text, commands = [], extract = () => ({ expected: {}, deltas: [] }), narr = null, { party = 'accept' } = {}) {
    turnNo += 1;
    script = { commands, extract, party };
    const msg = { name: 'Alaric', is_user: true, is_system: false, send_date: 'synthetic', mes: text, extra: {} };
    chat.push(msg);
    const f0 = foldStats(), t0 = performance.now();
    const r = await prepareGenerationAsync(chat, content, { type: 'normal', settings: { planner: true, budget: 1400, rulesBudget: 800, recentTurns: 4 }, llm });
    let narratorChars = null, x = null, id = null;
    if (r.action === 'panels') {
        chat.push({ name: 'Avereth', is_user: false, is_system: true, send_date: 'synthetic', mes: r.panels.join('\n\n'), extra: { avereth_panel: true } });
    } else if (r.action === 'context') {
        narratorChars = (r.context?.text || '').length;
        const text = typeof narr === 'function' ? narr(state()) : narr || prose([], 3);
        chat.push({ name: 'Avereth', is_user: false, is_system: false, send_date: 'synthetic', mes: text, extra: {}, swipes: [text], swipe_id: 0, swipe_info: [{ send_date: 'synthetic', extra: {} }] });
        id = chat.length - 1;
        const p = processReplyAny(chat, id, content, { narratorContext: r.context?.diagnostics });
        if (p.extract) x = await runExtraction(chat, id, content, llm);
    } else if (r.action === 'fold_blocked') metrics.blocked += 1;
    const rr = id != null ? rec(chat[id]) : null;
    for (const j of rr?.rejected || []) bump(metrics.rejected, `${j.type}:${j.rule || j.reason || j.why || ''}`.slice(0, 80));
    bump(metrics.outcomes, r.action);
    const f1 = foldStats();
    turnsOut.write(JSON.stringify({ turn: turnNo, msgs: chat.length, text: text.slice(0, 60), action: r.action, narratorBlock: narratorChars, rejected: (rr?.rejected || []).length, folds: f1.calls - f0.calls, fold_ms: +(f1.ms - f0.ms).toFixed(1), wall_ms: +(performance.now() - t0).toFixed(1) }) + '\n');
    return { r, id, rec: rr };
}

// ------------------------------------------------------------------------------------------- scenes
const here = (s) => s.scene.at;
const presentNpcs = (s) => (s.scene.present || []).filter((id) => id !== 'pc' && s.entities[id]?.kind === 'npc' && s.entities[id]?.status !== 'dead');
const knownPlaces = (s) => Object.values(s.places || {}).filter((p) => p.id !== here(s) && p.known !== 'unknown' && !p.dungeon && !/\.l\d+_s\d+$/.test(p.id));
const partyIds = (s) => Object.keys(s.party?.members || {});
const nameOf = (s, id) => s.entities[id]?.name || s.entities[id]?.label || s.entities[id]?.species || s.entities[id]?.profile?.species || String(id).replace(/^[a-z]+\./, '').replace(/_\d+$/, '').replace(/_/g, ' ');
const activeSince = (q) => (q.history || []).findLast((h) => h.status === 'active')?.turn ?? 0;
const killsFor = (s, q) => Object.values(s.entities).filter((e) => e.kind === 'creature' && e.status === 'dead' && q.hunt?.at && e.population_at === q.hunt.at && (e.created?.turn ?? 0) >= activeSince(q)).length;
const huntDone = (s, q) => q.hunt?.at && killsFor(s, q) >= ((q.objectives || [])[0]?.qty || 1);
const maxHp = (s) => s.entities.pc.sheet.hp_max || s.entities.pc.sheet.max_hp || (60 + 4 * (s.entities.pc.sheet.stats?.VIT || 5));
const attack = (s, f) => [`*I attack the ${nameOf(s, f)}.*`, [{ seq: 1, type: 'use_skill', skill: null, target: f, quote: `I attack the ${nameOf(s, f)}` }], () => ({ expected: {}, deltas: [] }), prose([`Alaric went for the ${nameOf(s, f)}.`], 1)];
const settlementOf = (s) => { let p = s.places?.[here(s)]; for (let i = 0; p && i < 6; i++) { if (['settlement', 'city', 'capital', 'town', 'village', 'seat'].includes(p.kind || p.type)) return p.id; p = s.places[p.parent]; } return s.scene.location || null; };
const realmOf = (s) => { let p = s.places?.[here(s)]; for (let i = 0; p && i < 8; i++) { if ((p.kind || p.type) === 'realm' || /^realm\./.test(p.id)) return p.id; p = s.places[p.parent]; } return 'realm.duskreach'; };
const newSite = (s, name) => ({ new: { name, kind: 'site', parent: settlementOf(s) } });
const newVillage = (s, name) => ({ new: { name, kind: 'settlement', parent: realmOf(s) } });
const offerLine = (item, cp) => ({ what: item, kind: 'goods', service: null, qty: 1, price_cp: cp, said: `${cp} copper`, effect: null, teaches: null, equipment: false, base: null, quality: null, phase: 'firm', condition: null, pricing: { basis: 'total', quote: `${cp} copper` } });

const scenes = {
    meet(s) {
        const name = newName(), [role, desc] = pick(ROLES), ref = `npc.${slug(name)}`;
        const first = name.split(' ')[0];
        const namesake = Object.values(s.entities).find((e) => e.kind === 'npc' && e.name && e.name.split(' ')[0] === first)?.id || null;
        if (!firstRefs.has(first)) firstRefs.set(first, ref);
        return ['*I nod to the ' + role + ' and introduce myself.* Good day. I am Alaric.', [], () => ({ expected: {}, deltas: [
            { seq: 1, type: 'person.new', ref, name, role, desc: [desc, `met near ${s.scene.place || 'the road'}`], armed: null, present: true, relevant: true, threat: false, at: null, band: 'SHORT', distinct_from: namesake },
            { seq: 2, type: 'learn', from: ref, who: 'pc', s: ref, p: 'name', o: name, how: 'told' },
            { seq: 3, type: 'learn', from: 'pc', who: ref, s: 'pc', p: 'name', o: 'Alaric', how: 'told' },
            { seq: 4, type: 'fact', s: ref, p: 'occupation', o: role },
            { seq: 5, type: 'memory', text: `Alaric met ${first} the ${role} and they spoke about ${pick(TOPICS)}.`, who: [ref], imp: 6 },
            { seq: 6, type: 'time', during: 'scene', evidence: 'a short exchange of names', minutes: 5 },
        ] }), prose([`"${name}," the ${role} said, "and you're welcome to the name." Alaric gave his own in return: "Alaric."`], 3)];
    },
    talk(s) {
        const ids = presentNpcs(s);
        if (!ids.length) return null;
        const ref = pick(ids), topic = pick(TOPICS), n = nameOf(s, ref);
        const ds = [{ seq: 1, type: 'fact', s: ref, p: `opinion_${slug(topic).slice(0, 24)}`, o: `${n} thinks ${topic} will sort itself out by spring` },
            { seq: 2, type: 'memory', text: `${n} told Alaric about ${topic}.`, who: [ref], imp: chance(0.2) ? 8 : 6 },
            { seq: 3, type: 'time', during: 'scene', evidence: 'they talked a while', minutes: 10 }];
        if (chance(0.25)) ds.push({ seq: 4, type: 'thread', reporter: ref, id: null, text: `${n} asked Alaric to keep an ear out about ${topic}.`, kind: 'request', status: 'open', recall_at: null, player_words: null, resolution: null, who: [ref] });
        return [`*I ask ${n} about ${topic}.*`, [], () => ({ expected: {}, deltas: ds }), prose([`${n} talked about ${topic} for a while, gesturing as the words came.`], 3)];
    },
    remember(s) {
        const ids = presentNpcs(s);
        const who = ids.length ? [pick(ids)] : [];
        return ['*I take a moment to watch the people around me and remember the day.*', [], () => ({ expected: {}, deltas: [
            { seq: 1, type: 'memory', text: `Alaric watched ${s.scene.place || 'the place'} at ${Math.floor((s.clock.minute % 1440) / 60)}h and remembered ${pick(TOPICS)}.`, who, imp: 6 },
            { seq: 2, type: 'time', during: 'scene', evidence: 'he watched for a while', minutes: 15 }] }), prose([], 3)];
    },
    local(s) {
        const site = pick(SITES);
        const known = Object.values(s.places || {}).find((p) => slug(p.name || '') === slug(site.replace(/^the /, '')) || slug(p.name || '') === slug(site));
        const to = known && known.id !== here(s) ? known.id : { new: site };
        const at = typeof to === 'string' ? to : newSite(s, site);
        const withIds = presentNpcs(s).filter((id) => partyIds(s).includes(id));
        return [`*I walk over to ${site}.*`, [{ seq: 1, type: 'go', to, quote: `I walk over to ${site}` }], () => ({ expected: { 1: { arrived: true } }, deltas: [
            { seq: 1, type: 'time', during: 'travel', evidence: 'he walked over', minutes: 15 },
            { seq: 2, type: 'arrive', evidence: null, after: null, at, forced_by: null, with: withIds.length ? withIds : null }] }),
        prose([`Alaric walked over to ${site} and stopped there.`], 3)];
    },
    travel(s) {
        const places = knownPlaces(s).filter((p) => ['city', 'capital', 'settlement', 'town', 'village', 'site'].includes(p.type || p.kind || 'site'));
        const target = places.length && chance(0.6) ? pick(places) : null;
        const name = target ? target.name : `${pick(['Hollow', 'Brack', 'Wend', 'Fallow', 'Cold', 'Thorn', 'Mill', 'Stone'])}${pick(['ford', 'hill', 'wick', 'mere', 'stead', 'brook'])} village`;
        const to = target ? target.id : { new: name };
        const at = target ? target.id : newVillage(s, name);
        const withIds = presentNpcs(s).filter((id) => partyIds(s).includes(id));
        return [`*I set off on the road to ${name}.*`, [{ seq: 1, type: 'go', to, quote: `I set off on the road to ${name}` }], () => ({ expected: { 1: { arrived: true } }, deltas: [
            { seq: 1, type: 'time', during: 'travel', evidence: 'the road took him there', minutes: 60 + Math.floor(rnd() * 50) },
            { seq: 2, type: 'arrive', evidence: null, after: null, at, forced_by: null, with: withIds.length ? withIds : null }] }),
        prose([`The road ran on for hours before ${name} came into view, and by afternoon Alaric walked into it.`], 4)];
    },
    rest(s) {
        const sh = s.entities.pc.sheet; const sleep = sh.hp < 0.8 * maxHp(s) || sh.mp < 40 || chance(0.3);
        return [sleep ? '*I find a quiet corner and sleep until morning.*' : '*I sit down and rest for an hour.*', [{ seq: 1, type: 'activity', kind: sleep ? 'sleep' : 'rest', what: null, minutes: sleep ? 480 : 60, until: null, quote: sleep ? 'sleep until morning' : 'rest for an hour' }], () => ({ expected: {}, deltas: [] }), prose([], 2)];
    },
    trade(s) {
        const ids = presentNpcs(s).filter((id) => !partyIds(s).includes(id));
        if (!ids.length) return scenes.meet(s);
        const seller = pick(ids), lines = [...new Map(Array.from({ length: 1 + Math.floor(rnd() * 3) }, () => pick(ITEMS)).map((x) => [x[0], x])).values()].map(([item, cp]) => offerLine(item, cp));
        return [`*I ask ${nameOf(s, seller)} what they have for sale.*`, [], () => ({ expected: {}, deltas: [{ seq: 1, type: 'offer', seller, lines }] }),
            prose([`${nameOf(s, seller)} laid out what there was: ${lines.map((l) => `${l.what} for ${l.price_cp} copper`).join(', ')}.`], 2)];
    },
    buy(s) {
        const offers = Object.values(s.offers || {}).filter((o) => o.status !== 'closed' && o.at === here(s) && (o.lines || []).length && (s.scene.present || []).includes(o.seller));
        if (!offers.length || (s.entities.pc.sheet.coin_cp || 0) < 15) return null;
        const o = pick(offers), l = pick(o.lines);
        return [`I'll take the ${l.what || l.item || l.name}.`, [{ seq: 1, type: 'offer.accept', offer: o.id, lines: [l.id], qty: 1, party_words: null, agreed_cp: null, price_evidence: null, quote: `I'll take the ${l.what || l.item || l.name}` }], () => ({ expected: {}, deltas: [] }), prose([`The coins changed hands and the ${l.what || l.item || l.name} was his.`], 2)];
    },
    sell(s) {
        const ids = presentNpcs(s).filter((id) => !partyIds(s).includes(id));
        const pouch = Object.values(s.objects || {}).filter((o) => o.holder === 'pc' && !o.equipped && o.kind !== 'document' && !/plate|guild/i.test(o.name || ''));
        const bids = Object.values(s.offers || {}).filter((o) => o.kind === 'bid' && o.status === 'open' && (s.scene.present || []).includes(o.buyer || o.seller));
        if (bids.length) { const b = pick(bids); return ['Deal, it is yours for that price.', [{ seq: 1, type: 'offer.accept', offer: b.id, lines: null, qty: null, party_words: null, agreed_cp: null, price_evidence: null, quote: 'Deal' }], () => ({ expected: {}, deltas: [] }), prose(['The coins changed hands.'], 2)]; }
        if (!ids.length) return scenes.meet(s);
        if (!pouch.length) return null;
        const buyer = pick(ids), o = pick(pouch), cp = 3 + Math.floor(rnd() * 12);
        return [`*I show ${nameOf(s, buyer)} the ${o.name} and ask what it is worth.*`, [], () => ({ expected: {}, deltas: [
            { seq: 1, type: 'bid', buyer, lines: [{ object: o.id, qty: 1 }], price_cp: cp, said: `${cp} copper`, phase: 'firm', condition: null, pricing: { basis: 'total', quote: `${cp} copper` } }] }),
        prose([`${nameOf(s, buyer)} turned the ${o.name} over and said: "${cp} copper for it, and not a coin more."`], 2)];
    },
    give(s) {
        const ids = presentNpcs(s);
        const pouch = Object.values(s.objects || {}).filter((o) => o.holder === 'pc' && !o.equipped && o.kind !== 'document');
        if (!ids.length || !pouch.length) return null;
        const to = pick(ids), o = pick(pouch);
        return [`*I hand ${o.name} to ${nameOf(s, to)}.*`, [{ seq: 1, type: 'give', object: o.id, qty: 1, to, quote: `I hand ${o.name} to ${nameOf(s, to)}` }], () => ({ expected: {}, deltas: [] }), prose([`${nameOf(s, to)} took ${o.name} with a nod of thanks.`], 2)];
    },
    report(s) {
        const ids = presentNpcs(s);
        if (!ids.length) return null;
        const by = pick(ids), name = `${pick(['Hollow', 'Brack', 'Wend', 'Fallow', 'Cold', 'Thorn', 'Mill', 'Stone', 'Ash', 'Elder'])}${pick(['ford', 'hill', 'wick', 'mere', 'stead', 'brook', 'combe'])}`;
        return [`*I ask ${nameOf(s, by)} about the villages nearby.*`, [], () => ({ expected: {}, deltas: [
            { seq: 1, type: 'place.reported', place: newVillage(s, name), by, how: 'told', where: 'half a day east along the road', false: null },
            { seq: 2, type: 'memory', text: `${nameOf(s, by)} told Alaric about ${name}.`, who: [by], imp: 6 }] }),
        prose([`"${name}'s a half day east," ${nameOf(s, by)} said. "Small place. Honest folk."`], 2)];
    },
    guild(s) {
        const pc = s.entities.pc;
        const atHall = /guild/.test(String(here(s))) || /Guild hall/i.test(s.scene.place || '');
        const hall = Object.values(s.places || {}).find((p) => /guild_hall/.test(p.id) && p.known !== 'unknown');
        if (!atHall) {
            if (!hall) return ['*I ask the way and walk to the Adventurers\' Guild hall.*', [{ seq: 1, type: 'go', to: { new: "Adventurers' Guild hall" }, quote: 'walk to the Adventurers\' Guild hall' }], () => ({ expected: { 1: { arrived: true } }, deltas: [{ seq: 1, type: 'time', during: 'travel', evidence: 'he walked there', minutes: 20 }, { seq: 2, type: 'arrive', evidence: null, after: null, at: newSite(s, "Adventurers' Guild hall"), forced_by: null, with: null }] }), prose(['Alaric pushed open the door of the Adventurers\' Guild hall.'], 2)];
            return ['*I walk back to the Guild hall.*', [{ seq: 1, type: 'go', to: hall.id, quote: 'I walk back to the Guild hall' }], () => ({ expected: { 1: { arrived: true } }, deltas: [{ seq: 1, type: 'time', during: 'travel', evidence: 'he walked back', minutes: 20 }, { seq: 2, type: 'arrive', evidence: null, after: null, at: hall.id, forced_by: null, with: presentNpcs(s).filter((id) => partyIds(s).includes(id)) || null }] }), prose(['The Guild hall was as busy as ever when Alaric came back in.'], 2)];
        }
        if (!s.guild?.membership) {
            if (s.offers?.['offer.registration']?.status === 'open') return ['I agree to the fee. Here are the two silver.', [{ seq: 1, type: 'offer.accept', offer: 'offer.registration', lines: null, qty: null, party_words: null, agreed_cp: null, price_evidence: null, quote: 'I agree to the fee' }], () => ({ expected: {}, deltas: [] }), prose(['The clerk took the two silver, wrote his name into the ledger and sent him to the measuring stone.'], 2)];
            return ['I would like to register with the Guild.', [{ seq: 1, type: 'guild.register', quote: 'register with the Guild' }], () => ({ expected: {}, deltas: [] }), prose(['"The fee is two silver, once," the clerk said, and waited.'], 2)];
        }
        const active = Object.values(s.quests || {}).filter((q) => q.status === 'accepted' || q.status === 'active');
        const ready = active.find((q) => q.ready || q.status === 'ready' || huntDone(s, q) || (q.objectives || []).every((o) => ['done', 'complete', 'completed'].includes(o.status)));
        if (ready) return [`I'm here to turn in ${ready.title}.`, [{ seq: 1, type: 'quest.turn_in', quest: ready.id, quote: `turn in ${ready.title}` }], () => ({ expected: {}, deltas: [] }), prose(['The clerk checked the ledger and counted out the pay.'], 2)];
        const open = Object.values(s.quests || {}).filter((q) => q.status === 'offered' || q.status === 'listed' || q.status === 'open');
        if (open.length && active.length < 2 && chance(0.6)) { const q = pick(open); return [`I'll take the contract "${q.title}".`, [{ seq: 1, type: 'quest.accept', quest: q.id, quote: `I'll take the contract` }], () => ({ expected: {}, deltas: [] }), prose(['The clerk wrote his name under the contract.'], 2)]; }
        return ['*I read the contract board.*', [{ seq: 1, type: 'board.read', rank: null, quote: 'I read the contract board' }], () => ({ expected: {}, deltas: [] }), prose(['The board was papered with slips, old and new.'], 2)];
    },
    fight(s) {
        if (s.encounter) return null;
        const sh = s.entities.pc.sheet; if (sh.hp < 0.8 * maxHp(s) || sh.mp < 40) return scenes.rest(s);
        const foes = (s.scene.present || []).filter((id) => s.entities[id]?.kind === 'creature' && s.entities[id]?.status !== 'dead');
        if (foes.length) return attack(s, pick(foes));
        const anchor = pick(['rat', 'boar', 'wolf', 'deer', 'raptor']), species = { rat: 'giant rat', boar: 'young boar', wolf: 'young wolf', deer: 'roe buck', raptor: 'hill hawk' }[anchor];
        const ref = `beast.${slug(species)}_${turnNo}`;
        const group = s.entities.pc.sheet.level >= 3 && chance(PROFILE === 'kampf' ? 0.5 : 0.25) ? 2 + (chance(0.3) ? 1 : 0) : 1;
        return [`*I keep walking and watch the undergrowth.*`, [], () => ({ expected: {}, deltas: [
            { seq: 1, type: 'creature.new', ref, species, anchor, desc: [group > 1 ? `${group} ${species}s at the edge of the trees` : `a lone ${species} at the edge of the trees`], count: group, present: true, band: 'MEDIUM', stronger: null, threat: false, population: 'independent', life_stage: ['boar', 'wolf'].includes(anchor) ? 'young' : 'adult', armed: null, across: null, bands: null, cluster: null, more: true, individual_rank: null }] }),
        prose([group > 1 ? `At the edge of the trees ${group} ${species}s lifted their heads and watched him.` : `At the edge of the trees a lone ${species} lifted its head and watched him.`], 2)];
    },
    hunt(s) {
        if (s.encounter) return null;
        const actives = Object.values(s.quests || {}).filter((x) => x.status === 'active' && x.hunt?.at && s.places[x.hunt.at]);
        if (actives.some((x) => huntDone(s, x))) return scenes.guild(s);
        const q = actives[0];
        if (!q) return scenes.guild(s);
        const site = s.places[q.hunt.at];
        if (here(s) !== site.id) {
            const withIds = presentNpcs(s).filter((id) => partyIds(s).includes(id));
            return [`*I head out to ${site.name} to hunt for the contract.*`, [{ seq: 1, type: 'go', to: site.id, quote: `I head out to ${site.name}` }], () => ({ expected: { 1: { arrived: true } }, deltas: [
                { seq: 1, type: 'time', during: 'travel', evidence: 'the walk out', minutes: 60 + Math.floor(rnd() * 40) },
                { seq: 2, type: 'arrive', evidence: null, after: null, at: site.id, forced_by: null, with: withIds.length ? withIds : null }] }),
            prose([`By midday Alaric reached ${site.name}.`], 3)];
        }
        const sh = s.entities.pc.sheet; if (sh.hp < 0.8 * maxHp(s) || sh.mp < 40) return scenes.rest(s);
        const foes = (s.scene.present || []).filter((id) => s.entities[id]?.kind === 'creature' && s.entities[id]?.status !== 'dead');
        if (foes.length) return attack(s, pick(foes));
        const pop = site.population || { species: 'boar', anchor: 'boar' };
        const ref = `prey.${slug(pop.species)}_${turnNo}`;
        return [`*I search ${site.name} for ${pop.species}.*`, [{ seq: 1, type: 'activity', kind: 'search', what: pop.species, minutes: 30, until: null, quote: `I search ${site.name} for ${pop.species}` }], () => ({ expected: {}, deltas: [
            { seq: 1, type: 'creature.new', ref, species: pop.species, anchor: pop.anchor, desc: [`a ${pop.species} in the open`], count: 1, present: true, band: 'MEDIUM', stronger: null, threat: false, population: site.id, life_stage: 'adult', armed: null, across: null, bands: null, cluster: null, more: true, individual_rank: null }] }),
        prose([`After a while of patient searching a ${pop.species} showed itself in the open.`], 2)];
    },
    party(s) {
        const ids = presentNpcs(s).filter((id) => !partyIds(s).includes(id));
        if (!ids.length || partyIds(s).length >= 3) return null;
        const who = pick(ids);
        return [`#party invite ${who}`, [], () => ({ expected: {}, deltas: [] }), null];
    },
};

// Combat rounds until the encounter ends: the deterministic V3 path, no planner; the narrator and extractor still run.
async function fightOut() {
    for (let round = 0; round < 30; round++) {
        const s = state();
        if (!s.encounter) return;
        if (s.entities.pc.status === 'dead') { metrics.deaths += 1; return; }
        const cs = Object.values(s.encounter.combatants || {});
        const foes = cs.filter((c) => c.side === 'hostile' && !c.current?.defeated && !c.current?.escaped && !c.current?.surrendered);
        if (!foes.length) { await player('*I lower my staff and catch my breath.*', [], () => ({ expected: {}, deltas: [] }), prose(['Alaric lowered his staff.'], 1)); continue; }
        const me = s.encounter.combatants.pc?.current || {};
        const skill = (me.mp || 0) >= 20 ? 'mage.flame_lance' : null;
        const f = foes[0];
        await player(`*I ${skill ? 'hurl a Flame Lance at' : 'strike at'} the ${f.name}.*`, [{ seq: 1, type: 'use_skill', skill, target: f.id, quote: `I ${skill ? 'hurl a Flame Lance at' : 'strike at'} the ${f.name}` }], () => ({ expected: {}, deltas: [] }), prose([`Alaric went for the ${f.name}.`], 1));
    }
}

// ------------------------------------------------------------------------------------------- run
const snapshot = (n) => {
    const meta = { user_name: 'Alaric', character_name: 'Avereth', create_date: 'synthetic', chat_metadata: { synthetic: true, profile: PROFILE, seed: SEED } };
    const file = path.join(OUT, `chat_${n}.jsonl`);
    fs.writeFileSync(file, [JSON.stringify(meta), ...chat.map((m) => JSON.stringify(m))].join('\n'));
    return file;
};

const T0 = performance.now();
await player('Mage');
await player('Flame Lance + Arcane Wave');
const done = new Set();
let guard = 0;
while (chat.length < TARGET && guard++ < TARGET * 3) {
    const s = state();
    if (s.entities.pc.status === 'dead') { metrics.deaths += 1; break; }
    if (s.encounter) { await fightOut(); continue; }
    const fp = s.entities.pc.sheet.free_points || 0;
    if (fp > 0) { const vit = Math.ceil(fp / 2), int = fp - vit; await player(`#assign VIT ${vit}${int ? ` INT ${int}` : ''}`); continue; }
    // the guild comes first: register and take work, like the natural runs
    const kind = turnNo < 6 ? 'guild' : weighted(W);
    const sc = scenes[kind](s);
    if (!sc) continue;
    bump(metrics.scenes, kind);
    const [text, commands, extract, narr] = sc;
    await player(text, commands, extract, narr);
    for (const c of CHECKS) if (chat.length >= c && !done.has(c)) { done.add(c); snapshot(c); fs.writeFileSync(path.join(OUT, `metrics_${c}.json`), JSON.stringify({ messages: chat.length, turns: turnNo, wall_s: +((performance.now() - T0) / 1000).toFixed(1), metrics }, null, 1)); process.stderr.write(`[${PROFILE}] ${c} messages after ${((performance.now() - T0) / 1000).toFixed(0)} s\n`); }
}
for (const c of CHECKS) if (!done.has(c)) { done.add(c); snapshot(Math.min(c, chat.length)); }
const fin = state();
const summary = { profile: PROFILE, seed: SEED, messages: chat.length, turns: turnNo, wall_s: +((performance.now() - T0) / 1000).toFixed(1), metrics,
    final: { minute: fin.clock.minute, level: fin.entities.pc.sheet.level, entities: Object.keys(fin.entities).length, places: Object.keys(fin.places || {}).length, quests: Object.keys(fin.quests || {}).length, objects: Object.keys(fin.objects || {}).length, memories: fin.memories.length, facts: Object.keys(fin.facts).length, threads: Object.keys(fin.threads).length, party: partyIds(fin).length, pc_status: fin.entities.pc.status } };
fs.writeFileSync(path.join(OUT, 'summary.json'), JSON.stringify(summary, null, 1));
callsOut.end(); turnsOut.end();
console.log(JSON.stringify(summary));
