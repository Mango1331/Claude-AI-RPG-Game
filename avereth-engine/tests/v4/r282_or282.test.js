// OR282 – gezielte Korrektur nach der natürlichen OpenRouter-Spieltestserie .282 (Serienbericht §13/§14): Wirtschaft
// (C01 Leistungsumfang, C03 Partyabrechnung, A01/B01 Registrierungsgebühr) und Bewegung (B03/C05 lokale Reichweite).
// The fixture holds the original states of the final chats A3/B3/C3 (foldChat before that message) with the original
// planner commands or extractor output. Scripted commands and deltas check the mechanics after the model; they prove
// no better natural interpretation. "until 6699fb75" marks a case red on the development head before this correction.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import zlib from 'node:zlib';
import { loadProductContent } from '../helpers.js';
import { playerTurnV4 } from '../../src/v4/turn.js';
import { applyWorld } from './adapted/world.js'; // ADAPTED MOCK (Arch-P4): old-contract answers converted (tools/extract_adapter.mjs)
import { buildCatalog, guardContext } from '../../src/v4/catalog.js';
import { guardCommands } from '../../src/v4/agency.js';
import { catalogText } from '../../src/v4/interpret.js';
import { planContext, plannerUser, plannerSystem, RELATION_RULE } from '../../src/v4/planner.js';
import { travelOptions, travelCommands } from '../../src/v4/travel_options.js';
import { payCard } from './pay_card.js';
import { fold } from '../../src/state.js';
import { paidLodging } from '../../src/v4/trade.js';
import { pauseSafety } from '../../src/v4/pulse.js';
import { withAreas } from '../helpers/area_model.js';

const content = await loadProductContent();
const R = JSON.parse(zlib.gunzipSync(fs.readFileSync(new URL('./fixtures/or282_originals.json.gz', import.meta.url)))).records;
const at = (key) => structuredClone(R[key].state);
// ADAPTED MOCK (Arch-P3): the C03 states hold the wolf hunt of the old model (a population on its site, the hunt by
// place); carried over to the area model (tests/helpers/area_model.js), the engine counts its kills as it does now
const atArea = (key) => withAreas(at(key));
const coin = (s) => s.entities.pc.sheet.gold;
const player = (s, msg, text, commands) => playerTurnV4(s, content, text, { msg, commands, c: true, skipPulse: true });
const lines = (t) => (t.outcome.actions || []).join('\n');
const catalogOf = (s) => catalogText(buildCatalog(s, content, { c: true }));

// ------------------------------------------------------------------------------------------------ Wirtschaft
test('C01: the package he ordered is bought once at its total and is the bed he paid; the same loft named dearer, shorter or reworded is a new offer and charges nothing (D2); a meal alone is its own line', () => {
    const c = R.c236; // M235 "I buy the lot — loft, stew and bread for two — for four coppers total"; M236 Whitlow names 4 cp the lot
    const line = c.raw.deltas[0].lines[0];
    const reply = (more) => { const said = more.said; return { raw: { ...c.raw, deltas: [{ ...c.raw.deltas[0], lines: [{ ...line, ...more, pricing: { basis: 'total', quote: said.split(' for ')[0] } }] }] }, prose: `"${said}," Whitlow said.` }; };
    const run = ({ raw, prose }) => { const s = at('c236'); const r = applyWorld(s, content, raw, { msg: 236, prose }); return { paid: coin(s) - coin(r.state), system: r.system.join('\n'), r }; };
    const pkg = run({ raw: c.raw, prose: c.mes });
    assert.equal(pkg.paid, 4, `until 6699fb75: PRICE STANDS on the old loft and nothing bought (${pkg.system})`);
    assert.match(pkg.system, /^BOUGHT — 2 loft above the barn .* and stew with bread for two for 4 gold from Whitlow/m);
    assert.equal(pkg.r.state.offers['offer.t232.17'].status, 'open', 'the loft line of M232 stays its own offer');
    // GPT §15.2: what he bought is a bed – the package takes in the loft position (lodging) and names no kind of its own
    // (the extractor's "other"); the paid bed holds on a fold of the events, at the original place, and the rest there is safe
    assert.deepEqual(pkg.r.events.filter((e) => e.t === 'service.granted').map((e) => e.d.service), ['lodging'], 'until 825860c6: other');
    const folded = fold(pkg.r.events, at('c236'));
    assert.deepEqual(folded, pkg.r.state);
    assert.deepEqual(paidLodging(folded).map((x) => [x.by, x.gold]), [['npc.whitlow', 4]]);
    assert.equal(pauseSafety(folded, content), 'safe');
    assert.match(catalogOf(folded), /4 gold to Whitlow \(npc\.whitlow\): paid, booked by the engine/);
    // another night stays his to buy: Whitlow offers it, he takes it (no general block of a second bed)
    const night = '2 gold for the loft above the barn for another night for the two of you';
    const offered = applyWorld(structuredClone(folded), content, { expected: {}, deltas: [{ seq: 1, type: 'offer', seller: 'npc.whitlow', lines: [{ ...line, what: 'loft above the barn for another night for the two of you', service: 'lodging', price_gold: 2, said: night, pricing: { basis: 'total', quote: '2 gold' } }] }] }, { msg: 238, prose: `"${night}," Whitlow said.` });
    const second = offered.events.find((e) => e.t === 'offer.created').d.offer;
    const took = player(offered.state, 239, 'I take the loft for another night.', [{ seq: 1, type: 'offer.accept', offer: second.id, quote: 'I take the loft for another night.', lines: ['l1'] }]);
    assert.equal(coin(offered.state) - coin(took.state), 2);
    const dearer = run(reply({ what: 'loft above the barn for the night, straw and blankets in', service: 'lodging', price_gold: 4, said: '4 gold for the loft above the barn for the night, straw and blankets in' }));
    const short = run(reply({ what: 'the loft', service: 'lodging', price_gold: 4, said: '4 gold for the loft' }));
    // a rewording with a word of its own is still the same loft (Mend manual / Primer of Mend, modern quill-244#86)
    const reworded = run(reply({ what: 'warm loft above the barn for the night', service: 'lodging', price_gold: 4, said: '4 gold for the warm loft above the barn for the night' }));
    // Nutzertest D2 (ENT-429): the same loft named dearer is Whitlow's new offer (until D2: PRICE STANDS, the old 2 gold
    // kept); nothing is charged for it without his own new decision
    for (const x of [dearer, short, reworded]) { assert.equal(x.paid, 0); assert.doesNotMatch(x.system, /PRICE STANDS/); assert.ok(x.r.events.some((e) => e.t === 'offer.created' && e.d.offer.lines[0].price_gold === 4)); }
    const meal = run(reply({ what: 'stew with bread for two', service: 'meal', price_gold: 2, said: '2 gold for the stew with bread for two' }));
    assert.doesNotMatch(meal.system, /PRICE STANDS/);
    assert.ok(meal.r.events.some((e) => e.t === 'offer.created' && e.d.offer.lines[0].what === 'stew with bread for two' && e.d.offer.lines[0].service === 'meal'), 'a meal alone is its own line, of its own kind');
});

test('C03: a turn-in on arrival names the shares the engine pays; the next turn knows the share is settled; a further payment is still his to make', () => {
    // M269: back to the hall and turn the contract in there; M270: arrival, the Guild pays 70 cp, Corren's 35 cp at once;
    // M271: "I slide half the stack … across to Corren" (the original planner's free pay card)
    const t269 = player(atArea('c269'), 269, R.c269.mes, R.c269.commands);
    // Arch-P3/4 (§13.4.2): "on actual arrival the Guild pays 70 gold. From it the engine pays the shares at once on his
    // arrival: Corren 35 gold; Alaric keeps 35 gold" → GO + TURN IN is coupled travel: the arrival and the turn-in are
    // booked at command time, the line names the same payout and the same shares, paid now, once
    assert.match(lines(t269), /GOES — to Adventurers' Guild hall, Glassmere: he arrives at Adventurers' Guild hall, Glassmere \(booked\), then the steps there follow \(step 3\)/);
    assert.match(lines(t269), /TURNS IN — "Thin the Downs Wolves": .*pays 70 gold\. Paid now: Corren 35 gold\. Alaric retains 35 gold from the payout; wallet 109 gold\. No outstanding shares\./, 'until 6699fb75: only the gross payout');
    assert.deepEqual([coin(t269.state) - coin(atArea('c269')), t269.state.entities['npc.corren'].sheet.gold - (atArea('c269').entities['npc.corren'].sheet.gold || 0)], [35, 35]);
    // the reply of that arrival (M270) books nothing a second time
    const booked = structuredClone(t269.state); booked.last = { ...(booked.last || {}), outcome: t269.outcome, input: R.c269.mes };
    assert.equal(coin(applyWorld(booked, content, R.c270.raw, { msg: 270, prose: R.c270.mes }).state), coin(t269.state));
    // the recorded M270 (its outcome still the old conditional turn-in) is read as recorded: paid on that arrival, once
    const w = applyWorld(atArea('c270'), content, R.c270.raw, { msg: 270, prose: R.c270.mes });
    assert.deepEqual(w.system.filter((x) => x.startsWith('TURNED IN')), ['TURNED IN — Thin the Downs Wolves: the Guild paid 70 gold. Paid now: Corren 35 gold. Alaric retains 35 gold from the payout; wallet 109 gold. No outstanding shares.']);
    const s271 = atArea('c271');
    assert.match(catalogOf(s271), /Already settled: npc\.corren's share of Thin the Downs Wolves \(35 gold\) was paid by the engine at its turn-in; nothing of it is due\./);
    const t271 = player(s271, 271, R.c271.mes, R.c271.commands);
    assert.match(lines(t271), /NOT PAID — payment card .* Corren's share of "Thin the Downs Wolves" \(35 gold\) was already paid by the engine at its turn-in; this card would be an additional payment\./);
    assert.equal(coin(t271.state), coin(s271), 'words pay nothing');
    const card = Object.values(t271.state.decisions).find((d) => d.kind === 'payment' && d.state === 'needs_confirmation');
    assert.equal(payCard(t271.state, content, card.id).paid, true, 'an explicit additional gift stays possible');
    assert.equal(coin(t271.state), coin(s271) - 35);
});

// User29 P12 (E6): until P12 an absent member's share stayed outstanding as Alaric's debt; since P12 the Guild keeps it at
// the turn-in and holds it for them (collected at a Guild hall): still no settled share, and no payment of his is asked
test('C03 protection: the direct turn-in keeps its line; an absent member\'s share is held by the Guild, no settled share and no debt of his', () => {
    const desk = atArea('c269'); desk.scene.at = 'loc.glassmere.guild_hall';
    const direct = player(desk, 269, 'I turn in the wolf contract.', [{ seq: 1, type: 'quest.turn_in', quest: 'quest.thin_the_downs_wolves', quote: 'I turn in the wolf contract.' }]);
    assert.match(lines(direct), /pays 70 gold\. Paid now: Corren 35 gold\. Alaric retains 35 gold from the payout; wallet 109 gold\. No outstanding shares\./);
    const alone = atArea('c270'); alone.scene.present = alone.scene.present.filter((x) => x !== 'npc.corren');
    const raw = structuredClone(R.c270.raw); for (const d of raw.deltas) if (d.type === 'arrive') d.with = [];
    const w = applyWorld(alone, content, raw, { msg: 270, prose: R.c270.mes });
    assert.match(w.system.find((x) => x.startsWith('TURNED IN')), /Paid now: no transfers\. Held by the Guild for: Corren 35 gold \(kept from the payout, collected at any Guild hall; not owed by Alaric\)\. .* No outstanding shares\./);
    const back = structuredClone(w.state); back.scene.present.push('npc.corren'); back.turn += 1;
    const cat = catalogOf(back);
    assert.doesNotMatch(cat, /Already settled/);
    assert.doesNotMatch(cat, /party act=pay, who=npc\.corren/);
});

test('A01/B01: his own canonical registration fee is paid once from his words; a question, a foreign quote or a wrong amount pays nothing', () => {
    for (const k of ['a7', 'b27']) { // "I sign the ledger and pay the two silver registration fee." / "Here is the two-silver registration fee." I hand the clerk …
        const s = at(k); const t = player(s, R[k].msg, R[k].mes, R[k].commands);
        assert.equal(coin(t.state) - coin(s), -20, `${k} until 6699fb75: 0 gold, consent asked again (${lines(t)})`);
        assert.ok(t.state.guild?.membership, k);
    }
    const A = R.a7, reg = A.commands.find((c) => c.type === 'guild.register'), pay = A.commands.find((c) => c.type === 'pay');
    const B = R.b27, bpay = B.commands.find((c) => c.type === 'pay');
    const none = (s, msg, text, cmds) => { const t = player(s, msg, text, cmds); assert.equal(coin(t.state), coin(s), text); assert.ok(!t.state.guild?.membership, text); };
    const q = 'Is the registration fee 20 gold?';
    none(at('a7'), 7, q, [{ ...reg, quote: q }, { ...pay, quote: q }]);
    // Nutzertest D1 (ENT-428): the clerk's own words quoted in his message are no payment of his – since D1 the guard's alone
    // (agency.js otherSpeech, "npc_speech"), which every planned step passes before the handlers; the fee itself no longer
    // asks the frozen reader for a hand-over (before D1 asserted here on the handler path: none(...))
    const f = 'The clerk says, "That will be 20 gold for the registration fee." I sign the ledger.';
    const sf = at('a7');
    const guarded = guardCommands(f, [{ ...reg, seq: 1, quote: 'I sign the ledger.' }, { ...pay, seq: 2, quote: 'That will be 20 gold for the registration fee.' }], guardContext(sf, content, buildCatalog(sf, content, { known: true, c: true })));
    assert.deepEqual(guarded.kept.map((c) => c.type), ['guild.register'], f);
    none(sf, 7, f, guarded.kept);
    const w = 'I sign the ledger and pay 10 gold for the registration fee.';
    none(at('a7'), 7, w, [{ ...reg, quote: 'I sign the ledger' }, { ...pay, amount_gold: 10, quote: w, money: { quote: '10 gold' } }]);
    // Architekturtransformation Paket 1B (Fachplan §13.2.2 b, ENT-413): until then "an unnamed recipient pays nothing" –
    // the planner's recipient words "the clerk", not in his message, made his handover a payment to somebody else. The
    // Guild's fee is the Guild's: naming nobody, he pays it at the desk once; a recipient he names himself binds
    // (tests/v4/arch1_p_errors.test.js)
    const n = '"Here is the 20 gold registration fee." I set the signed form on the counter.';
    const u = player(at('b27'), 27, n, [{ ...bpay, quote: 'Here is the 20 gold registration fee.' }, { ...B.commands.find((c) => c.type === 'guild.register'), quote: 'I set the signed form on the counter' }]);
    assert.equal(coin(u.state) - coin(at('b27')), -20, lines(u));
    assert.ok(u.state.guild?.membership);
});

// ------------------------------------------------------------------------------------------------ Bewegung
test('B03/C05: planner, narrator and world read one local reach: a site of the town, or a standpoint where he is; a way beyond is a journey', () => {
    // C M209 (Guild hall, Glassmere): "climb the shepherd's track with Corren toward the gorse bank"; B M389 (overland track
    // above the tailrace, no settlement): "up the long slope to the shaft head itself"
    // Arch-P3/4 (§13.4.3, §13.8 "Szenenfokus, lokale GO zu Mikroorten", "Standpunkte innerhalb eines Ortes"): LOCAL APPROACH
    // ("show his actual arrival" at a site of the town / "his standpoint changes within it") → a way to a standpoint is a
    // movement within the place he is at: he stays there, no other place is reached by it
    const c = player(at('c209'), 209, R.c209.mes, R.c209.commands);
    assert.match(lines(c), /MOVES — to up the shepherd's track toward the gorse bank, within Adventurers' Guild hall, Glassmere: he stays at Adventurers' Guild hall, Glassmere; no other place is reached by this step\./);
    assert.equal(c.outcome.auth.gos.length, 0);
    const b = player(at('b389'), 389, R.b389.mes, R.b389.commands);
    // AP-01 (II-B L14, I288): on the open land of an area (no building he is in) a site of it the story has him step into is
    // where he is; nothing beyond the area is reached (the hall case above keeps him at the hall)
    assert.match(lines(b), /MOVES — to the shaft head, within overland track above the tailrace: he stays in overland track above the tailrace: where the story has him step into a place of it there \(a shop, a landmark\), he is there; no place beyond overland track above the tailrace is reached by this step\./);
    // .285 E3 (Fachplan Reise/Ort/Szene §7.1, plan-c0.6): one relation rule in place of the LOCAL REACH line (OR282, User24
    // plan-c0.5). How far an approach reaches: up to its standpoint, he stays outside; the way out of the building into the
    // town: exit, to the place he comes out into – the catalog names it (the hall's path, Glassmere's id). On the overland
    // track (B M389, no town) the same rule holds: an approach is a standpoint, a way beyond is a journey (7b, reach).
    // Review of E3: exit is the way out of a building, a room or a Dungeon's part (§3.2)
    const prompt = (k) => { const ctx = planContext(at(k), content, buildCatalog(at(k), content)); return { system: plannerSystem(content.commandVocab), user: plannerUser(ctx, 'x').split('\n') }; };
    const hall = prompt('c209'), track = prompt('b389');
    for (const p of [hall, track]) {
        assert.ok(!p.user.some((l) => /^(LOCAL REACH|CURRENT HABITAT)/.test(l)), 'until plan-c0.6: the LOCAL REACH line');
        assert.ok(p.system.includes(RELATION_RULE));
    }
    assert.match(RELATION_RULE, /approach only when he sets a limit or goes to a standpoint \(up to it, he stays outside\)/);
    assert.match(RELATION_RULE, /exit to go out of a building, room or Dungeon part \(to: the place he comes out into\)/);
    assert.ok(hall.user.find((l) => l.startsWith('HERE:')).includes('Caelreth › Glassmere › Adventurers\' Guild hall (loc.glassmere.guild_hall)'));
    assert.match(hall.user.find((l) => l.startsWith('PLACES:')), /loc\.glassmere \(Glassmere, city in Caelreth\)/, 'the town he comes out into, by its id');
    // the world's take-over is the one the lines name, unchanged: M210's gorse bank outside the town stays refused …
    const m210 = applyWorld(at('c210'), content, R.c210.raw, { msg: 210, prose: R.c210.mes });
    assert.equal(m210.state.scene.at, 'loc.glassmere.guild_hall');
    // Arch-P3/4 (§13.4.3, §13.7.2): arrive refused no_go → the arrive is gone; the place line (alaric_here) without a way
    // of his moves nobody, nothing is refused for it
    assert.ok(!m210.events.some((e) => e.t === 'scene.moved') && !m210.rejected.some((x) => x.rule === 'no_go'));
    // … a site of the town reached by an approach is taken over
    // Arch-P3/4 (§13.4.3, §13.3.2, §13.8): → the approach is a movement within the hall (MOVES, no way): the well told
    // with alaric_here moves nobody (a well stays scene); he and Corren stay at the hall, nothing refused
    const text = 'I walk over to the old well behind the hall with Corren.';
    const t = player(at('c209'), 209, text, [{ seq: 1, type: 'go', to: { scene: 'the old well behind the hall' }, quote: text, within: null }]);
    const s = structuredClone(t.state); s.last = { ...(s.last || {}), outcome: t.outcome, input: text };
    const w = applyWorld(s, content, { expected: {}, deltas: [{ seq: 2, type: 'arrive', at: { new: { name: 'the old well behind the hall', kind: 'site', parent: 'loc.glassmere' } }, evidence: 'stood at the old well behind the hall', with: ['npc.corren'], forced_by: null, open: null }] }, { msg: 210, prose: 'Alaric and Corren walked over and stood at the old well behind the hall.' });
    assert.deepEqual([w.state.scene.at, w.rejected], ['loc.glassmere.guild_hall', []]);
    assert.ok(w.state.scene.present.includes('npc.corren'));
});

test('B03/C05 protection: the known area (travel HUD) and a new destination in it are journeys; staying is no movement; a population\'s land is a standpoint', () => {
    const s = at('c209');
    const option = travelOptions(s, content).options.find((o) => o.to === 'realm.caelreth.the_north_downs_sheep_pastures' && !o.disabled);
    const hud = player(at('c209'), 209, option.label, travelCommands(option));
    assert.match(lines(hud), /^1\. GOES — to the North Downs sheep pastures/m);
    assert.equal(hud.outcome.auth.gos.length, 1);
    const fresh = player(at('c209'), 209, 'I set out for the gorse bank.', [{ seq: 1, type: 'go', to: { new: 'the gorse bank above the wolf-road bowl' }, quote: 'I set out for the gorse bank.', within: null }]);
    // Arch-P3/4 (§13.4.3): "GOES — to the gorse bank …" → "GOES — to find the gorse bank …" (a way to a new place: where the
    // story shows him get there, he is there); still his one way
    // Mechanikrunde N7 A (ENT-423): the way to a place not known yet nearby reads as an ordinary way ("GOES — to find …, here in …: where the story shows him get there …" until then)
    assert.match(lines(fresh), /^1\. GOES — to the gorse bank above the wolf-road bowl, a place not known yet/m);
    assert.equal(fresh.outcome.auth.gos.length, 1);
    const stay = player(at('c209'), 209, 'I stay here and wait for Corren.', [{ seq: 1, type: 'activity', kind: 'wait', what: 'wait for Corren', minutes: null, until: null, learn: null, teacher: null, material: null, quote: 'I stay here and wait for Corren.', tags: null, aspects: null, watch: null, shelter: null }]);
    assert.doesNotMatch(lines(stay), /LOCAL APPROACH|GOES/);
    assert.equal(stay.outcome.auth.gos.length, 0);
    // in a population's land (C M269, the wolves' hollow below the shelf pasture) an approach is a standpoint, as the world has
    // it; .285 E3 (plan-c0.6): the relation rule says it (approach up to it; search the area or follow a track here) in place
    // of the LOCAL REACH and CURRENT HABITAT lines (until plan-c0.6: "keeps him at furze-choked hollow …", "uses within:").
    // Review of E3: one search, never beside an activity search; looking around for sights is no search (the command list)
    const hollow = at('c269'); const lines269 = plannerUser(planContext(hollow, content, buildCatalog(hollow, content)), 'x').split('\n');
    assert.ok(!lines269.some((l) => /^(LOCAL REACH|CURRENT HABITAT)/.test(l)), lines269.find((l) => /^(LOCAL REACH|CURRENT HABITAT)/.test(l)));
    assert.match(RELATION_RULE, /search to search the area or follow a track here, also for a business \(never also an activity search\)/);
    assert.doesNotMatch(RELATION_RULE, /look around/, 'until the review of E3: "search to look around"');
});
