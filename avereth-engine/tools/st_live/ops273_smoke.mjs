// E6/E7 (M3, build .273, UI masterplan §6.6, F2, GPR5): contracts, the board, rest, inventory and the ground in the real
// SillyTavern host, on archived game states (tests/ui/fixtures/scenarios.json.gz, tests/v4/fixtures/user20_270.json.gz).
// Checked: opening and reading make no event and no call; "Abgeben" in the hall sends at once as a typed turn without a
// planner call, pays once and survives reload and swipe; "Aufgeben…" asks again; the board is read without a planner;
// "bis zum Morgen" is a rest to 08:00; the system actions (Benutzen of food, Ablegen, Ausrüsten, Aufheben) call no
// model and tell no story; "Fallen lassen" of a contract's piece and "Geben…" ask again; handing over is a turn with its
// story; a refused system action is told in German without sending; deleting a system action gives the thing back.
import fs from 'node:fs';
import path from 'node:path';
import { gunzipSync } from 'node:zlib';
import { openPane } from './hub_helpers.mjs';

export async function opsSmoke({ page, idle, calls, onReload, out }) {
    const base = '/scripts/extensions/third-party/avereth-engine/';
    const engine = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..', '..');
    const SC = JSON.parse(gunzipSync(fs.readFileSync(path.join(engine, 'tests/ui/fixtures/scenarios.json.gz')))).scenarios;
    const U20 = JSON.parse(gunzipSync(fs.readFileSync(path.join(engine, 'tests/v4/fixtures/user20_270.json.gz')))).chat;
    const checks = {}, shots = [];
    async function seed(chat) {
        await page.evaluate(async () => {
            const host = await import('/script.js');
            for (let quiet = 0, i = 0; quiet < 6 && i < 400; i++) { await new Promise((r) => setTimeout(r, 50)); quiet = host.isChatSaving ? 0 : quiet + 1; }
        });
        await idle();
        await page.evaluate(async (chat) => {
            const c = SillyTavern.getContext(); c.chat.splice(0, c.chat.length, ...chat.map((m) => ({ ...m, name: m.is_user ? c.name1 : c.name2 })));
            delete c.chatMetadata.pending_action_input; await c.saveChat(); await c.reloadCurrentChat();
        }, chat);
        onReload(); await idle();
    }
    const snap = () => page.evaluate(async (base) => {
        const c = SillyTavern.getContext(), { foldChat } = await import(base + 'src/host.js'), f = foldChat(c.chat), s = f.state;
        const last = c.chat.findLast((m) => m.is_user);
        return { length: c.chat.length, errors: f.errors.length, minute: s.clock.minute, coin: s.entities.pc.sheet.coin_cp, hp: s.entities.pc.sheet.hp,
            quests: Object.fromEntries(Object.entries(s.quests).map(([k, q]) => [k, q.status])),
            holders: Object.fromEntries(Object.entries(s.objects).map(([k, o]) => [k, o.holder?.entity || (o.holder?.loc ? `loc:${o.holder.loc}` : o.holder?.consumed ? `consumed:${o.holder.consumed}` : null)])),
            weapon: s.entities.pc.sheet.equipment?.weapon ?? null, boards: (last?.extra?.avereth?.events || []).filter((e) => e.t === 'board.shown').length,
            input: last?.extra?.avereth_action_input ? { kind: last.extra.avereth_action_input.selection?.kind, mode: last.extra.avereth_action_input.mode } : null,
            extraction: c.chat.at(-1)?.extra?.avereth?.extraction?.status || null, lastText: String(c.chat.at(-1)?.mes || '').slice(0, 200),
            events: c.chat.reduce((n, m) => n + (m.extra?.avereth?.events?.length || 0), 0) };
    }, base);
    const status = () => page.evaluate(() => document.querySelector('#avereth-action-status')?.textContent || '');
    const since = (n, purpose) => calls.slice(n).filter((c) => c.purpose === purpose).length;
    const quiet = async (label, work) => {
        const before = await snap(), n = calls.length;
        await work();
        const after = await snap();
        checks[label] = calls.length === n && before.events === after.events && before.length === after.length;
    };
    const shot = async (name, width = 1180) => {
        await page.setViewportSize({ width, height: 900 });
        await page.waitForTimeout(150);
        const file = path.join(out, `ops273_${name}_${width}.png`);
        await page.screenshot({ path: file }).catch(() => {});
        shots.push(path.basename(file));
    };
    const click = async (sel) => { await page.locator(sel).first().click(); };
    try {
        await page.setViewportSize({ width: 1180, height: 900 });
        // ---------------------------------------------------------------- E6: the contract in the hall, ready
        await seed(structuredClone(SC.s01_stadt.chat.slice(0, 67)));
        const hall = await snap();
        const quest = Object.entries(hall.quests).find(([, v]) => v === 'active')?.[0];
        await quiet('questsOpenNoCall', async () => { await openPane(page, 'quests'); await page.waitForTimeout(120); });
        checks.turnInOffered = await page.locator(`[data-av-turnin="${quest}"]`).isVisible();
        checks.boardOffered = await page.locator('[data-av-board]').isVisible();
        await quiet('abandonAsksAgain', async () => {
            await click(`[data-av-abandon="${quest}"]`);
            checks.confirmRowShown = await page.locator(`[data-av-abandon-yes="${quest}"]`).isVisible();
            await shot('quests_confirm');
            await click(`[data-av-abandon-no="${quest}"]`);
        });
        checks.confirmRowGone = !(await page.locator('[data-av-abandon-yes]').count());
        let n = calls.length;
        await click(`[data-av-turnin="${quest}"]`);
        await idle();
        const paid = await snap();
        checks.turnInTyped = paid.input?.kind === 'quest.turn_in' && paid.input?.mode === 'hud_roleplay';
        checks.turnInNoPlanner = since(n, 'plan') === 0 && since(n, 'narrator') === 1;
        checks.turnInBooked = paid.quests[quest] === 'completed' && paid.coin > hall.coin && paid.errors === 0;
        checks.turnInWorldApplied = paid.extraction === 'applied';
        checks.turnCardTold = await page.evaluate(() => /Auftrag abgeschlossen/.test(document.querySelector('#chat .last_mes .av-turncard')?.textContent || ''));
        await shot('turnin_card');
        await page.evaluate(async () => { await SillyTavern.getContext().saveChat(); await SillyTavern.getContext().reloadCurrentChat(); });
        onReload(); await idle();
        const reloaded = await snap();
        checks.turnInSurvivesReload = reloaded.coin === paid.coin && reloaded.quests[quest] === 'completed';
        n = calls.length;
        await page.locator('#chat .last_mes .swipe_right').click();
        // the swipe's generation starts asynchronously: wait until it runs (or 3 s) before waiting for it to end (review of
        // .275: under load idle() could see the old, finished reply and return before the swipe began)
        await page.waitForFunction(() => getComputedStyle(document.querySelector('#mes_stop')).display !== 'none', null, { timeout: 3000 }).catch(() => {});
        await idle();
        const swiped = await snap();
        checks.swipeNoSecondPayout = swiped.coin === paid.coin && swiped.quests[quest] === 'completed' && since(n, 'plan') === 0;
        // the board: a typed read without a planner (read earlier that day: no generator call)
        n = calls.length;
        await openPane(page, 'quests');
        await click('[data-av-board]');
        await idle();
        const board = await snap();
        checks.boardTyped = board.input?.kind === 'board.read' && board.boards === 1 && since(n, 'plan') === 0;
        // rest until morning: #rest until morning, the engine's 08:00
        n = calls.length;
        await openPane(page, 'rest');
        checks.restPlaceLine = /Unter einem Dach/.test(await page.locator('#avereth-rest-place').textContent());
        await page.selectOption('#avereth-rest select', 'until morning');
        await shot('rest');
        await click('#avereth-rest button');
        await idle();
        const rested = await snap();
        // to 08:00 as a system panel; or PULSE interrupts it (a window opens: then it is told), as for any rest
        checks.restUntilMorning = rested.minute > board.minute && since(n, 'plan') === 0;
        checks.restMorningOrPulse = rested.minute % 1440 === 480 ? since(n, 'narrator') === 0 : since(n, 'narrator') === 1;
        // ---------------------------------------------------------------- E7: the market, a ration, worn gear, people
        await seed(structuredClone(SC.s07_kampf.chat.slice(0, 25)));
        const market = await snap();
        const RATION = 'obj.t23.trail_ration';
        await quiet('inventoryOpenNoCall', async () => { await openPane(page, 'inventory'); await page.waitForTimeout(120); });
        checks.inventoryActions = await page.locator(`[data-av-use-now="${RATION}"]`).isVisible() && await page.locator('[data-av-unequip="weapon"]').isVisible();
        const slip = await page.evaluate(() => document.querySelector('[data-av-drop-ask]')?.dataset.avDropAsk || null);
        // review of .275: a control that is not drawn fails its own check instead of removing the checks behind it
        checks.dropAskOffered = !!slip;
        await quiet('dropAsksAgain', async () => {
            if (slip) { await click(`[data-av-drop-ask="${slip}"]`); checks.dropConfirmShown = await page.locator(`[data-av-drop-yes="${slip}"]`).isVisible(); await click('[data-av-cancel]'); }
        });
        n = calls.length;
        await click(`[data-av-use-now="${RATION}"]`);
        await idle();
        const ate = await snap();
        checks.useNowNoCall = calls.length === n;
        checks.useNowBooked = ate.holders[RATION] !== 'pc' && /SYSTEM \/\/ USE|EATS/.test(ate.lastText) && ate.minute === market.minute;
        n = calls.length;
        await openPane(page, 'inventory');
        await click('[data-av-unequip="weapon"]');
        await idle();
        const off = await snap();
        checks.unequipNoCall = calls.length === n && off.weapon === null;
        // the piece is back in the pack: equip it again through the pane
        await openPane(page, 'inventory');
        const again = await page.evaluate(() => document.querySelector('[data-av-equip]')?.dataset.avEquip || null);
        if (again) { await click(`[data-av-equip="${again}"]`); await idle(); }
        checks.equipAgainNoCall = calls.length === n && (await snap()).weapon !== null;
        // review of .275: an open second step keeps the recipient he chose and the focus across a redraw from outside (a
        // settings change here, as a world reading or a received message does); Escape closes the pane and cancels it
        await openPane(page, 'inventory');
        const pick = await page.evaluate(() => document.querySelector('[data-av-give]')?.dataset.avGive || null);
        checks.giveChoiceItem = !!pick;
        if (pick) await quiet('giveChoiceQuiet', async () => {
            await click(`[data-av-give="${pick}"]`);
            const sel = page.locator(`[data-av-give-select="${pick}"]`);
            const people = await sel.evaluate((s) => [...s.options].map((o) => o.value)).catch(() => []);
            checks.giveTwoRecipients = people.length >= 2;
            const want = people.at(-1) ?? null;
            if (want) { await sel.selectOption(want); await sel.focus(); }
            await page.evaluate((id) => {
                const s = document.querySelector(`[data-av-give-select="${id}"]`); if (s) s.dataset.probe = 'old';
                const el = document.getElementById('avereth_turncards');
                for (let i = 0; i < 2; i++) { el.checked = !el.checked; el.dispatchEvent(new Event('change')); }
            }, pick);
            await page.waitForTimeout(400);
            const after = await page.evaluate((id) => { const s = document.querySelector(`[data-av-give-select="${id}"]`); return { drawn: !!s && s.dataset.probe !== 'old', value: s?.value ?? null, focus: !!s && document.activeElement === s }; }, pick);
            checks.giveRecipientSurvivesRedraw = !!want && after.drawn && after.value === want;
            checks.giveFocusSurvivesRedraw = !!want && after.drawn && after.focus;
            await page.keyboard.press('Escape');
            await page.waitForTimeout(150);
            const closed = await page.evaluate(() => document.querySelector('#avereth-inventory')?.open === false);
            await openPane(page, 'inventory');
            checks.closeCancelsGiveRow = closed && (await page.locator(`[data-av-give-yes="${pick}"]`).count()) === 0;
            if (await page.locator('[data-av-cancel]').count()) await click('[data-av-cancel]');
        });
        // handing over: asked again, then a turn with its story (no planner)
        await openPane(page, 'inventory');
        const giveId = await page.evaluate(() => document.querySelector('[data-av-give]')?.dataset.avGive || null);
        // the units he holds of it (an object of his or a template item of his sheet)
        const units = (id) => page.evaluate(async ({ base, id }) => {
            const c = SillyTavern.getContext(), { foldChat } = await import(base + 'src/host.js'), { heldUnits } = await import(base + 'src/v4/trade.js');
            return heldUnits(foldChat(c.chat).state, id);
        }, { base, id });
        const held = giveId ? await units(giveId) : 0;
        checks.giveOffered = !!giveId;
        n = calls.length;
        if (giveId) {
            await quiet('giveAsksAgain', async () => { await click(`[data-av-give="${giveId}"]`); checks.giveRowShown = await page.locator(`[data-av-give-yes="${giveId}"]`).isVisible(); await shot('give'); });
            await click(`[data-av-give-yes="${giveId}"]`);
            await idle();
            const given = await snap();
            checks.giveTurn = given.input?.kind === 'give' && since(n, 'plan') === 0 && since(n, 'narrator') === 1 && (await units(giveId)) === held - 1;
        }
        // a stack (three bones, Ossen here): the pane's quantity 1 hands over exactly one; without it the give handler
        // moves the whole stack (review of .275: the pane sent 1 as "no quantity")
        await seed(structuredClone(SC.s07_kampf.chat.slice(0, 75)));
        await openPane(page, 'inventory');
        const stack = 'obj.loot.risen_bones.bone.f', three = await units(stack);
        n = calls.length;
        await click(`[data-av-give="${stack}"]`);
        checks.giveStackQtyOne = await page.locator(`[data-av-give-qty="${stack}"]`).inputValue() === '1';
        // review of .275: a redraw from outside (here: a settings change, as a world reading or a received message does)
        // keeps the amount he typed in the open row; the marked field must really have been drawn anew
        await page.locator(`[data-av-give-qty="${stack}"]`).fill('2');
        await page.evaluate((id) => {
            document.querySelector(`[data-av-give-qty="${id}"]`).dataset.probe = 'old';
            const el = document.getElementById('avereth_turncards');
            for (let i = 0; i < 2; i++) { el.checked = !el.checked; el.dispatchEvent(new Event('change')); }
        }, stack);
        await page.waitForTimeout(400);
        checks.giveRowSurvivesRedraw = await page.evaluate((id) => { const q = document.querySelector(`[data-av-give-qty="${id}"]`); return !!q && q.dataset.probe !== 'old' && q.value === '2'; }, stack);
        // a cleared amount is refused in the row, nothing is sent (review of .275: it was sent as the whole stack)
        await page.locator(`[data-av-give-qty="${stack}"]`).fill('');
        await click(`[data-av-give-yes="${stack}"]`);
        await page.waitForTimeout(250);
        checks.giveEmptyQtyRefused = calls.length === n && /Menge zwischen 1 und 3 wählen/.test(await status()) && (await units(stack)) === 3;
        // the row stays open only when the empty amount was refused (before the fix the whole stack went at once)
        if (checks.giveEmptyQtyRefused) {
            await page.locator(`[data-av-give-qty="${stack}"]`).fill('1');
            await click(`[data-av-give-yes="${stack}"]`);
        }
        await idle();
        const gaveOne = await snap();
        checks.giveStackOne = three === 3 && gaveOne.input?.kind === 'give' && since(n, 'plan') === 0 && (await units(stack)) === 2;
        // deleting the system action gives the ration back (the fold of the remaining chat)
        await seed(structuredClone(SC.s07_kampf.chat.slice(0, 25)));
        await openPane(page, 'inventory');
        await click(`[data-av-use-now="${RATION}"]`);
        await idle();
        await page.evaluate(async () => {
            const c = SillyTavern.getContext(), i = c.chat.findLastIndex((m) => m.is_user);
            c.chat.splice(i, c.chat.length - i); await c.saveChat(); await c.reloadCurrentChat();
        });
        onReload(); await idle();
        await openPane(page, 'inventory');
        checks.deleteGivesBack = (await snap()).holders[RATION] === 'pc' && await page.locator(`[data-av-use-now="${RATION}"]`).isVisible();
        // ---------------------------------------------------------------- E7: the ground
        await seed(structuredClone(U20.slice(0, 25)));
        const SWORD = 'obj.t20.rusted_old_sword';
        await openPane(page, 'present');
        n = calls.length;
        await click(`[data-av-take="${SWORD}"]`);
        await idle();
        const took = await snap();
        checks.takeNoCall = calls.length === n && took.holders[SWORD] === 'pc';
        // a refused system action: the reason in German at once, nothing sent (a stale button of the sword)
        await openPane(page, 'present');
        const before = await snap(); n = calls.length;
        await page.evaluate((id) => {
            const b = document.createElement('button'); b.type = 'button'; b.dataset.avTake = id; b.textContent = 'Aufheben';
            document.querySelector('#avereth-present .av-pane-body').append(b); b.click();
        }, SWORD);
        await page.waitForTimeout(300);
        checks.refusalGerman = /Er trägt es schon\.|nicht \(mehr\) hier/.test(await status());
        checks.refusalNothingSent = calls.length === n && (await snap()).length === before.length;
        await shot('present', 900);
        await page.setViewportSize({ width: 1180, height: 900 });
        // §5.5 (review of .275): a record that no longer applies locks the hub's actions with the host's reason; nothing
        // is written into the input or sent
        const broken = structuredClone(U20.slice(0, 25)), holder = broken.findLast((m) => m.extra?.avereth?.events?.length);
        holder.extra.avereth.events.splice(-1, 0, { t: 'relation.changed', d: { id: 'rel.test.nobody', value: 1, delta: 1, why: 'test', turn: 1, minute: 0 } });
        await seed(broken);
        await openPane(page, 'present');
        const lockedBefore = await snap(); n = calls.length;
        await click(`[data-av-take="${SWORD}"]`);
        await page.waitForTimeout(400);
        checks.brokenFoldLocked = calls.length === n && (await snap()).length === lockedBefore.length && /Gesperrt: Nachricht/.test(await status())
            && (await page.inputValue('#send_textarea')) === '';
        // second review of .275: a slash command is SillyTavern's and passes the lock (/cut can delete what the lock names)
        await page.fill('#send_textarea', '/echo Avereth fold lock');
        await page.click('#send_but');
        await page.waitForTimeout(600);
        checks.slashPassesFoldLock = (await page.inputValue('#send_textarea')) === '' && calls.length === n && (await snap()).length === lockedBefore.length;
        // ---------------------------------------------------------------- second review of .275: the give row in the market
        // with three potions: a switch of tabs cancels the open row; a refused amount keeps the recipient the row started
        // with (a person card's "Geben…"); nothing is sent
        const POTION = 'obj.test.healing_potion', MERCHANT = 'npc.npcstallholder';
        const withStack = structuredClone(SC.s07_kampf.chat.slice(0, 25)), stackMsg = withStack.findLast((m) => m.extra?.avereth?.events?.length);
        stackMsg.extra.avereth.events.splice(-1, 0, { t: 'object.created', d: { object: { id: POTION, name: 'healing potion', kind: 'item', stack: true, qty: 3, unit: null, holder: { entity: 'pc' }, marks: [], for_quests: [], source: { turn: 1, how: 'bought' } } } });
        await seed(withStack);
        await quiet('giveRowStepsQuiet', async () => {
            await openPane(page, 'inventory');
            await click(`[data-av-give="${POTION}"]`);
            const opened = await page.locator(`[data-av-give-yes="${POTION}"]`).count();
            await openPane(page, 'present');
            await openPane(page, 'inventory');
            checks.tabSwitchCancelsGiveRow = opened === 1 && (await page.locator(`[data-av-give-yes="${POTION}"]`).count()) === 0;
            await openPane(page, 'present');
            await click(`[data-av-give-to="${MERCHANT}"]`);
            // (on a build where the row stays open across tabs it is still there: no "Geben…" to click)
            if (await page.locator(`[data-av-give="${POTION}"]`).count()) await click(`[data-av-give="${POTION}"]`);
            const startTo = await page.locator(`[data-av-give-select="${POTION}"]`).inputValue();
            await page.locator(`[data-av-give-qty="${POTION}"]`).fill('');
            await click(`[data-av-give-yes="${POTION}"]`);
            await page.waitForTimeout(200);
            await page.evaluate(() => { const el = document.getElementById('avereth_turncards'); for (let i = 0; i < 2; i++) { el.checked = !el.checked; el.dispatchEvent(new Event('change')); } });
            await page.waitForTimeout(400);
            const after = await page.locator(`[data-av-give-select="${POTION}"]`).inputValue().catch(() => null);
            checks.giveRecipientKeptAfterRefusal = startTo === MERCHANT && after === MERCHANT;
            if (await page.locator('[data-av-cancel]').count()) await click('[data-av-cancel]');
        });
        await seed(structuredClone(U20.slice(0, 25)));
    } finally {
        fs.writeFileSync(path.join(out, 'ops273_smoke.json'), JSON.stringify({ checks, shots }, null, 1));
    }
    return checks;
}
