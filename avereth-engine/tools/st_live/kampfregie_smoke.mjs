// Kampfregie (.303, Fachplan 12 P6): the targeted mode kampfregie of tools/st_live/isolated.mjs, in a marked sandbox
// with mock replies only:
//   npm run smoke:st:isolated -- --mode kampfregie
// Real stage clicks, the real host path (interceptor, panels path, save, reload) and the mock provider of run_c.mjs, as a
// journey of the stage mode (stage_smoke.mjs PROBES):
//   adaptive    s07 boss fight with Ossen: round 1 local and quiet (no model call of any purpose, the compact receipt);
//               save + reload while it is untold (T5); ST's Regenerate on its panel posts it again, Continue and Swipe on
//               it ask nothing and book nothing (T6); round 2 told by its beat (the boss badly hurt, beside a companion)
//               with "COMBAT SINCE THE LAST REPLY"; round 3 told (the end, the fight's time booked once); save + reload;
//               Regenerate on the told end books nothing twice
//   asked       adaptive with "Runde erzählen": that round told, the next one by its own beat only
//   mechanical  s09 party fight: every round local up to its end (the end receipt, the fight's time booked); save +
//               reload; Regenerate on the end panel; a free-text told turn: the untold end in "COMBAT SINCE THE LAST
//               REPLY", the extractor told what the engine granted (the fight end's snapshot), the reply's report of
//               that loot refused (CS-08: no new stack); then T3: a native edit of a local round's hidden input is
//               refused as a changed booked HUD input (out of the fold while it differs, nothing booked again; restored:
//               the same state), deleting the round leaves no booking
//   narrated    s07 round 1 told (the product path), Regenerate on it, save + reload
// The rounds count the story's own narration (story below) and list every other call they caused (details.*.others):
// the told end of the boss fight is one narration; the earlier probe's other two "narrator" calls were the skill naming
// of the level gained by the boss's XP ("Name new fantasy Skills ...", a prompt the mock does not know).
import assert from 'node:assert/strict';
import fs from 'node:fs';
import zlib from 'node:zlib';

const SC = JSON.parse(zlib.gunzipSync(fs.readFileSync(new URL('../../tests/ui/fixtures/scenarios.json.gz', import.meta.url)))).scenarios;
const BOSS = 'mon.old_crown_catacombs_c1_l2_e2';
const GNASHERS = ['mon.creaturegnashers_small_1', 'mon.creaturegnashers_small_2', 'mon.creaturegnashers_small_3', 'mon.creaturegnasher_scarred'];
const PROSE = 'Fire crossed the low hall and the dark answered with claws; Alaric held his ground and drew breath for the next cast.';
const FREE = 'I catch my breath and look over what is left of them.';
let X_LINES = null; // what the scripted extractor reports on the next reply (null: nothing)

// P6: the story's own narration is a request with the engine's context and no host follow-up head. The mock files every
// prompt it does not know under "narrator", the host's follow-ups after a told reply too (src/host.js REPORT_REQUEST_HEAD,
// ATTACKERS_REQUEST_HEAD, PLACE_REQUEST_HEAD): the earlier probe's three "narrator" calls of a told end round
const FOLLOW_UP = /\[AVERETH ENGINE — [A-Z ]+ REQUEST\]/;
export const story = (c) => c.purpose === 'narrator' && c.messages.some((m) => String(m.content).includes('[AVERETH ENGINE — authoritative game state'))
    && !c.messages.some((m) => FOLLOW_UP.test(String(m.content)));

export async function probe({ page, idle, seed, shot, check, details, calls }) {
    await page.setViewportSize({ width: 1600, height: 940 });
    const click = (s) => page.locator(s).click();
    const count = (p) => calls.filter((c) => p.test(c.purpose)).length;
    const told = () => calls.filter(story).length;
    const others = (c0) => calls.slice(c0).filter((c) => !story(c) && !/^(extract|plan|comment)/.test(c.purpose)).map((c) => `${c.purpose}: ${String(c.messages[0]?.content || '').slice(0, 70)}`);
    const base = '/scripts/extensions/third-party/avereth-engine/src/';
    const setMode = (mode) => page.evaluate((m) => { const c = SillyTavern.getContext(); c.extensionSettings.avereth.combatNarration = m; c.saveSettingsDebounced(); }, mode);
    const read = () => page.evaluate(async () => {
        const base = '/scripts/extensions/third-party/avereth-engine/src/';
        const { foldChat, rec } = await import(base + 'host.js');
        const chat = SillyTavern.getContext().chat;
        const { state, errors } = foldChat(chat);
        const u = chat.findLastIndex((m) => m.is_user);
        const r = rec(chat[u]);
        const foes = Object.values(state.encounter?.combatants || {}).filter((c) => c.side === 'hostile').map((c) => [c.id, c.current.hp]);
        return { n: chat.length, u, errors: errors.length, encounter: !!state.encounter, round: state.encounter?.round ?? null, foes, xp: state.entities.pc.sheet.xp, level: state.entities.pc.sheet.level,
            objects: Object.values(state.objects).map((o) => `${o.id}:${o.qty ?? 1}`).sort().join(','), minute: state.clock.minute,
            panel: chat.at(-1).extra?.avereth_panel ? String(chat.at(-1).mes) : null, reason: r?.combat_cue?.reason || r?.combat_local?.reason || null,
            combatTime: (r?.events || []).filter((e) => e.t === 'time.advanced' && e.d?.why === 'combat').map((e) => e.d.minutes),
            rejected: (rec(chat.at(-1))?.rejected || []).map((x) => x.rule || null),
            local: r?.combat_local || null, beats: (r?.combat_cue?.beats || []).map((b) => b.id), userHidden: !!chat[u].is_system,
            after: chat.slice(u + 1).map((m) => ({ system: !!m.is_system, panel: !!m.extra?.avereth_panel, head: String(m.mes).slice(0, 90) })),
            extraction: rec(chat.at(-1))?.extraction?.status || null };
    });
    // the mechanical state the probes compare (what a booking would change)
    const keep = (x) => JSON.stringify({ errors: x.errors, encounter: x.encounter, round: x.round, foes: x.foes, xp: x.xp, level: x.level, objects: x.objects, minute: x.minute });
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
    const round = async (key, skill, target, { ask = false, draftShot = false } = {}) => {
        await ready();
        await click(`[data-avs-action="skill:mage.${skill}"]`);
        await page.waitForTimeout(250);
        await click(`[data-avs-figure="${target}"]`);
        await page.waitForTimeout(250);
        await page.selectOption('#avereth-action-mode', 'hud_roleplay');
        const askVisible = await page.locator('#avereth-action-narrate-row').isVisible();
        if (ask) await page.locator('#avereth-action-narrate').check();
        if (draftShot) await shot(`kr-${key}-draft`);
        const n0 = told(), x0 = count(/^extract/), c0 = calls.length, len = await page.evaluate(() => SillyTavern.getContext().chat.length);
        const t0 = Date.now();
        await click('#avereth-action-send');
        await page.waitForFunction((i) => SillyTavern.getContext().chat[i]?.extra?.avereth?.events?.some((e) => e.t === 'outcome.recorded'), len);
        const booked = Date.now() - t0;
        await page.locator('#avs-motion .ac-results').first().waitFor({ timeout: 15000 });
        const film = Date.now() - t0;
        await shot(`kr-${key}-film`);
        await idle();
        const idleMs = Date.now() - t0;
        await waitWorld();
        const world = Date.now() - t0;
        if (await page.locator('#avs-motion [data-ac-skip]').isVisible()) await click('#avs-motion [data-ac-skip]');
        await page.waitForTimeout(300);
        const s = await read();
        const prompt = calls.slice(c0).filter(story).map((c) => c.messages.map((m) => String(m.content)).join('\n')).join('\n');
        details[key] = { ...s, askVisible, ms: { booked, film, idle: idleMs, world }, narrator: told() - n0, extract: count(/^extract/) - x0, all: calls.length - c0, others: others(c0),
            since: /COMBAT SINCE THE LAST REPLY/.test(prompt), beatLine: (prompt.match(/COMBAT BEAT[^\n]*/) || [null])[0], sinceBlock: (prompt.match(/COMBAT SINCE THE LAST REPLY[\s\S]*?(?=\n\n|\nRESOLVED|$)/) || [null])[0],
            length: (prompt.match(/LENGTH \(a told moment[^\n]*/) || [null])[0] };
        await shot(`kr-${key}-after`);
        return details[key];
    };
    const reload = async (key) => {
        const before = await read();
        await page.evaluate(async () => { const c = SillyTavern.getContext(); await c.saveChat(); await c.reloadCurrentChat(); });
        await idle();
        const after = await read();
        details[key] = { before: before.n, after: after.n, errors: after.errors };
        return before.n === after.n && after.errors === 0 && keep(before) === keep(after);
    };
    // what a local round leaves in the chat: the hidden player message, its record, its panel, the untold block
    const untold = () => page.evaluate(async (b) => {
        const { rec, messageEvents, lastToldIndex } = await import(b + 'host.js');
        const { untoldRounds, combatSinceBlock } = await import(b + 'v4/combat_director.js');
        const chat = SillyTavern.getContext().chat;
        const u = chat.findLastIndex((m) => m.is_user);
        return { n: chat.length, userHidden: !!chat[u].is_system, local: JSON.stringify(rec(chat[u])?.combat_local || null),
            panel: String(chat.at(-1).mes), panelFlag: !!chat.at(-1).extra?.avereth_panel,
            block: combatSinceBlock(untoldRounds(chat, lastToldIndex(chat, chat.length), chat.length, rec, messageEvents)) };
    }, base);
    const reloadPending = async (key) => {
        const before = await untold();
        await page.evaluate(async () => { const c = SillyTavern.getContext(); await c.saveChat(); await c.reloadCurrentChat(); });
        await idle();
        const after = await untold();
        details[key] = { before, after };
        return !!before.block && before.local !== 'null' && JSON.stringify(before) === JSON.stringify(after);
    };
    // ST's Regenerate on a local round's panel: ST deletes the panel first; the engine posts it again
    const regenerate = async (key) => {
        const before = await untold(), c0 = calls.length;
        await page.evaluate(() => document.querySelector('#option_regenerate').click());
        await page.waitForTimeout(1500);
        await idle();
        const after = await untold();
        details[key] = { before: { n: before.n, panel: before.panel.slice(0, 90) }, after: { n: after.n, panel: after.panel.slice(0, 90), panelFlag: after.panelFlag }, calls: calls.length - c0 };
        return calls.length === c0 && JSON.stringify(before) === JSON.stringify(after);
    };
    // T6: Continue and Swipe on a local round's panel ask nothing and book nothing (the panel stays as it is). ST offers
    // no swipe on a System message: then that is what the details say
    const continueAndSwipe = async (key) => {
        const before = await untold(), state0 = await read(), c0 = calls.length;
        await page.evaluate(() => document.querySelector('#option_continue').click());
        await page.waitForTimeout(1500);
        await idle();
        const continued = await untold();
        const swipe = page.locator('#chat .last_mes .swipe_right');
        const offered = await swipe.isVisible().catch(() => false);
        if (offered) { await swipe.click(); await page.waitForTimeout(1500); await idle(); }
        const swiped = await untold(), state1 = await read();
        details[key] = { calls: calls.slice(c0).map((c) => c.purpose), swipeOffered: offered, n: [before.n, continued.n, swiped.n] };
        return calls.length === c0 && JSON.stringify(before) === JSON.stringify(continued) && JSON.stringify(before) === JSON.stringify(swiped) && keep(state0) === keep(state1);
    };
    // ST's Regenerate on a told reply: the narrator is asked again; the turn's booking stays as it was (nothing twice)
    const regenerateTold = async (key) => {
        const before = await read(), n0 = told();
        await page.evaluate(() => document.querySelector('#option_regenerate').click());
        for (let i = 0; i < 100 && told() === n0; i++) await page.waitForTimeout(100);
        await idle();
        await waitWorld();
        await page.waitForTimeout(300);
        const after = await read();
        details[key] = { narrator: told() - n0, before: keep(before), after: keep(after) };
        return told() - n0 === 1 && keep(before) === keep(after) && before.n === after.n && after.errors === 0;
    };
    // a free-text told turn (the planner answers with no commands: talk and looking around)
    const say = async (key, text) => {
        const n0 = told(), x0 = calls.filter((c) => /^extract/.test(c.purpose)).length;
        await page.locator('#send_textarea').fill(text);
        await click('#send_but');
        for (let i = 0; i < 150 && told() === n0; i++) await page.waitForTimeout(100);
        await idle();
        await waitWorld();
        await page.waitForTimeout(300);
        const s = await read();
        const prompt = calls.filter(story).slice(n0).map((c) => c.messages.map((m) => String(m.content)).join('\n')).join('\n');
        const xPrompt = calls.filter((c) => /^extract/.test(c.purpose)).slice(x0).map((c) => c.messages.map((m) => String(m.content)).join('\n')).join('\n');
        details[key] = { ...s, narrator: told() - n0, sinceBlock: (prompt.match(/COMBAT SINCE THE LAST REPLY[\s\S]*?(?=\n\n|\nRESOLVED|$)/) || [null])[0],
            granted: (xPrompt.match(/ENGINE GRANTED THIS TURN OR IN A FIGHT END SINCE THE LAST REPLY[^\n]*/) || [null])[0] };
        return details[key];
    };
    // T3: a native edit of a message (ST's own edit button)
    const editTo = async (i, text) => {
        const row = page.locator(`#chat .mes[mesid="${i}"]`);
        await row.hover();
        await row.locator('.mes_edit').click({ force: true });
        await row.locator('textarea.edit_textarea').fill(text);
        await row.locator('.mes_edit_done').click({ force: true });
        await page.waitForFunction(({ i, t }) => SillyTavern.getContext().chat[i]?.mes === t, { i, t: text }, { timeout: 15000 });
        await idle();
    };
    const inputOf = (i) => page.evaluate(async ({ b, i }) => {
        const { rec, messageEvents } = await import(b + 'host.js');
        const m = SillyTavern.getContext().chat[i];
        return { mes: m.mes, hidden: !!m.is_system, protectedEdit: m.avereth_protected_edit || null, unplayed: !!m.avereth_unplayed, events: JSON.stringify(messageEvents(m)),
            record: JSON.stringify(rec(m)?.events || []), local: JSON.stringify(rec(m)?.combat_local || null) };
    }, { b: base, i });

    // ---------------------------------------------------------------- adaptive: s07, the Ossuary Lord with Ossen
    await setMode('adaptive');
    await seed(structuredClone(SC.s07_kampf.chat.slice(0, 75)));
    const h1 = await round('adaptive-r1', 'flame_lance', BOSS, { draftShot: true });
    check.adaptiveAskOffered = h1.askVisible;
    check.adaptiveQuietLocalNoModel = h1.all === 0 && !!h1.local && !h1.local.voice && h1.userHidden && h1.after.length === 1 && h1.after[0].panel && /COMBAT — local round, no narration/.test(h1.after[0].head);
    check.adaptiveLocalBooked = h1.encounter && h1.errors === 0;
    const lines = (h1.panel || '').split('\n').filter((l) => !l.startsWith('```'));
    check.adaptiveReceiptCompact = lines.length <= 8 && lines.at(-1) === 'Every step: the stage, Zugbilanz.' && !/Initiative/.test(h1.panel || '') && /^R\d+: Alaric Flame Lance -> Ossuary Lord/m.test(h1.panel || '');
    check.adaptiveReloadUntold = await reloadPending('adaptive-reload-untold');
    check.adaptiveRegenerateKeepsPanel = await regenerate('adaptive-regenerate');
    check.adaptiveContinueSwipeAskNothing = await continueAndSwipe('adaptive-continue-swipe');
    const h2 = await round('adaptive-r2', 'flame_lance', BOSS);
    check.adaptiveBeatTold = h2.narrator === 1 && h2.extract >= 1 && !h2.local && h2.reason === 'social' && h2.beats.some((b) => b.startsWith('champion'));
    check.adaptivePromptCarriesUntold = h2.since && /^- R1: .*Alaric Flame Lance -> Ossuary Lord/m.test(h2.sinceBlock || '') && /Ossuary Lord \(boss\) is badly hurt/.test(h2.beatLine || '');
    check.adaptiveLengthGuide = /about 80–120 words is the guide, not a limit/.test(h2.length || '');
    const h3 = await round('adaptive-r3', 'flame_lance', BOSS);
    // P6: the told end is one narration (the mock's other calls of the turn are listed in details, never counted as one)
    check.adaptiveEndToldOnce = h3.narrator === 1 && h3.extract >= 1 && !h3.encounter && h3.errors === 0 && !h3.since;
    check.adaptiveEndTime = h3.combatTime.length === 1 && h3.combatTime[0] >= 1;
    check.adaptiveReload = await reload('adaptive-reload');
    check.adaptiveRegenerateTold = await regenerateTold('adaptive-regenerate-end');

    // ---------------------------------------------------------------- adaptive, "Runde erzählen" asked for: told
    await seed(structuredClone(SC.s07_kampf.chat.slice(0, 75)));
    const a1 = await round('asked-r1', 'flame_lance', BOSS, { ask: true });
    check.askTold = a1.narrator === 1 && !a1.local;
    const a2 = await round('asked-r2', 'flame_lance', BOSS);
    check.askNotSticky = a2.narrator === 1 && !a2.local && a2.beats.some((b) => b.startsWith('champion')) && !a2.since;

    // ---------------------------------------------------------------- mechanical: s09, four gnashers with Dann and Sera
    await setMode('mechanical');
    await seed(structuredClone(SC.s09_party.chat.slice(0, 31)));
    const mech = [];
    for (let i = 0; i < 5; i++) {
        const state = await read();
        if (i > 0 && !state.encounter) break;
        const alive = state.foes.length ? state.foes.filter(([, hp]) => hp > 0).map(([id]) => id) : GNASHERS;
        mech.push(await round(`mechanical-r${i + 1}`, 'arcane_wave', alive[0]));
    }
    check.mechanicalNoModel = mech.every((r) => r.all === 0 && r.local);
    const end = mech.at(-1);
    check.mechanicalEndLocal = !end.encounter && end.errors === 0 && /COMBAT END/.test(end.panel || '');
    check.mechanicalEndReceipt = /^Fight time: \d+ min \(\d+ rounds?\)$/m.test(end.panel || '') && (end.panel || '').split('\n').filter((l) => /^LOOT:/.test(l)).length <= 1
        && end.combatTime.length === 1 && end.local?.minutes === end.combatTime[0];
    check.mechanicalReload = await reloadPending('mechanical-reload');
    check.mechanicalRegenerateEndPanel = await regenerate('mechanical-regenerate-end');
    // CS-08 in the host: the next told reply tells the loot again; the extractor was told, the firewall refuses it
    const grants = end.local?.grants || [];
    const names = grants.map((g) => g.name).filter(Boolean);
    X_LINES = names.map((name) => JSON.stringify({ type: 'object', name, qty: 3 })).join('\n') || null;
    const objectsBefore = (await read()).objects;
    const after = await say('mechanical-told-after', FREE);
    X_LINES = null;
    check.mechanicalGrantSnapshot = grants.length > 0 && grants.every((g) => g.id && g.name && g.qty >= 1);
    check.mechanicalUntoldEndTold = after.narrator === 1 && /The fight ENDED in these rounds \(no reply has told its end\)/.test(after.sinceBlock || '') && /LOOT \(automatic at the fight's end, already in his pack[^\n]*no new find\)/.test(after.sinceBlock || '');
    check.mechanicalGrantsNamedToExtractor = names.length > 0 && names.every((n) => (after.granted || '').includes(n));
    check.mechanicalNoDuplicateLoot = after.objects === objectsBefore && after.rejected.filter((r) => r === 'engine_booked').length === names.length;
    check.mechanicalToldReload = await reload('mechanical-told-reload');

    // ---------------------------------------------------------------- T3: edit and deletion of a local round's input
    await seed(structuredClone(SC.s09_party.chat.slice(0, 31)));
    const pre = await read();
    const e1 = await round('edit-r1', 'arcane_wave', GNASHERS[0]);
    const input0 = await inputOf(e1.u), state0 = await read();
    let c0 = calls.length;
    await editTo(e1.u, `${input0.mes} And I draw my blade.`);
    const edited = await inputOf(e1.u), stateEdited = await read();
    // the product path of a booked HUD input (as hud_matrix_smoke.mjs): refused and shown, the input out of the fold
    // while it differs (nothing of the round stays booked), its record kept, nothing asked or booked again
    check.editOfLocalInputRefused = /Booked HUD input changed/.test(edited.protectedEdit || '') && edited.unplayed && edited.record === input0.record && edited.local === input0.local
        // while the edit stands, the fold stops before the changed input and reports it (one invalid input): the state before it
        && calls.length === c0 && stateEdited.errors === 1 && keep({ ...stateEdited, errors: pre.errors }) === keep(pre);
    await editTo(e1.u, input0.mes);
    const restored = await inputOf(e1.u), stateRestored = await read();
    check.editRestoredSameState = restored.events === input0.events && keep(stateRestored) === keep(state0) && calls.length === c0;
    // deleting the round (its panel, then its input) leaves the state as it was before it: nothing of it stays booked
    c0 = calls.length;
    await page.evaluate(async () => { const c = SillyTavern.getContext(); await c.deleteLastMessage(); await c.deleteLastMessage(); await c.saveChat(); });
    await idle();
    const deleted = await read();
    details['edit-delete'] = { input0: { ...input0, events: input0.events.length, record: input0.record.length }, edited: { ...edited, events: edited.events.length, record: edited.record.length },
        pre: keep(pre), round: keep(state0), whileEdited: keep(stateEdited), restored: keep(stateRestored), deleted: keep(deleted), n: [state0.n, deleted.n], calls: calls.slice(c0).map((c) => c.purpose) };
    check.deleteLocalRoundNoResidue = deleted.n === pre.n && keep(deleted) === keep(pre) && calls.length === c0;
    check.deleteReload = await reload('edit-delete-reload');

    // ---------------------------------------------------------------- narrated (product path) for comparison
    await setMode('narrated');
    await seed(structuredClone(SC.s07_kampf.chat.slice(0, 75)));
    const n1 = await round('narrated-r1', 'flame_lance', BOSS);
    check.narratedAsProduct = n1.narrator === 1 && n1.extract >= 1 && !n1.local && !n1.since && n1.length === null && n1.combatTime.length === 0 && !n1.askVisible;
    check.narratedRegenerateTold = await regenerateTold('narrated-regenerate');
    check.narratedReload = await reload('narrated-reload');
    assert.ok(true);
}
probe.answer = (call) => (call.purpose === 'narrator' ? PROSE : /^extract/.test(call.purpose) ? (X_LINES ?? '{"type":"nothing"}') : call.purpose === 'plan' ? JSON.stringify({ commands: [] }) : undefined);
