// .281 (Etappe 14, 4b): the one isolated SillyTavern run of this build (SillyTavern 1.19.1, sandbox, mock provider; no
// provider request). A new campaign played through the very run of campaign279 (start, Guild, his name, board, contract,
// sixty-forty and fifty-fifty, a passing event on the road, the Catacombs with Hild, a fight through the panel, saved,
// reloaded, continued, swiped and back, saved and reloaded again; tools/st_live/campaign279_smoke.mjs) on this build,
// with only what .281 changed in the host and what campaign279 did not revise:
//  - the board's variable slot (board-5.6, D1a contract v2): a reach contract beside three hunts and the clearance in the
//    generator's one answer, shown as a card of the board, taken with the card's "Annehmen" (the typed action draft:
//    no planner call) and seen in the contracts pane ("Aufträge") with its goal line (Fachplan D §8.2);
//  - Regenerate of the last reply: narrator and extractor only, the message's record and the mechanical state unchanged;
//  - Edit of the last player message: the reply after it inactive and the message unplayed (the state as before it);
//    the edited message played on a new swipe (planner, narrator, extractor once each), saved and reloaded unchanged.
// Mock answers only (campaign279's replies); writes campaign281_notes.json next to the run.
import fs from 'node:fs';
import { campaign279Smoke } from './campaign279_smoke.mjs';
import { openPane, closePane } from './hub_helpers.mjs';

const BOARD277 = JSON.parse(fs.readFileSync(new URL('./campaign277_board.json', import.meta.url), 'utf8'));
const STONE = 'the old boundary stone';
const VARIABLE = { family: 'reach', title: 'Is the boundary stone still standing?', client: 'Alderwatch Survey Office', rank: 'Novice', level: 2, qtype: 'minor', payout_cp: 20,
    task: `Walk out to ${STONE} and see whether it still stands.`, desired_end_state: `Someone has been at ${STONE} since the storm.`,
    anchors: [{ key: 'a1', kind: 'site', name: STONE, parent: null, desc: null, scope: null }], objectives: [{ id: 'o1', block: 'REACH', anchor: 'a1' }], partial: null };
// board-5.6 (profile count_hunt_clear_v): the introductory, a mid-F and an upper-F hunt and the clearance in "listings", the
// variable contract and its fallback hunt beside them, in one answer
const SPARE = 'Cull the pasture wolves 3';
const BOARD = JSON.stringify({ listings: BOARD277.listings.filter((l) => l.title !== SPARE), variable: VARIABLE, fallback_hunt: BOARD277.listings.find((l) => l.title === SPARE) });
const TAKE = `Annehmen: ${VARIABLE.title}`;
const EDITED = 'I thank Hild for holding the gallery.';
// rules.pulse.force entries of the installed copy (run_c.mjs) for the messages this run adds
export const CAMPAIGN281_FORCE = [{ open: false, when: TAKE }, { open: false, when: EDITED }];
const EXTRACT = JSON.stringify({ scene: 'here', expected: {}, deltas: [], memory: null });

/** The folded state of the active history (messageEvents: no inactive or unplayed message), by the fields compared. */
const mech = (page, base) => page.evaluate(async (base) => {
    const c = SillyTavern.getContext(), { foldChat, messageEvents } = await import(base + 'src/host.js');
    const f = foldChat(c.chat), s = f.state, sh = s.entities.pc.sheet;
    const u = c.chat.findLastIndex((m) => m.is_user), last = c.chat.at(-1);
    return { length: c.chat.length, events: c.chat.reduce((n, m) => n + messageEvents(m).length, 0), errors: (f.errors || []).length, failures: (f.failures || []).length,
        turn: s.turn, minute: s.clock.minute, at: s.scene.at, hp: sh.hp, mp: sh.mp, coin: sh.coin_cp, xp: sh.xp, memories: (s.memories || []).length,
        members: JSON.stringify(Object.fromEntries(Object.entries(s.party?.members || {}).map(([id, m]) => [id, m.mode]))),
        quests: Object.values(s.quests || {}).filter((q) => q.status === 'active').map((q) => q.id).sort().join(),
        verify: globalThis.averethProjection?.verify?.() ?? null,
        input: { u, mes: c.chat[u]?.mes, record: JSON.stringify(c.chat[u]?.extra?.avereth?.events || []), unplayed: !!c.chat[u]?.avereth_unplayed, begun: messageEvents(c.chat[u]).filter((e) => e.t === 'turn.begun').length },
        last: { user: !!last?.is_user, mes: last?.mes, inactive: !!last?.avereth_inactive, extraction: last?.extra?.avereth?.extraction?.status || null, swipe: last?.swipe_id ?? 0, swipes: last?.swipes?.length ?? 0 } };
}, base);
const MECH = ['turn', 'minute', 'at', 'hp', 'mp', 'coin', 'xp', 'memories', 'members', 'quests'];
const sameMech = (a, b) => MECH.every((k) => a[k] === b[k]);
/** campaign279's look() of the state before a message against this module's fields. */
const asBefore = (m, l) => ['turn', 'minute', 'at', 'hp', 'mp', 'coin', 'memories'].every((k) => m[k] === l[k]) && m.members === JSON.stringify(l.members);

/** D1a contract v2 on the board and in the contracts pane, after campaign279 took its clearance at the same desk. */
async function afterContract({ page, calls, idle, state, purposesSince, setReplies, checks, notes }) {
    const offered = await state("const q = Object.values(s.quests).find((x) => x.terms_v === 2); return q ? { id: q.id, status: q.status, family: q.family, site: s.anchors?.[q.anchors?.a1]?.place || null } : null;");
    const card = offered ? await page.evaluate((id) => {
        const b = [...document.querySelectorAll('#chat :is(.avereth-board,.custom-avereth-board)')].at(-1);
        const art = b?.querySelector(`[data-avereth-quest="${id}"]`)?.closest('article');
        return { cards: b?.querySelectorAll('article').length || 0, text: art?.textContent.replace(/\s+/g, ' ').trim() || null };
    }, offered.id) : null;
    notes.v2Offer = { offered, card, boardCalls: calls.filter((c) => c.purpose === 'board').length };
    checks.v2OnTheBoard = offered?.status === 'listed' && offered.family === 'reach' && !!offered.site && card?.cards === 5
        && card.text?.includes(VARIABLE.title) && card.text.includes(`REACH ${STONE}`);
    checks.v2OneBoardCall = notes.v2Offer.boardCalls === 1;
    if (!offered) return;
    const n = calls.length;
    setReplies({ narrator: 'The clerk stamps a second slip and pins the survey note to it.', extract: EXTRACT });
    await page.locator(`#chat [data-avereth-quest="${offered.id}"]`).last().click();
    await page.waitForTimeout(500);
    await idle();
    setReplies(null);
    const taken = await state("const q = s.quests[arg]; return { status: q?.status || null, terms_v: q?.terms_v ?? null };", offered.id);
    const mes = await page.evaluate(() => SillyTavern.getContext().chat.findLast((m) => m.is_user)?.mes || null);
    notes.v2Taken = { ...taken, mes, calls: purposesSince(n) };
    checks.v2TakenByBoardCard = taken.status === 'active' && taken.terms_v === 2 && mes === TAKE && JSON.stringify(notes.v2Taken.calls) === JSON.stringify(['narrator', 'extract']);
    await openPane(page, 'quests');
    await page.waitForTimeout(150);
    notes.v2Pane = await page.evaluate((title) => {
        const c = [...document.querySelectorAll('#avereth-quests .av-card')].find((x) => x.querySelector('.av-card-title')?.textContent === title);
        return c ? { goals: [...c.querySelectorAll('.av-goals li')].map((li) => li.textContent.trim()), badges: [...c.querySelectorAll('.av-badge')].map((x) => x.textContent), text: c.textContent.replace(/\s+/g, ' ').trim() } : null;
    }, VARIABLE.title);
    checks.v2InContractPane = JSON.stringify(notes.v2Pane?.goals) === JSON.stringify([`○ Aufsuchen: ${STONE}`]) && notes.v2Pane.badges.includes('aktiv');
    await closePane(page, 'quests');
}

/** Regenerate and Edit, after campaign279's last reload (its continuation "I thank Hild …" is the last exchange). */
async function afterRevision({ page, base, calls, idle, getDriver, setDriver, purposesSince, setReplies, checks, notes, reloaded }) {
    // ---- Regenerate the last reply: the same message, its record and plan reused; narrator and extractor only
    const before = await mech(page, base);
    let n = calls.length;
    setReplies({ narrator: 'Hild sheathes her blade and says the bones were slow tonight.', extract: EXTRACT });
    await page.evaluate(() => SillyTavern.getContext().generate('regenerate'));
    await idle();
    setReplies(null);
    const regen = await mech(page, base);
    notes.regenerate = { before, regen, calls: purposesSince(n) };
    checks.regenerateNewReply = !regen.last.user && regen.last.mes.startsWith('Hild sheathes her blade') && !regen.last.inactive && regen.last.extraction === 'applied' && regen.length === before.length;
    checks.regenerateNoPlannerCall = JSON.stringify(notes.regenerate.calls) === JSON.stringify(['narrator', 'extract']);
    checks.regenerateSameState = sameMech(before, regen) && regen.input.record === before.input.record && regen.errors === 0 && regen.failures === 0 && regen.verify === true;
    // ---- Edit the last player message (native edit): the reply after it is out of the history, the message unplayed
    const u = regen.input.u;
    n = calls.length;
    const row = page.locator(`#chat .mes[mesid="${u}"]`);
    await row.hover();
    await row.locator('.mes_edit').click({ force: true });
    await row.locator('textarea.edit_textarea').fill(EDITED);
    await row.locator('.mes_edit_done').click({ force: true });
    await page.waitForFunction(({ u, t }) => { const c = SillyTavern.getContext(); return c.chat[u]?.mes === t && c.chat[u + 1]?.avereth_inactive === true; }, { u, t: EDITED }, { timeout: 15000 });
    await idle();
    const edited = await mech(page, base);
    notes.edit = { edited, calls: purposesSince(n) };
    checks.editTakesTheMessageBack = edited.input.mes === EDITED && edited.input.unplayed && edited.last.inactive && asBefore(edited, reloaded)
        && edited.errors === 0 && edited.verify === true && notes.edit.calls.length === 0;
    // ---- the edited message played on a new swipe of the reply: planned, narrated and read once
    n = calls.length;
    setReplies({ plan: JSON.stringify({ commands: [{ seq: 1, type: 'other', what: 'talk with Hild', quote: EDITED.replace(/\.$/, '') }] }), narrator: 'Hild shrugs. "The gallery held because you burned it clear."', extract: EXTRACT });
    await page.locator('#chat .last_mes .swipe_right').click();
    await page.waitForFunction(() => { const m = SillyTavern.getContext().chat.at(-1); return !m.avereth_inactive && m.extra?.avereth?.extraction?.status === 'applied'; }, null, { timeout: 60000 }).catch(() => {});
    await idle();
    setReplies(null);
    const played = await mech(page, base);
    notes.editPlayed = { played, calls: purposesSince(n) };
    checks.editedMessagePlayedOnce = !played.input.unplayed && played.input.begun === 1 && !played.last.inactive && played.last.mes.startsWith('Hild shrugs.') && played.last.swipe === played.last.swipes - 1
        && JSON.stringify(notes.editPlayed.calls) === JSON.stringify(['plan', 'narrator', 'extract']) && played.turn === before.turn && played.members === before.members
        && played.errors === 0 && played.failures === 0 && played.verify === true;
    // ---- saved and reloaded: the same mechanical state, the edited message and its new reply
    await getDriver().reload();
    setDriver();
    await idle();
    const loaded = await mech(page, base);
    notes.editReloaded = loaded;
    checks.editSavedAndReloaded = sameMech(played, loaded) && loaded.length === played.length && loaded.events === played.events && loaded.input.mes === EDITED && !loaded.input.unplayed
        && loaded.last.mes === played.last.mes && loaded.last.swipe === played.last.swipe && !loaded.last.inactive && loaded.errors === 0 && loaded.verify === true;
}

export const campaign281Smoke = (opts) => campaign279Smoke(opts, { name: 'campaign281', board: BOARD, afterContract, afterRevision });
// .282: the same steps on the .282 run (tools/st_live/campaign282_smoke.mjs)
export { afterContract as campaign281AfterContract, afterRevision as campaign281AfterRevision, VARIABLE as CAMPAIGN281_VARIABLE };
