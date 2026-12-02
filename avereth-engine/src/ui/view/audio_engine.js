// Fachplan IMM §6.7–§6.9 (Build .283; GPT-IMM-03/04 = ENT-391/392): the player of the two atmosphere channels, music and
// ambient sound. Cosmetic only: it plays the user's own files from SillyTavern's assets folders, writes nothing but the
// player's own preferences (localStorage 'avereth.atmosphere.v1'), sends no request but the assets list and the media
// files, and nothing in the engine, a turn or a generation ever waits for it.
//
//   * two HTMLAudioElements per channel (A/B, not in the DOM), switched by a cross-fade (music 2.5 s, ambient 3 s, into
//     a fight 2 s); the level goes through Web Audio (a gain per element and per channel) where there is an AudioContext,
//     else through element.volume in 50 ms steps; the channel volume is (value/100)²
//   * every asynchronous control step (play(), a fade step, the start after a click) carries the generation of its channel
//     and the element it was made for: a change of chat, situation, lock, mute, Dynamic Audio or "off" makes it a no-op; a
//     late step never starts an old title nor stops an element a newer choice uses (GPT-IMM-03). The media events of an
//     element (end, error, metadata) belong to the title loaded into it (its media record), not to a generation: they act
//     while that element is the channel's current one, also after a resume (rest patch GPT-283-R2)
//   * one way to start a title: nothing is loaded while the channel is muted, off or paused for Dynamic Audio; a choice
//     made then (next title, lock) is kept and played once the channel opens (GPT-283-R1); a change of chat or campaign
//     empties paused and pending media too, the player's own preferences and locks stay (GPT-283-R3)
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
    // the title loaded into an element: {track, file, at, done} (done: its end was already followed)
    const media = new WeakMap();
    // a channel: track/file = the title of its current element (playing, paused or starting), want = the title chosen for it
    // (also while nothing can be loaded), loading = the start in flight {el, gen}
    const ch = Object.fromEntries(CHANNELS.map((name) => [name, { name, gen: 0, els: [null, null], active: -1, leaving: null, loading: null, track: null, file: null, want: null, cat: null, status: 'idle', choice: null, hand: null, memo: null, pending: null, cursor: {}, gain: null }]));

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
        // bound once: they act on the title the element holds when the event comes (its media record)
        el.onended = () => safe('ended', () => mediaEvent(c, el, 'ended'));
        el.onerror = () => safe('error', () => mediaEvent(c, el, 'error'));
        el.onloadedmetadata = () => safe('metadata', () => mediaEvent(c, el, 'meta'));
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
        media.delete(el); // its events are no longer anyone's
        level.set(el, 0);
        apply(c, el);
        safe('pause', () => el.pause());
        if (el.getAttribute?.('src') || el.src) safe('unload', () => { el.removeAttribute ? el.removeAttribute('src') : (el.src = ''); el.load?.(); });
        if (c.els[c.active] === el) c.active = -1;
        if (c.leaving === el) c.leaving = null;
        if (c.loading?.el === el) c.loading = null;
    }
    const activeEl = (c) => (c.active >= 0 ? c.els[c.active] : null);
    const canPlay = (ext) => { const probe = activeEl(ch.music) || ch.music.els[0] || ch.ambient.els[0]; const t = probe?.canPlayType?.(MIME[ext] || `audio/${ext}`); return t === undefined ? true : t !== ''; };
    const listed = (name) => files[name].filter((f) => !failed.has(`${name}/${f}`));
    const url = (name, file) => `${C.paths[name]}${encodeURIComponent(file)}`;
    const blocked = () => destroyed || !prefs.on || !enabled || dynamic;

    // ------------------------------------------------------------------------------------------- playing
    /** Is this control step still the one the channel wants (same generation, same element, nothing closed the channel)? */
    const valid = (c, gen, el) => !destroyed && c.gen === gen && owner.get(el) === gen && !gate(c);
    /** Why nothing may be loaded or heard on this channel now ('off' | 'dynamic' | 'muted'), or null. */
    const gate = (c) => (destroyed || !prefs.on || !enabled ? 'off' : dynamic ? 'dynamic' : prefs[c.name].muted ? 'muted' : null);
    const current = (c, el) => el === activeEl(c) || el === c.loading?.el;
    /** The media events of an element, for the title it holds (GPT-283-R2: independent of the control generation). */
    function mediaEvent(c, el, kind) {
        const m = media.get(el);
        if (destroyed || !m) return;
        if (kind === 'meta') {
            // unknown length, or an ambient sound shorter than two cross-fades: the element loops itself
            if (!Number.isFinite(el.duration) || !(el.duration > 0) || (c.name === 'ambient' && el.duration <= (2 * C.fade_ms.ambient) / 1000)) el.loop = true;
            else if (m.at > 0 && m.at < el.duration - 5) { const at = m.at; m.at = 0; safe('seek', () => { el.currentTime = at; }); }
            return;
        }
        if (!current(c, el)) return;
        if (kind === 'error') { failMedia(c, el, m); return; }
        if (kind === 'ended' && el === activeEl(c) && c.status === 'playing' && !m.done) { m.done = true; titleEnd(c); }
    }
    /** The one way to start a title. Closed channel: nothing is loaded, the choice waits (sync plays it later). */
    function play(c, track, { fadeMs, at = 0 } = {}) {
        const gen = ++c.gen;
        c.pending = null;
        c.want = track;
        if (c.loading && !current(c, c.loading.el)) c.loading = null;
        if (c.loading && c.loading.el !== activeEl(c)) retire(c, c.loading.el); // a start in flight is replaced
        c.loading = null;
        const closed = gate(c) || (checkDynamic() ? 'dynamic' : null); // GPT-IMM-04: checked before every own start
        // nothing is loaded; the state of the closed channel is set by the next sync (stop for mute, off, Dynamic Audio)
        if (closed) { if (c.status === 'loading') c.status = 'idle'; E.setTimeout(() => sync(), 0); changed(); return; }
        const file = trackFile(track, listed(c.name), canPlay);
        if (!file) { failover(c, track); return; }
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
        media.set(el, { track, file, at, done: false });
        c.loading = { el, gen };
        el.src = url(c.name, file);
        c.track = track; c.file = file; c.status = 'loading';
        changed();
        let p;
        try { p = el.play(); } catch (err) { p = Promise.reject(err); }
        Promise.resolve(p).then(() => {
            if (c.loading?.gen === gen) c.loading = null;
            if (!valid(c, gen, el)) { if (owner.get(el) === gen && el !== activeEl(c)) retire(c, el); return; } // late: stop it only if nothing newer uses it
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
            if (!valid(c, gen, el)) { if (c.loading?.gen === gen) c.loading = null; return; }
            if (err?.name === 'NotAllowedError') {
                // the browser waits for the player's first click or key: the title starts then
                owner.delete(el);
                c.loading = null;
                c.status = 'waiting'; c.pending = { track, fadeMs, at };
                armUnlock(); ensureTick(); changed();
                return;
            }
            if (err?.name === 'AbortError') return; // a newer load of the same element
            failMedia(c, el, media.get(el) || { track, file });
        });
    }
    /** A file that does not load or play: skipped for the session; the channel goes on with the next file or title. */
    function failMedia(c, el, m) {
        if (!failed.has(`${c.name}/${m.file}`)) { failed.add(`${c.name}/${m.file}`); E.log?.warn?.(`[Avereth] atmosphere: ${c.name} file ${m.file} does not play; skipped for this session`); }
        const wasActive = el === activeEl(c);
        retire(c, el);
        if (wasActive || c.status === 'loading') { c.track = null; c.file = null; }
        // a closed channel: the next start (unmute, Dynamic Audio off) chooses without this file
        if (gate(c)) { changed(); return; }
        failover(c, m.track);
    }
    /** The next file of the title, else the next title of the category, else silence. */
    function failover(c, track) {
        if (gate(c)) return;
        if (trackFile(track, listed(c.name), canPlay)) { play(c, track, { fadeMs: C.fade_ms[c.name] }); return; }
        const list = availableTracks(c.name, c.choice?.cat || C.tracks[track]?.cat, listed(c.name)).filter((t) => t !== track && trackFile(t, listed(c.name), canPlay));
        if (list.length && !c.choice?.held) { play(c, list[0], { fadeMs: C.fade_ms[c.name] }); return; }
        stop(c, 'missing', C.fade_ms[c.name]);
    }
    /** Stop a channel: pause (muted, Dynamic Audio: the title waits there) or empty it (off, silence, missing, a chat change). */
    function stop(c, status, ms, { keep = false } = {}) {
        c.gen++;
        c.pending = null;
        const el = activeEl(c);
        for (const other of c.els) if (other && other !== el) retire(c, other); // a start in flight is dropped
        c.loading = null;
        if (el) {
            owner.set(el, c.gen); // nothing older acts on it any more
            const g = c.gen;
            if (!keep) { c.leaving = el; c.active = -1; } // a following title does not fade it again
            // at the end of the fade: only if no newer step took this element (a new title starts on the other one)
            fade(c, el, 0, ms, () => { if (owner.get(el) !== g) return; if (keep) safe('pause', () => el.pause()); else retire(c, el); });
        }
        // the channel's title is the one of its element (a paused one keeps it; a dropped start does not count)
        const m = keep && el ? media.get(el) : null;
        if (keep) { c.track = m?.track || null; c.file = m?.file || null; } else if (status !== 'missing') { c.track = null; c.file = null; }
        c.status = status;
        changed();
    }
    function resume(c) {
        const el = activeEl(c);
        const m = el ? media.get(el) : null;
        if (!el || !m || m.track !== c.track) return false;
        const gen = ++c.gen;
        if (gate(c) || checkDynamic()) return true;
        owner.set(el, gen);
        c.status = 'loading';
        let p;
        try { p = el.play(); } catch (err) { p = Promise.reject(err); }
        Promise.resolve(p).then(() => { if (!valid(c, gen, el)) return; c.status = 'playing'; fade(c, el, 1, C.fade_ms[c.name]); ensureTick(); changed(); },
            (err) => { if (!valid(c, gen, el)) return; if (err?.name === 'NotAllowedError') { c.status = 'waiting'; c.pending = { track: c.track, fadeMs: C.fade_ms[c.name], at: el.currentTime || 0 }; armUnlock(); changed(); } else failMedia(c, el, m); });
        changed();
        return true;
    }
    /** The end of a title: music goes on with the next title of its category, a single one and the ambient sound loop. */
    function titleEnd(c) {
        const list = availableTracks(c.name, c.cat, listed(c.name));
        let next = c.track;
        if (c.name === 'music' && list.length > 1 && !c.choice?.held) next = list[(list.indexOf(c.track) + 1) % list.length];
        if (c.name === 'music' && !FIGHT.has(c.cat)) c.cursor[c.cat] = next;
        if (c.hand) c.hand = { cat: c.cat, track: next };
        play(c, next, { fadeMs: C.fade_ms[c.name] });
    }
    /** A change of chat or campaign: every element of the old one is invalid, paused and pending ones included (R3). */
    function forget(c) {
        c.hand = null; c.memo = null; c.cursor = {}; c.pending = null;
        if (['playing', 'loading', 'waiting'].includes(c.status) && activeEl(c)) { stop(c, 'idle', C.fade_ms.chat_out); }
        else { c.gen++; for (const el of c.els) retire(c, el); c.loading = null; c.track = null; c.file = null; if (['playing', 'loading', 'waiting'].includes(c.status)) c.status = 'idle'; }
        c.cat = null; c.want = null;
    }

    // ------------------------------------------------------------------------------------------- choosing
    function sync() {
        if (destroyed) return;
        for (const name of CHANNELS) safe(`sync ${name}`, () => syncChannel(ch[name]));
        ensureTick();
    }
    /**
     * The title a (re)start of this choice takes, without changing anything: the return after a fight, else the title after
     * the last one of the category, else the choice's own (a held title as it is).
     */
    function startOf(c, choice) {
        let track = choice.track, at = 0, fadeMs = C.fade_ms[c.name];
        const into = c.name === 'music' && FIGHT.has(choice.cat) && !FIGHT.has(c.cat);
        if (c.name === 'music' && track) {
            if (into) fadeMs = C.fade_ms.combat_in;
            else if (!choice.held && FIGHT.has(c.cat) && c.memo?.cat === choice.cat && choice.tracks.includes(c.memo.track)) { track = c.memo.track; at = c.memo.at; }
            else if (!choice.held && !FIGHT.has(choice.cat) && c.cursor[choice.cat] && choice.tracks.length > 1) track = choice.tracks[(choice.tracks.indexOf(c.cursor[choice.cat]) + 1) % choice.tracks.length];
        }
        return { track, at, fadeMs, into };
    }
    function syncChannel(c) {
        if (!prefs.on || !enabled) { if (!['off', 'idle'].includes(c.status)) stop(c, 'off', C.fade_ms.off_out); return; }
        // the choice is made in every state: a hand choice or lock made while the channel is closed waits for it (R1)
        const choice = channelChoice(c.name, situation, listed(c.name), { campaign, lock: prefs[c.name].lock, hand: c.hand });
        if (c.hand && (choice.cat !== c.hand.cat || choice.held === 'lock')) c.hand = null;
        c.choice = choice;
        // the same category goes on with its current title (a change of street, a swipe, a rest; also the title the player
        // went on to by itself: an end, a cross-fade, the return after a fight); a held title only if it is another
        const goesOn = !!choice.track && c.cat === choice.cat && (!choice.held || choice.track === c.track);
        const running = ['playing', 'loading', 'waiting'].includes(c.status);
        const paused = ['muted', 'dynamic'].includes(c.status) && media.get(activeEl(c))?.track === c.track;
        const start = goesOn && (running || paused) ? null : startOf(c, choice);
        // GPT-283-R6: the chosen title is the one that plays or waits paused, else the one the next start takes (also shown
        // while the channel is closed: it waits there, R1); the bar, the lock and the next title read it
        c.want = start ? start.track : c.track;
        if (dynamic) { if (c.status !== 'dynamic') stop(c, 'dynamic', C.fade_ms.off_out, { keep: true }); return; }
        if (prefs[c.name].muted) { if (c.status !== 'muted') stop(c, 'muted', C.fade_ms.off_out, { keep: true }); return; }
        if (!choice.track) { const st = choice.cat ? 'missing' : 'silent'; if (c.status !== st) stop(c, st, C.fade_ms[c.name]); c.cat = choice.cat; return; }
        if (!start && running) return;
        // muted or paused for Dynamic Audio before: the title waits where it stopped (unless another one was chosen meanwhile)
        if (!start && resume(c)) return;
        const s = start || startOf(c, choice);
        if (c.name === 'music') {
            if (s.into) { const el = activeEl(c); c.memo = c.status === 'playing' && c.track && !FIGHT.has(c.cat) ? { track: c.track, cat: c.cat, at: el?.currentTime || 0 } : null; }
            if (!FIGHT.has(choice.cat)) { c.memo = null; c.cursor[choice.cat] = s.track; }
        }
        c.cat = choice.cat;
        play(c, s.track, { fadeMs: s.fadeMs, at: s.at });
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
            const m = media.get(el);
            if (m && !m.done && Number.isFinite(el.duration) && el.duration > (2 * C.fade_ms[name]) / 1000 && left <= C.fade_ms[name] / 1000) { m.done = true; titleEnd(c); }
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
                    if (chatKey !== undefined) for (const name of CHANNELS) forget(ch[name]);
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
                if (c.status === 'waiting' && c.pending) { const p = c.pending; play(c, p.track, { fadeMs: p.fadeMs, at: p.at }); }
            }
        },
        setVolume(name, v) { prefs[name].vol = clampVol(v); savePrefs(E.storage, prefs); for (const el of ch[name].els) if (el) apply(ch[name], el); changed(); },
        toggleMute(name) { prefs[name].muted = !prefs[name].muted; savePrefs(E.storage, prefs); sync(); changed(); },
        /** Lock the running title (or unlock: back to the automatic choice). */
        toggleLock(name) { const c = ch[name]; prefs[name].lock = prefs[name].lock ? null : c.want || c.track || null; c.hand = null; savePrefs(E.storage, prefs); sync(); changed(); },
        /** A title from the list: played and locked. */
        pick(name, track) { if (C.tracks[track]?.ch !== name) return; prefs[name].lock = track; ch[name].hand = null; savePrefs(E.storage, prefs); sync(); changed(); },
        /** The next title of the same category, held until the category changes (no lock). */
        next(name) {
            const c = ch[name];
            if (prefs[name].lock || !c.cat) return;
            const list = availableTracks(name, c.cat, listed(name));
            if (list.length < 2) return;
            c.hand = { cat: c.cat, track: list[(list.indexOf(c.want || c.track) + 1) % list.length] };
            if (name === 'music' && !FIGHT.has(c.cat)) c.cursor[c.cat] = c.hand.track;
            sync(); changed(); // the same way as every other choice: nothing loads while the channel is closed (R1)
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
                // track/title: the chosen title (while muted or paused also a newly chosen one); file: the loaded file
                const c = ch[name], el = activeEl(c), sel = c.want || c.track, t = C.tracks[sel];
                return { status: c.status, cat: c.cat, label: c.cat ? C.labels[name][c.cat] || c.cat : null, track: sel, title: t?.title || null, file: c.file,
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
