// Kampfregie (.303, Fachplan 12 P6): the targeted mode kommentar of tools/st_live/isolated.mjs, in a marked sandbox with
// mock replies only (the mock's commentary takes 3 s, AVERETH_COMMENT_DELAY_MS):
//   npm run smoke:st:isolated -- --mode kommentar
// Real stage clicks, the real host path (interceptor, panels path, commentary call, save, reload, Regenerate), as a journey
// of the stage mode (stage_smoke.mjs PROBES):
//   commentary  s09 party fight in "adaptive" (the player's modes only: the host reads its settings through
//               migrateSettings, an internal mode such as "commentary" falls back to the default): round 1 (the last
//               lizard) local with one commentary call (no narrator, no extractor); the film plays while the commentary
//               is asked; the prose stands above the receipt; save + reload (T5); Regenerate asks a new one and books
//               nothing (T6); a native edit of the commentary panel changes the display only (T3); round 2 ends the fight
//               beside the companions and is told: the booked steps of round 1, no commentary, no edited panel
//   fail-soft   (T12) the commentary answers empty, the provider answers with an error, the provider does not answer
//               within COMMENT_TIMEOUT_MS: the receipt alone, the round booked, the failure in the record; after the
//               error the host's generic request gate (.211) holds until one click; after the timeout the late answer
//               is dropped and the next round runs as usual
//   chat change (T4) the player opens another chat while the commentary is asked: nothing is written there (no panel, no
//               fight: the campaigns stay apart); the round left behind is booked and told by the next reply there
//   adaptive    s07 boss fight with Ossen: round 1 without a beat stays on the stage alone (no call at all, voice A); the
//               boss badly hurt is told (C)
// The prompt sizes are what ST actually sent the mock (the narrator's with card, preset, lore and history; the
// commentary's as the engine built it). Times are wall times of this sandbox with a mock: the commentary's delay is the
// mock's, a stand-in for a model, never a measurement of one.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import zlib from 'node:zlib';
import { estimateTokens } from '../../src/util.js';
import { COMMENT_TIMEOUT_MS } from '../../src/v4/combat_director.js';
import { story } from './kampfregie_smoke.mjs';

const SC = JSON.parse(zlib.gunzipSync(fs.readFileSync(new URL('../../tests/ui/fixtures/scenarios.json.gz', import.meta.url)))).scenarios;
const BOSS = 'mon.old_crown_catacombs_c1_l2_e2';
const GNASHERS = ['mon.creaturegnashers_small_1', 'mon.creaturegnashers_small_2', 'mon.creaturegnashers_small_3', 'mon.creaturegnasher_scarred'];
const PROSE = 'Fire crossed the low hall and the dark answered with claws; Alaric held his ground and drew breath for the next cast.';
const FREE = 'I catch my breath and look over what is left of them.';
const EDITED = 'EDITED PANEL: the player rewrote this commentary.';
const SAID = ['Arcane light rolled over the reeds; a gnasher thrashed and went still while Sera loosed and Dann pressed in, mail flashing wet.',
    'The light came again, a second telling: the lizards writhed in the shallows and Alaric stood firm on the bank.',
    'The last gnasher sank into the churned water and lay still; the millpond quieted, ripples running out against the sluice.'];
let said = 0, failComment = null; // null | 'empty' | 'error' (HTTP 200 with an error body, as ST forwards it)
const tokens = (msgs) => msgs.reduce((n, m) => n + estimateTokens(String(m.content || '')), 0);

export async function probe({ page, idle, seed, shot, check, details, calls, hold }) {
    await page.setViewportSize({ width: 1600, height: 940 });
    const click = (s) => page.locator(s).click();
    const count = (p) => calls.filter((c) => p.test(c.purpose)).length;
    const told = () => calls.filter(story).length;
    const base = '/scripts/extensions/third-party/avereth-engine/src/';
    const setMode = (mode) => page.evaluate((m) => { const c = SillyTavern.getContext(); c.extensionSettings.avereth.combatNarration = m; c.saveSettingsDebounced(); }, mode);
    const read = () => page.evaluate(async () => {
        const { foldChat, rec } = await import('/scripts/extensions/third-party/avereth-engine/src/host.js');
        const chat = SillyTavern.getContext().chat;
        const { state, errors } = foldChat(chat);
        const u = chat.findLastIndex((m) => m.is_user);
        const r = rec(chat[u]);
        const foes = Object.values(state.encounter?.combatants || {}).filter((c) => c.side === 'hostile').map((c) => [c.id, c.current.hp]);
        return { n: chat.length, u, errors: errors.length, encounter: !!state.encounter, foes, xp: state.entities.pc.sheet.xp, minute: state.clock.minute,
            objects: Object.values(state.objects).map((o) => `${o.id}:${o.qty ?? 1}`).sort().join(','),
            panel: chat.at(-1).extra?.avereth_panel ? String(chat.at(-1).mes) : null, commentFlag: !!chat.at(-1).extra?.avereth_comment,
            local: r?.combat_local || null, cue: r?.combat_cue || null, userHidden: !!chat[u].is_system, events: JSON.stringify(r?.events || []).length,
            extraction: rec(chat.at(-1))?.extraction?.status || null };
    });
    const keep = (x) => JSON.stringify({ errors: x.errors, encounter: x.encounter, foes: x.foes, xp: x.xp, objects: x.objects, minute: x.minute });
    const waitWorld = () => page.waitForFunction(async () => {
        const { rec } = await import('/scripts/extensions/third-party/avereth-engine/src/host.js');
        const chat = SillyTavern.getContext().chat, last = chat.at(-1);
        return last.is_system || ['applied', 'failed'].includes(rec(last)?.extraction?.status);
    }, null, { timeout: 30000 });
    const ready = async () => {
        if (!await page.locator('#avs-stage').isVisible()) await click('#avs-enter');
        if (!await page.locator('[data-avs-action]').first().isVisible()) await click('nav [data-avs-open=fight]');
        await page.locator('[data-avs-action]').first().waitFor();
    };
    const send = async (skill, target) => {
        await ready();
        await click(`[data-avs-action="skill:mage.${skill}"]`);
        await page.waitForTimeout(250);
        await click(`[data-avs-figure="${target}"]`);
        await page.waitForTimeout(250);
        await page.selectOption('#avereth-action-mode', 'hud_roleplay');
        const len = await page.evaluate(() => SillyTavern.getContext().chat.length);
        await click('#avereth-action-send');
        return len;
    };
    const round = async (key, skill, target) => {
        const n0 = told(), x0 = count(/^extract/), k0 = count(/^comment$/), c0 = calls.length;
        const t0 = Date.now();
        const len = await send(skill, target);
        await page.waitForFunction((i) => SillyTavern.getContext().chat[i]?.extra?.avereth?.events?.some((e) => e.t === 'outcome.recorded'), len);
        const booked = Date.now() - t0;
        await page.locator('#avs-motion .ac-results').first().waitFor({ timeout: 15000 });
        const film = Date.now() - t0;
        // the answer of the round: a System panel (local) or a reply (told)
        await page.waitForFunction((i) => SillyTavern.getContext().chat.length > i + 1, len, { timeout: COMMENT_TIMEOUT_MS + 15000 });
        const answered = Date.now() - t0;
        const pending = calls.slice(c0).filter((c) => c.purpose === 'comment' && c.finished === undefined).length;
        await shot(`k3-${key}-film`);
        await idle();
        const idleMs = Date.now() - t0;
        await waitWorld();
        if (await page.locator('#avs-motion [data-ac-skip]').isVisible()) await click('#avs-motion [data-ac-skip]');
        await page.waitForTimeout(300);
        const s = await read();
        const comment = calls.filter((c) => c.purpose === 'comment').slice(k0);
        const narr = calls.slice(c0).filter(story);
        details[key] = { ...s, ms: { booked, film, answered, idle: idleMs }, narrator: told() - n0, extract: count(/^extract/) - x0, comment: comment.length, all: calls.length - c0, pendingAtAnswer: pending,
            commentTokens: comment.map((c) => tokens(c.messages)), commentMaxTokens: comment.map((c) => c.maxTokens), commentTemp: comment.map((c) => c.temperature),
            narratorTokens: narr.map((c) => tokens(c.messages)), commentFacts: comment[0] ? String(comment[0].messages.at(-1).content) : null, ...heard(narr) };
        await shot(`k3-${key}-after`);
        return details[key];
    };
    const panelState = () => page.evaluate(async (b) => {
        const { rec, messageEvents, lastToldIndex } = await import(b + 'host.js');
        const { untoldRounds, combatSinceBlock } = await import(b + 'v4/combat_director.js');
        const chat = SillyTavern.getContext().chat;
        const u = chat.findLastIndex((m) => m.is_user);
        const comment = rec(chat[u])?.combat_local?.comment || null;
        return { n: chat.length, userHidden: !!chat[u].is_system, events: JSON.stringify(messageEvents(chat[u])), comment: comment?.text || null, commentError: comment?.error || null,
            panel: String(chat.at(-1).mes), panelFlag: !!chat.at(-1).extra?.avereth_panel, inPrompt: chat.at(-1).is_system === true,
            block: combatSinceBlock(untoldRounds(chat, lastToldIndex(chat, chat.length), chat.length, rec, messageEvents)) };
    }, base);
    const reloadPending = async (key) => {
        const before = await panelState();
        await page.evaluate(async () => { const c = SillyTavern.getContext(); await c.saveChat(); await c.reloadCurrentChat(); });
        await idle();
        const after = await panelState();
        details[key] = { before: { ...before, events: before.events.length }, after: { ...after, events: after.events.length } };
        return !!before.comment && JSON.stringify(before) === JSON.stringify(after);
    };
    const regenerate = async (key) => {
        const before = await panelState(), state0 = await read(), c0 = calls.length, k0 = count(/^comment$/);
        await page.evaluate(() => document.querySelector('#option_regenerate').click());
        for (let i = 0; i < 100 && count(/^comment$/) === k0; i++) await page.waitForTimeout(100);
        await page.waitForTimeout(500);
        await idle();
        const after = await panelState(), state1 = await read();
        details[key] = { calls: calls.slice(c0).map((c) => c.purpose), before: before.comment, after: after.comment, panelAfter: after.panel.slice(0, 160), n: [before.n, after.n] };
        return calls.slice(c0).every((c) => c.purpose === 'comment') && count(/^comment$/) - k0 === 1 && before.events === after.events && before.n === after.n && keep(state0) === keep(state1)
            && after.comment && after.comment !== before.comment && after.panel.startsWith(`*${after.comment}*`) && after.panelFlag;
    };
    // what a told turn's narrator heard: the untold rounds, and never a commentary or an edited panel
    function heard(narr) {
        const prompt = narr.map((c) => c.messages.map((m) => String(m.content)).join('\n')).join('\n');
        return { colour: (prompt.match(/LAST COMMENTARY THE PLAYER READ[^\n]*/) || [null])[0], since: /COMBAT SINCE THE LAST REPLY/.test(prompt),
            sinceBlock: (prompt.match(/COMBAT SINCE THE LAST REPLY[\s\S]*?(?=\n\n|\nRESOLVED|$)/) || [null])[0], edited: prompt.includes(EDITED),
            panelsInHistory: (prompt.match(/\[SYSTEM \/\/ COMBAT — local round/g) || []).length, commentInHistory: SAID.some((x) => prompt.includes(x.slice(0, 40))) };
    }
    const say = async (key, text) => {
        const n0 = told(), c0 = calls.length;
        await page.locator('#send_textarea').fill(text);
        await click('#send_but');
        for (let i = 0; i < 150 && told() === n0; i++) await page.waitForTimeout(100);
        await idle();
        await waitWorld();
        await page.waitForTimeout(300);
        const narr = calls.slice(c0).filter(story);
        details[key] = { ...(await read()), narrator: narr.length, narratorTokens: narr.map((c) => tokens(c.messages)), ...heard(narr) };
        return details[key];
    };
    const alive = async () => { const s = await read(); return s.foes.length ? s.foes.filter(([, hp]) => hp > 0).map(([id]) => id) : GNASHERS; };
    const until = async (ok, ms = 15000) => { for (let t = 0; t < ms && !ok(); t += 100) await page.waitForTimeout(100); return ok(); };

    // ---------------------------------------------------------------- commentary: s09 in adaptive, four gnashers with Dann and Sera
    await setMode('adaptive');
    await seed(structuredClone(SC.s09_party.chat.slice(0, 31)));
    const c1 = await round('commentary-r1', 'arcane_wave', (await alive())[0]);
    check.commentOneCall = c1.all === 1 && c1.comment === 1 && c1.narrator === 0 && c1.extract === 0;
    check.commentLocalBooked = !!c1.local && c1.userHidden && c1.errors === 0 && c1.local.voice === 'comment' && c1.local.comment?.text === SAID[0] && c1.local.beats?.some((b) => b.beat === 'last');
    check.commentAbovePanel = (c1.panel || '').startsWith(`*${SAID[0]}*\n\n\`\`\`\n[SYSTEM // COMBAT — local round, short commentary]`) && c1.commentFlag;
    check.commentCompact = c1.commentTokens[0] > 200 && c1.commentTokens[0] < 800 && c1.commentMaxTokens[0] === 220 && c1.commentTemp[0] === 0.8;
    check.commentFactsOnly = !!c1.commentFacts && !/CONTRACT|MEMORY|RULES|Guild|quest/i.test(c1.commentFacts.replace(/contract board/g, '')) && /\nWHAT HAPPENED, IN ORDER:\n1\. /.test(c1.commentFacts);
    // the film starts before the commentary is back: the commentary runs beside it
    check.commentBesideFilm = c1.ms.film < c1.ms.answered;
    check.commentReload = await reloadPending('commentary-reload');
    check.commentRegenerate = await regenerate('commentary-regenerate');
    // T3: a native edit of the commentary panel changes what is shown, nothing else (no call, no booking, the record keeps its commentary)
    {
        const before = await panelState(), state0 = await read(), c0 = calls.length;
        const row = page.locator(`#chat .mes[mesid="${before.n - 1}"]`);
        await row.hover();
        await row.locator('.mes_edit').click({ force: true });
        await row.locator('textarea.edit_textarea').fill(EDITED);
        await row.locator('.mes_edit_done').click({ force: true });
        await page.waitForFunction(({ i, t }) => SillyTavern.getContext().chat[i]?.mes === t, { i: before.n - 1, t: EDITED }, { timeout: 15000 });
        await idle();
        const after = await panelState(), state1 = await read();
        details['commentary-edit'] = { calls: calls.slice(c0).map((c) => c.purpose), before: before.comment, after: after.comment, panel: after.panel.slice(0, 90), n: [before.n, after.n] };
        check.editCommentDisplayOnly = after.panel === EDITED && after.comment === before.comment && after.events === before.events && after.n === before.n && calls.length === c0 && keep(state0) === keep(state1);
    }
    // round 2 ends the fight beside the companions: told (C), with the booked steps of round 1 and nothing of its commentary
    const c2 = await round('commentary-r2', 'arcane_wave', (await alive())[0]);
    check.commentThenToldEnd = c2.narrator === 1 && c2.extract >= 1 && c2.comment === 0 && !c2.encounter && c2.cue?.reason === 'social' && c2.errors === 0;
    // GPT review: the narrator gets the booked steps alone; no commentary reaches it (none founds a fact of the world)
    check.commentNotToNarrator = c2.since && /^- R1: /m.test(c2.sinceBlock || '') && !c2.colour && !c2.commentInHistory && !c2.edited;
    check.commentNotInHistory = c2.panelsInHistory === 0 && !c2.commentInHistory;

    // ---------------------------------------------------------------- T12 fail-soft: empty, error, timeout
    failComment = 'empty';
    await seed(structuredClone(SC.s09_party.chat.slice(0, 31)));
    const f1 = await round('failsoft-empty', 'arcane_wave', (await alive())[0]);
    const receiptAlone = (r) => (r.panel || '').startsWith('```\n[SYSTEM // COMBAT — local round, no narration]') && !r.commentFlag && r.errors === 0 && !!r.local && r.userHidden;
    check.failSoftEmpty = f1.comment === 1 && f1.local?.comment?.error === 'empty' && receiptAlone(f1);
    failComment = 'error';
    await seed(structuredClone(SC.s09_party.chat.slice(0, 31)));
    const f2 = await round('failsoft-error', 'arcane_wave', (await alive())[0]);
    check.failSoftError = f2.comment === 1 && !!f2.local?.comment?.error && f2.local.comment.error !== 'empty' && f2.local.comment.error !== 'timeout' && receiptAlone(f2);
    failComment = null;
    // ST 1.19.1 forwards every provider error of a custom endpoint as HTTP 200 with an error body: the host's request
    // control (.211, unchanged) cannot tell whether the remote generation ended and holds the next request until the
    // player releases it once ("Abschluss prüfen / fortsetzen"). The round stays booked; one click frees the composer.
    {
        const statusOf = () => page.evaluate(() => ({ text: document.getElementById('avereth-action-status')?.textContent || '',
            blocked: document.getElementById('avereth-action-status')?.dataset.blocked, retry: !document.getElementById('avereth-action-retry')?.hidden }));
        await ready();
        const gate = await statusOf(), skillOff = await page.locator('[data-avs-action="skill:mage.arcane_wave"]').isDisabled(), c0 = calls.length, s0 = await read();
        page.once('dialog', (d) => d.accept());
        await click('#avereth-action-retry');
        await idle();
        await page.waitForTimeout(500);
        const freed = await statusOf(), skillOn = await page.locator('[data-avs-action="skill:mage.arcane_wave"]').isEnabled(), s1 = await read();
        details['failsoft-error-gate'] = { gate, skillOff, freed, skillOn, calls: calls.slice(c0).map((c) => c.purpose) };
        check.failSoftErrorGate = gate.text.startsWith('Remoteabschluss unbekannt') && gate.blocked === 'true' && gate.retry && skillOff;
        check.failSoftErrorGateReleased = freed.blocked === 'false' && skillOn && calls.length === c0 && keep(s0) === keep(s1);
    }
    // the provider holds the commentary past COMMENT_TIMEOUT_MS: the receipt is posted at the timeout, the call still runs
    await seed(structuredClone(SC.s09_party.chat.slice(0, 31)));
    hold('comment');
    let f3;
    try { f3 = await round('failsoft-timeout', 'arcane_wave', (await alive())[0]); } finally { hold(null); }
    const late = calls.filter((c) => c.purpose === 'comment').at(-1);
    await until(() => late.finished !== undefined, 20000);
    await page.waitForTimeout(1500);
    await idle();
    const dropped = await panelState();
    details['failsoft-timeout-late'] = { finished: late.finished, durationMs: late.durationMs, comment: dropped.comment, error: dropped.commentError, panel: dropped.panel.slice(0, 90) };
    check.failSoftTimeout = f3.comment === 1 && f3.local?.comment?.error === 'timeout' && receiptAlone(f3) && f3.pendingAtAnswer === 1
        && f3.ms.answered >= COMMENT_TIMEOUT_MS - 500 && f3.ms.answered < COMMENT_TIMEOUT_MS + 10000;
    // the late answer arrived and was dropped: the record keeps the timeout, the receipt stays as it was posted
    check.failSoftTimeoutLateDropped = late.finished === true && !dropped.comment && dropped.commentError === 'timeout' && dropped.n === f3.n && dropped.panel === f3.panel;
    // the composer is free again: the next round (the told end) runs at once, the held request did not block it
    const f4 = await round('failsoft-timeout-next', 'arcane_wave', (await alive())[0]);
    check.failSoftTimeoutNextRound = f4.narrator === 1 && f4.errors === 0 && !f4.encounter && f4.ms.answered < COMMENT_TIMEOUT_MS;

    // ---------------------------------------------------------------- T4: a chat change while the commentary is asked
    await seed(structuredClone(SC.s09_party.chat.slice(0, 31)));
    const origin = await page.evaluate(() => SillyTavern.getContext().getCurrentChatId());
    const pre = await read();
    const k0 = count(/^comment$/);
    hold('comment');
    let other = null, leftBehind = null;
    try {
        await send('arcane_wave', (await alive())[0]);
        await until(() => count(/^comment$/) > k0, 20000);
        await page.evaluate(async () => { const host = await import('/script.js'); await host.doNewChat({ deleteCurrentChat: false }); });
        await page.waitForTimeout(1000);
    } finally { hold(null); }
    const asked = calls.filter((c) => c.purpose === 'comment').at(-1);
    await until(() => asked?.finished !== undefined, 20000);
    await page.waitForTimeout(1500);
    await idle();
    other = await page.evaluate(async (b) => {
        const { foldChat } = await import(b + 'host.js');
        const c = SillyTavern.getContext();
        return { id: c.getCurrentChatId(), n: c.chat.length, panels: c.chat.filter((m) => m.extra?.avereth_panel).length, users: c.chat.filter((m) => m.is_user).length, encounter: !!foldChat(c.chat).state.encounter };
    }, base);
    await page.evaluate(async (id) => { const host = await import('/script.js'); await host.openCharacterChat(id); }, origin);
    await page.waitForTimeout(800);
    await idle();
    leftBehind = await read();
    const pending = await panelState();
    details['chat-change'] = { origin, other, pre: { n: pre.n }, leftBehind: { n: leftBehind.n, local: !!leftBehind.local, userHidden: leftBehind.userHidden, panel: !!leftBehind.panel, encounter: leftBehind.encounter },
        commentKept: pending.comment, block: pending.block, finished: asked?.finished };
    check.chatChangeNothingWrittenElsewhere = other.id !== origin && other.panels === 0 && other.users === 0 && !other.encounter;
    // the round stays booked in the chat it was played in (on disk before the commentary was asked); its panel may be missing
    check.chatChangeRoundBooked = leftBehind.n >= pre.n + 1 && !!leftBehind.local && leftBehind.userHidden && leftBehind.encounter && leftBehind.errors === 0 && !!pending.block;
    const back = await say('chat-change-told', FREE);
    check.chatChangeRoundTold = back.narrator === 1 && back.since && /R1: /.test(back.sinceBlock || '') && back.errors === 0;

    // ---------------------------------------------------------------- adaptive: s07, the Ossuary Lord with Ossen
    await setMode('adaptive');
    await seed(structuredClone(SC.s07_kampf.chat.slice(0, 75)));
    const a1 = await round('adaptive-s07-r1', 'flame_lance', BOSS);
    check.adaptiveQuietRound = a1.all === 0 && !!a1.local && !a1.local.voice && a1.errors === 0;
    const a2 = await round('adaptive-s07-r2', 'flame_lance', BOSS);
    check.adaptiveBossTold = a2.narrator === 1 && a2.extract >= 1 && a2.comment === 0 && a2.cue?.reason === 'social' && a2.cue.beats.some((b) => b.beat === 'champion' && b.weight === 'social');
    details.sizes = { comment: [...c1.commentTokens], narrator: [...c2.narratorTokens, ...back.narratorTokens, ...a2.narratorTokens] };
    assert.ok(true);
}
probe.answer = (call) => (call.purpose === 'comment' ? (failComment === 'empty' ? '' : failComment === 'error' ? '[[provider error]]' : SAID[Math.min(said++, SAID.length - 1)])
    : call.purpose === 'narrator' ? PROSE : /^extract/.test(call.purpose) ? '{"type":"nothing"}' : call.purpose === 'plan' ? JSON.stringify({ commands: [] }) : undefined);
