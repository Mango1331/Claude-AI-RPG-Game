// IMM T7 (Fachplan IMM §6.7–§6.9, §11.1; GPT-IMM-03/04 = ENT-391/392): the atmosphere player with stand-ins for Audio,
// AudioContext, timers, the document and the storage (no browser). Same category: no restart; cross-fades of 2–3 s;
// the end of a title; one title restarts; autoplay blocked → waiting, the next click starts; a failing file → the next
// file, the next title, silence; only listed files are asked for; mute pauses; off empties everything; a chat change fades
// out; Dynamic Audio switched on and off while a title plays; fast changes of chat, choice, off, mute and lock with late
// play() results never start an old title or stop the current one, and leave no timer behind; the return after a fight
// at its place; nothing is thrown outward.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { createAtmosphere, loadPrefs, assetFiles, PREFS_KEY, installAtmosphere } from '../../src/ui/view/audio_engine.js';
import { MEDIA_CATALOG as C } from '../../src/ui/model/media_catalog.js';

const MAN = JSON.parse(fs.readFileSync(new URL('../../tools/media/avereth_media_manifest.json', import.meta.url), 'utf8')).files;
const ALL = { music: MAN.filter((f) => f.kind === 'music').map((f) => f.name), ambient: MAN.filter((f) => f.kind === 'ambient').map((f) => f.name) };
const town = { place: 'loc.ashbridge.verge', frame: 'street', town: 'loc.ashbridge', size: 'city', part: 'day', fn: null, motif: null, combat: null, camp: false, rain: false };
const street2 = { ...town, place: 'loc.ashbridge.street_2' };
const inn = { ...town, place: 'loc.ashbridge.golden_goose_inn', frame: 'inside', fn: 'inn' };
const night = { ...town, part: 'night' };
const fight = { ...town, combat: { kind: 'fight', fightKey: 'enc.t9' } };
const road = { place: 'realm.duskreach', frame: 'road', town: null, size: null, part: 'day', fn: null, motif: null, combat: null, camp: false, rain: false };
const flush = async () => { for (let i = 0; i < 8; i++) await Promise.resolve(); };

class Clock {
    constructor() { this.t = 0; this.q = new Map(); this.n = 0; }
    setTimeout = (f, ms) => { const id = ++this.n; this.q.set(id, { f, at: this.t + Math.max(0, ms | 0), every: 0 }); return id; };
    clearTimeout = (id) => { this.q.delete(id); };
    setInterval = (f, ms) => { const id = ++this.n; this.q.set(id, { f, at: this.t + ms, every: ms }); return id; };
    clearInterval = (id) => { this.q.delete(id); };
    async advance(ms) {
        const end = this.t + ms;
        for (;;) {
            let next = null;
            for (const [id, x] of this.q) if (x.at <= end && (!next || x.at < next[1].at)) next = [id, x];
            if (!next) break;
            const [id, x] = next;
            this.t = x.at;
            if (x.every) x.at += x.every; else this.q.delete(id);
            x.f();
            await flush();
        }
        this.t = end;
    }
    get pending() { return this.q.size; }
}

/** A player with stand-ins. R.mode: 'resolve' | 'defer' | an error name for play(). */
function rig({ mode = 'resolve', AudioContext = null, storage = null } = {}) {
    const R = { mode, audios: [], requests: [], dyn: false, clock: new Clock() };
    class FakeAudio {
        constructor() { this._src = ''; this.paused = true; this.volume = 1; this.currentTime = 0; this.duration = NaN; this.loop = false; this.plays = 0; this.loads = 0; this.pending = []; R.audios.push(this); }
        set src(v) { this._src = v; if (v) R.requests.push(v); }
        get src() { return this._src; }
        getAttribute(k) { return k === 'src' ? this._src || null : null; }
        removeAttribute(k) { if (k === 'src') this._src = ''; }
        load() { this.loads++; }
        pause() { this.paused = true; }
        canPlayType() { return 'maybe'; }
        play() {
            this.plays++;
            const m = typeof R.mode === 'function' ? R.mode(this) : R.mode;
            if (m === 'resolve') { this.paused = false; return Promise.resolve(); }
            if (m === 'defer') return new Promise((res, rej) => this.pending.push({ res: () => { this.paused = false; res(); }, rej }));
            const e = new Error(m); e.name = m; return Promise.reject(e);
        }
    }
    const listeners = {};
    R.doc = { addEventListener: (t, f) => (listeners[t] ||= new Set()).add(f), removeEventListener: (t, f) => listeners[t]?.delete(f), fire: (t) => { for (const f of [...(listeners[t] || [])]) f({}); }, count: () => Object.values(listeners).reduce((n, s) => n + s.size, 0) };
    const map = new Map();
    R.storage = storage || { getItem: (k) => map.get(k) ?? null, setItem: (k, v) => map.set(k, String(v)) };
    R.a = createAtmosphere({ Audio: FakeAudio, AudioContext, setTimeout: R.clock.setTimeout, clearTimeout: R.clock.clearTimeout, setInterval: R.clock.setInterval, clearInterval: R.clock.clearInterval,
        storage: R.storage, document: R.doc, dynamicAudio: () => R.dyn, log: { warn() {} }, activated: () => true });
    R.s = () => R.a.state();
    R.playing = () => R.audios.filter((x) => !x.paused && x.src);
    R.el = (track) => R.audios.find((x) => x.src.endsWith(encodeURIComponent(C.tracks[track].files.at(-1))) || C.tracks[track].files.some((f) => x.src.endsWith(f)));
    R.go = async (sit, extra = {}) => { R.a.update({ situation: sit, files: ALL, campaign: 1, chatKey: 'chat-A', enabled: true, ...extra }); await flush(); };
    return R;
}

test('T7 the same category goes on (no restart, no new request); a new category cross-fades in 2.5 s (music) and 3 s (ambient)', async () => {
    const R = rig();
    await R.go(town);
    assert.equal(R.s().music.status, 'playing');
    assert.equal(R.s().music.cat, 'settlement');
    assert.equal(R.s().ambient.cat, 'settlement');
    const n = R.requests.length;
    await R.go(street2); await R.go(town);
    assert.equal(R.requests.length, n, 'another street of the town: nothing new');
    const oldMusic = R.playing().find((x) => x.src.includes('assets/bgm/'));
    await R.go(inn);
    assert.equal(R.s().music.cat, 'inn');
    assert.equal(R.s().ambient.cat, 'interior');
    await R.clock.advance(1250);
    const lvl = R.s().music.level;
    assert.ok(lvl > 0.3 && lvl < 0.7, `half way: ${lvl}`);
    assert.ok(!oldMusic.paused, 'the old title still fades out');
    await R.clock.advance(1300);
    assert.equal(R.s().music.level, 1);
    assert.ok(oldMusic.paused && !oldMusic.src, 'after 2.5 s the old music element is stopped and emptied');
    await R.clock.advance(600);
    assert.equal(R.s().ambient.level, 1, 'ambient after 3 s');
    assert.equal(R.playing().length, 2, 'one element per channel plays');
    R.a.destroy();
});

test('T7 a fight: fight music in 2 s, the ambient sound unchanged; afterwards the earlier title at its place', async () => {
    const R = rig();
    await R.go(town);
    const before = R.s().music.track, el = R.el(before);
    el.currentTime = 42; el.duration = 180;
    const ambientRequests = R.requests.filter((x) => x.includes('/ambient/')).length;
    await R.go(fight);
    assert.equal(R.s().music.cat, 'combat');
    await R.clock.advance(2000);
    assert.equal(R.s().music.level, 1, 'in 2 s');
    assert.equal(R.requests.filter((x) => x.includes('/ambient/')).length, ambientRequests, 'no new ambient request');
    await R.clock.advance(3000);
    await R.go(town);
    assert.equal(R.s().music.track, before, 'the same title as before the fight');
    const back = R.playing().find((x) => x.src.includes(encodeURIComponent(R.s().music.file)));
    back.duration = 180; back.onloadedmetadata?.();
    assert.equal(back.currentTime, 42, 'at its place');
    R.a.destroy();
});

test('T7 the end of a title: the next title of the category; a single title starts again with a cross-fade; unknown length loops', async () => {
    const R = rig();
    await R.go(town);
    const first = R.s().music.track, el = R.el(first);
    el.duration = 100; el.currentTime = 98;
    await R.clock.advance(300);
    assert.notEqual(R.s().music.track, first);
    assert.equal(C.tracks[R.s().music.track].cat, 'settlement');
    // night: one title only (Rising Moon): the same title again on the other element
    await R.go(night);
    await R.clock.advance(3000);
    const moon = R.s().music.track, m1 = R.playing().find((x) => x.src.includes('/bgm/'));
    m1.duration = 60; m1.currentTime = 58;
    const n = R.requests.length;
    await R.clock.advance(300);
    assert.equal(R.s().music.track, moon);
    assert.equal(R.requests.length, n + 1, 'the same file once more');
    // an ambient file of unknown length loops by itself
    const amb = R.playing().find((x) => x.src.includes('/ambient/'));
    amb.duration = Infinity; amb.onloadedmetadata?.();
    assert.equal(amb.loop, true);
    R.a.destroy();
});

test('T7 autoplay blocked: both channels wait; the next click or key starts them; the listener goes away', async () => {
    const R = rig({ mode: 'NotAllowedError' });
    await R.go(town);
    assert.equal(R.s().music.status, 'waiting');
    assert.equal(R.s().ambient.status, 'waiting');
    assert.equal(R.s().waiting, true);
    assert.ok(R.doc.count() >= 2);
    R.mode = 'resolve';
    R.doc.fire('pointerdown');
    await flush();
    assert.equal(R.s().music.status, 'playing');
    assert.equal(R.s().ambient.status, 'playing');
    assert.equal(R.doc.count(), 0, 'no listener left');
    R.a.destroy();
});

test('T7 a file that fails: the next file of the title, then the next title, then silence ("missing"); only listed files are asked for', async () => {
    const R = rig();
    const files = { music: [...ALL.music, 'avereth_music_road_exploration.ogg'], ambient: ALL.ambient };
    R.a.update({ situation: road, files, campaign: 1, chatKey: 'chat-A', enabled: true });
    await flush();
    assert.equal(R.s().music.file, 'avereth_music_road_exploration.ogg', 'the OGG copy first');
    R.playing().find((x) => x.src.includes('.ogg')).onerror();
    await flush();
    assert.equal(R.s().music.file, 'avereth_music_road_exploration.wav');
    R.playing().find((x) => x.src.includes('exploration.wav')).onerror();
    await flush();
    assert.equal(R.s().music.status, 'missing', 'the road has one title: silence, shown as missing');
    assert.deepEqual(R.s().failed.sort(), ['music/avereth_music_road_exploration.ogg', 'music/avereth_music_road_exploration.wav']);
    const listed = new Set([...files.music.map((f) => `assets/bgm/${f}`), ...files.ambient.map((f) => `assets/ambient/${f}`)]);
    for (const r of R.requests) assert.ok(listed.has(decodeURIComponent(r)), r);
    // a category with two titles: the second one after the first fails
    await R.go(town);
    const t1 = R.s().music.track;
    R.playing().find((x) => x.src.includes(encodeURIComponent(R.s().music.file))).onerror();
    await flush();
    assert.notEqual(R.s().music.track, t1);
    assert.equal(R.s().music.status, 'playing');
    // nothing installed: no request at all
    const E = rig();
    E.a.update({ situation: town, files: { music: [], ambient: [] }, campaign: 1, chatKey: 'x', enabled: true });
    await flush();
    assert.equal(E.requests.length, 0);
    assert.equal(E.s().music.status, 'missing');
    R.a.destroy(); E.a.destroy();
});

test('T7 mute pauses and keeps the title; unmute goes on there; volume, lock, title list and "Automatik"', async () => {
    const R = rig();
    await R.go(town);
    const el = R.playing().find((x) => x.src.includes('/bgm/')), n = R.requests.length;
    R.a.toggleMute('music');
    await R.clock.advance(600);
    assert.equal(R.s().music.status, 'muted');
    assert.ok(el.paused && el.src, 'paused, still loaded');
    R.a.toggleMute('music');
    await flush();
    assert.equal(R.s().music.status, 'playing');
    assert.equal(R.requests.length, n, 'resumed, not loaded again');
    R.a.setVolume('music', 70);
    await R.clock.advance(3000);
    assert.ok(Math.abs(el.volume - 0.49) < 0.01, `volume² ${el.volume}`);
    // the title list: a title of another category, locked; a fight does not move it
    R.a.pick('music', 'avereth_music_tavern_minstrel_dance');
    await flush();
    assert.equal(R.s().music.track, 'avereth_music_tavern_minstrel_dance');
    assert.equal(R.s().music.held, 'lock');
    await R.go(fight);
    assert.equal(R.s().music.track, 'avereth_music_tavern_minstrel_dance', 'the lock beats the fight');
    R.a.auto();
    await flush();
    assert.equal(R.s().music.cat, 'combat');
    assert.equal(JSON.parse(R.storage.getItem(PREFS_KEY)).music.vol, 70);
    // ⏭: the next title of the same category, held until the category changes
    await R.go(town);
    await R.clock.advance(3000);
    const t = R.s().music.track;
    R.a.next('music');
    await flush();
    assert.notEqual(R.s().music.track, t);
    assert.equal(R.s().music.held, 'hand');
    await R.go(street2);
    assert.equal(R.s().music.held, 'hand', 'the same category: still his choice');
    await R.go(inn);
    assert.equal(R.s().music.held, null);
    R.a.destroy();
});

test('T7 off: both channels fade out, every element is emptied, no timer and no listener left; a late play() result plays nothing', async () => {
    const R = rig({ mode: 'defer' });
    await R.go(town);
    const pendingEls = R.audios.filter((x) => x.pending.length);
    assert.equal(pendingEls.length, 2);
    R.a.setOn(false);
    await R.clock.advance(1000);
    for (const x of pendingEls) x.pending.shift().res();
    await flush();
    assert.equal(R.playing().length, 0, 'nothing plays after off');
    assert.ok(R.audios.every((x) => !x.src), 'every element emptied');
    assert.equal(R.s().ticking, false);
    assert.equal(R.clock.pending, 0, 'no timer left');
    const n = R.requests.length;
    await R.go(inn);
    assert.equal(R.requests.length, n, 'off: no request even for a new situation');
    R.mode = 'resolve';
    R.a.setOn(true);
    await flush();
    assert.equal(R.s().music.status, 'playing');
    R.a.destroy();
});

test('T7 a chat change fades both channels out (1 s) and chooses anew; hand choice and return point are dropped, a lock stays', async () => {
    const R = rig();
    await R.go(town);
    const oldMusic = R.s().music.file;
    R.a.pick('ambient', 'avereth_ambient_rain_westpark');
    await flush();
    R.a.update({ situation: road, files: ALL, campaign: 2, chatKey: 'chat-B', enabled: true });
    await flush();
    await R.clock.advance(1100);
    assert.ok(!R.playing().some((x) => x.src.includes(encodeURIComponent(oldMusic))), 'the old chat\'s music is gone after 1 s');
    assert.equal(R.playing().length, 2, 'one element per channel sounds');
    assert.equal(R.s().music.cat, 'road');
    assert.equal(R.s().ambient.track, 'avereth_ambient_rain_westpark', 'the lock stays');
    R.a.destroy();
});

test('T7 Dynamic Audio switched on while a title plays: both own channels pause within a second; switched off: they go on (GPT-IMM-04)', async () => {
    const R = rig();
    await R.go(town);
    const els = R.playing();
    R.dyn = true;
    await R.clock.advance(1000);
    await R.clock.advance(600);
    assert.equal(R.s().dynamic, true);
    assert.equal(R.s().music.status, 'dynamic');
    assert.equal(R.s().ambient.status, 'dynamic');
    assert.equal(R.playing().length, 0, 'no own sound while Dynamic Audio plays');
    const n = R.requests.length;
    await R.go(inn);
    assert.equal(R.requests.length, n, 'no own start while it is active');
    await R.go(town);
    R.dyn = false;
    await R.clock.advance(1000);
    await flush();
    assert.equal(R.s().music.status, 'playing');
    assert.ok(els.every((x) => !x.paused), 'the same elements go on where they paused');
    // a start is checked right before it begins: Dynamic Audio on, a new situation, no own start
    R.dyn = true;
    const m = R.requests.length;
    R.a.update({ situation: road, files: ALL, campaign: 1, chatKey: 'chat-C', enabled: true });
    await R.clock.advance(100);
    assert.equal(R.requests.length, m);
    R.a.destroy();
});

test('T7 fast changes with late play() results (GPT-IMM-03): no old title starts, the current element is never stopped, no old timer acts', async () => {
    const R = rig({ mode: 'defer' });
    await R.go(town);                       // music start A (pending)
    await R.go(inn);                        // music start B takes over before A answers
    await R.go(fight);                      // and C
    R.a.toggleLock('ambient'); R.a.toggleLock('ambient');
    R.a.toggleMute('ambient'); R.a.toggleMute('ambient');
    R.a.update({ situation: road, files: ALL, campaign: 1, chatKey: 'chat-Z', enabled: true }); // a chat change in between
    await flush();
    // every play() answers now, oldest first
    for (const x of R.audios) while (x.pending.length) { x.pending.shift().res(); await flush(); }
    await R.clock.advance(5000);
    const s = R.s();
    assert.equal(s.music.cat, 'road');
    const sounding = R.playing();
    assert.ok(sounding.every((x) => x.src.includes(encodeURIComponent(s.music.file)) || x.src.includes(encodeURIComponent(s.ambient.file))), sounding.map((x) => x.src).join(', '));
    assert.equal(sounding.filter((x) => x.src.includes('/bgm/')).length, 1, 'exactly one music element sounds');
    assert.equal(sounding.filter((x) => x.src.includes('/ambient/')).length, 1, 'exactly one ambient element sounds');
    // the timers left are the end-of-title check only (no fade or start of an older choice)
    assert.ok(R.clock.pending <= 1, `${R.clock.pending} timers`);
    R.a.destroy();
    assert.equal(R.clock.pending, 0);
});

test('T7 no exception goes outward; Web Audio gains and their close on off; preferences survive a reload; the assets list', async () => {
    const broken = rig();
    broken.a.destroy();
    const R2 = createAtmosphere({ Audio: function () { throw new Error('no audio here'); }, AudioContext: null, storage: null, document: null, log: { warn() {} }, activated: () => true,
        setTimeout: () => 0, clearTimeout() {}, setInterval: () => 0, clearInterval() {} });
    assert.doesNotThrow(() => R2.update({ situation: town, files: ALL, chatKey: 'x', enabled: true }));
    await flush();
    assert.equal(R2.state().music.status, 'unavailable');
    R2.destroy();
    // Web Audio: a gain per element and per channel; closed when switched off
    const made = { gains: [], closed: 0 };
    class Ctx { constructor() { this.state = 'running'; this.destination = {}; } createGain() { const g = { gain: { value: 1 }, connect() {} }; made.gains.push(g); return g; } createMediaElementSource() { return { connect() {} }; } resume() {} close() { made.closed++; } }
    const W = rig({ AudioContext: Ctx });
    await W.go(town);
    await W.clock.advance(3000);
    assert.ok(made.gains.length >= 4, 'channel and element gains');
    assert.ok(made.gains.some((g) => Math.abs(g.gain.value - 0.2025) < 1e-6), 'music channel gain (45/100)²');
    W.a.setOn(false);
    await W.clock.advance(1000);
    assert.equal(made.closed, 1);
    W.a.destroy();
    // preferences: kept per device, defaults when the storage fails
    const store = { getItem: (k) => (k === PREFS_KEY ? JSON.stringify({ on: false, music: { vol: 12, muted: true, lock: 'avereth_music_boss_determined_pursuit' }, ambient: { vol: 300, lock: 'avereth_music_boss_determined_pursuit' } }) : null), setItem() {} };
    const p = loadPrefs(store);
    assert.deepEqual([p.on, p.music.vol, p.music.muted, p.music.lock, p.ambient.vol, p.ambient.lock], [false, 12, true, 'avereth_music_boss_determined_pursuit', 100, null]);
    assert.equal(loadPrefs({ getItem() { throw new Error('blocked'); } }).music.vol, 45);
    // the assets list of SillyTavern: base names only; a failure gives empty lists
    const ok = await assetFiles({}, async (u, o) => ({ ok: u === '/api/assets/get' && o.method === 'POST', json: async () => ({ bgm: ['assets/bgm/a.wav', 3], ambient: ['assets/ambient/b.ogg'], live2d: [] }) }));
    assert.deepEqual(ok, { music: ['a.wav'], ambient: ['b.ogg'] });
    assert.deepEqual(await assetFiles({}, async () => { throw new Error('offline'); }), { music: [], ambient: [] });
    // one instance per page
    const a1 = installAtmosphere({ Audio: class {}, AudioContext: null, document: null, storage: null }), a2 = installAtmosphere({});
    assert.equal(a1, a2);
    a1.destroy();
    assert.equal(globalThis.averethAtmosphere, undefined);
});
