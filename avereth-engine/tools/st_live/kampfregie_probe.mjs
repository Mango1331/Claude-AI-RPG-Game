// Kampfregie (Forschung "Hybride Kampfarchitektur", experiment/hybrid-combat-architecture): an isolated ST probe with
// mock replies. Marked sandbox only (runPlaytest checks marker, pins, lock and ports):
//   AVERETH_ST_DIR=/tmp/avereth-st-sandbox/SillyTavern node tools/st_live/kampfregie_probe.mjs
// Real stage clicks, the real host path (interceptor, panels path, save, reload) and the mock provider of run_c.mjs:
//   hybrid     s07 boss fight: round 1 local (no model call of any purpose, panel + stage film); save + reload while it
//              is untold (hidden player message, record, panel and the untold block unchanged); ST's Regenerate on its
//              panel (the panel comes back, nothing is asked or booked again); round 2 told with "COMBAT SINCE THE LAST
//              REPLY" and the beat, round 3 told (the end), save + reload
//   mechanical s09 party fight: every round local up to its end, save + reload
//   narrated   s07 round 1 told (the product path) for comparison
// Second stage (GPT counter-review): all four modes with save, reload and Regenerate:
//   hybrid        the compact receipt (no Initiative, "Every step: the stage, Zugbilanz."), the length guide in the told
//                 beat, Regenerate on the told end (nothing booked twice: foes, XP, objects, clock)
//   hybrid_strict s07 with Ossen: told by its scope (companions), save + reload, Regenerate on the told reply
//   mechanical    the end receipt (COMBAT END, LOOT on one line, Fight time), the fight's time booked, Regenerate on the
//                 end panel; then a free-text told turn: the untold end in "COMBAT SINCE THE LAST REPLY", the extractor
//                 told what the engine granted, and the reply's report of that loot refused (CS-08: no new stack)
//   narrated      Regenerate on the told round, save + reload
// Times are wall times of this sandbox with an instant mock: they show the local path's own cost, not a model's.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import zlib from 'node:zlib';
import { runPlaytest } from './stage_smoke.mjs';

const SC = JSON.parse(zlib.gunzipSync(fs.readFileSync(new URL('../../tests/ui/fixtures/scenarios.json.gz', import.meta.url)))).scenarios;
const BOSS = 'mon.old_crown_catacombs_c1_l2_e2';
const GNASHERS = ['mon.creaturegnashers_small_1', 'mon.creaturegnashers_small_2', 'mon.creaturegnashers_small_3', 'mon.creaturegnasher_scarred'];
const PROSE = 'Fire crossed the low hall and the dark answered with claws; Alaric held his ground and drew breath for the next cast.';
const FREE = 'I catch my breath and look over what is left of them.';
let X_LINES = null; // what the scripted extractor reports on the next reply (null: nothing)

async function probe({ page, idle, seed, shot, check, details, calls }) {
    await page.setViewportSize({ width: 1600, height: 940 });
    const click = (s) => page.locator(s).click();
    const count = (p) => calls.filter((c) => p.test(c.purpose)).length;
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
        return { n: chat.length, errors: errors.length, encounter: !!state.encounter, round: state.encounter?.round ?? null, foes, xp: state.entities.pc.sheet.xp,
            objects: Object.values(state.objects).map((o) => `${o.id}:${o.qty ?? 1}`).sort().join(','), minute: state.clock.minute,
            panel: chat.at(-1).extra?.avereth_panel ? String(chat.at(-1).mes) : null, reason: r?.combat_cue?.reason || r?.combat_local?.reason || null,
            combatTime: (r?.events || []).filter((e) => e.t === 'time.advanced' && e.d?.why === 'combat').map((e) => e.d.minutes),
            rejected: (rec(chat.at(-1))?.rejected || []).map((x) => x.rule || null),
            local: r?.combat_local || null, beats: (r?.combat_cue?.beats || []).map((b) => b.id), userHidden: !!chat[u].is_system,
            after: chat.slice(u + 1).map((m) => ({ system: !!m.is_system, panel: !!m.extra?.avereth_panel, head: String(m.mes).slice(0, 90) })),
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
        const n0 = count(/^narrator$/), x0 = count(/^extract/), c0 = calls.length, len = await page.evaluate(() => SillyTavern.getContext().chat.length);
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
        const prompt = calls.filter((c) => c.purpose === 'narrator').slice(n0).map((c) => c.messages.map((m) => String(m.content)).join('\n')).join('\n');
        details[key] = { ...s, askVisible, ms: { booked, film, idle: idleMs, world }, narrator: count(/^narrator$/) - n0, extract: count(/^extract/) - x0, all: calls.length - c0,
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
        return before.n === after.n && after.errors === 0 && JSON.stringify(before.foes) === JSON.stringify(after.foes);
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
    // ST's Regenerate on a told reply: the narrator is asked again; the turn's booking stays as it was (nothing twice)
    const regenerateTold = async (key) => {
        const keep = (x) => JSON.stringify({ n: x.n, errors: x.errors, encounter: x.encounter, foes: x.foes, xp: x.xp, objects: x.objects, minute: x.minute });
        const before = await read(), n0 = count(/^narrator$/);
        await page.evaluate(() => document.querySelector('#option_regenerate').click());
        for (let i = 0; i < 100 && count(/^narrator$/) === n0; i++) await page.waitForTimeout(100);
        await idle();
        await waitWorld();
        await page.waitForTimeout(300);
        const after = await read();
        details[key] = { narrator: count(/^narrator$/) - n0, before: keep(before), after: keep(after) };
        return count(/^narrator$/) - n0 === 1 && keep(before) === keep(after) && after.errors === 0;
    };
    // a free-text told turn (the planner answers with no commands: talk and looking around)
    const say = async (key, text) => {
        const n0 = count(/^narrator$/), x0 = calls.filter((c) => /^extract/.test(c.purpose)).length;
        await page.locator('#send_textarea').fill(text);
        await click('#send_but');
        for (let i = 0; i < 150 && count(/^narrator$/) === n0; i++) await page.waitForTimeout(100);
        await idle();
        await waitWorld();
        await page.waitForTimeout(300);
        const s = await read();
        const prompt = calls.filter((c) => c.purpose === 'narrator').slice(n0).map((c) => c.messages.map((m) => String(m.content)).join('\n')).join('\n');
        const xPrompt = calls.filter((c) => /^extract/.test(c.purpose)).slice(x0).map((c) => c.messages.map((m) => String(m.content)).join('\n')).join('\n');
        details[key] = { ...s, narrator: count(/^narrator$/) - n0, sinceBlock: (prompt.match(/COMBAT SINCE THE LAST REPLY[\s\S]*?(?=\n\n|\nRESOLVED|$)/) || [null])[0],
            granted: (xPrompt.match(/ENGINE GRANTED THIS TURN OR IN A FIGHT END SINCE THE LAST REPLY[^\n]*/) || [null])[0] };
        return details[key];
    };
    const grantNames = (ids) => page.evaluate(async ({ b, ids }) => {
        const { foldChat } = await import(b + 'host.js');
        const s = foldChat(SillyTavern.getContext().chat).state;
        return ids.map((id) => s.objects[id]?.name).filter(Boolean);
    }, { b: base, ids });

    // ---------------------------------------------------------------- hybrid: s07, the Ossuary Lord with Ossen
    await setMode('hybrid');
    await seed(structuredClone(SC.s07_kampf.chat.slice(0, 75)));
    const h1 = await round('hybrid-r1', 'flame_lance', BOSS, { draftShot: true });
    check.hybridAskOffered = h1.askVisible;
    check.hybridLocalNoModel = h1.all === 0 && !!h1.local && h1.userHidden && h1.after.length === 1 && h1.after[0].panel && /COMBAT — local round, no narration/.test(h1.after[0].head);
    check.hybridLocalBooked = h1.encounter && h1.errors === 0;
    const lines = (h1.panel || '').split('\n').filter((l) => !l.startsWith('```'));
    check.hybridReceiptCompact = lines.length <= 8 && lines.at(-1) === 'Every step: the stage, Zugbilanz.' && !/Initiative/.test(h1.panel || '') && /^R\d+: Alaric Flame Lance -> Ossuary Lord/m.test(h1.panel || '');
    check.hybridReloadUntold = await reloadPending('hybrid-reload-untold');
    check.hybridRegenerateKeepsPanel = await regenerate('hybrid-regenerate');
    const h2 = await round('hybrid-r2', 'flame_lance', BOSS);
    check.hybridBeatTold = h2.narrator === 1 && h2.extract >= 1 && !h2.local && h2.beats.some((b) => b.startsWith('champion'));
    check.hybridPromptCarriesUntold = h2.since && /Ossuary Lord \(boss\) is badly hurt/.test(h2.beatLine || '');
    check.hybridLengthGuide = /about 80–120 words is the guide, not a limit/.test(h2.length || '');
    const h3 = await round('hybrid-r3', 'flame_lance', BOSS);
    check.hybridEndTold = h3.narrator >= 1 && !h3.encounter && h3.errors === 0 && !h3.since;
    check.hybridEndTime = h3.combatTime.length === 1 && h3.combatTime[0] >= 1;
    check.hybridReload = await reload('hybrid-reload');
    check.hybridRegenerateTold = await regenerateTold('hybrid-regenerate-end');

    // ---------------------------------------------------------------- hybrid_strict: s07, Ossen at his side (the N3 scope)
    await setMode('hybrid_strict');
    await seed(structuredClone(SC.s07_kampf.chat.slice(0, 75)));
    const st1 = await round('strict-r1', 'flame_lance', BOSS);
    check.strictScopeTold = st1.narrator === 1 && st1.extract >= 1 && !st1.local && st1.beats.includes('company') && st1.errors === 0 && st1.length !== null;
    check.strictReload = await reload('strict-reload');
    check.strictRegenerateTold = await regenerateTold('strict-regenerate');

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
    const names = await grantNames(end.local?.grants || []);
    X_LINES = names.map((name) => JSON.stringify({ type: 'object', name, qty: 3 })).join('\n') || null;
    const objectsBefore = (await read()).objects;
    const told = await say('mechanical-told-after', FREE);
    X_LINES = null;
    check.mechanicalUntoldEndTold = told.narrator === 1 && /The fight ENDED in these rounds \(no reply has told its end\)/.test(told.sinceBlock || '') && /LOOT \(automatic at the fight's end, already in his pack[^\n]*no new find\)/.test(told.sinceBlock || '');
    check.mechanicalGrantsNamedToExtractor = names.length > 0 && names.every((n) => (told.granted || '').includes(n));
    check.mechanicalNoDuplicateLoot = told.objects === objectsBefore && told.rejected.filter((r) => r === 'engine_booked').length === names.length;
    check.mechanicalToldReload = await reload('mechanical-told-reload');

    // ---------------------------------------------------------------- hybrid, "Runde erzählen" asked for: told
    await setMode('hybrid');
    await seed(structuredClone(SC.s07_kampf.chat.slice(0, 75)));
    const a1 = await round('hybrid-ask-r1', 'flame_lance', BOSS, { ask: true });
    check.askTold = a1.narrator === 1 && !a1.local;
    const a2 = await round('hybrid-ask-r2', 'flame_lance', BOSS);
    check.askNotSticky = a2.narrator === 1 && !a2.local && a2.beats.some((b) => b.startsWith('champion')) && !a2.since;

    // ---------------------------------------------------------------- narrated (product path) for comparison
    await setMode('narrated');
    await seed(structuredClone(SC.s07_kampf.chat.slice(0, 75)));
    const n1 = await round('narrated-r1', 'flame_lance', BOSS);
    check.narratedAsProduct = n1.narrator === 1 && n1.extract >= 1 && !n1.local && !n1.since && n1.length === null && n1.combatTime.length === 0;
    check.narratedRegenerateTold = await regenerateTold('narrated-regenerate');
    check.narratedReload = await reload('narrated-reload');
    assert.ok(true);
}
probe.answer = (call) => (call.purpose === 'narrator' ? PROSE : /^extract/.test(call.purpose) ? (X_LINES ?? '{"type":"nothing"}') : call.purpose === 'plan' ? JSON.stringify({ commands: [] }) : undefined);

await runPlaytest(probe);
