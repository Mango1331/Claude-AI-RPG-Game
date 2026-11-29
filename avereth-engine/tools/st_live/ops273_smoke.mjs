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
        // handing over: asked again, then a turn with its story (no planner)
        await openPane(page, 'inventory');
        const giveId = await page.evaluate(() => document.querySelector('[data-av-give]')?.dataset.avGive || null);
        // the units he holds of it (an object of his or a template item of his sheet)
        const units = (id) => page.evaluate(async ({ base, id }) => {
            const c = SillyTavern.getContext(), { foldChat } = await import(base + 'src/host.js'), { heldUnits } = await import(base + 'src/v4/trade.js');
            return heldUnits(foldChat(c.chat).state, id);
        }, { base, id });
        const held = giveId ? await units(giveId) : 0;
        n = calls.length;
        if (giveId) {
            await quiet('giveAsksAgain', async () => { await click(`[data-av-give="${giveId}"]`); checks.giveRowShown = await page.locator(`[data-av-give-yes="${giveId}"]`).isVisible(); await shot('give'); });
            await click(`[data-av-give-yes="${giveId}"]`);
            await idle();
            const given = await snap();
            checks.giveTurn = given.input?.kind === 'give' && since(n, 'plan') === 0 && since(n, 'narrator') === 1 && (await units(giveId)) === held - 1;
        }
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
    } finally {
        fs.writeFileSync(path.join(out, 'ops273_smoke.json'), JSON.stringify({ checks, shots }, null, 1));
    }
    return checks;
}
