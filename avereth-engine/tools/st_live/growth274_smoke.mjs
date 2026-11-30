// E8/E9 (M4, build .274, UI masterplan §6.6, §6.8, F8): the Charakter pane, the payment card and the Dungeon map in the
// real SillyTavern host, on archived game states (tests/ui/fixtures/scenarios.json.gz). Checked: the Stat Points are one
// #assign after a second step, without a model call; the Skill evolution is accepted as a typed turn after a second step
// without a planner call; the class choice can be postponed; learning makes a draft and books nothing until it is sent;
// a payment card in the status bar is paid by exactly #pay <id> after a second step; the map tab shows the known parts
// and ways, its click makes the travel draft of "Wege & Ziele" (no event, no call), Enter works, and screenshots.
import fs from 'node:fs';
import path from 'node:path';
import { gunzipSync } from 'node:zlib';
import { openPane, closePane } from './hub_helpers.mjs';

let replies = null;
export const growthResponse = (purpose, request) => (typeof replies?.[purpose] === 'function' ? replies[purpose](request) : replies?.[purpose]);

export async function growthSmoke({ page, idle, calls, onReload, out }) {
    const base = '/scripts/extensions/third-party/avereth-engine/';
    const engine = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..', '..');
    const SC = JSON.parse(gunzipSync(fs.readFileSync(path.join(engine, 'tests/ui/fixtures/scenarios.json.gz')))).scenarios;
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
        const c = SillyTavern.getContext(), { foldChat } = await import(base + 'src/host.js'), f = foldChat(c.chat), s = f.state, sh = s.entities.pc.sheet;
        const last = c.chat.findLast((m) => m.is_user);
        return { length: c.chat.length, errors: f.errors.length, stats: sh.stats, free: sh.free_points || 0, coin: sh.coin_cp,
            skills: Object.keys(sh.skills || {}), decisions: (s.decisions || []).map((d) => d.id), evolution: sh.evolution?.id || null,
            input: last?.extra?.avereth_action_input ? { kind: last.extra.avereth_action_input.selection?.kind, mode: last.extra.avereth_action_input.mode } : null,
            events: c.chat.reduce((n, m) => n + (m.extra?.avereth?.events?.length || 0), 0) };
    }, base);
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
        const file = path.join(out, `growth274_${name}_${width}.png`);
        await page.screenshot({ path: file }).catch(() => {});
        shots.push(path.basename(file));
    };
    const click = async (sel) => { await page.locator(sel).first().click(); };
    const EVO = 'dec.skill.evo_mage_flame_lance_rank_enc_t33_enc_t36';
    try {
        await page.setViewportSize({ width: 1180, height: 900 });
        // ---------------------------------------------------------------- E8: the Charakter pane of an E Mage
        await seed(structuredClone(SC.s10_charakter.chat.slice(0, 83)));
        const start = await snap();
        await quiet('sheetOpenNoCall', async () => { await openPane(page, 'sheet'); await page.waitForTimeout(120); });
        checks.offersShown = await page.locator(`[data-av-accept="${EVO}"]`).isVisible() && await page.locator('[data-av-accept="class.e.arcane"]').isVisible();
        // .277 (ENT-40, User21 UI-10): no distribution area in the pane any more; it names the free points and #assign
        await quiet('pointsHintNoCall', async () => {
            const text = await page.locator('#avereth-sheet').innerText();
            checks.assignHint = new RegExp(`${start.free} freie Attributpunkte – verteilen mit #assign`).test(text);
            checks.noAllocator = await page.locator('#avereth-sheet [data-av-pt-plus], #avereth-sheet [data-av-assign]').count() === 0;
        });
        await shot('sheet_assign');
        let n = calls.length;
        await closePane(page, 'sheet').catch(() => {});
        await page.fill('#send_textarea', '#assign INT 2 WIL 1');
        await page.click('#send_but');
        await idle();
        const assigned = await snap();
        checks.assignNoCall = calls.length === n;
        checks.assignBooked = assigned.stats.INT === start.stats.INT + 2 && assigned.stats.WIL === start.stats.WIL + 1 && assigned.free === start.free - 3;
        // the class choice: postponed (asked again), nothing changes
        await openPane(page, 'sheet');
        await quiet('classAskNoCall', async () => { await click('[data-av-decline="dec.class.e"]'); checks.postponeAsks = await page.locator('[data-av-decline-yes="dec.class.e"]').isVisible(); await click('[data-av-growth-no]'); });
        // learning: a draft with its duration; nothing is booked before sending
        await quiet('learnDraftNoCall', async () => {
            await page.locator('#avereth-sheet [data-av-learn-box] > summary').click();
            await page.selectOption('[data-av-learn-duration]', '120');
            await click('[data-av-learn="train|learn|STR"]');
            checks.learnDraft = /Lernen: Stärke \(2 Stunden\)/.test(await page.locator('#avereth-action-chip').innerText());
        });
        // review of .275: switching a pane draft's text mode is that draft's choice; the default of fight and board drafts
        // (the extension setting actionTextMode) stays as it was (F5)
        await page.evaluate(() => { SillyTavern.getContext().extensionSettings.avereth.actionTextMode = 'hud_roleplay'; });
        await page.selectOption('#avereth-action-mode', 'hud_free');
        await page.waitForTimeout(150);
        const modeAfter = await page.evaluate(() => ({ setting: SillyTavern.getContext().extensionSettings?.avereth?.actionTextMode ?? null, draft: document.querySelector('#avereth-action-mode')?.value }));
        checks.paneModeKeepsDefault = modeAfter.draft === 'hud_free' && modeAfter.setting === 'hud_roleplay';
        await page.locator('#avereth-action-clear').click();
        // the Skill evolution: asked again, then a typed turn without a planner call
        await openPane(page, 'sheet');
        await click(`[data-av-accept="${EVO}"]`);
        checks.acceptAsks = await page.locator(`[data-av-accept-yes="${EVO}"]`).isVisible();
        await shot('sheet_accept');
        n = calls.length;
        await click(`[data-av-accept-yes="${EVO}"]`);
        await idle();
        const evolved = await snap();
        checks.acceptTyped = evolved.input?.kind === 'development.accept' && evolved.input?.mode === 'hud_roleplay' && since(n, 'plan') === 0 && since(n, 'narrator') === 1;
        checks.acceptBooked = !evolved.decisions.includes(EVO) && evolved.errors === 0;
        // ---------------------------------------------------------------- E8: a payment card of this turn
        await seed(structuredClone(SC.s07_kampf.chat.slice(0, 25)));
        const shop = await page.evaluate(async (base) => {
            const c = SillyTavern.getContext(), { foldChat } = await import(base + 'src/host.js'), s = foldChat(c.chat).state;
            const id = s.scene.present.find((x) => x !== 'pc' && s.entities[x]?.kind === 'npc' && s.entities[x]?.name);
            return { id, name: s.entities[id]?.name };
        }, base);
        const words = `I leave five copper on the counter for ${shop.name}.`;
        replies = { plan: JSON.stringify({ commands: [{ seq: 1, type: 'pay', to: shop.id, amount_cp: 5, for: null, quote: words, money: { quote: 'five copper', currency_quote: null }, recipient_quote: shop.name }] }),
            narrator: `${shop.name} looks at the coins on the counter.`, extract: JSON.stringify({ scene: 'here', expected: {}, deltas: [], memory: null }) };
        await page.fill('#send_textarea', words);
        await page.click('#send_but');
        await idle();
        replies = null;
        const card = await page.evaluate(() => document.querySelector('[data-av-pay]')?.dataset.avPay || null);
        checks.paymentCardShown = !!card;
        if (card) {
            const before = await snap();
            await quiet('payAsksNoCall', async () => { await click(`[data-av-pay="${card}"]`); checks.payAsks = await page.locator(`[data-av-pay-yes="${card}"]`).isVisible(); });
            await shot('payment');
            n = calls.length;
            await click(`[data-av-pay-yes="${card}"]`);
            await idle();
            const paid = await snap();
            checks.payNoCall = calls.length === n;
            checks.payBooked = paid.coin === before.coin - 5 && !(await page.locator('[data-av-pay]').count());
        }
        // ---------------------------------------------------------------- E9: the map of the Mossback Warrens
        await seed(structuredClone(SC.s01_stadt.chat.slice(0, 61)));
        await quiet('mapOpenNoCall', async () => { await openPane(page, 'map'); await page.waitForTimeout(150); });
        const map = await page.evaluate(async (base) => {
            const c = SillyTavern.getContext(), { foldChat } = await import(base + 'src/host.js'), { mapText, dungeonOf } = await import(base + 'src/v4/dungeon.js');
            const s = foldChat(c.chat).state, text = mapText(s, dungeonOf(s, s.scene.at));
            const rooms = [...text.matchAll(/^- (.+?)(?: \(seen, not entered\))?(?::|$)/gm)].map((x) => x[1]);
            const nodes = [...document.querySelectorAll('#avereth-map svg .av-map-node title')].map((t) => t.textContent.split(' (')[0].split(' · ')[0]);
            return { rooms, nodes, here: !!document.querySelector('#avereth-map .av-map-here'), stub: !!document.querySelector('#avereth-map [data-av-map-travel="go:new:down"]'), go: document.querySelector('#avereth-map .av-map-node[data-av-map-travel]')?.dataset.avMapTravel || null };
        }, base);
        checks.mapSameRooms = map.rooms.every((r) => map.nodes.includes(r)) && map.here;
        checks.mapStubAtHere = map.stub;
        await shot('map');
        await shot('map', 760);
        await page.setViewportSize({ width: 1180, height: 900 });
        if (map.go) {
            await quiet('mapClickNoCall', async () => {
                await page.locator(`#avereth-map [data-av-map-travel="${map.go}"]`).first().click();
                checks.mapClickDraft = /^Reise: /.test(await page.locator('#avereth-action-chip > span[role="status"]').innerText());
                await page.locator('#avereth-action-clear').click();
                await openPane(page, 'map');
                await page.locator(`#avereth-map [data-av-map-travel="${map.go}"]`).first().focus();
                await page.keyboard.press('Enter');
                checks.mapEnterDraft = /^Reise: /.test(await page.locator('#avereth-action-chip > span[role="status"]').innerText());
                await page.locator('#avereth-action-clear').click();
            });
        }
    } finally {
        replies = null;
        fs.writeFileSync(path.join(out, 'growth274_smoke.json'), JSON.stringify({ checks, shots }, null, 1));
    }
    return checks;
}
