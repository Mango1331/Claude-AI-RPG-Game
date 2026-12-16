// Kampfforschung III (experiment/combat-commentary): an isolated ST probe of the commentary and the adaptive voice, with
// mock replies. Marked sandbox only (runPlaytest checks marker, pins, lock and ports):
//   AVERETH_ST_DIR=/tmp/avereth-st-sandbox/SillyTavern AVERETH_COMMENT_DELAY_MS=3000 node tools/st_live/kommentar_probe.mjs
// Real stage clicks, the real host path (interceptor, panels path, commentary call, save, reload, Regenerate):
//   commentary  s09 party fight: round 1 local with one commentary call (no narrator, no extractor); the film plays while
//               the commentary is asked; the prose stands above the receipt; save + reload; Regenerate asks a new one and
//               books nothing; round 2 ends the fight with a commentary; a free-text told turn gets the booked steps, no commentary
//   fail-soft   the commentary answers empty: the receipt alone, the round booked
//   adaptive    s07 boss fight with Ossen: round 1 without a beat stays on the stage alone (no call at all); the boss
//               badly hurt is told (N + X); s09: the last lizard gets a commentary, the end beside companions is told
// The prompt sizes are what ST actually sent the mock (the narrator's with card, preset, lore and history; the
// commentary's as the engine built it). Times are wall times of this sandbox with a mock: the commentary's delay is the
// probe's (AVERETH_COMMENT_DELAY_MS), a stand-in for a model, never a measurement of one.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import zlib from 'node:zlib';
import { runPlaytest } from './stage_smoke.mjs';
import { estimateTokens } from '../../src/util.js';

const SC = JSON.parse(zlib.gunzipSync(fs.readFileSync(new URL('../../tests/ui/fixtures/scenarios.json.gz', import.meta.url)))).scenarios;
const BOSS = 'mon.old_crown_catacombs_c1_l2_e2';
const GNASHERS = ['mon.creaturegnashers_small_1', 'mon.creaturegnashers_small_2', 'mon.creaturegnashers_small_3', 'mon.creaturegnasher_scarred'];
const PROSE = 'Fire crossed the low hall and the dark answered with claws; Alaric held his ground and drew breath for the next cast.';
const FREE = 'I catch my breath and look over what is left of them.';
const SAID = ['Arcane light rolled over the reeds; a gnasher thrashed and went still while Sera loosed and Dann pressed in, mail flashing wet.',
    'The light came again, a second telling: the lizards writhed in the shallows and Alaric stood firm on the bank.',
    'The last gnasher sank into the churned water and lay still; the millpond quieted, ripples running out against the sluice.'];
let said = 0, emptyComment = false;
const tokens = (msgs) => msgs.reduce((n, m) => n + estimateTokens(String(m.content || '')), 0);

async function probe({ page, idle, seed, shot, check, details, calls }) {
    await page.setViewportSize({ width: 1600, height: 940 });
    const click = (s) => page.locator(s).click();
    const count = (p) => calls.filter((c) => p.test(c.purpose)).length;
    const base = '/scripts/extensions/third-party/avereth-engine/src/';
    const setMode = (mode) => page.evaluate((m) => { const c = SillyTavern.getContext(); c.extensionSettings.avereth.combatNarration = m; c.saveSettingsDebounced(); }, mode);
    const read = () => page.evaluate(async () => {
        const { foldChat, rec } = await import('/scripts/extensions/third-party/avereth-engine/src/host.js');
        const chat = SillyTavern.getContext().chat;
        const { state, errors } = foldChat(chat);
        const u = chat.findLastIndex((m) => m.is_user);
        const r = rec(chat[u]);
        const foes = Object.values(state.encounter?.combatants || {}).filter((c) => c.side === 'hostile').map((c) => [c.id, c.current.hp]);
        return { n: chat.length, errors: errors.length, encounter: !!state.encounter, foes, xp: state.entities.pc.sheet.xp, minute: state.clock.minute,
            objects: Object.values(state.objects).map((o) => `${o.id}:${o.qty ?? 1}`).sort().join(','),
            panel: chat.at(-1).extra?.avereth_panel ? String(chat.at(-1).mes) : null, commentFlag: !!chat.at(-1).extra?.avereth_comment,
            local: r?.combat_local || null, cue: r?.combat_cue || null, userHidden: !!chat[u].is_system, events: JSON.stringify(r?.events || []).length,
            extraction: rec(chat.at(-1))?.extraction?.status || null };
    });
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
    const round = async (key, skill, target) => {
        await ready();
        await click(`[data-avs-action="skill:mage.${skill}"]`);
        await page.waitForTimeout(250);
        await click(`[data-avs-figure="${target}"]`);
        await page.waitForTimeout(250);
        await page.selectOption('#avereth-action-mode', 'hud_roleplay');
        const n0 = count(/^narrator$/), x0 = count(/^extract/), k0 = count(/^comment$/), c0 = calls.length, len = await page.evaluate(() => SillyTavern.getContext().chat.length);
        const t0 = Date.now();
        await click('#avereth-action-send');
        await page.waitForFunction((i) => SillyTavern.getContext().chat[i]?.extra?.avereth?.events?.some((e) => e.t === 'outcome.recorded'), len);
        const booked = Date.now() - t0;
        await page.locator('#avs-motion .ac-results').first().waitFor({ timeout: 15000 });
        const film = Date.now() - t0;
        // the answer of the round: a System panel (local) or a reply (told)
        await page.waitForFunction((i) => SillyTavern.getContext().chat.length > i + 1, len, { timeout: 30000 });
        const answered = Date.now() - t0;
        await shot(`k3-${key}-film`);
        await idle();
        const idleMs = Date.now() - t0;
        await waitWorld();
        if (await page.locator('#avs-motion [data-ac-skip]').isVisible()) await click('#avs-motion [data-ac-skip]');
        await page.waitForTimeout(300);
        const s = await read();
        const comment = calls.filter((c) => c.purpose === 'comment').slice(k0);
        const narr = calls.filter((c) => c.purpose === 'narrator').slice(n0);
        details[key] = { ...s, ms: { booked, film, answered, idle: idleMs }, narrator: narr.length, extract: count(/^extract/) - x0, comment: comment.length, all: calls.length - c0,
            commentTokens: comment.map((c) => tokens(c.messages)), commentMaxTokens: comment.map((c) => c.maxTokens), commentTemp: comment.map((c) => c.temperature),
            narratorTokens: narr.map((c) => tokens(c.messages)), commentFacts: comment[0] ? String(comment[0].messages.at(-1).content) : null,
            colour: (narr.map((c) => c.messages.map((m) => String(m.content)).join('\n')).join('\n').match(/LAST COMMENTARY THE PLAYER READ[^\n]*/) || [null])[0] };
        await shot(`k3-${key}-after`);
        return details[key];
    };
    const panelState = () => page.evaluate(async (b) => {
        const { rec, messageEvents, lastToldIndex } = await import(b + 'host.js');
        const { untoldRounds, combatSinceBlock } = await import(b + 'v4/combat_director.js');
        const chat = SillyTavern.getContext().chat;
        const u = chat.findLastIndex((m) => m.is_user);
        return { n: chat.length, userHidden: !!chat[u].is_system, events: JSON.stringify(messageEvents(chat[u])), comment: rec(chat[u])?.combat_local?.comment?.text || null,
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
        const before = await panelState(), c0 = calls.length, k0 = count(/^comment$/);
        await page.evaluate(() => document.querySelector('#option_regenerate').click());
        for (let i = 0; i < 100 && count(/^comment$/) === k0; i++) await page.waitForTimeout(100);
        await page.waitForTimeout(500);
        await idle();
        const after = await panelState();
        details[key] = { calls: calls.slice(c0).map((c) => c.purpose), before: before.comment, after: after.comment, panelAfter: after.panel.slice(0, 160), n: [before.n, after.n] };
        return calls.slice(c0).every((c) => c.purpose === 'comment') && count(/^comment$/) - k0 === 1 && before.events === after.events && before.n === after.n
            && after.comment && after.comment !== before.comment && after.panel.startsWith(`*${after.comment}*`) && after.panelFlag;
    };
    const say = async (key, text) => {
        const n0 = count(/^narrator$/);
        await page.locator('#send_textarea').fill(text);
        await click('#send_but');
        for (let i = 0; i < 150 && count(/^narrator$/) === n0; i++) await page.waitForTimeout(100);
        await idle();
        await waitWorld();
        await page.waitForTimeout(300);
        const narr = calls.filter((c) => c.purpose === 'narrator').slice(n0);
        const prompt = narr.map((c) => c.messages.map((m) => String(m.content)).join('\n')).join('\n');
        details[key] = { ...(await read()), narrator: narr.length, narratorTokens: narr.map((c) => tokens(c.messages)),
            colour: (prompt.match(/LAST COMMENTARY THE PLAYER READ[^\n]*/) || [null])[0], since: /COMBAT SINCE THE LAST REPLY/.test(prompt),
            panelsInHistory: (prompt.match(/\[SYSTEM \/\/ COMBAT — local round/g) || []).length, commentInHistory: SAID.some((x) => prompt.includes(x.slice(0, 40)) && !(prompt.match(/LAST COMMENTARY THE PLAYER READ[^\n]*/) || [''])[0].includes(x.slice(0, 40))) };
        return details[key];
    };
    const alive = async () => { const s = await read(); return s.foes.length ? s.foes.filter(([, hp]) => hp > 0).map(([id]) => id) : GNASHERS; };

    // ---------------------------------------------------------------- commentary: s09, four gnashers with Dann and Sera
    await setMode('commentary');
    await seed(structuredClone(SC.s09_party.chat.slice(0, 31)));
    const c1 = await round('commentary-r1', 'arcane_wave', (await alive())[0]);
    check.commentOneCall = c1.all === 1 && c1.comment === 1 && c1.narrator === 0 && c1.extract === 0;
    check.commentLocalBooked = !!c1.local && c1.userHidden && c1.errors === 0 && c1.local.voice === 'comment' && c1.local.comment?.text === SAID[0];
    check.commentAbovePanel = (c1.panel || '').startsWith(`*${SAID[0]}*\n\n\`\`\`\n[SYSTEM // COMBAT — local round, short commentary]`) && c1.commentFlag;
    check.commentCompact = c1.commentTokens[0] > 200 && c1.commentTokens[0] < 800 && c1.commentMaxTokens[0] === 220 && c1.commentTemp[0] === 0.8;
    check.commentFactsOnly = !!c1.commentFacts && !/CONTRACT|MEMORY|RULES|Guild|quest/i.test(c1.commentFacts.replace(/contract board/g, '')) && /\nWHAT HAPPENED, IN ORDER:\n1\. /.test(c1.commentFacts);
    // the film starts before the commentary is back: the commentary runs beside it
    check.commentBesideFilm = c1.ms.film < c1.ms.answered;
    check.commentReload = await reloadPending('commentary-reload');
    check.commentRegenerate = await regenerate('commentary-regenerate');
    const c2 = await round('commentary-r2', 'arcane_wave', (await alive())[0]);
    check.commentEnd = !c2.encounter && c2.comment === 1 && c2.narrator === 0 && c2.extract === 0 && /COMBAT END/.test(c2.panel || '') && !!c2.local?.comment?.text;
    const told = await say('commentary-told-after', FREE);
    // GPT review: the narrator gets the booked steps alone; no commentary reaches it (none founds a fact of the world)
    check.commentNotToNarrator = told.narrator === 1 && told.since && !told.colour && !told.commentInHistory;
    check.commentNotInHistory = told.panelsInHistory === 0 && !told.commentInHistory;

    // ---------------------------------------------------------------- fail-soft: an empty commentary
    emptyComment = true;
    await seed(structuredClone(SC.s09_party.chat.slice(0, 31)));
    const f1 = await round('commentary-empty', 'arcane_wave', (await alive())[0]);
    emptyComment = false;
    check.commentFailSoft = f1.comment === 1 && !!f1.local && f1.local.comment?.error === 'empty' && (f1.panel || '').startsWith('```\n[SYSTEM // COMBAT — local round, no narration]') && !f1.commentFlag && f1.errors === 0;

    // ---------------------------------------------------------------- adaptive: s07, the Ossuary Lord with Ossen
    await setMode('adaptive');
    await seed(structuredClone(SC.s07_kampf.chat.slice(0, 75)));
    const a1 = await round('adaptive-s07-r1', 'flame_lance', BOSS);
    check.adaptiveQuietRound = a1.all === 0 && !!a1.local && !a1.local.voice && a1.errors === 0;
    const a2 = await round('adaptive-s07-r2', 'flame_lance', BOSS);
    check.adaptiveBossTold = a2.narrator === 1 && a2.extract >= 1 && a2.comment === 0 && a2.cue?.reason === 'social' && a2.cue.beats.some((b) => b.beat === 'champion' && b.weight === 'social');
    // ---------------------------------------------------------------- adaptive: s09, the last lizard and the end
    await seed(structuredClone(SC.s09_party.chat.slice(0, 31)));
    said = 0;
    const b1 = await round('adaptive-s09-r1', 'arcane_wave', (await alive())[0]);
    check.adaptiveLastCommented = b1.comment === 1 && b1.narrator === 0 && b1.local?.beats?.some((b) => b.beat === 'last');
    const b2 = await round('adaptive-s09-r2', 'arcane_wave', (await alive())[0]);
    check.adaptiveEndTold = b2.narrator === 1 && b2.comment === 0 && !b2.encounter && b2.cue?.reason === 'social' && !b2.colour;
    details.sizes = { comment: [...c1.commentTokens, ...c2.commentTokens, ...b1.commentTokens], narrator: [...told.narratorTokens, ...a2.narratorTokens, ...b2.narratorTokens] };
    assert.ok(true);
}
probe.answer = (call) => (call.purpose === 'comment' ? (emptyComment ? '' : SAID[Math.min(said++, SAID.length - 1)])
    : call.purpose === 'narrator' ? PROSE : /^extract/.test(call.purpose) ? '{"type":"nothing"}' : call.purpose === 'plan' ? JSON.stringify({ commands: [] }) : undefined);

await runPlaytest(probe);
