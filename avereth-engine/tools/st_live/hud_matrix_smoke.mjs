// Mechanikrunde N10 B (ENT-426, Fachplan Naturtest-Mechanikverbesserungen §9.4 item 3, §12.6 package 6): the HUD matrix
// in SillyTavern 1.19.1 (isolated sandbox, mock provider; npm run smoke:st:isolated -- --mode hud_matrix). Every case of
// tools/st_live/hud_matrix_cases.mjs is seeded from the natural test's own chat (its band and awareness added as events
// of the last record) and played as a player plays it: the HUD way with real clicks on the composer, its "Kampf
// beginnen" buttons, the target buttons, the "Nebenaktion" choice, "⇄ Tauschen" and "Aktion senden" (in a fight the
// combat panel's skill and target buttons), through the live runner's driver (tools/st_live/live/driver.mjs act: the same
// code the HUD-capable test player uses); free text typed and sent with SillyTavern's own button; mixed: his words in
// SillyTavern's input, then the clicks and "Auch Handlungen im Text berücksichtigen". The mock provider answers the
// planner (his plan for words; for a bound selection the selection's own commands), the narrator and the extractor.
// Each case is judged by the rule (judge), the ways of one situation must agree, the HUD alone asks no planner.
// Then the counter-checks after the new actions: save and reload, a swipe of the reply and back, a native edit of the
// booked HUD message (refused, nothing booked again) and its restoration, reload again; and the N9 payment card of
// K14-R #16 confirmed through the status bar's own row (pay, pay-no, pay, pay-yes), sold once, reloaded.
// Writes hud_matrix_notes.json next to the run.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { engineAt } from '../replay/replay.mjs';
import { replayTurn } from '../replay/naturtest.mjs';
import { CASES, NUTZER_CASES, seedChat, withFightBand, turnsOf, hudSteps, wordsOf, planOf, observe, judge, groupOf, signature } from './hud_matrix_cases.mjs';
import { hudCommands } from '../../src/action_input.js';
import { deriveCharacter } from '../../src/derived.js';

const ROOT = fileURLToPath(new URL('../../', import.meta.url));
const EXTRACT = '{"scene":"here","expected":{},"deltas":[]}';
let replies = null;
export const hudMatrixResponse = (purpose, request) => (typeof replies?.[purpose] === 'function' ? replies[purpose](request) : replies?.[purpose]);
/** The HUD selection the planner request carries (the host's own line), or null. */
function selectionIn(request) {
    const users = (request.messages || []).filter((m) => m.role === 'user').map((m) => String(m.content)).join('\n');
    const m = /HOST HUD SELECTION \(typed player input, not story\): ([^\n]+)/.exec(users);
    try { return m ? JSON.parse(m[1]) : null; } catch { return null; }
}

export async function hudMatrixSmoke({ page, idle, calls, out, getDriver, setDriver, only = null }) {
    const E = await engineAt(ROOT);
    const { foldChat, rec } = E.host;
    const checks = {}, notes = { cases: {}, groups: {} };
    const created = await page.evaluate(() => structuredClone(SillyTavern.getContext().chat));
    const chatNow = () => page.evaluate(() => structuredClone(SillyTavern.getContext().chat));
    const since = (n) => calls.slice(n).map((c) => c.purpose);
    async function seed(messages) {
        await page.evaluate(async (messages) => {
            const c = SillyTavern.getContext(); c.chat.splice(0, c.chat.length, ...messages);
            delete c.chatMetadata.pending_action_input; await c.saveChat(); await c.reloadCurrentChat();
        }, messages);
        setDriver();
        await idle();
    }
    // a draft or a hint of an earlier case (the composer keeps them per chat) is removed with the composer's own button
    const clearDraft = async () => { const x = page.locator('#avereth-action-clear'); if (await x.isVisible().catch(() => false)) await x.click().catch(() => {}); };
    /** One turn of a case as a player plays it; what it did, read from the chat (observe) like the engine test reads it. */
    async function play(c, sub) {
        await clearDraft();
        const chat = await chatNow();
        const before = foldChat(chat).state;
        const words = wordsOf(sub);
        replies = {
            narrator: 'The moment passes.', extract: EXTRACT,
            plan: (req) => {
                if (c.way === 'free') return JSON.stringify(planOf(sub));
                const sel = selectionIn(req);
                const commands = sel ? hudCommands(sel).map((x) => ({ ...x, quote: words })) : [];
                return JSON.stringify(sel ? { commands, hud_binding: { id: sel.id, decision: 'use', seqs: commands.map((x) => x.seq) } } : { commands });
            },
        };
        const steps = hudSteps(sub);
        const d = c.way === 'free' ? { message: words } : c.way === 'hud' ? { hud: steps } : { message: words, hud: [...steps.slice(0, -1), 'action-mode=hud_free', steps.at(-1)] };
        const n = calls.length;
        const r = await getDriver().act(d);
        await idle();
        const after = await chatNow();
        let o;
        if (after.length > chat.length) {
            const f = foldChat(after);
            o = observe(before, f.state, rec(after[chat.length]));
            const input = after[chat.length]?.extra?.avereth_action_input;
            o.input = input ? { mode: input.mode, kind: input.selection?.kind } : null;
            o.foldErrors = (f.errors || []).length;
        } else {
            const reason = await page.evaluate(() => document.querySelector('#avereth-action-chip span')?.textContent || document.getElementById('avereth-action-status')?.textContent || '');
            // a control the page does not offer (no sprint before a fight) is the driver's own finding; a closed send
            // button says why in its chip or the status line
            o = observe(before, before, null, { sent: false, reason: (/^no control/.test(r.problem || '') ? r.problem : reason) || r.problem || null });
            await clearDraft();
        }
        o.purposes = since(n);
        o.run = { ok: !!r.ok, problem: r.problem || null, steps: (r.steps || []).map((x) => (x.ok ? x.step : `${x.step} ✗ ${x.problem}`)) };
        return o;
    }
    const brief = (o) => ({ sent: o.sent, reason: o.reason, pc: o.pc, stepped: o.stepped, opened: o.opened, ambush: o.ambush, notMade: o.notMade, notStarted: o.notStarted, illegal: o.illegal,
        input: o.input, purposes: o.purposes, run: o.run, foldErrors: o.foldErrors });
    const mechOf = (chat) => { const f = foldChat(chat); const s = f.state;
        return { errors: (f.errors || []).length, positions: s.scene?.positions, encounter: s.encounter ? { round: s.encounter.round, bands: Object.fromEntries(Object.entries(s.encounter.combatants).map(([k, v]) => [k, v.current.band])) } : null,
            pc: { hp: s.entities.pc.sheet.hp, sta: s.entities.pc.sheet.sta, mp: s.entities.pc.sheet.mp, gold: s.entities.pc.sheet.gold }, turn: s.turn }; };
    const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);
    try {
        await page.setViewportSize({ width: 1280, height: 900 });
        const results = new Map();
        let keep = null;
        // the user-test cases (N9-02, P3-W-43001-N8 #79) only on request: the regular smoke stays at the matrix
        const ALL = only ? [...CASES, ...NUTZER_CASES] : CASES;
        for (const c of ALL) {
            if (only && !only.test(c.id)) continue;
            const { chat } = seedChat(c);
            withFightBand(chat, foldChat(chat).state, c);
            await seed(chat);
            const turns = [];
            for (const sub of turnsOf(c)) {
                const o = await play(c, sub);
                turns.push({ sub, o });
                if (!o.sent) break;
            }
            results.set(c.id, turns);
            const why = turns.flatMap(({ sub, o }, k) => (judge(sub, o) || []).map((x) => (turns.length > 1 ? `turn ${k + 1}: ${x}` : x)));
            for (const { o } of turns) {
                if (o.sent && (c.way === 'hud') !== !o.purposes.includes('plan')) why.push(`planner calls ${o.purposes.join('/')} on the ${c.way} way`);
                if (o.sent && c.way !== 'free' && !o.input) why.push('no HUD input record on the message');
                if (o.sent && o.foldErrors) why.push(`${o.foldErrors} fold errors`);
            }
            checks[c.id] = why.length === 0;
            notes.cases[c.id] = { ok: !why.length, why, turns: turns.map(({ sub, o }) => ({ act: sub.act, band: sub.band, ...brief(o), signature: signature(o) })) };
            // the counter-checks run on the new lowering: the concealed approach's scene step through the HUD
            if (c.id === 'warrior-pre-MEDIUM-unaware-approach-hud' && checks[c.id]) keep = await chatNow();
        }
        // the ways of one situation agree (a HUD refused before sending = a free text turn that books nothing)
        const groups = new Map();
        for (const c of ALL) {
            if (!results.has(c.id) || (c.act === 'sprint' && c.fight === 'pre')) continue;
            const sig = results.get(c.id).map(({ o }) => (o.sent && o.pc.length + (o.stepped ? 1 : 0) + (o.opened ? 1 : 0) > 0 ? signature(o) : 'nothing')).join(' | ');
            groups.set(groupOf(c), [...(groups.get(groupOf(c)) || []), [c.way, sig]]);
        }
        const compared = [...groups].filter(([, l]) => l.length > 1);
        notes.groups = Object.fromEntries(compared);
        checks.waysAgree = compared.length >= (only ? 1 : 10) && compared.every(([, l]) => new Set(l.map(([, s]) => s)).size === 1);
        checks.everyCaseRan = only ? results.size > 0 : results.size === CASES.length;

        // ---- persistence and revision after the new action (Fachplan §12.6 item 4)
        if (keep) {
            await seed(keep);
            const u = keep.findLastIndex((m) => m.is_user);
            const base = mechOf(await chatNow());
            const record = JSON.stringify(rec((await chatNow())[u])?.events || []);
            // save and reload (the driver's own reload: the saved file, read back)
            await getDriver().reload(); setDriver(); await idle();
            const loaded = await chatNow();
            checks.reloadSameState = same(mechOf(loaded), base) && base.errors === 0 && JSON.stringify(rec(loaded[u])?.events || []) === record;
            // a swipe of the reply: narrated and read again, not planned, nothing booked again; back to the first
            replies = { narrator: 'A breath of wind; the lynx does not turn.', extract: EXTRACT };
            let n = calls.length;
            await page.locator('#chat .last_mes .swipe_right').click();
            await page.waitForFunction(() => { const m = SillyTavern.getContext().chat.at(-1); return (m.swipe_id ?? 0) === 1 && m.extra?.avereth?.extraction?.status === 'applied'; }, null, { timeout: 60000 }).catch(() => {});
            await idle();
            const swiped = await chatNow();
            notes.swipe = { purposes: since(n), swipe: swiped.at(-1).swipe_id, mech: mechOf(swiped),
                priorSwipe: loaded.at(-1).swipe_id ?? 0, priorCount: loaded.at(-1).swipes?.length ?? 0,
                count: swiped.at(-1).swipes?.length ?? 0, newReply: swiped.at(-1).mes?.includes(replies.narrator),
                sameBooking: JSON.stringify(rec(swiped[u])?.events || []) === record };
            checks.swipeNotPlannedAgain = JSON.stringify(since(n)) === JSON.stringify(['narrator', 'extract']) && JSON.stringify(rec(swiped[u])?.events || []) === record
                && same(mechOf(swiped), base);
            await page.locator('#chat .last_mes .swipe_left').click();
            await page.waitForTimeout(600);
            await idle();
            checks.swipeBackSameState = (await chatNow()).at(-1).swipe_id === 0 && same(mechOf(await chatNow()), base);
            // a native edit of the booked HUD message: refused as a changed booked input (shown, nothing booked again), then
            // restored: the same state as before
            const original = keep[u].mes;
            const editTo = async (text) => {
                const row = page.locator(`#chat .mes[mesid="${u}"]`);
                await row.hover();
                await row.locator('.mes_edit').click({ force: true });
                await row.locator('textarea.edit_textarea').fill(text);
                await row.locator('.mes_edit_done').click({ force: true });
                await page.waitForFunction(({ u, t }) => SillyTavern.getContext().chat[u]?.mes === t, { u, t: text }, { timeout: 15000 });
                await idle();
            };
            n = calls.length;
            await editTo(`${original} And I draw my blade.`);
            const edited = await chatNow();
            const fe = foldChat(edited);
            notes.edit = { protected: edited[u].avereth_protected_edit || null, unplayed: !!edited[u].avereth_unplayed, errors: (fe.errors || []).map((e) => e.type || e.message || String(e)), purposes: since(n) };
            checks.editOfBookedHudRefused = /Booked HUD input changed/.test(edited[u].avereth_protected_edit || '') && since(n).length === 0
                && JSON.stringify(rec(edited[u])?.events || []) === record;
            await editTo(original);
            const restored = await chatNow();
            notes.restored = { protected: restored[u].avereth_protected_edit || null, mech: mechOf(restored) };
            checks.editRestoredSameState = !restored[u].avereth_protected_edit && same(mechOf(restored), base) && since(n).length === 0;
            await getDriver().reload(); setDriver(); await idle();
            checks.reloadAfterRevisionSameState = same(mechOf(await chatNow()), base);
        } else checks.counterChecksRan = false;

        // ---- N9 B through the HUD: the sale card of K14-R #16 in the status bar's own row
        if (!only || only.test('n9')) {
            // Handel Stufe 3: der aufgezeichnete cmd-1.x-Plan verkaufte das Fell allein, das keine Zeile des Buchs ist (jetzt eine
            // Anfrage); geprüft wird die Karte mit dem cmd-2.0-Plan auf Malessas Los wie in naturtest_finance (K16_PLAN): 2 Gold
            const K16_PLAN = [{ purpose: 'plan', content: JSON.stringify({ commands: [{ seq: 1, type: 'trade', line: 'offer.t30.3', with: 'npc.malessa', what: 'F-Rank Feral Dog Pelt', side: 'sell', qty: null, alt: [], limit: 1, quote: "One gold for the pelt, if you'll have it that way" }] }) }];
            const r = await replayTurn(E, 'K14-R', 16, { answers: K16_PLAN });
            const id = (r.after.decisions || []).find((d) => d.kind === 'payment' && d.state === 'needs_confirmation')?.id;
            await seed(r.chat);
            const gold = (chat) => foldChat(chat).state.entities.pc.sheet.gold;
            const before = await chatNow();
            const keys = async () => (await getDriver().hudActions()).map((a) => a.key);
            const shown = await keys();
            let a = await getDriver().act({ hud: [`pay:${id}`] });
            const asked = await keys();
            a = await getDriver().act({ hud: [`pay-no:${id}`] });
            const declined = await chatNow();
            const afterNo = await keys();
            a = await getDriver().act({ hud: [`pay:${id}`] });
            replies = { narrator: 'Malessa counts the coin onto the counter.', extract: EXTRACT };
            const n = calls.length;
            a = await getDriver().act({ hud: [`pay-yes:${id}`] });
            await idle();
            const paid = await chatNow();
            const u = paid.findLastIndex((m) => m.is_user);
            const events = rec(paid[u])?.events || [];
            notes.n9 = { id, shown: shown.filter((k) => k.startsWith('pay')), asked: asked.filter((k) => k.startsWith('pay')), afterNo: afterNo.filter((k) => k.startsWith('pay')), sent: paid[u]?.mes,
                events: events.map((e) => e.t), purposes: since(n), coin: [gold(before), gold(paid)], run: a.steps };
            checks.n9CardShownInHud = !!id && shown.includes(`pay:${id}`) && asked.includes(`pay-yes:${id}`) && asked.includes(`pay-no:${id}`);
            checks.n9DeclineBooksNothing = declined.length === before.length && afterNo.includes(`pay:${id}`) && !afterNo.includes(`pay-yes:${id}`);
            checks.n9PayYesSellsOnce = paid[u]?.mes === `#pay ${id}` && events.filter((e) => e.t === 'coin.changed').length === 1 && gold(paid) === gold(before) + 2
                && foldChat(paid).state.objects['obj.loot.feral_dog.pelt.f']?.holder?.entity === 'npc.malessa' && !(await keys()).some((k) => k.startsWith('pay'));
            await getDriver().reload(); setDriver(); await idle();
            const again = await chatNow();
            checks.n9ReloadedOnce = gold(again) === gold(paid) && (foldChat(again).errors || []).length === 0 && !(await keys()).some((k) => k.startsWith('pay'));
        }

        // ---- N10-02 (ENT-444) through the HUD: a Rogue with AGI 8 and PER 4 (Initiative 10; floor(1.5 × AGI) gave 12): his
        // "Charakter" pane shows the Initiative the engine derives, before the fight and in it, and his fight is fought with it
        if (!only || only.test('n10')) {
            const c = CASES.find((x) => x.cls === 'rogue' && x.fight === 'pre' && x.band === 'ENGAGED' && x.act === 'attack' && x.way === 'hud');
            const { chat } = seedChat(c);
            withFightBand(chat, foldChat(chat).state, c);
            const sheet = foldChat(chat).state.entities.pc.sheet;
            chat.findLast((m) => m.extra?.avereth?.events).extra.avereth.events.push({ t: 'entity.updated', d: { id: 'pc', set: { sheet: { ...sheet, stats: { ...sheet.stats, AGI: 8, PER: 4 } } } } });
            const f0 = foldChat(chat);
            const want = deriveCharacter(f0.state.entities.pc.sheet, E.content).init;
            await seed(chat);
            const paneInit = async () => {
                const open = await page.evaluate(() => !!document.getElementById('avereth-sheet')?.open);
                if (!open) await page.locator('#avereth-tab-sheet').click();
                await page.waitForTimeout(300);
                const t = await page.evaluate(() => document.getElementById('avereth-sheet')?.innerText || '');
                return Number(/Initiative (\d+)/.exec(t)?.[1] ?? NaN);
            };
            const shownBefore = await paneInit();
            const turns = [];
            for (const sub of turnsOf(c)) { const o = await play(c, sub); turns.push(o); if (!o.sent) break; }
            const fought = foldChat(await chatNow());
            const enc = fought.state.encounter;
            const shownIn = await paneInit();
            const fixed = enc?.combatants?.pc?.fixed?.init ?? fought.state.last?.outcome?.board?.order?.find((x) => x.id === 'pc')?.init ?? null;
            notes.n10 = { case: c.id, foldErrors: (f0.errors || []).length, stats: { AGI: 8, PER: 4 }, want, shownBefore, shownIn, encounterInit: fixed, order: enc?.order || null,
                turns: turns.map((o) => ({ sent: o.sent, pc: o.pc, opened: o.opened, purposes: o.purposes })) };
            checks.n10InitiativeShown = (f0.errors || []).length === 0 && want === 10 && shownBefore === want;
            checks.n10FightUsesShownInitiative = turns.length > 0 && turns.every((o) => o.sent) && fixed === want && shownIn === want;
        }
    } catch (error) {
        checks.error = false;
        notes.error = String(error?.stack || error).slice(0, 1200);
    } finally {
        replies = null;
        fs.writeFileSync(path.join(out, 'hud_matrix_notes.json'), JSON.stringify({ checks, notes }, null, 1));
        // the mock campaign of the base run continues on its own chat
        await page.evaluate(async (chat) => { const c = SillyTavern.getContext(); c.chat.splice(0, c.chat.length, ...chat); delete c.chatMetadata.pending_action_input; await c.saveChat(); await c.reloadCurrentChat(); }, created).catch(() => {});
        setDriver();
        await idle().catch(() => {});
    }
    return checks;
}
