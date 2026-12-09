// Real ST host / scripted provider: the corrections from the natural NPC/PULSE pilot 01 (09.11.2026, main
// testrun_10b/npc-20261109-160250Z), played from its own original messages (tests/v4/fixtures/pilot01_npc_pulse.json.gz)
// with their original planner and extractor answers. The provider is scripted: this proves the host path (planner,
// PULSE, World, fold, save/reload), never that a free model narrates or extracts like this.
//   .175 K1: the Dungeon entry T65 (from I128): its DUNGEON AHEAD slot foes are not refused by PULSE; with an attack the
//        reply narrates, their fight opens.
//   .175 K2/D5: the bookshop T41–T43 (from I80): the Primer on sale cannot be taken; bought, it is the one from the case;
//        "tucked away" adds nothing; one Primer, 30 cp once, the same after save/reload.
//   .176 K3: the cart road T19 (from I36): the narrator's block has no GEAR MARKET; K4: the Guild turn-in T24 (from I46):
//        the clerk's return by her joined quote, her handling teaches her his completion; K7: the Primer of Guard T27
//        (from I52): the refusal tells the narrator 80 cp needed, 70 cp in his purse, 10 cp short, one purse.
//   .177 K5: Muller's debt to Hesse under the id of his promised copper T58 (from I115) leaves its words; the carter's
//        ride under a second id T61 (from I121) settles nothing of thread.t47.1; K6a: the T61 correction names the
//        crossroads, not the Woolpack, and reaches the next narrator block (T62); K8: T16 (from I31) books no
//        "name = Alaric Red" of the carter; T11 (from I21) gives Widow Hessa no descriptor "null".
//   .178 GPT review R2: the bookshop with a second Primer on display (T41–T42 from I81): the purchase is not linked to
//        either, the Primer in the case stays the shopkeeper's after the offer closed: his take is refused, one Primer
//        for 30 cp, the same after save/reload.
//   .179 GPT review of .178 (D5 provenance): Alaric sells his tin whistle to the shopkeeper by his bid; the shopkeeper
//        shelves it and offers it; Alaric's take of it is refused (it was his once, it is the shopkeeper's ware now);
//        +4 cp once, the same after save/reload.
import fs from 'node:fs';
import path from 'node:path';
import zlib from 'node:zlib';
// ADAPTED MOCK (Arch-P5; Arch-P3 area model, as tests/v4/pilot01_k4_evidence.test.js): the recording's hunts predate areas
// (no migration of old saves); the turn-in is played on the recording carried over (tests/helpers/area_model.js)
import { foldChat } from '../../src/host.js';
import { areaChat } from '../../tests/helpers/area_model.js';

const pilot = JSON.parse(zlib.gunzipSync(fs.readFileSync(new URL('../../tests/v4/fixtures/pilot01_npc_pulse.json.gz', import.meta.url))));
const raw = (i) => pilot[i].extra.avereth;
const planOf = (i) => JSON.parse(raw(i).plan.raw.at(-1));
const ATTACK = 'The nearest goblin scout lunged at Alaric, its spear driving for his ribs.';
const entryAnswer = (() => {
    const a = structuredClone(raw(130).extraction.raw);
    for (const d of a.deltas) if (['hostile', 'intent'].includes(d.type)) d.evidence = ATTACK.replace(/\.$/, '');
    return a;
})();
const turn = (key, u, r, extra = {}) => ({ key, player: pilot[u].mes, plan: planOf(u), reply: pilot[r].mes, answer: raw(r).extraction.raw, ...extra });
// ADAPTED MOCK (Arch-P5; Arch-P1C as tests/v4/pilot01_lib.js P1C_ANSWERS): T82's extractor reported 300 for the Primer's
// "three silver" (30), a coin-conversion slip A0 corrected to the words; with one coin a number other than its price words is
// no price, so the turn gets the story's own 30, the price A0 booked. Original (converted recording): price_gold 300
const shopAnswer = (() => {
    const a = structuredClone(raw(82).extraction.raw);
    for (const d of a.deltas) if (d.type === 'offer') for (const l of d.lines) if (/primer/i.test(l.what) && l.price_gold === 300) l.price_gold = 30;
    return a;
})();
export const pilot01Turns = [
    turn('p175entry', 129, 130, { reply: `${pilot[130].mes}\n\n${ATTACK}`, answer: entryAnswer }),
    turn('p175shop', 81, 82, { answer: shopAnswer }),
    { key: 'p175take', player: '*I lift the Primer out of the case and tuck it under my arm*', plan: { commands: [{ seq: 1, type: 'take', object: 'obj.t82.primer', qty: 1, quote: 'I lift the Primer out of the case' }] },
        reply: 'The shopkeeper cleared his throat and tapped the case. "That one is for sale, friend."', answer: { scene: 'here', expected: {}, deltas: [] } },
    turn('p175buy', 83, 84),
    turn('p175tuck', 85, 86),
    turn('p176road', 37, 38),
    turn('p176turnin', 47, 48),
    turn('p176short', 53, 54),
    turn('p177debt', 115, 116),
    turn('p177carter', 121, 122),
    turn('p177cairn', 123, 124),
    turn('p177name', 31, 32),
    turn('p177hessa', 21, 22),
    { key: 'p178take', player: '*I lift the other Primer out of the case as well*', plan: { commands: [{ seq: 1, type: 'take', object: 'obj.t82.primer', qty: 1, quote: 'I lift the other Primer out of the case' }] },
        reply: 'The shopkeeper laid a hand on the case. "That one\'s still for sale, friend."', answer: { scene: 'here', expected: {}, deltas: [] } },
];
const WHISTLE = { t: 'object.created', d: { object: { id: 'obj.test.whistle', name: 'tin whistle', kind: 'item', stack: false, qty: 1, unit: null, holder: { entity: 'pc' }, marks: [], for_quests: [], source: { turn: 30, how: 'story' } } } };
const whistleLine = { what: 'tin whistle', kind: 'goods', service: null, qty: 1, price_gold: 6, said: '6 gold', effect: null, teaches: null, equipment: false, base: null, quality: null, phase: 'firm', condition: null, pricing: { basis: 'total', quote: '6 gold' } };
pilot01Turns.push(
    { key: 'p179show', player: '*I show the shopkeeper my tin whistle*', plan: { commands: [] },
        reply: 'The shopkeeper turned the whistle over in his fingers. "4 gold for it."',
        answer: { scene: 'here', expected: {}, deltas: [{ scene: null, seq: 1, type: 'bid', buyer: 'npc.npcshopkeeper_primer', lines: [{ object: 'obj.test.whistle', qty: 1 }], price_gold: 4, said: '4 gold for it', phase: 'firm', condition: null, pricing: { basis: 'total', quote: '4 gold for it' } }] } },
    { key: 'p179sell', player: '*I sell him the whistle*', plan: { commands: [{ seq: 1, type: 'sell', object: 'obj.test.whistle', to: 'npc.npcshopkeeper_primer', min_gold: null, quote: 'I sell him the whistle' }] },
        reply: 'He set the whistle on the shelf by the window. "6 gold, if anyone wants a tune."',
        answer: { scene: 'here', expected: {}, deltas: [{ scene: null, seq: 1, type: 'object.move', object: 'obj.test.whistle', qty: null, to: 'loc.ashbridge.bookshop_with_the_primer' }, { scene: null, seq: 2, type: 'offer', seller: 'npc.npcshopkeeper_primer', lines: [whistleLine] }] } },
    { key: 'p179take', player: '*I take the whistle back off the shelf*', plan: { commands: [{ seq: 1, type: 'take', object: 'obj.test.whistle', qty: 1, quote: 'I take the whistle back off the shelf' }] },
        reply: 'The shopkeeper cleared his throat. "That one is mine now, friend. 6 gold."', answer: { scene: 'here', expected: {}, deltas: [] } },
);
const SECOND_PRIMER = { t: 'object.created', d: { object: { id: 'obj.test.primer_b', name: 'Primer', kind: 'item', stack: false, qty: 1, unit: null, use: 'tool', holder: { loc: 'loc.ashbridge.bookshop_with_the_primer' }, marks: [], for_quests: [], source: { turn: 40, how: 'story' } } } };
const SCOUTS = ['mon.mossback_warrens_c1_l1_e1_1', 'mon.mossback_warrens_c1_l1_e1_2', 'mon.mossback_warrens_c1_l1_e1_3'];

export async function pilot01Smoke({ page, send, idle, calls, onReload, out }) {
    const seed = async (n, mutate = null) => {
        let prefix = structuredClone(pilot.slice(0, n).map((m) => ({ name: m.is_user ? 'Alaric' : 'Avereth', ...m })));
        if (mutate) { const changed = mutate(prefix); if (Array.isArray(changed)) prefix = changed; }
        await page.evaluate(async (prefix) => { const c = SillyTavern.getContext(); c.chat.splice(0, c.chat.length, ...prefix); await c.saveChat(); await c.reloadCurrentChat(); }, prefix);
        onReload();
        await page.waitForTimeout(600);
    };
    const snapshot = () => page.evaluate(async () => {
        const { foldChat, rec } = await import('/scripts/extensions/third-party/avereth-engine/src/host.js');
        const chat = SillyTavern.getContext().chat, folded = foldChat(chat), s = folded.state;
        const last = chat.at(-1), user = [...chat].reverse().find((m) => m.is_user);
        const r = last?.is_user ? null : rec(last);
        return { errors: folded.errors, present: s.scene.present, at: s.scene.at, coin: s.entities.pc.sheet.gold, encounter: !!s.encounter, pending: (s.pending_combat || []).length,
            primers: Object.values(s.objects).filter((o) => /^primer$/i.test(o.name) && o.holder?.entity === 'pc').map((o) => o.id),
            primerAt: s.objects['obj.t82.primer']?.holder || null, slots: Object.fromEntries(Object.entries(s.entities).filter(([, e]) => e.slot).map(([id, e]) => [id, e.slot.id])),
            replyRejected: (r?.events || []).filter((e) => e.t === 'delta.rejected').map((e) => e.d.rule), corrections: r?.corrections || [],
            userResolved: (rec(user)?.events || []).filter((e) => e.t === 'cmd.resolved').map((e) => [e.d.type, e.d.status, e.d.reason || null]),
            userEvents: (rec(user)?.events || []).map((e) => e.t), extraction: r?.extraction?.status || null,
            clerkKnows: Object.keys(s.knowledge?.['npc.npcashbridge_clerk'] || {}),
            threads: Object.fromEntries(Object.entries(s.threads || {}).map(([k, t]) => [k, { text: t.text, status: t.status, who: t.who || null }])),
            carterNames: Object.values(s.facts || {}).filter((f) => f.s === 'npc.npccarter_hazel' && f.p === 'name').map((f) => f.o),
            hessa: Object.values(s.entities).find((e) => e.name === 'Widow Hessa')?.descriptors || null,
            // .190 (N2): what the player sees of the last two messages in ST's own chat view
            visible: [...document.querySelectorAll('#chat .mes')].slice(-2).map((m) => m.innerText).join('\n'),
            whistle: s.objects['obj.test.whistle']?.holder || null };
    });
    const checks = {}, evidence = [];
    const play = async (key) => {
        await send(pilot01Turns.find((t) => t.key === key).player); await idle();
        const st = await snapshot();
        evidence.push({ key, ...st, errors: st.errors.length });
        return st;
    };
    // K1: the Dungeon entry
    await seed(129);
    const e = await play('p175entry');
    checks.k1NoPulseVeto = !e.replyRejected.includes('pulse') && !e.corrections.some((c) => /no new attacker was authorized/.test(c));
    checks.k1SlotFoesHere = SCOUTS.every((id) => e.present.includes(id) && e.slots[id] === 'scouts');
    checks.k1FightOpens = (e.encounter || e.pending > 0) && !e.errors.length && e.extraction === 'applied';
    // K2/D5: the bookshop
    await seed(81);
    const shop = await play('p175shop');
    const before = shop.coin;
    const take = await play('p175take');
    checks.d5TakeRefused = take.userResolved.some(([t, st, why]) => t === 'take' && st === 'refused' && /for sale/.test(why || '')) && take.primers.length === 0 && take.primerAt?.loc === 'loc.ashbridge.bookshop_with_the_primer';
    const buy = await play('p175buy');
    checks.k2BoughtTheShownOne = JSON.stringify(buy.primers) === JSON.stringify(['obj.t82.primer']) && buy.coin === before - 30 && !buy.userEvents.includes('object.created');
    const tuck = await play('p175tuck');
    checks.k2TuckAddsNothing = JSON.stringify(tuck.primers) === JSON.stringify(['obj.t82.primer']) && tuck.coin === before - 30 && !tuck.errors.length;
    await page.evaluate(async () => { await SillyTavern.getContext().saveChat(); await SillyTavern.getContext().reloadCurrentChat(); });
    onReload(); await page.waitForTimeout(800);
    const re = await snapshot();
    checks.k2SaveReload = !re.errors.length && JSON.stringify(re.primers) === JSON.stringify(['obj.t82.primer']) && re.coin === before - 30;
    // .176 K3: no equipment catalog on the cart road
    await seed(37);
    let n = calls.length;
    const road = await play('p176road');
    const roadNarr = calls.slice(n).filter((c) => c.purpose === 'narrator').map((c) => (c.messages || []).map((m) => String(m.content)).join('\n')).join('\n');
    checks.k3NoCatalogOnRoad = roadNarr.includes('[AVERETH ENGINE') && !roadNarr.includes('GEAR MARKET') && !road.errors.length;
    // .176 K4: the clerk's return at the turn-in and her handling of it
    await seed(47, (prefix) => areaChat(prefix, foldChat)); // ADAPTED MOCK (Arch-P5, area model; see the import)
    const ti = await play('p176turnin');
    checks.k4ClerkReturns = ti.present.includes('npc.npcashbridge_clerk') && !ti.replyRejected.includes('met_evidence') && !ti.replyRejected.includes('desk_handler');
    checks.k4HandlerKnows = ti.clerkKnows.includes('f.pc.completed.quest.cull_the_millpond_gnasher');
    // .176 K7: the refusal names the purse, the price, what is missing and the one purse
    await seed(53);
    n = calls.length;
    const sh = await play('p176short');
    const shortNarr = calls.slice(n).filter((c) => c.purpose === 'narrator').map((c) => (c.messages || []).map((m) => String(m.content)).join('\n')).join('\n');
    // Arch-P5 (Arch-P1C, as tests/v4/pilot01_k7_shortfall.test.js): one coin, no ladder to explain (A0: "no coin needs changing")
    checks.k7ShortfallToNarrator = /80 gold needed; he has 70 gold, 10 gold short/.test(shortNarr) && /Gold is the one coin: nothing needs changing/.test(shortNarr) && sh.coin === 70;
    // .177 K5: the agreement keeps its words; a second carter id settles nothing of it
    await seed(115);
    const copper = (await snapshot()).threads['thread.t34.1'];
    const debt = await play('p177debt');
    checks.k5CopperKeepsWords = !!copper && debt.threads['thread.t34.1']?.text === copper.text && !/Hesse/.test(debt.threads['thread.t34.1'].text) && !debt.errors.length;
    await seed(121);
    const carter = await play('p177carter');
    const ride = carter.threads['thread.t47.1'];
    checks.k5NoSettlementBySecondId = ride?.status === 'open' && JSON.stringify(ride.who) === JSON.stringify(['npc.npccarter_woolpack', 'pc']);
    // .190 (A2, D2): going to the yard and asking the carter for his seat is no ride: the crossroads stay unreached.
    // Arch-P5 (Arch-P3/4 §13.4.1, §13.4.3, §13.8, as tests/v4/pilot01_k6_k8_scene_identity.test.js): his GO arrives by default at
    // the yard; the cairn out on the south road is another area without a step of his, never booked, only known; no arrival
    // check refuses it (until Arch-P3/4: 'passage'). The checks N2 (the "NOT ARRIVED" line in ST's own view) and N1 (the next
    // narrator block's "was not reached") secured the reading of refused arrive reports, which the Rückbau (§13.8, Arch-P5)
    // removed with the arrive report itself; they are gone (an abandoned restriction, documented in the Paket-5 report).
    // D2, N1 and N2 were red already at A0 (851f6278, isolated mode user07_world): there the carter turn booked him at the cairn
    checks.d2RideNotBooked = carter.at === 'loc.ashbridge.the_woolpack.the_woolpack_yard' && !carter.replyRejected.includes('passage');
    const cairn = await play('p177cairn');
    checks.d2CairnTurnClean = !cairn.errors.length;
    // .177 K8: no carter named "Alaric Red"; no role "null"
    await seed(31);
    const name = await play('p177name');
    // .279 (User22 M8/M24, K1.2): the carter reported as the subject of Alaric's name is read as meant (until .278 the
    // item was refused, identity_subject); what matters stays: the carter bears no name of Alaric's
    checks.k8NoPcNameOnCarter = !name.replyRejected.includes('identity_subject') && name.carterNames.length === 0 && !name.errors.length;
    await seed(21);
    const hessa = await play('p177hessa');
    checks.k8NoNullRole = Array.isArray(hessa.hessa) && !hessa.hessa.includes('null') && !hessa.errors.length;
    // .178 R2: a second Primer on display; after the purchase the one in the case is still bought, not taken
    // Arch-P5 (Altbefund, unchanged): red already at A0 (851f6278, isolated mode user07_world) with the same state. Since .282 K2
    // (ENT-379) free container words ("case by the window") set no second piece apart, so T82's case line is the Primer on
    // display and no obj.t82.primer exists; he buys that one Primer for 30 and the take gets him nothing. Kept as it is
    await seed(81, (prefix) => prefix[80].extra.avereth.events.push(structuredClone(SECOND_PRIMER)));
    const shop2 = await play('p175shop');
    const buy2 = await play('p175buy');
    const take2 = await play('p178take');
    checks.r2DisplayStaysOnSale = take2.userResolved.some(([t, st, why]) => t === 'take' && st === 'refused' && /for sale/.test(why || ''))
        && buy2.primers.length === 1 && take2.primers.length === 1 && !take2.primers.includes('obj.t82.primer') && take2.primerAt?.loc === 'loc.ashbridge.bookshop_with_the_primer'
        && take2.coin === shop2.coin - 30 && !take2.errors.length;
    await page.evaluate(async () => { await SillyTavern.getContext().saveChat(); await SillyTavern.getContext().reloadCurrentChat(); });
    onReload(); await page.waitForTimeout(800);
    const re2 = await snapshot();
    checks.r2SaveReload = !re2.errors.length && re2.primers.length === 1 && re2.primerAt?.loc === 'loc.ashbridge.bookshop_with_the_primer' && re2.coin === shop2.coin - 30;
    // .179 D5 provenance: sold, shelved and offered by the shopkeeper, the whistle is bought, not taken back
    await seed(81, (prefix) => prefix[80].extra.avereth.events.push(structuredClone(WHISTLE)));
    await play('p175shop'); // T41: into the bookshop, where the shopkeeper is
    const show = await play('p179show');
    const sold = await play('p179sell');
    const back = await play('p179take');
    checks.d5SoldWareNotTakenBack = sold.coin === show.coin + 4 && JSON.stringify(sold.whistle) === JSON.stringify({ loc: 'loc.ashbridge.bookshop_with_the_primer' })
        && back.userResolved.some(([t, st, why]) => t === 'take' && st === 'refused' && /for sale/.test(why || ''))
        && JSON.stringify(back.whistle) === JSON.stringify({ loc: 'loc.ashbridge.bookshop_with_the_primer' }) && back.coin === show.coin + 4 && !back.errors.length;
    await page.evaluate(async () => { await SillyTavern.getContext().saveChat(); await SillyTavern.getContext().reloadCurrentChat(); });
    onReload(); await page.waitForTimeout(800);
    const re3 = await snapshot();
    checks.d5SoldWareSaveReload = !re3.errors.length && JSON.stringify(re3.whistle) === JSON.stringify({ loc: 'loc.ashbridge.bookshop_with_the_primer' }) && re3.coin === show.coin + 4;
    fs.writeFileSync(path.join(out, 'pilot01_smoke.json'), JSON.stringify(evidence, null, 2));
    return checks;
}
