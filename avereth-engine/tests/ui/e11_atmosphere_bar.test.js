// IMM T9 (Fachplan IMM §8, §11.1; O3-A = ENT-387): the atmosphere bar. barHtml folded and unfolded, waiting for a click,
// missing files, silence, Dynamic Audio, a lock and a hand choice, off; aria roles, labels and values; the CSS of the
// narrow box (620 and 460 px, pattern of r277_ui.test.js); its own element right after the status bar; the controls of the
// bar call the player's own functions only.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { barModel, barHtml, mountAtmosphereBar } from '../../src/ui/view/atmosphere_bar.js';
import { DEFAULT_PREFS } from '../../src/ui/view/audio_engine.js';

const css = fs.readFileSync(new URL('../../style.css', import.meta.url), 'utf8');
const prefs = (over = {}) => ({ ...structuredClone(DEFAULT_PREFS), ...over });
const ch = (over = {}) => ({ status: 'playing', cat: 'inn', label: 'Taverne', track: 'avereth_music_tavern_old_tower_inn', title: 'Old Tower Inn', held: null, titles: 2,
    list: ['avereth_music_tavern_old_tower_inn', 'avereth_music_tavern_minstrel_dance', 'avereth_music_night_rising_moon'], ...over });
const amb = (over = {}) => ch({ cat: 'interior', label: 'Innenraum', track: 'avereth_ambient_interior_indoor_murmur', title: 'Indoor Murmur', titles: 1, list: ['avereth_ambient_interior_indoor_murmur'], ...over });
const st = (over = {}) => ({ on: true, dynamic: false, waiting: false, music: ch(), ambient: amb(), ...over });
const html = (s = st(), p = prefs(), o = {}) => barHtml(barModel(s, p, { clock: 'Day 1, 20:30 · Abend', ...o }), o);

test('T9 folded: one line, both channels with title and category, mute, next (music), lock, the toggle; aria groups and labels', () => {
    const h = html();
    assert.match(h, /class="av-atmo av-atmo-collapsed"/);
    assert.equal((h.match(/role="group"/g) || []).length, 2);
    assert.match(h, /aria-label="Musik"/);
    assert.match(h, /aria-label="Umgebung"/);
    assert.match(h, /Old Tower Inn<\/button>.*Taverne/s);
    assert.match(h, /Indoor Murmur<\/button>.*Innenraum/s);
    assert.match(h, /data-av-atmo="mute" data-ch="music" aria-pressed="false" aria-label="Musik stumm"/);
    assert.match(h, /data-av-atmo="next" data-ch="music" aria-label="Musik: nächster Titel"/);
    assert.ok(!/data-av-atmo="next" data-ch="ambient"/.test(h), 'folded: no next button for the ambient channel (template)');
    assert.match(h, /data-av-atmo="lock" data-ch="ambient" aria-pressed="false"/);
    assert.match(h, /data-av-atmo="expand"[^>]*aria-label="Audioleiste ausklappen"[^>]*>▾/);
    assert.ok(!/type="range"/.test(h), 'no slider in the folded line');
});

test('T9 unfolded (template IMM10): head with the clock, per channel percent, sub line, slider with aria value text; Automatik, off, fold', () => {
    const h = html(st({ music: ch({ title: 'Old Tower Inn' }) }), prefs({ expanded: true, music: { vol: 58, muted: false, lock: null } }));
    assert.match(h, /class="av-atmo av-atmo-open"/);
    assert.match(h, /Avereth · Atmosphäre<\/span><span class="av-atmo-clock">Day 1, 20:30 · Abend</);
    assert.match(h, /58 %/);
    assert.match(h, /Taverne · Musik/);
    assert.match(h, /Innenraum · Umgebung/);
    assert.match(h, /<input type="range" class="av-atmo-range" min="0" max="100" step="1" value="58" data-av-atmo="vol" data-ch="music" aria-label="Musik Lautstärke" aria-valuetext="58 Prozent">/);
    assert.match(h, /value="35"[^>]*aria-valuetext="35 Prozent"/);
    assert.match(h, /data-av-atmo="auto"[^>]*>↺ Automatik/);
    assert.match(h, /data-av-atmo="off"[^>]*>⏻ Atmosphäre aus/);
    assert.match(h, /data-av-atmo="collapse"[^>]*>▴/);
    assert.match(h, /data-av-atmo="next" data-ch="ambient"[^>]*title="nur ein passender Titel" disabled aria-disabled="true"/, 'one title: next disabled with its reason');
});

test('T9 states: waiting for a click (start button, polite live region), missing files, silence, Dynamic Audio, locked and hand-chosen titles, off', () => {
    const w = html(st({ waiting: true, music: ch({ status: 'waiting' }) }));
    assert.match(w, /data-av-atmo="start"[^>]*>▶ Atmosphäre starten/);
    assert.match(w, /aria-live="polite"/);
    assert.match(html(st({ music: ch({ status: 'missing', title: null }) })), /keine Datei gefunden – Einstellungen › Mediendateien prüfen/);
    assert.match(html(st({ ambient: amb({ status: 'silent', title: null, label: null, cat: null }) })), /– Stille –/);
    const d = html(st({ dynamic: true }));
    assert.match(d, /role="status">Dynamic Audio ist aktiv – Avereth-Atmosphäre pausiert/);
    const locked = html(st({ music: ch({ held: 'lock' }) }), prefs({ music: { vol: 45, muted: false, lock: 'avereth_music_tavern_old_tower_inn' } }));
    assert.match(locked, /class="av-atmo-mark" title="gesperrt">🔒/);
    assert.match(locked, /data-av-atmo="lock" data-ch="music" aria-pressed="true"[^>]*class|class="av-atmo-btn av-atmo-lock av-atmo-locked" data-av-atmo="lock" data-ch="music" aria-pressed="true"/);
    assert.match(locked, /data-av-atmo="next" data-ch="music"[^>]*title="gesperrt: erst entsperren" disabled/);
    assert.match(html(st({ music: ch({ held: 'hand' }) })), /title="von Hand gewählt">•/);
    const muted = html(st(), prefs({ music: { vol: 45, muted: true, lock: null } }));
    assert.match(muted, /data-av-atmo="mute" data-ch="music" aria-pressed="true"/);
    // off: no bar unless the player switched it off in the bar itself (then a single line to switch it on)
    assert.equal(html(st({ on: false }), prefs({ on: false })), '');
    assert.match(barHtml(barModel(st({ on: false }), prefs({ on: false }), { offFromBar: true })), /data-av-atmo="on"[^>]*>♫ Atmosphäre aus – einschalten/);
    assert.equal(barHtml(barModel(st(), prefs({ bar: false }))), '', '"Audioleiste anzeigen" off: no bar');
    assert.equal(barHtml(barModel(st(), prefs(), { visible: false })), '', 'no V4 campaign or the engine off: no bar');
});

test('T9 the title list: grouped by category, the current title selected, a pick locks; an empty list says what to do', () => {
    const h = html(st(), prefs(), { listOpen: 'music' });
    assert.match(h, /role="listbox" aria-label="Musik: Titel"/);
    assert.match(h, /av-atmo-group-head">Taverne<\/span><button type="button" role="option" class="av-atmo-pick" data-av-atmo="pick" data-ch="music" data-track="avereth_music_tavern_old_tower_inn" aria-selected="true">Old Tower Inn/);
    assert.match(h, /av-atmo-group-head">Nacht</);
    assert.match(h, /data-av-atmo="list" data-ch="music" aria-expanded="true"/);
    assert.match(html(st({ ambient: amb({ list: [] }) }), prefs(), { listOpen: 'ambient' }), /av-atmo-empty">keine Datei gefunden/);
    assert.match(barHtml(barModel(st(), prefs()), { listOpen: null }), /aria-expanded="false"/);
});

test('T9 narrow boxes: CSS for 620 and 460 px (folded: icon, short title and mute; then only the channel signs and the toggle); its element after the status bar', () => {
    const at = (w) => { const i = css.indexOf(`@container avcomposer (max-width: ${w}px) {\n  .av-atmo`); assert.ok(i >= 0, `${w} px block`); return css.slice(i, css.indexOf('\n}', i)); };
    assert.match(at(620), /\.av-atmo-collapsed \.av-atmo-cat[^{]*\.av-atmo-collapsed \.av-atmo-next[^{]*\.av-atmo-collapsed \.av-atmo-lock[^{]*\{ display: none; \}/);
    assert.match(at(620), /\.av-atmo-title \{ max-width: 9em; \}/);
    assert.match(at(460), /\.av-atmo-collapsed \.av-atmo-icon, \.av-atmo-collapsed \.av-atmo-text[^{]*\{ display: none; \}/);
    assert.match(at(460), /\.av-atmo-collapsed \.av-atmo-mute-ch \{ display: inline; \}/);
    assert.match(at(460), /\.av-atmo-open \.av-atmo-sub \{ display: none; \}/);
    assert.match(css, /\.av-atmo \{[^}]*var\(--av-panel\)/);
    assert.match(css, /\.av-atmo-btn:focus-visible[^{]*\{[^}]*var\(--av-focus\)/);
    const hub = fs.readFileSync(new URL('../../src/ui/view/hub.js', import.meta.url), 'utf8');
    assert.match(hub, /atmo\.id = 'avereth-atmosphere'/);
    assert.match(hub, /box\.prepend\(bar, atmo, tabs, reason, host\)/);
});

test('T9 the controls call the player only: mute, next, lock, list and pick, fold, Automatik, off and on, start, the lock\'s context menu, the slider', () => {
    const calls = [];
    const player = {
        p: prefs(), s: st(),
        prefs() { return structuredClone(this.p); }, state() { return structuredClone(this.s); },
        toggleMute: (c) => calls.push(['mute', c]), next: (c) => calls.push(['next', c]), toggleLock: (c) => calls.push(['lock', c]), pick: (c, t) => calls.push(['pick', c, t]),
        setPref(k, v) { calls.push(['pref', k, v]); this.p[k] = v; }, auto: () => calls.push(['auto']), setOn(v) { calls.push(['on', v]); this.p.on = v; this.s.on = v; }, start: () => calls.push(['start']),
        autoChannel: (c) => calls.push(['autoChannel', c]), setVolume: (c, v) => calls.push(['vol', c, v]),
    };
    const listeners = {};
    const el = { dataset: {}, hidden: true, innerHTML: '', addEventListener: (t, f) => { listeners[t] = f; }, contains: () => false, querySelector: () => null };
    const doc = { getElementById: (id) => (id === 'avereth-atmosphere' ? el : null), activeElement: null };
    const bar = mountAtmosphereBar({ player, clock: () => 'Day 2, 08:00 · Tag', visible: () => true, doc });
    bar.render();
    assert.equal(el.hidden, false);
    assert.match(el.innerHTML, /av-atmo-collapsed/);
    const click = (act, ch = null, extra = {}) => listeners.click({ target: { closest: () => ({ disabled: false, dataset: { avAtmo: act, ...(ch ? { ch } : {}), ...extra } }) } });
    click('mute', 'music'); click('next', 'music'); click('lock', 'ambient'); click('list', 'music');
    assert.match(el.innerHTML, /role="listbox" aria-label="Musik: Titel"/);
    click('pick', 'music', { track: 'avereth_music_night_rising_moon' });
    assert.ok(!/role="listbox"/.test(el.innerHTML), 'a pick closes the list');
    click('expand'); assert.match(el.innerHTML, /av-atmo-open/);
    click('auto'); click('start');
    click('off'); assert.match(el.innerHTML, /Atmosphäre aus – einschalten/);
    click('on'); assert.match(el.innerHTML, /av-atmo-open/);
    let prevented = false;
    listeners.contextmenu({ target: { closest: () => ({ dataset: { avAtmo: 'lock', ch: 'music' } }) }, preventDefault: () => { prevented = true; } });
    const range = { value: '61', dataset: { avAtmo: 'vol', ch: 'ambient' }, setAttribute() {}, closest: () => null };
    listeners.input({ target: { closest: () => range } });
    const html1 = el.innerHTML;
    player.s.music.title = 'changed while dragging'; bar.render();
    assert.equal(el.innerHTML, html1, 'no redraw under a slider in use');
    listeners.change({ target: { closest: () => range } });
    assert.match(el.innerHTML, /changed while dragging/);
    assert.ok(prevented);
    assert.deepEqual(calls, [['mute', 'music'], ['next', 'music'], ['lock', 'ambient'], ['pick', 'music', 'avereth_music_night_rising_moon'], ['pref', 'expanded', true],
        ['auto'], ['start'], ['on', false], ['on', true], ['autoChannel', 'music'], ['vol', 'ambient', 61]]);
});
