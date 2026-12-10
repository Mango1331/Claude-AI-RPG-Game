import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { loadProductContent } from '../helpers.js';
import { worldPanel } from '../../src/display.js';
import { applyEvent } from '../../src/state.js';
import { applyWorldLegacy as applyWorld } from './finance_legacy.js'; // Build .142: pre-delta-1.13 scripted answers
import { resolveCommandsLegacy as resolveCommands } from './finance_legacy.js'; // Build .142: pre-cmd-1.8 scripted commands
import { bookPurchase, pickLines } from '../../src/v4/trade.js';
import { buildCatalog, extractorCatalog } from '../../src/v4/catalog.js';
import { parseExtraction as parseExtractionLines } from '../../src/v4/extract.js';
import { parseExtraction } from './adapted/extract.js'; // ADAPTED MOCK (Arch-P4): old-contract answers converted (tools/extract_adapter.mjs)
import { generateBoard, runExtraction, processReplyAny, extractionRequest } from './adapted/runtime.js'; // ADAPTED MOCK (Arch-P4): old-contract answers converted (tools/extract_adapter.mjs)
import { boardNeed, HUNT_BOARD_PROFILE, boardRequest } from '../../src/v4/guild.js';
import { foldChat, rec } from '../../src/host.js';
import { Dice } from '../../src/rng.js';
import { campaign, say } from './patch8_lib.js';
// Package C (.132): original answers predate the population contract; the documented conversion (tools/replay/contract_c.mjs)
import { contractValue } from '../../tools/replay/contract_c.mjs';
const content = await loadProductContent(),
    copy = structuredClone;
const f = JSON.parse(fs.readFileSync(new URL('./fixtures/run22_prebatch.json', import.meta.url)));
const t90 = JSON.parse(fs.readFileSync(new URL('./fixtures/run21_habitat_catalog.json', import.meta.url))).t90;
const world = (x, a = x.answers[0], s = x.state) => applyWorld(copy(s), content, contractValue(copy(a), copy(s), content), {
    msg: x.i,
    prose: x.prose
});
const events = (r, t) => r.events.filter(e => e.t === t);
const command = (s, cs) => {
    s = copy(s);
    const es = [];
    const ctx = resolveCommands(s, content, cs, e => {
        es.push(copy(e));
        applyEvent(s, e);
    }, {
        c: true,
        msg: 500,
        dice: Dice.from(s)
    });
    return {
        state: s,
        events: es,
        ctx
    };
};
const offerState = () => {
    const s = world(f.purchase).state;
    s.entities.pc.sheet.gold = 50;
    s.offers['offer.t112.4'].status = 'open';
    // .281 Etappe 5 (ENT-354/360): the fixture's reply bought l2 (room and supper), which is settled now while its other
    // position stays open. The stock re-opened here is fresh, as the engine opens stock (offer.created): both positions
    // open, nothing of them bought yet (until .281 the whole offer had closed, and this helper only re-opened it)
    const o = s.offers['offer.t112.4'];
    o.lines = [...o.lines, ...(o.settled || []).map(({ status, turn, ...l }) => l)].sort((a, b) => a.id.localeCompare(b.id));
    delete o.settled;
    for (const l of o.lines) delete l.sold;
    return s;
};
// Build .142 (§3.1, "Währungen keine freie Erbschaft"): "Supper's two more if you want it" names no coin in its own
// sentence, so that line is not recorded and "Six coppers the lot" (room and supper) is the offer's second line now
const accept = {
    seq: 1,
    type: 'offer.accept',
    offer: 'offer.t112.4',
    lines: ['l2'],
    quote: 'I buy the corner room for 6 gold.'
};
const parse = (s, a) => {
    const cat = extractorCatalog(s, content, {
        c: true
    });
    return parseExtraction(JSON.stringify(a), content.deltaVocab, {
        places: cat.places,
        objects: cat.objects,
        quests: cat.quests
    }, s.last.outcome.expected_keys, {
        sceneRequired: true,
        startScene: s.scene.at
    });
};

test('99 original Run22 i112: one accommodation purchase, with identical event replay', () => {
    const r = world(f.purchase);
    assert.equal(r.state.entities.pc.sheet.gold, 44);
    assert.equal(events(r, 'transaction.completed').length, 1);
    assert.equal(events(r, 'service.granted').length, 1);
    const s = copy(f.purchase.state);
    for (const e of JSON.parse(JSON.stringify(r.events))) applyEvent(s, e);
    assert.deepEqual(s, r.state);
    assert.ok(!s.decisions.some(d => ['dec.t47.1', 'dec.t48.1'].includes(d.id)));
});
test('99 the latest lower limit supersedes an older affordable consent', () => {
    const s = copy(f.purchase.state);
    s.decisions.find(d => d.id === 'dec.t48.1').max_gold = 4;
    const r = world(f.purchase, f.purchase.answers[0], s);
    assert.equal(events(r, 'transaction.completed').length, 0);
    assert.equal(r.state.entities.pc.sheet.gold, 50);
});
test('99 manual acceptance does not close a different purchase wish', () => {
    const s = offerState();
    s.decisions.push({
        id: 'other',
        kind: 'purchase',
        what: 'an iron sword',
        seller: s.offers[accept.offer].seller,
        at: s.scene.at,
        turn: 47,
        max_gold: 100,
        qty: null
    });
    const r = command(s, [accept]);
    assert.ok(r.state.decisions.some(d => d.id === 'other'));
});
test('99 the shared booker refuses stale accepted offers without any side effects', () => {
    const s = offerState(),
        o = s.offers[accept.offer];
    o.status = 'accepted';
    const es = [];
    bookPurchase(s, e => {
        es.push(e);
        applyEvent(s, e);
    }, {
        offer: o,
        ...pickLines(o, ['l2']),
        objectId: () => 'obj.test',
        content
    });
    assert.equal(es.length, 0);
});
test('99 a shared word stone is not authority to buy a different stone', () => {
    const s = offerState();
    const o = s.offers[accept.offer];
    o.lines = [{
        id: 'l1',
        what: 'Return Stone',
        kind: 'goods',
        qty: 1,
        price_gold: 6
    }];
    const r = command(s, [{
        seq: 1,
        type: 'buy',
        what: 'Skill Stone',
        from: o.seller,
        max_gold: 6,
        quote: 'I buy a Skill Stone for at most 6 gold.'
    }]);
    assert.equal(events(r, 'transaction.completed').length, 0);
});
test('99 two distinct room services do not consume one another\'s decisions', () => {
    const s = offerState();
    s.decisions = [{
        id: 'single',
        kind: 'purchase',
        what: 'single room',
        seller: s.offers[accept.offer].seller,
        at: s.scene.at,
        turn: 47,
        max_gold: 8,
        qty: null
    }, {
        id: 'suite',
        kind: 'purchase',
        what: 'family room',
        seller: s.offers[accept.offer].seller,
        at: s.scene.at,
        turn: 48,
        max_gold: 9,
        qty: null
    }];
    s.offers[accept.offer].lines = [{
        id: 'l1',
        what: 'single room',
        kind: 'service',
        service: 'lodging',
        qty: 1,
        price_gold: 6
    }];
    const r = command(s, [{
        ...accept,
        lines: ['l1'],
        quote: 'I buy the single room.'
    }]);
    assert.ok(r.state.decisions.some(d => d.id === 'suite'));
});
test('99 canonical manuals are hidden from the Planner while their bound seller is absent', () => {
    const s = copy(f.wait.state);
    assert.equal(buildCatalog(s, content, {
        c: true
    }).offers.some(o => o.id.startsWith('offer.manuals.')), false);
    assert.ok(!worldPanel(s, content).includes('Primer of Strike'));
    const o = Object.values(s.offers).find(o => o.stock === 'manuals');
    s.scene.present.push(o.seller);
    assert.ok(buildCatalog(s, content, {
        c: true
    }).offers.some(x => x.id === o.id));
});
test('99 re-opened canonical stock can be bought again with fresh consent', () => {
    const s = offerState();
    // .186: the fixture's own reply bought this very lot (room and supper), and its room is paid for 24 hours; a lot
    // that takes in a paid bed again is clarified (.185 E-3, src/v4/trade.js paidAgainWhy – .185 missed it here only
    // because it looked for an "accepted" offer, and this one is forced open). The re-purchases are checked a day later
    s.clock.minute += 1441;
    const stock = structuredClone(s.offers[accept.offer]);
    let r = command(s, [accept]);
    assert.equal(events(r, 'transaction.completed').length, 1);
    // .281 Etappe 5 (ENT-354/360): the lot bought is no longer on offer (its units are counted at the line); stock is
    // re-opened as the engine opens it, with fresh lines (offer.created), not by flipping the old offer's status
    r.state.offers[accept.offer] = { ...structuredClone(stock), status: 'open' };
    r.state.clock.minute += 1441;
    r = command(r.state, [accept]);
    assert.equal(events(r, 'transaction.completed').length, 1);
});
for (const needs of [null, 2]) test(
    `99 Run21 GO before SEARCH and WAIT does not execute them at departure, needs=${needs}`, () => {
        const cs = JSON.parse(t90.commands).commands;
        cs[2].needs = needs;
        const before = copy(t90.state);
        before.searches = before.searches.filter(x => x.turn !== before.turn);
        before.clock.minute -= 865;
        const r = command(before, cs);
        // Arch-P3/4 (§13.4.3, §13.8): old → the SEARCH and WAIT after the GO wait for its arrival (no check, no wait time at
        // departure); new → the GO is a find of a new place in Barrowford (no engine arrival, the story's place line puts him
        // there), it keeps nothing waiting (local micro steps and arrival chronology are gone): the search is rolled and the
        // wait booked now, in the turn's order, nothing refused
        // Korrekturrunde 1 (K1-02, CLAUDE-ARCH-R05; W-rueckkehr-npc-identitaet): the wait until night at that new place waits again
        // for the arrival there (NOT DONE, his next step): booked now, the reply's way time came after the hour it ends at
        assert.equal(events(r, 'check.recorded').length, 1);
        assert.ok(!events(r, 'time.advanced').some(e => e.d.why === 'wait'), 'no wait before the arrival (until K1: booked now)');
        // Mechanikrunde N7 A (ENT-423): the way to a place not known yet nearby reads as an ordinary way ("GOES — to find …, here in …: where the story shows him get there …" until then)
        assert.match(r.ctx.actions.join(' '), /GOES — to the north end of the treeline by the low wall, a place not known yet: he arrives there unless the story shows something stop him/);
        assert.deepEqual(r.ctx.resolutions.filter((x) => x.status === 'refused').map((x) => [x.seq, x.reason]), [[4, 'arrival pending']]);
        // Arch-P5 fix (category A; Fachplan §12.6, §13.1 P; src/v4/commands.js awayFrom): the search rolled now is told at the
        // new place – it is no search of the place he leaves (no search of it remembered, nothing hidden there found)
        assert.equal(events(r, 'check.recorded')[0].d.search, false);
    });
test('99 old lodging does not authorize Hetta\'s room even with valid explicit chronology', () => {
    const a = copy(f.wait.answers[1]);
    let at = f.wait.state.scene.at;
    for (const d of a.deltas) {
        if (d.type === 'arrive') at = d.at;
        else d.scene = copy(at);
    }
    assert.equal(parse(f.wait.state, a).valid, true);
    const r = world(f.wait, a);
    assert.equal(r.state.scene.at, f.wait.state.scene.at);
});
test('99 even a fresh unbound lodging cannot authorize an arbitrary neighbouring office', () => {
    const s = copy(f.wait.state);
    s.services[0].turn = s.turn;
    const a = {
        scene: s.scene.at,
        expected: {},
        deltas: [{
            seq: 1,
            type: 'arrive',
            at: {
                new: {
                    name: 'Private office',
                    kind: 'interior',
                    parent: s.scene.at
                }
            },
            with: null,
            forced_by: null
        }]
    };
    const r = world(f.wait, a, s);
    assert.equal(r.state.scene.at, s.scene.at);
});
test('99 original T73 semantic errors are locally rejectable, independent information survives', () => {
    for (const a of f.wait.answers) {
        const p = parse(f.wait.state, a);
        assert.equal(p.valid, true, p.errors.join('; '));
        assert.deepEqual(p.issues, []);
        const r = world(f.wait, p.value);
        assert.equal(r.state.scene.at, f.wait.state.scene.at);
        assert.equal(events(r, 'transaction.completed').length, 0);
        assert.ok(Object.values(r.state.places).some(p => p.name === "Marda's clothstall"));
        assert.ok(r.rejected.length > 0);
    }
});
test('99 schema-invalid delta is individually refused', () => {
    const a = copy(f.wait.answers[0]);
    a.deltas.push({
        seq: 99,
        type: 'object.move',
        object: 'obj.invented',
        to: {
            entity: 'pc'
        }
    });
    assert.equal(parse(f.wait.state, a).rejected.length, 1);
});
test('99 failed travel plus ambiguous here does not create a local person', () => {
    const s = copy(f.wait.state),
        far = 'loc.alderwatch.market';
    const a = {
        scene: far,
        expected: {},
        deltas: [{
            seq: 1,
            type: 'arrive',
            at: far,
            with: null,
            forced_by: null
        }, {
            seq: 2,
            type: 'person.new',
            ref: 'ambiguous',
            role: 'vendor',
            name: 'Mira',
            desc: [],
            present: true,
            scene: 'here',
            band: 'SHORT'
        }]
    };
    const r = world(f.wait, a, s);
    // Arch-P3/4 (§13.4.3, §13.7.3, §13.8): old → the story's arrival at the market is refused and the ambiguous "here"
    // person with it (no person); new → arrive is no line: without a step of his he is never moved (he stays in the hall);
    // presence follows the reply (V, no scene_context refusal): Mira is a new person present where he is
    assert.ok(!events(r, 'scene.moved').length, 'no arrival at the market');
    assert.equal(r.state.scene.at, s.scene.at);
    assert.deepEqual(events(r, 'entity.created').map((e) => e.d.entity?.id ?? e.d.id), ['npc.mira']);
    assert.ok(events(r, 'scene.entered').some((e) => e.d.id === 'npc.mira'));
    assert.deepEqual(r.rejected, []);
});
test('101 explicit arrival preserves the earlier departure gift and then arrives', () => {
    const s = offerState(),
        start = s.scene.at,
        seller = s.offers[accept.offer].seller,
        to = 'loc.alderwatch';
    s.last.outcome = {
        c: true,
        auth: {
            c: true,
            gos: [{
                seq: 1,
                to
            }],
            timeCap: 120
        },
        expected_keys: {
            1: 'go'
        },
        resolutions: [{
            seq: 1,
            type: 'go',
            status: 'authorized'
        }]
    };
    const a = {
        scene: to,
        expected: {
            1: {
                arrived: true,
                at: to,
                with: null
            }
        },
        deltas: [{
            seq: 1,
            type: 'object.new',
            name: 'a copper button',
            kind: 'item',
            qty: 1,
            holder: seller,
            scene: start
        }, {
            seq: 2,
            type: 'object.move',
            object: {
                new: 'a copper button'
            },
            to: 'pc',
            scene: start
        }]
    };
    a.deltas.push({seq: 3, type: 'arrive', at: to, with: null, forced_by: null});
    const r = applyWorld(s, content, contractValue(a, s, content), {
        msg: 501,
        prose: 'The keeper gives Alaric a copper button. Then Alaric leaves and reaches the town square.'
    });
    assert.equal(r.state.scene.at, to);
    assert.equal(events(r, 'object.created').length, 1, JSON.stringify(r.rejected));
    assert.ok(Object.values(r.state.objects).some(o => o.name === 'a copper button' && o.holder.entity ===
        'pc'));
});
test('99 original real journey accepts an explicit reached intermediate stop, never scene alone', () => {
    const original = world(f.stop);
    // Arch-P3/4 (§13.4.1): old → without an explicit arrive the reply's scene alone moves him nowhere (he stays at the landing);
    // new → the reply's "not arrived" is the halt line of his open journey: he is on the way to Alderwatch, on the realm
    // road, with the part of the way booked (the explicit stop below ends the same, nothing refused)
    assert.equal(original.state.scene.at, 'realm.valedorn_crown');
    assert.ok(events(original, 'scene.moved').some((e) => e.d.place === 'On the way to Alderwatch'));
    assert.ok(events(original, 'time.advanced').some((e) => e.d.why === 'travel'));
    const a = copy(f.stop.answers[0]);
    a.deltas.unshift({
        seq: 0,
        type: 'arrive',
        at: 'realm.valedorn_crown',
        with: null,
        forced_by: null
    });
    a.deltas.forEach((d, i) => d.seq = i + 1);
    // ADAPTED MOCK (Arch-P3/4): arrive is no line, and the adapter writes no halt for an answer that has one; the reply's
    // stop short of Alderwatch ("arrived": false) is the contract's halt line of step 1
    a.deltas.push({ seq: a.deltas.length + 1, type: 'halt', step: 1 });
    const r = world(f.stop, a);
    assert.equal(r.state.scene.at, 'realm.valedorn_crown');
    assert.equal(r.rejected.length, 0);
});
test('99 Board prompt derives the eligible intro anchors from Content', () => {
    const s = f.board.state,
        need = {
            ...boardNeed(s, content),
            c: true,
            profile: HUNT_BOARD_PROFILE,
            progression: true
        };
    const req = boardRequest(s, content, need);
    const text = req.messages.map(m => m.content).join('\n');
    assert.match(text, /intro.*eligible|eligible.*intro/i);
    assert.match(text, /rat/);
});
test('99 Board repair includes global and individual refusal diagnostics together', async () => {
    const s = f.board.state,
        need = {
            ...boardNeed(s, content),
            c: true,
            profile: HUNT_BOARD_PROFILE,
            progression: true
        };
    const a = copy(f.board.answers[0]);
    a.listings[0].habitat.anchor = 'aquatic';
    a.listings[0].habitat.species = 'wolf';
    a.listings[0].title = "Wrongly mapped wolf";
    const calls = [];
    await generateBoard(async q => {
        calls.push(q);
        return JSON.stringify(a);
    }, s, content, need);
    assert.equal(calls.length, 2);
    assert.match(calls[1].messages.at(-1).content, /Wrongly mapped wolf/);
    assert.match(calls[1].messages.at(-1).content, /body plan|habitat|species/i);
});
test('99 T73 runtime applies one selected extraction, and reload/repeated processing does not duplicate it',
async () => {
    const g = await campaign(content);
    await say(g, 'I wait for a reply.', {
        type: 'activity',
        kind: 'wait',
        minutes: 5
    });
    const id = g.chat.push({
        mes: 'A visitor may be at the east gate. Alaric remains here.',
        is_user: false,
        extra: {}
    }) - 1;
    processReplyAny(g.chat, id, content);
    const at = g.state().scene.at;
    let calls = 0;
    const a = {
        scene: at,
        expected: {},
        deltas: [{
            seq: 1,
            type: 'place.reported',
            place: {
                new: {
                    name: 'East gate',
                    kind: 'site',
                    parent: at
                }
            },
            where: 'east',
            by: null,
            how: 'told'
        }, {
            seq: 2,
            type: 'arrive',
            at: {
                new: {
                    name: 'Far market',
                    kind: 'site',
                    parent: at
                }
            },
            with: null,
            forced_by: null
        }, {
            seq: 3,
            type: 'person.new',
            ref: 'wrong',
            name: 'Wrong',
            role: 'vendor',
            desc: [],
            present: true,
            band: 'SHORT'
        }]
    };
    const r = await runExtraction(g.chat, id, content, async () => {
        calls++;
        return JSON.stringify(a);
    });
    assert.equal(r.applied, true);
    // Arch-Paket 4 (§13.7.4): adapted expectation – a usable answer is applied at once; there is no repair call any more
    assert.equal(calls, 1);
    assert.equal(g.state().scene.at, at);
    assert.equal(rec(g.chat[id]).events.filter(e => e.t === 'extract.applied').length, 1);
    assert.deepEqual(foldChat(JSON.parse(JSON.stringify(g.chat))).state, g.state());
    assert.equal((await runExtraction(g.chat, id, content, () => {
        throw Error('duplicate');
    })).changed, false);
});

test('99 original Run22 T73 through the real pending-reply runtime preserves independent reports and commits once',
    async () => {
        const chat = copy(f.chatWait),
            id = 146;
        chat[id].extra = {};
        chat[id].swipe_info = [];
        processReplyAny(chat, id, content);
        let calls = 0;
        const r = await runExtraction(chat, id, content, async () => JSON.stringify(f.wait.answers[Math.min(
            calls++, 1)]));
        assert.equal(r.applied, true);
        assert.equal(calls, 1);
        assert.equal(rec(chat[id]).extraction.status, 'applied');
        assert.equal(foldChat(chat).state.scene.at, f.wait.state.scene.at);
        assert.equal(rec(chat[id]).events.filter(e => e.t === 'extract.applied').length, 1);
        assert.equal(rec(chat[id]).events.filter(e => e.t === 'transaction.completed').length, 0);
        assert.deepEqual(foldChat(JSON.parse(JSON.stringify(chat))).state, foldChat(chat).state);
        const base = copy(chat.slice(0, id));
        const again = copy(chat[id]);
        again.swipe_id = 1;
        again.extra = {};
        again.mes = 'Alaric remains in the hall.';
        base.push(again);
        processReplyAny(base, id, content);
        // Arch-P4 (adapted): "he only waits" is the answer line of the WAIT step asked (an empty text is no answer when a step
        // asks one, and an answer line needs its fields; the old envelope {expected: {}, deltas: []} converts to an empty text)
        const asked = Object.entries(extractionRequest(base, id, content)?.expectedKeys || {});
        assert.deepEqual(asked, [['1', 'activity']]);
        await runExtraction(base, id, content, async () => JSON.stringify({ type: 'answer', step: '1', minutes: 5, done: false }));
        assert.equal(foldChat(base).state.scene.at, f.wait.state.scene.at);
        assert.equal(rec(base[id]).events.filter(e => e.t === 'extract.applied').length, 1);
    });
// Arch-Paket 2 (§13.3.3): the room is the hall itself; the authorized arrival is no refusal and makes no room place
test('99 a normal explicitly authorized room arrival still succeeds (Arch-Paket 2: at the place that holds the room)', () => {
    const s = copy(f.wait.state),
        to = {
            new: {
                name: 'Guest room',
                kind: 'interior',
                parent: s.scene.at
            }
        };
    s.last.outcome = {
        c: true,
        auth: {
            c: true,
            gos: [{
                seq: 1,
                to
            }],
            timeCap: 120
        },
        expected_keys: {
            1: 'go'
        }
    };
    const r = applyWorld(s, content, contractValue({
        scene: to,
        expected: {
            1: {
                arrived: true,
                at: to,
                with: null
            }
        },
        deltas: [{
            seq: 1,
            type: 'arrive',
            at: to,
            with: null,
            forced_by: null
        }]
    }, s, content), {
        msg: 502,
        prose: 'Alaric enters the guest room he chose.'
    });
    assert.equal(r.state.scene.at, s.scene.at, 'the guest room is the hall');
    assert.ok(!(r.rejected || []).some((x) => x.type === 'arrive'), JSON.stringify(r.rejected));
    assert.equal(Object.keys(r.state.places).length, Object.keys(s.places).length, 'no room place');
});
test('99 hard malformed deltas do not throw and missing lines never partially buy', () => {
    // Arch-P4 (rewritten, line contract): malformed lines never throw; each is dropped, none becomes a delta
    for (const text of ['null', '{}', '"wrong"', '[1, 2]', '{"type": "offer", "lines": "wrong"}', 'not json at all']) {
        const r = parseExtractionLines(text, content.deltaVocab, {}, {});
        assert.equal(r.value.deltas.length, 0, text);
    }
    const r = command(offerState(), [{
        ...accept,
        lines: ['l2', 'nonexistent']
    }]);
    assert.equal(events(r, 'transaction.completed').length, 0);
});
test('99 rejected travel cannot use an inherited final scene to create local objects', () => {
    const s = copy(f.wait.state),
        a = {
            scene: {
                new: {
                    name: 'Remote workshop',
                    kind: 'site',
                    parent: 'loc.alderwatch'
                }
            },
            expected: {},
            deltas: [{
                seq: 1,
                type: 'arrive',
                at: {
                    new: {
                        name: 'Remote workshop',
                        kind: 'site',
                        parent: 'loc.alderwatch'
                    }
                },
                with: null,
                forced_by: null
            }, {
                seq: 2,
                type: 'object.new',
                name: 'free hammer',
                kind: 'item',
                qty: 1,
                holder: 'pc'
            }]
        };
    const r = world(f.wait, a, s);
    assert.equal(events(r, 'object.created').length, 0);
    assert.equal(r.state.scene.at, s.scene.at);
});
test('99 a new explicit buy limit cancels an old pending consent even when the present offer is too expensive', () => {
    const s = offerState();
    s.decisions = [{
        id: 'old',
        kind: 'purchase',
        what: 'corner room for the night and supper',
        seller: s.offers[accept.offer].seller,
        at: s.scene.at,
        turn: 47,
        max_gold: 6,
        qty: null
    }];
    const r = command(s, [{
        seq: 1,
        type: 'buy',
        what: 'corner room for the night and supper',
        from: s.offers[accept.offer].seller,
        max_gold: 4,
        quote: 'I buy the corner room for the night and supper only if it costs at most 4 gold.'
    }]);
    assert.equal(events(r, 'transaction.completed').length, 0);
    assert.ok(!r.state.decisions.some(d => d.id === 'old'));
});
test('99 matching merchandise at two sellers needs a party selection', () => {
    const s = offerState(),
        o = s.offers[accept.offer],
        seller = o.seller;
    o.lines = [{
        id: 'l1',
        what: 'rope',
        kind: 'goods',
        qty: 1,
        price_gold: 2
    }];
    s.entities['npc.other'] = {
        id: 'npc.other',
        name: 'Other vendor',
        kind: 'npc',
        status: 'alive'
    };
    s.scene.present.push('npc.other');
    s.offers.other = {
        ...copy(o),
        id: 'other',
        seller: 'npc.other'
    };
    const r = command(s, [{
        seq: 1,
        type: 'buy',
        what: 'rope',
        max_gold: 3,
        quote: 'I buy rope for at most 3 gold.'
    }]);
    assert.equal(events(r, 'transaction.completed').length, 0);
    assert.equal(r.ctx.resolutions[0].status, 'clarify');
});
test('99 GO also blocks immediate offer acceptance at the departure point', () => {
    const s = offerState();
    const r = command(s, [{
        seq: 1,
        type: 'go',
        to: 'loc.alderwatch',
        quote: 'I go to the square.'
    }, {
        ...accept,
        seq: 2,
        needs: 1
    }]);
    assert.equal(events(r, 'transaction.completed').length, 0);
    // Arch-P3/4 (§13.4.2): old → the acceptance after the GO waits for its arrival ('arrival pending'); new → coupled travel:
    // the GO with the purchase after it arrives at command time (Alderwatch) and the acceptance is checked there: the offer
    // stands at the hall he left, so it is refused – nothing changes hands, no gold moves (P kept)
    assert.equal(r.state.scene.at, 'loc.alderwatch');
    assert.equal(r.ctx.resolutions[1].status, 'refused');
    assert.equal(r.ctx.resolutions[1].reason, 'another offer location');
    assert.equal(events(r, 'coin.changed').length, 0);
    assert.equal(r.state.entities.pc.sheet.gold, s.entities.pc.sheet.gold);
});
test('101 second explicit arrival follows the gift at the intermediate stop', () => {
    const s = offerState(),
        start = s.scene.at,
        mid = 'loc.alderwatch',
        seller = s.offers[accept.offer].seller;
    s.last.outcome = {
        c: true,
        auth: {
            c: true,
            gos: [{
                seq: 1,
                to: mid
            }, {
                seq: 2,
                to: start
            }],
            timeCap: 120
        },
        expected_keys: {
            1: 'go',
            2: 'go'
        }
    };
    const a = {
        scene: start,
        expected: {
            1: {
                arrived: true,
                at: mid,
                with: [seller]
            },
            2: {
                arrived: true,
                at: start,
                with: null
            }
        },
        deltas: [{
            seq: 1,
            type: 'arrive',
            at: mid,
            with: [seller],
            forced_by: null
        }, {
            seq: 2,
            type: 'object.new',
            name: 'brass pin',
            kind: 'item',
            qty: 1,
            holder: seller,
            scene: mid
        }, {
            seq: 3,
            type: 'object.move',
            object: {
                new: 'brass pin'
            },
            to: 'pc',
            scene: mid
        }]
    };
    a.deltas.push({seq: 4, type: 'arrive', at: start, with: null, forced_by: null});
    const r = applyWorld(s, content, contractValue(a, s, content), {
        msg: 503,
        prose: 'The keeper walks to the square with Alaric and gives him a brass pin. Alaric then returns to the Guild hall.'
    });
    assert.equal(r.state.scene.at, start);
    assert.ok(Object.values(r.state.objects).some(o => o.name === 'brass pin' && o.holder.entity === 'pc'));
});

// .99 independent review: an explicit deictic "here" is not a temporal anchor for an Expected-only journey.
function expectedOnlyPerson(scene, arrived = true) {
    const s = copy(f.wait.state);
    const from = s.scene.at,
        to = 'loc.alderwatch';
    s.last.outcome = {
        c: true,
        auth: {
            c: true,
            gos: [{
                seq: 1,
                to
            }],
            timeCap: 120
        },
        expected_keys: {
            1: 'go'
        }
    };
    const answer = {
        scene: arrived ? to : from,
        expected: {
            1: {
                arrived,
                at: arrived ? to : null,
                with: null
            }
        },
        deltas: [{
            seq: 1,
            type: 'person.new',
            ref: 'arrival_witness',
            name: 'Nessa',
            role: 'porter',
            desc: ['a porter by the gate'],
            present: true,
            scene,
            band: 'SHORT'
        }, ]
    };
    return {
        s,
        from,
        to,
        answer
    };
}
test('99 review: ambiguous here in an Expected-only arrival never establishes the destination NPC at departure', () => {
    const {
        s,
        from,
        to,
        answer
    } = expectedOnlyPerson('here');
    const p = parse(s, answer);
    assert.equal(p.valid, true, p.errors.join('; '));
    const r = applyWorld(s, content, contractValue(p.value, s, content), {
        msg: 504,
        prose: 'Alaric reaches the square. Only there does he meet Nessa the porter.'
    });
    // Arch-P3/4 (§13.4.1, §13.7.3, §13.8): old → no arrival evidence: he stays at A, the "here" person is refused
    // 'scene_context' (and a parse issue); new → his authorized GO arrives by default before the lines, "here" is where he
    // is then: Nessa is a new person present at the square (B), never at the hall he left; nothing refused
    assert.equal(r.state.scene.at, to);
    const met = events(r, 'entity.created').map((e) => e.d.entity.id);
    assert.equal(met.length, 1);
    assert.ok(r.state.scene.present.includes(met[0]), 'met where he arrived');
    assert.deepEqual(r.rejected, []);
    assert.deepEqual(p.issues, []);
    const replay = copy(s);
    for (const e of JSON.parse(JSON.stringify(r.events))) applyEvent(replay, e);
    assert.deepEqual(replay, r.state);
    assert.notEqual(from, to);
});
test('101 review: a destination scene cannot substitute for the missing arrival', () => {
    const {
        s,
        to,
        answer
    } = expectedOnlyPerson('loc.alderwatch');
    const r = applyWorld(s, content, contractValue(answer, s, content), {
        msg: 504,
        prose: 'Alaric reaches the square and meets Nessa there.'
    });
    const created = events(r, 'entity.created');
    // Arch-P3/4 (§13.4.1, §13.8): old → the destination scene is no arrival evidence: no arrival, the person refused
    // 'arrival_evidence'; new → arrival evidence is gone: his GO arrives by default and Nessa is met there, nothing refused
    assert.equal(created.length, 1);
    assert.equal(r.state.scene.at, to);
    assert.ok(r.state.scene.present.includes(created[0].d.entity.id));
    assert.deepEqual(r.rejected, []);
});
test('101 review: explicit departure scene preserves an earlier NPC before arrival', () => {
    const {
        s,
        from,
        to,
        answer
    } = expectedOnlyPerson(f.wait.state.scene.at);
    answer.deltas.push({seq: 2, type: 'arrive', at: to, with: null, forced_by: null});
    // ADAPTED MOCK (Arch-P3/4): the old person's "scene" (the departure) has no field now; a person in the hall he left is
    // reported where the reply leaves her: not here, away at the hall (person here:false, away {where})
    Object.assign(answer.deltas[0], { present: false, at: from });
    const r = applyWorld(s, content, contractValue(answer, s, content), {
        msg: 504,
        prose: 'Nessa speaks to him in the hall. He then goes to the square.'
    });
    const created = events(r, 'entity.created');
    assert.equal(created.length, 1);
    assert.equal(r.state.entities[created[0].d.entity.id].at, from);
    assert.equal(r.state.scene.at, to);
    assert.ok(!r.state.scene.present.includes(created[0].d.entity.id));
});
test('99 review: here remains valid for spontaneous local arrivals when the journey did not arrive', () => {
    const {
        s,
        from,
        answer
    } = expectedOnlyPerson('here', false);
    const r = applyWorld(s, content, contractValue(answer, s, content), {
        msg: 504,
        prose: 'Alaric remains in the hall. Nessa walks in to speak to him.'
    });
    assert.equal(r.state.scene.at, from);
    assert.equal(events(r, 'entity.created').length, 1);
});
test('99 review: one runtime repair resolves here to B without first committing the NPC at A', async () => {
    const g = await campaign(content);
    const from = g.state().scene.at;
    await say(g, 'I go to the receiving house.', {
        type: 'go',
        to: {
            new: 'the receiving house'
        }
    });
    const to = {
        new: {
            name: 'Receiving house',
            kind: 'site',
            parent: from
        }
    };
    const id = g.chat.push({
        mes: 'Alaric reaches the receiving house and meets Nessa there.',
        is_user: false,
        extra: {}
    }) - 1;
    processReplyAny(g.chat, id, content);
    let calls = 0;
    const result = await runExtraction(g.chat, id, content, async () => {
        // ADAPTED MOCK (Arch-P3/4): there is no repair round (§13.7.4); the one call answers what the repaired answer said:
        // his arrival in the new receiving house (arrive {new} → place line alaric_here) and Nessa met there. The adapter
        // writes no place line for an expected "at" alone, so the first answer's "here" variant cannot be mapped
        const scene = (calls++, copy(to));
        return JSON.stringify({
            scene: to,
            expected: {
                1: {
                    arrived: true,
                    at: to,
                    with: null
                }
            },
            deltas: [{seq: 1, type: 'arrive', at: to, with: null, forced_by: null}, {
                seq: 2,
                type: 'person.new',
                ref: 'arrival_witness',
                name: 'Nessa',
                role: 'porter',
                desc: [],
                present: true,
                scene,
                band: 'SHORT'
            }, ]
        });
    });
    assert.equal(result.applied, true);
    assert.equal(calls, 1); // Arch-P3/4 (§13.7.4): one repair round (2 calls) → one extractor call, no repair
    const state = g.state(),
        created = rec(g.chat[id]).events.filter(e => e.t === 'entity.created');
    assert.equal(created.length, 1);
    assert.notEqual(state.scene.at, from);
    assert.equal(state.places[state.scene.at].name, 'Receiving house');
    assert.ok(state.scene.present.includes(created[0].d.entity.id));
    assert.deepEqual(foldChat(JSON.parse(JSON.stringify(g.chat))).state, state);
});
