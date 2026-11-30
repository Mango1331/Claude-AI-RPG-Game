// E3/M2 (build .272, UI masterplan §6.4): the central action area in the real SillyTavern host. Archived game states
// (tests/ui/fixtures/scenarios.json.gz) are loaded; checked: the status bar equals the fold, one tab row, nothing open
// on load, exactly one open pane, keyboard, Esc, no event and no provider call for opening, reading and closing, the
// input stays usable, the pane height, the fight (F3: travel, quests, trade and rest closed with their reason; the
// fight controls stay in the last fight message), and screenshots in three widths.
import fs from 'node:fs';
import path from 'node:path';
import { gunzipSync } from 'node:zlib';

export async function hubSmoke({ page, idle, calls, onReload, out }) {
    const base = '/scripts/extensions/third-party/avereth-engine/';
    const engine = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..', '..');
    const SC = JSON.parse(gunzipSync(fs.readFileSync(path.join(engine, 'tests/ui/fixtures/scenarios.json.gz')))).scenarios;
    const checks = {}, shots = [];
    let perf = null;
    async function seed(chat) {
        // the swipe of the base turns may still be saving: replace the chat only once SillyTavern has settled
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
    const world = () => page.evaluate(async (base) => {
        const c = SillyTavern.getContext(), { foldChat } = await import(base + 'src/host.js'), f = foldChat(c.chat), sh = f.state.entities.pc.sheet;
        return { length: c.chat.length, events: c.chat.reduce((n, m) => n + (m.extra?.avereth?.events?.length || 0), 0), hp: sh.hp, mp: sh.mp, coin: sh.coin_cp, minute: f.state.clock.minute };
    }, base);
    const shot = async (name, width) => {
        await page.setViewportSize({ width, height: 900 });
        await page.waitForTimeout(150);
        const file = path.join(out, `hub272_${name}_${width}.png`);
        await page.screenshot({ path: file }).catch(() => {});
        shots.push(path.basename(file));
    };
    try {
        await seed(structuredClone(SC.s08_handel.chat));
        await page.setViewportSize({ width: 1180, height: 900 });
        const before = await world(), n0 = calls.length;
        const ui = await page.evaluate(() => {
            const tabs = [...document.querySelectorAll('#avereth-tabs [role="tab"]')];
            return {
                tablist: document.querySelector('#avereth-tabs')?.getAttribute('role') === 'tablist',
                tabs: tabs.filter((t) => !t.hidden).map((t) => t.dataset.avTab),
                open: [...document.querySelectorAll('#avereth-panes > .av-pane')].filter((p) => p.open).length,
                meters: [...document.querySelectorAll('#avereth-statusbar [role="meter"]')].map((m) => [m.getAttribute('aria-label'), Number(m.getAttribute('aria-valuenow')), Number(m.getAttribute('aria-valuemax'))]),
                status: document.querySelector('#avereth-statusbar')?.innerText || '',
            };
        });
        checks.tablist = ui.tablist;
        checks.tabsOfTheScene = ['travel', 'quests', 'present', 'inventory', 'party', 'trade', 'rest', 'sheet'].every((k) => ui.tabs.includes(k)) && !ui.tabs.includes('map');
        checks.nothingOpenOnLoad = ui.open === 0;
        checks.statusEqualsFold = ui.meters.find((m) => m[0] === 'HP')?.[1] === before.hp && ui.meters.find((m) => m[0] === 'MP')?.[1] === before.mp && /Alaric/.test(ui.status);
        await shot('closed', 1180);
        // one pane at a time; the active tab closes it again; Esc closes and gives the focus back
        const panes = [];
        for (const k of ['travel', 'quests', 'present', 'inventory', 'party', 'trade', 'rest', 'sheet']) {
            await page.locator(`#avereth-tab-${k}`).click();
            await page.waitForTimeout(80);
            panes.push(await page.evaluate((k) => ({ k, open: [...document.querySelectorAll('#avereth-panes > .av-pane')].filter((p) => p.open).map((p) => p.dataset.avTab),
                selected: document.querySelector(`#avereth-tab-${k}`)?.getAttribute('aria-selected') }), k));
            if (k === 'quests') await shot('quests', 1180);
            if (k === 'inventory') { await shot('inventory', 1180); await shot('inventory', 900); }
            if (k === 'present') await shot('present', 1180);
            if (k === 'sheet') await shot('sheet', 1180);
        }
        checks.exactlyOnePane = panes.every((p) => p.open.length === 1 && p.open[0] === p.k && p.selected === 'true');
        await page.locator('#avereth-tab-sheet').click();
        checks.activeTabCloses = await page.evaluate(() => ![...document.querySelectorAll('#avereth-panes > .av-pane')].some((p) => p.open));
        await page.locator('#avereth-tab-quests').click();
        await page.keyboard.press('Escape');
        checks.escapeCloses = await page.evaluate(() => ![...document.querySelectorAll('#avereth-panes > .av-pane')].some((p) => p.open) && document.activeElement?.id === 'avereth-tab-quests');
        await page.locator('#avereth-tab-quests').focus();
        await page.keyboard.press('ArrowRight');
        checks.arrowKeys = await page.evaluate(() => document.activeElement?.id === 'avereth-tab-present');
        // .276 (review of .275, B5): a model call that a key starts comes a moment later; watch for a while before the count
        let started = false;
        for (let t = 0; t < 3000; t += 100) { started ||= await page.evaluate(() => getComputedStyle(document.querySelector('#mes_stop')).display !== 'none'); await page.waitForTimeout(100); }
        if (started) await idle();
        const after = await world();
        checks.openReadCloseNoCall = !started && calls.length === n0 && after.events === before.events && after.length === before.length;
        // the input stays usable; an open pane takes at most 46 % of the window
        await page.locator('#avereth-tab-inventory').click();
        const box = await page.evaluate(() => {
            const pane = [...document.querySelectorAll('#avereth-panes > .av-pane')].find((p) => p.open);
            const ta = document.querySelector('#send_textarea');
            return { pane: pane?.getBoundingClientRect().height || 0, vh: innerHeight, input: !!ta && !ta.disabled && ta.getBoundingClientRect().height > 0 };
        });
        // review of .275: a pane that is not found is no pass
        checks.paneHeight = box.pane > 0 && box.pane <= box.vh * 0.47;
        checks.inputUsable = box.input;
        await page.locator('#avereth-tab-inventory').click();
        await shot('closed', 760);
        await page.setViewportSize({ width: 1180, height: 900 });
        // a fight: travel, quests, trade and rest closed with their reason; the controls stay in the last fight message
        await seed(structuredClone(SC.s07_kampf.chat));
        const fight = await page.evaluate(() => ({
            closed: ['travel', 'quests', 'trade', 'rest'].filter((k) => document.querySelector(`#avereth-tab-${k}`)?.hidden !== true).every((k) => document.querySelector(`#avereth-tab-${k}`)?.disabled),
            readable: ['present', 'inventory', 'sheet'].every((k) => !document.querySelector(`#avereth-tab-${k}`)?.disabled),
            why: document.querySelector('.av-tabs-why')?.textContent || '',
            controlsInFight: !!document.querySelector('#chat .mes .mes_text :is(.avereth-combat-hud, .custom-avereth-combat-hud) .avereth-action-controls'),
            statusFight: /Kampf läuft/.test(document.querySelector('#avereth-statusbar')?.innerText || ''),
        }));
        checks.fightClosesTravel = fight.closed && /Nicht während eines Kampfes/.test(fight.why);
        checks.fightReadable = fight.readable;
        checks.fightControlsInMessage = fight.controlsInFight;
        checks.fightInStatus = fight.statusFight;
        await shot('fight', 1180);
        // a narrow window: the tabs as symbols, the status bar in two rows, still usable
        await seed(structuredClone(SC.s01_stadt.chat));
        await shot('town', 1180);
        await page.locator('#avereth-tab-travel').click();
        await shot('town_travel', 1180);
        await shot('town_travel', 900);
        await shot('town_travel', 760);
        checks.narrowNoOverflow = await page.evaluate(() => { const b = document.querySelector('#avereth-action-composer'); return b.scrollWidth <= b.clientWidth + 2; });
        await page.locator('#avereth-tab-travel').click();
        await page.setViewportSize({ width: 1180, height: 900 });
        // performance (GPR4) on the longest scenario: one further answer continues the fold from the checkpoint (no full
        // fold), the head equals a full fold, the turn cards are drawn (display only)
        await seed(structuredClone(SC.s01_stadt.chat.slice(0, 109)));
        await page.waitForTimeout(500);
        const p0 = await page.evaluate(() => globalThis.averethProjection.stats());
        const e0 = await world();
        await page.evaluate(async (next) => {
            const c = SillyTavern.getContext();
            for (const m of next) { c.chat.push({ ...m, name: m.is_user ? c.name1 : c.name2 }); c.addOneMessage(c.chat.at(-1)); }
            await c.eventSource.emit(c.eventTypes.CHARACTER_MESSAGE_RENDERED, c.chat.length - 1, 'normal');
        }, structuredClone(SC.s01_stadt.chat.slice(109, 111)));
        await page.waitForTimeout(800);
        perf = await page.evaluate(() => ({ stats: globalThis.averethProjection.stats(), same: globalThis.averethProjection.verify(),
            cardMs: globalThis.averethTurnCardMs ?? null, cards: document.querySelectorAll('#chat .av-turncard').length, messages: SillyTavern.getContext().chat.length }));
        perf.before = p0;
        checks.turnWithoutFullFold = perf.stats.full === p0.full && perf.stats.resumed > p0.resumed;
        checks.projectionEqualsFold = perf.same === true;
        checks.turnCardsDrawn = perf.cards > 0 && perf.cardMs !== null;
        checks.turnNoEvent = (await world()).events === e0.events + (SC.s01_stadt.chat.slice(109, 111).reduce((n, m) => n + (m.extra?.avereth?.events?.length || 0), 0));
        // review of .275: Escape that closes a pane while a turn generates leaves the turn alone (SillyTavern's document
        // handler clicks #mes_stop on every Escape it receives)
        await page.evaluate(() => { const c = SillyTavern.getContext(); globalThis.__avStops = 0; c.eventSource.on(c.eventTypes.GENERATION_STOPPED, () => { globalThis.__avStops++; }); });
        const esc0 = await page.evaluate(() => SillyTavern.getContext().chat.length);
        await page.fill('#send_textarea', 'I look around the hall for a moment. HUB_ESC_DELAY');
        await page.click('#send_but');
        await page.waitForSelector('#mes_stop', { state: 'visible', timeout: 15000 });
        await page.locator('#avereth-tab-inventory').click();
        await page.waitForTimeout(200);
        const openDuring = await page.evaluate(() => document.querySelector('#avereth-inventory')?.open === true);
        await page.keyboard.press('Escape');
        await idle();
        const esc1 = await page.evaluate(() => { const c = SillyTavern.getContext(); return { stops: globalThis.__avStops, length: c.chat.length, last: String(c.chat.at(-1)?.mes || ''), user: !!c.chat.at(-1)?.is_user, open: document.querySelector('#avereth-inventory')?.open === true }; });
        checks.escapeDuringTurnKeepsTurn = openDuring && !esc1.open && esc1.stops === 0 && esc1.length === esc0 + 2 && !esc1.user && esc1.last.length > 0;
        // review of .275: the turn card follows a world reading that completes after the reply (it said "läuft" until the
        // next message)
        await page.fill('#send_textarea', 'I nod to the clerk and wait. HUB_WORLD_DELAY');
        await page.click('#send_but');
        // while the delayed reading runs the card says so (second review of .275: the check must see that card, an absent
        // one passed); once it is applied the card follows (here: nothing changed, so the card goes)
        const cardDuring = await page.waitForFunction(() => {
            const m = SillyTavern.getContext().chat.at(-1);
            const card = document.querySelector('#chat .last_mes .av-turncard')?.textContent || '';
            return !m?.is_user && m?.extra?.avereth?.extraction?.status === 'pending' && card ? card : null;
        }, null, { timeout: 20000, polling: 50 }).then((h) => h.jsonValue()).catch(() => '');
        await idle();
        await page.waitForFunction(() => SillyTavern.getContext().chat.at(-1)?.extra?.avereth?.extraction?.status === 'applied', null, { timeout: 20000 });
        await page.waitForTimeout(800);
        const worldCard = await page.evaluate(() => document.querySelector('#chat .last_mes .av-turncard')?.textContent || '');
        checks.turnCardFollowsWorld = /Weltabgleich läuft/.test(cardDuring) && !/Weltabgleich läuft/.test(worldCard);
    } finally {
        fs.writeFileSync(path.join(out, 'hub272_smoke.json'), JSON.stringify({ checks, shots, perf }, null, 1));
    }
    return checks;
}
