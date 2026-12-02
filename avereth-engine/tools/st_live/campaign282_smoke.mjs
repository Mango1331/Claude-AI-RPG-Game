// .282 (Gesamtabnahme): the one isolated SillyTavern run of this build (SillyTavern 1.19.1, sandbox, mock provider; no
// provider request). The .281 run (tools/st_live/campaign281_smoke.mjs: campaign279's new campaign with the board's
// contract v2, Regenerate and Edit) on this build, with what .282 changed in the host:
//  - E3-C (ENT-380): the start city introduced once, compactly, in the first narrator request of the new campaign
//    ("SETTLEMENT — Alderwatch, where his story begins: …"), and in no later one;
//  - S14 (GPT-282-04, ENT-384, board-5.7): the start board carries exactly one introductory single-foe hunt. The
//    generator's answer has none (the .281 board's "Pasture wolf" made a pack of two at level 2): the start board carries
//    the engine's introductory hunt in place of one notice, from the one board call, as a card of the board. With
//    AVERETH_CAMPAIGN282_BOARD=281 the .281 board is answered and its own introductory hunt is kept as it is;
//  - S2 (GPT-282-01, ENT-381): in the fight on the party line with Hild, the action draft offers "Sprint heran" and
//    "Sprint weg"; "Sprint weg" sent through the panel is his whole turn of two steps on the line, with no planner call.
// The campaign seed is pinned (SEED, a test's precondition set on the new campaign's start record before its first turn
// and taken back afterwards): a product campaign draws its seed at random, and the Catacombs' first section then holds
// two or three skeletons; with two, Alaric's opening lance and Hild end the fight within its opening turn and the fight
// checks of campaign279 have no panel to read (seen in two runs of .282, as possible in .281). Seed 11 gives three
// (computed offline with the engine's own draw: tests/v4/harness.js, the walk to the Catacombs).
// Mock answers only (campaign279's replies); writes campaign282_notes.json next to the run.
import fs from 'node:fs';
import { campaign279Smoke } from './campaign279_smoke.mjs';
import { campaign281AfterContract, campaign281AfterRevision, CAMPAIGN281_VARIABLE } from './campaign281_smoke.mjs';

const BOARD277 = JSON.parse(fs.readFileSync(new URL('./campaign277_board.json', import.meta.url), 'utf8'));
const SPARE = 'Cull the pasture wolves 3';
// the .281 board with its one introductory hunt made an ordinary one (two wolves, level 2): no introductory job in the answer
const PACK = { ...BOARD277.listings.find((l) => l.title === 'Pasture wolf'), title: 'Pasture wolves', level: 2, qtype: 'standard',
    objectives: [{ verb: 'DEFEAT', what: 'wolf', qty: 2, unit: null, where: 'the west pasture' }], habitat: { species: 'wolf', anchor: 'wolf', min_level: 1, max_level: 3 } };
const LISTINGS = BOARD277.listings.filter((l) => l.title !== SPARE).map((l) => (l.title === 'Pasture wolf' ? PACK : l));
const S14 = process.env.AVERETH_CAMPAIGN282_BOARD !== '281';
const BOARD = JSON.stringify({ listings: S14 ? LISTINGS : BOARD277.listings.filter((l) => l.title !== SPARE), variable: CAMPAIGN281_VARIABLE, fallback_hunt: BOARD277.listings.find((l) => l.title === SPARE) });
const INTRO = 'where his story begins';
const EXTRACT = JSON.stringify({ scene: 'here', expected: {}, deltas: [], memory: null });
const introJob = (l) => l?.level === 1 && l.qtype === 'minor' && (l.objectives || []).some((o) => o?.verb === 'DEFEAT' && o.qty === 1);

async function afterContract(h) {
    const { page, calls, state, checks, notes, startCalls } = h;
    await campaign281AfterContract(h);
    // S14: exactly one introductory hunt on the start board, from the one board call, a card of the board: the generator's
    // own kept as it is, or (S14 board) the engine's in place of one notice
    const answer = JSON.parse(BOARD), own = answer.listings.filter(introJob).map((l) => l.title);
    if (S14) checks.s14AnswerWithoutIntro = !own.length && !introJob(answer.fallback_hunt);
    const intro = await state("return Object.values(s.quests).filter((q) => q.kind === 'guild_contract' && q.hunt && q.level === 1 && q.qtype === 'minor' && (q.objectives || []).some((o) => o.verb === 'DEFEAT' && o.qty === 1)).map((q) => ({ id: q.id, title: q.title, status: q.status, levels: s.places[q.hunt.at]?.population?.levels || null }));");
    const card = intro.length ? await page.evaluate((id) => {
        const b = [...document.querySelectorAll('#chat :is(.avereth-board,.custom-avereth-board)')].at(-1);
        return { cards: b?.querySelectorAll('article').length || 0, text: b?.querySelector(`[data-avereth-quest="${id}"]`)?.closest('article')?.textContent.replace(/\s+/g, ' ').trim() || null };
    }, intro[0].id) : null;
    notes.s14 = { board: S14 ? 'without introductory hunt' : '.281 board', own, intro, card, boardCalls: calls.filter((c) => c.purpose === 'board').length };
    checks.s14IntroHuntOnTheStartBoard = intro.length === 1 && JSON.stringify(intro[0].levels) === '[1,1]' && !!card?.text?.includes(intro[0].title) && card.cards === 5
        && (S14 ? /^Cull one /.test(intro[0].title) : JSON.stringify(own) === JSON.stringify([intro[0].title]));
    // E3-C: the first narrator request of this campaign introduces the start city, once; no later request does
    const narrated = calls.slice(startCalls).filter((c) => c.purpose === 'narrator').map((c) => JSON.stringify(c.messages));
    const line = narrated[0]?.match(/SETTLEMENT — Alderwatch, where his story begins: known for [^"\\]*/)?.[0] || null;
    notes.e3c = { narrated: narrated.length, line, with: narrated.map((m) => m.includes(INTRO)) };
    checks.e3cStartCityOnce = !!line && /Landmark: .+ Custom: /.test(line) && notes.e3c.with.filter(Boolean).length === 1;
}

async function inFight(h) {
    const { page, base, calls, idle, purposesSince, setReplies, checks, notes } = h;
    // S2: the draft offers both sprints on the line; "Sprint weg" is his whole turn of two steps, no planner call
    const offered = await page.evaluate(() => [...document.querySelectorAll('[data-avereth-action^="sprint:"]')].map((b) => ({ key: b.dataset.averethAction, label: b.textContent.trim() })));
    const before = await page.evaluate(async (base) => { const { foldChat } = await import(base + 'src/host.js'); const e = foldChat(SillyTavern.getContext().chat).state.encounter; return e?.line ? { pc: e.line.x.pc, lo: e.line.lo } : null; }, base);
    const n = calls.length;
    setReplies({ narrator: 'Alaric breaks off and runs two long strides back up the gallery; Hild holds the bones at the niches.', extract: EXTRACT });
    await page.locator('[data-avereth-action="sprint:away"]').first().click();
    await page.waitForTimeout(200);
    await page.locator('#avereth-action-send').click();
    await page.waitForTimeout(500);
    await idle();
    setReplies(null);
    const after = await page.evaluate(async (base) => {
        const c = SillyTavern.getContext(), { foldChat, messageEvents } = await import(base + 'src/host.js');
        const f = foldChat(c.chat), u = c.chat.findLast((m) => m.is_user);
        const enc = messageEvents(u).filter((e) => /^encounter\.(started|updated|ended)$/.test(e.t)).map((e) => e.d.encounter || e.d).filter((e) => e.log).at(-1); // the last with its log (the fight may end in this turn)
        const mine = (enc?.log || []).filter((r) => r.actor === 'pc').at(-1) || null;
        return { mine: mine && { kind: mine.kind, dir: mine.dir, from: mine.from, to: mine.to, strikes: (mine.strikes || []).length }, errors: (f.errors || []).length, failures: (f.failures || []).length,
            pc: f.state.encounter?.line?.x?.pc ?? null, verify: globalThis.averethProjection?.verify?.() ?? null, mes: u?.mes || null };
    }, base);
    notes.sprint = { offered, before, after, calls: purposesSince(n) };
    checks.s2SprintOffered = ['sprint:closer', 'sprint:away'].every((k) => offered.some((o) => o.key === k));
    checks.s2SprintThroughPanel = after.mine?.kind === 'sprint' && after.mine.dir === 'away' && Math.abs(after.mine.to - after.mine.from) === 2 && after.mine.strikes === 0
        && after.errors === 0 && after.failures === 0 && after.verify === true;
    checks.s2SprintNoPlannerCall = !notes.sprint.calls.includes('plan') && notes.sprint.calls.includes('narrator') && notes.sprint.calls.includes('extract');
}

const SEED = 11;
/** The seed of the new campaign's start record, pinned before its first turn; returns the seed it had. */
const pinSeed = (page, seed) => page.evaluate(async (seed) => {
    const c = SillyTavern.getContext(), e = (c.chat[0]?.extra?.avereth?.events || []).find((x) => x.t === 'campaign.started');
    const { foldChat } = await import('/scripts/extensions/third-party/avereth-engine/src/host.js');
    const s = foldChat(c.chat).state;
    // only a campaign that has not played its first story turn (character creation done, nothing drawn yet)
    if (!e || s.turn > (s.creation?.turn ?? 0)) return null;
    const was = e.d.seed;
    e.d.seed = seed;
    await c.saveChat();
    await c.reloadCurrentChat();
    return was;
}, seed);

export async function campaign282Smoke(opts) {
    const was = await pinSeed(opts.page, SEED);
    opts.setDriver();
    await opts.idle();
    const checks = await campaign279Smoke(opts, { name: 'campaign282', board: BOARD, afterContract, inFight, afterRevision: campaign281AfterRevision });
    checks.seedPinned = was !== null;
    if (was !== null) { await pinSeed(opts.page, was); opts.setDriver(); await opts.idle(); }
    return checks;
}
