// .281 Etappe 9, Teil B – gestufte Verzeichnisse für Planner und Extractor (F5b; Fachplan F §3.3.5, §3.5, §3.6, §3.7,
// §10.3 F5b; F-P7/ENT-325, ENT-267, ENT-333, ENT-334). New mechanism behind the switch "Verzeichniskappen"
// (settings.catalogCaps, on unless false): a target proof (Sollnachweis) per protective limit, no artificial red case
// per plan entry.
//   STUFEN       each directory of the CATALOG has a protected tier (what the turn refers to or mechanically needs, and
//                the known names of his message and of the last reply) and a ranked tier up to the plan's starting cap
//                (PLACES 24, OBJECTS 16 in full, QUESTS 6 in detail, PRESENT 12 in full, ANCESTRY 24); what a cap leaves
//                out is short or found by its name; every id stays a valid reference (schema, validator, agency guard)
//   SCHALTER     off: the directories of .280 (no tiers, the full GEAR MARKET in every catalog); the setting reaches the
//                planner's and the extractor's requests
//   GEAR MARKET  in full in a trade or an equipment trade of this turn (the narrator's K3 rule), else compact: one line
//                for the planner, BASES and QUALITY for the extractor (what a gear offer line needs in any reply)
//   M-R          known places a cap leaves out are reached by their names (100 %, no duplicate), every person and thing
//                of the catalog by its id
//   WISSEN       only what Alaric knows comes into a tier: a place he has not learned of, a person he never met and a
//                thing elsewhere stay out, whatever his message names
import test from 'node:test';
import assert from 'node:assert/strict';
import { loadProductContent } from '../helpers.js';
import { campaign, say, inject, GO } from './patch8_lib.js';
import { buildCatalog, extractorCatalog } from '../../src/v4/catalog.js';
import { catalogText, catalogIds } from '../../src/v4/interpret.js';
import { gearBases, gearMarketText } from '../../src/v4/items.js';
import { resolvePlaceRef, knownPlaceIds } from '../../src/v4/place_book.js';
import { resolvePersonRef } from '../../src/v4/identity.js';
import { DIRECTORY_CAPS, DIRECTORIES } from '../../src/context_sources.js';
import { prepareGenerationAsync, extractionRequest, processReplyAny } from '../../src/v4/runtime.js';
import { rec } from '../../src/host.js';

const content = await loadProductContent();
const WORDS = ['Ashen', 'Birch', 'Cobble', 'Dovecote', 'Elder', 'Fuller', 'Gable', 'Hazel', 'Iron', 'Juniper', 'Kestrel', 'Linden',
    'Miller', 'Nettle', 'Osier', 'Pewter', 'Quarry', 'Rowan', 'Saddler', 'Tanner', 'Umber', 'Vintner', 'Willow', 'Yarrow',
    'Alder', 'Bramble', 'Chandler', 'Drover', 'Ember', 'Furrow', 'Glover', 'Heron', 'Ivy', 'Joiner', 'Kiln', 'Lark', 'Mason',
    'Nutmeg', 'Orchard', 'Plover', 'Reed', 'Sorrel', 'Thatcher', 'Vane', 'Weaver'];
const PERSON = (id, name, at, more = {}) => ({ t: 'entity.created', d: { entity: { id, kind: 'npc', name, descriptors: ['townsfolk'], traits: '', status: 'alive', at, created: { turn: 0, minute: 0 }, source: { kind: 'narration', msg: 1 }, card: {}, template: 'commoner', ...more } } });
const THING = (id, name, holder, more = {}) => ({ t: 'object.created', d: { object: { id, name, kind: 'item', stack: false, qty: 1, unit: null, holder, marks: [], for_quests: [], source: { turn: 0, how: 'story' }, ...more } } });
const QUEST = (i, title) => ({ t: 'quest.created', d: { quest: { id: `quest.job_${i}`, title, kind: 'guild_contract', status: 'active', rank: 'F', payout_gold: 40 + i, notes: [], details: [], proof: [], history: [],
    desired_end_state: `${title} is done.`, objectives: [{ id: 'o1', verb: 'DELIVER', what: `parcel ${i}`, qty: 1, status: 'open' }] } } });
const PLAYER = '*I tell Wenna Hale about the Glass Pier and the Sunken Vault, check my Brass Compass and think of the Lantern Oil for the Shrine, of Corvin Ash and his Silver Key.*';
const REPLY = 'Wenna Hale shrugs. "The Glass Pier is a long way off," she says, "farther than Ember Yard." Corvin Ash, she adds, keeps a Silver Key.';

/**
 * A world of a long campaign, in memory (a test precondition, not play): at the roadside verge outside Alderwatch, 40
 * places of the town beside him (Bramble Yard visited, Cobble Yard with a population, the newest six made by the story
 * last), a place of another realm he knows, one of this
 * town he has not learned of; 30 things of his (an old Brass Compass, a contract's parcel); 9 active contracts; 15 people
 * here (one a companion); Dole Merrow, met and elsewhere; Corvin Ash, never met, with his Silver Key.
 */
async function crowded() {
    const g = await campaign(content);
    const at = g.state().scene.at;
    const ev = [];
    for (let i = 0; i < 40; i++) ev.push({ t: 'place.created', d: { place: { id: `loc.alderwatch.yard_${i}`, name: `${WORDS[i]} Yard`, kind: 'site', parent: 'loc.alderwatch', realm: 'realm.valedorn_crown', by: 'reply',
        ...(i === 2 ? { population: { species: 'grey wolf', anchor: 'canine', levels: [1, 2] } } : {}) } } });
    ev.push({ t: 'place.updated', d: { id: 'loc.alderwatch.yard_25', set: { visited: { turn: 0, minute: 0 } } } });
    ev.push({ t: 'place.created', d: { place: { id: 'loc.glassmere.glass_pier', name: 'the Glass Pier', kind: 'site', parent: 'loc.glassmere', realm: 'realm.caelreth', by: 'reply' } } });
    ev.push({ t: 'place.created', d: { place: { id: 'loc.alderwatch.sunken_vault', name: 'the Sunken Vault', kind: 'site', parent: 'loc.alderwatch', realm: 'realm.valedorn_crown', by: 'reply', known: 'unknown' } } });
    for (let i = 0; i < 9; i++) ev.push(QUEST(i, i === 4 ? 'Lantern Oil for the Shrine' : `${WORDS[i]} Parcel Run`));
    ev.push(THING('obj.brass_compass', 'Brass Compass', { entity: 'pc' }));
    ev.push(THING('obj.parcel_7', 'parcel 7', { entity: 'pc' }, { for_quests: ['quest.job_7'] }));
    for (let i = 0; i < 28; i++) ev.push(THING(`obj.trinket_${i}`, `${WORDS[i]} trinket`, { entity: 'pc' }));
    for (let i = 0; i < 15; i++) {
        const id = `npc.towns_${i}`;
        ev.push(PERSON(id, i === 13 ? 'Wenna Hale' : `${WORDS[i + 20]} Townsman`, at, { descriptors: [i === 13 ? 'chandler' : 'townsfolk'] }));
        ev.push({ t: 'knowledge.gained', d: { who: id, about: 'f.pc.appearance', stance: 'knows', source: 'witnessed', turn: 0, minute: 0 } });
        ev.push({ t: 'scene.entered', d: { id, band: 'SHORT' } });
    }
    ev.push({ t: 'party.member', d: { who: 'npc.towns_14', mode: 'follow', standard: true, combat: false, watch: false, at, previous: 0 } });
    ev.push(PERSON('npc.dole', 'Dole Merrow', 'loc.alderwatch.guild_hall', { known_name: 'Dole' }));
    ev.push({ t: 'knowledge.gained', d: { who: 'npc.dole', about: 'f.pc.appearance', stance: 'knows', source: 'witnessed', turn: 0, minute: 0 } });
    ev.push(PERSON('npc.corvin', 'Corvin Ash', 'loc.crownheart'));
    ev.push(THING('obj.silver_key', 'Silver Key', { entity: 'npc.corvin' }));
    inject(g, ev);
    return g;
}
const tiered = (s, o = {}) => buildCatalog(s, content, { known: true, c: true, mentions: `${PLAYER}\n${REPLY}`, player: PLAYER, ...o });
const line = (text, head) => text.split('\n').find((l) => l.startsWith(head)) || '';
const entries = (l) => (l.replace(/^[^:]+: /, '').match(/(?:^| · )((?:loc|realm|obj|item|quest|npc)\.[^\s(]+)/g) || []).map((x) => x.replace(/^ · /, ''));

// ------------------------------------------------------------------------------------------------ STUFEN
test('Verzeichnisse (F5b §3.3.5): protected tier always, ranked tier up to the starting cap, the rest short or by name; every id stays valid', async () => {
    const s = (await crowded()).state();
    const c = tiered(s);
    const text = catalogText(c);
    // the register holds the directories with the plan's starting caps (§3.3.5, §3.7)
    // ADAPTED (Arch-P3): PLACE ANCESTRY and its directory are removed (§13.8)
    assert.deepEqual(DIRECTORY_CAPS, { places: 24, objects: 16, quests: 6, present: 12 });
    for (const d of DIRECTORIES) for (const k of ['roles', 'klasse', 'perspektive', 'kappe', 'wachstum', 'geschuetzt', 'gereiht', 'rest']) assert.ok(d[k], `${d.id}.${k}`);
    // PLACES: 24 shown. Protected: the town and its hall, a known place of another realm his message names (no candidate
    // of the list otherwise), Ember Yard the last reply names. Ranked: the visited Bramble Yard first, the town's newest
    // places, the realm's capital, the Dungeon near, then never visited yards in the order of the list
    // ADAPTED (Arch-P3, §13.3.4/§13.8): the flat world lists no siblings or children of the place he is at; the yards of the
    // town come in only as the town's newest places or as named; the rest he reaches by name (M-R below). The cap is not
    // reached in this scene any more
    const places = entries(line(text, 'PLACES: '));
    assert.equal(places.length, 11);
    for (const id of ['loc.alderwatch', 'loc.alderwatch.guild_hall', 'loc.glassmere.glass_pier', 'loc.alderwatch.yard_28',
        'loc.alderwatch.yard_39', 'loc.alderwatch.yard_35', 'loc.crownheart', 'loc.old_crown_catacombs']) assert.ok(places.includes(id), id);
    // (of the town's six newest places one is the Sunken Vault he has not learned of: five come in)
    for (const id of ['loc.alderwatch.yard_12', 'loc.alderwatch.yard_27', 'loc.alderwatch.yard_34']) assert.ok(!places.includes(id), `${id}: a never visited yard of the ranked tier gives way`);
    assert.doesNotMatch(line(text, 'PLACES: '), /more places he knows/); // ADAPTED (Arch-P3): the cap is not reached here
    // OBJECTS: 16 in full (his equipment, the named compass, the contract's parcel, his newest things), the rest short
    const full = entries(line(text, 'OBJECTS: ')), short = entries(line(text, 'OBJECTS (more held by Alaric, short): '));
    assert.equal(full.length, 16);
    for (const id of ['item.starter_arcane_staff_r2', 'obj.brass_compass', 'obj.parcel_7', 'obj.trinket_27']) assert.ok(full.includes(id), id);
    assert.ok(short.includes('obj.trinket_0') && short.includes('item.small_pouch'), 'older things of his are short');
    assert.equal(full.length + short.length, c.objects.length);
    // QUESTS: six in detail (the named Lantern Oil among them), the others short with title and status
    const quests = entries(line(text, 'QUESTS: ')), shortQuests = entries(line(text, 'QUESTS (more, short): '));
    assert.equal(quests.length, 6);
    assert.ok(quests.includes('quest.job_4'));
    assert.deepEqual([...quests, ...shortQuests].sort(), c.quests.map((q) => q.id).sort());
    assert.match(line(text, 'QUESTS (more, short): '), /quest\.job_8 \(Iron Parcel Run · active\)/);
    // PRESENT: the scene stays visible: all 15 by id and handle; twelve with their label, the companion and the one his
    // message names among them
    const present = line(text, 'PRESENT: ');
    assert.equal((present.match(/npc\.towns_\d+ \[/g) || []).length, 15);
    assert.equal((present.match(/npc\.towns_\d+ \[[^\]]+\] \(/g) || []).length, 12);
    for (const id of ['npc.towns_13', 'npc.towns_14']) assert.match(present, new RegExp(`${id} \\[[^\\]]+\\] \\(`), id);
    // every id stays a valid reference: the schema's ids are those of the full directories
    const sorted = (ids) => Object.fromEntries(Object.entries(ids).map(([k, v]) => [k, [...v].sort()]));
    assert.deepEqual(sorted(catalogIds(c)), sorted(catalogIds(buildCatalog(s, content, { known: true, c: true, caps: false }))));
    // the extractor: the same tiers; PLACE ANCESTRY: the chain of here and of this turn's destination, then the places
    // shown with a population
    const x = extractorCatalog(s, content, { c: true, known: true, extraPlaces: ['loc.glassmere.glass_pier'], input: `${PLAYER}\n${REPLY}` });
    assert.equal(entries(line(x.text, 'PLACES: ')).length, 12, 'and the realm itself'); // ADAPTED (Arch-P3): no sibling listing
    // ADAPTED (Arch-P3): PLACE ANCESTRY is removed (§13.8); the extractor catalog has no such line
    assert.doesNotMatch(x.text, /PLACE ANCESTRY/);
    assert.deepEqual(new Set(x.places), new Set(extractorCatalog(s, content, { c: true, known: true, caps: false, extraPlaces: ['loc.glassmere.glass_pier'] }).places));
    assert.deepEqual(x.objects, c.objects.map((o) => o.id));
});

// ------------------------------------------------------------------------------------------------ SCHALTER
test('Schalter "Verzeichniskappen" aus: the directories of .280, also in the planner\'s and the extractor\'s requests', async () => {
    const g = await crowded();
    const s = g.state();
    const off = buildCatalog(s, content, { known: true, c: true, caps: false, mentions: PLAYER, player: PLAYER });
    const text = catalogText(off);
    assert.equal(off.directory, undefined);
    assert.equal(entries(line(text, 'PLACES: ')).length, off.places.length, 'every place of the list');
    assert.doesNotMatch(text, /more places he knows|\(more, short\)|\(more held by Alaric, short\)/);
    assert.equal(entries(line(text, 'OBJECTS: ')).length, off.objects.length);
    assert.ok(!off.places.some((p) => p.id === 'loc.glassmere.glass_pier'), 'no mentions are taken in');
    assert.ok(text.includes(gearMarketText(content, false, 'catalog')), 'the full GEAR MARKET in every catalog');
    // the setting reaches the planner's request (default on; off with catalogCaps: false)
    const asked = [];
    const plan = JSON.stringify({ commands: [] });
    const llm = async (req) => { asked.push(req); return req.purpose.startsWith('plan') ? plan : g.llm(req); };
    for (const settings of [{ planner: true }, { planner: true, catalogCaps: false }]) {
        const chat = structuredClone(g.chat);
        chat.push({ mes: '*I look around the verge.*', is_user: true, is_system: false, extra: {} });
        await prepareGenerationAsync(chat, content, { type: 'normal', settings, llm });
    }
    const users = asked.filter((r) => r.purpose === 'plan').map((r) => r.messages.find((m) => m.role === 'user').content);
    assert.equal(users.length, 2);
    assert.match(users[0], /GEAR MARKET — compact/);
    // ADAPTED (Arch-P3): the places cap is not reached in this scene any more (no sibling listing); the compact GEAR
    // MARKET above shows the caps on
    assert.ok(users[1].includes(gearMarketText(content, false, 'catalog')));
    assert.doesNotMatch(users[1], /more places he knows/);
    // and the extractor's
    await say(g, '*I look around the verge.*');
    g.chat.push({ mes: 'The verge is quiet.', is_user: false, is_system: false, extra: {} });
    const id = g.chat.length - 1;
    assert.ok(processReplyAny(g.chat, id, content, {}).extract);
    assert.equal(rec(g.chat[id]).extraction.status, 'pending');
    const on = extractionRequest(g.chat, id, content).messages.at(-1).content, offX = extractionRequest(g.chat, id, content, { catalogCaps: false }).messages.at(-1).content;
    assert.match(on, /GEAR MARKET — compact \(no trade before this reply\)/);
    assert.ok(offX.includes(gearMarketText(content, false, 'catalog')));
    // ADAPTED (Arch-P3): the places cap is not reached in this scene any more (no sibling listing); the compact GEAR MARKET shows the caps on
    assert.doesNotMatch(offX, /more places he knows/);
});

// ------------------------------------------------------------------------------------------------ GEAR MARKET
test('GEAR MARKET (F-P7/ENT-325): in full in a trade or an equipment trade of this turn, else compact; the extractor keeps BASES and QUALITY', async () => {
    const g = await campaign(content);
    const s = g.state();
    const gm = (state, o = {}) => ({ p: buildCatalog(state, content, { known: true, c: true, ...o }).gear_market, x: extractorCatalog(state, content, { known: true, c: true, ...o }).catalog.gear_market });
    const full = gearMarketText(content, false, 'catalog');
    // no trade: one line for the planner; the vocabulary a gear offer line needs for the extractor (an unknown base grants
    // no equipment)
    let r = gm(s);
    assert.match(r.p, /^GEAR MARKET — compact \(no trade here now\)/);
    assert.ok(r.p.length < 250 && !/BASES/.test(r.p));
    assert.match(r.x, /^GEAR MARKET — compact \(no trade before this reply\): a regular F equipment offer line needs one base and one quality\. Supported categories: staff\/wand \(weapon\);.* BASES/);
    for (const b of gearBases(content)) assert.ok(r.x.includes(b.id), b.id);
    for (const q of content.gear.instances.quality) assert.ok(r.x.includes(q.tier), q.tier);
    assert.ok(r.x.length < full.length * 0.7);
    // his own words of an equipment trade at a seller (the narrator's K3 rule): in full, for both
    inject(g, [PERSON('npc.smith', 'Brannoc', s.scene.at, { descriptors: ['blacksmith'] }), { t: 'scene.entered', d: { id: 'npc.smith', band: 'SHORT' } }]);
    const smith = g.state();
    r = gm(smith, { player: 'I ask Brannoc whether he can sell me a sword', outcome: { c: true } });
    assert.equal(r.p, full);
    assert.equal(r.x, full);
    assert.match(gm(smith, { player: 'I ask Brannoc about the weather' }).p, /compact/, 'no equipment words of his: compact');
    // a trade here now (an open offer of a present seller), or his own open purchase: in full
    inject(g, [{ t: 'offer.created', d: { offer: { id: 'offer.bread', seller: 'npc.smith', at: s.scene.at, status: 'open', canon: false, turn: 0, lines: [{ id: 'l1', what: 'loaf of bread', kind: 'goods', qty: 1, price_gold: 2 }] } } }]);
    assert.equal(gm(g.state()).p, full);
    const g2 = await campaign(content);
    inject(g2, [{ t: 'decision.opened', d: { decision: { id: 'dec.1', kind: 'purchase', what: 'rope', seq: 1 } } }]);
    assert.equal(gm(g2.state()).p, full);
    // in a fight: compact (no market in combat), whatever his words
    const fight = structuredClone(smith);
    fight.encounter = { combatants: {}, log: [] };
    assert.match(gm(fight, { player: 'I want to buy a sword' }).p, /compact/);
});

// ------------------------------------------------------------------------------------------------ M-R
test('M-R (ENT-267, ENT-334): every known place a cap leaves out is reached by its name, also through the GO path, never as a duplicate; people and things by their ids', async () => {
    const g = await crowded();
    const s = g.state();
    const c = tiered(s);
    const shown = new Set(c.directory.places.shown);
    // ADAPTED (Arch-P3, §13.3.4/§13.8): no sibling listing; every known place the catalog does not show is reached by name
    const left = knownPlaceIds(s).filter((id) => id.startsWith('loc.alderwatch.yard_') && !shown.has(id)).map((id) => ({ id }));
    assert.ok(left.length >= 21, String(left.length));
    // the place book finds each by its name (100 %, no new place)
    for (const p of left) assert.deepEqual(resolvePlaceRef(s, { new: s.places[p.id].name }), { existing: p.id }, p.id);
    // the product path: the planner names one he does not see as {new}; the GO goes to the known place, no duplicate
    const target = s.places[left.at(-1).id];
    await say(g, `*I make my way to ${target.name}.*`, GO({ new: target.name }, `I make my way to ${target.name}`));
    const after = g.state();
    const out = rec(g.chat.at(-1)).events.find((e) => e.t === 'outcome.recorded')?.d.outcome;
    assert.ok(out?.auth?.gos?.some((x) => x.to === target.id), JSON.stringify(out?.auth?.gos));
    assert.equal(Object.values(after.places).filter((p) => p.name === target.name).length, 1);
    // people: every person here by id (the scene stays visible); a person he met who is elsewhere by her call name
    const text = catalogText(c);
    for (const id of s.scene.present.filter((x) => x !== 'pc')) assert.ok(text.includes(`${id} [`), id);
    assert.deepEqual(resolvePersonRef(s, 'Dole'), { existing: 'npc.dole', short: true });
    // things: every thing of the catalog by its id, in full or short
    for (const o of c.objects) assert.ok(text.includes(`${o.id} (`), o.id);
});

// ------------------------------------------------------------------------------------------------ WISSEN
test('Kein Wissensleck (§3.5, ENT-333): only what Alaric knows comes into a tier, whatever his message or the reply names', async () => {
    const s = (await crowded()).state();
    for (const c of [tiered(s), extractorCatalog(s, content, { c: true, known: true, input: `${PLAYER}\n${REPLY}`, player: PLAYER }).catalog]) {
        const text = catalogText(c);
        assert.ok(!text.includes('sunken_vault') && !/Sunken Vault/.test(text), 'a place he has not learned of');
        assert.ok(!text.includes('npc.corvin') && !/Corvin/.test(text), 'a person he never met, not here');
        assert.ok(!text.includes('obj.silver_key') && !/Silver Key/.test(text), 'a thing elsewhere');
        assert.ok(!text.includes('npc.dole'), 'a person he met who is elsewhere is no entry of PRESENT');
        // a known place of another realm, named: protected, by the place book's perspective
        assert.ok(c.directory.places.shown.includes('loc.glassmere.glass_pier'));
    }
    // the names alone: nothing of the world he does not know comes in by being named
    const bare = buildCatalog(s, content, { known: true, c: true, mentions: 'the Sunken Vault, Corvin Ash, the Silver Key' });
    assert.deepEqual(bare.directory.places.shown, tiered(s, { mentions: '' }).directory.places.shown);
});
