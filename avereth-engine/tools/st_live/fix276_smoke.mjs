// .276 (review of .275): the corrections in the real SillyTavern host, on archived game states
// (tests/ui/fixtures/scenarios.json.gz). Package A (B5–B7): keys pressed in the action area (tab row, select lists,
// buttons; arrows, Home/End, Ctrl+Enter, Alt+Enter) start no generation, no swipe and no SillyTavern dialog, also when
// the model call would come late; a double-click on an action never confirms its new confirmation row; a double-click on
// a tab never hits a control of the pane it opens (no send, no draft); dismissing a companion and disbanding the party
// ask again; a deliberate slow confirmation and repeated clicks on the same control still act.
// Package B (B4, C1, B3): while the world reading of a journey runs the turn card says so and nothing about an arrival
// still missing; once it is booked it names the place; the newest card is fully in view after a narrated journey and
// after a system action when the chat stood at its end; a player who scrolled up keeps his place.
// Package C (B2, C4, B8): no "Aufheben" for a thing beside a person who is not with him; with a foe at hand the
// inventory offers no silent administration and says why; "Bis zum Abend" is offered with its end and length before
// 18:00 and not in the evening.
import fs from 'node:fs';
import path from 'node:path';
import { gunzipSync } from 'node:zlib';
import { openPane } from './hub_helpers.mjs';

let replies = null;
export const fixResponse = (purpose, request) => (typeof replies?.[purpose] === 'function' ? replies[purpose](request) : replies?.[purpose]);

export async function fixSmoke({ page, idle, calls, onReload, out }) {
    const base = '/scripts/extensions/third-party/avereth-engine/';
    const engine = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..', '..');
    const SC = JSON.parse(gunzipSync(fs.readFileSync(path.join(engine, 'tests/ui/fixtures/scenarios.json.gz')))).scenarios;
    const checks = {}, shots = [], notes = {};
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
        // a draft of an earlier step (or of the old build's double-click) belongs to that step: start each state without one
        await page.evaluate(() => { const b = document.querySelector('#avereth-action-clear'); if (b && b.offsetParent !== null) b.click(); });
    }
    const snap = () => page.evaluate(async (base) => {
        const c = SillyTavern.getContext(), { foldChat } = await import(base + 'src/host.js'), f = foldChat(c.chat), s = f.state;
        const last = c.chat.at(-1);
        return { length: c.chat.length, events: c.chat.reduce((n, m) => n + (m.extra?.avereth?.events?.length || 0), 0),
            swipe: [last?.swipe_id ?? null, last?.swipes?.length ?? null], lastText: String(last?.mes || '').slice(0, 120),
            quests: Object.fromEntries(Object.entries(s.quests).map(([k, q]) => [k, q.status])),
            members: Object.fromEntries(Object.entries(s.party?.members || {}).map(([k, m]) => [k, m.mode])) };
    }, base);
    const ui = () => page.evaluate(() => ({
        draft: !document.querySelector('#avereth-action-send-row')?.hidden, chip: document.querySelector('#avereth-action-chip span')?.textContent || '',
        input: document.querySelector('#send_textarea')?.value || '', status: document.querySelector('#avereth-action-status')?.textContent || '',
        open: [...document.querySelectorAll('#avereth-panes > .av-pane')].filter((p) => p.open).map((p) => p.dataset.avTab),
        popup: !!document.querySelector('dialog.popup[open]') || document.querySelector('#dialogue_popup')?.offsetParent != null,
    }));
    // where the old build already acted, the step's own control is gone: go on without it (the check above says so)
    const tryClick = (sel) => page.locator(sel).first().click({ timeout: 3000 }).catch(() => {});
    // review of .275 (B5): a call that comes a moment after the key is a call; watch for a while that nothing starts
    const watch = async (ms = 3000) => {
        const n = calls.length;
        let started = false;
        for (let t = 0; t < ms; t += 100) {
            started ||= await page.evaluate(() => getComputedStyle(document.querySelector('#mes_stop')).display !== 'none');
            await page.waitForTimeout(100);
        }
        if (started) await idle();
        return { started, calls: calls.length - n };
    };
    const still = async (label, work, ms = 3000) => {
        const before = await snap();
        await work();
        const w = await watch(ms), after = await snap(), u = await ui();
        notes[label] = { started: w.started, calls: w.calls, swipe: [before.swipe, after.swipe], events: [before.events, after.events], popup: u.popup };
        checks[label] = !w.started && w.calls === 0 && before.events === after.events && before.length === after.length
            && JSON.stringify(before.swipe) === JSON.stringify(after.swipe) && before.lastText === after.lastText && !u.popup;
        if (u.popup) { await page.keyboard.press('Escape').catch(() => {}); await page.waitForTimeout(300); }
    };
    const shot = async (name, width = 1180) => {
        await page.setViewportSize({ width, height: 900 });
        await page.waitForTimeout(150);
        const file = path.join(out, `fix276_${name}_${width}.png`);
        await page.screenshot({ path: file }).catch(() => {});
        shots.push(path.basename(file));
    };
    const closeAll = async () => { await page.evaluate(() => { for (const p of document.querySelectorAll('#avereth-panes > .av-pane')) p.open = false; }); await page.waitForTimeout(100); };
    // a human reads a new row before confirming it (the guard holds back a click at the same place within 600 ms)
    const deliberate = () => page.waitForTimeout(900);
    try {
        await page.setViewportSize({ width: 1180, height: 900 });
        // ------------------------------------------------------------ A / B5: keys in the action area
        await seed(structuredClone(SC.s08_handel.chat));
        await still('keysTabRowNoGeneration', async () => {
            await page.locator('#avereth-tab-quests').focus();
            for (const k of ['ArrowRight', 'ArrowRight', 'ArrowLeft', 'End', 'Home']) { await page.keyboard.press(k); await page.waitForTimeout(80); }
        });
        checks.keysTabRowMove = await page.evaluate(() => document.activeElement?.getAttribute('role') === 'tab');
        await still('keysAfterTabClickNoGeneration', async () => {
            await page.locator('#avereth-tab-inventory').click();
            await page.keyboard.press('ArrowRight'); await page.waitForTimeout(80); await page.keyboard.press('ArrowLeft');
        });
        await closeAll();
        await still('keysSelectNoGeneration', async () => {
            await openPane(page, 'rest');
            await page.locator('#avereth-rest select').focus();
            for (const k of ['ArrowDown', 'ArrowDown', 'ArrowUp', 'ArrowRight', 'ArrowLeft']) { await page.keyboard.press(k); await page.waitForTimeout(80); }
        });
        checks.keysSelectStillChanges = await page.evaluate(() => document.querySelector('#avereth-rest select')?.selectedIndex === 1);
        await closeAll();
        await still('keysButtonNoGeneration', async () => {
            await openPane(page, 'quests');
            await page.locator('[data-av-abandon]').first().focus();
            for (const k of ['ArrowRight', 'ArrowLeft', 'ArrowDown']) { await page.keyboard.press(k); await page.waitForTimeout(80); }
        });
        await closeAll();
        // Ctrl+Enter (SillyTavern: regenerate, after its own question) and Alt+Enter (continue) on a tab
        await still('keysCtrlEnterNoGeneration', async () => { await page.locator('#avereth-tab-quests').focus(); await page.keyboard.press('Control+Enter'); });
        await still('keysAltEnterNoGeneration', async () => { await page.locator('#avereth-tab-quests').focus(); await page.keyboard.press('Alt+Enter'); });
        await closeAll();
        // SillyTavern's keys outside the action area are untouched: a listener of its kind on the document still gets the
        // arrow pressed with no control focused, and does not get the one pressed on a tab
        const reach = await page.evaluate(async () => {
            const got = []; const probe = (e) => got.push(e.key);
            document.addEventListener('keydown', probe);
            const press = (el, key) => el.dispatchEvent(new KeyboardEvent('keydown', { key, bubbles: true, cancelable: true }));
            document.activeElement?.blur();
            press(document.body, 'ArrowUp');
            press(document.querySelector('#avereth-tab-quests'), 'ArrowUp');
            press(document.querySelector('#send_textarea'), 'ArrowUp');
            document.removeEventListener('keydown', probe);
            return got;
        });
        checks.keysOutsideReachST = reach.length === 2 && reach.every((k) => k === 'ArrowUp');
        notes.keysOutside = reach;
        // ------------------------------------------------------------ A / B6: a double-click on an action with a second step
        await seed(structuredClone(SC.s08_handel.chat));
        await openPane(page, 'quests');
        const quest = await page.evaluate(() => document.querySelector('[data-av-abandon]')?.dataset.avAbandon || null);
        await still('dblAbandonNoSend', async () => {
            await page.locator(`[data-av-abandon="${quest}"]`).dblclick();
            await page.waitForTimeout(200);
            checks.dblAbandonRowShown = await page.locator(`[data-av-abandon-yes="${quest}"]`).isVisible();
            const u = await ui();
            checks.dblAbandonNoDraft = !u.draft && !/Aufgeben/.test(u.input);
        }, 2500);
        await shot('dbl_abandon');
        await tryClick(`[data-av-abandon-no="${quest}"]`);
        await idle();
        await openPane(page, 'inventory');
        const piece = await page.evaluate(() => document.querySelector('[data-av-drop-ask]')?.dataset.avDropAsk || null);
        checks.dropAskOffered = !!piece;
        await still('dblDropNoSend', async () => {
            if (!piece) return;
            await page.locator(`[data-av-drop-ask="${piece}"]`).dblclick();
            await page.waitForTimeout(200);
            checks.dblDropRowShown = await page.locator(`[data-av-drop-yes="${piece}"]`).isVisible();
        }, 2000);
        if (piece) await tryClick('[data-av-cancel]');
        await idle();
        await openPane(page, 'sheet');
        await still('dblClassLaterNoSend', async () => {
            await page.locator('[data-av-decline="dec.class.e"]').dblclick();
            await page.waitForTimeout(200);
            checks.dblClassLaterRowShown = await page.locator('[data-av-decline-yes="dec.class.e"]').isVisible();
        }, 2000);
        await tryClick('[data-av-growth-no]');
        await idle();
        // .277 (ENT-40): the point stepper this check double-clicked is gone with the distribution area (#assign stays);
        // that repeated clicks on the same control still act is the guard's rule (tests/ui/r276_input.test.js)
        checks.noStepperLeft = await page.locator('#avereth-sheet [data-av-pt-plus], #avereth-sheet [data-av-assign]').count() === 0;
        await closeAll();
        // a deliberate slow confirmation still acts: give up the contract (a narrated turn)
        await seed(structuredClone(SC.s08_handel.chat));
        await openPane(page, 'quests');
        await page.locator(`[data-av-abandon="${quest}"]`).click();
        await deliberate();
        const n = calls.length;
        await page.locator(`[data-av-abandon-yes="${quest}"]`).click();
        await page.waitForTimeout(500);
        await idle();
        const gaveUp = await snap();
        checks.slowConfirmActs = calls.length > n && gaveUp.quests[quest] !== 'active';
        notes.slowConfirm = { calls: calls.length - n, status: gaveUp.quests[quest] };
        // ------------------------------------------------------------ A / B7: a double-click on every tab
        for (const sc of ['s09_party', 's08_handel', 's01_stadt', 's07_kampf']) {
            await seed(structuredClone(SC[sc].chat));
            const tabs = await page.evaluate(() => [...document.querySelectorAll('#avereth-tabs .av-tab')].filter((b) => !b.hidden && !b.disabled).map((b) => b.dataset.avTab));
            const bad = [];
            await still(`dblTabs_${sc}`, async () => {
                for (const k of tabs) {
                    await closeAll();
                    await page.locator(`#avereth-tab-${k}`).dblclick();
                    await page.waitForTimeout(250);
                    const u = await ui();
                    if (u.draft || u.open.length !== 1 || u.open[0] !== k) bad.push({ k, draft: u.draft, chip: u.chip, open: u.open });
                }
            });
            checks[`dblTabsPaneOnly_${sc}`] = bad.length === 0;
            notes[`dblTabs_${sc}`] = { tabs, bad };
            await closeAll();
        }
        // ------------------------------------------------------------ A / B7: dismissing and disbanding ask again
        await seed(structuredClone(SC.s09_party.chat));
        const party0 = await snap();
        const member = Object.entries(party0.members).find(([, m]) => m !== 'left')?.[0];
        await openPane(page, 'party');
        await still('partyAsksNoSend', async () => {
            await tryClick(`#avereth-party-panel [data-party-action="remove"][data-ref="${member}"]`);
            checks.removeAsks = await page.locator('#avereth-party-panel [data-party-yes="remove"]').isVisible()
                && /wirklich aus der Party entlassen/.test(await page.locator('#avereth-party-panel [data-party-ask="remove"]').innerText());
            await tryClick('#avereth-party-panel [data-party-ask="remove"] button:not([data-party-yes])');
            await openPane(page, 'party');
            await tryClick('#avereth-party-panel [data-party-action="disband"]');
            checks.disbandAsks = await page.locator('#avereth-party-panel [data-party-yes="disband"]').isVisible();
            await shot('party_disband_asks');
            await tryClick('#avereth-party-panel [data-party-ask="disband"] button:not([data-party-yes])');
            await openPane(page, 'party');
            // a double-click on "Entfernen" opens the question only
            await page.locator(`#avereth-party-panel [data-party-action="remove"][data-ref="${member}"]`).dblclick({ timeout: 3000 }).catch(() => {});
            await page.waitForTimeout(200);
            checks.dblRemoveAsksOnly = await page.locator('#avereth-party-panel [data-party-yes="remove"]').isVisible();
        }, 2000);
        // the deliberate confirmation dismisses (a system action, no model call)
        await deliberate();
        const m0 = calls.length;
        await tryClick('#avereth-party-panel [data-party-yes="remove"]');
        await page.waitForTimeout(500);
        await idle();
        const party1 = await snap();
        checks.removeConfirmedActs = party1.members[member] === 'left' && calls.length === m0;
        notes.remove = { member, before: party0.members[member], after: party1.members[member], calls: calls.length - m0 };
        // ------------------------------------------------------------ B / C1, B4: a journey whose world reading comes later
        const card = () => page.evaluate(() => {
            const chat = document.querySelector('#chat'), el = [...chat.querySelectorAll('.av-turncard')].at(-1);
            if (!el) return null;
            const a = chat.getBoundingClientRect(), b = el.getBoundingClientRect();
            const visible = Math.max(0, Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top));
            return { text: el.textContent, height: Math.round(b.height), visible: Math.round(visible), full: visible >= b.height - 1, inLast: !!el.closest('.last_mes'), top: chat.scrollTop };
        });
        const journey = async (tag) => {
            await openPane(page, 'travel');
            const pick = await page.evaluate(() => [...document.querySelectorAll('#avereth-travel [data-avereth-travel]')].filter((b) => !b.disabled && /^go:loc\.[^:]+:$/.test(b.dataset.averethTravel))
                .map((b) => ({ key: b.dataset.averethTravel, label: b.querySelector('.av-option-title')?.textContent || '' }))[0] || null);
            if (!pick) return null;
            const to = pick.key.split(':')[1];
            replies = { narrator: `He sets off and reaches the place before long. ${tag}`,
                extract: JSON.stringify({ scene: 'here', expected: { 1: { arrived: true, at: to, with: null } }, deltas: [{ seq: 1, type: 'arrive', at: to, with: null, forced_by: null }], memory: null }) };
            await page.locator(`[data-avereth-travel="${pick.key}"]`).click();
            await page.waitForTimeout(150);
            await page.locator('#avereth-action-send').click();
            return { to, label: pick.label };
        };
        await seed(structuredClone(SC.s01_stadt.chat));
        await page.evaluate(() => { const c = document.querySelector('#chat'); c.scrollTop = c.scrollHeight; });
        const go1 = await journey('HUB_WORLD_DELAY');
        checks.journeyOffered = !!go1;
        if (go1) {
            const during = await page.waitForFunction(() => {
                const m = SillyTavern.getContext().chat.at(-1), el = document.querySelector('#chat .last_mes .av-turncard');
                return !m?.is_user && m?.extra?.avereth?.extraction?.status === 'pending' && el ? el.textContent : null;
            }, null, { timeout: 20000, polling: 50 }).then((h) => h.jsonValue()).catch(() => '');
            await shot('card_while_reading');
            await idle();
            await page.waitForFunction(() => SillyTavern.getContext().chat.at(-1)?.extra?.avereth?.extraction?.status === 'applied', null, { timeout: 20000 }).catch(() => {});
            await page.waitForTimeout(800);
            const done = await card();
            replies = null;
            notes.journey = { go1, during, done };
            checks.readingCardNoFalseInterruption = /Weltabgleich läuft/.test(during) && !/nicht erreicht|unterbrochen|Nicht angekommen/.test(during);
            checks.readingCardNamesPlace = !!done && /Ort: /.test(done.text) && !/nicht erreicht|unterbrochen|Weltabgleich läuft/.test(done.text);
            // B4: the newest card is in view after the turn (the chat stood at its end)
            checks.cardInViewAfterJourney = !!done && done.inLast && done.full;
            await shot('card_after_journey');
        }
        // B4: a system action (a rest of 30 minutes): its card is in view
        await closeAll();
        await page.evaluate(() => { const c = document.querySelector('#chat'); c.scrollTop = c.scrollHeight; });
        await openPane(page, 'rest');
        await page.locator('#avereth-rest select').selectOption('30');
        await page.locator('#avereth-rest button').click();
        await page.waitForTimeout(500);
        await idle();
        await page.waitForTimeout(500);
        const rested = await card();
        notes.rest = rested;
        checks.cardInViewAfterSystemAction = !!rested && rested.inLast && rested.full && /\+30 min/.test(rested.text);
        await shot('card_after_rest');
        // B4: a player who scrolled up while the reading runs keeps his place when the card changes
        await closeAll();
        const go2 = await journey('HUB_WORLD_DELAY');
        if (go2) {
            await page.waitForFunction(() => SillyTavern.getContext().chat.at(-1)?.extra?.avereth?.extraction?.status === 'pending', null, { timeout: 20000, polling: 50 }).catch(() => {});
            // what he reads: the first message in view and where it stands (the browser's scroll anchoring may move
            // scrollTop by a few pixels to keep exactly that in place; a jump to the end would move it by hundreds)
            const view = () => page.evaluate(() => {
                const c = document.querySelector('#chat'), top = c.getBoundingClientRect().top;
                const m = [...c.querySelectorAll('.mes')].find((x) => x.getBoundingClientRect().bottom > top + 1);
                return { mesid: m?.getAttribute('mesid'), at: Math.round((m?.getBoundingClientRect().top ?? 0) - top), fromEnd: Math.round(c.scrollHeight - c.scrollTop - c.clientHeight) };
            });
            // a player scrolls up a moment after the reply came (SillyTavern's own scroll after rendering is done by then)
            await page.waitForTimeout(300);
            await page.evaluate(() => { const c = document.querySelector('#chat'); c.scrollTop = Math.max(0, c.scrollTop - 600); });
            await page.waitForTimeout(200);
            const before = await view();
            await idle();
            await page.waitForTimeout(800);
            const after = await view();
            replies = null;
            notes.scrolledUp = { before, after };
            // the same message in view at about the same place (the browser's scroll anchoring moves it by a few pixels
            // when an older card above is taken away), the scroll up in effect, and no jump to the end
            checks.scrolledUpKeepsPlace = before.fromEnd > 300 && before.mesid === after.mesid && Math.abs(after.at - before.at) <= 16 && after.fromEnd > 300;
        }
        // ------------------------------------------------------------ C / B2: a thing beside a person who is not with him
        await seed(structuredClone(SC.s01_stadt.chat.slice(0, 99)));
        await openPane(page, 'present');
        const ground = await page.evaluate(() => [...document.querySelectorAll('#avereth-present li')].filter((li) => /weir basket/.test(li.textContent))
            .map((li) => ({ text: li.textContent, take: !!li.querySelector('[data-av-take]') }))[0] || null);
        notes.basket = ground;
        checks.takeBesidePersonNotOffered = !!ground && !ground.take && /Jemand ist hier/.test(ground.text);
        await shot('take_beside_person');
        await closeAll();
        // ------------------------------------------------------------ C / C4: the inventory with a foe at hand
        await seed(structuredClone(SC.s01_stadt.chat.slice(0, 35)));
        await openPane(page, 'inventory');
        const inv = await page.evaluate(() => ({ note: document.querySelector('#avereth-inventory')?.textContent.includes('Gegner in der Nähe') || false,
            quick: document.querySelectorAll('#avereth-inventory [data-av-drop], #avereth-inventory [data-av-drop-ask], #avereth-inventory [data-av-equip], #avereth-inventory [data-av-unequip], #avereth-inventory [data-av-use-now]').length }));
        notes.inventoryFoes = inv;
        checks.adminClosedWithFoes = inv.note && inv.quick === 0;
        await shot('inventory_foes');
        await closeAll();
        // ------------------------------------------------------------ C / B8: the learning durations in the evening and at noon
        const durations = async () => {
            await openPane(page, 'sheet');
            const box = page.locator('#avereth-sheet [data-av-learn-box] > summary');
            if (await box.count()) { await box.click(); await page.waitForTimeout(100); }
            return page.evaluate(() => [...document.querySelectorAll('#avereth-sheet [data-av-learn-duration] option')].map((o) => o.textContent));
        };
        await seed(structuredClone(SC.s01_stadt.chat.slice(0, 75)));
        const evening = await durations();
        await closeAll();
        await seed(structuredClone(SC.s10_charakter.chat.slice(0, 83)));
        const noon = await durations();
        await closeAll();
        notes.durations = { evening, noon };
        checks.untilEveningNotOfferedLate = evening.length > 0 && !evening.some((t) => /Bis zum Abend/.test(t));
        checks.untilEveningNamesEnd = noon.includes('Bis zum Abend – 18:00, 4 h 55 min');
    } finally {
        replies = null;
        fs.writeFileSync(path.join(out, 'fix276_notes.json'), JSON.stringify({ notes, shots }, null, 2));
    }
    return checks;
}

/**
 * .276: a new mock campaign on this build, started fresh by run_c.mjs (greeting, creation): a narrated turn, a system
 * action (rest) and a typed journey; saved, the page reloaded and the chat opened again (the fold, the status bar, the
 * projection and the turn cards are the same); one more turn; a swipe of the last answer and back (a revision); saved
 * and reloaded once more. No archived state is used.
 */
export async function campaignSmoke({ page, idle, calls, send, getDriver, setDriver, out }) {
    const base = '/scripts/extensions/third-party/avereth-engine/';
    const checks = {}, notes = {};
    const look = () => page.evaluate(async (base) => {
        const c = SillyTavern.getContext(), { foldChat } = await import(base + 'src/host.js'), f = foldChat(c.chat), s = f.state, sh = s.entities.pc.sheet;
        const events = c.chat.reduce((n, m) => n + (m.extra?.avereth?.events?.length || 0), 0);
        return { length: c.chat.length, events, errors: (f.errors || []).length, turn: s.turn, minute: s.clock.minute, at: s.scene.at, hp: sh.hp, mp: sh.mp, coin: sh.coin_cp,
            quests: Object.keys(s.quests || {}).length, verify: globalThis.averethProjection?.verify?.() ?? null,
            status: document.querySelector('#avereth-statusbar')?.innerText.replace(/\s+/g, ' ').trim() || '', cards: document.querySelectorAll('#chat .av-turncard').length,
            last: { swipe: c.chat.at(-1)?.swipe_id ?? 0, swipes: c.chat.at(-1)?.swipes?.length ?? 0 } };
    }, base);
    const same = (a, b) => ['length', 'events', 'turn', 'minute', 'at', 'hp', 'mp', 'coin', 'quests'].every((k) => a[k] === b[k]);
    try {
        const start = await look();
        notes.start = start;
        checks.freshCampaign = start.errors === 0 && start.turn >= 1 && start.length >= 3;
        // a narrated turn of free text
        await send('I look around and listen for a while.');
        await idle();
        // a system action (a rest of 30 minutes from the Rasten pane)
        await openPane(page, 'rest');
        await page.locator('#avereth-rest select').selectOption('30');
        await page.locator('#avereth-rest button').click();
        await page.waitForTimeout(500);
        await idle();
        const rested = await look();
        checks.restBooked = rested.minute >= start.minute + 30 && rested.errors === 0;
        // a typed journey from "Wege & Ziele" (the reply arrives there)
        await openPane(page, 'travel');
        const pick = await page.evaluate(() => [...document.querySelectorAll('#avereth-travel [data-avereth-travel]')].filter((b) => !b.disabled && /^go:loc\.[^:]+:$/.test(b.dataset.averethTravel))
            .map((b) => b.dataset.averethTravel)[0] || null);
        notes.journey = pick;
        if (pick) {
            const to = pick.split(':')[1];
            replies = { narrator: 'He sets off and arrives before long.', extract: JSON.stringify({ scene: 'here', expected: { 1: { arrived: true, at: to, with: null } }, deltas: [{ seq: 1, type: 'arrive', at: to, with: null, forced_by: null }], memory: null }) };
            await page.locator(`[data-avereth-travel="${pick}"]`).click();
            await page.waitForTimeout(150);
            await page.locator('#avereth-action-send').click();
            await page.waitForTimeout(500);
            await idle();
            replies = null;
        }
        const played = await look();
        notes.played = played;
        checks.journeyBooked = !pick || played.at === pick.split(':')[1];
        checks.playedConsistent = played.errors === 0 && played.verify === true && played.cards > 0;
        // saved, the page reloaded and the chat opened again
        await getDriver().reload();
        setDriver();
        await idle();
        const reloaded = await look();
        notes.reloaded = reloaded;
        checks.reloadSameState = same(played, reloaded) && reloaded.errors === 0 && reloaded.verify === true;
        checks.reloadSameStatus = reloaded.status === played.status && reloaded.cards > 0;
        // one more turn after the reload
        await send('I nod and wait a moment.');
        await idle();
        const cont = await look();
        notes.cont = cont;
        checks.continuedAfterReload = cont.length === reloaded.length + 2 && cont.events > reloaded.events && cont.errors === 0 && cont.verify === true;
        // a revision: swipe the last answer (a new version) and back
        const n = calls.length;
        await page.locator('#chat .last_mes .swipe_right').click();
        await page.waitForFunction(() => getComputedStyle(document.querySelector('#mes_stop')).display !== 'none', null, { timeout: 3000 }).catch(() => {});
        await idle();
        const swiped = await look();
        notes.swiped = { ...swiped, calls: calls.length - n };
        checks.swipeNewVersion = swiped.last.swipe === 1 && swiped.last.swipes === 2 && swiped.errors === 0 && swiped.verify === true && calls.length > n;
        await page.locator('#chat .last_mes .swipe_left').click();
        await page.waitForTimeout(600);
        await idle();
        const back = await look();
        notes.back = back;
        checks.swipeBackSameState = back.last.swipe === 0 && same(cont, back) && back.errors === 0 && back.verify === true;
        await getDriver().reload();
        setDriver();
        await idle();
        const again = await look();
        notes.again = again;
        checks.revisionSavedAndReloaded = same(back, again) && again.last.swipe === 0 && again.last.swipes === 2 && again.errors === 0 && again.verify === true;
    } finally {
        replies = null;
        fs.writeFileSync(path.join(out, 'campaign276_notes.json'), JSON.stringify(notes, null, 2));
    }
    return checks;
}
