// Avereth standalone client: the game in a browser tab, without SillyTavern.
//
//   title  -> new campaign (start town, name) | continue | load | import (session save or SillyTavern chat)
//   game   -> top: the character HUD (the hub's status bar) · centre: the story log · side: the GUI (hub tabs, routes,
//             guild, trade, rest, party, combat controls: src/action_composer.js, hosted by composer_host.js) · bottom:
//             the input with the phase line. Ctrl+K: action search. Esc: stop the narration.
// Model calls go through the local server's relay (client/serve.mjs) so the key stays on this computer; without a key
// the game runs offline (engine + chronicle). Saves are files through the server, else IndexedDB.
import { loadContentPack } from '../src/content.js';
import { createSession, START_TOWNS } from '../src/session/session.js';
import { openAiGateway } from '../src/session/gateway.js';
import { offlineGateway } from '../src/session/offline.js';
import { readSave, toSillyTavern } from '../src/session/transcript.js';
import { serverStore, browserStore, download, pickFile } from './store.js';
import { hostComposer } from './composer_host.js';
import { createJournal } from './journal.js';
import { paletteEntries, installPalette } from './palette.js';
import { installDraftActions } from '../src/ui_actions.js';
import { createNowBar } from './now_bar.js';
import { catalog, matchAction } from '../src/ui/model/action_catalog.js';

const $ = (id) => document.getElementById(id);
const PREFS_KEY = 'avereth.client.v1';
const API = { 'X-Avereth-Client': '1' };

// ------------------------------------------------------------------------------------------------ preferences
const DEFAULT_PREFS = { llm: 'server', endpoint: '', key: '', models: {}, reasoning: '', scale: '1', chips: true, motion: false, persona: 'Player', town: 'Glassmere', last: null };
function loadPrefs() { try { return { ...DEFAULT_PREFS, ...JSON.parse(localStorage.getItem(PREFS_KEY) || '{}') }; } catch { return { ...DEFAULT_PREFS }; } }
let prefs = loadPrefs();
function savePrefs() { localStorage.setItem(PREFS_KEY, JSON.stringify(prefs)); applyPrefs(); }
function applyPrefs() {
    document.documentElement.style.setProperty('--avc-scale', prefs.scale || '1');
    document.body.classList.toggle('avc-reduce-motion', !!prefs.motion);
}

// ------------------------------------------------------------------------------------------------ boot
const boot = {};
async function loadAssets() {
    const json = (p) => fetch(p).then((r) => { if (!r.ok) throw new Error(`${p}: HTTP ${r.status}`); return r.json(); });
    const text = (p) => fetch(p).then((r) => { if (!r.ok) throw new Error(`${p}: HTTP ${r.status}`); return r.text(); });
    const [content, preset, contract, lorebook] = await Promise.all([
        loadContentPack((name) => json(`/content/${name}`)),
        json('/presets/Avereth%20Narrator%20V4.json'),
        text('/content/narrator/Avereth_Narrator_Contract_v4.txt'),
        json('/lorebook/Avereth_World_Lore_v0.15.json'),
    ]);
    return { content, narrator: { preset, contract, lorebook } };
}
async function serverStatus() {
    try { const r = await fetch('/api/status', { headers: API }); return r.ok ? await r.json() : null; } catch { return null; }
}

function gatewayFor(status) {
    const models = Object.fromEntries(Object.entries(prefs.models || {}).filter(([, v]) => v));
    // Every call gets a reasoning effort, as the SillyTavern route sends reasoning_effort on every request
    // (tools/st_live/live/openrouter.mjs). Without one a reasoning model thinks at its own default: in the first online run
    // every planner/extractor call of the client spent all 4000 tokens on reasoning and came back empty.
    // The setting's default is the preset's effort ("(preset: low)"); a chosen effort applies to the narrator too.
    const effort = prefs.reasoning || boot.narrator?.preset?.reasoning_effort || '';
    const extraBody = effort ? { reasoning: { effort } } : {};
    const roleBody = prefs.reasoning ? { narrator: { reasoning: { effort: prefs.reasoning } } } : {};
    if (prefs.llm === 'direct' && prefs.endpoint && prefs.key) {
        return openAiGateway({ endpoint: prefs.endpoint, apiKey: prefs.key, models, extraBody, roleBody });
    }
    if (prefs.llm !== 'offline' && status?.llm?.configured) {
        return openAiGateway({ endpoint: '/api/llm', models: { ...(status.llm.models || {}), ...models }, extraBody, roleBody, headers: API });
    }
    return offlineGateway({ delayMs: 6 });
}

function modeNote(status, gateway) {
    if (!gateway.offline) {
        const model = gateway.models?.narrator || gateway.models?.default || status?.llm?.models?.narrator || '';
        return prefs.llm === 'direct' ? `Language model${model ? ` ${model}` : ''}: direct from this browser.`
            : `Language model${model ? ` ${model}` : ''} at ${status?.llm?.endpoint || 'the configured endpoint'}, through this computer's server (the key stays there).`;
    }
    const why = prefs.llm === 'offline' ? 'chosen in Settings' : status ? 'no API key on the server' : 'no local server';
    return `Offline mode (${why}): creation, travel, the guild, trade, rest, equipment and fights are resolved by the engine and told by the chronicle. Free text needs a language model.`;
}

// ------------------------------------------------------------------------------------------------ title
function renderTowns(content) {
    const box = $('avc-towns');
    box.innerHTML = START_TOWNS.map((t) => {
        const loc = [...content.locations.values()].find((l) => l.name === t && l.kind === 'city');
        return `<label class="avc-town"><input type="radio" name="town" value="${t}" ${prefs.town === t ? 'checked' : ''}><b>${t}</b><span>${loc?.character?.purpose || ''}</span></label>`;
    }).join('');
}
async function renderSaves() {
    const list = await boot.store.list().catch(() => []);
    const ul = $('avc-saves');
    ul.innerHTML = list.length ? '' : '<li class="avc-note">No saved campaigns yet.</li>';
    for (const s of list) {
        const li = document.createElement('li');
        li.innerHTML = `<div class="avc-save-main"><b></b><small></small></div><button class="avc-btn avc-small" data-load>Load</button><button class="avc-btn avc-small avc-ghost" data-del aria-label="Delete">✕</button>`;
        li.querySelector('b').textContent = s.title;
        li.querySelector('small').textContent = `${s.turns} turns · ${s.updated ? new Date(s.updated).toLocaleString() : ''} · ${Math.round(s.bytes / 1024)} KB`;
        li.querySelector('[data-load]').onclick = () => openSave(s.id);
        li.querySelector('[data-del]').onclick = async () => { if (confirm(`Delete “${s.title}”? (It is kept in saves/trash with the local server.)`)) { await boot.store.remove(s.id); renderSaves(); } };
        ul.append(li);
    }
    $('avc-continue').hidden = !list.length;
    $('avc-continue').onclick = () => openSave(list[0].id);
}
function showTitle() {
    $('avc-game').hidden = true;
    $('avc-title').hidden = false;
    $('avc-mode-note').textContent = modeNote(boot.status, gatewayFor(boot.status));
    renderSaves();
}

// ------------------------------------------------------------------------------------------------ game
let game = null;
function toast(text, ms = 5000) {
    const t = $('avc-toast'); t.textContent = text; t.hidden = false;
    clearTimeout(toast.timer); toast.timer = setTimeout(() => { t.hidden = true; }, ms);
}

/** One line under the input (offline refusal, a dropped action): replaced by the next one, gone on the next send. */
function hint(text) {
    const el = $('avc-input-hint');
    el.textContent = text || '';
    el.hidden = !text;
}

// Free text while offline (no planner): the action catalog is the only reader. Registration and accepting a contract are
// commitments, so they are offered, never played from a guess.
const COMMITS = /^guild:(register|accept)/;
let offered = null;
function offlineText(text, actionInput) {
    const no = 'Offline: free text needs a language model. Pick an action (1-7, a panel or Ctrl+K), or type a command such as "go to the guild hall" or "rest".';
    if (actionInput || !game) return no;
    const m = matchAction(text, catalog(game.host.state(), game.session.content, { offline: true }));
    if (!m) { offered = null; return no; }
    const again = offered && offered.text === text && offered.id === m.entry.id;
    if (!again && (!m.imperative || COMMITS.test(m.entry.id))) {
        offered = { text, id: m.entry.id };
        return `Offline: did you mean "${m.entry.label}"? Press Enter again to do it.`;
    }
    offered = null;
    const field = $('send_textarea');
    field.value = '';
    field.dispatchEvent(new Event('input', { bubbles: true }));
    if (!game.now.trigger(m.entry)) return no;
    hint(`Offline: "${text}" → ${m.entry.label}`);
    return { handled: true };
}

function createGame() {
    const gateway = gatewayFor(boot.status);
    // stageActive: the client shows every local fight round itself (the round card, round_card.js), so routine GUI rounds
    // stay local (Kampfregie, combat_director.js): no narrator, no extractor
    const session = createSession({ content: boot.content, gateway, narrator: boot.narrator, store: boot.store, persona: prefs.persona || 'Player', stageActive: () => true });
    $('avc-side').innerHTML = '';
    $('chat').innerHTML = '';
    const host = hostComposer({
        session, content: session.content, mount: $('avc-side'), offline: () => !!gateway.offline,
        submit: (text, actionInput) => play(text, actionInput ? { actionInput } : {}),
        // offline, free text has no planner: a command that names an action plays it ("go back to the guild hall"), a
        // sentence that only resembles one is offered (Enter again plays it), anything else is refused at the input
        refuse: (text, actionInput) => (gateway.offline && session.needsPlanner(text, actionInput) ? offlineText(text, actionInput) : null),
        hint,
    });
    // the hub's status bar is the HUD: moved into the top bar (one place for it, not two)
    const bar = document.getElementById('avereth-statusbar');
    if (bar) $('avc-hud').append(bar);
    const atmo = document.getElementById('avereth-atmosphere');
    if (atmo) $('avc-hud').append(atmo);
    const journal = createJournal({
        root: $('chat'), session, content: session.content, projection: host.projection, prefs: () => prefs,
        act: (a, d) => {
            if (a === 'rewind') return rewindTo(d.index);
            if (a === 'swipe') return session.selectSwipe(d.index, d.k);
            if (a === 'renarrate') return session.renarrate();
            if (a === 'reread') return session.rereadWorld(Number.isInteger(d.index) ? d.index : null);
        },
    });
    const now = createNowBar({
        root: $('avc-now'), session, state: () => host.state(), offline: () => !!gateway.offline,
        play: (text, opts) => play(text, opts),
        open: (pane) => { host.composer.hub?.select?.(pane); document.getElementById(`avereth-tab-${pane}`)?.focus(); },
        more: () => openPalette(),
    });
    game = { session, gateway, host, journal, now };
    boot.store.onState?.(() => phase());
    wireSession();
    return game;
}

// jumps to the end are instant: the log scrolls smoothly for the reader, and a smooth jump over a whole campaign on Continue
// showed its first entry for a moment
const toEnd = (story) => story?.scrollTo({ top: story.scrollHeight, behavior: 'instant' });
function follow() {
    const story = document.querySelector('.avc-story');
    if (story.scrollHeight - story.scrollTop - story.clientHeight < 160) toEnd(story);
}
let phaseTimer = null;
function phase() {
    const s = game.session;
    const el = $('avc-phase');
    el.dataset.status = s.status;
    const words = { idle: 'Ready', resolving: 'The engine resolves your action…', narrating: 'The narrator is telling it…', reading: 'Reading the world from the story · you can already write or choose your next action' };
    const q = s.waiting > 0 && s.status !== 'idle' ? ` · ${s.waiting} waiting` : '';
    const t = s.telemetry.at(-1);
    // a told turn: its time to the story, to the first words, and (once settled) the world reading after it; a turn the
    // engine settled alone says so instead of '0 model calls before the story'
    // (online run 19.12.2026: a stopped telling with its planner and narrator calls read "engine only"; only a turn
    // without a model call is)
    const told = Number.isInteger(t?.reply);
    const sec = (ms) => `${(ms / 1000).toFixed(1)} s`;
    const used = Object.values(t?.calls_by_role || {}).reduce((n, c) => n + c, 0);
    const calls = `${used} model call${used === 1 ? '' : 's'}`;
    const last = s.status !== 'idle' || !t ? ''
        : told ? ` · last turn ${sec(t.total)}${t.first_text_ms != null ? `, first words after ${sec(t.first_text_ms)}` : ''}${Number.isFinite(t.world_ms) ? `, world read in ${sec(t.world_ms)}` : ''}${t.calls ? `, ${t.calls} model call${t.calls === 1 ? '' : 's'} before the story` : ''}`
        : t.action === 'narration_failed' ? ` · last turn not told (${sec(t.total)}, ${calls})`
        : used ? ` · last turn ${sec(t.total)}, ${calls}, no story`
        : ` · last turn: engine only, ${Math.max(1, Math.round(t.total))} ms`;
    const save = boot.store.state?.() || { status: 'saved' };
    const saveBadge = save.status === 'saved' ? '' : `<span class="avc-badge${save.status === 'saving' ? '' : ' avc-failed'}" title="${save.error || ''}">${save.status === 'saving' ? 'Saving…' : save.status === 'conflict' ? 'Not saved: open in another window' : 'Save failed · retried with the next turn'}</span>`;
    el.innerHTML = `<span class="avc-dot" aria-hidden="true"></span><span>${words[s.status] || s.status}${q}${last}</span>${game.gateway.offline ? '<span class="avc-badge" title="No language model: engine + chronicle">Offline</span>' : ''}${saveBadge}`;
    $('avc-stop').hidden = s.status !== 'narrating';
}
function wireSession() {
    const { session, journal, host } = game;
    session.on('status', () => { phase(); journal.sync(); });
    // a narration row is 'being told' from the moment it exists, not only from its first word: the model can think for
    // half a minute first, and the row must not offer 'Narrate again' or the telling arrows meanwhile (online run 19.12.)
    session.on('message', (d) => { if (d.kind === 'narration') journal.stream(d.index, ''); else journal.streamEnd(); journal.sync(); follow(); });
    session.on('stream', (d) => { journal.stream(d.index, d.text); follow(); });
    session.on('change', () => { journal.sync(); game.now.render(); });
    // the side column is a permanent panel here (not a popover over the chat as in SillyTavern): the tab the composer
    // closes when a narrated turn starts opens again once the turn is told; the first one is Routes
    let lastTab = 'travel';
    const hub = () => host.composer.hub;
    const reopen = () => { const h = hub(); if (!h) return; const a = h.active(); if (a) { lastTab = a; return; } h.select(lastTab); if (!h.active() && lastTab !== 'travel') h.select('travel'); };
    document.getElementById('avereth-tabs')?.addEventListener('click', () => setTimeout(() => { const a = hub()?.active(); if (a) lastTab = a; }, 0));
    session.on('turn', () => { phase(); journal.streamEnd(); journal.sync(); host.composer.refresh(); reopen(); game.now.render(); });
    session.on('error', (d) => toast(d.message, 8000));
    session.on('notice', () => { journal.notices(); follow(); });
}

async function play(text, opts = {}) {
    if (!game) return;
    // the player's own send always brings the log to its end (reading back is for later)
    requestAnimationFrame(() => toEnd(document.querySelector('.avc-story')));
    try {
        const r = await game.session.submit(text, opts);
    } catch (e) { toast(`Turn failed: ${e.message}`, 9000); }
}

async function enterGame() {
    $('avc-title').hidden = true;
    $('avc-game').hidden = false;
    game.journal.reset();
    game.journal.sync();
    game.host.composer.refresh();
    if (!game.host.composer.hub?.active?.()) game.host.composer.hub?.select?.('travel');
    game.now.render();
    phase();
    const story = document.querySelector('.avc-story');
    toEnd(story);
    // once more after layout settled (the Now bar and the side panel take their room in the next frames)
    requestAnimationFrame(() => requestAnimationFrame(() => toEnd(story)));
    $('send_textarea').focus();
    prefs.last = game.session.meta.id; savePrefs();
}

// The HUD composer installs document-level listeners once per page: a second campaign in the same page starts from a
// fresh page instead (the request travels in the URL or sessionStorage), so no listener of an old campaign can act.
const fresh = () => !game;
async function newCampaign(town, persona) {
    prefs.town = town; prefs.persona = persona || 'Player'; savePrefs();
    if (!fresh()) { sessionStorage.setItem('avereth.new', JSON.stringify({ town, persona })); location.search = '?new=1'; return; }
    createGame();
    // ?seed=N: the same world again (a bug report, a test); otherwise a new one
    const seed = Number(new URLSearchParams(location.search).get('seed'));
    await game.session.start({ town, ...(Number.isInteger(seed) && seed > 0 ? { seed } : {}) });
    await enterGame();
}
async function openSave(id) {
    if (!fresh()) { location.search = `?open=${encodeURIComponent(id)}`; return; }
    try {
        const save = await boot.store.get(id);
        createGame();
        await game.session.load(save);
        await enterGame();
    } catch (e) { showTitle(); toast(`Could not open the save: ${e.message}`, 9000); }
}
async function importFile() {
    const f = await pickFile();
    if (!f) return;
    if (!fresh()) { toast('Go back to the title first (a fresh page) to import.'); return; }
    try {
        const save = readSave(f.text);
        save.meta.id = save.meta.id || `imp-${Date.now().toString(36)}`;
        createGame();
        await game.session.load(save);
        await boot.store.save(game.session.snapshot());
        await enterGame();
        toast(`Imported “${save.meta.title}”.`);
    } catch (e) { toast(`Import failed: ${e.message}`, 9000); }
}

async function rewindTo(index) {
    const s = game.session;
    const m = s.chat[index];
    if (!m) return;
    if (!confirm(`Rewind to before “${String(m.mes).slice(0, 80)}”? Everything after it is discarded (export first to keep it).`)) return;
    const branch = await s.rewind(index);
    if (!branch) return;
    // the discarded part stays a campaign of its own (title list: “… (before rewind)”), so a rewind can be undone
    try { await boot.store.save(branch); toast(`Rewound. The discarded part is kept as “${branch.meta.title}” on the title screen.`); }
    catch (e) { toast(`Rewound, but the discarded part could not be kept (${e.message}). Export before the next rewind.`, 9000); }
    game.journal.reset();
    game.journal.sync();
    $('send_textarea').value = m.is_user && !m.is_system ? m.mes : '';
}

// ------------------------------------------------------------------------------------------------ dialogs
function openSettings() {
    const f = $('avc-settings-form');
    f.llm.value = prefs.llm; f.endpoint.value = prefs.endpoint; f.key.value = prefs.key;
    f.m_narrator.value = prefs.models?.narrator || ''; f.m_planner.value = prefs.models?.planner || ''; f.m_extractor.value = prefs.models?.extractor || '';
    f.reasoning.options[0].textContent = `(preset: ${boot.narrator?.preset?.reasoning_effort || 'model default'})`;
    f.reasoning.value = prefs.reasoning || ''; f.scale.value = prefs.scale || '1'; f.chips.checked = prefs.chips !== false; f.motion.checked = !!prefs.motion;
    const st = boot.status;
    $('avc-llm-note').textContent = st ? (st.llm.configured ? `The local server has a key for ${st.llm.endpoint}.${Object.keys(st.llm.models || {}).length ? ` Models: ${Object.entries(st.llm.models).map(([k, v]) => `${k} ${v}`).join(', ')}.` : ''}` : 'The local server has no API key: set AVERETH_LLM_KEY (or OPENROUTER_API_KEY) before starting it, or use client/local.config.json.') : 'No local server: the page was opened as static files. Offline or direct mode only.';
    $('avc-settings').showModal();
}
$('avc-settings').addEventListener('close', () => {
    if ($('avc-settings').returnValue !== 'save') return;
    const f = $('avc-settings-form');
    prefs = { ...prefs, llm: f.llm.value, endpoint: f.endpoint.value.trim(), key: f.key.value.trim(), reasoning: f.reasoning.value, scale: f.scale.value, chips: f.chips.checked, motion: f.motion.checked,
        models: { narrator: f.m_narrator.value.trim(), planner: f.m_planner.value.trim(), extractor: f.m_extractor.value.trim() } };
    savePrefs();
    if (game && !$('avc-game').hidden) toast('Settings saved. A changed model or mode applies when you open the campaign again (Menu → Back to title).');
    else $('avc-mode-note').textContent = modeNote(boot.status, gatewayFor(boot.status));
});

function openTimeline() {
    const s = game.session;
    const ol = $('avc-timeline-list');
    ol.innerHTML = '';
    s.chat.forEach((m, i) => {
        if (!m.is_user || i === 0) return;
        const li = document.createElement('li');
        li.innerHTML = '<span></span><button class="avc-btn avc-small" type="button">Rewind here</button>';
        li.querySelector('span').textContent = `${m.is_system ? '› ' : ''}${String(m.mes).slice(0, 90)}`;
        li.querySelector('button').onclick = () => { $('avc-timeline').close(); rewindTo(i); };
        ol.append(li);
    });
    $('avc-timeline').showModal();
}

function openStats() {
    const t = game.session.telemetry;
    const narrated = t.filter((x) => x.action === 'narrated');
    const med = (a) => { const v = a.filter((x) => Number.isFinite(x)).sort((x, y) => x - y); return v.length ? v[Math.floor(v.length / 2)] : null; };
    const fmt = (ms) => (ms == null ? '–' : `${(ms / 1000).toFixed(2)} s`);
    const rows = [
        ['Turns this session', t.length], ['…of them engine-only (no model)', t.filter((x) => x.action === 'receipt').length], ['…narrated', narrated.length],
        ['Median time to engine result', fmt(med(t.map((x) => x.resolved)))], ['Median time to first story words', fmt(med(narrated.map((x) => x.first_text_ms)))],
        ['Median narration', fmt(med(narrated.map((x) => x.narration_ms)))], ['Model calls before the story (median)', med(t.map((x) => x.calls)) ?? '–'],
        ['Narrator prompt (median chars)', med(narrated.map((x) => x.prompt_chars)) ?? '–'],
        ['Prompt prefix identical to the previous turn (median)', narrated.some((x) => x.prefix_reused != null) ? `${Math.round(100 * med(narrated.map((x) => x.prefix_reused)))} %` : '–'],
        ['Saves', boot.store.kind === 'files' ? 'one atomic file write per settled step' : 'IndexedDB, one write per settled step'],
    ];
    $('avc-stats-body').innerHTML = `<table class="avc-stats-table">${rows.map(([k, v]) => `<tr><th>${k}</th><td class="n">${v}</td></tr>`).join('')}</table>`;
    $('avc-stats').showModal();
}

$('avc-menu').addEventListener('close', () => {
    const v = $('avc-menu').returnValue;
    const s = game?.session;
    if (!s) return;
    if (v === 'export') download(`${s.meta.title.replace(/[^\w .-]+/g, '_')}.avereth.json`, JSON.stringify(s.snapshot()));
    if (v === 'export-st') download(`${s.meta.title.replace(/[^\w .-]+/g, '_')}.jsonl`, toSillyTavern(s.snapshot(), { userName: prefs.persona }), 'application/jsonl');
    if (v === 'timeline') openTimeline();
    if (v === 'stats') openStats();
    if (v === 'settings') openSettings();
    if (v === 'title') { s.idle().then(() => { location.search = ''; }); }
});

// ------------------------------------------------------------------------------------------------ input & keys
function sendNow() {
    if (!game) return;
    const field = $('send_textarea');
    if (!field.value.trim()) return;
    hint('');
    game.host.send();
}
$('send_but').addEventListener('click', sendNow);
$('send_textarea').addEventListener('keydown', (e) => {
    // send directly: the composer's capture listener already read this keydown (a GUI choice became its generated
    // sentence); a synthetic click would be read as a second, separate send and drop that mark
    if (e.key === 'Enter' && !e.shiftKey && !e.isComposing) { e.preventDefault(); sendNow(); }
});
$('avc-stop').addEventListener('click', () => game?.session.stop());

let palette = null;
function openPalette(q = '') {
    if (!game || $('avc-game').hidden) return;
    if (!palette) {
        palette = installPalette({
            dialog: $('avc-palette'), input: $('avc-palette-q'), list: $('avc-palette-list'),
            entries: () => {
                const tabs = [...document.querySelectorAll('#avereth-tabs .av-tab')].map((b) => ({ key: b.dataset.avTab, label: b.textContent.trim(), disabled: b.disabled, why: b.title || '' }));
                return paletteEntries({ state: game.host.state(), content: game.session.content, chat: game.session.chat, hubTabs: tabs, session: game.session, offline: !!game.gateway.offline });
            },
            run: (e, { own }) => {
                if (e.open) { game.host.composer.hub?.select?.(e.open); document.getElementById(`avereth-tab-${e.open}`)?.focus(); return; }
                if (e.command === 'renarrate') return game.session.renarrate();
                if (e.command === 'timeline') return openTimeline();
                if (e.command === 'export') return download(`${game.session.meta.title}.avereth.json`, JSON.stringify(game.session.snapshot()));
                const x = e.input?.();
                if (!x) return;
                if (own) { $('send_textarea').value = x.text; $('send_textarea').focus(); return; }
                play(x.text, x.actionInput ? { actionInput: x.actionInput } : {});
            },
        });
    }
    palette.open(q);
}
$('avc-palette-open').addEventListener('click', () => openPalette());
$('avc-menu-open').addEventListener('click', () => $('avc-menu').showModal());
document.addEventListener('keydown', (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); openPalette(); }
    else if (e.key === 'Escape' && game?.session.status === 'narrating' && !document.querySelector('dialog[open]')) game.session.stop();
});

// title buttons
$('avc-new-open').onclick = () => { $('avc-new').hidden = false; $('avc-persona').value = prefs.persona || 'Player'; $('avc-new').querySelector('input[name=town]:checked')?.focus(); };
$('avc-new-cancel').onclick = () => { $('avc-new').hidden = true; };
$('avc-new').addEventListener('submit', (e) => { e.preventDefault(); const town = new FormData(e.target).get('town') || 'Glassmere'; newCampaign(String(town), $('avc-persona').value.trim()).catch((err) => toast(err.message, 9000)); });
$('avc-import').onclick = importFile;
$('avc-settings-open-title').onclick = openSettings;

// ------------------------------------------------------------------------------------------------ start
(async () => {
    applyPrefs();
    // the engine's draft buttons (clarify options, Talk/Teach drafts of the hub) put text into the input, never send
    installDraftActions(document);
    // the browser-held API key is a developer mode only (?dev): the key belongs on the local server
    if (new URLSearchParams(location.search).has('dev') || prefs.llm === 'direct') for (const o of document.querySelectorAll('[data-dev]')) o.hidden = false;
    $('avc-mode-note').textContent = 'Loading the world…';
    try {
        const [{ content, narrator }, status] = await Promise.all([loadAssets(), serverStatus()]);
        Object.assign(boot, { content, narrator, status, store: status ? serverStore() : browserStore() });
        renderTowns(content);
        const q = new URLSearchParams(location.search);
        const wanted = sessionStorage.getItem('avereth.new');
        if (q.get('new') && wanted) { sessionStorage.removeItem('avereth.new'); const w = JSON.parse(wanted); history.replaceState(null, '', location.pathname); await newCampaign(w.town, w.persona); }
        else if (q.get('open')) { history.replaceState(null, '', location.pathname); await openSave(q.get('open')); }
        else showTitle();
        globalThis.avereth = { boot, get game() { return game; }, newCampaign, openSave, play, prefs: () => prefs }; // for tests and the curious
        document.body.dataset.ready = 'true';
    } catch (e) {
        $('avc-mode-note').textContent = `The game could not load: ${e.message}`;
        console.error(e);
    }
})();
