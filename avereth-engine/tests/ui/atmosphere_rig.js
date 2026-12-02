// Shared stand-ins of the atmosphere player tests (T7 and the .283 rest patch): Audio, AudioContext, timers, document
// and storage, with the real catalog and manifest. Not a test file itself (tools/test_profile.mjs runs *.test.js only).
import fs from 'node:fs';
import { createAtmosphere } from '../../src/ui/view/audio_engine.js';
import { MEDIA_CATALOG as C } from '../../src/ui/model/media_catalog.js';

export const MAN = JSON.parse(fs.readFileSync(new URL('../../tools/media/avereth_media_manifest.json', import.meta.url), 'utf8')).files;
export const ALL = { music: MAN.filter((f) => f.kind === 'music').map((f) => f.name), ambient: MAN.filter((f) => f.kind === 'ambient').map((f) => f.name) };
export const town = { place: 'loc.ashbridge.verge', frame: 'street', town: 'loc.ashbridge', size: 'city', part: 'day', fn: null, motif: null, combat: null, camp: false, rain: false };
export const street2 = { ...town, place: 'loc.ashbridge.street_2' };
export const inn = { ...town, place: 'loc.ashbridge.golden_goose_inn', frame: 'inside', fn: 'inn' };
export const night = { ...town, part: 'night' };
export const fight = { ...town, combat: { kind: 'fight', fightKey: 'enc.t9' } };
export const road = { place: 'realm.duskreach', frame: 'road', town: null, size: null, part: 'day', fn: null, motif: null, combat: null, camp: false, rain: false };
export const flush = async () => { for (let i = 0; i < 8; i++) await Promise.resolve(); };

export class Clock {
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
export function rig({ mode = 'resolve', AudioContext = null, storage = null } = {}) {
    const R = { mode, audios: [], requests: [], dyn: false, clock: new Clock() };
    class FakeAudio {
        constructor() { this._src = ''; this.paused = true; this.volume = 1; this.currentTime = 0; this.duration = NaN; this.loop = false; this.plays = 0; this.loads = 0; this.pending = []; R.audios.push(this); }
        // like HTMLMediaElement: a new source starts at 0 with an unknown length
        set src(v) { this._src = v; this.currentTime = 0; this.duration = NaN; if (v) R.requests.push(v); }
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
