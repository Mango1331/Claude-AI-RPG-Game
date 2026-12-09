// .281 Etappe 6, Teil A – ein Profilpfad für Ausrüstung (Wirtschaftsreview B7, I3, I5, S3; I1 nur protokolliert;
// ENT-364, ENT-316; Fachplan E §B4 und Ergänzung vom 01.12.2026; Fachplan G §5.2 als Vorbereitung, G-K1 nicht gebaut).
// One cause, PROFILPFAD_VERSTREUT: the piece worn was built at six places from single fields, each with its own choice.
//   1. One piece, one profile (S3, I5): object or template → the piece worn → back to a concrete thing, through
//      src/v4/items.js (gearProfile, wornPiece, pieceObject, pieceReturn). Rank, quality, values, base, a later field
//      of the profile (a trait of Fachplan G §5.1, which nothing reads yet) and the object's identity and origin survive
//      Alaric's equip and unequip, a sale to a companion, the companion's equip and handing back, a companion's fall
//      (loot) and a surrender of a template piece; every step folds to the same state (reload), a revision of the
//      equip books the same piece. A template is resolved by its id, a shared display name explicitly (I5).
//   2. Loot gets the piece's own Rank, never its carrier's (B7): a Level 16 person's F starter kit is F loot. The
//      region's invariant (src/validate.js STATE_REGIONS.equipment): a piece's object is there, held by its wearer,
//      worn once, and the piece shows its profile's values.
//   3. Typed before named (I3): a creature's body material is no food by its species' word; a thing typed as no
//      equipment gets no gear values from a word of its name at the equip.
// Fixtures: user21_276 (Glassmere Guild hall after the turn-in, four companions present). "until .280" marks a case
// red on 502b4c76; the rest are protection cases.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { gunzipSync } from 'node:zlib';
import { loadProductContent } from '../helpers.js';
import { foldChat, rec } from '../../src/host.js';
import { applyEvent } from '../../src/state.js';
// ADAPTED (Arch-P3, area model): the recordings' hunts predate areas (no migration of old saves); exactly they are excepted
import { validateRecorded as validateState } from '../helpers/area_model.js';
import { prepareGenerationAsync, processReplyAny, runExtraction } from '../../src/v4/runtime.js';
import { partyDecision, bindPartyEquipment } from '../../src/party.js';
import { allyReceiptEvents } from '../../src/v4/surrender.js';
import { bookSale } from '../../src/v4/trade.js';
import { lootEvents } from '../../src/v4/loot.js';
import { materialise } from '../../src/engine.js';
import { setFactEvents } from '../../src/knowledge.js';
import { Dice } from '../../src/rng.js';
import * as Items from '../../src/v4/items.js';

const content = await loadProductContent();
const { itemProfile, gearOf, useOf, rankRefusal } = Items;
const u21 = gunzipSync(fs.readFileSync(new URL('./fixtures/user21_276.jsonl.gz', import.meta.url))).toString().split('\n').filter(Boolean).slice(1).map((l) => JSON.parse(l));
const BRENNA = 'npc.brenna', SERA = 'npc.sera', TAM = 'npc.tam';
const BLADE = 'obj.test.blade';
// a piece with a profile of its own, and a field no code of this build knows (Fachplan G §5.1 trait): it must go along
const PROFILE = { ...itemProfile(content, { name: 'fine F-Rank longsword', balance: true }), trait: { scope: 'always', condition: null, effects: [{ kind: 'resist', damage_type: 'magical', pct: 5 }] } };
const PROVENANCE = { origin: 'commission', maker: 'npc.harl', place: 'loc.glassmere', turn: 3 };

const state = (chat) => foldChat(chat).state;
function inject(chat, events) { rec(chat.findLast((m) => m.extra?.avereth?.events)).events.push(...events); }
/** One player message through the product's host path, the planner answering `commands`. */
async function say(chat, text, commands) {
    chat.push({ mes: text, is_user: true, is_system: false, extra: {} });
    await prepareGenerationAsync(chat, content, { type: 'normal', settings: { planner: true }, llm: async (req) => (req.purpose.startsWith('plan') || req.purpose.startsWith('interpret') ? JSON.stringify({ commands: commands.map((c, i) => ({ seq: i + 1, quote: text, ...c })) }) : null) });
    return rec(chat.at(-1));
}
/** The narrator's reply through the product's host path; the extractor reports nothing. */
async function reply(chat, prose) {
    chat.push({ mes: prose, is_user: false, is_system: false, extra: {} });
    const id = chat.length - 1;
    const p = processReplyAny(chat, id, content, {});
    if (p.extract) await runExtraction(chat, id, content, async () => JSON.stringify({ scene: 'here', expected: {}, deltas: [] }));
}
/** A step of a product function on the folded state; its events go into the chat; the reload (fold) is that state. */
function book(chat, fn) {
    const s = structuredClone(state(chat)), events = [];
    const r = fn(s, (e) => { events.push(e); applyEvent(s, e); });
    inject(chat, events);
    assert.deepEqual(state(chat), s, 'the fold of the chat is the state');
    return { r, events, s };
}
const worn = (s, who, slot = 'weapon') => s.entities[who].sheet.equipment[slot];
/** A companion's own decision (party.js partyDecision, as world.js calls it for the reply's party report). */
const party = (s, emit, who, act, prose, more) => partyDecision(s, content, { act, who, qty: 1, quote: prose.replace(/\.$/, ''), ...more }, prose, who, emit, () => ({ ok: false }));

test('PROFILPFAD_VERSTREUT (S3, I5; ENT-364): one piece keeps its profile, identity and origin over equip, unequip, sale, a companion\'s equip and handing back, loot and surrender; every step folds to the same state and a revision books the same piece (until .280: the piece worn has no profile, a surrendered r2 dagger is worn as ATK 6)', async () => {
    const chat = u21.slice(0, 45).map((m) => structuredClone(m));
    assert.deepEqual([[BRENNA, SERA, TAM].every((id) => state(chat).scene.present.includes(id) && state(chat).party.members[id].mode === 'follow'), state(chat).encounter], [true, null], 'the hall, the companions present');
    inject(chat, [{ t: 'object.created', d: { object: { id: BLADE, name: 'fine longsword', kind: 'item', qty: 1, holder: { entity: 'pc' }, use: 'equipment', profile: PROFILE, provenance: PROVENANCE, source: { turn: 18, how: 'commission' } } } }]);
    const seen = [];
    const keep = (label, s) => seen.push([label, s.objects[BLADE].profile, s.objects[BLADE].provenance, s.objects[BLADE].source]);

    // Alaric equips it (commands.js equip): the piece worn carries the whole snapshot, its values beside it
    const r1 = await say(chat, 'I equip the fine longsword.', [{ type: 'equip', object: BLADE, slot: null }]);
    let s = state(chat);
    const piece = worn(s, 'pc');
    assert.equal(piece.object, BLADE);
    assert.deepEqual(piece.profile, PROFILE, 'until .280: the piece worn has no profile (quality, base, value and the trait lost)');
    assert.deepEqual([piece.rank, piece.atk, piece.slot], [PROFILE.rank, PROFILE.atk, PROFILE.slot]);
    assert.deepEqual(s.objects[BLADE].holder, { consumed: 'equipped' });
    assert.deepEqual(s.entities.pc.sheet.inventory.starter_arcane_staff_r2, 1, 'his staff back in his pack, by its id');
    keep('equipped', s);
    // a revision of that message (edit/regenerate): the same piece is booked again
    const equipped = r1.events.filter((e) => e.t === 'item.equipped' || e.t.startsWith('object.') || e.t === 'item.changed');
    chat.pop();
    const r1b = await say(chat, 'I equip the fine longsword.', [{ type: 'equip', object: BLADE, slot: null }]);
    assert.deepEqual(r1b.events.filter((e) => e.t === 'item.equipped' || e.t.startsWith('object.') || e.t === 'item.changed'), equipped, 'the revision books the same piece');
    await reply(chat, 'He settles the longsword at his hip.');

    // and takes it off again (pieceReturn): the object comes back as it was
    await say(chat, 'I put the longsword away.', [{ type: 'unequip', object: `item.${BLADE}` }]);
    s = state(chat);
    assert.equal(worn(s, 'pc'), undefined);
    assert.deepEqual(s.objects[BLADE].holder, { entity: 'pc' });
    keep('unequipped', s);
    await reply(chat, 'He wraps the blade.');

    // Handel: sold to Brenna at the one booking boundary (trade.js bookSale; I2: her own purse)
    const sale = book(chat, (x, emit) => bookSale(x, emit, { ref: BLADE, units: 1, buyer: BRENNA, gold: 10, what: 'fine longsword' }));
    assert.equal(sale.r?.error, undefined, sale.r?.error);
    s = state(chat);
    assert.deepEqual(s.objects[BLADE].holder, { entity: BRENNA }, 'sold to Brenna');
    keep('sold', s);

    // Brenna equips it (party.js equip): her own bound axe stays hers, the piece carries the snapshot
    const prose1 = 'Brenna equips the fine longsword.';
    const eq = book(chat, (x, emit) => party(x, emit, BRENNA, 'equip', prose1, { object: BLADE }));
    assert.notEqual(eq.r?.status, 'clarify', eq.r?.reason);
    s = state(chat);
    assert.equal(worn(s, BRENNA).object, BLADE);
    assert.deepEqual(worn(s, BRENNA).profile, PROFILE, 'until .280: the profile flattened into the piece, no snapshot');
    assert.deepEqual(s.objects['obj.npc.brenna.weapon'].holder, { entity: BRENNA }, 'her axe stays hers');
    keep('companion equipped', s);

    // and hands it back to Alaric (party.js give): taken off first, the same object
    const prose2 = 'Brenna gives Alaric the fine longsword.';
    const give = book(chat, (x, emit) => party(x, emit, BRENNA, 'give', prose2, { object: 'worn.weapon', target: 'pc' }));
    assert.notEqual(give.r?.status, 'clarify', give.r?.reason);
    s = state(chat);
    assert.deepEqual([worn(s, BRENNA), s.objects[BLADE].holder], [undefined, { entity: 'pc' }]);
    keep('handed back', s);

    // Alaric gives it to Sera, she equips it and falls: loot moves that object, never a copy (B7, S3)
    await say(chat, 'I give Sera the fine longsword.', [{ type: 'give', object: BLADE, qty: 1, to: SERA }]);
    await reply(chat, 'Sera takes the longsword.');
    s = state(chat);
    assert.deepEqual(s.objects[BLADE].holder, { entity: SERA });
    const eq2 = book(chat, (x, emit) => party(x, emit, SERA, 'equip', 'Sera equips the fine longsword.', { object: BLADE }));
    assert.notEqual(eq2.r?.status, 'clarify', eq2.r?.reason);
    assert.equal(worn(state(chat), SERA).object, BLADE);
    const before = Object.keys(state(chat).objects).length;
    book(chat, (x, emit) => {
        emit({ t: 'entity.status', d: { id: SERA, status: 'dead' } });
        const enc = { id: 'enc.test1', combatants: { pc: { id: 'pc', side: 'pc', current: { hp: 10 } }, [SERA]: { id: SERA, side: 'hostile', current: { defeated: true } } }, participation: { pc: { from: 0, qualified: true } }, defeated: [SERA] };
        for (const e of lootEvents(x, content, enc).events) emit(e);
    });
    s = state(chat);
    assert.deepEqual(s.objects[BLADE].holder, { entity: 'pc' }, 'until .280: a copy "F-Rank Fine Longsword" is made, the blade stays on her body');
    assert.equal(worn(s, SERA), undefined);
    assert.equal(Object.values(s.objects).filter((o) => /longsword/i.test(o.name)).length, 1, 'no second longsword');
    assert.equal(Object.keys(s.objects).length - before, 0, 'her pieces change hands; nothing new is made of them');
    keep('looted', s);

    // the snapshot, its trait and the object's origin are the same after every change of hands
    for (const [label, profile, provenance, source] of seen) assert.deepEqual([label, profile, provenance, source], [label, PROFILE, PROVENANCE, { turn: 18, how: 'commission' }]);

    // Kapitulation (surrender.js) with a template piece: Tam pledges the creation-kit dagger he holds (by its id, I5)
    inject(chat, [{ t: 'item.changed', d: { id: TAM, item: 'starter_dagger_r2', qty: 1, why: 'test: given to him' } }]);
    const pledge = book(chat, (x, emit) => {
        const neg = structuredClone(x);
        neg.encounter = { negotiation: { id: 'neg.test' } };
        for (const e of allyReceiptEvents(neg, content, { speaker: BRENNA, allies: [{ id: TAM, pledges: [{ object: 'item.starter_dagger_r2', qty: 1 }] }] }).events) emit(e);
    });
    const dagger = pledge.events.find((e) => e.t === 'object.created').d.object;
    assert.deepEqual(dagger.profile, Items.templateProfile?.(content, 'starter_dagger_r2'), 'until .280: no profile, only source.template');
    assert.deepEqual([dagger.profile?.base, dagger.profile?.atk], ['starter_dagger_r2', 10]);
    inject(chat, [{ t: 'object.moved', d: { id: dagger.id, to: { entity: 'pc' } } }]);
    await say(chat, 'I equip the dagger.', [{ type: 'equip', object: dagger.id, slot: null }]);
    s = state(chat);
    assert.equal(worn(s, 'pc').atk, 10, 'until .280: the name "Starter Dagger" resolved to starter_dagger, ATK 6');

    // reload and the region's invariants: the fold of the whole chat is the state, nothing worn twice or lost
    assert.deepEqual(validateState(s, content), []);
    assert.deepEqual(JSON.parse(JSON.stringify(s)).objects[BLADE].profile, PROFILE, 'a save keeps the snapshot');
});

test('PROFILPFAD_VERSTREUT (B7; ENT-364): loot has the piece\'s own Rank, never its carrier\'s; a companion\'s bound piece is F at Level 16 (until .280: "E-Rank Starter Longsword", 200 gold, an F Alaric may not wield it)', () => {
    const s = structuredClone(foldChat(u21, 45).state);
    const id = 'npc.sellsword';
    applyEvent(s, { t: 'entity.created', d: { entity: { id, kind: 'npc', name: 'Harl', template: 'adventurer', class: 'warrior', level: 16, descriptors: ['sellsword'], status: 'alive', at: s.scene.at } } });
    // .281 Etappe 6 Teil B (E1-N1, ENT-170): since then a newly materialised, actively fighting adventurer of E gets E
    // gear of a drawn quality (r281_e1.test.js); an E person whose established role is another template's keeps the F
    // kit. Harl's role is a caravan guard's, so he still wears the F starter kit this B7 case is about (the premise of
    // the test, not an assertion; every assertion below is unchanged)
    for (const e of setFactEvents(s, { s: id, p: 'occupation', o: 'caravan guard', source: { kind: 'narration', msg: 1 } })) applyEvent(s, e);
    materialise(s, content, Dice.from(s), (e) => applyEvent(s, e), id);
    assert.equal(s.entities[id].sheet.generated.rank, 'E', 'an E person');
    // a bound piece (party.js bindPartyEquipment): the object's profile is the piece's own, F, never the wearer's
    const bound = [];
    const x = structuredClone(s);
    bindPartyEquipment(x, content, id, (e) => { bound.push(e); applyEvent(x, e); });
    const made = bound.filter((e) => e.t === 'object.created').map((e) => e.d.object.profile);
    assert.deepEqual(made.map((p) => [p.rank, p.slot, p.value_gold]), [['F', 'weapon', 48], ['F', 'armor', 64]], 'until .280: a profile without a Rank');
    const region = (st) => validateState(st, content).filter((p) => /wears|worn twice|profile's/.test(p));
    assert.deepEqual(region(x), []);
    // the region's invariant (src/validate.js STATE_REGIONS.equipment) names a piece whose object lies elsewhere, one
    // worn twice and values that are not the piece's profile
    const weapon = bound.find((e) => e.t === 'object.created').d.object.id;
    const broken = structuredClone(x);
    broken.objects[weapon].holder = { loc: broken.scene.at };
    broken.entities.pc.sheet.equipment.offhand = structuredClone(broken.entities[id].sheet.equipment.weapon);
    broken.entities[id].sheet.equipment.weapon.atk += 4;
    assert.deepEqual(region(broken).sort(), [`pc offhand wears ${weapon}, held {"loc":"${broken.scene.at}"}`, `${weapon} is worn twice: pc offhand and ${id} weapon`, `${id} weapon wears ${weapon}, held {"loc":"${broken.scene.at}"}`, `${id} weapon: its values are not its profile's`].sort());
    // his fall: his generated kit is F loot with F values and guide values
    applyEvent(s, { t: 'entity.status', d: { id, status: 'dead' } });
    const enc = { id: 'enc.t1', combatants: { pc: { id: 'pc', side: 'pc', current: { hp: 10 } }, [id]: { id, side: 'hostile', current: { defeated: true } } }, participation: { pc: { from: 0, qualified: true } }, defeated: [id] };
    const loot = lootEvents(s, content, enc).events.filter((e) => e.t === 'object.created').map((e) => e.d.object);
    assert.deepEqual(loot.map((o) => [o.name, o.rank, o.profile.rank, o.profile.value_gold]), [['F-Rank Starter Longsword', 'F', 'F', 48], ['F-Rank Starter Heavy Armor', 'F', 'F', 64]], 'until .280: E-Rank, 200 and 112 cp');
    assert.equal(rankRefusal(content, 5, loot[0].profile), null, 'an F Alaric may wield it');
});

test('PROFILPFAD_VERSTREUT (I3, I5): a typed property and the real profile go before a word of the name; a shared template name resolves explicitly, not by file order', async () => {
    // I3: a creature's body material is a material, never food by its species' word (until .280: "food")
    assert.equal(useOf(content, { name: 'F-Rank Marsh Hare Pelt', kind: 'resource', material: 'pelt' }), 'consumable');
    assert.equal(useOf(content, { name: 'F-Rank Marsh Hare Pelt', kind: 'resource', material: 'pelt', use: 'tool' }), 'tool', 'a stored use stays');
    // I3: a thing typed as a tool gets no gear values from "staff" at the equip (until .280: equipped as a focus, MATK)
    const chat = u21.slice(0, 45).map((m) => structuredClone(m));
    inject(chat, [{ t: 'object.created', d: { object: { id: 'obj.test.walking_staff', name: 'walking staff', kind: 'item', qty: 1, holder: { entity: 'pc' }, use: 'tool', source: { how: 'test' } } } }]);
    const r = await say(chat, 'I take up the walking staff as my weapon.', [{ type: 'equip', object: 'obj.test.walking_staff', slot: null }]);
    assert.equal(r.events.filter((e) => e.t === 'item.equipped').length, 0, 'until .280: the walking staff is worn with MATK values');
    assert.equal(worn(state(chat), 'pc'), 'starter_arcane_staff_r2');
    // I5: a template by its id; the shared display name names the world's template, whatever the order of the file
    assert.deepEqual([gearOf(content, 'Starter Longsword')?.id, gearOf(content, 'starter_longsword_r2')?.id], ['starter_longsword', 'starter_longsword_r2']);
    const reversed = { ...content, items: new Map([...content.items].reverse()) };
    assert.equal(gearOf(reversed, 'Starter Longsword')?.id, 'starter_longsword', 'until .280: the first in the file (here starter_longsword_r2)');
    assert.deepEqual(['Starter Dagger', 'Starter Arcane Staff'].map((n) => gearOf(reversed, n)?.id), ['starter_dagger', 'starter_arcane_staff']);
    // no change of values (protection; I1 only recorded): the name's template and the two F tables stay as they were
    assert.deepEqual([itemProfile(content, { name: 'Starter Longsword' }).atk, itemProfile(content, { name: 'Starter Longsword' }).value_gold], [6, 48]);
    assert.deepEqual([itemProfile(content, { name: 'fine sword', balance: true }).atk, itemProfile(content, { name: 'fine sword' }).atk], [14, 8]);
});
