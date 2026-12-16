// Architekturtransformation, Korrekturrunde 1 (§13.10.4, erste von höchstens zwei): rote/grüne Gegenproben zu K1-01 bis K1-04
// über den Node-Hostpfad des Produkts (prepareGenerationAsync, processReplyAny, runExtraction wie index.js) mit Mock-Planer und
// Mock-Extractor, ohne Provider, ohne Netz, ohne persönliche Daten. Alle Extractorantworten sind SYNTHETIC und im Zeilenvertrag
// geschrieben. Die Spielernachrichten sind echte bedingte Sätze, der Planer liest sie in seine Felder (guide, after, needs).
//   K1-01 (CLAUDE-ARCH-R01, GPT-P5-03, Fachplan §13.4.2 letzter Absatz): ein Weg, der von Begleitung oder Zustimmung eines
//         Nicht-Party-NPC oder einer ausdrücklichen Vorbedingung abhängt, ist eine offene Reise; seine Standardankunft darf
//         übernommen werden, die davon abhängigen P-Schritte am Ziel bleiben NOT DONE (eigene Entscheidung des nächsten Zugs),
//         auch wenn die Antwort den Begleiter am Ziel zeigt (Nutzerentscheidung Korrekturrunde 1, abweichend von R01).
import test from 'node:test';
import assert from 'node:assert/strict';
import { say, lastUser, GO } from './patch8_lib.js';
import { NOTHING_LINE as NOTHING } from '../../src/v4/extract.js';
import fs from 'node:fs';
import zlib from 'node:zlib';
import { foldChat, rec } from '../../src/host.js';
import { recording } from '../../tools/gold/convert.mjs';
import { playerTurnV4, replyTurnV4 } from './adapted/turn.js'; // ADAPTED MOCK (Arch-P4): old-contract answers converted (tools/extract_adapter.mjs)
import { areaChat } from '../helpers/area_model.js'; // ADAPTED MOCK (Arch-P3): the recording's state carried over to the area model, in the test only
import {
    content, HALL, QUIET, withForce, J, PERSON, OBJECT, OFFER, LINE, only, act, answer, who, gold, all, stepLines, whole,
    huntDone, listed, settled, newCampaign, registered, ANSWER,
} from './chain_lib.js';

const resolutions = (g) => lastUser(g).events.findLast((e) => e.t === 'outcome.recorded').d.outcome.resolutions.map((r) => [r.seq, r.type, r.status, r.reason ?? null]);
const HALT = (step, reason, minutes = null) => JSON.stringify({ type: 'halt', step, reason, minutes });
const TURN_IN = (hunt) => ({ type: 'quest.turn_in', quest: hunt.id, quote: 'turn in the hunt' });

/** The hunt done; Odo the woodcutter (no party member) steps out of the trees at the hunt's place. */
async function withOdo() {
    const { g, clerk, hunt } = await huntDone();
    await act(g, 'I wipe my hands and look around.');
    await answer(g, 'A woodcutter steps out of the trees, axe on his shoulder. "Name\'s Odo," he says.', PERSON({ ref: 'Odo', name: 'Odo', role: 'woodcutter', desc: ['woodcutter'] }));
    const odo = who(g, 'Odo');
    assert.ok(odo && g.state().scene.present.includes(odo), 'Odo is here');
    assert.ok(!g.state().party?.members?.[odo], 'Odo is no party member');
    return { g, clerk, hunt, odo, area: g.state().scene.at };
}
/** Nothing of the dependent steps is booked: the contract stays active, no payout, no coin moved. */
function untouched(g, hunt, coin, label) {
    assert.equal(g.state().quests[hunt.id].status, 'active', `${label}: the contract stays his and active`);
    assert.deepEqual(settled(g, hunt), [], `${label}: no payout`);
    assert.equal(gold(g), coin, `${label}: no coin moved`);
}

// ------------------------------------------------------------------------------------------------ K1-01
test('K1-01 Gegenprobe: gewöhnlicher Weg zur Halle mit Abgabe bleibt gekoppelt (Ankunft und Auszahlung im selben Zug)', async () => {
    await withForce(QUIET, async () => {
        const { g, hunt } = await withOdo();
        const coin = gold(g);
        const r = await act(g, 'I walk back to the Guild hall and turn in the hunt.', GO(HALL, 'I walk back to the Guild hall'), TURN_IN(hunt));
        assert.deepEqual(resolutions(g).map((x) => x.slice(1, 3)), [['go', 'authorized'], ['quest.turn_in', 'resolved']]);
        assert.match(stepLines(r).join('\n'), /^1\. GOES — to Adventurers' Guild hall, Alderwatch: he arrives at/m);
        assert.equal(g.state().scene.at, HALL);
        assert.equal(g.state().quests[hunt.id].status, 'completed');
        await answer(g, 'He walks back; Maren checks the slip and pays him.');
        assert.equal(settled(g, hunt).length, 1);
        assert.equal(gold(g) - coin, settled(g, hunt)[0]);
        whole(g, 'K1-01 gewöhnlich');
    });
});

test('K1-01 rot→grün: "I follow Odo back to the hall and turn in the hunt" – Antwort ohne Begleiter und ohne halt: Standardankunft, Abgabe NOT DONE', async () => {
    await withForce(QUIET, async () => {
        const { g, hunt, odo } = await withOdo();
        const coin = gold(g);
        const r = await act(g, 'I follow Odo back to the Guild hall and turn in the hunt there.', { ...GO(HALL, 'I follow Odo back to the Guild hall'), guide: odo }, TURN_IN(hunt));
        const steps = stepLines(r).join('\n');
        assert.match(steps, /^1\. GOES — to Adventurers' Guild hall, Alderwatch: he arrives there unless .* Only with Odo leading him/m);
        assert.match(steps, /^2\. NOT DONE — "turn in the hunt": .*Odo/m);
        assert.deepEqual(resolutions(g).map((x) => x.slice(1, 4)), [['go', 'authorized', null], ['quest.turn_in', 'refused', 'way conditional']]);
        untouched(g, hunt, coin, 'nach dem Spielerzug');
        // the reply forgets Odo and reports no halt (a V error the plan foresees): the arrival stands, the turn-in does not
        await answer(g, 'Alaric walks back to the Guild hall.');
        assert.equal(g.state().scene.at, HALL, 'the standard arrival is taken over');
        untouched(g, hunt, coin, 'nach der Antwort');
        // the turn-in is his own decision of the next turn, and then it is booked once
        await act(g, 'I turn in the hunt.', TURN_IN(hunt));
        assert.equal(g.state().quests[hunt.id].status, 'completed');
        await answer(g, 'Maren checks the slip and pays him.');
        assert.equal(settled(g, hunt).length, 1, 'paid once, in the next turn');
        whole(g, 'K1-01 ohne Begleiter');
    });
});

test('K1-01: dieselbe Nachricht, Antwort mit halt (Odo kommt nicht mit): er bleibt, nichts gebucht', async () => {
    await withForce(QUIET, async () => {
        const { g, hunt, odo, area } = await withOdo();
        const coin = gold(g);
        await act(g, 'I follow Odo back to the Guild hall and turn in the hunt there.', { ...GO(HALL, 'I follow Odo back to the Guild hall'), guide: odo }, TURN_IN(hunt));
        await answer(g, 'Odo shakes his head; he has wood to split. Alaric stays where he is.', HALT(1, 'Odo will not go with him', 0));
        assert.equal(g.state().scene.at, area, 'he never set out');
        untouched(g, hunt, coin, 'halt');
        whole(g, 'K1-01 halt');
    });
});

test('K1-01 (Nutzerentscheidung K1): Antwort zeigt Odo wirklich am Ziel – Ankunft ja, Abgabe trotzdem nicht in der Extractorphase', async () => {
    await withForce(QUIET, async () => {
        const { g, hunt, odo } = await withOdo();
        const coin = gold(g);
        await act(g, 'I follow Odo back to the Guild hall and turn in the hunt there.', { ...GO(HALL, 'I follow Odo back to the Guild hall'), guide: odo }, TURN_IN(hunt));
        await answer(g, 'Odo leads him back through the town to the Guild hall and leans in the doorway.', PERSON({ ref: 'Odo', id: odo, name: 'Odo', role: 'woodcutter' }));
        assert.equal(g.state().scene.at, HALL);
        assert.ok(g.state().scene.present.includes(odo), 'Odo is at the hall with him');
        untouched(g, hunt, coin, 'Begleiter angekommen');
        whole(g, 'K1-01 Begleiter am Ziel');
    });
});

test('K1-01: Party-Begleiter als guide bleibt gekoppelt (Abgabe im selben Zug)', async () => {
    await withForce(QUIET, async () => {
        const { g, hunt, odo } = await withOdo();
        // Odo joins him as an ordinary member (his own decision, the partner decision path)
        const ask = g.llm;
        g.llm = async (req) => {
            if (req.purpose !== 'party_decision') return ask(req);
            g.log.push(req.purpose);
            const { invitation, who: id } = JSON.parse(req.messages.at(-1).content);
            return JSON.stringify({ invitation, who: id, decision: 'accept' });
        };
        await only(g, ['plan', 'party_decision'], () => say(g, 'Odo, come with me as my companion, we split the pay.', { type: 'party', act: 'invite', who: odo, loot: null, goods: null, claim: null, due: null, priority: null, target: null, agreement: null, quest: null, combat: null, share: null, amount: null, money: null, quote: 'come with me as my companion' }));
        await answer(g, 'Odo shoulders his axe. "Aye, I\'ll come."');
        assert.equal(g.state().party?.members?.[odo]?.mode, 'follow', 'Odo follows him');
        const coin = gold(g);
        await act(g, 'I follow Odo back to the Guild hall and turn in the hunt there.', { ...GO(HALL, 'I follow Odo back to the Guild hall'), guide: odo }, TURN_IN(hunt));
        assert.deepEqual(resolutions(g).map((x) => x.slice(1, 3)), [['go', 'authorized'], ['quest.turn_in', 'resolved']]);
        assert.equal(g.state().scene.at, HALL);
        assert.equal(g.state().quests[hunt.id].status, 'completed');
        await answer(g, 'They walk back together; Maren pays out.');
        assert.equal(settled(g, hunt).length, 1);
        assert.ok(gold(g) > coin);
        whole(g, 'K1-01 Party');
    });
});

test('K1-01: ausdrückliche Vorbedingung ("once the rain stops") – Ankunft übernommen, Abgabe NOT DONE', async () => {
    await withForce(QUIET, async () => {
        const { g, hunt } = await withOdo();
        const coin = gold(g);
        const r = await act(g, 'Once the rain stops, I walk back to the Guild hall and turn in the hunt.', { ...GO(HALL, 'I walk back to the Guild hall'), after: 'the rain stops' }, TURN_IN(hunt));
        assert.match(stepLines(r).join('\n'), /^2\. NOT DONE — "turn in the hunt": .*the rain stops/m);
        await answer(g, 'The rain eases; Alaric walks back to the hall.');
        assert.equal(g.state().scene.at, HALL);
        untouched(g, hunt, coin, 'after');
        whole(g, 'K1-01 after');
    });
});

test('K1-01: abhängiger Kauf, persönliche Zahlung, Annahme, Aufnahme am Ziel bleiben offen; Unabhängiges davor wird gebucht', async () => {
    await withForce(QUIET, async () => {
        const { g, hunt, odo } = await withOdo();
        const clerk = who(g, 'Maren');
        const other = listed(g).find((q) => q.id !== hunt.id);
        assert.ok(other, 'another contract on the board');
        const coin = gold(g);
        // hands Odo a thing of his before setting out (independent, Odo is here), then follows him and does five things at the hall
        const spare = Object.values(g.state().objects).find((o) => o.holder?.entity === 'pc' && !o.equipped && !o.quest);
        assert.ok(spare, 'a thing of his to hand over');
        await act(g, `I hand Odo my ${spare.name} for his trouble, then follow him to the Guild hall; there I pay Maren 3 gold for a map, buy a waterskin for up to 4 gold, take the next boar contract and pick up a spare slip from the desk.`,
            { type: 'give', object: spare.id, qty: 1, to: odo, quote: `I hand Odo my ${spare.name}` },
            { ...GO(HALL, 'follow him to the Guild hall'), guide: odo },
            { type: 'pay', to: { new: 'Maren' }, amount_gold: 3, for: 'a map', quote: 'pay Maren 3 gold for a map' },
            { type: 'buy', what: 'waterskin', from: null, qty: 1, max_gold: 4, any_price: false, price_evidence: { basis: 'total', quote: '4 gold' }, quote: 'buy a waterskin for up to 4 gold' },
            { type: 'quest.accept', quest: other.id, quote: 'take the next boar contract' },
            { type: 'take', object: { new: 'spare slip' }, qty: null, quote: 'pick up a spare slip from the desk' });
        const res = resolutions(g);
        assert.deepEqual(res.map((x) => x.slice(1, 3)), [['give', 'resolved'], ['go', 'authorized'], ['pay', 'refused'], ['buy', 'refused'], ['quest.accept', 'refused'], ['take', 'refused']]);
        assert.ok(res.slice(2).every((x) => x[3] === 'way conditional'), JSON.stringify(res));
        assert.equal(g.state().objects[spare.id]?.holder?.entity, odo, 'his own hand-over before the way is booked');
        assert.equal(gold(g), coin, 'no coin moved');
        assert.ok(!(g.state().decisions || []).some((d) => d.kind === 'purchase' && d.what === 'waterskin'), 'no purchase waits at the destination');
        await answer(g, 'Alaric walks into town to the Guild hall. Maren sells him a waterskin for 2 gold.', J(
            OFFER(clerk, [LINE('waterskin', 2, '2 gold')]), OBJECT({ ref: 'spare slip', name: 'spare slip', holder: null, at: HALL })));
        assert.equal(g.state().scene.at, HALL);
        assert.equal(gold(g), coin, 'nothing of the hall booked');
        assert.equal(g.state().quests[other.id].status, 'listed', 'not accepted');
        assert.ok(!Object.values(g.state().objects).some((o) => o.holder?.entity === 'pc' && /waterskin|spare slip/.test(o.name)), 'nothing taken or bought');
        whole(g, 'K1-01 mehrere');
    });
});

test('K1-01: PULSE-Halt auf dem bedingten Weg – Halt geht vor, nichts gebucht', async () => {
    const { g, hunt, odo, area } = await withForce(QUIET, () => withOdo());
    const coin = gold(g);
    const r = await withForce({ open: true, kind: 'danger' }, () => act(g, 'I follow Odo back to the Guild hall and turn in the hunt there.', { ...GO(HALL, 'I follow Odo back to the Guild hall'), guide: odo }, TURN_IN(hunt)));
    assert.match(stepLines(r).join('\n'), /^2\. NOT DONE — "turn in the hunt": what stopped him on the road/m);
    untouched(g, hunt, coin, 'PULSE');
    assert.notEqual(g.state().scene.at, HALL);
    void area;
});

test('K1-01: Dungeonzutritt und weiterer Weg hinter einem bedingten Weg bleiben offen', async () => {
    await withForce(QUIET, async () => {
        const g = await newCampaign();
        await act(g, 'I look around the verge.');
        await answer(g, 'A shepherd, Bram, leans on his crook by the road.', PERSON({ ref: 'Bram', name: 'Bram', role: 'shepherd', desc: ['shepherd'] }));
        const bram = who(g, 'Bram');
        const dungeon = Object.values(g.state().places).find((p) => p.dungeon?.real);
        assert.ok(dungeon, 'a true Dungeon is known at the start');
        const from = g.state().scene.at, minute = g.state().clock.minute;
        const r = await act(g, `If Bram shows me the way, I go to ${dungeon.name} and straight down into it.`, { ...GO(dungeon.id, `I go to ${dungeon.name}`), guide: bram }, { type: 'go', to: dungeon.id, relation: 'enter', quote: 'straight down into it' });
        assert.match(stepLines(r).join('\n'), /^2\. NOT DONE — "straight down into it": .*only with Bram leading him/m);
        assert.deepEqual(resolutions(g).map((x) => x.slice(1, 4)), [['go', 'authorized', null], ['go', 'refused', 'way conditional']]);
        assert.equal(g.state().scene.at, from, 'nothing booked before the story');
        assert.equal(g.state().clock.minute, minute);
        assert.deepEqual(all(g, 'dungeon.entered'), []);
    });
});

// ------------------------------------------------------------------------------------------------ K1-04
//   K1-04 (CLAUDE-ARCH-R04, GPT-P5-02, §13.4.4): halt minutes 0 = er brach nie auf (Ursprung bleibt, keine Reisezeit, kein
//         „unterwegs“); ein Halt unterwegs bucht anteilig, ohne Minuten die Hälfte der autorisierten Dauer, erzählte Minuten
//         höchstens die autorisierte Dauer.
const TIME = (minutes, during = 'travel', evidence = null) => JSON.stringify({ type: 'time', during, evidence, minutes });
const clock = (g) => g.state().clock.minute;
// Mechanikrunde T5 (ENT-424): the stop may lie in the area he set out in (Oak Wood), labelled as his way, not only on the realm
const onTheWay = (g) => /^On the way to /.test(g.state().scene.location || '') || /^On the way to /.test(g.state().scene.place || '') || g.state().places[g.state().scene.at]?.kind === 'realm';

test('K1-04 rot→grün: Halt mit 0 Minuten auf einem Gebietsweg (Oak Wood → Halle): Ursprung bleibt, keine Zeit, nicht unterwegs', async () => {
    await withForce(QUIET, async () => {
        const { g, hunt, area } = await withOdo();
        const minute = clock(g);
        await act(g, 'I head back to the Guild hall.', GO(HALL, 'I head back to the Guild hall'));
        await answer(g, 'He turns toward town, then thinks better of it and stays by the trees.', HALT(1, 'he changes his mind before leaving', 0));
        assert.equal(g.state().scene.at, area, 'still at Oak Wood (until Arch-P5: the realm road)');
        assert.ok(!onTheWay(g));
        assert.equal(clock(g), minute, 'no travel time');
        assert.equal(g.state().quests[hunt.id].status, 'active');
        whole(g, 'K1-04 Gebiet');
    });
});

test('K1-04: Halt mit 0 Minuten in der Siedlung (Halle → Rand der Stadt): Ursprung bleibt, keine Zeit', async () => {
    await withForce(QUIET, async () => {
        const g = await newCampaign();
        await only(g, ['plan'], () => say(g, 'I walk to the Alderwatch Guild hall.', GO(HALL, 'I walk to the Alderwatch Guild hall')));
        await answer(g, 'Alaric enters the Guild hall.');
        assert.equal(g.state().scene.at, HALL);
        const minute = clock(g);
        await act(g, 'I step out to the road.', GO('loc.alderwatch.verge', 'I step out to the road'));
        await answer(g, 'Maren calls him back before he reaches the door; he stays.', HALT(1, 'called back at the door', 0));
        assert.equal(g.state().scene.at, HALL);
        assert.equal(clock(g), minute);
        whole(g, 'K1-04 Siedlung');
    });
});

/** Out at Oak Wood after the hunt: one way back to the hall (60 minutes flat) and the reply's halt; returns the booked time. */
async function haltBack(halt, more = []) {
    const { g, area } = await withForce(QUIET, () => withOdo());
    const minute = clock(g);
    await withForce(QUIET, async () => {
        await act(g, 'I head back to the Guild hall.', GO(HALL, 'I head back to the Guild hall'));
        await answer(g, 'Halfway to town a cart has lost a wheel across the road; he stops to help.', J(halt, ...more));
    });
    return { g, area, booked: clock(g) - minute };
}

test('K1-04: Halt unterwegs – anteilig (20 von 60), ohne Minuten die Hälfte (30), überhöhte Minuten höchstens die autorisierte Dauer (60)', async () => {
    const part = await haltBack(HALT(1, 'a cart blocks the road', 20));
    assert.equal(part.booked, 20);
    assert.ok(onTheWay(part.g), 'on the way');
    const none = await haltBack(HALT(1, 'a cart blocks the road'));
    assert.equal(none.booked, 30, 'half of the 60 authorized');
    const inflated = await haltBack(HALT(1, 'a cart blocks the road', 500));
    assert.equal(inflated.booked, 60, 'until K1: the leg cap (travel_cap_min), not the authorized way');
    // the reply's travel time line without minutes on the halt counts as told, also at most the way
    const told = await haltBack(HALT(1, 'a cart blocks the road'), [TIME(240, 'travel', 'four hours on the road')]);
    assert.equal(told.booked, 60);
    for (const x of [part, none, inflated, told]) whole(x.g, 'K1-04 anteilig');
});

test('K1-04: PULSE-Halt bleibt anteilig unterwegs; die Fortsetzung kommt an, ohne Doppelzeit', async () => {
    const { g } = await withForce(QUIET, () => withOdo());
    const minute = clock(g);
    await withForce({ open: true, kind: 'danger' }, () => act(g, 'I head back to the Guild hall.', GO(HALL, 'I head back to the Guild hall')));
    await withForce(QUIET, async () => {
        await answer(g, 'Halfway back, a snarling dog blocks the path.', HALT(1, 'a dog blocks the path'));
        assert.ok(onTheWay(g), 'stopped on the way');
        const halfway = clock(g) - minute;
        assert.ok(halfway > 0 && halfway <= 60, `a share of the way (${halfway})`);
        const on = await act(g, 'I walk on to the Guild hall.', GO(HALL, 'I walk on to the Guild hall'));
        assert.match(stepLines(on).join('\n'), /^1\. GOES — to Adventurers' Guild hall, Alderwatch/m);
        await answer(g, 'He walks the rest of the way into town.');
        assert.equal(g.state().scene.at, HALL);
        assert.ok(clock(g) - minute <= halfway + 60, 'the rest of the way, no second full way and no told road time on top');
        whole(g, 'K1-04 PULSE');
    });
});

test('K1-04: Reise mit anschließendem eigenem Ereignis ist kein Halt – Ankunft, Engine-Reisezeit, kein Anteil', async () => {
    await withForce(QUIET, async () => {
        const { g } = await withOdo();
        const minute = clock(g);
        await act(g, 'I head back to the Guild hall.', GO(HALL, 'I head back to the Guild hall'));
        await answer(g, 'He walks back to town in about an hour. In the hall a drunk carter stumbles into him and starts a row.', J(TIME(60, 'travel', 'about an hour'),
            PERSON({ ref: 'carter', name: null, role: 'drunk carter', desc: ['drunk carter'] })));
        assert.equal(g.state().scene.at, HALL, 'the event at the end is no halt: he arrived');
        assert.ok(!onTheWay(g));
        assert.equal(clock(g) - minute, 60, 'the flat way replaces the told way time; no half share, nothing twice');
        whole(g, 'K1-04 Ereignis');
    });
});

// ------------------------------------------------------------------------------------------------ K1-02
//   K1-02 (CLAUDE-ARCH-R02, R05; b18-rogue#267/268, b19-mage#181/182; Gegenfall b17-mage#109): ein offener oder bedingter
//         Kauf ist keine erfüllte Voraussetzung für den Schlaf, der darauf aufbaut (needs); kein Schlaf am Ziel vor einer
//         ungebuchten Ankunft; keine nachträgliche Reisezeit, die das Aufwachen verschiebt. Ein bezahltes Zimmer, ein gültiges
//         gespeichertes Angebot und der unabhängige Schlaf am Feuer bleiben möglich.
const SLEEPS = (more = {}) => ({ type: 'activity', kind: 'sleep', what: null, minutes: null, until: 'morning', learn: null, teacher: null, tags: null, aspects: null, material: null, quote: 'sleep until morning', ...more });
const slept = (g) => all(g, 'clock.advanced').length; // eslint-disable-line no-unused-vars
const lodging = (g) => (g.state().services || []).filter((x) => x.service === 'lodging');
const nightOf = (g) => lastUser(g).events.findLast((e) => e.t === 'outcome.recorded').d.outcome.resolutions.find((r) => r.type === 'activity');
const VERGE = 'loc.alderwatch.verge';

/** Registered at the hall (Maren met), then out on the verge before it. */
async function outside() {
    const { g, clerk } = await registered();
    await act(g, 'I step out to the road.', GO(VERGE, 'I step out to the road'));
    await answer(g, 'He steps out onto the verge.');
    assert.equal(g.state().scene.at, VERGE);
    return { g, clerk };
}

for (const what of ['a hammock in the loft', 'a bed in the dormitory']) {
    test(`K1-02 ${what.includes('hammock') ? 'rot→grün' : 'Gegenprobe'} (R02): "I go back to the Guild hall, pay 1 gold for ${what}, then sleep until morning" – Preis aus der Antwort über der Grenze: kein Schlaf`, async () => {
        await withForce(QUIET, async () => {
            const { g, clerk } = await outside();
            const coin = gold(g), minute = clock(g);
            // say, not act: until K1 the booked night ended on a new day at the hall (its board was drawn)
            await say(g, `I go back to the Guild hall, pay 1 gold for ${what}, then sleep until morning.`, GO(HALL, 'I go back to the Guild hall'),
                { type: 'buy', what, from: null, qty: null, max_gold: 1, any_price: false, price_evidence: { basis: 'total', quote: '1 gold' }, quote: `pay 1 gold for ${what}` },
                SLEEPS({ needs: 2, quote: 'then sleep until morning' }));
            const res = resolutions(g);
            assert.equal(res[2][2], 'refused', `the sleep waits (${JSON.stringify(res)})`);
            assert.ok(clock(g) - minute <= 60, `no night booked (${clock(g) - minute} min)`);
            await answer(g, `Maren shakes her head. "${what === 'a bed in the dormitory' ? 'A bed' : 'A hammock'} is 3 gold."`, OFFER(clerk, [LINE(what.replace(/^a /, ''), 3, '3 gold', 1, { kind: 'service', service: 'lodging' })]));
            assert.equal(gold(g), coin, 'nothing paid');
            assert.deepEqual(lodging(g), [], 'no lodging');
            assert.ok(clock(g) - minute <= 60, `still no night (${clock(g) - minute} min)`);
            whole(g, 'K1-02 R02');
        });
    });
}

test('K1-02: Kauf bleibt offen (kein Preis in der Antwort) und zu wenig Gold – beide Male kein Schlaf', async () => {
    await withForce(QUIET, async () => {
        const { g, clerk } = await outside();
        const minute = clock(g);
        await act(g, 'I go back to the Guild hall, buy a bunk for up to 2 gold, then sleep until morning.', GO(HALL, 'I go back to the Guild hall'),
            { type: 'buy', what: 'a bunk', from: null, qty: null, max_gold: 2, any_price: false, price_evidence: { basis: 'total', quote: '2 gold' }, quote: 'buy a bunk for up to 2 gold' },
            SLEEPS({ needs: 2, quote: 'then sleep until morning' }));
        assert.equal(resolutions(g)[2][2], 'refused', 'the sleep waits for the open purchase');
        await answer(g, 'Maren says she will have to ask the steward about the bunks.', J(PERSON({ ref: 'Maren', id: clerk, name: 'Maren', role: 'guild clerk' }), ANSWER(2, { priced: false, taken_anyway: false })));
        assert.deepEqual(lodging(g), []);
        assert.ok(clock(g) - minute <= 60, 'no night while the purchase is open');
        // too little gold for the offer he accepts: the payment fails, the sleep that needs it does not happen
        await act(g, 'Is there any bed at all?');
        const dear = gold(g) + 5;
        await answer(g, `Maren nods. "The guest room is ${dear} gold a night."`, OFFER(clerk, [LINE('guest room', dear, `${dear} gold a night`, 1, { kind: 'service', service: 'lodging' })]));
        const room = Object.values(g.state().offers).find((o) => o.status === 'open' && o.lines.some((l) => /guest room/.test(l.what)));
        const before = clock(g);
        await act(g, 'I take the guest room and sleep until morning.', { type: 'offer.accept', offer: room.id, lines: [room.lines[0].id], qty: null, quote: 'I take the guest room' }, SLEEPS({ needs: 1 }));
        assert.deepEqual(resolutions(g).map((x) => [x[1], x[2]]), [['offer.accept', 'refused'], ['activity', 'refused']]);
        assert.equal(clock(g), before);
        await answer(g, 'He cannot pay for it.');
        assert.deepEqual(lodging(g), []);
        whole(g, 'K1-02 offen/Geld');
    });
});

test('K1-02: Kauf am Ziel nach gekoppeltem Weg – die Verkäuferin ist erst in der Antwort da: der Kauf wartet auf ihr Angebot, der Schlaf darauf (P1-unterkunft-folge, akzeptierter Restbedarf §14)', async () => {
    await withForce(QUIET, async () => {
        const { g, clerk } = await registered();
        await act(g, 'Is there a bed for the night?');
        await answer(g, 'Maren nods. "A bed in the Guild dormitory is 4 gold a night."', OFFER(clerk, [LINE('bed in the Guild dormitory', 4, '4 gold a night', 1, { kind: 'service', service: 'lodging' })]));
        await act(g, 'I step out to the road.', GO(VERGE, 'I step out to the road'));
        await answer(g, 'He steps out onto the verge.');
        const coin = gold(g), minute = clock(g);
        await act(g, 'I go back to the Guild hall, pay up to 4 gold for the bed in the dormitory and sleep until morning.', GO(HALL, 'I go back to the Guild hall'),
            { type: 'buy', what: 'bed in the Guild dormitory', from: null, qty: null, max_gold: 4, any_price: false, price_evidence: { basis: 'total', quote: '4 gold' }, quote: 'pay up to 4 gold for the bed in the dormitory' },
            SLEEPS({ needs: 2 }));
        assert.deepEqual(resolutions(g).map((x) => [x[1], x[2]]), [['go', 'authorized'], ['buy', 'conditional'], ['activity', 'refused']]);
        assert.equal(g.state().scene.at, HALL, 'the coupled way arrived');
        assert.equal(gold(g), coin);
        assert.ok(clock(g) - minute <= 60, 'no night');
        await answer(g, 'Maren takes the 4 gold and points him to a bed.', J(PERSON({ ref: 'Maren', id: clerk, name: 'Maren', role: 'guild clerk' }), ANSWER(2, { priced: true, taken_anyway: false })));
        assert.ok(clock(g) - minute <= 60, 'still no night: his sleep is his next decision');
        whole(g, 'K1-02 Kauf am Ziel');
    });
});

test('K1-02: Zahlung, Weg und Schlaf bei erfüllten Bedingungen – bezahlt, angekommen, Aufwachen am Morgen ohne Wegzeit danach; das bezahlte Zimmer ohne neue Zahlung', async () => {
    await withForce(QUIET, async () => {
        const { g, clerk } = await registered();
        await act(g, 'Is there a bed for the night?');
        await answer(g, 'Maren nods. "A bed in the Guild dormitory upstairs is 4 gold a night."', J(OFFER(clerk, [LINE('bed in the Guild dormitory', 4, '4 gold a night', 1, { kind: 'service', service: 'lodging' })]),
            JSON.stringify({ type: 'place', ref: 'dormitory', name: 'Guild dormitory', kind: 'site', known: 'here', alaric_here: false, parent: HALL, function: null, by: null, how: null, where: null, false: null })));
        const dorm = Object.values(g.state().places).find((p) => p.name === 'Guild dormitory')?.id;
        assert.ok(dorm, 'the dormitory is known');
        const bed = Object.values(g.state().offers).find((o) => o.status === 'open' && o.lines.some((l) => /dormitory/.test(l.what)));
        const coin = gold(g);
        await say(g, 'I pay for the bed, go up to the dormitory and sleep until morning.', { type: 'offer.accept', offer: bed.id, lines: [bed.lines[0].id], qty: null, quote: 'I pay for the bed' },
            GO(dorm, 'go up to the dormitory'), SLEEPS({ needs: 1 }));
        assert.deepEqual(resolutions(g).map((x) => [x[1], x[2]]), [['offer.accept', 'resolved'], ['go', 'authorized'], ['activity', 'resolved']]);
        assert.equal(gold(g), coin - 4);
        assert.equal(g.state().scene.at, dorm, 'the way up arrived before the night');
        const woke = clock(g);
        assert.equal(woke % 1440, content.rules.time.until.morning, 'he wakes in the morning');
        await answer(g, 'He pays Maren, climbs the stair and sleeps in the dormitory.', ANSWER(3, { minutes: 600, done: true }));
        assert.equal(clock(g), woke, 'no way time after his waking (until K1: the default arrival booked the way after the night)');
        assert.equal(lodging(g).length, 1);
        await act(g, 'I sleep another hour.', SLEEPS({ until: null, minutes: 60, quote: 'I sleep another hour' }));
        assert.equal(resolutions(g)[0][2], 'resolved');
        assert.equal(gold(g), coin - 4, 'not paid again');
        whole(g, 'K1-02 erfüllt');
    });
});

test('K1-02: unabhängiger Schlaf am Feuer draußen bleibt', async () => {
    await withForce(QUIET, async () => {
        const { g, area } = await withOdo();
        const minute = clock(g);
        await act(g, 'I build a small fire here and sleep beside it until morning.', SLEEPS({ quote: 'sleep beside it until morning' }));
        assert.equal(resolutions(g)[0][2], 'resolved');
        assert.ok(clock(g) - minute > 300, 'the night by the fire');
        assert.equal(g.state().scene.at, area);
        await answer(g, 'He sleeps by the fire.', ANSWER(1, { minutes: clock(g) - minute, done: true }));
        whole(g, 'K1-02 Feuer');
    });
});

test('K1-02: Schlaf ohne needs neben einem offenen Kauf am Ziel bleibt unabhängig (gekoppelter Weg, Schlaf am Feuer im Hof)', async () => {
    await withForce(QUIET, async () => {
        const { g } = await outside();
        const coin = gold(g), minute = clock(g);
        // the night ends on a new day: the day's board goes up at the hall with it (one generator call, as in Gegenprobe C)
        await only(g, ['plan'], () => say(g, 'I go back to the Guild hall and try to buy a hammock for up to 1 gold; either way I sleep by the fire in the yard until morning.', GO(HALL, 'I go back to the Guild hall'),
            { type: 'buy', what: 'a hammock', from: null, qty: null, max_gold: 1, any_price: false, price_evidence: { basis: 'total', quote: '1 gold' }, quote: 'try to buy a hammock for up to 1 gold' },
            SLEEPS({ quote: 'I sleep by the fire in the yard until morning' })));
        assert.deepEqual(resolutions(g).map((x) => [x[1], x[2]]), [['go', 'authorized'], ['buy', 'conditional'], ['activity', 'resolved']]);
        assert.equal(g.state().scene.at, HALL, 'arrived before the night');
        assert.equal(clock(g) % 1440, content.rules.time.until.morning);
        assert.equal(gold(g), coin);
        await answer(g, 'Maren has no hammocks; he sleeps by the fire in the yard.', ANSWER(2, { priced: false, taken_anyway: false }) + '\n' + ANSWER(3, { minutes: clock(g) - minute, done: true }));
        assert.equal(gold(g), coin);
        whole(g, 'K1-02 unabhängig');
    });
});

test('K1-02 rot→grün (R05, b19-mage#181): neuer Ort mit ungebuchter Ankunft – kein Schlaf vor der Ankunft, keine Wegzeit danach', async () => {
    await withForce(QUIET, async () => {
        const { g, area } = await withOdo();
        const minute = clock(g);
        await act(g, 'I look for a sheltered hollow in the wood and sleep there until morning.', GO({ new: 'a sheltered hollow' }, 'I look for a sheltered hollow in the wood'), SLEEPS({ quote: 'sleep there until morning' }));
        assert.deepEqual(resolutions(g).map((x) => [x[1], x[2], x[3]]), [['go', 'resolved', 'place not known yet'], ['activity', 'refused', 'arrival pending']]);
        assert.equal(clock(g), minute, 'no night before the arrival');
        await answer(g, 'He finds a sheltered hollow under the roots of an oak.', JSON.stringify({ type: 'place', ref: 'hollow', name: 'sheltered hollow', kind: 'site', known: 'here', alaric_here: true, parent: area, function: null, by: null, how: null, where: null, false: null }));
        assert.notEqual(g.state().scene.at, area, 'there now');
        assert.ok(clock(g) - minute <= 60, `the way only (${clock(g) - minute})`);
        whole(g, 'K1-02 neuer Ort');
    });
});

// ------------------------------------------------------------------------------------------------ K1-03
//   K1-03 (CLAUDE-ARCH-R11, GPT-P5-01, §13.4.3; W-rueckkehr-npc-identitaet): eine nahe Suche bleibt in seiner Siedlung (mit
//         ihrem Umland), seinem Gebiet oder dem Ort, an dem er steht. Ein neuer Ort, den die Ortszeile anderswo anhängt, rastet
//         dort ein; ein bekannter Ort anderswo wird keiner seiner Orte (keine Bewegung, keine Zeit, Überreach-Hinweis); ein
//         offener Weg darüber hinaus (bekannter Ort, Fund draußen auf dem Land) lässt jeden Ort offen.
const PLACE = (o) => JSON.stringify({ type: 'place', ref: null, name: null, kind: 'site', known: 'here', alaric_here: true, parent: null, function: null, by: null, how: null, where: null, false: null, ...o });
const townOf = (g) => { let x = g.state().scene.at; while (x && g.state().places[x]?.kind !== 'settlement') x = g.state().places[x]?.parent; return x || null; };
const ASTERHALL = 'loc.asterhall';

async function search(g, text, newName, place) {
    const minute = clock(g), from = g.state().scene.at;
    const r = await act(g, text, GO({ new: newName }, text.replace(/\.$/, '')));
    // Mechanikrunde N7 A (ENT-423): /GOES — to find …, here in …/ → the find nearby reads as an ordinary way: he arrives
    // there unless the story stops him (the place line still says where)
    assert.match(stepLines(r).join('\n'), /^1\. GOES — to .*, a place not known yet: he arrives there unless/m, 'a find nearby');
    const reply = await answer(g, `He finds ${place.name}.`, PLACE(place));
    return { minutes: clock(g) - minute, from, reply };
}

test('K1-03: nahe Suche in der Siedlung – neue Schmiede in Alderwatch (erlaubt, lokale Zeit)', async () => {
    await withForce(QUIET, async () => {
        const g = await newCampaign();
        const x = await search(g, 'I look for a smithy.', 'a smithy', { ref: 'smithy', name: "Harl's smithy", parent: 'loc.alderwatch' });
        assert.equal(g.state().places[g.state().scene.at]?.name, "Harl's smithy");
        assert.equal(townOf(g), 'loc.alderwatch');
        assert.ok(x.minutes <= content.rules.time.engine_clock.go_min_same_settlement, `local time (${x.minutes})`);
        whole(g, 'K1-03 Siedlung');
    });
});

test('K1-03 rot→grün (R11): nahe Suche in Alderwatch, Ortszeile hängt die Schmiede an Asterhall – eingerastet in Alderwatch, keine Reisezeit', async () => {
    await withForce(QUIET, async () => {
        const g = await newCampaign();
        const x = await search(g, 'I look for a smithy.', 'a smithy', { ref: 'smithy', name: "Harl's smithy", parent: ASTERHALL });
        assert.equal(townOf(g), 'loc.alderwatch', 'until K1: Asterhall (scene.moved with 60 minutes)');
        assert.ok(x.minutes <= content.rules.time.engine_clock.go_min_same_settlement, `no travel time (${x.minutes})`);
        assert.match(JSON.stringify((x.reply.record.events || []).filter((e) => e.t === 'extract.applied').map((e) => e.d.snaps)), /where he searched/);
        whole(g, 'K1-03 Asterhall');
    });
});

test('K1-03: ein bekannter Ort anderswo nach naher Suche – bekannt, aber keine Bewegung, keine Zeit, Überreach', async () => {
    await withForce(QUIET, async () => {
        const g = await newCampaign();
        const hall = 'loc.asterhall.guild_hall';
        assert.ok(g.state().places[hall], 'the Asterhall hall is known');
        const from = g.state().scene.at, minute = clock(g);
        await act(g, 'I look for a quiet bench to sit on.', GO({ new: 'a quiet bench' }, 'I look for a quiet bench to sit on'));
        await answer(g, 'He sits down on a bench in the Guild hall of Asterhall.', JSON.stringify({ type: 'place', ref: hall, name: 'Guild hall', kind: null, known: 'here', alaric_here: true, parent: null, function: null, by: null, how: null, where: null, false: null }));
        assert.notEqual(townOf(g), ASTERHALL, 'not moved to Asterhall');
        assert.ok(clock(g) - minute <= content.rules.time.engine_clock.go_min_same_settlement);
        void from;
        whole(g, 'K1-03 bekannt anderswo');
    });
});

test('K1-03: Gebiet – lokale Suche in Oak Wood erlaubt; ein Ort, den die Zeile ins Reich hängt, rastet ins Gebiet ein', async () => {
    await withForce(QUIET, async () => {
        const { g, area } = await withOdo();
        const realm = g.state().places[area].realm || g.state().places[area].parent;
        const inArea = (id) => { let x = id; while (x) { if (x === area) return true; x = g.state().places[x]?.parent; } return false; };
        const a = await search(g, 'I search the wood for a sheltered hollow.', 'a sheltered hollow', { ref: 'hollow', name: 'sheltered hollow', parent: area });
        assert.ok(inArea(g.state().scene.at), 'in the area');
        assert.ok(a.minutes <= content.rules.time.engine_clock.go_min_elsewhere);
        const b = await search(g, 'I look for a woodcutter\'s hut.', 'a woodcutter\'s hut', { ref: 'hut', name: 'woodcutter\'s hut', parent: realm });
        assert.ok(inArea(g.state().scene.at), `snapped into ${area} (until K1: the open realm)`);
        assert.ok(b.minutes <= content.rules.time.engine_clock.go_min_elsewhere);
        whole(g, 'K1-03 Gebiet');
    });
});

test('K1-03: Umland bleibt erlaubt; echte Weitreise (Fund draußen auf dem Land) lässt jeden Ort offen', async () => {
    await withForce(QUIET, async () => {
        const g = await newCampaign();
        const umland = 'loc.alderwatch.umland';
        assert.ok(g.state().places[umland]?.umland_of, 'Alderwatch has its Umland');
        await search(g, 'I look for the old mill outside town.', 'the old mill', { ref: 'mill', name: 'old mill', parent: umland });
        assert.equal(g.state().places[g.state().scene.at]?.parent, umland, 'the mill in the Umland');
        // out on the open countryside (a region): a find there is a way out on the land, not a search nearby
        await act(g, 'I walk out into the countryside.', GO(umland, 'I walk out into the countryside'));
        await answer(g, 'He walks out into the fields.');
        const r = await act(g, 'I follow the north road until I find a village.', GO({ new: 'a village' }, 'I follow the north road until I find a village'));
        assert.doesNotMatch(stepLines(r).join('\n'), /^1\. GOES — to find .*here in/m, 'no search nearby');
        await answer(g, 'By dusk he reaches Asterhall.', JSON.stringify({ type: 'place', ref: ASTERHALL, name: 'Asterhall', kind: null, known: 'here', alaric_here: true, parent: null, function: null, by: null, how: null, where: null, false: null }));
        assert.equal(townOf(g), ASTERHALL, 'the long way of his own choice arrives');
        whole(g, 'K1-03 Umland/Weitreise');
    });
});

test('K1-03: mehrere offene Wege – zwei nahe Suchen rasten beide ein; ein bekannter Weg nach Asterhall öffnet Asterhall', async () => {
    await withForce(QUIET, async () => {
        const g = await newCampaign();
        await act(g, 'I look for a smithy and then a tavern.', GO({ new: 'a smithy' }, 'I look for a smithy'), GO({ new: 'a tavern' }, 'then a tavern'));
        await answer(g, 'He finds the smithy, then the tavern.', J(PLACE({ ref: 'smithy', name: 'Iron Row smithy', parent: ASTERHALL }), PLACE({ ref: 'tavern', name: 'Copper Kettle', parent: ASTERHALL })));
        assert.equal(townOf(g), 'loc.alderwatch');
        assert.ok(Object.values(g.state().places).filter((p) => ['Iron Row smithy', 'Copper Kettle'].includes(p.name)).every((p) => { let x = p.id; while (x && g.state().places[x].kind !== 'settlement') x = g.state().places[x].parent; return x === 'loc.alderwatch'; }));
        // a known way of his own choice to Asterhall, then a search there: the find lies in Asterhall
        await act(g, 'I walk to Asterhall and look for an inn there.', GO(ASTERHALL, 'I walk to Asterhall'), GO({ new: 'an inn' }, 'look for an inn there'));
        await answer(g, 'He reaches Asterhall and finds the Grey Goose inn.', PLACE({ ref: 'inn', name: 'Grey Goose', parent: ASTERHALL }));
        assert.equal(townOf(g), ASTERHALL, 'his own way to Asterhall');
        assert.equal(g.state().places[g.state().scene.at]?.name, 'Grey Goose');
        whole(g, 'K1-03 mehrere');
    });
});

// Nachkorrektur in K1-10 (Kontextkette b19-warrior #93, „I climb carefully toward the third wall where the windfall apples
// are“, Plan go {new} within dem Wildnisgebiet der Obstterrassen): ein Ort, den er ausdrücklich in einem anderen Gebiet sucht,
// ist kein Fund in seiner Siedlung. Der Rahmen seines Weges (within) begrenzt den Fund (Arch-P3/4); der Bereich der nahen Suche
// (K1-03) gilt nur für einen Weg ohne eigenen Rahmen. Am Stand b1436de0 rastete die Ortszeile in Alderwatch ein (15 statt 60 min).
test('K1-03 rot→grün (Kette b19-warrior #93): ein ausdrücklich in einem anderen Gebiet gesuchter Ort (go within) liegt dort, mit dem Weg dorthin – kein Einrasten in die Siedlung', async () => {
    await withForce(QUIET, async () => {
        const { g } = await registered();
        // ADAPTED (Questarchitektur, research 09): the hunting ground of the board's start fight, an atlas wilderness in
        // Alderwatch's countryside (until the engine's board the generator's "Oak Wood 1"); an area of its own outside the town
        const woodId = Object.values(g.state().quests).find((q) => q.source?.start)?.hunt.at;
        const wood = woodId, woodName = g.state().places[wood]?.name;
        assert.equal(g.state().places[wood]?.parent, 'loc.alderwatch.umland');
        assert.equal(g.state().places[wood]?.kind, 'wilderness');
        assert.equal(townOf(g), 'loc.alderwatch', 'he sets out from the hall in Alderwatch');
        const find = async (text, name, parent) => {
            const minute = clock(g);
            await act(g, text, { ...GO({ new: name }, text.replace(/\.$/, '')), within: wood });
            const reply = await answer(g, `Among the oaks he finds the ${name}.`, PLACE({ ref: name, name, parent }));
            return { minutes: clock(g) - minute, snaps: JSON.stringify((reply.record.events || []).filter((e) => e.t === 'extract.applied').map((e) => e.d.snaps)) };
        };
        const a = await find(`I head out to ${woodName} and look for the old charcoal kiln there.`, 'old charcoal kiln', wood);
        const at = g.state().scene.at;
        assert.equal(g.state().places[at]?.name, 'old charcoal kiln');
        assert.equal(g.state().places[at].parent, wood, 'in the area of his way (b1436de0: snapped into Alderwatch)');
        assert.equal(townOf(g), null, 'not in Alderwatch');
        assert.equal(a.minutes, content.rules.time.engine_clock.go_min_elsewhere, `the way out to the area (b1436de0: ${content.rules.time.engine_clock.go_min_same_settlement})`);
        assert.doesNotMatch(a.snaps, /where he searched/);
        // Gegenprobe (Arch-P3/4, unverändert): the line hangs the next find in Alderwatch – it lies in the area of his way
        const b = await find(`I look for the woodcutters' shelter in ${woodName}.`, 'woodcutters\' shelter', 'loc.alderwatch');
        assert.equal(g.state().places[g.state().scene.at].parent, wood, 'snapped into the area of his way, not into the town');
        assert.match(b.snaps, /where his way went/);
        assert.ok(b.minutes <= content.rules.time.engine_clock.go_min_same_settlement, `a find inside the area he is in (${b.minutes})`);
        whole(g, 'K1-03 within');
    });
});

// ------------------------------------------------------------------------------------------------ K1-03/K1-02 Originalfall
//   W-rueckkehr-npc-identitaet (K2-24049, Eingabe 61, Folge 62; aufgezeichnete Planer- und Extractorantworten, Original
//   unverändert): auf den Schilfflächen vor Glassmere „start back along the flats toward the keeper's place to wait out the
//   hour before first light“, Plan go {new:"the keeper's place"} (nahe Suche) und wait until dawn. Bis K1 buchte die Engine
//   das Warten bis zum Morgen vor der Ankunft und die Wegzeit danach (1860 / Gebietsmodell 1815, Folge: Rast bis zum
//   übernächsten Morgen, 3240). Jetzt: das Warten wartet auf die Ankunft (NOT DONE), der Fund liegt, wo die Suche war, und
//   die Folge (Schritt hinein, Rast bis zum Morgen) endet am ersten Morgen. Die zweite Identität der Hüterin (D) bleibt ein
//   Befund des Planers und der Antwort, keine Buchung dieser Runde.
const CORPUS = new URL('../corpus/target/', import.meta.url);
function wCase({ areas }) {
    const k = JSON.parse(fs.readFileSync(new URL('cases.json', CORPUS), 'utf8')).cases.find((c) => c.id === 'W-rueckkehr-npc-identitaet');
    const doc = JSON.parse(zlib.gunzipSync(fs.readFileSync(new URL(`originals/${k.run}.json.gz`, CORPUS))));
    const chat0 = recording(doc.chat).filter((m) => !m.chat_metadata);
    const users = chat0.map((m, i) => [m, i]).filter(([m]) => m.is_user).map(([, i]) => i);
    const u = users[k.input - 1], f = users[k.follow - 1];
    const chat = areas ? areaChat(chat0, foldChat, u) : chat0;
    const planOf = (msg) => JSON.parse(rec(msg).plan.raw.at(-1)).commands;
    const turn = (state, at) => {
        const t = playerTurnV4(structuredClone(state), content, chat[at].mes, { c: true, commands: planOf(chat[at]), msg: at });
        const r = replyTurnV4(t.state, content, rec(chat[at + 1]).extraction.raw, { msg: at + 1, prose: chat[at + 1].mes });
        return { res: t.outcome.resolutions.map((x) => [x.seq, x.type, x.status, x.reason ?? null]), state: r.state };
    };
    const start = foldChat(chat.slice(0, u)).state;
    const first = turn(start, u);
    return { start, first, follow: turn(first.state, f) };
}
for (const areas of [false, true]) {
    test(`K1-03/K1-02 rot→grün Originalfall W-rueckkehr-npc-identitaet (${areas ? 'Gebietsmodell' : 'aufgezeichnet'}): kein Warten vor der Ankunft, keine Wegzeit danach, Folge endet am ersten Morgen`, () => {
        const { start, first, follow } = wCase({ areas });
        const dawn = 1800;
        assert.equal(start.clock.minute, 1480);
        assert.deepEqual(first.res.find((r) => r[0] === 3), [3, 'activity', 'refused', 'arrival pending'], 'the wait waits for the arrival (until K1: resolved, 320 minutes before the way)');
        assert.equal(first.state.scene.at, 'loc.the_eel_keepers_steading', 'the find of his search');
        assert.ok(first.state.clock.minute < dawn, `no wait booked before the arrival (${first.state.clock.minute}; until K1: ${areas ? 1815 : 1860})`);
        if (areas) {
            assert.equal(first.state.places['loc.the_eel_keepers_steading'].parent, 'realm.caelreth.the_reed_flats_along_glassmeres_southern_shallows', 'in the area of his search');
            assert.equal(first.state.clock.minute, 1510, 'the told 30 minutes on the flats, as recorded');
        }
        assert.deepEqual(follow.res, [[1, 'go', 'resolved', 'place not known yet'], [2, 'activity', 'resolved', null]], 'stepping inside the place he is at, then his rest till first light');
        // Mechanikrunde N7 A (ENT-423): his step "inside the eel keeper's steading" names the place he stands at (K1-02's reading,
        // movement.js covers): no way elsewhere, so the default arrival makes no place and books no time
        assert.equal(follow.state.scene.at, 'loc.the_eel_keepers_steading');
        assert.equal(follow.state.clock.minute, dawn, 'he rests till the first morning (until K1: 3240, the morning after)');
    });
}

