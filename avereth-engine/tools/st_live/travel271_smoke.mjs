// UI-1 (E1, build .271): "Wege & Ziele", the typed travel draft, D9 on the way out of a Dungeon, #go and R1 in the
// real SillyTavern host (cases 23–28 and 45 of the acceptance matrix). The world is User20 M48 from the engine's own
// fixture (tests/v4/fixtures/user20_270.json.gz, the archived answers of M50 as the mock's reply). Opening, reading,
// choosing and removing are checked to make no event and no provider call.
import fs from 'node:fs';
import path from 'node:path';
import { gunzipSync } from 'node:zlib';
import { openPane } from './hub_helpers.mjs';

let replies = null;
export const travelResponse = (purpose, request) => (typeof replies?.[purpose] === 'function' ? replies[purpose](request) : replies?.[purpose]);

// .278 B1 (1B, U2): the way out of the Catacombs and on to the Guild hall (User20 M49) has the road's own window since
// .278; its roll (4.96 at 11 %) opens a danger there, a halt short of the hall. This smoke is about the way out, D9 and
// the typed travel, so the installed copy keeps that one turn's window closed (rules.pulse.force, run_c.mjs; the message
// of a typed travel without text is its label); the window itself: tests/v4/b278_travel.test.js
export const TRAVEL271_FORCE = [{ open: false, when: "Reise: Hinaus und weiter: Adventurers' Guild hall, Alderwatch" }];
export async function travelSmoke({ page, idle, calls, onReload, out }) {
    const base = '/scripts/extensions/third-party/avereth-engine/';
    const engine = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..', '..');
    const fx = JSON.parse(gunzipSync(fs.readFileSync(path.join(engine, 'tests/v4/fixtures/user20_270.json.gz'))));
    const answer = (i, purpose) => fx.answers[String(i)].find((a) => a.purpose === purpose).content;
    const checks = {};
    const shots = [];
    async function seed(chat) {
        // the swipe of the base turns may still be saving: replace the chat only once SillyTavern has settled
        await page.evaluate(async () => {
            const host = await import('/script.js');
            for (let quiet = 0, i = 0; quiet < 6 && i < 400; i++) { await new Promise((r) => setTimeout(r, 50)); quiet = host.isChatSaving ? 0 : quiet + 1; }
        });
        await idle();
        await page.evaluate(async (chat) => {
            const c = SillyTavern.getContext(); c.chat.splice(0, c.chat.length, ...chat);
            delete c.chatMetadata.pending_action_input; await c.saveChat(); await c.reloadCurrentChat();
        }, chat);
        onReload(); await idle();
    }
    const snap = () => page.evaluate(async (base) => {
        const c = SillyTavern.getContext(), { foldChat } = await import(base + 'src/host.js'), f = foldChat(c.chat);
        return { length: c.chat.length, at: f.state.scene.at, errors: f.errors.length, minute: f.state.clock.minute, feat1: f.state.features?.['feat.1'] || null,
            events: c.chat.reduce((n, m) => n + (m.extra?.avereth?.events?.length || 0), 0) };
    }, base);
    const shot = async (name, width = 1180) => {
        await page.setViewportSize({ width, height: 900 });
        const file = path.join(out, `travel271_${name}_${width}.png`);
        await page.screenshot({ path: file, fullPage: false }).catch(() => {});
        shots.push(path.basename(file));
    };
    const quiet = async (label, work) => {
        const before = await snap(), n = calls.length;
        const r = await work();
        const after = await snap();
        checks[label] = calls.length === n && before.events === after.events && before.length === after.length;
        return r;
    };
    try {
        await seed(structuredClone(fx.chat.slice(0, 49)));
        await page.setViewportSize({ width: 1180, height: 900 });
        // 1. the panel: inside the Dungeon only its ways and the combined way out (D10), no far place (case 22)
        const panel = await quiet('openReadNoCall', async () => {
            await openPane(page, 'travel');
            await page.waitForSelector('#avereth-travel[open] [data-avereth-travel]');
            return page.evaluate(() => ({
                summary: document.querySelector('#avereth-travel > summary')?.textContent || '',
                cards: [...document.querySelectorAll('#avereth-travel [data-avereth-travel]')].map((b) => ({ key: b.dataset.averethTravel, text: b.innerText, disabled: b.disabled })),
                old: [...document.querySelectorAll('.avereth-shop > summary')].some((s) => s.textContent === 'Bekannte Wege'),
            }));
        });
        checks.panelRenamed = panel.summary.startsWith('Wege & Ziele') && !panel.old;
        checks.combinedOffered = panel.cards.some((c) => /Hinaus und weiter: Adventurers' Guild hall, Alderwatch/.test(c.text) && !c.disabled);
        checks.exitOffered = panel.cards.some((c) => /Zum Ausgang: Old Crown Catacombs/.test(c.text));
        checks.noFarFromInside = !panel.cards.some((c) => /Crownheart|Zum Tor/.test(c.text));
        await shot('panel_inside');
        // 2. choose: a draft with the stealth switch of this step (D11), no call, no event (case 24)
        await quiet('chooseNoCall', async () => {
            await page.locator('[data-avereth-travel="go:loc.alderwatch.guild_hall:"]').click();
            await page.waitForSelector('#avereth-action-chip:not([hidden])');
        });
        const chosen = await page.evaluate(() => ({ chip: document.querySelector('#avereth-action-chip > span[role="status"]')?.textContent || '',
            stealth: document.querySelector('#avereth-travel-stealth')?.hidden === false ? document.querySelector('#avereth-travel-stealth span').textContent : null,
            pressed: document.querySelector('[data-avereth-travel="go:loc.alderwatch.guild_hall:"]')?.getAttribute('aria-pressed'),
            mode: document.querySelector('#avereth-action-mode')?.value }));
        checks.draftChip = /^Reise: Hinaus und weiter: Adventurers' Guild hall, Alderwatch$/.test(chosen.chip) && chosen.pressed === 'true';
        checks.stealthLabelDestination = chosen.stealth === 'Leise ankommen';
        checks.roleplayDefault = chosen.mode === 'hud_roleplay';
        await quiet('stealthToggleNoCall', async () => {
            await page.locator('#avereth-travel-stealth input').check();
            await page.locator('#avereth-travel-stealth input').uncheck();
        });
        await shot('draft');
        await shot('draft', 820);
        await page.setViewportSize({ width: 1180, height: 900 });
        // 3. remove (case 24)
        await quiet('removeNoCall', async () => {
            await page.locator('#avereth-action-clear').click();
        });
        checks.removed = await page.evaluate(() => document.querySelector('#avereth-action-chip').hidden);
        // 4. send: one turn without a planner call; the trap avoided, no stop (D9), the hall reached
        replies = { narrator: fx.chat[50].mes, extract: answer(50, 'extract') };
        await page.locator('[data-avereth-travel="go:loc.alderwatch.guild_hall:"]').click();
        const n = calls.length, before = await snap();
        // case 26: a second click on "Aktion senden" while the first runs books nothing twice
        await page.locator('#avereth-action-send').click();
        await page.locator('#avereth-action-send').click({ timeout: 2000 }).catch(() => {});
        await idle();
        const turn = calls.slice(n).map((c) => c.purpose);
        const after = await snap();
        const record = await page.evaluate(() => {
            const c = SillyTavern.getContext(), u = c.chat.findLastIndex((m) => m.is_user);
            const r = c.chat[u].extra?.avereth, input = c.chat[u].extra?.avereth_action_input;
            const o = r?.events?.findLast((e) => e.t === 'outcome.recorded')?.d.outcome;
            return { mode: input?.mode, kind: input?.selection?.kind, gos: o?.auth?.gos?.map((g) => ({ to: g.to, stop: g.stop || null })), springs: o?.conditionals?.filter((k) => k.kind === 'spring').map((k) => ({ f: k.feature, ok: k.success, passed: !!k.passed })), users: c.chat.filter((m) => m.is_user).length };
        });
        checks.noPlannerForTyped = !turn.includes('plan') && turn.filter((p) => p === 'narrator').length === 1 && turn.includes('extract');
        checks.typedRecorded = record.mode === 'hud_roleplay' && record.kind === 'go';
        checks.oneTurnOnly = record.users === fx.chat.slice(0, 49).filter((m) => m.is_user).length + 1;
        checks.d9NoStop = JSON.stringify(record.gos) === JSON.stringify([{ to: 'loc.alderwatch.guild_hall', stop: null }]) && record.springs?.length === 1 && record.springs[0].passed;
        checks.arrivedHall = after.at === 'loc.alderwatch.guild_hall' && after.feat1?.status === 'disabled' && after.errors === 0;
        checks.bookedOnce = after.events > before.events;
        // 5. swipe: the same player turn and roll, the passage booked once (case 27, 45)
        const swipeFrom = calls.length;
        replies = { narrator: fx.chat[50].mes + ' The clerk looks up.', extract: answer(50, 'extract') };
        await page.locator('#chat .last_mes .swipe_right').click();
        // the swipe's generation starts asynchronously: wait until it runs (or 3 s) before waiting for it to end (review of
        // .275: under load idle() could see the old, finished reply and return before the swipe began)
        await page.waitForFunction(() => getComputedStyle(document.querySelector('#mes_stop')).display !== 'none', null, { timeout: 3000 }).catch(() => {});
        await idle();
        const swiped = await snap();
        checks.swipeSameWorld = swiped.at === after.at && swiped.feat1?.status === 'disabled' && swiped.minute === after.minute;
        checks.swipeNoPlanner = !calls.slice(swipeFrom).some((c) => c.purpose === 'plan');
        const sameRecord = await page.evaluate(() => {
            const c = SillyTavern.getContext(), u = c.chat.findLastIndex((m) => m.is_user);
            return c.chat[u].extra?.avereth?.events?.filter((e) => e.t === 'outcome.recorded').length === 1;
        });
        checks.swipeKeepsRoll = sameRecord;
        // 6. reload (case 28): the saved chat folds the same; nothing is guessed from a draft
        await page.evaluate(async () => { const c = SillyTavern.getContext(); await c.saveChat(); await c.reloadCurrentChat(); });
        onReload(); await idle();
        const loaded = await snap();
        checks.reloadSame = loaded.at === swiped.at && loaded.minute === swiped.minute && loaded.errors === 0;
        // 7. #go from the hall to the Dungeon: its gate, without a planner call (D4)
        replies = { narrator: 'He walks out to the catacombs and stops at the gate.', extract: JSON.stringify({ scene: 'here', expected: { 1: { arrived: true, at: 'loc.old_crown_catacombs', with: null } }, deltas: [{ seq: 1, type: 'arrive', at: 'loc.old_crown_catacombs', with: null, forced_by: null }], memory: null }) };
        const goFrom = calls.length;
        await page.fill('#send_textarea', '#go loc.old_crown_catacombs');
        await page.click('#send_but');
        await idle();
        const gate = await snap();
        checks.hashGoGate = gate.at === 'loc.old_crown_catacombs' && !calls.slice(goFrom).some((c) => c.purpose === 'plan');
        // 8. at the gate: "Eintreten" is its own card with the gate's terms (case 10)
        await openPane(page, 'travel').catch(() => {});
        await page.waitForTimeout(200);
        const atGate = await page.evaluate(() => [...document.querySelectorAll('#avereth-travel [data-avereth-travel]')].map((b) => b.innerText));
        checks.enterCard = atGate.some((t) => /^Eintreten: Old Crown Catacombs/.test(t));
        await shot('gate');
        // 9. R1: outside a fight there is no "Weitere Aktionen / Ziele"; "Kampf beginnen" only marks (case 23)
        const r1 = await quiet('combatStartNoCall', async () => page.evaluate(() => {
            const sums = [...document.querySelectorAll('#avereth-action-choices summary')].map((s) => s.textContent);
            return { sums, old: sums.includes('Weitere Aktionen / Ziele') };
        }));
        checks.noOldCombatLabel = !r1.old;
        // 10. review of .275: a typed search filter lives only with its search box (ten options or more); at a place with
        // fewer the ways are all shown again (the filter outlived the box and hid every way)
        await seed(structuredClone(fx.chat.slice(0, 17)));
        await openPane(page, 'travel');
        const box10 = await page.locator('#avereth-travel .av-search').count();
        if (box10) { await page.locator('#avereth-travel .av-search').fill('zzzz'); await page.waitForTimeout(150); }
        const hiddenAll = (await page.locator('#avereth-travel [data-avereth-travel]').count()) === 0;
        await seed(structuredClone(fx.chat.slice(0, 19)));
        await openPane(page, 'travel').catch(() => {});
        await page.waitForTimeout(200);
        const few = await page.evaluate(() => ({ box: !!document.querySelector('#avereth-travel .av-search'), cards: document.querySelectorAll('#avereth-travel [data-avereth-travel]').length }));
        checks.searchFilterLivesWithBox = box10 > 0 && hiddenAll && !few.box && few.cards > 0;
    } finally {
        replies = null;
        fs.writeFileSync(path.join(out, 'travel271_smoke.json'), JSON.stringify({ checks, shots }, null, 1));
    }
    return checks;
}
