// IMM .283 rest patch after the independent GPT review (recherche/AVERETH_283_IMM_GPT_DIFFREVIEW.md on main).
// K1 – the life cycle of the atmosphere player (GPT-283-R1–R3): a choice made while a channel is muted starts nothing
// until it is unmuted, then exactly that choice once; the end, error and load events of a title still act after a resume
// (unmute, Dynamic Audio off); a change of chat or campaign invalidates paused and pending media too (no old title at its
// old place), while the player's own preferences and an explicit lock stay. K3 – the cosmetic inn of a confirmed
// innkeeper (IMM report §8.1) in tests/ui/e11_atmosphere_background.test.js and e11_atmosphere_audio_select.test.js.
import test from 'node:test';
import assert from 'node:assert/strict';
import { ALL, town, street2, inn, flush, rig } from './atmosphere_rig.js';
import { MEDIA_CATALOG as C } from '../../src/ui/model/media_catalog.js';

const bgm = (R) => R.requests.filter((x) => x.includes('/bgm/'));
const soundingMusic = (R) => R.playing().filter((x) => x.src.includes('/bgm/'));
const elOf = (R, file) => R.audios.find((x) => x.src.endsWith(encodeURIComponent(file)));

test('R1 muted → next title → unmute: no request while muted, the chosen title starts once after unmuting, never stuck in "loading"', async () => {
    const R = rig();
    await R.go(town);
    await R.clock.advance(3000);
    const first = R.s().music.track;
    R.a.toggleMute('music');
    await R.clock.advance(600);
    assert.equal(R.s().music.status, 'muted');
    const n = bgm(R).length;
    R.a.next('music');
    await flush();
    await R.clock.advance(600);
    assert.equal(bgm(R).length, n, 'muted: no media is asked for');
    assert.equal(R.s().music.status, 'muted');
    const chosen = R.s().music.track;
    assert.notEqual(chosen, first, 'the choice changed while muted');
    assert.equal(R.s().music.held, 'hand');
    assert.equal(soundingMusic(R).length, 0, 'nothing sounds while muted');
    R.a.toggleMute('music');
    await flush();
    await R.clock.advance(3000);
    assert.equal(R.s().music.status, 'playing');
    assert.equal(R.s().music.track, chosen);
    assert.deepEqual(bgm(R).slice(n).map((x) => decodeURIComponent(x).split('/').pop()), [C.tracks[chosen].files.at(-1)], 'the chosen title exactly once');
    assert.equal(soundingMusic(R).length, 1);
    assert.equal(R.s().music.level, 1);
    R.a.destroy();
});

test('R1 a start still loading when the channel is muted leaves no "loading" behind; unmuting plays the current choice', async () => {
    const R = rig({ mode: 'defer' });
    await R.go(town);
    R.a.toggleMute('music');
    await flush();
    for (const x of R.audios) while (x.pending.length) { x.pending.shift().res(); await flush(); }
    await R.clock.advance(1000);
    assert.equal(R.s().music.status, 'muted');
    assert.equal(soundingMusic(R).length, 0);
    R.mode = 'resolve';
    R.a.toggleMute('music');
    await flush();
    await R.clock.advance(3000);
    assert.equal(R.s().music.status, 'playing');
    assert.equal(soundingMusic(R).length, 1);
    R.a.destroy();
});

test('R2 after unmuting: the end of a short title goes on with the next one; a file error goes on with the next file or title', async () => {
    const R = rig();
    await R.go(town);
    await R.clock.advance(3000);
    R.a.toggleMute('music'); await R.clock.advance(600);
    R.a.toggleMute('music'); await flush(); await R.clock.advance(3000);
    assert.equal(R.s().music.status, 'playing');
    const t1 = R.s().music.track, el = elOf(R, R.s().music.file);
    el.duration = 3; el.currentTime = 3; // shorter than two cross-fades: only the end event goes on
    const n = bgm(R).length;
    el.onended?.();
    await flush();
    assert.equal(bgm(R).length, n + 1, 'the next title is asked for');
    assert.notEqual(R.s().music.track, t1);
    await R.clock.advance(3000);
    assert.equal(soundingMusic(R).length, 1);
    // the same after a pause: the playing file fails → the next title, the file is skipped for the session
    R.a.toggleMute('music'); await R.clock.advance(600);
    R.a.toggleMute('music'); await flush(); await R.clock.advance(3000);
    const bad = R.s().music.file, m = bgm(R).length;
    elOf(R, bad).onerror?.();
    await flush();
    assert.ok(R.s().failed.includes(`music/${bad}`));
    assert.equal(bgm(R).length, m + 1);
    assert.equal(R.s().music.status, 'playing');
    R.a.destroy();
});

test('R2 after Dynamic Audio was on and off: end and error events of the resumed title act', async () => {
    const R = rig();
    await R.go(town);
    await R.clock.advance(3000);
    R.dyn = true; await R.clock.advance(1600);
    assert.equal(R.s().music.status, 'dynamic');
    R.dyn = false; await R.clock.advance(1100); await flush(); await R.clock.advance(3000);
    assert.equal(R.s().music.status, 'playing');
    const el = elOf(R, R.s().music.file), t1 = R.s().music.track, n = bgm(R).length;
    el.duration = 3; el.currentTime = 3;
    el.onended?.();
    await flush();
    assert.equal(bgm(R).length, n + 1);
    assert.notEqual(R.s().music.track, t1);
    R.a.destroy();
});

test('R3 a chat change while muted, with the same music category and a new seed: after unmuting a fresh start, not the old title at 42 s', async () => {
    const R = rig();
    await R.go(town);
    await R.clock.advance(3000);
    const old = elOf(R, R.s().music.file);
    old.currentTime = 42; old.duration = 180;
    R.a.toggleMute('music'); await R.clock.advance(600);
    R.a.pick('ambient', 'avereth_ambient_rain_westpark'); await flush(); // an explicit lock stays across the change
    R.a.setVolume('ambient', 22);
    const n = bgm(R).length;
    R.a.update({ situation: street2, files: ALL, campaign: 777, chatKey: 'chat-B', enabled: true });
    await flush(); await R.clock.advance(1500);
    assert.equal(R.s().music.status, 'muted', 'still muted (the preference stays)');
    assert.equal(old.src, '', 'the paused element of the old chat is emptied');
    R.a.toggleMute('music'); await flush(); await R.clock.advance(3000);
    assert.equal(R.s().music.status, 'playing');
    assert.equal(bgm(R).length, n + 1, 'a fresh start in the new chat');
    const now = soundingMusic(R);
    assert.equal(now.length, 1);
    assert.equal(now[0].currentTime, 0, 'not at the old place');
    assert.equal(R.s().ambient.track, 'avereth_ambient_rain_westpark', 'the lock stays');
    assert.equal(R.s().ambient.vol, 22);
    R.a.destroy();
});

test('R3 a chat change while Dynamic Audio pauses the channels: after it ends a fresh start; a play() of the old chat answering late starts nothing', async () => {
    const R = rig();
    await R.go(town);
    await R.clock.advance(3000);
    const old = elOf(R, R.s().music.file);
    old.currentTime = 42; old.duration = 180;
    R.dyn = true; await R.clock.advance(1600);
    assert.equal(R.s().music.status, 'dynamic');
    const n = bgm(R).length;
    R.a.update({ situation: street2, files: ALL, campaign: 778, chatKey: 'chat-C', enabled: true });
    await flush(); await R.clock.advance(1500);
    assert.equal(old.src, '');
    R.dyn = false; await R.clock.advance(1100); await flush(); await R.clock.advance(3000);
    assert.equal(R.s().music.status, 'playing');
    assert.equal(bgm(R).length, n + 1);
    assert.equal(soundingMusic(R)[0].currentTime, 0);
    // a start of the old chat still loading when the chat changes never sounds
    const D = rig({ mode: 'defer' });
    await D.go(town);
    D.a.update({ situation: inn, files: ALL, campaign: 5, chatKey: 'chat-D', enabled: true });
    await flush();
    for (const x of D.audios) while (x.pending.length) { x.pending.shift().res(); await flush(); }
    await D.clock.advance(4000);
    const s = D.s();
    assert.equal(s.music.cat, 'inn');
    for (const x of D.playing()) assert.ok(x.src.includes(encodeURIComponent(s.music.file)) || x.src.includes(encodeURIComponent(s.ambient.file)), x.src);
    assert.ok(!['loading'].includes(s.music.status) || D.audios.some((x) => x.pending.length));
    R.a.destroy(); D.a.destroy();
});

test('K1 late events of an emptied element (end, error, metadata after a chat change or a replaced start) act on nothing', async () => {
    const R = rig();
    await R.go(town);
    await R.clock.advance(3000);
    const old = elOf(R, R.s().music.file);
    const handlers = { ended: old.onended, error: old.onerror, meta: old.onloadedmetadata };
    R.a.update({ situation: inn, files: ALL, campaign: 9, chatKey: 'chat-E', enabled: true });
    await flush(); await R.clock.advance(3000);
    const before = { req: R.requests.length, failed: R.s().failed.length, track: R.s().music.track };
    // the old title's element is empty or carries the new chat's title: an old event changes nothing of the old title
    if (!old.src) { handlers.error(); handlers.ended(); handlers.meta(); }
    await flush();
    assert.equal(R.requests.length, before.req);
    assert.equal(R.s().failed.length, before.failed);
    assert.equal(R.s().music.track, before.track);
    assert.equal(R.s().music.status, 'playing');
    // a start replaced while it loads: its element's error is not the current title's
    const D = rig({ mode: 'defer' });
    await D.go(town);
    const first = D.audios.find((x) => x.pending.length && x.src.includes('/bgm/'));
    await D.go(inn); // takes over (the same or the other element)
    for (const x of D.audios) while (x.pending.length) { x.pending.shift().res(); await flush(); }
    await D.clock.advance(3000);
    const sel = D.s().music;
    if (!first.src.includes(encodeURIComponent(sel.file))) { first.onerror?.(); await flush(); assert.equal(D.s().failed.length, 0, 'not the current title: no failure booked'); }
    assert.equal(D.s().music.status, 'playing');
    R.a.destroy(); D.a.destroy();
});
