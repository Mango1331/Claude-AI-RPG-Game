// Architekturtransformation Paket 5 (§5): verkettete Gegenproben A–F über den Node-Hostpfad des Produkts
// (src/v4/runtime.js prepareGenerationAsync, processReplyAny, runExtraction wie index.js), mit Mock-Planer und
// Mock-Extractor, ohne Provider, ohne Netz, ohne persönliche Daten. Jede Probe ist eine Kette: der Zustand jedes Schritts
// ist das Ergebnis der vorigen. Alle Extractorantworten sind SYNTHETIC
// und im Zeilenvertrag (extract-6.0) geschrieben, keine läuft über tools/extract_adapter.mjs.
//   A Jagdzyklus: Gilde, Anmeldung, Brett, Jagd annehmen, ins Gebiet, Kampf, zurück mit gekoppelter Abgabe, regenerate
//   B Reise mit Unterbrechung, gekoppelt, mit PULSE: der Rückweg wird angehalten, die Abgabe wartet; weiter, dann einmal
//   C Etablierte Person und Unterkunft: die Schreiberin bei der Rückkehr wiedererkannt (keine zweite Person), ein Bett
//     angeboten, gekauft, darin geschlafen, die nächste Nacht nicht neu gebucht
//   D Handel und Leistungen: Angebot, erhöhter Preis bleibt stehen, Kauf zum stehenden Preis, Verkauf, bezahlte Leistung
//     erst mit der Übergabe erbracht
//   E Fehlertoleranz: eine kaputte Zeile unter guten, eine leere Antwort mit Notfallabfrage, eine am Tokenlimit
//     abgeschnittene Antwort; P-Größen bleiben, das Spiel läuft danach normal weiter
//   F Dungeon und Questobjekt: Katakomben Ebene 1 bis zur Räumung, der Fund des Siegels (Anker), Mitnahme, Abgabe beider
//     Aufträge, das Siegel übergeben
// Vorbedingung von F (einzige gesetzte): hero() aus patch8_lib (Alaric stark genug für einen F/E-Dungeon); der
// Dungeon-Generator (forge) ist nicht gescriptet, es gilt der feste Dungeon der Engine wie in patch8_lib.
// Jede Probe endet mit denselben Gesamtprüfungen: keine Faltfehler, validateState, der gespeicherte Chat faltet zum
// Zustand, das Gold ist die Summe seiner Buchungen.
import test from 'node:test';
import assert from 'node:assert/strict';
import { loadProductContent } from '../helpers.js';
import { campaign, say, lastUser, GO, CATA, living, hero } from './patch8_lib.js';
import { foldChat, messageEvents, rec } from '../../src/host.js';
import { prepareGenerationAsync, processReplyAny, runExtraction } from '../../src/v4/runtime.js';
import { replyHints } from '../../src/v4/reply_hints.js';
import { NOTHING_LINE } from '../../src/v4/extract.js';
import * as Validate from '../../src/validate.js';

import { content, HALL, QUIET, withForce, BOAR, CLEAR, SEAL, BOARD, J, PERSON, CREATURE, OBJECT, MOVED, OFFER, LINE, ANSWER, newCampaign, only, act, answer, who, gold, all, stepLines, foes, fightOut, whole, registered, listed, huntDone, settled, ACT, SLEEP, openOffer, people } from './chain_lib.js';

test('Gegenprobe A – Jagdzyklus: Brett, Annahme, Gebiet, Kampf, gekoppelte Rückkehr mit Abgabe, regenerate ohne Doppelbuchung', async () => {
    await withForce(QUIET, async () => {
        const { g, hunt } = await huntDone();
        const before = gold(g);
        const back = await act(g, 'I walk back to the Guild hall and turn in the hunt.', GO(HALL, 'I walk back to the Guild hall'), { type: 'quest.turn_in', quest: hunt.id, quote: 'turn in the hunt' });
        // §13.4.2: the turn-in depends on the way: arrival and settlement are booked with his turn, before the narration
        assert.equal(g.state().scene.at, HALL);
        assert.equal(g.state().quests[hunt.id].status, 'completed');
        assert.ok(stepLines(back).join('\n').includes(`TURNS IN — "${hunt.title}"`)); // ADAPTED: the engine board's hunt (its title)
        await answer(g, 'He walks back; Maren checks the slip and counts out his pay.');
        const q = g.state().quests[hunt.id];
        assert.deepEqual(settled(g, hunt), [q.settle?.full?.pay_gold ?? q.payout_gold], 'paid once, the payout of the slip');
        assert.equal(gold(g) - before, settled(g, hunt)[0]);
        const state = g.state();
        // regenerate: no planner call, the settlement still once
        g.chat.pop();
        const again = await only(g, [], () => prepareGenerationAsync(g.chat, content, { type: 'regenerate', settings: { planner: true }, llm: g.llm }));
        assert.equal(again.action, 'context');
        await answer(g, 'Back at the hall, Maren pays him for the wolf.');
        assert.deepEqual(g.state(), state, 'regenerated: the same state');
        assert.equal(settled(g, hunt).length, 1);
        whole(g, 'A');
    });
});

test('Gegenprobe B – Reise mit Unterbrechung, gekoppelt, mit PULSE: angehalten wartet die Abgabe; weiter: Ankunft und Abgabe einmal', async () => {
    const { g, hunt } = await withForce(QUIET, () => huntDone());
    const before = gold(g);
    const minute = g.state().clock.minute;
    // the way back: PULSE stops him (danger); the turn-in that depends on the way is not done, nothing booked
    const halted = await withForce({ open: true, kind: 'danger' }, () => act(g, 'I walk back to the Guild hall and turn in the hunt.', GO(HALL, 'I walk back to the Guild hall'), { type: 'quest.turn_in', quest: hunt.id, quote: 'turn in the hunt' }));
    const steps = stepLines(halted).join('\n');
    assert.match(steps, /^1\. GOES — toward Adventurers' Guild hall, Alderwatch: on the way something stops him/m);
    assert.match(steps, /^2\. NOT DONE — "turn in the hunt"/m);
    assert.notEqual(g.state().scene.at, HALL);
    assert.equal(g.state().quests[hunt.id].status, 'active', 'not settled on the way');
    assert.equal(gold(g), before);
    await withForce(QUIET, async () => {
        await answer(g, 'Halfway back, two lean wolves slink out of the brush and bar the path, hackles raised.', CREATURE({ ref: 'lean wolves', species: 'wolf', count: 2, desc: ['lean wolves'] }));
        assert.notEqual(g.state().scene.at, HALL, 'the halt reply leaves him on the way');
        assert.equal(foes(g).length, 2, 'the group of the PULSE line');
        await fightOut(g, 'the road');
        assert.equal(g.state().quests[hunt.id].status, 'active');
        // on: his new choice books the arrival and the turn-in once, with his turn
        const on = await act(g, 'I walk on to the Guild hall and turn in the hunt.', GO(HALL, 'I walk on to the Guild hall'), { type: 'quest.turn_in', quest: hunt.id, quote: 'turn in the hunt' });
        assert.match(stepLines(on).join('\n'), /^1\. GOES — to Adventurers' Guild hall, Alderwatch: he arrives/m);
        assert.equal(g.state().scene.at, HALL);
        assert.equal(g.state().quests[hunt.id].status, 'completed');
        await answer(g, 'He walks the rest of the way; Maren checks the slip and pays.');
        assert.equal(settled(g, hunt).length, 1, 'settled once');
        assert.equal(gold(g) - before, settled(g, hunt)[0]);
        assert.ok(g.state().clock.minute > minute, 'the way, the fight and the rest of the way took time');
        whole(g, 'B');
    });
});

// ---- C and D

test('Gegenprobe C – etablierte Person und Unterkunft: Maren bei der Rückkehr wiedererkannt, ein Bett gekauft und darin geschlafen', async () => {
    await withForce(QUIET, async () => {
        const { g, clerk } = await registered();
        const npcs = people(g).length;
        // out to the verge and back: the clerk he met stays at the hall and is the one the reply shows again
        await act(g, 'I step out to the road for some air.', GO('loc.alderwatch.verge', 'I step out to the road'));
        await answer(g, 'He steps out onto the verge; carts rattle past.');
        assert.equal(g.state().scene.at, 'loc.alderwatch.verge');
        assert.equal(g.state().entities[clerk].at, HALL, 'Maren stays where he met her');
        const back = await act(g, 'I go back into the Guild hall.', GO(HALL, 'I go back into the Guild hall'));
        assert.match(back.context.text, /Maren/, 'the narrator is told who is at the hall');
        await answer(g, 'Maren looks up from her ledger as he comes back in.', PERSON({ ref: 'Maren', id: clerk, name: 'Maren', role: 'guild clerk' }));
        assert.equal(people(g).length, npcs, 'no second Maren');
        assert.ok(g.state().scene.present.includes(clerk), 'she is here');
        // a bed: her offer, his payment and his sleep in one message (Arch-P4 (7): the night runs in the bed booked)
        await act(g, 'Is there a bed for the night?');
        // Testarchitektur 2.0: der Richtpreis eines Betts ist 7 (content/prices.json); erzählt wird er, damit die Zusage bucht
        await answer(g, 'Maren nods. "A bed in the Guild dormitory is 7 gold a night."',
            OFFER(clerk, [LINE('bed in the Guild dormitory', 7, '7 gold a night', 1, { kind: 'service', service: 'lodging' })]));
        const bed = openOffer(g, clerk, /bed in the Guild dormitory/);
        assert.ok(bed, 'the offer stands');
        const coin = gold(g), minute = g.state().clock.minute;
        // the night ends on a new day: the day's board goes up at the hall with it (.287 QUEST-06, one generator call)
        await only(g, ['plan'], () => say(g, 'I pay for the bed and sleep until morning.', { type: 'offer.accept', offer: bed.id, lines: [bed.lines[0].id], qty: null, quote: 'I pay for the bed' }, SLEEP()));
        assert.deepEqual(lastUser(g).events.findLast((e) => e.t === 'outcome.recorded').d.outcome.resolutions.map((r) => [r.type, r.status]), [['trade', 'resolved'], ['activity', 'resolved']]);
        assert.equal(gold(g), coin - 7);
        assert.ok(g.state().clock.minute > minute + 600, 'the night passes');
        assert.equal((g.state().services || []).filter((x) => x.service === 'lodging').length, 1);
        const night = g.state().clock.minute - minute;
        // the sleep asks its answer line (how long, finished); a reply without it would be incomplete (GPT-P34-06)
        assert.deepEqual(g.state().last.outcome.expected_keys, { 2: 'activity' });
        await answer(g, 'He pays Maren and sleeps soundly in the dormitory until morning.', ANSWER(2, { minutes: night, done: true }));
        assert.equal(g.state().clock.minute - minute, night, 'the night as booked');
        // the next morning: Maren is still the one at the desk
        await act(g, 'I greet Maren.');
        await answer(g, 'Maren returns his greeting.', PERSON({ ref: 'Maren', id: clerk, name: 'Maren', role: 'guild clerk' }));
        assert.equal(people(g).length, npcs);
        assert.equal(gold(g), coin - 7, 'nothing booked twice');
        whole(g, 'C');
    });
});

test('Gegenprobe D – Handel und Leistungen: Angebot, stehender Preis, Kauf, Verkauf, Leistung erst mit der Übergabe erbracht', async () => {
    await withForce(QUIET, async () => {
        const g = await newCampaign();
        await act(g, 'I walk over to the Alderwatch Chandlery.', GO({ new: 'Alderwatch Chandlery' }, 'I walk over to the Alderwatch Chandlery'));
        // Korrekturrunde 1 (K1-08, CLAUDE-ARCH-R08): a valid place line (known "here", function "other" – the contract's enums);
        // until now known null and function "shop" dropped it as place:schema and the trade ran outside the shop
        const entered = await answer(g, 'Alaric enters the Alderwatch Chandlery. Tam, the chandler, nods.', J(
            JSON.stringify({ type: 'place', ref: 'chandlery', name: 'Alderwatch Chandlery', kind: 'site', known: 'here', alaric_here: true, parent: 'loc.alderwatch', function: 'other', by: null, how: null, where: null, false: null }),
            PERSON({ ref: 'Tam', name: 'Tam', role: 'chandler' })));
        assert.deepEqual((entered.record.rejected || []).filter((x) => x.type === 'place'), [], 'the place line is taken, not dropped as schema');
        const shop = g.state().scene.at;
        assert.equal(g.state().places[shop]?.name, 'Alderwatch Chandlery', 'he is in the chandlery');
        assert.equal(g.state().places[shop]?.parent, 'loc.alderwatch');
        const tam = who(g, 'Tam');
        assert.ok(tam);
        await act(g, 'What do you have for the road?');
        await answer(g, 'Tam sets three bottles on the counter. "9 gold for the three bottles of lamp oil."', OFFER(tam, [LINE('bottles of lamp oil', 9, '9 gold for the three bottles', 3)]));
        const offer = openOffer(g, tam, /lamp oil/);
        assert.equal(offer.lines[0].price_gold, 9);
        await act(g, 'Is that your best price?');
        const raised = await answer(g, 'Tam grins. "15 gold for the three bottles of lamp oil, now."', OFFER(tam, [LINE('bottles of lamp oil', 15, '15 gold for the three bottles', 3)]));
        // Nutzertest D2 (ENT-429): the raised price is the offer now (until D2: "PRICE STANDS", the 9 kept); he buys at it
        assert.doesNotMatch((raised.record.system || []).join('\n'), /PRICE STANDS/);
        const now = openOffer(g, tam, /lamp oil/);
        assert.equal(now.lines[0].price_gold, 15);
        const coin = gold(g);
        await act(g, 'I buy the lamp oil.', { type: 'offer.accept', offer: now.id, lines: [now.lines[0].id], qty: null, quote: 'I buy the lamp oil' });
        assert.equal(gold(g), coin - 15, 'at the price he accepted');
        assert.equal(g.state().scene.at, shop, 'the trade takes place in the chandlery');
        const oil = Object.values(g.state().objects).find((o) => o.holder?.entity === 'pc' && /lamp oil/.test(o.name));
        assert.equal(oil?.qty, 3);
        await answer(g, 'Tam wraps the bottles; Alaric pays 15 gold.');
        assert.equal(gold(g), coin - 15, 'the reply books nothing twice');
        // he sells one bottle back: the buyer's bid is a line of the reply, his acceptance books it (Build .142 sale evidence)
        await act(g, 'Would you buy one bottle back?');
        await answer(g, 'Tam turns a bottle in his hand. "2 gold for one bottle."', JSON.stringify({ type: 'bid', buyer: tam, lines: [{ object: oil.id, qty: 1 }], price_gold: 2, said: '2 gold for one bottle', phase: 'firm', condition: null, pricing: { basis: 'total', quote: '2 gold for one bottle' } }));
        const bid = Object.values(g.state().offers).find((o) => o.status === 'open' && o.bid && o.buyer === tam) || Object.values(g.state().offers).find((o) => o.status === 'open' && o.bid);
        assert.ok(bid, 'his bid stands');
        await act(g, 'Deal.', { type: 'offer.accept', offer: bid.id, lines: null, qty: null, quote: 'Deal.' });
        assert.equal(gold(g), coin - 15 + 2);
        assert.equal(g.state().objects[oil.id]?.qty, 2);
        await answer(g, 'Tam pays him 2 gold for the bottle.');
        assert.equal(gold(g), coin - 15 + 2, 'the reply books nothing twice');
        // a made-to-measure work: the payment books the claim; the hand-over in a later reply gives it, once
        await act(g, 'Can you make me a lantern with my crest?');
        await answer(g, 'Tam nods. "6 gold and I make you a lantern with your crest."', OFFER(tam, [LINE('making a lantern with his crest', 6, '6 gold and I make you a lantern with your crest', 1, { kind: 'service', service: 'other' })]));
        const work = openOffer(g, tam, /lantern with his crest/);
        await act(g, 'I pay you to make it.', { type: 'offer.accept', offer: work.id, lines: [work.lines[0].id], qty: null, quote: 'I pay you to make it' });
        assert.equal(gold(g), coin - 15 + 2 - 6);
        await answer(g, 'Tam pockets the coins. "Come back in an hour."');
        assert.equal(all(g, 'service.fulfilled').length, 0, 'paid, not given');
        assert.ok(!Object.values(g.state().objects).some((o) => o.holder?.entity === 'pc' && /lantern/.test(o.name)));
        await act(g, 'I wait for the lantern.', ACT('wait', { minutes: 60, quote: 'I wait for the lantern' }));
        await answer(g, 'An hour later Tam hands over the finished lantern with his crest.', J(OBJECT({ ref: 'lantern', name: 'crested lantern', holder: tam }), MOVED('lantern', 'pc'), ANSWER(1, { minutes: 60, done: true })));
        assert.equal(all(g, 'service.fulfilled').length, 1, 'given once');
        assert.ok(Object.values(g.state().objects).some((o) => o.holder?.entity === 'pc' && /lantern/.test(o.name)));
        await act(g, 'I thank Tam.');
        await answer(g, 'Tam waves him off.');
        assert.equal(all(g, 'service.fulfilled').length, 1);
        assert.equal(gold(g), coin - 15 + 2 - 6);
        whole(g, 'D');
    });
});

// ---- E: the extractor's answers one call after the other ({content, finish_reason}) for one reply
async function readBy(g, prose, answers) {
    g.chat.push({ mes: prose, is_user: false, is_system: false, extra: {} });
    const id = g.chat.length - 1;
    const p = processReplyAny(g.chat, id, content, {});
    const calls = [];
    const llm = async ({ purpose }) => { calls.push(purpose); const a = answers[Math.min(calls.length - 1, answers.length - 1)]; return typeof a === 'string' ? { content: a, finish_reason: 'stop' } : a; };
    if (p.extract) await runExtraction(g.chat, id, content, llm);
    const r = rec(g.chat[id]);
    return { r, calls, hints: replyHints(r) };
}

test('Gegenprobe E – Fehlertoleranz: kaputte Zeile, leere Antwort mit Notfallabfrage, Abbruch am Tokenlimit; P-Größen bleiben, das Spiel läuft weiter', async () => {
    await withForce(QUIET, async () => {
        const { g, clerk } = await registered();
        const coin = gold(g);
        // (1) his conditional bed; the answer has a broken line between two good ones: the good ones stand – the clerk's bed
        // is on offer, recorded at the engine's reference price 7 (Handel Stufe 2/3, R5: the reply books nothing, his limit included)
        await act(g, "I'll take a bed if it's no more than 6 gold.", { type: 'buy', what: 'a bed for the night', from: clerk, qty: null, max_gold: 6, any_price: false, quote: "I'll take a bed if it's no more than 6 gold" });
        const broken = await readBy(g, '"A bed? 4 gold," says Maren, and he counts it out.', [J(
            OFFER(clerk, [LINE('a bed for the night', 4, '4 gold', 1, { kind: 'service', service: 'lodging' })]),
            '{"type":"memory","text":"Maren rented him a bed",',
            ANSWER(1, { priced: true, taken_anyway: false }))]);
        assert.deepEqual([broken.r.extraction.status, broken.r.extraction.partial, broken.r.extraction.dropped], ['applied', true, 1]);
        assert.deepEqual(broken.calls, ['extract'], 'usable lines: no further call');
        assert.equal(gold(g), coin, 'nothing bought from the reply');
        assert.equal((g.state().services || []).filter((x) => x.service === 'lodging').length, 0);
        assert.ok(Object.values(g.state().offers).some((o) => o.status === 'open' && o.lines.some((l) => l.service === 'lodging' && l.price_gold === 7)), 'the good offer line stands (at the reference price 7, Testarchitektur 2.0)');
        // (2) an empty answer while a new person is met: the one emergency retry reads her
        await act(g, 'I greet the woman by the window.');
        const empty = await readBy(g, 'A grey-haired woman by the window nods back. "Ilse," she says.', ['', PERSON({ ref: 'Ilse', name: 'Ilse', role: 'traveller' })]);
        assert.deepEqual([empty.calls, empty.r.extraction.status, empty.r.extraction.emergency, empty.r.extraction.recovery], [['extract', 'extract_emergency'], 'applied', true, 'empty']);
        assert.ok(who(g, 'Ilse'), 'she is met');
        assert.equal(gold(g), coin);
        // (3) a free personal payment is a payment card he pays himself (#pay, Build .144 S1): nothing is taken from him
        // by the reading; the reading stops at the token limit: what came stands, marked incomplete, no coin moves
        await act(g, 'I give Ilse 2 gold for the news.', { type: 'pay', to: who(g, 'Ilse'), amount_gold: 2, for: 'the news' });
        const paidNow = gold(g);
        assert.equal(paidNow, coin, 'a payment card, not paid by the plan');
        const cut = await readBy(g, 'Ilse pockets the coins and tells him of the road north.', [{ content: J(PERSON({ ref: 'Ilse', id: who(g, 'Ilse'), name: 'Ilse', role: 'traveller' }), '{"type":"memory","text":"Ilse told him of the ro'), finish_reason: 'length' }]);
        assert.deepEqual([cut.r.extraction.status, cut.r.extraction.partial, cut.r.extraction.cut], ['applied', true, true]);
        assert.ok(cut.hints.some((h) => h.kind === 'incomplete'), 'the player is told');
        assert.equal(gold(g), paidNow, 'the cut reading books no coin');
        // (4) the game goes on: a whole reading is complete again
        await act(g, 'I ask Maren where the dormitory is.');
        const plain = await readBy(g, 'Maren points to the stair at the back.', [NOTHING_LINE]);
        assert.deepEqual([plain.r.extraction.status, plain.r.extraction.partial, plain.calls], ['applied', undefined, ['extract']]);
        assert.deepEqual(plain.hints.filter((h) => h.kind === 'incomplete'), []);
        assert.equal(gold(g), paidNow);
        whole(g, 'E');
    });
});

// ---- F: the Dungeon's encounter ahead of his way (patch8_lib ahead) as the extractor reports it in the line contract
const slotLine = (sl) => CREATURE({ ref: sl.ref, species: sl.species, anchor: sl.anchor, count: sl.count, desc: [sl.species] });
async function deeper(g, name) {
    await act(g, `I go on into the ${name}.`, GO({ new: name }, `I go on into the ${name}`));
    const a = living(g)?.ahead;
    const sl = a && a.turn === g.state().turn ? living(g).run.floors[a.floor].slots.find((y) => y.id === a.slot) : null;
    await answer(g, `He goes on into the ${name}.`, sl ? slotLine(sl) : NOTHING_LINE);
    return sl;
}

test('Gegenprobe F – Dungeon und Questobjekt: Ebene 1 der Katakomben geräumt, das Siegel gefunden und mitgenommen, beide Aufträge abgegeben', async () => {
    await withForce(QUIET, async () => {
        const { g } = await registered();
        const clear = listed(g).find((q) => q.title === CLEAR.title);
        const seal = listed(g).find((q) => q.title === SEAL.title);
        await act(g, 'I take the catacomb contract and the survey seal contract.', { type: 'quest.accept', quest: clear.id, quote: 'I take the catacomb contract' }, { type: 'quest.accept', quest: seal.id, quote: 'the survey seal contract' });
        await answer(g, 'Maren logs both contracts.');
        hero(g); // the one precondition of this probe: Alaric strong enough for an F/E Dungeon (patch8_lib hero)
        // the catacombs: in, down the galleries until level 1 is clear
        // the Dungeon generator (forge) is not scripted here: its answer is none, the engine's own Dungeon stands (as in patch8_lib)
        await only(g, ['plan', 'forge', 'forge_repair'], () => say(g, 'I walk to the Old Crown Catacombs.', GO(CATA, 'I walk to the Old Crown Catacombs')));
        await answer(g, 'The ruined chapel; a stair goes down into the dark.');
        assert.equal(g.state().scene.at, CATA);
        const met = [];
        for (let i = 0; i < 10 && !living(g)?.run?.floors?.[1]?.cleared; i++) {
            const sl = await deeper(g, `burial gallery ${i + 1}`);
            if (sl) met.push(sl.species);
            await fightOut(g, `gallery ${i + 1}`, 40);
        }
        assert.ok(living(g).run.floors[1].cleared, `level 1 cleared (${met.join(', ')})`);
        assert.ok(met.length > 0, 'the engine placed its encounters');
        // out and to the tally hut: REACH latched; the seal found there (its anchor), then taken by his own choice
        await act(g, 'I climb back out of the catacombs.', GO(CATA, 'I climb back out'));
        await answer(g, 'He climbs back up into the ruined chapel.');
        const hut = g.state().anchors[seal.anchors.site].place;
        const ref = g.state().anchors[seal.anchors.thing].reserved;
        await act(g, 'I walk to the collapsed tally hut.', GO(hut, 'I walk to the collapsed tally hut'));
        await answer(g, 'He reaches the collapsed tally hut; beams lie across the floor, and under them glints brass.', OBJECT({ ref: 'seal', name: 'brass survey seal', at: hut, anchor: ref }));
        assert.equal(g.state().quests[seal.id].latched.o1.at, hut);
        assert.deepEqual(g.state().objects[ref].holder, { loc: hut }, 'found, not yet his');
        // the take of a thing known and lying here is booked with his turn; the reply is asked nothing about it
        await act(g, 'I take the brass survey seal.', { type: 'take', object: ref, qty: null, quote: 'I take the brass survey seal' });
        assert.deepEqual(g.state().objects[ref].holder, { entity: 'pc' });
        assert.deepEqual(g.state().last.outcome.expected_keys, {});
        await answer(g, 'He lifts the brass survey seal from under the beams.');
        assert.deepEqual(g.state().objects[ref].holder, { entity: 'pc' });
        // back at the desk: both contracts settled in full, the seal handed over, each paid once
        const before = gold(g);
        await act(g, 'I walk back to the Guild hall and turn in both contracts.', GO(HALL, 'I walk back to the Guild hall'),
            { type: 'quest.turn_in', quest: clear.id, quote: 'turn in the catacomb contract' }, { type: 'quest.turn_in', quest: seal.id, quote: 'turn in the seal contract' });
        await answer(g, 'Maren checks both slips, takes the seal and counts out his pay.');
        const s = g.state();
        assert.deepEqual([s.quests[clear.id].status, s.quests[seal.id].status, s.quests[seal.id].result], ['completed', 'completed', 'full']);
        assert.equal(settled(g, clear).length, 1);
        assert.equal(settled(g, seal).length, 1);
        assert.equal(gold(g) - before, settled(g, clear)[0] + settled(g, seal)[0]);
        assert.notDeepEqual(s.objects[ref]?.holder, { entity: 'pc' }, 'the seal is handed over');
        whole(g, 'F');
    });
});
