// .281 Etappe 8 – F5a Teil A (Fachplan F §3.3.1–§3.3.3, §3.5, §11a; ENT-261, ENT-322, ENT-331, ENT-343, ENT-352): the
// source register of the narrator's engine block, the budget order of "Kontextplan v2" and its switch.
//   - every section the block writes is a registered source with a cap; a source that is not registered is diagnosed
//   - mandatory fields (class P) are never displaced, also with a tiny flexible budget; rule texts once per turn
//   - every section or entry left out is named with its reason (diagnostics.dropped)
//   - the situation profile follows from the booked turn alone
//   - switch off (contextPlan false) = the old packing, byte for byte the block of the pre-stage build
// No model is called. Red on 502b4c76: the register module does not exist there (structural, see BUILD_281_ETAPPEN.md).
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { createHash } from 'node:crypto';
import { gunzipSync } from 'node:zlib';
import { loadProductContent, loadContent, Game } from '../helpers.js';
import { turnBlock, foldChat } from '../../src/host.js';
import { buildCatalog, extractorCatalog } from '../../src/v4/catalog.js';
import { catalogText } from '../../src/v4/interpret.js';
import { buildContext, DEFAULT_BUDGET } from '../../src/context.js';
import { loadRun } from '../../tools/replay/replay.mjs';
import { estimateTokens } from '../../src/util.js';
import {
    SOURCES, REGISTER, LEGACY_ORDER, PROFILES, PROVIDER, MANDATORY_FIELDS, DEFAULT_FLEX_BUDGET, BASE_FLEX_BUDGET, HIGH_FLEX_BUDGET,
    MANDATORY_GUIDE, packPlan, situationProfile, klasseOf, capOf, mandatoryFields, CATALOG_HEADS, catalogHead,
} from '../../src/context_sources.js';

const content = await loadProductContent();
const user21 = gunzipSync(fs.readFileSync(new URL('./fixtures/user21_276_full.jsonl.gz', import.meta.url))).toString().split('\n').slice(1).filter(Boolean).map((l) => JSON.parse(l));
const chats = new Map();
const chatOf = (label) => (label === 'user21' ? user21 : chats.get(label) || chats.set(label, loadRun(label).chat).get(label));
// one turn of each situation profile of the replay corpus and User21 (found with the v2 diagnosis, kept fixed here)
const TURNS = [['b16-rogue-sale', 1, 'scene'], ['b16-rogue-sale', 5, 'travel'], ['b16-rogue-sale', 7, 'guild'], ['b16-rogue-sale', 9, 'trade'],
    ['b16-rogue-sale', 35, 'combat'], ['b16-rogue-sale', 71, 'trade'], ['b17-mage', 33, 'explore'], ['b17-mage', 87, 'travel'], ['b17-mage', 109, 'rest'],
    ['b17-rogue', 19, 'talk'], ['user21', 25, 'explore'], ['user21', 49, 'guild'], ['user21', 57, 'combat']];
const block = (label, u, settings = {}) => turnBlock(chatOf(label), u, content, settings);
const CLASSES = new Set(['P', 'R', 'S', 'K']);

test('F5a register: every source has role, class, perspective, cap, growth and situations; the output order is the register\'s', () => {
    for (const s of SOURCES) {
        assert.ok(s.id && s.rolle && s.wachstum, s.id);
        assert.ok(['spieler', 'erzaehler', 'welt'].includes(s.perspektive), `${s.id}: perspective`);
        const classes = typeof s.klasse === 'string' ? [s.klasse] : Object.values(s.klasse);
        assert.ok(classes.length && classes.every((k) => CLASSES.has(k)), `${s.id}: class`);
        assert.ok(Number.isFinite(s.kappe?.tokens) || Number.isFinite(s.kappe?.share), `${s.id}: a cap`);
        assert.ok(capOf(s, DEFAULT_FLEX_BUDGET) > 0, `${s.id}: a positive cap`);
        for (const p of Object.keys(s.situationen || {})) assert.ok(p === 'default' || PROFILES[p], `${s.id}: unknown profile ${p}`);
    }
    // every section the builder can write (also on paths the corpus turns below do not reach) is a registered source, and
    // every source is written somewhere: a new section without its register entry fails here
    const code = fs.readFileSync(new URL('../../src/context.js', import.meta.url), 'utf8');
    const written = new Set([...code.matchAll(/\badd\('([a-z_]+)'/g)].map((m) => m[1]));
    for (const m of code.matchAll(/source: '([a-z_]+)'/g)) written.add(m[1]);
    for (const id of written) assert.ok(REGISTER.has(id), `${id}: written by context.js, not registered`);
    for (const id of REGISTER.keys()) assert.ok(written.has(id), `${id}: registered, never written`);
    // the old packing's order, now derived from the register (no second list): unchanged.
    // .281 Etappe 10 (Fachplan B 2F, ENT-324): one new source, 'occasions' (the hint slot's optional occasion lines, class K),
    // right after 'resolved' (the booked PULSE fact). It belongs to the hint slot, not to the packing, so the old packing
    // writes it too; a turn without a hint has no such section, and the byte digests of the old packing below stay as they were
    // .281 Etappe 12 Teil C (D1a; Fachplan D §7.2; Auftrag Etappe 12 "Kontextzeilen im Register"): one new source,
    // 'contract_scene' (the data of the contract v2 the scene pursues, class S), right after 'quests'. A contract v2 needs
    // it in either packing, so the old packing writes it too; a turn without a contract v2 has no such section, and the
    // byte digests of the old packing below stay as they were
    // .281 Etappe 13 (G-K2 / I-P3; Fachplan I §5.4, Beleg 04 §3; Auftrag Etappe 13 "im Register als Kontinuität"): one new
    // source, 'settlement_character' (the character line of the settlement he arrives in, class K), right after
    // 'settlement' (SETTLEMENT LIFE: Beleg 04 §3 places the line there). It is content, not packing, so the old packing
    // writes it too; only a turn with such an occasion has the section (one corpus turn below: b16-rogue-sale#5)
    // Arch-Paket 2 (§13.5): no npc_arrival (the people of a GO's place are PEOPLE OF lines of PLAYER ACTIONS)
    // Kampfregie (experiment/hybrid-combat-architecture): one new source, 'combat_since' (the fight rounds no reply has told
    // yet, class P), right after 'chronicle'. Only a turn after a local round has the section; the digests below stay
    // Handel Stufe 1.7 (Fachplan Handel 11 §5.1, V3): one new source, 'trade_since' (the trades booked with a local receipt
    // since the last told reply, class P), right after 'combat_since'. Only a turn after a local trade has the section
    assert.deepEqual(LEGACY_ORDER, ['header', 'where', 'pc', 'creation', 'npc_compact', 'companions', 'roster', 'present', 'settlement', 'settlement_character', 'world_area', 'world_populations', 'gear_market', 'price_contract', 'learning_sources', 'paid_here', 'settled_reward', 'npc_continuity', 'named', 'combat', 'party', 'branch_register', 'guild_authority', 'help', 'facts', 'features', 'dungeon', 'quests_aside', 'quests', 'contract_scene', 'goals', 'private_recall', 'relevant', 'lore', 'rules', 'envelope', 'corrections', 'chronicle', 'combat_since', 'trade_since', 'resolved', 'occasions', 'report']);
    // budgets of F-P4 A+ and the provider assumption of ENT-343 (unverified, no request made)
    assert.deepEqual([BASE_FLEX_BUDGET, DEFAULT_FLEX_BUDGET, HIGH_FLEX_BUDGET, MANDATORY_GUIDE], [1400, 2400, 3200, 900]);
    assert.deepEqual({ ...PROVIDER }, { assumedWindow: 32768, narratorOutputCap: 4096, inputGuide: 24000, verified: false });
    for (const p of Object.values(PROFILES)) assert.ok(p.minS + p.minK <= 1 && p.maxK >= p.minK);
    // Teil B interfaces: the mandatory fields per situation name registered sources of class P; the person channels
    for (const p of Object.keys(PROFILES)) for (const f of mandatoryFields(p)) assert.equal(klasseOf(REGISTER.get(f.source), p), 'P', `${p}: ${f.id}`);
    assert.ok(Object.keys(MANDATORY_FIELDS).every((p) => p === 'all' || PROFILES[p]));
    assert.deepEqual(SOURCES.filter((s) => s.kanal === 'person').map((s) => s.id).sort(), ['companions', 'named', 'npc_compact', 'npc_continuity', 'party', 'present', 'roster']);
});

test('F5a register: on representative turns of every profile no section is unregistered and every kept list source stays under its cap', () => {
    const seen = new Set();
    for (const [label, u, profile] of TURNS) for (const settings of [{}, { contextBudget: 600 }, { contextPlan: false, budget: 1400 }]) {
        const { context } = block(label, u, settings);
        const d = context.diagnostics;
        for (const x of [...d.delivered, ...d.dropped]) {
            assert.ok(REGISTER.has(x.name) || LEGACY_ORDER.includes(x.name), `${label}#${u}: ${x.name} is not registered`);
            seen.add(x.name);
        }
        if (settings.contextPlan === false) continue;
        assert.equal(d.plan, 'v2');
        assert.equal(d.profile, profile, `${label}#${u}`);
        assert.ok(!d.unregistered, `${label}#${u}: ${d.unregistered}`);
        // the cap holds for what the packer can trim (S/K lists); every other source over its cap is diagnosed
        for (const x of d.delivered) {
            const src = REGISTER.get(x.name);
            if (x.tokens > capOf(src, d.budget)) assert.ok(d.overCap?.some((o) => o.name === x.name), `${label}#${u}: ${x.name} ${x.tokens} > cap, not diagnosed`);
            if (['S', 'K'].includes(x.klasse) && src.kappe.entries) assert.ok(x.tokens <= capOf(src, d.budget), `${label}#${u}: ${x.name} over its cap`);
        }
        // rule texts once per turn: each fixed rule text appears at most once in the block
        for (const rule of ['QUEST PLAY:', 'OFFICIAL GUILD OFFERS — ENGINE AUTHORITY:', 'FREE HELP —', 'GEAR MARKET —']) assert.ok(context.text.split(rule).length <= 2, `${label}#${u}: ${rule}`);
    }
    // the corpus turns reach the core of the register (the rest are situational: system query, learning sources, ...)
    for (const id of ['header', 'where', 'pc', 'resolved', 'report', 'quests', 'quest_rules', 'guild_authority', 'guild_rules', 'help', 'help_gifts', 'gear_market', 'dungeon', 'present', 'relevant', 'lore', 'npc_continuity']) assert.ok(seen.has(id), id);
});

// .281 Gegenreview 1 (Fachplan F §3.3.1: the register holds the P/X catalog heads too; §3.7; ENT-334): until then only the
// six directories were registered, and a new head line of the planner's or the extractor's CATALOG could grow without a
// cap and without a test noticing (red on 091d9cf9: CATALOG_HEADS does not exist there)
test('F5 register (GR1): every head line of the planner\'s and the extractor\'s CATALOG is registered with role, class, perspective, cap and growth', () => {
    for (const h of CATALOG_HEADS) {
        const e = catalogHead(h.head);
        assert.ok(e, h.head);
        assert.ok(e.roles?.length && e.roles.every((r) => ['P', 'X'].includes(r)), `${h.head}: roles`);
        assert.ok(['P', 'R', 'S', 'K', 'V'].includes(e.klasse), `${h.head}: class`);
        const views = typeof e.perspektive === 'string' ? [e.perspektive] : Object.values(e.perspektive || {});
        assert.ok(views.length && views.every((v) => ['spieler', 'erzaehler', 'welt'].includes(v)), `${h.head}: perspective`);
        const k = e.kappe || {};
        assert.ok([k.entries, k.lines, k.tokens].some((n) => Number.isFinite(n) && n > 0) || (typeof k.regel === 'string' && !!k.regel.trim()), `${h.head}: a cap`);
        assert.ok(e.wachstum, `${h.head}: growth`);
    }
    // the code: every head catalogText and extractorCatalog can write (also on paths no turn below reaches) is registered,
    // and every registered head is written (GEAR MARKET comes as the market's own text, checked on the turns)
    const body = (file, fn) => { const src = fs.readFileSync(new URL(file, import.meta.url), 'utf8'); const i = src.indexOf(`export function ${fn}(`); assert.ok(i >= 0, fn); return src.slice(i, src.indexOf('\n}\n', i)); };
    const heads = (code) => [...code.matchAll(/(?:L\.push\(\s*['"`]|\[\s*'|\\n)([A-Z][A-Z]+(?: [A-Z]+)*)/g)].map((m) => m[1]);
    const written = new Set([...heads(body('../../src/v4/interpret.js', 'catalogText')), ...heads(body('../../src/v4/catalog.js', 'extractorCatalog'))]);
    assert.ok(written.size >= 30, [...written].join());
    for (const h of written) assert.ok(catalogHead(h), `${h}: written by a catalog, not registered`);
    for (const h of CATALOG_HEADS) assert.ok(written.has(h.head) || h.head === 'GEAR MARKET', `${h.head}: registered, never written`);
    // the text: every head line of the planner's and the extractor's catalog on representative turns is registered
    const seen = new Set();
    for (const [label, u] of TURNS) {
        const state = foldChat(chatOf(label), u).state;
        for (const text of [catalogText(buildCatalog(state, content, { known: true, c: true })), extractorCatalog(state, content, { known: true, c: true, input: '' }).text]) {
            for (const line of text.split('\n')) {
                const head = line.match(/^([A-Z][A-Z]+(?: [A-Z]+)*)(?=[:( —]|$)/)?.[1];
                if (!head) continue;
                assert.ok(catalogHead(head), `${label}#${u}: ${head} is not registered`);
                seen.add(head);
            }
        }
    }
    // ADAPTED (Arch-P3): PLACE ANCESTRY is removed (§13.8)
    for (const h of ['CATALOG', 'HERE', 'PRESENT', 'ALARIC', 'PLACES', 'GEAR MARKET', 'KNOWN PERSON CONTINUITY']) assert.ok(seen.has(h), h);
});

test('F5a register: a section of an unregistered source is never silently lost: it is kept as mandatory and diagnosed', () => {
    const sections = [{ name: 'header', source: 'header', text: 'H', tokens: 1, priority: 0 }, { name: 'ghost', source: 'ghost', text: 'GHOST LINE', tokens: 3, priority: 1 }];
    const r = packPlan(sections, { profile: 'scene', budget: 0, rulesBudget: 0, estimate: estimateTokens });
    assert.deepEqual(r.diag.unregistered, ['ghost']);
    assert.ok(r.kept.has(sections[1]));
});

test('F5a budget order: mandatory fields are never displaced, also with a flexible budget of 0; only S/K give way, each named with its reason', () => {
    for (const [label, u] of TURNS) {
        const big = block(label, u, { contextBudget: 6000 }).context;
        const none = block(label, u, { contextBudget: 0, rulesBudget: 0 }).context;
        const mandatory = big.diagnostics.delivered.filter((x) => x.klasse === 'P').map((x) => x.name);
        assert.ok(mandatory.includes('resolved') && mandatory.includes('header') && mandatory.includes('pc'), `${label}#${u}`);
        for (const name of mandatory) {
            const a = big.diagnostics.delivered.find((x) => x.name === name), b = none.diagnostics.delivered.find((x) => x.name === name);
            assert.ok(b, `${label}#${u}: ${name} displaced with a small budget`);
            assert.equal(b.tokens, a.tokens, `${label}#${u}: ${name} cut`);
        }
        assert.ok(none.diagnostics.dropped.every((x) => x.klasse !== 'P'), `${label}#${u}: a P section in dropped`);
        // the mandatory guide is a diagnosis (ENT-331): over it nothing is cut
        assert.equal(none.diagnostics.mandatory.over, none.diagnostics.mandatory.tokens > 900);
        // the S core (cards of the addressed, HERE NOW) stays as well (M-S); the flexible overflow names it
        for (const x of big.diagnostics.delivered.filter((x) => ['npc_compact', 'roster', 'npc_arrival'].includes(x.name))) assert.ok(none.diagnostics.delivered.some((y) => y.name === x.name), `${label}#${u}: ${x.name}`);
        // every section the large budget delivered is delivered or dropped with a reason with the small one (the sources
        // whose own allowance depends on the budget aside)
        for (const x of big.diagnostics.delivered.filter((x) => !['private_recall', 'lore'].includes(x.name))) {
            const kept = none.diagnostics.delivered.some((y) => y.name === x.name), gone = none.diagnostics.dropped.find((y) => y.name === x.name && !y.partial);
            assert.ok(kept || gone?.reason, `${label}#${u}: ${x.name} vanished without a diagnosis`);
            assert.ok(!(kept && gone), `${label}#${u}: ${x.name} both delivered and dropped`);
        }
        assert.deepEqual(none.dropped, none.diagnostics.dropped.filter((x) => !x.partial).map((x) => x.name));
        assert.ok(!big.diagnostics.mandatory || big.diagnostics.dropped.every((x) => x.klasse !== 'P'));
    }
});

test('F5a budget order: the profile\'s quota keeps continuity from starving, the scene keeps its minimum share, a list keeps its first entries', () => {
    const S = { name: 'present', source: 'present', priority: 1, head: 'ACTIVE SCENE:', headSep: '\n', sep: '\n', entries: Array.from({ length: 10 }, (_, i) => `• person ${i} ${'x'.repeat(200)}`) };
    S.text = `${S.head}\n${S.entries.join('\n')}`; S.tokens = estimateTokens(S.text);
    const K = { name: 'relevant', source: 'relevant', priority: 2, head: 'RELEVANT:', headSep: '\n', sep: '\n', entries: Array.from({ length: 10 }, (_, i) => `- memory ${i} ${'y'.repeat(120)}`), entryIds: Array.from({ length: 10 }, (_, i) => `m${i}`) };
    K.text = `${K.head}\n${K.entries.join('\n')}`; K.tokens = estimateTokens(K.text);
    const budget = 1000;
    for (const profile of ['scene', 'talk', 'rest', 'trade']) {
        const r = packPlan([S, K], { profile, budget, rulesBudget: 800, estimate: estimateTokens });
        const s = r.kept.get(S)?.tokens || 0, k = r.kept.get(K)?.tokens || 0;
        assert.ok(s + k <= budget, profile);
        // (up to its own cap: RELEVANT keeps its 25 % share of the flexible budget)
        assert.ok(k >= Math.min(Math.floor(budget * PROFILES[profile].minK), capOf(REGISTER.get('relevant'), budget)) - 40, `${profile}: continuity ${k} under its quota`);
        assert.ok(s >= Math.min(S.tokens, Math.floor(budget * PROFILES[profile].minS)) - 60, `${profile}: scene ${s} under its share`);
        assert.ok(r.kept.get(K).text.startsWith('RELEVANT:\n- memory 0'), 'the first entries, in order');
        const partial = r.dropped.find((x) => x.section === K && x.partial);
        assert.deepEqual(partial.entries, K.entryIds.slice(r.kept.get(K).count), 'every entry left out is named');
    }
    // a fight keeps continuity minimal: at most its cap, never KNOWN PEOPLE
    const fight = packPlan([S, K], { profile: 'combat', budget, rulesBudget: 800, estimate: estimateTokens });
    assert.ok((fight.kept.get(K)?.tokens || 0) <= Math.floor(budget * PROFILES.combat.maxK));
    // .281 Teil C: the reason names the bound that held (the A/B of §3.6 found a fight's memories called "flexible_budget")
    assert.equal(fight.dropped.find((x) => x.section === K).reason, 'continuity_cap');
    const capped = packPlan([K], { profile: 'rest', budget, rulesBudget: 800, estimate: estimateTokens }); // RELEVANT: 25 % + 40
    assert.deepEqual(capped.dropped.map((x) => [x.reason, x.partial]), [['source_cap', true]], 'a list at its own cap with room left: source_cap');
    const known = { name: 'npc_continuity', source: 'npc_continuity', priority: 1, text: 'KNOWN PEOPLE — x', tokens: 5 };
    assert.equal(packPlan([known], { profile: 'combat', budget, rulesBudget: 800, estimate: estimateTokens }).dropped[0].reason, 'profile');
});

test('F5a rules allowance: rule texts are counted once per turn there; a rule the situation requires is never dropped, the others give way by weight', () => {
    const rule = (source, n) => ({ name: source, source, priority: 0, text: 'r'.repeat(n * 4), tokens: n });
    const gear = rule('gear_market', 786), quest = rule('quest_rules', 250), help = rule('help', 98), situ = rule('rules', 56);
    const r = packPlan([gear, quest, help, situ], { profile: 'trade', budget: 2400, rulesBudget: 800, estimate: estimateTokens });
    assert.ok(r.kept.has(gear) && r.kept.has(situ), 'required in a trade turn');
    assert.deepEqual(r.dropped.map((x) => [x.section.source, x.reason]).sort(), [['help', 'rules_allowance'], ['quest_rules', 'rules_allowance']]);
    assert.equal(r.diag.rules.over, true, 'beyond the allowance only by required rules, diagnosed');
    const g = packPlan([quest, help], { profile: 'guild', budget: 2400, rulesBudget: 300, estimate: estimateTokens });
    assert.ok(g.kept.has(quest) && !g.kept.has(help), 'in the Guild the quest rules come first');
    // the flexible budget is untouched by rules
    assert.equal(r.diag.flexible, 0);
});

test('F5a v2 block: the rule texts leave the data, the data stays mandatory; nothing of the old block is lost but rules by situation', () => {
    // where the old block had them: the listing and the contracts are mandatory data, their rules come once
    let guild = 0, quests = 0;
    for (const [label, u] of TURNS) {
        const v2 = block(label, u).context, old = block(label, u, { contextPlan: false, budget: 1400 }).context;
        if (old.text.includes('OFFICIAL GUILD OFFERS — ENGINE AUTHORITY:')) {
            guild += 1;
            assert.match(v2.text, /OFFICIAL GUILD OFFERS \(engine listing; only \[listed\] contracts are selectable/);
            assert.ok(v2.diagnostics.delivered.some((x) => x.name === 'guild_authority' && x.klasse === 'P'));
            for (const line of old.text.split('\n').filter((l) => /^- quest\.\S+: /.test(l))) assert.ok(v2.text.includes(line), `${label}#${u}: listing lost: ${line}`);
        }
        if (old.text.includes('ACTIVE QUEST MEMORY —')) {
            quests += 1;
            assert.match(v2.text, /ACTIVE QUEST MEMORY \(engine\):\n- /);
            const memory = old.text.split('\n\n').find((b) => b.startsWith('ACTIVE QUEST MEMORY —')).split('\n').filter((l) => l.startsWith('- '));
            for (const line of memory) assert.ok(v2.text.includes(line), `${label}#${u}: contract line lost: ${line.slice(0, 80)}`);
            if (v2.diagnostics.delivered.some((x) => x.name === 'quest_rules')) assert.match(v2.text, /QUEST PLAY: only when the current scene/);
        }
        if (old.text.includes('FREE HELP —')) assert.match(v2.text, /RECORDED HANDOVERS \(engine\): /);
        // F-P4 A+: the flexible budget of the new path is 2.400 by default; the old one keeps its 1.400
        assert.equal(v2.diagnostics.budget, 2400);
        assert.equal(old.diagnostics.budget, 1400);
        assert.equal(old.diagnostics.v, 1);
    }
    assert.ok(guild >= 2 && quests >= 4, `${guild} ${quests}`);
    // the corpus turns: the old block's sections are in the new one, except rule texts the rules allowance left out by
    // situation and continuity a fight keeps minimal (Fachplan F §3.3.2, §3.3.3)
    for (const [label, u] of TURNS) {
        const a = block(label, u, { contextPlan: false, budget: 1400, rulesBudget: 800 }).context, b = block(label, u, { rulesBudget: 800 }).context;
        const names = new Set(b.sections.map((x) => (x.name === 'dungeons_near' ? 'dungeon' : x.name)));
        for (const x of a.sections) {
            if (names.has(x.name)) continue;
            const why = b.diagnostics.dropped.find((y) => y.name === x.name && !y.partial);
            assert.ok(why && (why.klasse === 'R' || (b.diagnostics.profile === 'combat' && why.klasse === 'K')), `${label}#${u}: ${x.name} lost (${why?.reason})`);
        }
    }
});

// .281 Etappe 8 Teil B (Fachplan F §3.3.4): the shared person selection orders the cards of ACTIVE SCENE by relevance
// (the addressed and acting first, then the interlocutor score), so a long scene keeps its most relevant cards; the
// cards themselves are the same: ACTIVE SCENE is compared card by card, in the selection's order
const sceneCards = (t) => (t ? t.split('\n').slice(1).join('\n').split(/\n(?=• )/).filter(Boolean) : []);
test('F5a v2 block: the person cards are the same in both packings (v2 changes the packing, not the cards)', () => {
    let cards = 0;
    for (const [label, u] of TURNS) {
        const a = block(label, u, { contextPlan: false, budget: 6000 }).context.text.split('\n\n'), v2 = block(label, u, { contextBudget: 6000 }).context, b = v2.text.split('\n\n');
        for (const head of ['CURRENT INTERLOCUTORS', 'ARRIVING AT', 'COMPANIONS', 'HERE NOW', 'ACTIVE SCENE']) {
            const x = a.find((t) => t.startsWith(head)), y = b.find((t) => t.startsWith(head));
            if (head === 'ACTIVE SCENE' && x && y) {
                assert.equal(y.split('\n')[0], x.split('\n')[0], `${label}#${u}: ${head}`);
                assert.deepEqual([...sceneCards(y)].sort(), [...sceneCards(x)].sort(), `${label}#${u}: ${head}: the same cards`);
                const ids = sceneCards(y).map((c) => /\[([^\]]+)\]/.exec(c)?.[1]);
                const order = v2.diagnostics.people.filter((p) => p.source === 'present' || p.source === 'npc_compact' || p.source === 'companions').map((p) => p.id);
                // (a fight names its combatants by their labels, without the id)
                if (ids.every(Boolean)) assert.deepEqual(ids, order.filter((id) => ids.includes(id)), `${label}#${u}: in the selection's order`);
            } else assert.equal(y, x, `${label}#${u}: ${head}`);
            if (x) cards += 1;
        }
    }
    assert.ok(cards >= 10, String(cards));
});

test('F5a profiles: derived from the booked turn alone, deterministically', () => {
    assert.equal(situationProfile({ systemQuery: true, combat: true }), 'system');
    assert.equal(situationProfile({ combat: true, trading: true }), 'combat');
    assert.equal(situationProfile({ trading: true, travel: true, talk: true }), 'trade');
    assert.equal(situationProfile({ travel: true, guild: true }), 'travel');
    assert.equal(situationProfile({ guild: true, talk: true }), 'guild');
    assert.equal(situationProfile({ talk: true, explore: true }), 'talk');
    assert.equal(situationProfile({ explore: true, rest: true }), 'explore');
    assert.equal(situationProfile({ rest: true }), 'rest');
    assert.equal(situationProfile({}), 'scene');
    for (const [label, u, profile] of TURNS) {
        const a = block(label, u).context.diagnostics, b = block(label, u).context.diagnostics;
        assert.equal(a.profile, profile);
        assert.deepEqual(a, b, `${label}#${u}: the same turn, the same diagnosis`);
    }
    // a #system question
    const s = turnBlock(chatOf('b16-rogue-sale'), 7, content, {}).state;
    const sys = buildContext(s, content, { input: '#system how does XP work?', systemQuery: 'how does XP work?', outcome: s.last.outcome });
    assert.equal(sys.diagnostics.profile, 'system');
    assert.match(sys.text, /SYSTEM QUERY \(#system\)/);
});

test('F5a switch: "Kontextplan v2" on by default with 2.400 flexible tokens; contextBudget sets it; off and V3 keep the old packing', async () => {
    const on = block('b16-rogue-sale', 7, { budget: 1400, rulesBudget: 800 }).context;
    assert.equal(on.diagnostics.plan, 'v2');
    assert.equal(on.diagnostics.budget, 1400, 'Node path: a given budget without contextBudget is the flexible budget (comparison)');
    assert.equal(block('b16-rogue-sale', 7, { budget: 1400, contextBudget: 2400 }).context.diagnostics.budget, 2400, 'the ST settings: contextBudget');
    assert.equal(block('b16-rogue-sale', 7, { contextBudget: 3200 }).context.diagnostics.budget, 3200);
    assert.equal(block('b16-rogue-sale', 7, {}).context.diagnostics.budget, DEFAULT_FLEX_BUDGET);
    const off = block('b16-rogue-sale', 7, { contextPlan: false, budget: 1400, contextBudget: 2400 }).context;
    assert.equal(off.diagnostics.v, 1);
    assert.equal(off.diagnostics.budget, 1400, 'off: the old budget');
    // a V3 campaign keeps the old packing (the retired runtime is not converted)
    const g = new Game(await loadContent()).ranger();
    g.turn('I look around the market.', { time: 5 });
    g.input('I keep walking');
    const v3 = g.context({ budget: 900 });
    assert.equal(v3.diagnostics.v, 1);
    assert.equal(DEFAULT_BUDGET, 1400);
});

// The old packing (switch off), byte for byte the whole block object (text, sections, dropped, diagnostics) of the build
// before this stage (e2de7f9d) for the same call; on 502b4c76 the same except user21#49, where .281 Etappe 1 (F0) writes
// the local register line. A later stage that changes a section's content on purpose captures these again, with reason.
// .281 Etappe 13 (G-K2 / I-P3): b16-rogue-sale#5 is the campaign's first story turn, on the verge of its start city
// Glassmere (a GO to its Guild hall, inside the town). The start city counts as visited by start knowledge (Auftrag
// Etappe 13), so the block gains its short character line (settlement_character, +51 tokens at 1400; at 600 it is the
// one more dropped section of priority 1); everything else of the block is unchanged ('lore' was dropped at 1400 before
// as well; the digests were 7a1db344a3e1c45f and 5b7660062fd66329 until Etappe 12)
// .281 Gegenreview 2 (Nr. 13; ENT-143, S11): the turns with a peaceful person in their WORLD ENVELOPE (b16-rogue-sale#7,
// #9, #71, b17-mage#87, b17-rogue#19, user21#25, #49, both budgets) are captured again: the line names the cause the
// engine books since Etappe 11 C-1 ("harm or hostility in deed", until here "an insult, a threat, harm"), of the same
// length; with the old words all digests of the list before are met again (checked), so nothing else of a block changed
// .286 (shared prompt patch A2 of the ABC2 comparison): the narrator's OUTPUT line (context.js V4_OUTPUT_LINE, section report)
// carries one sentence more (no line of the engine's own, no mechanical result against the block); 24 of the 26 blocks are
// captured again for it. With the OUTPUT line of .285 all 26 digests of the list before are met again (checked), so nothing
// else of a block changed
// Arch P1C (Einheitswährung Gold): the blocks are captured again on the value-equally adapted corpus. Checked against
// the old packing of the 1B state (old coins, unadapted chats) adapted with tools/gold/convert.mjs: the only differences
// are the settlement label's own coin ("Level 1, 5 Silver" is "Level 1, 50 gold"), the lore line of the coins (unchanged
// until 1E: "10 Copper = 1 Silver" against the adapter's tautology) and at b16-rogue-sale#7@600 'lore' among the dropped
// sections; nothing else of a block changed
// Arch P1E (Einheitswährung Gold in den Modellkontexten): all 26 blocks are captured again for one sentence more in the
// OUTPUT line (gold the only coin, also for small sums; its own allowance, so nothing is displaced) and the currency lore
// text where it is picked (b16-rogue-sale#1/#9). With that sentence removed and the old lore text all 26 blocks of the 1D
// state are met again byte for byte apart from the token counters (checked), so nothing else of a block changed
// ADAPTED (Arch-P3, area model): the b17 recordings' hunts predate areas; their QUESTS lines no longer name a place
// population (the population is its area's: catalog.js/context.js), so these eight digests were taken anew
// Mechanik-Naturtest B-01 (WAY TIME, context.js wayTimeLine): the travel turn b16-rogue-sale#5 (GO to the Guild hall,
// Glassmere) carries the line "WAY TIME — the engine books 15 minutes on the road for this way: he arrives at about 09:15
// (morning). …" under TRAVEL THIS TURN; both its blocks are captured again (until here 615aea5a8c82f5c8 / 184509f57c5393ff).
// With that line removed the text of both is the old one; only the where section's and the block's token counters grow
// (+34), the same sections are dropped (checked); the other 24 digests are unchanged
// ADAPTED N10-03 (ENT-445): the creation turn b16-rogue-sale#1 lists the starter Skills; at both budgets its Piercing Thrust
// line reads "Raw = 11 + AGI × 0.75 + PER × 1.00 + ATK" (until 62ab7868 "11 + AGI × 1.75 + ATK"). That line is the only
// difference of the text (+3 tokens in the pc section and the block, the same sections; checked against 62ab7868); both
// captured again (until here 3653867721c83289 / ddc173e0f64bc2c4); the other 24 digests are unchanged
const LEGACY = {
    'b16-rogue-sale#1@1400': '8d86f441f0b66f5a', 'b16-rogue-sale#1@600': '3746f8d1571902fe', 'b16-rogue-sale#5@1400': '8c280fb0b48e5b92', 'b16-rogue-sale#5@600': '8b2ae898cda3369b', // .282 K12c (E3-C): the start city's compact introduction (until .282 e15d14555823dd41 / 71e4851e27ab4902, its short form)
    'b16-rogue-sale#7@1400': 'edcf5e86d123cc71', 'b16-rogue-sale#7@600': '6cbd44fe609d8978', 'b16-rogue-sale#9@1400': '4bf8b31bb38c76d8', 'b16-rogue-sale#9@600': 'ee7ed7a4e198cd54',
    'b16-rogue-sale#35@1400': 'f14c7835462a5a38', 'b16-rogue-sale#35@600': '2691e26d29d1a00e', 'b16-rogue-sale#71@1400': '7ada9b5f72b8d000', 'b16-rogue-sale#71@600': '4352fce9577e3d68',
    'b17-mage#33@1400': 'c3bb88d57739295a', 'b17-mage#33@600': '663fd895bc54f1bf', 'b17-mage#87@1400': '4c215ee2a636da4c', 'b17-mage#87@600': '4502a26de40c0c35',
    // ADAPTED User30 .289 (B3, C30-06): b17-mage#109 shows the adder lying here as "Fen Adder A" (until bee563c9 "Fen Adder
    // G": six adders dead elsewhere held the letters A–F); that handle is the only difference of the text at both budgets
    // (until here 97e69dc67f43cc66 / 35cee413d407ad0f)
    'b17-mage#109@1400': '277ed8750842bd35', 'b17-mage#109@600': 'e7e5ed9119f4c5ec', 'b17-rogue#19@1400': '0cb8c447d08f6961', 'b17-rogue#19@600': '5393771a597fb919',
    'user21#25@1400': '003745880c264b71', 'user21#25@600': 'cb2d11922f0f0fe8', 'user21#49@1400': '6bd9e719d61b7fac', 'user21#49@600': 'db5a35318f6cda55',
    'user21#57@1400': 'a2c1fa2bbc277a08', 'user21#57@600': '95112b21cc1fdad5',
};
test('F5a switch off: the old packing, byte for byte the pre-stage block on representative turns of every profile', () => {
    const digest = (c) => createHash('sha256').update(JSON.stringify(c)).digest('hex').slice(0, 16);
    for (const [label, u] of TURNS) for (const budget of [1400, 600]) {
        const c = block(label, u, { budget, rulesBudget: 800, contextPlan: false }).context;
        assert.equal(digest(c), LEGACY[`${label}#${u}@${budget}`], `${label}#${u}@${budget}`);
        // and nothing mechanically necessary of it is lost: its priority-0 sections are all written
        assert.ok(['header', 'pc', 'resolved'].every((n) => c.sections.some((x) => x.name === n)));
    }
});

test('F5a provider guide: the v2 block stays far under the conservative input guide; the diagnosis carries the unverified assumption', () => {
    for (const [label, u] of TURNS) {
        const d = block(label, u).context.diagnostics;
        assert.deepEqual(d.provider, { ...PROVIDER });
        assert.ok(d.tokens < PROVIDER.inputGuide / 4, `${label}#${u}: ${d.tokens}`);
    }
});
