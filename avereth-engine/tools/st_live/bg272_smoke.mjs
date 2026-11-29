// E5/M2 (build .272, UI masterplan §6.7, D6, F7): the scene background in the real SillyTavern host, with artificial test
// images only (plain colour pictures written into the sandbox's own backgrounds folder and taken away again afterwards;
// a file of the same name that was there before is never touched). Archived game states are loaded. Checked: the picture
// follows the place and the time of day of the confirmed state (a Guild hall by day, the evening variant, a Dungeon's
// gate and its inside, the road), a missing file changes nothing and asks the server for nothing, SillyTavern's own lock
// of the chat wins, a hand choice in SillyTavern wins until the next confirmed change of place, the player's own picture
// of a place (settings, explicit) comes first and goes again, switching it off shows SillyTavern's own background again,
// no provider call and no event, SillyTavern's own background is never written by the engine.
import fs from 'node:fs';
import path from 'node:path';
import zlib, { gunzipSync } from 'node:zlib';

const CRC = Array.from({ length: 256 }, (_, n) => { let c = n; for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1; return c >>> 0; });
const crc32 = (buf) => { let c = 0xffffffff; for (const b of buf) c = CRC[(c ^ b) & 0xff] ^ (c >>> 8); return (c ^ 0xffffffff) >>> 0; };
/** A plain colour PNG (no third-party picture). */
export function solidPng(w, h, [r, g, b]) {
    const raw = Buffer.alloc((w * 3 + 1) * h);
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) raw.set([r, g, b], y * (w * 3 + 1) + 1 + x * 3);
    const chunk = (type, data) => {
        const len = Buffer.alloc(4); len.writeUInt32BE(data.length);
        const td = Buffer.concat([Buffer.from(type, 'ascii'), data]);
        const crc = Buffer.alloc(4); crc.writeUInt32BE(crc32(td));
        return Buffer.concat([len, td, crc]);
    };
    const ihdr = Buffer.alloc(13); ihdr.writeUInt32BE(w, 0); ihdr.writeUInt32BE(h, 4); ihdr.set([8, 2, 0, 0, 0], 8);
    return Buffer.concat([Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]), chunk('IHDR', ihdr), chunk('IDAT', zlib.deflateSync(raw)), chunk('IEND', Buffer.alloc(0))]);
}

const IMAGES = {
    'avereth_guild_hall.png': [150, 104, 52], 'avereth_guild_hall_evening.png': [120, 60, 90], 'avereth_dungeon_gate.png': [60, 70, 60],
    'avereth_old_crown_catacombs_inside.png': [40, 40, 70], 'avereth_road.png': [110, 130, 80], 'avereth_city.png': [130, 90, 70],
    'avereth_default.png': [70, 60, 50], 'avtest_hand.png': [200, 30, 30], 'avtest_lock.png': [30, 30, 200], 'avtest_mine.png': [30, 160, 160],
};

export async function bgSmoke({ page, idle, calls, onReload, out, user }) {
    const engine = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..', '..');
    const SC = JSON.parse(gunzipSync(fs.readFileSync(path.join(engine, 'tests/ui/fixtures/scenarios.json.gz')))).scenarios;
    const dir = path.join(user, 'backgrounds');
    const written = [];
    const checks = {}, shots = [], missing = [];
    const onResponse = (r) => { if (/\/backgrounds\//.test(r.url()) && r.status() >= 400) missing.push(`${r.status()} ${r.url()}`); };
    page.on('response', onResponse);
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
    const state = () => page.evaluate(() => ({ ...globalThis.averethBackground?.state(), bg1: document.getElementById('bg1')?.style.backgroundImage || '',
        layer: document.getElementById('avereth-scene-bg')?.style.backgroundImage || '' }));
    // the picture is shown once it has loaded: wait for it (or for the layer to be off)
    const shows = async (file, ms = 6000) => {
        try {
            await page.waitForFunction((file) => { const s = globalThis.averethBackground?.state(); return file ? s?.on && s.shown?.file === file : !s?.on; }, file, { timeout: ms, polling: 100 });
            return true;
        } catch { return false; }
    };
    const events = () => page.evaluate(() => SillyTavern.getContext().chat.reduce((n, m) => n + (m.extra?.avereth?.events?.length || 0), 0));
    const shot = async (name, width = 1180) => {
        await page.setViewportSize({ width, height: 900 });
        await page.waitForTimeout(400);
        const file = path.join(out, `bg272_${name}_${width}.png`);
        await page.screenshot({ path: file }).catch(() => {});
        shots.push(path.basename(file));
    };
    try {
        fs.mkdirSync(dir, { recursive: true });
        for (const [name, rgb] of Object.entries(IMAGES)) {
            const f = path.join(dir, name);
            if (fs.existsSync(f)) continue; // never touch a file that was there
            fs.writeFileSync(f, solidPng(64, 36, rgb));
            written.push(f);
        }
        checks.testImagesWritten = written.length === Object.keys(IMAGES).length;
        await page.setViewportSize({ width: 1180, height: 900 });
        const n0 = calls.length;
        const bg1Before = (await state()).bg1;
        // a Guild hall by day (Alderwatch, lore place)
        await seed(structuredClone(SC.s02_gildenbrett.chat));
        const e0 = await events();
        checks.hallByDay = await shows('avereth_guild_hall.png');
        await shot('hall_day');
        // the evening variant first (Ashbridge Guild hall, 19:15)
        await seed(structuredClone(SC.s01_stadt.chat.slice(0, 67)));
        checks.eveningVariant = await shows('avereth_guild_hall_evening.png');
        await shot('hall_evening');
        // a Dungeon's gate and its inside apart
        await seed(structuredClone(SC.s01_stadt.chat.slice(0, 65)));
        checks.dungeonGate = await shows('avereth_dungeon_gate.png');
        await shot('dungeon_gate');
        await seed(structuredClone(SC.s07_kampf.chat));
        checks.dungeonInside = await shows('avereth_old_crown_catacombs_inside.png');
        // the road
        await seed(structuredClone(SC.s05_pulse_halt.chat));
        checks.road = await shows('avereth_road.png');
        await shot('road', 760);
        await page.setViewportSize({ width: 1180, height: 900 });
        // a stall of the market: neither a market nor an inside picture exists; the town's is shown and nothing is asked for
        await seed(structuredClone(SC.s08_handel.chat));
        checks.missingFallsBack = await shows('avereth_city.png');
        // SillyTavern's lock of this chat wins (its own #bg1 shows the locked picture); unlocked again, the layer is back
        await page.evaluate(async () => { const c = SillyTavern.getContext(); c.chatMetadata.custom_background = 'url("backgrounds/avtest_lock.png")'; await c.saveChat(); await c.reloadCurrentChat(); });
        onReload(); await idle();
        checks.lockWins = (await shows(null)) && /avtest_lock/.test((await state()).bg1);
        await page.evaluate(async () => { const c = SillyTavern.getContext(); delete c.chatMetadata.custom_background; await c.saveChat(); await c.reloadCurrentChat(); });
        onReload(); await idle();
        checks.unlockShowsAgain = await shows('avereth_city.png');
        // a hand choice in SillyTavern wins until the next confirmed change of place (the next answer of the archived chat)
        await seed(structuredClone(SC.s01_stadt.chat.slice(0, 65)));
        await shows('avereth_dungeon_gate.png');
        await page.waitForTimeout(2300); // past the quiet time after the chat change
        await page.evaluate(() => { document.getElementById('bg1').style.backgroundImage = 'url("backgrounds/avtest_hand.png")'; });
        checks.handChoiceYields = await shows(null);
        await page.evaluate(async (next) => {
            const c = SillyTavern.getContext();
            for (const m of next) { c.chat.push({ ...m, name: m.is_user ? c.name1 : c.name2 }); c.addOneMessage(c.chat.at(-1)); }
            await c.eventSource.emit(c.eventTypes.CHARACTER_MESSAGE_RENDERED, c.chat.length - 1, 'normal');
        }, structuredClone(SC.s01_stadt.chat.slice(65, 67)));
        checks.placeChangeEndsHandChoice = await shows('avereth_guild_hall_evening.png');
        await page.evaluate((bg) => { document.getElementById('bg1').style.backgroundImage = bg; }, bg1Before);
        // the player's own picture of this place: an explicit settings action, first in the order, and taken away again
        await seed(structuredClone(SC.s02_gildenbrett.chat));
        await shows('avereth_guild_hall.png');
        const mapBefore = await page.evaluate(() => JSON.stringify(SillyTavern.getContext().extensionSettings.avereth.backgroundMap || {}));
        checks.mapEmptyBefore = mapBefore === '{}';
        await page.evaluate(() => document.getElementById('avereth_bg_here').click());
        await page.waitForFunction(() => !!document.querySelector('#avereth_bgmap select[data-key="loc.alderwatch.guild_hall"]'), null, { timeout: 5000 }).catch(() => {});
        await page.evaluate(() => { const sel = document.querySelector('#avereth_bgmap select[data-key="loc.alderwatch.guild_hall"]'); sel.value = 'avtest_mine.png'; sel.dispatchEvent(new Event('change')); });
        checks.manualFirst = await shows('avtest_mine.png');
        checks.manualSaved = await page.evaluate(() => SillyTavern.getContext().extensionSettings.avereth.backgroundMap?.['loc.alderwatch.guild_hall'] === 'avtest_mine.png');
        await shot('manual');
        await page.evaluate(() => { const row = document.querySelector('#avereth_bgmap select[data-key="loc.alderwatch.guild_hall"]')?.parentElement; [...row.querySelectorAll('.menu_button')].find((b) => /Entfernen/.test(b.textContent))?.click(); });
        checks.manualRemoved = (await shows('avereth_guild_hall.png')) && await page.evaluate(() => !('loc.alderwatch.guild_hall' in (SillyTavern.getContext().extensionSettings.avereth.backgroundMap || {})));
        // a place the story made: his picture holds in its own campaign only (the same chat as another campaign: another
        // seed). The Copper Kettle, Ashbridge, 19:30
        const kettle = structuredClone(SC.s01_stadt.chat.slice(0, 73));
        await seed(kettle);
        await shows('avereth_city.png');
        const kettleKey = await page.evaluate(() => { const c = SillyTavern.getContext(); const seed = c.chat[0].extra.avereth.events.find((e) => e.t === 'campaign.started').d.seed; return `${seed}:loc.ashbridge.the_copper_kettle`; });
        await page.evaluate(() => document.getElementById('avereth_bg_here').click());
        await page.waitForFunction((k) => !!document.querySelector(`#avereth_bgmap select[data-key="${k}"]`), kettleKey, { timeout: 5000 }).catch(() => {});
        await page.evaluate((k) => { const sel = document.querySelector(`#avereth_bgmap select[data-key="${k}"]`); sel.value = 'avtest_mine.png'; sel.dispatchEvent(new Event('change')); }, kettleKey);
        checks.generatedKeyPerCampaign = /^\d+:loc\.ashbridge\.the_copper_kettle$/.test(kettleKey) && await page.evaluate((k) => SillyTavern.getContext().extensionSettings.avereth.backgroundMap?.[k] === 'avtest_mine.png', kettleKey);
        checks.generatedOwnCampaign = await shows('avtest_mine.png');
        const other = structuredClone(kettle);
        other[0].extra.avereth.events.find((e) => e.t === 'campaign.started').d.seed = 99991;
        await seed(other);
        checks.generatedNotInOtherCampaign = await shows('avereth_city.png');
        await page.evaluate((k) => { const row = document.querySelector(`#avereth_bgmap select[data-key="${k}"]`)?.parentElement; [...row.querySelectorAll('.menu_button')].find((b) => /Entfernen/.test(b.textContent))?.click(); }, kettleKey);
        checks.mapEmptyAfter = await page.evaluate(() => JSON.stringify(SillyTavern.getContext().extensionSettings.avereth.backgroundMap || {}) === '{}');
        await seed(structuredClone(SC.s02_gildenbrett.chat));
        await shows('avereth_guild_hall.png');
        // switched off: SillyTavern's own background again, untouched; on again: the picture is back
        await page.evaluate(() => { const b = document.getElementById('avereth_scenebg'); b.checked = false; b.dispatchEvent(new Event('change')); });
        checks.offShowsOwn = (await shows(null)) && (await state()).bg1 === bg1Before;
        await page.evaluate(() => { const b = document.getElementById('avereth_scenebg'); b.checked = true; b.dispatchEvent(new Event('change')); });
        // the toggle redraws on the next confirmed change; a swipe-free redraw comes with the next render event
        await page.evaluate(async () => { const c = SillyTavern.getContext(); await c.eventSource.emit(c.eventTypes.CHARACTER_MESSAGE_RENDERED, c.chat.length - 1, 'normal'); });
        checks.onAgain = await shows('avereth_guild_hall.png');
        checks.noEventNoCall = calls.length === n0 && (await events()) === e0;
        checks.noMissingRequest = missing.length === 0;
        checks.stBackgroundUntouched = (await state()).bg1 === bg1Before && await page.evaluate(() => !SillyTavern.getContext().chatMetadata.custom_background);
    } finally {
        page.off('response', onResponse);
        for (const f of written) { try { fs.unlinkSync(f); } catch {} }
        fs.writeFileSync(path.join(out, 'bg272_smoke.json'), JSON.stringify({ checks, shots, missing, written: written.map((f) => path.basename(f)) }, null, 1));
    }
    return checks;
}
