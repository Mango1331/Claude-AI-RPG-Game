// The narrator card's lorebook (lorebook/, SillyTavern Character Lore) against the engine and the real testruns:
// structure, the names the engine's Lore Bridge sends, keys that fired on ordinary prose in the v0.10b review, and the
// World Info load per generation, replayed with SillyTavern's activation rules (tools/wi_sim.mjs; docs/LOREBOOK.md).
import test from 'node:test';
import assert from 'node:assert/strict';
import { loadContent, loadProductContent, readJson, Game } from '../helpers.js';
import { lorebookEntries, activate, matchKey } from '../../tools/wi_sim.mjs';
import { scanWindows, LOREBOOK } from '../../tools/lorebook_audit.mjs';
import { loreKeys } from '../../src/context.js';
import { seedPlaces } from '../../src/v4/domain.js';

const content = await loadContent(); // with the world of the recorded runs (tests/legacy_world.json)
const product = await loadProductContent(); // the world the extension plays
const book = await readJson(LOREBOOK);
const loreJson = await readJson('content/lore.json'); // the world text the engine's SETTLEMENT line quotes
const entries = lorebookEntries(book);
const SETTINGS = { depth: 2, budget: 1800 }; // the recommended SillyTavern settings (docs/LOREBOOK.md)

test('every entry is a complete World Info entry; nothing recurses (realm and city come from the Lore Bridge)', () => {
    for (const e of Object.values(book.entries)) {
        assert.ok(Array.isArray(e.key) && typeof e.content === 'string' && e.content.length > 50, e.comment);
        assert.equal(typeof e.order, 'number', e.comment);
        assert.equal(e.preventRecursion, true, e.comment);
        assert.ok(e.constant || e.key.length, e.comment);
    }
    assert.deepEqual(entries.filter((e) => e.constant).map((e) => e.comment), ['CORE — Avereth world identity', 'CORE — Canon, blank space, invention boundary']);
});

test('the Lore Bridge names match the lorebook: every realm and city of the engine has an entry keyed on its name', () => {
    const keyed = (name) => entries.some((e) => e.key.some((k) => k.toLowerCase() === name.toLowerCase()));
    for (const f of product.factions.values()) if (f.kind === 'realm') assert.ok(keyed(f.name), f.name);
    for (const l of product.locations.values()) assert.ok(keyed(l.name), l.name);
    const g = new Game(product, { firstMessage: 'Arrival.\n`Location: Public roadside verge outside Ashbridge, Duskreach`' }).ranger();
    assert.deepEqual(loreKeys(g.state, product), ['Duskreach', 'Ashbridge']);
    // descriptive lore comes from the lorebook: the engine block keeps mechanics and state only
    assert.match(g.context().text, /\nLORE:\n/);
    assert.doesNotMatch(g.context({ lore: false }).text, /\nLORE:\n/);
});

test('v0.14/v0.15: five great powers and three start cities; a new campaign knows no other realm', () => {
    const realms = [...product.factions.values()].filter((f) => f.kind === 'realm').map((f) => f.name);
    assert.deepEqual(realms, ['Valedorn Crown', 'Caelreth', 'Duskreach', 'Ashen Scale Dominion', 'Verdant Fang Court']);
    assert.deepEqual(product.start.start_locations.map((id) => product.locations.get(id).name), ['Alderwatch', 'Glassmere', 'Ashbridge']);
    for (const l of product.locations.values()) assert.ok(!l.realm || product.factions.has(l.realm), `${l.name}: realm ${l.realm}`);
    assert.deepEqual(seedPlaces(product, product.locations.get('loc.glassmere'), 'start').places.filter((p) => p.kind === 'realm').map((p) => p.name), realms);
    // the dungeon canon: persistent shared places; only real Dungeons have levels, an ordinary cave stays a cave
    const dungeons = entries.find((e) => e.comment === 'WORLD — Dungeons').content;
    for (const phrase of ['physical, persistent places', 'never private instances', 'without levels, bosses or regeneration', 'rare return stones']) assert.ok(dungeons.includes(phrase), phrase);
    assert.ok(entries.length <= 80, `${entries.length} entries`);
});

test('no key is an everyday word that fired on ordinary narration or tracker text in the v0.10b review', () => {
    const everyday = ['novice', 'proven', 'veteran', 'elite', 'master', 'grandmaster', 'legend', 'trade', 'market', 'death', 'order', 'rank', 'level', 'coin', 'domain'];
    for (const e of entries) for (const k of e.key) assert.ok(!everyday.includes(k.toLowerCase()), `${e.comment}: "${k}"`);
    // Testrun 2/3 prose and a Megumin NPC dossier that pulled the 1,000-token Guild entry into a forest and a rat fight
    const prose = 'every armed stranger as a poacher until proven otherwise ... **Role:** Master tanner, owner of the yard';
    assert.deepEqual(entries.filter((e) => !e.constant && e.key.some((k) => matchKey(prose, k))).map((e) => e.comment), []);
});

test('Testrun 2, 3 and 4 replayed: realm and city present in Ashbridge, no Guild rules in the forest, the board entry at the quest board', async () => {
    // Testrun 2 (Solmere, Tidecross) and 4 (Ilyrion, Lumenford) were played in realms Lorebook v0.14 no longer has
    const load = [];
    const has = (r, comment) => r.kept.some((x) => x.e.comment === comment);
    for (const fixture of ['tests/testrun_v2/fixture.json', 'tests/testrun_v3/fixture.json', 'tests/testrun_v4/fixture.json']) {
        const windows = await scanWindows(content, fixture);
        const turns = windows.map((w) => activate(entries, w.messages, { ...SETTINGS, inject: w.keys }));
        for (const [i, r] of turns.entries()) {
            if (windows[i].system) continue; // character creation: a System panel, no generation and no World Info scan
            if (fixture.includes('v3')) assert.ok(has(r, 'REALM — Duskreach') && has(r, 'LOCATION SEED — Ashbridge'), `${fixture} turn ${i + 1}: current realm and city`);
            assert.ok(r.tokens < SETTINGS.budget);
            load.push(r.tokens);
        }
        if (fixture.includes('v2')) for (const r of turns) assert.ok(!r.kept.some((x) => x.e.comment.startsWith('GUILD')), 'a forest hunt without any Guild');
        else if (fixture.includes('v4')) {
            // v0.15: the board is the engine's (a separate board request); the quest scaffold is for NPC requests only
            assert.ok(has(turns[6], 'GUILD — Contract boards and Quest Ranks') && !has(turns[6], 'QUEST — Generation: cause, body, friction'), 'turn 7 at the quest board');
            for (const n of [10, 11]) assert.deepEqual(turns[n - 1].kept.filter((x) => x.how !== 'constant').map((x) => x.e.comment), [], `turn ${n}: the cellar fight`);
        } else {
            assert.ok(has(turns[7], 'GUILD — Contract boards and Quest Ranks') && !has(turns[7], 'QUEST — Generation: cause, body, friction'), 'turn 8 at the quest board');
            for (const n of [11, 12]) assert.ok(!has(turns[n - 1], 'GUILD — Promotion and placement') && !has(turns[n - 1], 'GUILD — Contract boards and Quest Ranks'), `turn ${n}: the rat fight`);
        }
    }
    assert.ok(load.reduce((a, b) => a + b, 0) / load.length < 1000, `average World Info load ${Math.round(load.reduce((a, b) => a + b, 0) / load.length)} tokens`);
});

test('v0.15: the Lore Bridge names fire only realm, town and the Guild hall entry; detail cards need their own words', () => {
    // realm and city names (and the engine's own places) must never be the trigger of culture, species or legend cards
    const names = new Set([...product.locations.values()].map((l) => l.name));
    for (const id of product.start.start_locations) for (const p of seedPlaces(product, product.locations.get(id), 'start').places) names.add(p.name);
    const fires = (text) => entries.filter((e) => !e.constant && e.key.some((k) => matchKey(text, k, e)) && !(e.selective && e.keysecondary.some((k) => matchKey(text, k, e))));
    for (const n of names) {
        const extra = fires(n).filter((e) => !/^(REALM|LOCATION SEED) — /.test(e.comment)).map((e) => e.comment);
        assert.deepEqual(extra, n === "Adventurers' Guild hall" ? ["GUILD — Adventurers' Guild and rank systems"] : [], n);
    }
    for (const e of entries.filter((x) => !/^(REALM|LOCATION SEED|CORE) — /.test(x.comment))) {
        for (const k of e.key) assert.ok(![...names].some((n) => n.toLowerCase() === k.toLowerCase()), `${e.comment}: "${k}" is a bridge name`);
    }
    // a bridge site named after a creature: the inn's sign is no boar (one regex key), a boar in the story is, at that inn too
    const boar = (text) => fires(text).some((e) => e.comment === 'SPECIES — Boars');
    assert.deepEqual(fires("Alderwatch\nInn with the painted boar's head").map((e) => e.comment), ['REALM — Valedorn Crown', 'LOCATION SEED — Alderwatch']);
    assert.ok(!boar("We met at the Boar’s Head.") && boar('A wild boar breaks from the brush.') && boar('Boars root along the hedge.'));
    assert.ok(boar("Alderwatch\nInn with the painted boar's head\nA young boar has got into the inn yard."), 'a boar at the inn of that name');
    assert.ok(!boar("The Wild Boar's Head") && boar('a wild boar') && boar('An old tusker.'), 'no plain key undoes the exception');
    // legends (GPT-L15-03): no wooden bridge or singer alone; the landmark, the town's name, a ballad or the Guild's roll of the lost
    const legend = (text) => fires(text).filter((e) => e.comment.startsWith('LEGEND — ')).map((e) => e.comment);
    assert.deepEqual(legend('The old timber bridge creaks. The bard by the hearth calls for ale; the minstrel passes the cap.'), []);
    assert.deepEqual(legend('Why is it called Ashbridge?'), ['LEGEND — The Ash of the Bridge (L1)']);
    assert.deepEqual(legend('an old blackened beam set into the parapet'), ['LEGEND — The Ash of the Bridge (L1)']);
    // Ashbridge's landmark and custom exactly as content/lore.json gives them to the engine's SETTLEMENT line
    const ashbridge = loreJson.locations.find((l) => l.name === 'Ashbridge').character;
    for (const t of [ashbridge.landmark, ashbridge.custom]) assert.deepEqual(legend(t), ['LEGEND — The Ash of the Bridge (L1)'], t);
    assert.deepEqual(legend('She sings an old ballad.'), ['LEGEND — The Grey Ford Company (L2)']);
    assert.deepEqual(legend('Beside the board hangs a roll of the lost.'), ['LEGEND — The Grey Ford Company (L2)']);
    // class lore needs a class word: a rogue wolf or a warrior at the gate is no question about paths
    assert.deepEqual(fires('A rogue wolf; the warrior at the gate; a mage light; a ranger of the woods.').filter((e) => e.comment.startsWith('CLASS LORE')), []);
    assert.ok(fires('What does the Rogue path look like?').some((e) => e.comment === 'CLASS LORE — Rogues and duelists'));
    // registration is where a class is named aloud (corpus: "register me as a Rogue")
    assert.ok(fires('I ask the clerk to register me as a Rogue.').some((e) => e.comment === 'CLASS LORE — Rogues and duelists'));
    assert.ok(fires('Sign me in as a Mage.').some((e) => e.comment === 'CLASS LORE — Mages'));
    // figurative words stay quiet: ghost of a smile, high spirits, a beast of a day, an animal noise
    assert.deepEqual(fires('the ghost of a smile, high spirits, a beast of a day, an animal noise, a wagon, the academy gate').map((e) => e.comment), []);
});

test('v0.15: culture is tendency, legends are tales, and the Guild and board text follows the .286 engine', () => {
    const entry = (c) => entries.find((e) => e.comment === c)?.content || '';
    for (const r of ['Valedorn Crown', 'Caelreth', 'Duskreach', 'Ashen Scale Dominion', 'Verdant Fang Court']) assert.match(entry(`REALM — ${r}`), /\nWAYS \(tendencies, not rules\): /, r);
    const legends = entries.filter((e) => e.comment.startsWith('LEGEND — '));
    assert.equal(legends.length, 2);
    for (const l of legends) {
        assert.match(l.content, /\[TALES, NOT TRUTH\]/);
        assert.ok(l.content.endsWith('No relic, heir, survivor, proof, treasure or place of this tale exists until play establishes it in the world; do not present one.'), l.comment);
    }
    // the week: Day 1 is a Hearthday; no entry uses an Earth weekday name
    assert.match(entry('CALENDAR — The common week'), /Day 1 was a Hearthday/);
    for (const e of entries) assert.doesNotMatch(e.content, /\b(Monday|Tuesday|Wednesday|Thursday|Friday|Saturday|Sunday)\b/, e.comment);
    // the plate the engine hands over at registration (src/v4/guild.js) is the plate of the emblem card
    assert.match(entry('GUILD — Emblem, plate and hall customs'), /the Guild plate, a palm-sized plate of dark steel/);
    // engine .286: proof is what the engine names, a new board each Guild day nobody else empties, registration at Novice
    assert.match(entry("GUILD — Adventurers' Guild and rank systems"), /checks the proof the engine names for it/);
    assert.doesNotMatch(entry("GUILD — Adventurers' Guild and rank systems"), /client bonus|examine trophies/);
    assert.match(entry('GUILD — Contract boards and Quest Ranks'), /never take a listing Alaric is shown/);
    assert.match(entry('GUILD — Promotion and placement'), /Every new member registers as Novice/);
    assert.doesNotMatch(entry('POWER — Class Evolution generation body'), /generate 2-4 plausible options/);
    // GPT-L15-02: Power Rank is the objective Evolution band set by Level (canon, #11), not fighting strength
    assert.match(entry("GUILD — Adventurers' Guild and rank systems"), /POWER RANK \(F \/ E \/ D \/ C \/ B \/ A \/ S\) is a person's objective Evolution band, set by Level, with or without membership; the Guild cannot grant it\./);
    // GPT-L15-01: customs stay customs: no chit that passes the next toll, no curfew on the dead, no guaranteed outcome of a rite
    assert.doesNotMatch(entry('SUBCULTURE — River folk: tolls, barges, ferries'), /lets a carter pass/);
    assert.doesNotMatch(entry('WORLD — The restless dead'), /for good/);
    assert.match(entry('CALENDAR — The common week'), /no trader or Guild hall need close/);
    assert.doesNotMatch(entry('REALM — Valedorn Crown'), /without papers suspect/);
    // the Guild's roll of the lost leaves the Grey Ford Company's fate open (L2: "marks them missing")
    assert.doesNotMatch(entry('GUILD — Emblem, plate and hall customs'), /who died/);
    // #15-#19 are world knowledge about fighting traditions, no evolution-option scaffolds and no Base Class rules (#13 has them)
    const classLore = entries.filter((e) => e.comment.startsWith('CLASS LORE — '));
    assert.equal(classLore.length, 5);
    for (const e of classLore) {
        assert.match(e.content, /\[WORLD KNOWLEDGE\]/, e.comment);
        assert.doesNotMatch(e.content, /SCAFFOLD|Plausible axes|options|Favored Stats|STR\/|AGI\/|INT\/|VIT\/|druid/, e.comment);
    }
    assert.ok(!entries.some((e) => /EVOLUTION SEED BODY/.test(e.content)));
});
