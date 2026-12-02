// E5 (UI masterplan §6.7, D6, F7): the scene background layer above SillyTavern's #bg1. Cosmetic only: it reads the
// confirmed active state (never a draft or an inactive revision), the player's own files in the SillyTavern backgrounds
// folder and his own list; it writes no SillyTavern setting and no chat metadata. A background the player locked for
// the chat (SillyTavern's own lock) hides the layer; one he chose by hand in SillyTavern wins until the next confirmed
// change of place. Only an image that exists in his folder is shown (the list SillyTavern gives), so a missing file
// changes nothing and causes no failing request.
// Fachplan IMM §5 (Build .283): the picture is a motif family of the catalog (stem matched without extension), generic
// pools rotate per confirmed arrival (history: atmosphere.js createSceneHistory); a fold with failures keeps the picture.
import { chooseBackground } from '../model/background.js';

let layer = null, shown = null, files = null, filesAt = 0, yielded = null, quietUntil = Date.now() + 3000;

/** The image files of the player's backgrounds folder (SillyTavern's own list), cached for a while. */
export async function backgroundFiles(headers, { refresh = false } = {}) {
    if (!refresh && files && Date.now() - filesAt < 60000) return files;
    try {
        const r = await fetch('/api/backgrounds/all', { method: 'POST', headers, body: JSON.stringify({}) });
        const j = r.ok ? await r.json() : null;
        const list = Array.isArray(j) ? j : Array.isArray(j?.images) ? j.images.map((x) => (typeof x === 'string' ? x : x?.filename)).filter(Boolean) : [];
        files = new Set(list); filesAt = Date.now();
    } catch { files = files || new Set(); }
    return files;
}

function ensureLayer() {
    if (layer) return layer;
    if (typeof document === 'undefined' || typeof document.createElement !== 'function') return null; // no page (tests)
    layer = document.createElement('div');
    layer.id = 'avereth-scene-bg';
    layer.setAttribute('aria-hidden', 'true');
    const bg = document.getElementById('bg1');
    if (bg?.parentNode) bg.after(layer); else document.body.prepend(layer);
    // a background the player picks in SillyTavern (its own #bg1) wins until the next confirmed change of place
    // (SillyTavern sets #bg1 itself when a chat opens: those changes are not his choice)
    if (bg && typeof MutationObserver === 'function') new MutationObserver(() => {
        if (!shown || Date.now() <= quietUntil || yielded) return;
        yielded = shown.place;
        layer.classList.remove('av-bg-on'); // his picture is seen at once
    }).observe(bg, { attributes: true, attributeFilter: ['style'] });
    return layer;
}

/**
 * Show the background of this state (async; the latest call wins). place: the active place id; locked: the chat's own
 * SillyTavern lock. Returns the chosen file or null.
 */
let ticket = 0;
export async function applySceneBackground({ state, content, enabled, locked, manual, campaign, headers, chatChanged = false, history = null, broken = false }) {
    const my = ++ticket;
    const el = ensureLayer();
    if (!el) return null;
    const place = state?.scene?.at || null;
    if (chatChanged) { yielded = null; quietUntil = Date.now() + 2000; }
    if (yielded && place && yielded !== place) yielded = null; // a confirmed change of place ends the hand choice
    if (!enabled || locked || !state || yielded) { el.classList.remove('av-bg-on'); if (!enabled || locked || !state) shown = null; return null; }
    // §5.9: no choice from a state that does not fold whole; nor while a long history is still being read (a moment)
    if (broken || history?.pending) return shown?.file || null;
    // a chat (re)load reads the folder anew: pictures he added since are found
    const list = await backgroundFiles(headers, { refresh: chatChanged });
    if (my !== ticket) return null;
    const pick = chooseBackground(state, content, list, { manual, campaign, history });
    if (!pick) { el.classList.remove('av-bg-on'); shown = null; return null; }
    const url = `backgrounds/${encodeURIComponent(pick.file)}`;
    if (shown?.url !== url) {
        // the image is shown only once it has loaded (no flicker; a broken file changes nothing)
        const ok = await new Promise((res) => { const img = new Image(); img.onload = () => res(true); img.onerror = () => res(false); img.src = url; });
        if (my !== ticket || !ok) return null;
        el.style.backgroundImage = `url("${url}")`;
    }
    shown = { url, place, file: pick.file, why: pick.why, family: pick.family || null, pool: pick.pool || null, variant: pick.variant || null, scene: pick.scene || null };
    el.classList.add('av-bg-on');
    return pick.file;
}

/** Diagnostics for smokes: what the layer shows. */
export const sceneBackgroundState = () => ({ shown, yielded, on: !!layer?.classList.contains('av-bg-on') });
