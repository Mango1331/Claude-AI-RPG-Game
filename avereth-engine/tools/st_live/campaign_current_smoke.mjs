// The standing mock campaign of the isolated SillyTavern smoke (Repository-Konsolidierung 02.12.2026; docs/TESTS.md):
// `npm run smoke:st:isolated` runs it by default (mode campaign_current). It replaces the per-build campaigns
// campaign279/281/282: one new campaign on the current build (SillyTavern 1.19.1, sandbox, mock provider, no provider
// request) through start and character, Guild and name, the start board, a contract, sixty-forty and fifty-fifty, a passing
// event on the road, the Catacombs with Hild, a fight through the panel, save, reload, continuation, swipe and back,
// Regenerate and Edit (base: tools/st_live/campaign_base_smoke.mjs), with the hooks the builds since added below. A new
// build adds a short hook or a targeted mode here, never another complete campaign. Writes campaign_current_notes.json.
// AVERETH_CAMPAIGN_CURRENT_BOARD=281 answers the .281 start board (its own introductory hunt kept; comparison only).
//
// The hooks as their builds described them:
// .281 (Etappe 14, 4b): the one isolated SillyTavern run of this build (SillyTavern 1.19.1, sandbox, mock provider; no
// provider request). A new campaign played through the very run of campaign279 (start, Guild, his name, board, contract,
// sixty-forty and fifty-fifty, a passing event on the road, the Catacombs with Hild, a fight through the panel, saved,
// reloaded, continued, swiped and back, saved and reloaded again; tools/st_live/campaign_base_smoke.mjs) on this build,
// with only what .281 changed in the host and what campaign279 did not revise:
//  - the board's variable slot (board-5.6, D1a contract v2): a reach contract beside three hunts and the clearance in the
//    generator's one answer, shown as a card of the board, taken with the card's "Annehmen" (the typed action draft:
//    no planner call) and seen in the contracts pane ("Aufträge") with its goal line (Fachplan D §8.2);
//  - Regenerate of the last reply: narrator and extractor only, the message's record and the mechanical state unchanged;
//  - Edit of the last player message: the reply after it inactive and the message unplayed (the state as before it);
//    the edited message played on a new swipe (planner, narrator, extractor once each), saved and reloaded unchanged.
// (Mock answers of the base run.)
//
// .282 (Gesamtabnahme): the one isolated SillyTavern run of this build (SillyTavern 1.19.1, sandbox, mock provider; no
// provider request). The .281 run (the .281 hooks below on the base run with the board's
// contract v2, Regenerate and Edit) on this build, with what .282 changed in the host:
//  - E3-C (ENT-380): the start city introduced once, compactly, in the first narrator request of the new campaign
//    ("SETTLEMENT — Alderwatch, where his story begins: …"), and in no later one;
//  - S14 (GPT-282-04, ENT-384, board-5.7): the start board carries exactly one introductory single-foe hunt. The
//    generator's answer has none (the .281 board's "Pasture wolf" made a pack of two at level 2): the start board carries
//    the engine's introductory hunt in place of one notice, from the one board call, as a card of the board. With
//    AVERETH_CAMPAIGN_CURRENT_BOARD=281 the .281 board is answered and its own introductory hunt is kept as it is;
//  - S2 (GPT-282-01, ENT-381): in the fight on the party line with Hild, the action draft offers "Sprint heran" and
//    "Sprint weg"; "Sprint weg" sent through the panel is his whole turn of two steps on the line, with no planner call.
// The campaign seed is pinned (SEED, a test's precondition set on the new campaign's start record before its first turn
// and taken back afterwards): a product campaign draws its seed at random, and the Catacombs' first section then holds
// two or three skeletons; with two, Alaric's opening lance and Hild end the fight within its opening turn and the fight
// checks of campaign279 have no panel to read (seen in two runs of .282, as possible in .281). Seed 11 gives three
// (computed offline with the engine's own draw: tests/v4/harness.js, the walk to the Catacombs).
// (Mock answers of the base run; the seed pin below.)
//
// .289 (User30-Korrekturpatch): B4, the travel cards sent through the panel post his natural sentence (no German card
// label); AP6, the test setting "XP-Multiplikator neuer Kampagnen" stands at 1 and this campaign keeps no factor.
import fs from 'node:fs';
import { campaignBaseSmoke } from './campaign_base_smoke.mjs';
import { openPane, closePane } from './hub_helpers.mjs';

// ------------------------------------------------------------------ .281: contract v2 on the board, Regenerate and Edit
const BOARD277 = JSON.parse(fs.readFileSync(new URL('./campaign277_board.json', import.meta.url), 'utf8'));
const STONE = 'the old boundary stone';
const VARIABLE = { family: 'reach', title: 'Is the boundary stone still standing?', client: 'Alderwatch Survey Office', rank: 'Novice', level: 2, qtype: 'minor', payout_gold: 20,
    task: `Walk out to ${STONE} and see whether it still stands.`, desired_end_state: `Someone has been at ${STONE} since the storm.`,
    anchors: [{ key: 'a1', kind: 'site', name: STONE, parent: null, desc: null, scope: null }], objectives: [{ id: 'o1', block: 'REACH', anchor: 'a1' }], partial: null };
const SPARE = 'Cull the pasture wolves 3';
// User29 P27: the board card's click sends his natural sentence (the label 'Annehmen: …' stays shown beneath it)
const TAKE = `I take on the contract: ${VARIABLE.title}`;
const EDITED = 'I thank Hild for holding the gallery.';
// rules.pulse.force entries of the installed copy (run_c.mjs) for the messages this run adds
export const CAMPAIGN_CURRENT_FORCE = [{ open: false, when: TAKE }, { open: false, when: EDITED }];
const EXTRACT = JSON.stringify({ scene: 'here', expected: {}, deltas: [], memory: null });

/** The folded state of the active history (messageEvents: no inactive or unplayed message), by the fields compared. */
const mech = (page, base) => page.evaluate(async (base) => {
    const c = SillyTavern.getContext(), { foldChat, messageEvents } = await import(base + 'src/host.js');
    const f = foldChat(c.chat), s = f.state, sh = s.entities.pc.sheet;
    const u = c.chat.findLastIndex((m) => m.is_user), last = c.chat.at(-1);
    return { length: c.chat.length, events: c.chat.reduce((n, m) => n + messageEvents(m).length, 0), errors: (f.errors || []).length, failures: (f.failures || []).length,
        turn: s.turn, minute: s.clock.minute, at: s.scene.at, hp: sh.hp, mp: sh.mp, coin: sh.gold, xp: sh.xp, memories: (s.memories || []).length,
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
async function afterContractV2({ page, calls, idle, state, purposesSince, setReplies, checks, notes }) {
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
async function afterRevision(h) {
    const { page, base, calls, idle, getDriver, setDriver, purposesSince, setReplies, checks, notes, reloaded } = h;
    // F12-1: the preceding reload selected the first of two genuine swipes. Check
    // the stored alternatives as well as the visible answer before regenerating it.
    checks.compactSwipeReceipt = await page.evaluate(async () => {
        const c = SillyTavern.getContext(), card = c.characters[c.characterId];
        const response = await fetch('/api/chats/get', {method:'POST', headers:c.getRequestHeaders(),
            body:JSON.stringify({avatar_url:card.avatar, ch_name:card.name, file_name:c.getCurrentChatId()})});
        if (!response.ok) return false;
        const saved = (await response.json()).at(-1);
        return !!saved?.extra?.display_text && saved.swipe_info?.length >= 2 && saved.swipe_info.every(s =>
            s.extra?.avereth?.reply_view && s.extra.avereth.extraction?.status === 'applied' &&
            !s.extra.avereth.hud && !s.extra.avereth.panel && !s.extra.display_text);
    });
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
    await u29AfterRevision(h);
    await u30AfterRevision(h);
}

// ------------------------------------------------------------------ User30 .289: short hooks
/**
 * B4 (C30-10): the travel cards this run sent through the panel (to the Guild hall, into the Catacombs) were posted as his
 * natural sentence, without the German label of the card ("I head for Weiter nach …"). AP6: the test setting of the XP
 * multiplier is in the settings at 1, and this campaign, started with it, keeps no factor (its XP as the product's).
 */
async function u30AfterRevision(h) {
    const { page, base, checks, notes } = h;
    const sent = await page.evaluate(() => SillyTavern.getContext().chat.filter((m) => m.is_user && m.extra?.avereth_action_input?.selection?.kind === 'go')
        .map((m) => ({ mes: m.mes, label: m.extra.avereth_action_input.selection.label || null })));
    notes.u30Travel = sent;
    const german = /\b(?:Weiter|Zum|Zur|Zurück|Eintreten|Ausgang|unerkundet|Hinab|Hinaus|Tor|nach)\b/;
    checks.u30B4TravelSentence = sent.length >= 2 && sent.every((m) => !german.test(m.mes))
        && sent.some((m) => /^I head for Adventurers' Guild hall, Alderwatch\.$/.test(m.mes)) && sent.some((m) => /^I enter Old Crown Catacombs\.$/.test(m.mes));
    const xp = await folded(page, base, "const e = (c.chat[0]?.extra?.avereth?.events || []).find((x) => x.t === 'campaign.started'); const el = document.getElementById('avereth_xp_multiplier'); return { field: el ? el.value : null, setting: c.extensionSettings?.avereth?.xpMultiplier ?? null, recorded: e ? ('xp_multiplier' in e.d) : null, meta: s.meta.xp_multiplier ?? null };");
    notes.u30Xp = xp;
    checks.u30Ap6XpSettingDefault = xp.field === '1' && xp.setting === 1 && xp.recorded === false && xp.meta === null;
}

// ------------------------------------------------------------------ User29 (Fachplan §9.3 item 2): short hooks
const folded = (page, base, src) => page.evaluate(async ({ base, src }) => {
    const c = SillyTavern.getContext(), { foldChat } = await import(base + 'src/host.js'), f = foldChat(c.chat);
    return new Function('s', 'f', 'c', src)(f.state, f, c);
}, { base, src });
/** P30 the rest panel speaks to the player; P16 an offered Passive is answered by "#passives accept" (no model call, no time), kept through a reload. */
async function u29AfterRevision(h) {
    const { page, base, calls, send, idle, getDriver, setDriver, purposesSince, setReplies, checks, notes } = h;
    const before = await folded(page, base, "return { fight: !!s.encounter, minute: s.clock.minute };");
    let n = calls.length;
    await send('#rest 30');
    await idle();
    const rest = await folded(page, base, "return { minute: s.clock.minute, panel: c.chat.at(-1)?.mes || '', errors: (f.errors || []).length };");
    notes.u29Rest = { before, ...rest, calls: purposesSince(n) };
    checks.u29P30RestPanel = !before.fight && /^(?:```\n)?\[SYSTEM \/\/ REST\]\nRast 30 Minuten · jetzt Tag \d+, \d\d:\d\d · erholt: /.test(rest.panel)
        && !/RECOVERY —|TIME —/.test(rest.panel) && rest.minute === before.minute + 30 && notes.u29Rest.calls.length === 0 && rest.errors === 0;
    // P16: an engine source's evidence (as tests/v4/user29_ap3_regen_passive.test.js), offered by the next story turn
    const evidence = await page.evaluate(async (base) => {
        const c = SillyTavern.getContext(), [{ foldChat }, { engineEvidence }, cm] = await Promise.all([import(base + 'src/host.js'), import(base + 'src/v4/passive_growth.js'), import(base + 'src/content.js')]);
        const content = await cm.loadContentPack(async (x) => await (await fetch(base + 'content/' + x)).json());
        const r = engineEvidence(foldChat(c.chat).state, content, { key: 'u29.st_smoke', quality: 'legendary', why: 'an engine fixture of the User29 ST smoke', effects: [{ kind: 'stat_bonus', stat: 'DEF', value: 4 }] });
        if (r.errors.length) return r.errors;
        c.chat.findLast((m) => m.extra?.avereth?.events).extra.avereth.events.push(...r.events);
        await c.saveChat(); await c.reloadCurrentChat();
        return [];
    }, base);
    setDriver();
    await idle();
    setReplies({ plan: JSON.stringify({ commands: [{ seq: 1, type: 'activity', kind: 'rest', what: null, minutes: 10, until: null, learn: null, teacher: null, tags: null, aspects: null, material: null, quote: 'I rest for ten minutes.' }] }),
        narrator: 'Alaric sits on the bench by the door for a few minutes.', extract: EXTRACT });
    await send('I rest for ten minutes.');
    await idle();
    setReplies(null);
    const offered = await page.evaluate(async (base) => {
        const c = SillyTavern.getContext(), [{ foldChat }, { passiveOffers }] = await Promise.all([import(base + 'src/host.js'), import(base + 'src/v4/passive_growth.js')]);
        return passiveOffers(foldChat(c.chat).state).find((d) => d.evidence === 'engine:u29.st_smoke')?.id || null;
    }, base);
    n = calls.length;
    const clock = await folded(page, base, "return s.clock.minute;");
    if (offered) { await send(`#passives accept ${offered}`); await idle(); }
    const taken = await folded(page, base, "return { passives: Object.keys(s.entities.pc.sheet.passives || {}).length, minute: s.clock.minute, panel: c.chat.at(-1)?.mes || '', errors: (f.errors || []).length };");
    const accepted = calls.length - n;
    await getDriver().reload();
    setDriver();
    await idle();
    const reloaded = await folded(page, base, "return { passives: Object.keys(s.entities.pc.sheet.passives || {}).length, errors: (f.errors || []).length, verify: globalThis.averethProjection?.verify?.() ?? null };");
    notes.u29Passive = { evidence, offered, taken, accepted, reloaded };
    checks.u29P16PassiveCommand = !evidence.length && !!offered && /^(?:```\n)?\[SYSTEM \/\/ PASSIVE\]\nNeue Passive: .+ · Passiv-Plätze \d+\/\d+/.test(taken.panel) && taken.passives >= 1
        && taken.minute === clock && accepted === 0 && taken.errors === 0 && reloaded.passives === taken.passives && reloaded.errors === 0 && reloaded.verify === true;
}

// ------------------------------------------------------------------ .282: S14 start board, E3-C start city, S2 sprint
// the .281 board with its one introductory hunt made an ordinary one (two wolves, level 2): no introductory job in the answer
const PACK = { ...BOARD277.listings.find((l) => l.title === 'Pasture wolf'), title: 'Pasture wolves', level: 2, qtype: 'standard',
    objectives: [{ verb: 'DEFEAT', what: 'wolf', qty: 2, unit: null, where: 'the west pasture' }], habitat: { species: 'wolf', anchor: 'wolf', min_level: 1, max_level: 3 } };
const LISTINGS = BOARD277.listings.filter((l) => l.title !== SPARE).map((l) => (l.title === 'Pasture wolf' ? PACK : l));
const S14 = process.env.AVERETH_CAMPAIGN_CURRENT_BOARD !== '281';
const BOARD = JSON.stringify({ listings: S14 ? LISTINGS : BOARD277.listings.filter((l) => l.title !== SPARE), variable: VARIABLE, fallback_hunt: BOARD277.listings.find((l) => l.title === SPARE) });
const INTRO = 'where his story begins';
const introJob = (l) => l?.level === 1 && l.qtype === 'minor' && (l.objectives || []).some((o) => o?.verb === 'DEFEAT' && o.qty === 1);

async function afterContract(h) {
    const { page, calls, state, checks, notes, startCalls } = h;
    await afterContractV2(h);
    // S14: exactly one introductory hunt on the start board, from the one board call, a card of the board: the generator's
    // own kept as it is, or (S14 board) the engine's in place of one notice
    const answer = JSON.parse(BOARD), own = answer.listings.filter(introJob).map((l) => l.title);
    if (S14) checks.s14AnswerWithoutIntro = !own.length && !introJob(answer.fallback_hunt);
    // Arch-P3 (adapted read, Fachplan §13.4.5): populations lie at the area, not along the place chain (place.population is
    // removed); the levels are those of the hunt's population in its area (q.hunt.area, species). The check is unchanged.
    const intro = await state("return Object.values(s.quests).filter((q) => q.kind === 'guild_contract' && q.hunt && q.level === 1 && q.qtype === 'minor' && (q.objectives || []).some((o) => o.verb === 'DEFEAT' && o.qty === 1)).map((q) => ({ id: q.id, title: q.title, status: q.status, levels: (s.places[q.hunt.area]?.populations || []).find((p) => p.species === q.hunt.species)?.levels || null }));");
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
    const before = await page.evaluate(async (base) => { const { foldChat } = await import(base + 'src/host.js'); const e = foldChat(SillyTavern.getContext().chat).state.encounter; return e?.line ? { pc: e.line.x.pc, contacts: e.order.filter(id=>e.combatants[id].side==='hostile' && e.line.x[id]===e.line.x.pc) } : null; }, base);
    // P03: already in contact. Refuse a zero step, then check an actual targetless step without sending it.
    const n0 = calls.length, step = page.locator('[data-avereth-action="move:closer"]').first();
    let stepDraft = null;
    if (await step.count()) {
        await step.click();
        await page.waitForTimeout(200);
        stepDraft = await page.evaluate(() => ({ ready: !document.querySelector('#avereth-action-send-row')?.hidden && !document.querySelector('#avereth-action-send')?.disabled,
            chip: document.querySelector('#avereth-action-chip [role=status]')?.textContent.replace(/\s+/g, ' ').trim() || '' }));
        checks.p03Contact=!!before?.contacts.length && !stepDraft.ready && stepDraft.chip.includes('Already ENGAGED');
        notes.contact=stepDraft;
        await page.locator('#avereth-action-clear').click();
        await page.locator('[data-avereth-action="move:away"]').first().click();
        await page.waitForTimeout(200);
        stepDraft=await page.evaluate(()=>({ready:!document.querySelector('#avereth-action-send-row').hidden && !document.querySelector('#avereth-action-send').disabled,
            chip:document.querySelector('#avereth-action-chip [role=status]').textContent.trim()}));
        await page.locator('#avereth-action-clear').click();
        await page.waitForTimeout(150);
    }
    notes.u29Step = stepDraft;
    checks.u29P01StepWithoutTarget = !!stepDraft?.ready && calls.length === n0;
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
        return { mine: mine && { kind: mine.kind, dir: mine.dir, from: mine.from, via: mine.via, to: mine.to, strikes: (mine.strikes || []).length }, errors: (f.errors || []).length, failures: (f.failures || []).length,
            pc: f.state.encounter?.line?.x?.pc ?? null, verify: globalThis.averethProjection?.verify?.() ?? null, mes: u?.mes || null };
    }, base);
    notes.sprint = { offered, before, after, calls: purposesSince(n) };
    checks.s2SprintOffered = ['sprint:closer', 'sprint:away'].every((k) => offered.some((o) => o.key === k));
    checks.s2SprintThroughPanel = after.mine?.kind === 'sprint' && after.mine.dir === 'away' && Math.abs(after.mine.to - after.mine.from) === 2 && 2*after.mine.via===after.mine.from+after.mine.to && after.mine.strikes === 0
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

export async function campaignCurrentSmoke(opts) {
    const was = await pinSeed(opts.page, SEED);
    opts.setDriver();
    await opts.idle();
    const checks = await campaignBaseSmoke(opts, { name: 'campaign_current', board: BOARD, afterContract, inFight, afterRevision: afterRevision });
    checks.seedPinned = was !== null;
    if (was !== null) { await pinSeed(opts.page, was); opts.setDriver(); await opts.idle(); }
    return checks;
}
