// Disposable SillyTavern, as for stage_smoke. The only argument is the User32
// snapshot_02 JSONL in the documentation checkout. Never write into that source.
import assert from 'node:assert/strict';
import { pathToFileURL } from 'node:url';
import { runPlaytest } from './stage_smoke.mjs';
import { source } from './stage_replay.mjs';

export function guildTour(file) {
    const chat = source(file);
    return async ({ page, seed, check, details, status, calls, idle, shot }) => {
        const open = async (n, pulse = false) => {
            const prefix = structuredClone(chat.slice(0, n));
            // One deterministic alternate seed on a fresh copy. The actual
            // PULSE roll opens at 3.73 of 4 percent, with no switch in product.
            if (pulse) prefix[0].extra.avereth.events.find(e => e.t === 'campaign.started').d.seed = 32;
            await seed(prefix);
            if (!await page.locator('#avs-stage').isVisible()) await page.click('#avs-enter');
            await page.waitForSelector('#avs-pin .avs-questpin');
            assert.equal((await status()).n, n);
        };
        const player = async () => page.evaluate(async () => {
            const { foldChat, rec } = await import('/scripts/extensions/third-party/avereth-engine/src/host.js');
            const c = SillyTavern.getContext().chat, { state, errors } = foldChat(c);
            const user = c.findLast(x => x.is_user);
            const r = rec(user);
            return {
                errors: errors.length, gold: state.entities.pc.sheet.gold, level: state.entities.pc.sheet.level,
                clerk: !!state.knowledge?.['npc.clerkalderwatchguild']?.['f.pc.name'],
                plate: state.objects['obj.guild_plate']?.holder?.entity, rank: state.guild.membership?.rank,
                visible: Object.values(state.quests).filter(q => q.shown && q.status === 'listed').length,
                kind: r.action_input?.selection.kind, pulse: r.events.find(e => e.t === 'pulse.rolled')?.d.open,
                booked: r.events.filter(e => e.t === 'turn.begun').length,
                changes: r.events.filter(e => e.t === 'coin.changed').length,
                slip: r.events.find(e => e.t === 'object.marked')?.d.mark,
                receipt: r.command?.panels?.[0], panel: c.at(-1).is_system,
            };
        });
        const act = async (name, click, narrated = false) => {
            const n = (await status()).n;
            const start = calls.length;
            await click();
            await page.waitForFunction(count => SillyTavern.getContext().chat.length >= count + 2, n, { timeout: 30000 });
            await idle();
            const p = await player();
            details[name] = { ...p, calls: calls.slice(start).map(c => c.purpose) };
            console.log(name, details[name]);
            assert.equal(p.errors, 0);
            assert.equal(p.booked, 1);
            assert.equal((await status()).n, n + 2);
            if (!narrated) {
                assert.equal(calls.length, start);
                assert.match(p.receipt, /SYSTEM \/\/ GILDE/);
                assert.equal(p.panel, true);
            }
            return p;
        };
        const book = () => page.click('#avs-pin .avs-questpin');
        const register = () => page.locator('#avs-book [data-avs-guild=register]').click({ clickCount: 2 });
        const saved = async () => {
            const before = await player();
            await page.evaluate(() => SillyTavern.getContext().reloadCurrentChat());
            await idle();
            assert.deepEqual(await player(), before);
        };

        await open(7);
        await book();
        await shot('guild-registration');
        const paid = await act('registration', register);
        assert.equal(paid.gold, 30);
        assert.equal(paid.changes, 1);
        assert.equal(paid.rank, 'Novice');
        assert.equal(paid.plate, 'pc');
        assert.equal(paid.clerk, true);
        await saved();
        check.oneFeeReload = true;

        await open(11);
        const board = await act('read', () => page.click('#avs-pin [data-avs-guild=board]'));
        assert.equal(board.visible, 4);
        await book();
        await shot('guild-notices');
        await page.locator('#avs-book .g-item').filter({ hasText: 'Cull the Lone Gray Wolf' }).click();
        const take = await act('accept', () => page.getByRole('button', { name: 'Annehmen', exact: true }).click());
        assert.equal(take.visible, 3);
        assert.equal(take.kind, 'quest.accept');
        assert.equal(take.pulse, false);
        check.acceptLocal = true;

        for (const [n, gold, level, xp] of [[23, 75, 2, 173], [61, 235, 8, 1125]]) {
            await open(n);
            const hand = await act('settle' + n, () => page.click('#avs-pin [data-avs-guild=turn_in]'));
            assert.equal(hand.gold, gold);
            assert.equal(hand.level, level);
            assert.equal(hand.changes, 1);
            assert.match(hand.receipt, new RegExp(xp + ' XP'));
            assert.match(hand.slip, /COMPLETED/);
            await shot('guild-settled-' + n);
            await saved();
            check['settleReload' + n] = true;
        }

        await open(7, true);
        await book();
        const interrupted = await act('openPulse', register, true);
        assert.equal(interrupted.pulse, true);
        assert.equal(interrupted.gold, 30);
        assert.equal(interrupted.changes, 1);
        assert.equal(interrupted.receipt, undefined);
        assert.deepEqual(details.openPulse.calls, ['narrator', 'extract']);
        assert.equal((await status()).extraction, 'applied');
        await saved();
        check.pulseNarratedOnce = true;

        // A new trip, using the installed mock's board listings. The player's
        // travel record posts them. Disclosure must wait for actual arrival.
        await open(5);
        const first = calls.length;
        await page.fill('#send_textarea', '#go loc.alderwatch.guild_hall');
        await page.click('#send_but');
        await page.waitForFunction(() => SillyTavern.getContext().chat.length >= 7, null, { timeout: 35000 });
        await idle();
        const arrival = await status();
        assert.equal(arrival.place, 'loc.alderwatch.guild_hall');
        assert.equal(arrival.errors, 0);
        assert.equal(arrival.extraction, 'applied');
        const boardEvents = await page.evaluate(() => {
            const c = SillyTavern.getContext().chat;
            const before = c[5].extra.avereth.events;
            const after = c[6].extra.avereth.events;
            return {
                posted: before.filter(e => e.t === 'board.refreshed').length,
                premature: before.filter(e => e.t === 'board.shown').length,
                notices: after.find(e => e.t === 'board.shown')?.d.listings.length,
                places: after.filter(e => e.t === 'place.updated').length,
                moved: after.some(e => e.t === 'scene.moved'),
            };
        });
        details.arrival = { ...boardEvents, calls: calls.slice(first).map(c => c.purpose) };
        assert.deepEqual(boardEvents, { posted: 1, premature: 0, notices: 4, places: 4, moved: true });
        assert.deepEqual(details.arrival.calls, ['board', 'narrator', 'extract']);
        await book();
        await shot('guild-arrival');
        assert.equal(await page.locator('#avs-book .g-item').count(), boardEvents.notices);
        check.noticesOnArrival = true;
    };
}

if (import.meta.url === pathToFileURL(process.argv[1]).href)
    await runPlaytest(guildTour(process.argv[2]));
