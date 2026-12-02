// Fachplan IMM §6.7–§6.9 (Build .283; GPT-IMM-03/04 = ENT-391/392): the player of the two atmosphere channels, music and
// ambient sound. Cosmetic only: it plays the user's own files from SillyTavern's assets folders, writes nothing but the
// player's own preferences (localStorage 'avereth.atmosphere.v1'), sends no request but the assets list and the media
// files, and nothing in the engine, a turn or a generation ever waits for it.
//
//   * two HTMLAudioElements per channel (A/B, not in the DOM), switched by a cross-fade (music 2.5 s, ambient 3 s, into
//     a fight 2 s); the level goes through Web Audio (a gain per element and per channel) where there is an AudioContext,
//     else through element.volume in 50 ms steps; the channel volume is (value/100)²
//   * every asynchronous step (play(), load, error, end, a fade step, the end-of-title check, the start after a click)
//     carries the generation of its channel and the element it was made for: a change of chat, situation, lock, mute,
//     Dynamic Audio or "off" makes it a no-op; a late step never starts an old title nor stops an element a newer choice
//     uses (GPT-IMM-03)
//   * Dynamic Audio (SillyTavern's Extension-Audio) active: both own channels pause; checked at the start, at a chat
//     change, before every own start and once a second while an own channel plays or waits for it (GPT-IMM-04); its
//     settings and elements are never touched
//   * the browser's autoplay block (NotAllowedError): the channel waits; the next pointer or key press starts it
//   * a file that fails is skipped for the session: the next file of the title, the next title, then silence
//   * one instance (globalThis.averethAtmosphere); off: both channels faded out, the elements emptied, the AudioContext
//     closed, no timer and no request left
import { MEDIA_CATALOG as C } from '../model/media_catalog.js';
import { channelChoice, availableTracks, trackFile } from '../model/audio_select.js';

export const PREFS_KEY = 'avereth.atmosphere.v1';
export const DEFAULT_PREFS = Object.freeze({ on: true, bar: true, expanded: false, music: Object.freeze({ vol: 45, muted: false, lock: null }), ambient: Object.freeze({ vol: 35, muted: false, lock: null }) });
const CHANNELS = ['music', 'ambient'];
const FIGHT = new Set(['combat', 'boss']);
const STEP_MS = 50, TICK_MS = 250;
const MIME = { ogg: 'audio/ogg; codecs="vorbis"', mp3: 'audio/mpeg', wav: 'audio/wav', flac: 'audio/flac' };
const clampVol = (v) => Math.max(0, Math.min(100, Math.round(Number(v) || 0)));

/** The player's own preferences of this device (never in the chat, the settings, an event or a prompt). */
export function loadPrefs(storage) {
    const d = structuredClone(DEFAULT_PREFS);
    try {
        const raw = storage?.getItem?.(PREFS_KEY);
        const p = raw ? JSON.parse(raw) : null;
        if (!p || typeof p !== 'object') return d;
        for (const k of ['on', 'bar', 'expanded']) if (typeof p[k] === 'boolean') d[k] = p[k];
        for (const ch of CHANNELS) {
            const c = p[ch] || {};
            if (Number.isFinite(c.vol)) d[ch].vol = clampVol(c.vol);
            if (typeof c.muted === 'boolean') d[ch].muted = c.muted;
            if (typeof c.lock === 'string' && C.tracks[c.lock]?.ch === ch) d[ch].lock = c.lock;
        }
    } catch { /* no storage: the defaults */ }
    return d;
}
export function savePrefs(storage, prefs) { try { storage?.setItem?.(PREFS_KEY, JSON.stringify(prefs)); } catch { /* not kept */ } }

/** SillyTavern's lists of the user's music and ambient files (POST /api/assets/get; empty lists on any failure). */
export async function assetFiles(headers, fetchImpl = globalThis.fetch) {
    try {
        const r = await fetchImpl('/api/assets/get', { method: 'POST', headers });
        const j = r?.ok ? await r.json() : {};
        const list = (x) => (Array.isArray(x) ? x.filter((f) => typeof f === 'string').map((f) => f.split('/').pop()) : []);
        return { music: list(j?.bgm), ambient: list(j?.ambient) };
    } catch { return { music: [], ambient: [] }; }
}

/**
 * The atmosphere player. env (tests and the host): Audio, AudioContext (null: none), setTimeout/clearTimeout,
 * setInterval/clearInterval, storage, document (the click that lifts the autoplay block), dynamicAudio() → boolean,
 * onChange(state) for the bar, log.
 */
export function createAtmosphere(env = {}) {
    const E = {
        Audio: env.Audio ?? globalThis.Audio,
        AudioContext: env.AudioContext !== undefined ? env.AudioContext : (globalThis.AudioContext || globalThis.webkitAudioContext || null),
        setTimeout: env.setTimeout ?? ((f, ms) => globalThis.setTimeout(f, ms)), clearTimeout: env.clearTimeout ?? ((t) => globalThis.clearTimeout(t)),
        setInterval: env.setInterval ?? ((f, ms) => globalThis.setInterval(f, ms)), clearInterval: env.clearInterval ?? ((t) => globalThis.clearInterval(t)),
        storage: env.storage !== undefined ? env.storage : (() => { try { return globalThis.localStorage; } catch { return null; } })(),
        document: env.document !== undefined ? env.document : globalThis.document,
        dynamicAudio: env.dynamicAudio ?? (() => false),
        // Web Audio only once the page had a user gesture (an AudioContext made before it stays suspended)
        activated: env.activated ?? (() => globalThis.navigator?.userActivation?.hasBeenActive !== false),
        onChange: env.onChange ?? (() => {}),
        log: env.log ?? console,
    };
    let prefs = loadPrefs(E.storage);
    let destroyed = false, enabled = false, dynamic = false, situation = null, campaign = null, chatKey = undefined;
    let files = { music: [], ambient: [] };
    let actx = null, tick = null, ticks = 0, unlockArmed = false;
    const failed = new Set();
    const owner = new WeakMap(), level = new WeakMap(), fades = new WeakMap(), nodes = new WeakMap();
    const ch = Object.fromEntries(CHANNELS.map((name) => [name, { name, gen: 0, els: [null, null], active: -1, leaving: null, track: null, file: null, cat: null, status: 'idle', choice: null, hand: null, memo: null, pending: null, cursor: {}, gain: null, ending: null }]));

    const safe = (what, f) => { try { return f(); } catch (err) { E.log?.warn?.(`[Avereth] atmosphere ${what}`, err); return undefined; } };
    const changed = () => safe('onChange', () => E.onChange(api.state()));
    const vol = (c) => (prefs[c.name].muted ? 0 : (prefs[c.name].vol / 100) ** 2);

    // ------------------------------------------------------------------------------------------- output and levels
    function context() {
        if (actx || !E.AudioContext || !safe('activation', () => E.activated())) return actx;
        actx = safe('AudioContext', () => new E.AudioContext()) || null;
        return actx;
    }
    function element(c, i) {
        if (c.els[i]) return c.els[i];
        const el = new E.Audio();
        el.preload = 'none';
        level.set(el, 0);
        const a = context();
        if (a) safe('Web Audio', () => {
            if (!c.gain) { c.gain = a.createGain(); c.gain.gain.value = vol(c); c.gain.connect(a.destination); }
            const src = a.createMediaElementSource(el), g = a.createGain();
            g.gain.value = 0; src.connect(g); g.connect(c.gain);
            nodes.set(el, g);
        });
        c.els[i] = el;
        apply(c, el);
        return el;
    }
    function apply(c, el) {
        const g = nodes.get(el), l = level.get(el) ?? 0;
        if (g) { g.gain.value = l; if (c.gain) c.gain.gain.value = vol(c); }
        else safe('volume', () => { el.volume = Math.max(0, Math.min(1, l * vol(c))); });
    }
    function cancelFade(el) { const t = fades.get(el); if (t) { E.clearTimeout(t); fades.delete(el); } }
    /** A fade of one element to `to` in `ms`; done only if no newer fade of that element replaced it. */
    function fade(c, el, to, ms, done = null) {
        cancelFade(el);
        const from = level.get(el) ?? 0, steps = Math.max(1, Math.round(ms / STEP_MS));
        let k = 0;
        const step = () => {
            fades.delete(el);
            if (destroyed) return;
            k++;
            level.set(el, k >= steps ? to : from + ((to - from) * k) / steps);
            apply(c, el);
            if (k >= steps) { if (done) safe('fade end', done); return; }
            fades.set(el, E.setTimeout(step, STEP_MS));
        };
        fades.set(el, E.setTimeout(step, STEP_MS));
    }
    /** An element no longer used: silent, stopped, emptied (no further request for its file). */
    function retire(c, el) {
        if (!el) return;
        cancelFade(el);
        owner.delete(el);
        el.onended = el.onerror = el.onloadedmetadata = null;
        level.set(el, 0);
        apply(c, el);
        safe('pause', () => el.pause());
        if (el.getAttribute?.('src') || el.src) safe('unload', () => { el.removeAttribute ? el.removeAttribute('src') : (el.src = ''); el.load?.(); });
        if (c.els[c.active] === el) c.active = -1;
        if (c.leaving === el) c.leaving = null;
    }
    const activeEl = (c) => (c.active >= 0 ? c.els[c.active] : null);
    const canPlay = (ext) => { const probe = activeEl(ch.music) || ch.music.els[0] || ch.ambient.els[0]; const t = probe?.canPlayType?.(MIME[ext] || `audio/${ext}`); return t === undefined ? true : t !== ''; };
    const listed = (name) => files[name].filter((f) => !failed.has(`${name}/${f}`));
    const url = (name, file) => `${C.paths[name]}${encodeURIComponent(file)}`;
    const blocked = () => destroyed || !prefs.on || !enabled || dynamic;

    // ------------------------------------------------------------------------------------------- playing
    /** Is this step still the one the channel wants (same generation, same element, nothing switched it off)? */
    const valid = (c, gen, el) => !destroyed && c.gen === gen && owner.get(el) === gen && !blocked() && !prefs[c.name].muted;
    function play(c, track, { fadeMs, at = 0 } = {}) {
        const gen = ++c.gen;
        c.pending = null; c.ending = null;
        if (checkDynamic()) return; // GPT-IMM-04: before every own start
        const file = trackFile(track, listed(c.name), canPlay);
        if (!file) { failover(c, track, gen); return; }
        // the element that is not playing; after a stop, not the one still fading out (it ends with its own fade)
        const idx = c.active >= 0 ? 1 - c.active : c.leaving && c.els[0] === c.leaving ? 1 : 0;
        const el = safe('Audio', () => element(c, idx));
        if (el && c.leaving === el) c.leaving = null;
        if (!el) { c.status = 'unavailable'; changed(); return; }
        cancelFade(el);
        safe('pause', () => el.pause());
        owner.set(el, gen);
        level.set(el, 0); apply(c, el);
        el.loop = false;
        el.preload = 'auto';
        el.onerror = () => { if (owner.get(el) === gen && c.gen === gen) fail(c, file, track, gen); };
        el.onloadedmetadata = () => {
            if (owner.get(el) !== gen) return;
            // unknown length, or an ambient sound shorter than two cross-fades: the element loops itself
            if (!Number.isFinite(el.duration) || !(el.duration > 0) || (c.name === 'ambient' && el.duration <= (2 * C.fade_ms.ambient) / 1000)) el.loop = true;
            else if (at > 0 && at < el.duration - 5) safe('seek', () => { el.currentTime = at; });
        };
        el.onended = () => { if (valid(c, gen, el)) titleEnd(c, gen); };
        el.src = url(c.name, file);
        c.track = track; c.file = file; c.status = 'loading';
        changed();
        let p;
        try { p = el.play(); } catch (err) { p = Promise.reject(err); }
        Promise.resolve(p).then(() => {
            if (!valid(c, gen, el)) { if (owner.get(el) === gen) retire(c, el); return; } // late: stop it only if nothing newer uses it
            const old = activeEl(c);
            c.active = idx;
            fade(c, el, 1, fadeMs);
            if (old && old !== el) {
                const o = owner.get(old);
                fade(c, old, 0, fadeMs, () => { if (owner.get(old) === o && activeEl(c) !== old) retire(c, old); });
            }
            c.status = 'playing';
            ensureTick();
            changed();
        }, (err) => {
            if (!valid(c, gen, el)) return;
            if (err?.name === 'NotAllowedError') {
                // the browser waits for the player's first click or key: the title starts then
                owner.delete(el);
                c.status = 'waiting'; c.pending = { track, fadeMs, at };
                armUnlock(); ensureTick(); changed();
                return;
            }
            if (err?.name === 'AbortError') return; // a newer load of the same element
            fail(c, file, track, gen);
        });
    }
    function fail(c, file, track, gen) {
        if (c.gen !== gen) return;
        if (!failed.has(`${c.name}/${file}`)) { failed.add(`${c.name}/${file}`); E.log?.warn?.(`[Avereth] atmosphere: ${c.name} file ${file} does not play; skipped for this session`); }
        failover(c, track, gen);
    }
    /** The next file of the title, else the next title of the category, else silence. */
    function failover(c, track, gen) {
        if (c.gen !== gen) return;
        if (trackFile(track, listed(c.name), canPlay)) { play(c, track, { fadeMs: C.fade_ms[c.name] }); return; }
        const list = availableTracks(c.name, c.choice?.cat || C.tracks[track]?.cat, listed(c.name)).filter((t) => t !== track && trackFile(t, listed(c.name), canPlay));
        if (list.length && !c.choice?.held) { play(c, list[0], { fadeMs: C.fade_ms[c.name] }); return; }
        stop(c, 'missing', C.fade_ms[c.name]);
    }
    /** Stop a channel: pause (muted, Dynamic Audio: the title waits there) or empty it (off, silence, missing, a chat change). */
    function stop(c, status, ms, { keep = false } = {}) {
        c.gen++;
        c.pending = null; c.ending = null;
        const el = activeEl(c);
        for (const other of c.els) if (other && other !== el) retire(c, other);
        if (el) {
            owner.set(el, c.gen); // nothing older acts on it any more
            const g = c.gen;
            if (!keep) { c.leaving = el; c.active = -1; } // a following title does not fade it again
            // at the end of the fade: only if no newer step took this element (a new title starts on the other one)
            fade(c, el, 0, ms, () => { if (owner.get(el) !== g) return; if (keep) safe('pause', () => el.pause()); else retire(c, el); });
        }
        if (!keep) { c.track = status === 'missing' ? c.track : null; c.file = null; }
        c.status = status;
        changed();
    }
    function resume(c) {
        const el = activeEl(c);
        if (!el || !c.track) return false;
        const gen = ++c.gen;
        if (checkDynamic()) return true;
        owner.set(el, gen);
        c.status = 'loading';
        let p;
        try { p = el.play(); } catch (err) { p = Promise.reject(err); }
        Promise.resolve(p).then(() => { if (!valid(c, gen, el)) return; c.status = 'playing'; fade(c, el, 1, C.fade_ms[c.name]); ensureTick(); changed(); },
            (err) => { if (!valid(c, gen, el)) return; if (err?.name === 'NotAllowedError') { c.status = 'waiting'; c.pending = { track: c.track, fadeMs: C.fade_ms[c.name], at: el.currentTime || 0 }; armUnlock(); changed(); } else fail(c, c.file, c.track, gen); });
        changed();
        return true;
    }
    /** The end of a title: music goes on with the next title of its category, a single one and the ambient sound loop. */
    function titleEnd(c, gen) {
        if (c.gen !== gen || c.ending === gen) return;
        c.ending = gen;
        const list = availableTracks(c.name, c.cat, listed(c.name));
        let next = c.track;
        if (c.name === 'music' && list.length > 1 && !c.choice?.held) next = list[(list.indexOf(c.track) + 1) % list.length];
        if (c.name === 'music' && !FIGHT.has(c.cat)) c.cursor[c.cat] = next;
        if (c.hand) c.hand = { cat: c.cat, track: next };
        play(c, next, { fadeMs: C.fade_ms[c.name] });
    }

    // ------------------------------------------------------------------------------------------- choosing
    function sync() {
        if (destroyed) return;
        for (const name of CHANNELS) safe(`sync ${name}`, () => syncChannel(ch[name]));
        ensureTick();
    }
    function syncChannel(c) {
        if (!prefs.on || !enabled) { if (!['off', 'idle'].includes(c.status)) stop(c, 'off', C.fade_ms.off_out); return; }
        if (dynamic) { if (c.status !== 'dynamic') stop(c, 'dynamic', C.fade_ms.off_out, { keep: true }); return; }
        if (prefs[c.name].muted) { if (c.status !== 'muted') stop(c, 'muted', C.fade_ms.off_out, { keep: true }); return; }
        const choice = channelChoice(c.name, situation, listed(c.name), { campaign, lock: prefs[c.name].lock, hand: c.hand });
        if (c.hand && (choice.cat !== c.hand.cat || choice.held === 'lock')) c.hand = null;
        c.choice = choice;
        if (!choice.track) { const st = choice.cat ? 'missing' : 'silent'; if (c.status !== st) stop(c, st, C.fade_ms[c.name]); c.cat = choice.cat; return; }
        const running = ['playing', 'loading', 'waiting'].includes(c.status);
        // the same category goes on: no new start (a change of street, a swipe, a rest); a held title only if it is another
        if (running && c.cat === choice.cat && (!choice.held || choice.track === c.track)) return;
        // muted or paused for Dynamic Audio before: the title waits where it stopped
        if (['muted', 'dynamic'].includes(c.status) && c.cat === choice.cat && (!choice.held || choice.track === c.track) && resume(c)) return;
        let track = choice.track, at = 0, fadeMs = C.fade_ms[c.name];
        if (c.name === 'music') {
            const into = FIGHT.has(choice.cat) && !FIGHT.has(c.cat);
            if (into) { fadeMs = C.fade_ms.combat_in; const el = activeEl(c); c.memo = c.status === 'playing' && c.track && !FIGHT.has(c.cat) ? { track: c.track, cat: c.cat, at: el?.currentTime || 0 } : null; }
            else if (!choice.held && FIGHT.has(c.cat) && c.memo?.cat === choice.cat && choice.tracks.includes(c.memo.track)) { track = c.memo.track; at = c.memo.at; }
            else if (!choice.held && !FIGHT.has(choice.cat) && c.cursor[choice.cat] && choice.tracks.length > 1) track = choice.tracks[(choice.tracks.indexOf(c.cursor[choice.cat]) + 1) % choice.tracks.length];
            if (!FIGHT.has(choice.cat)) { c.memo = null; c.cursor[choice.cat] = track; }
        }
        c.cat = choice.cat;
        play(c, track, { fadeMs, at });
    }

    // ------------------------------------------------------------------------------------------- Dynamic Audio, clicks, time
    function checkDynamic() {
        const d = !!safe('Dynamic Audio check', () => E.dynamicAudio());
        if (d === dynamic) return d;
        dynamic = d;
        // a change either way: stop for it, or come back to the current situation (locks, mute and autoplay respected)
        E.setTimeout(() => sync(), 0);
        return d;
    }
    function ensureTick() {
        const need = !destroyed && prefs.on && enabled && CHANNELS.some((n) => ['playing', 'loading', 'waiting', 'dynamic'].includes(ch[n].status));
        if (need && !tick) tick = E.setInterval(onTick, TICK_MS);
        if (!need && tick) { E.clearInterval(tick); tick = null; }
    }
    function onTick() {
        if (destroyed) return;
        ticks++;
        if (ticks % 4 === 0) checkDynamic(); // once a second while an own channel is on (GPT-IMM-04)
        for (const name of CHANNELS) {
            const c = ch[name], el = activeEl(c);
            if (c.status !== 'playing' || !el || el.loop) continue;
            const left = (el.duration || 0) - (el.currentTime || 0);
            // the cross-fade into the next title (music) or the same one (ambient) begins before the end; a title shorter than
            // two cross-fades simply ends (music: the end event goes on)
            if (Number.isFinite(el.duration) && el.duration > (2 * C.fade_ms[name]) / 1000 && left <= C.fade_ms[name] / 1000 && c.ending !== c.gen) titleEnd(c, c.gen);
        }
        ensureTick();
    }
    const onGesture = () => api.start();
    function armUnlock() {
        if (unlockArmed || !E.document?.addEventListener) return;
        unlockArmed = true;
        E.document.addEventListener('pointerdown', onGesture, true);
        E.document.addEventListener('keydown', onGesture, true);
    }
    function disarmUnlock() {
        if (!unlockArmed) return;
        unlockArmed = false;
        E.document?.removeEventListener?.('pointerdown', onGesture, true);
        E.document?.removeEventListener?.('keydown', onGesture, true);
    }
    function shutdown() {
        for (const name of CHANNELS) { const c = ch[name]; c.gen++; c.pending = null; c.hand = null; c.memo = null; }
        for (const name of CHANNELS) stop(ch[name], 'off', C.fade_ms.off_out);
        disarmUnlock();
        // after the fade: no element holds a file, no AudioContext runs, no timer is left
        E.setTimeout(() => {
            if (prefs.on && !destroyed && enabled) return;
            for (const name of CHANNELS) { const c = ch[name]; for (const el of c.els) retire(c, el); }
            if (actx) { const a = actx; actx = null; for (const name of CHANNELS) { ch[name].gain = null; ch[name].els = [null, null]; ch[name].active = -1; } safe('close', () => a.close?.()); }
            ensureTick();
        }, C.fade_ms.off_out + STEP_MS * 2);
        ensureTick();
    }

    const api = {
        __avereth: 'atmosphere-1',
        /** The situation of the confirmed state and what SillyTavern lists; a new chat key fades both channels out first. */
        update({ situation: sit = null, files: f = null, campaign: camp = null, chatKey: key = null, enabled: on = true } = {}) {
            if (destroyed) return;
            safe('update', () => {
                if (key !== chatKey) {
                    if (chatKey !== undefined) for (const name of CHANNELS) { const c = ch[name]; c.hand = null; c.memo = null; c.cursor = {}; if (['playing', 'loading', 'waiting'].includes(c.status)) stop(c, 'idle', C.fade_ms.chat_out); }
                    chatKey = key;
                    checkDynamic();
                }
                situation = sit; campaign = camp; enabled = !!on;
                if (f) files = { music: [...(f.music || [])], ambient: [...(f.ambient || [])] };
                if (!prefs.on || !enabled) { if (CHANNELS.some((n) => !['off', 'idle'].includes(ch[n].status))) shutdown(); else ensureTick(); changed(); return; }
                sync();
            });
        },
        /** After the player's click or key (or the bar's "start"): resume the AudioContext and the waiting titles. */
        start() {
            disarmUnlock();
            safe('resume', () => actx?.resume?.());
            for (const name of CHANNELS) {
                const c = ch[name];
                if (c.status === 'waiting' && c.pending) { const p = c.pending; c.status = 'loading'; play(c, p.track, { fadeMs: p.fadeMs, at: p.at }); }
            }
        },
        setVolume(name, v) { prefs[name].vol = clampVol(v); savePrefs(E.storage, prefs); for (const el of ch[name].els) if (el) apply(ch[name], el); changed(); },
        toggleMute(name) { prefs[name].muted = !prefs[name].muted; savePrefs(E.storage, prefs); sync(); changed(); },
        /** Lock the running title (or unlock: back to the automatic choice). */
        toggleLock(name) { const c = ch[name]; prefs[name].lock = prefs[name].lock ? null : c.track || null; c.hand = null; savePrefs(E.storage, prefs); sync(); changed(); },
        /** A title from the list: played and locked. */
        pick(name, track) { if (C.tracks[track]?.ch !== name) return; prefs[name].lock = track; ch[name].hand = null; savePrefs(E.storage, prefs); sync(); changed(); },
        /** The next title of the same category, held until the category changes (no lock). */
        next(name) {
            const c = ch[name];
            if (prefs[name].lock || !c.cat) return;
            const list = availableTracks(name, c.cat, listed(name));
            if (list.length < 2) return;
            c.hand = { cat: c.cat, track: list[(list.indexOf(c.track) + 1) % list.length] };
            if (name === 'music' && !FIGHT.has(c.cat)) c.cursor[c.cat] = c.hand.track;
            play(c, c.hand.track, { fadeMs: C.fade_ms[name] });
        },
        /** "Automatik" of one channel (the lock's context menu): no lock, no hand choice. */
        autoChannel(name) { if (!ch[name]) return; prefs[name].lock = null; ch[name].hand = null; savePrefs(E.storage, prefs); sync(); changed(); },
        /** "Automatik": no lock and no hand choice on either channel. */
        auto() { for (const name of CHANNELS) { prefs[name].lock = null; ch[name].hand = null; } savePrefs(E.storage, prefs); sync(); changed(); },
        setOn(on) { prefs.on = !!on; savePrefs(E.storage, prefs); if (!prefs.on) shutdown(); else sync(); changed(); },
        setPref(key, value) { if (['bar', 'expanded'].includes(key)) { prefs[key] = !!value; savePrefs(E.storage, prefs); changed(); } },
        resetChoices() { api.auto(); failed.clear(); sync(); },
        prefs: () => structuredClone(prefs),
        /** Diagnostics (host smokes, the bar): what each channel plays and why. */
        state() {
            const one = (name) => {
                const c = ch[name], el = activeEl(c), t = C.tracks[c.track];
                return { status: c.status, cat: c.cat, label: c.cat ? C.labels[name][c.cat] || c.cat : null, track: c.track, title: t?.title || null, file: c.file,
                    held: prefs[name].lock ? 'lock' : c.hand ? 'hand' : null, lock: prefs[name].lock, vol: prefs[name].vol, muted: prefs[name].muted,
                    titles: c.cat ? availableTracks(name, c.cat, listed(name)).length : 0, level: el ? +(level.get(el) ?? 0).toFixed(2) : 0,
                    time: el ? +(el.currentTime || 0).toFixed(1) : 0, gen: c.gen, elements: c.els.filter((x) => x && (x.getAttribute?.('src') || x.src)).length,
                    // the titles of this channel with a listed file, for the title list of the bar
                    list: Object.entries(C.tracks).filter(([id, tr]) => tr.ch === name && trackFile(id, listed(name))).map(([id]) => id) };
            };
            return { on: prefs.on, enabled, dynamic, chatKey: chatKey ?? null, waiting: CHANNELS.some((n) => ch[n].status === 'waiting'), ticking: !!tick,
                audioContext: actx?.state || null, failed: [...failed], files: { music: files.music.length, ambient: files.ambient.length }, music: one('music'), ambient: one('ambient') };
        },
        /** Everything stopped and released (a test, or the page going away). */
        destroy() {
            if (destroyed) return;
            for (const name of CHANNELS) { const c = ch[name]; c.gen++; for (const el of c.els) retire(c, el); }
            destroyed = true;
            disarmUnlock();
            if (tick) { E.clearInterval(tick); tick = null; }
            safe('close', () => actx?.close?.()); actx = null;
            if (globalThis.averethAtmosphere === api) delete globalThis.averethAtmosphere;
        },
    };
    return api;
}

/** The one instance of the page: a second initialisation takes over the existing one instead of starting another. */
export function installAtmosphere(env = {}) {
    const old = globalThis.averethAtmosphere;
    if (old?.__avereth === 'atmosphere-1') return old;
    const a = createAtmosphere(env);
    globalThis.averethAtmosphere = a;
    return a;
}
