import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {createHash} from 'node:crypto';
import zlib from 'node:zlib';
import { scenarios, measure as currentMeasure, render, cards, WAT, BRENNA, MANNER, INTEREST, VOICE, anchors, wat, fact, content, u1 } from './npc_e3_compact_lib.js';
import { npcCues, buildContext, playerActionsBlock, agreementsWith } from '../../src/context.js';
import { foldChat, rec } from '../../src/host.js';
import { prepareGenerationAsync } from '../../src/v4/runtime.js';
import { setFactEvents } from '../../src/knowledge.js';
import { applyEvent } from '../../src/state.js';
import { run191 } from './batch191_lib.js';

import { estimateTokens } from '../../src/util.js';
import { placeName } from '../../src/v4/domain.js';
import { huntTermsText, objectiveText } from '../../src/v4/guild.js';
// Preserve the .199 capture. Verify the current wording before projecting only the
// individually reviewed text changes back onto it. The full reconstructed byte stream,
// each section's token count, each block hash and all measured card fields are still compared.
const guild211 = 'Only [listed] contracts are selectable. Active, completed and expired offers are unavailable. Any [listed] contract stays available when an NPC takes the paper copy. With no listings invite a board reading; invent none.';
const guild199 = 'Only listed contracts below are official selectable offers. Active/completed/expired contracts are not new offers. If none are listed, do not invent notices or claim another adventurer took them; invite a board reading.';
const witnessRows = [
    ['Marren [npc.marren]', "Marren stitched and washed the stranger's boar-tusk gash", "Marren stitched and washed Alaric's boar-tusk gash"],
    ['Hedwin [npc.npcmillpond_farmer]', "Hedwin's boy Wat asked the stranger to cut the dead wolf's good ear off", "Hedwin's boy Wat asked Alaric to cut the dead wolf's good ear off"],
];
// .278 C-0 (Fachplan C §4.1, §4.2, §4.5, §5.1): the compact card's own changes, each reviewed one by one, projected back
// onto the .199 capture: (1) the attitude words below the engine's stance are no longer shown (toward Alaric; the room
// they took decides whether "between you" fits); (2) the new "shared with Alaric" row; (3) the latest personal moment
// with him in place of the last meaningful one (the same memory here, its row 2 characters longer); (4) a third recall
// row. A creature's death as a person's knowledge (hedwin_original) is asserted on its own in B08.
const legacyAttitude = (v) => v === undefined || v === null ? 'no established attitude' : v <= -60 ? `hostile (${v})` : v <= -20 ? `wary/unfriendly (${v})` : v < 20 ? `neutral (${v >= 0 ? '+' : ''}${v})` : v < 60 ? `friendly (+${v})` : `trusting (+${v})`;
const capTo = (t, n) => (t.length > n ? t.slice(0, n - 1) + '…' : t);
function agreedText(state, id) {
    const b = agreementsWith(state, id);
    if (b.open.length) return b.open[0].text;
    if (b.settled) return `settled — ${b.settled.text}${b.settled.resolution && b.settled.resolution.toLowerCase() !== b.settled.text.toLowerCase() ? ` (${b.settled.resolution})` : ''}`;
    return null;
}
function c0Card(state, id, rows) {
    const [head, ...rest] = rows;
    let toward = rest.find((r) => r.startsWith('  toward Alaric:'));
    if (toward) {
        const rel = state.relations[`rel.${id}.attitude.pc`];
        const why = rel?.history?.at(-1)?.why;
        // the engine's stance rides at the end of the row (a cap may have cut it anywhere)
        const body = toward.replace(/^ {2}toward Alaric: /, '').split('; between you: ')[0].replace(/; E(?:NGINE STANCE:.*|[A-Z ]*…)$/, '');
        toward = `  toward Alaric: ${legacyAttitude(rel?.value)}${why ? ` (last change: ${why})` : ''}; ${body}`;
        const agreed = agreedText(state, id), room = 170 - toward.length - '; between you: '.length;
        if (agreed && room >= 40) toward = `${toward}; between you: ${capTo(agreed, room)}`;
        toward = capTo(toward, 170);
    }
    const recall = rest.filter((r) => !r.startsWith('  toward Alaric:') && !r.startsWith('  shared with Alaric:'))
        .map((r) => (r.startsWith('  last personal:') ? capTo(r.replace('  last personal:', '  last meaningful:'), 170) : r)).slice(0, 2);
    return [head, ...(toward ? [toward] : []), ...recall];
}
function c0Back(state, ctx, block) {
    const ids = block.startsWith('CURRENT') ? ctx.diagnostics.focusNpcIds : ctx.diagnostics.arrivalNpcIds;
    const out = [];
    let id = null, card = [], index = 0;
    const flush = () => { if (card.length) out.push(...c0Card(state, id, card)); card = []; };
    for (const row of block.split('\n')) {
        if (row.startsWith('• ')) { flush(); id = ids[index++]; card.push(row); } else if (id) card.push(row); else out.push(row);
    }
    flush();
    return out.join('\n');
}
// Arch P1C: the coin texts as the .199 capture has them (A0: formatCoin "8 Silver 7 Copper", rewards in cp, the V3 fact
// report's cp key); every other text of a block stays as it is
const oldCoin = (n) => [[Math.floor(n / 100), 'Gold'], [Math.floor(n / 10) % 10, 'Silver'], [n % 10, 'Copper']]
    .filter(([v, w], i, all) => v || (w === 'Copper' && !all.slice(0, 2).some(([u]) => u))).map(([v, w]) => `${v} ${w}`).join(' ');
const goldBack = (t) => t
    .replace(/\| Coin (\d+) gold$/m, (m, n) => `| Coin ${oldCoin(Number(n))}`)
    .replace(/· reward: (\d+) gold ·/g, '· reward: $1 cp ·')
    .replace(/\| payout: (\d+) gold \(/g, '| payout: $1 cp (')
    .replace("coin: [{who?:'pc', gold, taken_by?, why}] Alaric's purse in gold:", "coin: [{who?:'pc', cp, taken_by?, why}] Alaric's purse in Copper:");
function measure(x) {
    // The .199 byte capture includes the Guild block. Exercise that same packing
    // scenario with an explicit Guild interaction; User18 tests cover outdoor omission.
    const outcome=x.opts.outcome ?? x.state.last.outcome;
    const ctx = render({...x,opts:{...x.opts,outcome:{...outcome,resolutions:[...(outcome?.resolutions || []),{type:'board.read'}]}}});
    const sectionTokens = new Map();
    const old = "PLAYER ACTIONS (the engine resolved Alaric's message; narrate exactly these, in this order; he decides nothing else):";
    const blocks = ctx.text.split('\n\n').map(block => {
        let historical = block, section;
        if (/^(CURRENT INTERLOCUTORS|ARRIVING AT)/.test(block)) {
            historical = c0Back(x.state, ctx, block);
            section = block.startsWith('CURRENT') ? 'npc_compact' : 'npc_arrival';
        } else if (block.startsWith('WHERE —') && !block.split('\n').includes('TRAVEL THIS TURN — GOES — to the long house by the mill.')) {
            // The original Marren GO above stays byte-identical. The other V4 examples predate any continuation assessment.
            const here = placeName(x.state, x.state.scene.at);
            const now = `TRAVEL THIS TURN — no booked route from ${here}; this turn has no continuation assessment. Keep his established place unless actually displaced by an external cause.`;
            const before = `TRAVEL THIS TURN — none chosen: he stays at ${here}. An invitation he accepts, someone leading the way or going ahead, or his own agreement moves him nowhere; only a force he cannot refuse, told as it happens (carried, dragged, swept away), moves him without his own going.`;
            assert.ok(block.split('\n').includes(now), block);
            historical = block.replace(now, before);
            section = 'where';
        } else if (block.startsWith('OFFICIAL GUILD OFFERS — ENGINE AUTHORITY:')) {
            assert.ok(block.startsWith('OFFICIAL GUILD OFFERS — ENGINE AUTHORITY: '+guild211));
            historical = block.replace(guild211, guild199);
            section = 'guild_authority';
        } else if (block.startsWith('KNOWN PEOPLE — narrator continuity')) {
            historical = block.split('\n').map(line => {
                for (const [who, now, before] of witnessRows) {
                    if (line.startsWith(who) && line.includes(before)) assert.fail('Undisclosed PC name in '+who+' recall');
                    if (line.startsWith(who) && line.includes(now)) return line.replace(now, before);
                }
                return line;
            }).join('\n');
            section = 'npc_continuity';
        } else if (block.startsWith('RELEVANT (retrieved from the campaign record):') && block.includes('\n- Story note on "')) {
            // .269 (User19 M12): a stored fact about a Guild contract is shown as a story note under its engine status
            historical = block.split('\n').map(line => {
                const m = /^- Story note on "(.+)" \(engine status: [^;]+; a note never changes it\): (.*)$/.exec(line);
                const q = m && Object.values(x.state.quests).find(q => q.title === m[1]);
                return q ? `- ${q.id} ${m[2]}` : line;
            }).join('\n');
            section = 'relevant';
        } else if (block.startsWith('ACTIVE QUEST') && (block.includes(', not a condition') || block.includes(COUNT_READY))) {
            // Mechanik-Naturtest MECH-01 (guild.js huntTermsText): an active world hunt's quest memory states its count rule
            // as its desired outcome, the notice's beast and place only as where they were seen, in place of the notice's
            // outcome and its remembered work; back to the captured line, every other line as it was
            historical = block.split('\n').map(line => {
                const q = Object.values(x.state.quests).find(q => line.startsWith(`- ${q.title} | desired outcome: `) && huntTermsText(x.state, q));
                // ADAPTED User30 .289 (B1, C30-04): a hunt the engine counts READY says so by its count, back to the captured
                // words of a contract without a listed proof
                const ready = line.replace(/READY FOR TURN-IN: the engine's count is met \([^)]*\)/, 'READY FOR TURN-IN: the listed proof is in hand (no fixed verification listed)');
                return q ? ready.replace(` | desired outcome: ${huntTermsText(x.state, q)}`, ` | desired outcome: ${q.desired_end_state || objectiveText(q)} | remembered work: ${objectiveText(q)}`) : ready;
            }).join('\n');
            section = 'quests';
        } else if (block.split('\n').includes('PLAYER ACTIONS (resolved choices in order; routine details here allowed, no extra decisions or mechanics):')) {
            historical = block.replace(/^PLAYER ACTIONS [^\n]+/m, old);
            if (block.startsWith('PLAYER ACTIONS')) section = 'resolved';
        }
        // Arch P1C (Einheitswährung Gold): the money words of the .199 capture (A0 coins), value-equal
        const back = goldBack(historical);
        if (back !== historical) {
            historical = back;
            section ??= block.startsWith('Alaric — ') ? 'pc' : block.startsWith('FACT REPORT') ? 'report' : block.startsWith('ACTIVE QUEST') ? 'quests' : undefined;
        }
        if (section && historical !== block) {
            const actual = ctx.sections.find(s => s.name === section);
            assert.equal(actual.tokens,estimateTokens(block),section);
            sectionTokens.set(section,estimateTokens(historical));
        }
        return historical;
    });
    // A system query or other outcome may contain the resolved section without that visible
    // heading. Preserve the .201 length adjustment for those original captures.
    const action = playerActionsBlock(x.state.last.outcome);
    const delta = x.state.last.outcome.kind === 'v4' ? estimateTokens(action.replace(/^PLAYER ACTIONS[^\n]+/,old))-estimateTokens(action) : 0;
    for (const block of blocks) normalizedHash.set(digest('\n'+block),digest(block));
    const text = blocks.join('\n\n');
    return currentMeasure(x,{...ctx,text,tokens:estimateTokens(text),
        sections:ctx.sections.map(s => ({...s,tokens:sectionTokens.get(s.name) ?? (s.tokens+(s.name === 'resolved' ? delta : 0))}))});
}

// Captured from the merged .199 commit before changing product code. Not replay originals or updated expectations.
// .199's empty presence section sometimes left one leading newline on the next block.
const normalizedHash = new Map();
const COUNT_READY = "READY FOR TURN-IN: the engine's count is met";
const digest = s => createHash('sha256').update(s).digest('hex');
// ADAPTED (Arch-P3, area model): the world_area block (AREA LEVELS, OUTDOOR DANGER) of a scene in a carried-over hunting
// ground is left out too (SOCIAL)
const withoutPresence = blocks => blocks.filter(b => !/^(CURRENT INTERLOCUTORS|ARRIVING AT|HERE NOW|KNOWN PEOPLE|ACTIVE SCENE|AREA LEVELS|OUTDOOR DANGER)/.test(b.first))
    .map(b => normalizedHash.get(b.hash) || b.hash);
const base = JSON.parse(zlib.gunzipSync(fs.readFileSync(new URL('./fixtures/npc_e3_compact199.json.gz', import.meta.url)))).cases;
const cases = scenarios();
const head = (key, id = WAT) => cards(render(cases[key]))[id][0];
const whole = (key, k, value, id = WAT) => assert.ok(head(key, id).includes(`; ${k}: ${value}`), head(key, id));

test('B01: original Wat copy, birds selects the entire interest, never a manner fragment', () => {
    whole('birds', 'interest', INTEREST);
    assert.ok(!head('birds').includes('; manner:'));
    assert.match(head('birds'), /^• Wat \[npc.wat\] — person, villager/);
    whole('last_reply', 'interest', INTEREST);
});
test('B02: cuffs selects whole manner; no lexical hit retains voice first', () => {
    whole('cuffs', 'manner', MANNER); whole('no_hits', 'voice', VOICE);
});
test('B03: equal hits, empty focus and repeated calls preserve stable voice precedence', () => {
    for (const key of ['tie', 'empty_focus', 'no_hits']) {
        whole(key, 'voice', VOICE);
        assert.deepEqual(render(cases[key]), render(cases[key]));
    }
});
test('B04: all fitting anchors keep byte-identical compact cards', () => {
    assert.deepEqual(measure(cases.all_fit).cards, base.all_fit.cards);
    assert.match(head('all_fit'), /; voice: soft; manner: nods; interest: birds;/);
});
test('B05: oversized high-priority interest does not block shorter whole fields', () => {
    assert.ok(!head('skip_long').includes('; interest:'));
    whole('skip_long', 'voice', VOICE);
    assert.ok(!head('skip_long').includes('; manner:') || head('skip_long').includes('; manner: nods'));
});
test('B06: no fitting field, long identity, long canonical ID; no new identity truncation', () => {
    assert.doesNotMatch(head('none_fit'), /; (voice|manner|interest):/);
    assert.equal(head('long_identity'), base.long_identity.cards[WAT].rows[0]);
    const id = 'npc.wat_of_the_old_millpond_weather_gate';
    assert.ok(head('long_id', id).includes(`[${id}]`));
});
test('B07: punctuation and terminal negations remain intact, never half an anchor', () => {
    whole('negation', 'manner', 'nods; waits, but never agrees before reading every clause');
    for (const [key, x] of Object.entries(cases)) {
        for (const [id, rows] of Object.entries(cards(render(x)))) {
            const cues = npcCues(x.state, content, id);
            for (const k of ['voice', 'manner', 'interest']) if (rows[0].includes(`; ${k}:`))
                assert.ok(rows[0].includes(`; ${k}: ${cues[k]}`), `${key}: ${rows[0]}`);
        }
    }
});
// Arch-Paket 2 (§13.5): no arrival cards any more (PEOPLE OF lines of the GO instead): a captured card NOT YET SHOWN is
// gone, its person an arrival id; every other captured card stays byte-identical
const arrivalCards = (c) => Object.keys(c).filter((id) => c[id].rows[0].endsWith('; NOT YET SHOWN'));
const withoutArrivals = (c) => Object.fromEntries(Object.entries(c).filter(([id]) => !arrivalCards(c).includes(id)));
test('B08: no/none anchors and naturally fitting single anchors remain byte-identical', () => {
    for (const key of ['no_anchors', 'wat_original', 'marren_original', 'clerk_original']) {
        const now = measure(cases[key]);
        assert.deepEqual(now.cards, withoutArrivals(base[key].cards), key);
        for (const id of arrivalCards(base[key].cards)) assert.ok(now.arrival.includes(id), `${key}: ${id} is an arrival id`);
    }
    // .278 C-0 (C10-B): a creature's death a person saw is the fight's, not their card's knowledge: Hedwin's card leaves
    // the wolf's "status dead" row out, and the next recall row takes its place; all else as captured
    const hedwin = measure(cases.hedwin_original).cards, was = base.hedwin_original.cards;
    for (const [id, c] of Object.entries(was)) {
        const now = hedwin[id];
        if (c.rows.some((r) => /^ {2}knows: .*status dead/.test(r))) {
            const at = c.rows.findIndex((r) => /^ {2}knows: .*status dead/.test(r));
            assert.deepEqual(now.rows.filter((r, i) => i !== at), c.rows.filter((r, i) => i !== at), id);
            assert.match(now.rows[at], /^ {2}also remembers:/, id);
            assert.ok(!now.rows.some((r) => /status dead/.test(r)), id);
        } else assert.deepEqual(now, c, id);
    }
});
test('B09: current functional value replaces history without reactivating it', () => {
    whole('replaced', 'interest', 'likes wooden boats, never birds');
    assert.ok(!head('replaced').includes(INTEREST));
});
test('B10: an arrival has no card (Arch-Paket 2: a PEOPLE OF line of the GO); it never enters the NPC', () => {
    const m = measure(cases.arrival);
    assert.deepEqual([m.arrival, Object.keys(m.cards)], [[WAT], []]);
    assert.ok(!render(cases.arrival).text.includes('ARRIVING AT'));
    assert.ok(!cases.arrival.state.scene.present.includes(WAT));
});
test('B11: current plus arrival and two current interlocutors keep exactly the old slots (the arrival\'s without a card)', () => {
    for (const key of ['mixed_slots', 'two_current']) {
        const m = measure(cases[key]);
        assert.deepEqual(m.focus, base[key].focus); assert.deepEqual(m.arrival, base[key].arrival);
        assert.deepEqual(Object.keys(m.cards).sort(), [...m.focus].sort());
    }
});
test('B12: Brenna and original Clerk preserve agreements, knowledge, real memory and detail fallback', () => {
    for (const key of ['brenna', 'clerk_original', 'agreement_fallback']) {
        const m = measure(cases[key]);
        for (const [id, c] of Object.entries(m.cards)) assert.deepEqual(c.rows.slice(1), base[key].cards[id].rows.slice(1));
        assert.deepEqual(m.cards, base[key].cards);
    }
    const brenna = cards(render(cases.brenna))[BRENNA].join('\n');
    // .278 C-0: the real memory is her latest personal moment with him, beside their shared history
    assert.match(brenna, /between you:/); assert.match(brenna, /last personal:/); assert.match(brenna, /shared with Alaric:/); assert.match(brenna, /knows:/);
    assert.match(render(cases.clerk_original).text, /between you:/);
    // .278 C-0: without the attitude words below the engine's stance the agreement now fits on the compact card's toward
    // line; the detail fallback ("open between you") is only needed where it does not
    assert.match(render(cases.agreement_fallback).text, /(?:open )?between you:/);
});
test('B13: routine memory below significance threshold creates no meaningful moment', () => {
    assert.doesNotMatch(cards(render(cases.routine))[WAT].join('\n'), /last (?:meaningful|personal):/);
});
// .278 C-0 (Fachplan C §5.1, C-F2-B): the people sections change on purpose (shorter and longer cards, the companion block,
// KNOWN PEOPLE with its own social share), and with them what else of the lower priorities fits the budget (a named
// absent person, lore, retrieval). Everything else must stay as captured: every other section present with the same size
// and nothing else dropped
// ADAPTED (Arch-P3, area model): the w191 hunting grounds carried over to the area model (npc_e3_compact_lib.js original)
// are named landscapes, areas of kind wilderness; a scene in one shows the outdoor AREA LEVELS line (world_area) the .199
// capture of the old site could not have. It is no part of the people's measure; it is left out on both sides.
const SOCIAL = new Set(['npc_compact', 'npc_arrival', 'roster', 'companions', 'present', 'npc_continuity', 'named', 'relevant', 'lore', 'private_recall', 'world_area']);
// .286: the narrator's OUTPUT line (context.js V4_OUTPUT_LINE, section report) carries the sentence of the shared prompt patch A2
// (no line of the engine's own, no mechanical result against the block): 56 tokens more than the captured .199 measure
const REPORT_GROWTH = 56;
// Arch P1E (ENT-417, Fachplan §13.2.3): the same OUTPUT line carries the one gold rule of the regular narrator context
// (V4_OUTPUT_LINE, its own allowance): 28 tokens more; every other section keeps its captured size
const GOLD_RULE_GROWTH = 28;
function sameOutsidePeople(m, b, key) {
    // (sizes too, except the resolved section: its .201 length adjustment above is the measure's own, as before; the report
    // section of a V4 block by the .286 growth of its OUTPUT line, a legacy (V3) block as captured)
    const text = render(cases[key]).text;
    const grown = (text.includes("Never write a line of the engine's own") ? REPORT_GROWTH : 0) + (text.includes('the only coin of Avereth') ? GOLD_RULE_GROWTH : 0);
    const own = (xs) => xs.filter((x) => !SOCIAL.has(x.name ?? x)).map((x) => (x.name ? (x.name === 'resolved' ? [x.name] : [x.name, x.name === 'report' ? x.tokens - grown : x.tokens]) : x));
    const base = (xs) => xs.filter((x) => !SOCIAL.has(x.name ?? x)).map((x) => (x.name ? (x.name === 'resolved' ? [x.name] : [x.name, x.tokens]) : x));
    assert.deepEqual(own(m.sections), base(b.sections), `${key}: the other sections and their size`);
    assert.deepEqual(own(m.dropped), base(b.dropped), `${key}: nothing else dropped`);
    assert.deepEqual(m.focus, b.focus, key); assert.deepEqual(m.arrival, b.arrival, key);
}
test('B14: private facts and absent people retain existing knowledge and absence boundaries', () => {
    const absent = measure(cases.absent);
    assert.deepEqual(absent.cards, base.absent.cards);
    sameOutsidePeople(absent, base.absent, 'absent');
    assert.deepEqual(cards(render(cases.private))[WAT], cards(render(cases.birds))[WAT]);
    assert.ok(!cards(render(cases.private))[WAT].join('\n').includes('buried emerald cipher'));
    assert.match(render(cases.absent).text, /NOT PRESENT/);
});
test('B15: combat, legacy and full detail unchanged; #system only existing compact heads differ', () => {
    for (const key of ['combat', 'legacy', 'absent']) { const m = measure(cases[key]); assert.deepEqual(m.cards, base[key].cards, key); sameOutsidePeople(m, base[key], key); }
    // a legacy (V3) campaign keeps its whole block as captured
    assert.deepEqual(measure(cases.legacy), base.legacy, 'legacy');
    const m = measure(cases.system);
    assert.deepEqual(m.focus, base.system.focus); assert.deepEqual(m.arrival, base.system.arrival);
    const withoutCompact = x => withoutPresence(x.blocks);
    assert.deepEqual(withoutCompact(m), withoutCompact(base.system));
});
test('B16: every card <= old length, <= 4 rows of 170; unchanged body, slots and critical sections', () => {
    for (const [key, x] of Object.entries(cases)) {
        // .278 C-0 (Fachplan C §5.1): the card as sent has at most five rows, the shared history up to 214 characters
        for (const rows of Object.values(cards(render(x)))) assert.ok(rows.length <= 5 && rows.every((r) => r.length <= (r.startsWith('  shared with Alaric:') ? 214 : 170)), key);
        if (key === 'hedwin_original') continue; // B08: its one reviewed row
        const m = measure(x);
        assert.deepEqual(m.focus, base[key].focus, key); assert.deepEqual(m.arrival, base[key].arrival, key);
        assert.ok(Object.keys(m.cards).length <= 2);
        for (const [id, c] of Object.entries(m.cards)) {
            assert.ok(c.rows.length <= 4 && c.rows.every(r => r.length <= 170), key);
            assert.ok(c.chars <= base[key].cards[id].chars, key);
            assert.deepEqual(c.rows.slice(1), base[key].cards[id].rows.slice(1), `${key} body`);
        }
        sameOutsidePeople(m, base[key], key);
    }
});
test('B17: same context after JSON reload, with no change to facts/events/RNG/state', () => {
    for (const x of Object.values(cases)) {
        const before = structuredClone(x.state), first = render(x);
        assert.deepEqual(render(x), first);
        assert.deepEqual(render({ ...x, state: JSON.parse(JSON.stringify(x.state)) }), first);
        assert.deepEqual(x.state, before);
    }
});

test('B03/B07 boundary: distinct lexical hits, not word frequency; exact-fit anchor stays whole', () => {
    const s = anchors(wat(), WAT, { voice: 'birds birds birds birds birds birds birds birds birds', manner: 'cuffs birds with deliberate gestures and formal courtesy', interest: INTEREST });
    const ctx = buildContext(s, content, { input: 'Wat birds cuffs' });
    assert.ok(cards(ctx)[WAT][0].includes('; manner: cuffs birds with deliberate gestures and formal courtesy'));
    const exact = anchors(wat(), WAT, { voice: 'never speaks' });
    const identity = '• Wat [npc.wat] — person, ';
    fact(exact, WAT, 'occupation', 'x'.repeat(170 - identity.length - '; voice: never speaks'.length));
    assert.ok(cards(buildContext(exact, content, { input: 'Wat' }))[WAT][0].endsWith('; voice: never speaks'));
});

test('B10/B17 offline host: current/arrival (Arch-Paket 2: the NAMED card of the person sought) E3 choice survives save, swipe and regenerate without extra calls', async () => {
    for (const arriving of [false, true]) {
        const id = arriving ? BRENNA : WAT;
        const chat = structuredClone(arriving ? u1.slice(0, 61) : run191('w191').chat.slice(0, 93));
        const s = foldChat(chat).state;
        // Explicit synthetic transport facts in a copied record, not changes to an original fixture.
        for (const [p, o] of Object.entries({ voice: VOICE, manner: MANNER, interest: INTEREST })) {
            const events = setFactEvents(s, { s: id, p, o });
            rec(chat.at(-1)).events.push(...events);
            for (const e of events) applyEvent(s, e);
        }
        assert.equal(npcCues(foldChat(chat).state, content, id).interest, INTEREST);
        const input = arriving ? `${u1[61].mes} I ask Brenna about local marsh birds, feathers and the wooden box.` : 'I ask Wat about local marsh birds, feathers and the wooden box.';
        const commands = arriving ? rec(u1[61]).events.find(e => e.t === 'cmd.interpreted').d.commands : [];
        chat.push({ is_user: true, mes: input, name: 'Alaric', extra: {} });
        const calls = [];
        // .287 (QUEST-06): the way back to the hall on the next morning posts that day's board before the story; unanswered
        // here (not confirmed), its record kept by swipe and regenerate
        const llm = async ({ purpose }) => { calls.push(purpose); if (purpose === 'board') return null; assert.match(purpose, /^plan/); return JSON.stringify({ commands }); };
        const opts = { type: 'normal', settings: { planner: true }, llm };
        const first = await prepareGenerationAsync(chat, content, opts);
        // Arch-Paket 2 (§13.5): the person he goes to see (named in his message) has her full NAMED card beside her PEOPLE OF
        // line, no arrival card; the E3 choice of its head is the same
        const head = arriving ? first.context.text.split('\n').find((l) => l.startsWith(`• Brenna [${id}]`)) : cards(first.context)[id]?.[0];
        assert.ok(head?.includes(`; interest: ${INTEREST}`), head);
        if (arriving) assert.ok(!first.context.text.includes('NOT YET SHOWN') && first.context.diagnostics.arrivalNpcIds.includes(id) && first.context.text.includes(`\n- ${id} — Brenna, `));
        const saved = JSON.parse(JSON.stringify(chat)), before = foldChat(saved).state, count = calls.length;
        assert.deepEqual(calls, arriving ? ['plan', 'board'] : ['plan'], 'one scripted planner call (arriving: and the day\'s board), no extractor/narrator/provider');
        for (const type of ['swipe', 'regenerate']) {
            const again = await prepareGenerationAsync(saved, content, { ...opts, type });
            assert.deepEqual(again.context, first.context, type);
            assert.deepEqual(foldChat(saved).state, before, type);
        }
        assert.equal(calls.length, count, 'same saved command, no extra model call');
        if (arriving) assert.ok(!before.scene.present.includes(id));
    }
});
