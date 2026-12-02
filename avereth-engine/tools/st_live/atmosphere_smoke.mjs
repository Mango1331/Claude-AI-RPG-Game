// Fachplan IMM §11.2 (Build .283): the atmosphere in the real SillyTavern host, isolated mode "atmosphere"
// (node tools/st_live/isolated.mjs --mode atmosphere). Only artificial test media: plain colour 8×8 PNGs and 1-second
// silent WAVs with catalog names, written into the sandbox's own backgrounds and assets folders and taken away again
// afterwards (a file of the same name that was there before is never touched). Archived game states are loaded.
// Checked: picture, music and ambient sound follow the place; the autoplay state before the first click (a fresh page);
// a fight changes the music only and the music comes back afterwards; a missing title is silence without a failing
// request; Dynamic Audio switched on and off (its settings object) while a title plays, with the measured transition;
// "off" leaves no element loaded and asks for nothing; fast switches of off/on/mute/lock and a chat change end in one
// consistent state; the bar; no provider call and no event of the engine.
import fs from 'node:fs';
import path from 'node:path';
import { gunzipSync } from 'node:zlib';
import { solidPng } from './bg272_smoke.mjs';

/** A silent PCM WAV (mono, 8 kHz, 16 bit). */
export function silentWav(seconds = 1, rate = 8000) {
    const n = Math.round(seconds * rate), b = Buffer.alloc(44 + n * 2);
    b.write('RIFF', 0); b.writeUInt32LE(36 + n * 2, 4); b.write('WAVEfmt ', 8); b.writeUInt32LE(16, 16); b.writeUInt16LE(1, 20); b.writeUInt16LE(1, 22);
    b.writeUInt32LE(rate, 24); b.writeUInt32LE(rate * 2, 28); b.writeUInt16LE(2, 32); b.writeUInt16LE(16, 34); b.write('data', 36); b.writeUInt32LE(n * 2, 40);
    return b;
}

const IMAGES = { 'avereth_guild_hall.png': [150, 104, 52], 'avereth_ashbridge.png': [120, 90, 60], 'avereth_alderwatch.png': [110, 100, 70], 'avereth_road.png': [110, 130, 80],
    'avereth_mossback_warrens_inside.png': [40, 60, 40], 'avereth_mossback_warrens_gate.png': [60, 80, 50], 'avereth_market_01.png': [140, 120, 60], 'avereth_interior.png': [90, 70, 50] };
// music: wav titles of the pack (and the fight's two mp3 titles as WAV data: the browser reads the content); market and
// night are left out on purpose (missing); ambient: the dungeon's ogg titles as WAV data
const MUSIC = ['avereth_music_guild_kings_feast.wav', 'avereth_music_settlement_bards_tale.wav', 'avereth_music_dungeon_great_labyrinth.flac', 'avereth_music_combat_battle_theme_a.mp3',
    'avereth_music_combat_medieval_battle.mp3', 'avereth_music_boss_determined_pursuit.wav', 'avereth_music_road_exploration.wav', 'avereth_music_wilderness_forest_theme.mp3'];
const AMBIENT = ['avereth_ambient_interior_indoor_murmur.wav', 'avereth_ambient_settlement_medieval_village.wav', 'avereth_ambient_dungeon_ambient.ogg', 'avereth_ambient_dungeon_dark_cavern.ogg',
    'avereth_ambient_forest_bavarian_forest.wav', 'avereth_ambient_night_crickets.wav'];

export async function atmosphereSmoke({ page, idle, calls, onReload, out, user }) {
    const engine = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..', '..');
    const SC = JSON.parse(gunzipSync(fs.readFileSync(path.join(engine, 'tests/ui/fixtures/scenarios.json.gz')))).scenarios;
    const written = [], checks = {}, shots = [], bad = [], assets = [], timings = {};
    const dirs = { bg: path.join(user, 'backgrounds'), bgm: path.join(user, 'assets', 'bgm'), ambient: path.join(user, 'assets', 'ambient') };
    const write = (dir, name, data) => { const f = path.join(dir, name); if (fs.existsSync(f)) return; fs.writeFileSync(f, data); written.push(f); };
    const onResponse = (r) => {
        const u = r.url();
        if (/\/assets\/(bgm|ambient)\//.test(u)) assets.push(decodeURIComponent(u.split('/assets/')[1]));
        if (/\/(assets|backgrounds)\//.test(u) && r.status() >= 400) bad.push(`${r.status()} ${u}`);
    };
    page.on('response', onResponse);
    const A = () => page.evaluate(() => ({ ...globalThis.averethAtmosphere?.state(), bg: globalThis.averethBackground?.state()?.shown?.file || null }));
    const wait = async (pred, ms = 8000) => {
        const t0 = Date.now();
        while (Date.now() - t0 < ms) { const s = await A(); if (pred(s)) return s; await page.waitForTimeout(150); }
        return null;
    };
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
    const events = () => page.evaluate(() => SillyTavern.getContext().chat.reduce((n, m) => n + (m.extra?.avereth?.events?.length || 0), 0));
    const shot = async (name, width = 1180) => {
        await page.setViewportSize({ width, height: 900 });
        await page.waitForTimeout(400);
        const file = path.join(out, `atmosphere_${name}_${width}.png`);
        await page.screenshot({ path: file }).catch(() => {});
        shots.push(path.basename(file));
    };
    try {
        for (const d of Object.values(dirs)) fs.mkdirSync(d, { recursive: true });
        for (const [n, rgb] of Object.entries(IMAGES)) write(dirs.bg, n, solidPng(8, 8, rgb));
        const wav = silentWav(1);
        for (const n of MUSIC) write(dirs.bgm, n, wav);
        for (const n of AMBIENT) write(dirs.ambient, n, wav);
        checks.testFilesWritten = written.length === Object.keys(IMAGES).length + MUSIC.length + AMBIENT.length;
        await page.setViewportSize({ width: 1180, height: 900 });
        const n0 = calls.length;
        // the lists are read anew (as "Mediendateien prüfen" does)
        await page.evaluate(() => document.getElementById('avereth_media_check')?.click());
        await page.waitForFunction(() => /Bilder \d+\/97/.test(document.getElementById('avereth_media_report')?.textContent || ''), null, { timeout: 8000 }).catch(() => {});
        checks.mediaCheckReport = await page.evaluate(() => /Bilder 8\/97, Musik 8\/15, Umgebung 6\/11/.test(document.getElementById('avereth_media_report')?.textContent || ''));
        // 1 a Guild hall by day: picture, Guild music, inside murmur
        await seed(structuredClone(SC.s02_gildenbrett.chat));
        const e0 = await events();
        let s = await wait((x) => x.bg === 'avereth_guild_hall.png' && x.music?.cat === 'guild' && ['playing', 'waiting'].includes(x.music.status));
        checks.guildHall = !!s && s.ambient.cat === 'interior';
        if (s?.waiting) { await page.mouse.click(5, 5); }
        s = await wait((x) => x.music?.status === 'playing' && x.ambient?.status === 'playing');
        checks.bothChannelsPlay = !!s && s.music.level >= 0 && s.music.file === 'avereth_music_guild_kings_feast.wav';
        await shot('guild_hall');
        // the bar: folded, then open
        checks.barShown = await page.evaluate(() => { const el = document.getElementById('avereth-atmosphere'); return !!el && !el.hidden && /King's Feast/.test(el.textContent) && /Innenraum/.test(el.textContent); });
        await page.evaluate(() => document.querySelector('#avereth-atmosphere [data-av-atmo="expand"]')?.click());
        checks.barOpens = await page.waitForFunction(() => !!document.querySelector('#avereth-atmosphere .av-atmo-open input[type=range]'), null, { timeout: 4000 }).then(() => true, () => false);
        await shot('bar_open');
        await shot('bar_open', 760);
        await page.evaluate(() => document.querySelector('#avereth-atmosphere [data-av-atmo="collapse"]')?.click());
        await page.setViewportSize({ width: 1180, height: 900 });
        // 2 a change of place: Ashbridge's verge (the town's own picture, town music, village sound)
        await seed(structuredClone(SC.s01_stadt.chat.slice(0, 2)));
        s = await wait((x) => x.bg === 'avereth_ashbridge.png' && x.music?.cat === 'settlement' && x.music.status === 'playing');
        checks.placeChange = !!s && s.ambient.cat === 'settlement';
        // 3 a fight changes the music only, and the Dungeon music comes back after it
        await seed(structuredClone(SC.s01_stadt.chat.slice(0, 19)));
        const before = await wait((x) => x.music?.cat === 'dungeon' && x.music.status === 'playing' && x.ambient?.cat === 'dungeon');
        await seed(structuredClone(SC.s01_stadt.chat.slice(0, 21)));
        const during = await wait((x) => x.music?.cat === 'combat' && x.music.status === 'playing');
        checks.fightChangesMusicOnly = !!before && !!during && during.ambient.file === before.ambient.file && during.bg === before.bg;
        await seed(structuredClone(SC.s01_stadt.chat.slice(0, 31)));
        const after = await wait((x) => x.music?.cat === 'dungeon' && x.music.status === 'playing');
        checks.musicReturnsAfterFight = !!after && after.music.track === before?.music.track;
        // 4 a title without a file (the market's): silence shown as missing, and no failing request
        await seed(structuredClone(SC.s01_stadt.chat.slice(0, 111)));
        s = await wait((x) => x.music?.cat === 'market');
        checks.missingIsSilence = !!s && s.music.status === 'missing' && s.ambient.status === 'playing';
        // 5 Dynamic Audio switched on (its settings object) while a title plays, then off again
        await seed(structuredClone(SC.s02_gildenbrett.chat));
        await wait((x) => x.music?.status === 'playing' && x.music.cat === 'guild');
        const t0 = Date.now();
        await page.evaluate(async () => {
            const ext = await import('/scripts/extensions.js');
            if (!ext.extensionNames.includes('third-party/Extension-Audio')) { ext.extensionNames.push('third-party/Extension-Audio'); globalThis.__averethFakeDynamic = true; }
            SillyTavern.getContext().extensionSettings.audio = { ...(SillyTavern.getContext().extensionSettings.audio || {}), enabled: true };
        });
        s = await wait((x) => x.dynamic && x.music.status === 'dynamic' && x.ambient.status === 'dynamic', 4000);
        timings.dynamicPauseMs = Date.now() - t0;
        checks.dynamicAudioPauses = !!s;
        checks.dynamicAudioBanner = await page.evaluate(() => /Dynamic Audio ist aktiv/.test(document.getElementById('avereth-atmosphere')?.textContent || ''));
        const t1 = Date.now();
        await page.evaluate(() => { SillyTavern.getContext().extensionSettings.audio.enabled = false; });
        s = await wait((x) => !x.dynamic && x.music.status === 'playing' && x.ambient.status === 'playing', 4000);
        timings.dynamicResumeMs = Date.now() - t1;
        checks.dynamicAudioResumes = !!s;
        await page.evaluate(async () => {
            const ext = await import('/scripts/extensions.js');
            if (globalThis.__averethFakeDynamic) { const i = ext.extensionNames.indexOf('third-party/Extension-Audio'); if (i >= 0) ext.extensionNames.splice(i, 1); delete globalThis.__averethFakeDynamic; }
            delete SillyTavern.getContext().extensionSettings.audio;
        });
        // 6 fast switches: off/on, mute/unmute, lock/unlock in one go; one consistent state at the end
        await page.evaluate(() => { const a = globalThis.averethAtmosphere; a.setOn(false); a.setOn(true); a.toggleMute('music'); a.toggleMute('music'); a.toggleLock('ambient'); a.toggleLock('ambient'); a.setOn(false); a.setOn(true); });
        s = await wait((x) => x.music?.status === 'playing' && x.ambient?.status === 'playing', 6000);
        checks.fastSwitchesConsistent = !!s && s.music.elements <= 2 && s.ambient.elements <= 2 && !s.music.lock && !s.ambient.lock;
        // the same archived chat as in step 1: the atmosphere booked nothing (no event, no record change)
        checks.noEventBooked = (await events()) === e0;
        // 7 off: nothing loaded, nothing asked for, even for a new place
        await page.evaluate(() => globalThis.averethAtmosphere.setOn(false));
        await page.waitForTimeout(1200);
        const offState = await A();
        const n1 = assets.length;
        await seed(structuredClone(SC.s01_stadt.chat.slice(0, 2)));
        await page.waitForTimeout(800);
        checks.offEmptiesAndAsksNothing = offState.music.status === 'off' && offState.music.elements === 0 && offState.ambient.elements === 0 && !offState.ticking && assets.length === n1;
        await page.evaluate(() => globalThis.averethAtmosphere.setOn(true));
        checks.onAgain = !!(await wait((x) => x.music?.status === 'playing' && x.music.cat === 'settlement'));
        // 8 the autoplay state before the first click: a fresh browser context (no user gesture yet) on the same chat
        const where = await page.evaluate(() => { const c = SillyTavern.getContext(); return { character: c.characterId, chat: c.getCurrentChatId() }; });
        const ctx2 = await page.context().browser().newContext();
        try {
            const p2 = await ctx2.newPage();
            await p2.goto(page.url());
            // SillyTavern has loaded its characters and the engine is installed (no click on this page: no user gesture)
            await p2.waitForFunction(() => !!globalThis.averethAtmosphere?.state && (globalThis.SillyTavern?.getContext?.().characters || []).length > 0
                && !!document.getElementById('send_textarea'), null, { timeout: 60000 });
            await p2.evaluate(async ({ character }) => { const host = await import('/script.js'); if (String(SillyTavern.getContext().characterId) !== String(character)) await host.selectCharacterById(String(character)); }, where);
            await p2.waitForFunction(() => !!SillyTavern.getContext().getCurrentChatId(), null, { timeout: 30000 });
            await p2.evaluate(async ({ chat }) => { const host = await import('/script.js'); if (SillyTavern.getContext().getCurrentChatId() !== chat) await host.openCharacterChat(chat); }, where);
            await p2.waitForFunction(() => ['playing', 'waiting'].includes(globalThis.averethAtmosphere.state().music.status), null, { timeout: 30000 });
            const first = await p2.evaluate(() => globalThis.averethAtmosphere.state());
            timings.autoplayBeforeClick = first.music.status;
            await p2.mouse.click(5, 5);
            await p2.waitForFunction(() => globalThis.averethAtmosphere.state().music.status === 'playing', null, { timeout: 8000 }).catch(() => {});
            const second = await p2.evaluate(() => globalThis.averethAtmosphere.state());
            checks.autoplayBeforeClick = (first.music.status === 'waiting' && first.waiting) || first.music.status === 'playing';
            checks.playsAfterClick = second.music.status === 'playing';
        } catch (err) {
            checks.autoplayBeforeClick = false; timings.autoplayError = String(err.message).split('\n')[0];
        } finally { await ctx2.close().catch(() => {}); }
        // 9 a change of chat: the channels fade out and the new chat chooses (a new chat of the card), then back
        try {
            const keyBefore = (await A()).chatKey;
            const chatId = await page.evaluate(() => SillyTavern.getContext().getCurrentChatId());
            await page.evaluate(async () => { const host = await import('/script.js'); await host.doNewChat({ deleteCurrentChat: false }); });
            onReload(); await idle();
            s = await wait((x) => x.chatKey && x.chatKey !== keyBefore, 8000);
            checks.chatChangeSeen = !!s;
            await page.evaluate(async (id) => { const host = await import('/script.js'); await host.openCharacterChat(id); }, chatId);
            onReload(); await idle();
            checks.backToChat = !!(await wait((x) => x.chatKey === keyBefore && ['playing', 'waiting'].includes(x.music?.status), 10000));
        } catch (err) { checks.chatChangeSeen = checks.chatChangeSeen || false; checks.backToChat = false; timings.chatChangeError = String(err.message).split('\n')[0]; }
        // the engine was never asked for a model and booked nothing; only the listed test files were fetched
        checks.noProviderCall = calls.length === n0;
        const ours = new Set([...MUSIC.map((n) => `bgm/${n}`), ...AMBIENT.map((n) => `ambient/${n}`)]);
        checks.onlyListedFiles = assets.every((a) => ours.has(a));
        checks.noFailingMediaRequest = bad.length === 0;
    } finally {
        page.off('response', onResponse);
        await page.evaluate(() => globalThis.averethAtmosphere?.setOn(true)).catch(() => {});
        for (const f of written) { try { fs.unlinkSync(f); } catch {} }
        fs.writeFileSync(path.join(out, 'atmosphere_smoke.json'), JSON.stringify({ checks, timings, shots, bad, assets: [...new Set(assets)], written: written.map((f) => path.relative(user, f)) }, null, 1));
    }
    return checks;
}
