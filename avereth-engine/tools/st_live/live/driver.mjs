// The browser side of a run (docs/LIVE_RUNNER.md §5): Playwright in a fresh browser context against the isolated
// instance. It does what a player does in SillyTavern's page and nothing else: connect, open the card, type a message
// and send it, wait, look at the chat (the HUD under the newest reply unfolded, as a player clicks it open) and at the
// notices. It never swipes, regenerates, edits or deletes a message, and never touches the engine's state.
// Mechanikrunde N10 B (ENT-426): it also uses the HUD as a player does (hud.mjs): the controls on the screen with their
// keys in view(), and act() performs a decision's HUD steps as real clicks, choices and field entries in the page, then
// sends with the control that sends, or with SillyTavern's send button for the words typed with them.
//
// Two views come out of it, kept apart: view() is what the player sees (visible text of the chat and the notices) and
// the only thing a player gets; chat() is SillyTavern's chat array with the engine's records, for the evaluation only.
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
import { execSync } from 'node:child_process';
import { sleep } from './lib.mjs';
import { scanHud, markHud, parseStep } from './hud.mjs';

/** Playwright (or playwright-core), local or global; null when none is installed. */
export function loadPlaywright() {
    const require = createRequire(import.meta.url);
    const names = ['playwright', 'playwright-core'];
    for (const n of names) { try { return require(n); } catch { /* next */ } }
    let root = null;
    try { root = execSync('npm root -g', { stdio: ['ignore', 'pipe', 'ignore'] }).toString().trim(); } catch { /* no npm */ }
    if (root) for (const n of names) { try { return require(path.join(root, n)); } catch { /* next */ } }
    return null;
}

// Respect explicit overrides, even invalid ones. Probe installed desktop binaries
// only when the Playwright browser is unavailable.
export function chromiumPath(chromium) {
    return process.env.AVERETH_CHROMIUM_EXECUTABLE ||
        [chromium?.executablePath(), '/usr/bin/chromium', '/usr/bin/chromium-browser', '/usr/bin/google-chrome']
            .find(file => file && fs.existsSync(file));
}

/** A Chromium browser: the installed Chrome, else Playwright's own Chromium, else Edge (auto); or the one named. */
export async function launchBrowser(pw, { browser = 'auto', headless = true } = {}) {
    const executablePath = browser === 'auto' ? chromiumPath(pw.chromium) : process.env.AVERETH_CHROMIUM_EXECUTABLE;
    const order = executablePath ? [null] : browser === 'auto' ? ['chrome', null, 'msedge'] : [browser === 'chromium' ? null : browser];
    const errs = [];
    for (const channel of order) {
        try {
            // the runner handles Ctrl+C itself (run_live.mjs): Playwright must not close the browser and exit on its own
            const b = await pw.chromium.launch({ headless, handleSIGINT: false, handleSIGTERM: false, handleSIGHUP: false, ...(executablePath ? { executablePath } : channel ? { channel } : {}) });
            return { browser: b, name: channel || 'chromium', version: b.version() };
        } catch (e) { errs.push(`${channel || 'chromium'}: ${String(e.message || e).split('\n')[0]}`); }
    }
    throw new Error(`no browser could be started (${errs.join('; ')})`);
}

// the notices SillyTavern shows (toastr), collected in the page from its start
const TOAST_SCRIPT = `(() => {
    window.__liveToasts = [];
    const seen = new WeakSet();
    const take = (n) => {
        if (!n || n.nodeType !== 1 || seen.has(n)) return;
        if (n.classList && n.classList.contains('toast')) {
            seen.add(n);
            const kind = ['error', 'warning', 'success', 'info'].find((k) => n.classList.contains('toast-' + k)) || 'info';
            window.__liveToasts.push({ at: Date.now(), kind, text: (n.textContent || '').trim().slice(0, 1000) });
        }
        if (n.querySelectorAll) n.querySelectorAll('.toast').forEach(take);
    };
    new MutationObserver((ms) => { for (const m of ms) m.addedNodes.forEach(take); }).observe(document, { childList: true, subtree: true });
})();`;

/**
 * Patch 8.4.2 (live 22.10.2026 07:49: after "#assign" the player was shown the HUD of the reply before, as the newest,
 * and took the booked points for not booked): is the HUD on screen older than a reply below it (a System answer)?
 */
export function hudStale(messages, hudMesid) {
    return hudMesid != null && messages.some((m) => !m.user && m.mesid > hudMesid);
}

/** A notice's origin (Patch 8.4.1): "runner" inside a span of the runner's own action (its tail included), else "game". */
export function toastOrigin(t, spans, now = Date.now()) {
    return spans.some((s) => t.at >= s.from && t.at <= (s.to ?? now)) ? 'runner' : 'game';
}

export class Driver {
    constructor(page, { turnTimeoutMs = 15 * 60 * 1000, quietMs = 1500, connectTimeoutMs = 20000, settleMs = 120000, log = () => {} } = {}) {
        this.page = page;
        this.turnTimeoutMs = turnTimeoutMs;
        this.settleMs = settleMs;
        this.quietMs = quietMs;
        this.connectTimeoutMs = connectTimeoutMs;
        this.log = log;
        this.pageErrors = [];
        this.toastsSeen = 0;
        // Host recovery awaits saveChat before starting regenerate. UI "idle"
        // during that request is not the end of the turn. Track network only;
        // none of these request bodies/records reach the player.
        this.pendingSaves = new Set();
        this.saveFailures = [];
        this.persistenceBlocked = false;
        const failedRequests = new Map();
        page.on('response', r => {
            if (/\/api\/(?:chats|chats\/group)\/save(?:\?|$)/.test(r.url()) && !r.ok()) {
                const failure = { status: r.status(), completed: false };
                this.saveFailures.push(failure);
                failedRequests.set(r.request(), failure);
            }
        });
        page.on('requestfailed', r => { if (this.pendingSaves.has(r)) this.saveFailures.push({network:true}); });
        page.on('request', r => {
            if (r.method() === 'POST' && /\/api\/(?:chats|chats\/group)\/save(?:\?|$)/.test(r.url())) this.pendingSaves.add(r);
        });
        for (const event of ['requestfinished', 'requestfailed']) page.on(event, r => {
            const failure = failedRequests.get(r);
            if (failure) failure.completed = event === 'requestfinished';
            failedRequests.delete(r);
            this.pendingSaves.delete(r);
        });
        this.setupNotes = [];
        // Patch 8.4.1 (live 22.10.2026 05:43: the notice of the runner's own chat rename reached the player, who took it
        // for an oddity of the game): the time spans of the runner's own actions in the page; a notice that comes in one
        // of them is the runner's, never shown to the player (kept for the report)
        this.runnerSpans = [];
        page.on('pageerror', (e) => this.pageErrors.push({ at: Date.now(), text: `${e.message} ${String(e.stack || '').split('\n').slice(1, 3).join(' ')}`.slice(0, 600) }));
        page.on('console', (m) => {
            if (m.type() === 'error' && !/favicon|Failed to load resource/.test(m.text())) this.pageErrors.push({ at: Date.now(), text: `${m.text()} @ ${m.location()?.url?.split('/').pop()}:${m.location()?.lineNumber}`.slice(0, 600) });
        });
    }

    static async create(browser, opts) {
        // Patch 8.4.1 (live 22.10.2026 05:43: a German Chrome gave SillyTavern a German UI in an English game): English
        const context = await browser.newContext({ viewport: { width: 1400, height: 1000 }, locale: 'en-US' });
        await context.addInitScript(TOAST_SCRIPT);
        const page = await context.newPage();
        return new Driver(page, opts);
    }

    /** Open SillyTavern, close what its start shows, connect to the Chat Completion source. */
    async open(url) {
        const p = this.page;
        await p.goto(url, { waitUntil: 'domcontentloaded', timeout: 120000 });
        await p.waitForFunction(() => window.SillyTavern?.getContext?.()?.characters?.length > 0, null, { timeout: 180000 });
        await p.waitForTimeout(1500);
        // SillyTavern's own loading dialog goes away by itself
        await p.waitForFunction(() => ![...document.querySelectorAll('dialog[open]')].some((d) => /^\s*Initializing/.test(d.innerText || '')), null, { timeout: 60000 }).catch(() => {});
        const closed = (await this.closeDialogs()).filter(Boolean); // an empty one is SillyTavern's own loader
        if (closed.length) this.setupNotes.push(`start dialogs closed: ${closed.join(' | ')}`);
        await p.waitForFunction(() => !!document.getElementById('avereth_status'), null, { timeout: 60000 }).catch(() => this.setupNotes.push('the engine\'s settings panel did not appear'));
        const conn = await p.evaluate(() => {
            const c = SillyTavern.getContext();
            const o = c.chatCompletionSettings || {};
            return { mainApi: c.mainApi, source: o.chat_completion_source, url: o.custom_url || null, model: o.custom_model || null, stream: !!o.stream_openai, preset: o.preset_settings_openai || null };
        });
        return { ...conn, ...await this.connect(90000) };
    }

    /** Reuse ST's normal connector after a reload; credentials remain in the isolated profile. */
    async connect(timeoutMs = this.connectTimeoutMs) {
        const p = this.page;
        const connected = () => p.evaluate(() => { const s = SillyTavern.getContext().onlineStatus; return !!s && s !== 'no_connection'; });
        if (await connected()) return { connected: true, status: await p.evaluate(() => SillyTavern.getContext().onlineStatus) };
        await p.evaluate(() => { $('#api_button_openai').trigger('click'); });
        let ok = false;
        for (const t0 = Date.now(); Date.now() - t0 < timeoutMs;) {
            if (await connected()) { ok = true; break; }
            await this.acceptProxyWarning();
            await sleep(500);
        }
        const status = await p.evaluate(() => SillyTavern.getContext().onlineStatus);
        return { connected: ok, status };
    }

    /**
     * SillyTavern asks once per reverse proxy URL before it connects to it ("Connecting To Proxy"); a fresh browser has
     * no answer stored. The URL is the one the profile uses (import_profile.mjs), so it is confirmed as the player did.
     */
    async acceptProxyWarning() {
        const text = await this.page.evaluate(() => {
            const d = [...document.querySelectorAll('dialog[open]')].find((x) => /proxy/i.test(x.innerText || ''));
            if (!d) return null;
            d.querySelector('.popup-button-ok')?.click();
            return (d.innerText || '').trim().split('\n')[0].slice(0, 120);
        });
        if (text) this.setupNotes.push(`reverse proxy warning of SillyTavern confirmed ("${text}"): the proxy URL of your profile`);
        return !!text;
    }

    /** Click OK/Cancel away on every open dialog; returns their texts. */
    async closeDialogs() {
        return this.page.evaluate(() => [...document.querySelectorAll('dialog[open]')].map((d) => {
            const text = (d.innerText || '').trim().slice(0, 200);
            (d.querySelector('.popup-button-ok') || d.querySelector('.popup-button-cancel') || d.querySelector('.popup-button-close'))?.click();
            return text;
        }));
    }

    async openDialogs() {
        return this.page.evaluate(() => [...document.querySelectorAll('dialog[open]')].map((d) => (d.innerText || '').trim().slice(0, 400)));
    }

    /**
     * Open the card's chat (a new one: the instance has no chats) and wait for the engine's campaign at the greeting.
     * SillyTavern 1.19 opens its welcome screen on start (public/scripts/welcome-screen.js openWelcomeScreen: a panel
     * and the assistant's greeting pushed into the open chat after an await); a card chosen meanwhile gets them in its
     * new chat, before its own greeting, and the engine finds no greeting to start the campaign on. So the card is
     * chosen once the welcome screen stands still, and a chat that holds another speaker's message all the same is
     * replaced by a fresh one (/newchat).
     */
    async openCard(name, { chatName = null } = {}) {
        const p = this.page;
        if (!await this.welcomeDone()) this.setupNotes.push('SillyTavern\'s welcome screen did not settle within 30 s');
        const chid = await p.evaluate((n) => SillyTavern.getContext().characters.findIndex((c) => c.name === n), name);
        if (chid < 0) throw new Error(`the card "${name}" is not in the instance`);
        await p.evaluate(async (id) => { await SillyTavern.getContext().selectCharacterById(String(id)); }, chid);
        await p.waitForFunction(() => SillyTavern.getContext().chat.length >= 1, null, { timeout: 60000 });
        await p.waitForTimeout(1500);
        let foreign = await this.foreign(name);
        if (foreign.length) {
            this.setupNotes.push(`SillyTavern's welcome screen wrote into the card's new chat (${foreign.join(', ')}): a fresh chat was started`);
            await p.evaluate(async () => { await SillyTavern.getContext().executeSlashCommandsWithOptions('/newchat'); });
            await p.waitForFunction((n) => { const c = SillyTavern.getContext().chat; return c.length >= 1 && c.every((m) => m.is_user || m.name === n); }, name, { timeout: 60000 }).catch(() => {});
            foreign = await this.foreign(name);
            if (foreign.length) this.setupNotes.push(`the fresh chat holds another speaker's message as well (${foreign.join(', ')})`);
        }
        const started = await p.waitForFunction(() => (SillyTavern.getContext().chat[0]?.extra?.avereth?.events || []).some((e) => e.t === 'campaign.started'), null, { timeout: 90000 }).then(() => true).catch(() => false);
        if (!started) {
            const d = await p.evaluate(() => { const c = SillyTavern.getContext(); return { chat: c.chat.length, first: Object.keys(c.chat[0]?.extra || {}), status: document.getElementById('avereth_status')?.textContent || '' }; });
            this.setupNotes.push(`no campaign at the greeting after 90 s (chat ${d.chat} message(s), greeting extra: ${d.first.join(', ') || 'none'}, status: ${d.status.slice(0, 160)}); the engine's interceptor starts it with the first message`);
        }
        let chatId = await p.evaluate(() => SillyTavern.getContext().getCurrentChatId());
        if (chatName && started) {
            const span = { what: 'chat rename', from: Date.now(), to: null };
            this.runnerSpans.push(span);
            const renamed = await p.evaluate(async ({ from, to }) => {
                const c = SillyTavern.getContext();
                if (typeof c.renameChat !== 'function') return null;
                try { await c.renameChat(from, to); return c.getCurrentChatId(); } catch (e) { return `error: ${e?.message || e}`; }
            }, { from: chatId, to: chatName });
            if (renamed && !String(renamed).startsWith('error')) chatId = renamed;
            else this.setupNotes.push(`the chat could not be renamed (${renamed ?? 'no renameChat'}); it keeps "${chatId}"`);
            await p.waitForTimeout(1500); // its notice shows within this span
            span.to = Date.now();
        }
        await p.waitForTimeout(800);
        this.testChat = await this.identity();
        return { started, chatId };
    }

    /** Has SillyTavern's start settled: a chat open, or the welcome screen's messages unchanged for 2 s (at most 30 s)? */
    async welcomeDone() {
        let last = null;
        let since = Date.now();
        for (const t0 = Date.now(); Date.now() - t0 < 30000;) {
            const s = await this.page.evaluate(() => { const c = SillyTavern.getContext(); return `${c.getCurrentChatId() ?? ''}|${c.chat.length}`; });
            if (s !== last) { last = s; since = Date.now(); } else if (Date.now() - since >= 2000 && !s.endsWith('|0')) return true;
            await sleep(250);
        }
        return false;
    }

    /** The names of the messages in the open chat that are neither the player's nor the card's. */
    async foreign(name) { return this.page.evaluate((n) => SillyTavern.getContext().chat.filter((m) => !m.is_user && m.name !== n).map((m) => m.name || '?'), name); }

    /** One look at the page's state (no game state: busy, the length of the chat, the newest reply's reading status). */
    async probe() {
        return this.page.evaluate(() => {
            const c = SillyTavern.getContext();
            const status = document.querySelector('#avereth-action-status');
            const stop = document.querySelector('#mes_stop');
            const busy = !!stop && getComputedStyle(stop).display !== 'none';
            const i = c.chat.findLastIndex((m) => !m.is_user && !m.is_system);
            const el = document.querySelector('#chat .mes[mesid="' + i + '"] .mes_text');
            let visible = el?.getClientRects().length ? el.innerText : '';
            for (const panel of el?.querySelectorAll('details, .avereth-system-panel, .custom-avereth-system-panel, .avereth-board, .custom-avereth-board') || [])
                visible = visible.replace(panel.innerText || '', '');
            const send = document.querySelector('#send_but');
            const input = document.querySelector('#send_textarea');
            return { sampledReply: i, renderedProse: /[\p{L}\p{N}]{2}/u.test(visible), sendEnabled: !!(send?.getClientRects().length && getComputedStyle(send).visibility !== 'hidden' && !input?.disabled && !input?.readOnly), busy, engineBlocked:status?.dataset.blocked === 'true', engineStatus:status?.textContent, len: c.chat.length, lastUser: c.chat.findLastIndex((m) => m.is_user), extraction: c.chat[i]?.extra?.avereth?.extraction?.status || null, dialogs: document.querySelectorAll('dialog[open]').length,
                online: c.onlineStatus, chatId: c.getCurrentChatId(), avatar: c.characters[c.characterId]?.avatar };
        });
    }

    /**
     * Naturtest 10.12.2026: the product's own release of "Remoteabschluss unbekannt": its button "Abschluss prüfen /
     * fortsetzen" and its one confirmation, accepted once as a person would after checking the provider usage (the lab's
     * budget guard keeps the unknown request reserved). Waits until the block is gone or the timeout ends.
     */
    async resumeUnknown({ timeoutMs = 180000 } = {}) {
        const p = this.page;
        const clicked = await p.evaluate(() => {
            const b = document.querySelector('#avereth-action-retry');
            if (!b || b.hidden) return { ok: false, error: 'no release button' };
            const was = window.confirm;
            window.confirm = (text) => { window.confirm = was; window.__averethResumeConfirm = String(text || '').slice(0, 200); return true; };
            b.click();
            return { ok: true };
        });
        if (!clicked.ok) return clicked;
        const t0 = Date.now();
        let last = null;
        while (Date.now() - t0 < timeoutMs) {
            await p.waitForTimeout(1000);
            last = await this.probe();
            if (!last.busy && !last.engineBlocked) break;
        }
        const confirmText = await p.evaluate(() => window.__averethResumeConfirm || null);
        return { ok: !!last && !last.busy && !last.engineBlocked, status: last?.engineStatus || null, confirm: confirmText, ms: Date.now() - t0 };
    }

    /**
     * Send one player message and wait until the turn is over: the generation ended, the newest reply has been read by
     * the extractor, and the page stayed quiet for a moment. Only a completed failed save may be retried, never play.
     */
    async send(text, {requireReady = false} = {}) {
        const p = this.page;
        const t0 = Date.now();
        const ready = await this.ready({ requireReady });
        if (!ready.ok) return ready;
        const { before } = ready;
        this.uiSample.submittedAt = Date.now();
        await p.evaluate((t) => { $('#send_textarea').val(t).trigger('input'); $('#send_but').trigger('click'); }, text);
        const arrived = await p.waitForFunction((n) => SillyTavern.getContext().chat.length > n, before.len, { timeout: 30000 }).then(() => true).catch(() => false);
        if (!arrived) return { ok: false, problem: 'the message did not arrive in the chat', ms: Date.now() - t0 };
        return this.awaitTurn(before, t0, ready.failuresBefore);
    }

    /** The checks before any input: nothing is entered when the page is busy, blocked, offline or in another chat. */
    /**
     * HUD-11 (Mechanik-Naturtest 10.12.2026, M3-R-32061 turn 45): a world takeover or a save the page itself is running
     * ("Weltabgleich läuft", "Speichern läuft"; src/action_status.js, retry:false) ends by itself. He had pressed "Erneut
     * übernehmen" with his words; the send came while the takeover ran (4 s), the page kept the words (right), and the next
     * look found the page still running and ended the run. A player waits for it, as for a reply: at most settleMs, then the
     * page is read as it is (a block that does not end still stops the run).
     */
    async settled() {
        const t0 = Date.now();
        let last = await this.probe();
        while (last.engineBlocked && /läuft/.test(last.engineStatus || '') && Date.now() - t0 < this.settleMs) {
            await this.page.waitForTimeout(500);
            last = await this.probe();
        }
        return last;
    }

    async ready({ requireReady = false } = {}) {
        if (this.persistenceBlocked) return { ok: false, problem: 'chat persistence failed', ms: 0 };
        const before = requireReady ? await this.settled() : await this.probe();
        this.uiSample = {submittedAt:null, visibleMs:null, usableMs:null};
        const failuresBefore = this.saveFailures.length;
        if (requireReady && before.engineBlocked) return {ok:false, problem:before.engineStatus, ms:0};
        if (before.busy) return { ok: false, problem: 'busy before sending', ms: 0 };
        if (!before.online || before.online === 'no_connection') return { ok: false, problem: 'API disconnected before sending; no message entered', ms: 0 };
        if (!before.chatId || (this.testChat && (before.chatId !== this.testChat.chatId || before.avatar !== this.testChat.avatar))) return { ok: false, problem: 'wrong test chat before sending; no message entered', ms: 0 };
        return { ok: true, before, failuresBefore };
    }

    /** The controls of the HUD on the screen now, with their keys (hud.mjs scanHud): what the player can use. */
    async hudActions() { return this.page.evaluate(scanHud).catch(() => []); }

    /**
     * N10 B: a decision's HUD steps as a player performs them: the words (if any) typed into SillyTavern's input first,
     * then each step a real action on the newest visible control of its key (click, choice, toggle, field). A step whose
     * action puts a message into the chat sends the turn (the steps after it are not done); without one, the typed words
     * go with SillyTavern's send button (real click); with neither, nothing is sent: {looked: true}, the screen changed.
     * Returns send()'s result with the steps done ({step, ok, problem}).
     */
    async act(d, { requireReady = false } = {}) {
        const p = this.page;
        const t0 = Date.now();
        const ready = await this.ready({ requireReady });
        if (!ready.ok) return ready;
        const { before } = ready;
        const steps = [];
        const fail = (problem) => ({ ok: false, problem, steps, ms: Date.now() - t0 });
        // HUD-02 (Mechanik-Naturtest 10.12.2026: M1-F-31010/M1-F-31013 "key=Mage" at creation, M1-G-31015/M1-E-31008 a send the
        // product refused): a step that names no control on the screen, a closed control, or a send the product refuses (its
        // status line says why; the typed words stay in the input) is no end of the run: nothing was sent, he sees the screen
        // again with what happened (a look, at most MAX_LOOKS in a turn, run_live.mjs). A control that could not be used and a
        // message lost without a refusal still stop the run.
        const look = (note) => ({ ok: true, looked: true, note, steps, ms: Date.now() - t0 });
        const words = typeof d.message === 'string' && d.message.trim() ? d.message : null;
        if (words) await p.fill('#send_textarea', words);
        // HUD-17 (Nutzertest 11.12.2026, N3-R-42005 turn 30, Rogue, candidate N3): his look sent words with "rest-start"; the rest
        // button is closed while the input holds text ("Eingabetext zuerst senden oder leeren."), the words stayed in the input.
        // His next looks had no words, the runner left the old ones there, the button stayed closed and the look limit ended the
        // run. A person told to clear the input clears it: a look without words leaves the input as empty as his decision
        else if (await p.evaluate(() => !!document.getElementById('send_textarea')?.value.trim()).catch(() => false))
            await p.fill('#send_textarea', '').catch(() => {});
        this.hudMark = (this.hudMark || 0);
        let sent = false;
        for (const raw of d.hud || []) {
            if (sent) { steps.push({ step: raw, ok: false, problem: 'not done: an earlier step sent the turn' }); continue; }
            const step = parseStep(raw);
            if (!step) { steps.push({ step: raw, ok: false, problem: 'no key' }); return look(`your HUD step "${String(raw).slice(0, 80)}" is no key of a listed control; nothing was sent`); }
            const mark = `r${++this.hudMark}`;
            const m = await p.evaluate(markHud, [step.key, mark]);
            if (!m) { steps.push({ step: raw, ok: false, problem: 'no such control on the screen' }); return look(`"${step.key}" is no control on the screen (use only the keys listed); nothing was sent`); }
            if (m.closed) { steps.push({ step: raw, ok: false, problem: 'closed' }); return look(`the control "${step.key}" is closed; nothing was sent`); }
            // HUD-12 (Mechanik-Naturtest 10.12.2026, M4-E-31025 turn 10, K17; 29 times in 12 runs): "open:<section>" names
            // opening; on a section that is already open a player clicks nothing. The click folded the open combat panel,
            // the next step found no control, and the looks alternated until the look limit ended the run
            if (m.tag === 'summary' && m.open && step.key.startsWith('open:')) { steps.push({ step: raw, ok: true, note: 'already open: not clicked' }); continue; }
            const loc = p.locator(`[data-avereth-runner-target="${mark}"]`);
            // HUD-14 (Nutzertest 11.12.2026, N2-W-42001 turn 39): "minor=closer" for a choice whose values are "move:closer",
            // "move:away" …; selectOption threw and the run ended. A person cannot pick a value the list does not have: he sees
            // the screen again with the values (a look), nothing is sent
            if (m.tag === 'select') {
                const values = await loc.evaluate((el) => [...el.options].filter((o) => !o.disabled).map((o) => o.value)).catch(() => null);
                if (values && !values.includes(String(step.value ?? ''))) {
                    steps.push({ step: raw, ok: false, problem: 'no such value' });
                    return look(`"${String(step.value ?? '').slice(0, 40)}" is no value of "${step.key}" (its values: ${values.filter(Boolean).join(', ').slice(0, 300)}); nothing was sent`);
                }
            }
            if (this.uiSample.submittedAt === null) this.uiSample.submittedAt = Date.now();
            try {
                if (m.tag === 'select') await loc.selectOption(String(step.value ?? ''), { timeout: 5000 });
                else if (m.type === 'checkbox') await (step.value === 'off' ? loc.uncheck({ timeout: 5000 }) : loc.check({ timeout: 5000 }));
                else if (m.tag === 'input') await loc.fill(String(step.value ?? ''), { timeout: 5000 });
                else await loc.click({ timeout: 5000 });
            } catch (e) {
                steps.push({ step: raw, ok: false, problem: String(e?.message || e).split('\n')[0].slice(0, 160) });
                return fail(`the control "${step.key}" could not be used`);
            }
            steps.push({ step: raw, ok: true });
            await p.waitForTimeout(250);
            if ((await this.probe()).len > before.len) sent = true;
            else if ((await this.settled()).len > before.len) sent = true;
        }
        // a draft control ("✎ Take" on the ground, data-avereth-draft) writes its words into the input and sends nothing: as a
        // player he sends them then with SillyTavern's send button (with his own words, when he typed some)
        const drafted = steps.some((x) => x.ok && /^draft:/.test(String(x.step)));
        if (!sent && (words || drafted)) {
            if (this.uiSample.submittedAt === null) this.uiSample.submittedAt = Date.now();
            const status = () => document.getElementById('avereth-action-status')?.textContent?.trim() || '';
            const was = await p.evaluate(status).catch(() => '');
            await p.click('#send_but', { timeout: 5000 }).catch(() => {});
            // the message in the chat, or (HUD-02) the game's refusal: a new status line while his words stay in the input
            const ended = await p.waitForFunction(([n, prev]) => SillyTavern.getContext().chat.length > n
                || ((document.getElementById('avereth-action-status')?.textContent?.trim() || '') !== prev && !!document.getElementById('send_textarea')?.value.trim()),
            [before.len, was], { timeout: 30000 }).then(() => true).catch(() => false);
            if (ended) await p.waitForTimeout(1000);
            sent = ended && (await this.probe()).len > before.len;
            if (!sent) {
                const kept = await p.evaluate(() => ({ text: document.getElementById('send_textarea')?.value || '', status: document.getElementById('avereth-action-status')?.textContent?.trim() || '' })).catch(() => null);
                if (kept && kept.text.trim() && kept.status && (await this.probe()).len === before.len) return look(`the game did not send your turn: ${kept.status.slice(0, 300)}`);
                return fail('the message did not arrive in the chat');
            }
        }
        if (!sent) return { ok: true, looked: true, steps, ms: Date.now() - t0 };
        const r = await this.awaitTurn(before, t0, ready.failuresBefore);
        return { ...r, steps };
    }

    /** After an input reached the chat: wait until the turn is over (see send). */
    async awaitTurn(before, t0, failuresBefore) {
        const p = this.page;
        let quietSince = null;
        let last = null;
        let replyAt = null;
        while (Date.now() - t0 < this.turnTimeoutMs) {
            if (this.aborted) return { ok: false, problem: 'interrupted', ms: Date.now() - t0 };
            last = await this.probe();
            if (last.dialogs && await this.acceptProxyWarning()) continue;
            if (last.dialogs) return { ok: false, problem: 'a dialog opened', dialogs: await this.openDialogs(), ms: Date.now() - t0 };
            const answered = last.len > last.lastUser + 1;
            if (answered && !replyAt) replyAt = Date.now();
            const done = !last.busy && last.extraction !== 'pending' && this.pendingSaves.size === 0;
            const elapsed = Date.now() - this.uiSample.submittedAt;
            if (answered && last.lastUser >= before.len && last.sampledReply > last.lastUser && last.renderedProse && this.uiSample.visibleMs === null)
                this.uiSample.visibleMs = elapsed;
            if (answered && last.lastUser >= before.len && done && !last.engineBlocked && last.sendEnabled && !last.dialogs)
                this.uiSample.usableMs ??= elapsed;
            else this.uiSample.usableMs = null;
            if (done) quietSince = quietSince ?? Date.now(); else quietSince = null;
            if (done && answered && Date.now() - quietSince >= this.quietMs) break;
            if (done && !answered && Date.now() - quietSince >= 20000) return { ok: false, problem: 'no reply after the message', ms: Date.now() - t0 };
            await sleep(250);
        }
        const ms = Date.now() - t0;
        if (ms >= this.turnTimeoutMs) return { ok: false, problem: `the turn did not end within ${Math.round(this.turnTimeoutMs / 1000)} s (busy ${last?.busy}, extraction ${last?.extraction})`, extraction: last?.extraction ?? null, ms };
        if (this.saveFailures.length > failuresBefore && !await this.recoverSavedTurn(failuresBefore)) {
            this.persistenceBlocked = true;
            return { ok: false, problem: 'chat persistence failed', ms: Date.now() - t0 };
        }
        await p.waitForTimeout(600); // the HUD re-renders after the extraction
        return { ok: true, ms: Date.now() - t0, replyMs: replyAt ? replyAt - t0 : null };
    }

    /**
     * What the player sees: the chat from `back` player messages ago to the newest message, as the page renders it
     * (the HUD under the newest reply unfolded, older ones folded as they are), and the notices since the last look.
     */
    async view({ back = 2 } = {}) {
        // Patch 8.4.1: the messages without their HUD panels, and the newest HUD on screen once, unfolded as a player
        // clicks it open: what he carries, wears and has (HP, MP, stats, free Stat Points, quests) on every turn, read
        // from the page, never kept or written on by the runner
        const { messages, hud, hudMesid } = await this.page.evaluate((k) => {
            const els = [...document.querySelectorAll('#chat .mes')];
            const chat = SillyTavern.getContext().chat;
            // SillyTavern prefixes the classes of a message's HTML with "custom-" (its sanitizer)
            const huds = (el) => [...el.querySelectorAll('.mes_text details.avereth-hud, .mes_text details.custom-avereth-hud')];
            const panels = (el) => [...el.querySelectorAll('.mes_text .avereth-system-panel, .mes_text .custom-avereth-system-panel, .mes_text .avereth-board, .mes_text .custom-avereth-board')];
            const textOf = (el) => {
                let t = (el.querySelector('.mes_text')?.innerText || '');
                // Strip one occurrence per rendered panel; identical prose stays.
                // This reads the page without removing or rewriting its DOM nodes.
                for (const d of [...panels(el), ...huds(el)]) { const x = d.innerText || ''; if (x) t = t.replace(x, ''); }
                return t.replace(/\n{3,}/g, '\n\n').trim();
            };
            const users = els.map((el, i) => (el.getAttribute('is_user') === 'true' ? i : -1)).filter((i) => i >= 0);
            const from = users.length > k ? users[users.length - 1 - k] : 0;
            // Patch 8.4.2: his own message as he wrote it (the page renders "#assign …" as a heading, without its "#")
            const own = (el) => { const m = chat[Number(el.getAttribute('mesid'))]; return typeof m?.mes === 'string' ? m.mes.trim() : textOf(el); };
            const messages = els.slice(from).map((el) => {
                const user = el.getAttribute('is_user') === 'true';
                return {
                    mesid: Number(el.getAttribute('mesid')), user, system: el.getAttribute('is_system') === 'true',
                    name: (el.querySelector('.name_text')?.innerText || '').trim(), text: user ? own(el) : textOf(el),
                    ...(!user ? { engine: panels(el).map(d => (d.innerText || '').trim()).filter(Boolean).join('\n\n') } : {}),
                };
            });
            const newest = [...els].reverse().find((el) => huds(el).length);
            for (const el of els) for (const d of huds(el)) d.open = el === newest;
            const hud = newest ? huds(newest).map((d) => (d.innerText || '').trim()).filter(Boolean).join('\n\n') : null;
            return { messages, hud, hudMesid: newest ? Number(newest.getAttribute('mesid')) : null };
        }, back);
        const all = await this.toasts();
        const toasts = all.slice(this.toastsSeen).filter((t) => t.origin !== 'runner');
        this.toastsSeen = all.length;
        // N10 B: the controls he can use now (the draft, the combat panel, the tab row and the open pane)
        const hudActions = this.hudOff ? [] : await this.hudActions();
        // the action draft's own status line under the input (a refusal of a HUD step is said there)
        const hudStatus = this.hudOff ? null : await this.page.evaluate(() => document.getElementById('avereth-action-status')?.textContent?.trim() || null).catch(() => null);
        // Mechanik-Naturtest HUD-03 (M1-D-31007-T1 turn 8, M1-E-31011 turn 11): the chip above "Aktion senden" says what he has
        // chosen, or why there is nothing to send yet ("… step closer first — „Näher gehen“ zusätzlich wählen …"); a player sees
        // it on the screen, the test player did not (he guessed a send key that was not there)
        const hudChip = this.hudOff ? null : await this.page.evaluate(() => {
            const chip = document.getElementById('avereth-action-chip');
            if (!chip || chip.hidden || (typeof chip.checkVisibility === 'function' && !chip.checkVisibility())) return null;
            return chip.querySelector('span[role="status"]')?.textContent?.replace(/\s+/g, ' ').trim() || null;
        }).catch(() => null);
        // N10 B (P6): what the tab he opened shows, as he reads it there (the hub keeps HP, MP, STA, stats and the pack in
        // its tabs since the UI masterplan; the HUD under a reply is the world line): his opened "Charakter" shows his HP
        const hudPane = this.hudOff ? null : await this.page.evaluate(() => {
            const p = [...document.querySelectorAll('[role="tabpanel"][aria-labelledby^="avereth-tab-"]')].find((x) => x.open && (typeof x.checkVisibility !== 'function' || x.checkVisibility()));
            if (!p) return null;
            const tab = document.getElementById(p.getAttribute('aria-labelledby'));
            const name = (tab?.querySelector('.av-tab-label')?.innerText || tab?.innerText || '').trim();
            const text = (p.querySelector('.av-pane-body') || p).innerText.replace(/\n{3,}/g, '\n\n').trim();
            return text ? { name, text } : null;
        }).catch(() => null);
        // P6: the status bar over the input, always on screen (since the UI masterplan the HUD under a reply is the world
        // line; his name, level, HP, MP, STA, XP, coin, place and time stand here): read as a player reads it
        const statusBar = await this.page.evaluate(() => {
            const bar = document.getElementById('avereth-statusbar');
            if (!bar || (typeof bar.checkVisibility === 'function' && !bar.checkVisibility())) return null;
            const line = (sel) => (bar.querySelector(sel)?.innerText || '').replace(/\s*\n\s*/g, ' · ').replace(/\s+/g, ' ').trim();
            const meters = [...bar.querySelectorAll('[role="meter"]')].map((m) => `${m.getAttribute('aria-label')} ${m.getAttribute('aria-valuenow')}/${m.getAttribute('aria-valuemax')}`).join(' · ');
            return [line('.av-status-id'), meters, line('.av-status-world'), line('.av-status-extra')].filter(Boolean).join('\n') || null;
        }).catch(() => null);
        return { messages, hud, hudStale: hudStale(messages, hudMesid), toasts, hudActions, hudStatus, hudChip, hudPane, statusBar };
    }

    async verifySaved(chat, { complete = false } = {}) {
        const identity=await this.identity();
        this.requireTestChat(identity);
        const saved=await this.page.evaluate(async expected => {
            const c=SillyTavern.getContext();
            const r=await fetch('/api/chats/get',{method:'POST',headers:c.getRequestHeaders(),body:JSON.stringify({ch_name:expected.card,file_name:expected.chatId,avatar_url:expected.avatar})});
            if (!r.ok) throw new Error('saved chat readback failed');
            return (await r.json()).slice(1);
        },identity);
        this.requireTestChat(await this.identity(),identity);
        const {savedPrefixMatches}=await import('../../../src/v4/continuation.js');
        if (!complete) return savedPrefixMatches(chat,saved,chat.length-1);
        // Full economic/confirmation records and saved swipes matter too, not just their event prefix.
        const relevant = messages => JSON.stringify(messages.map(m => ({ mes: m.mes, name: m.name,
            user: !!m.is_user, system: !!m.is_system, record: m.extra?.avereth,
            swipe: m.swipe_id ?? 0, swipes: m.swipes, swipe_info: m.swipe_info })));
        if (relevant(chat) !== relevant(await this.chat())) throw new Error('chat changed during saved readback');
        // Arch-P5: the disk holds the persisted view of the chat (src/v4/persist_view.js: an older or swiped-away reply gives
        // up its derived panel and HUD there, the live message keeps them), so the readback is compared with that view; the
        // raw live messages differed from it already at A0 ("explicit save recovery readback differs")
        const {persistView}=await import('../../../src/v4/persist_view.js');
        return saved.length === chat.length && relevant(persistView(chat)) === relevant(saved);
    }

    /** One persistence-only recovery after an HTTP server error has actually finished. No generation or resend. */
    async recoverSavedTurn(from) {
        const failures = this.saveFailures.slice(from);
        const note = text => { this.setupNotes.push(text); this.log(text); };
        note(`chat save failed (${failures.map(f => f.network ? 'network' : `HTTP ${f.status}`).join(', ')})`);
        // A dropped connection does not prove the server's writer has ended; integrity/client errors need a stop.
        if (!failures.length || failures.some(f => !f.completed || f.status < 500 || f.status > 599)) return false;
        try {
            this.requireTestChat(await this.identity());
            const before = await this.probe();
            if (this.aborted || before.busy || before.extraction === 'pending' || this.pendingSaves.size) return false;
            const snapshot = await this.chat();
            if (await this.verifySaved(snapshot, { complete: true })) {
                note('chat save recovered: complete readback already matches; no extra write');
                return true;
            }
            note('chat save retrying persistence once; no game action repeated');
            await this.save();
            if (!await this.verifySaved(snapshot, { complete: true })) throw new Error('complete saved chat does not match');
            note('chat save recovered: complete records and swipes verified by readback');
            return true;
        } catch (error) {
            note(`chat save recovery failed: ${error.message}`);
            return false;
        }
    }

    /** Every notice since the page opened, each with its origin: the runner's own action ("runner") or the game. */
    async toasts() {
        const all = await this.page.evaluate(() => window.__liveToasts || []);
        return all.map((t) => ({ ...t, origin: toastOrigin(t, this.runnerSpans) }));
    }

    /** SillyTavern's chat with the engine's records: for the evaluation, never for the player. */
    /** Runner-only opt-in setup; the caller has already created an isolated instance. */
    async installFixture(messages) {
        const identity = await this.identity();
        this.requireTestChat(identity);
        await this.page.evaluate((messages) => {
            const c = SillyTavern.getContext();
            c.chat.splice(0, c.chat.length, ...messages);
        }, messages);
        await this.reload();
        const events = (chat) => chat.map((m) => m.extra?.avereth?.events || []);
        if (JSON.stringify(events(await this.chat())) !== JSON.stringify(events(messages))) throw new Error('fixture installation: saved test campaign differs after reload');
    }

    async identity() {
        return this.page.evaluate(() => {
            const c = SillyTavern.getContext(), card = c.characters[c.characterId];
            return { chatId: c.getCurrentChatId(), avatar: card?.avatar, card: card?.name, groupId: c.groupId,
                campaign: (c.chat[0]?.extra?.avereth?.events || []).find((e) => e.t === 'campaign.started') || null,
                route: [c.mainApi, c.chatCompletionSettings?.chat_completion_source, c.chatCompletionSettings?.custom_url, c.chatCompletionSettings?.custom_model] };
        });
    }

    requireTestChat(identity, expected = this.testChat) {
        if (!identity.chatId || !identity.avatar || identity.groupId || (expected && (identity.chatId !== expected.chatId || identity.avatar !== expected.avatar))) throw new Error('wrong test chat identity; refusing to save or send');
    }

    async reload() {
        const expected = await this.identity();
        this.requireTestChat(expected);
        if (!expected.campaign) throw new Error('reload: active test chat has no saved campaign');
        await this.save();
        await this.page.reload({ waitUntil: 'domcontentloaded' });
        await this.page.waitForFunction(() => window.SillyTavern?.getContext?.()?.characters?.length > 0, null, { timeout: 20000 }).catch(() => { throw new Error('reload: SillyTavern character list did not become ready in 20 s'); });
        if (!await this.welcomeDone()) throw new Error('reload: SillyTavern welcome screen did not settle');
        // ST 1.19 exposes selectCharacterById/openCharacterChat through getContext. Check the exact saved file first:
        // getChat() creates a greeting for a missing file, which must never turn a failed reload into a fresh campaign.
        await this.page.evaluate(async (expected) => {
            const c = SillyTavern.getContext();
            const id = c.characters.findIndex((x) => x.avatar === expected.avatar);
            if (id < 0) throw new Error('reload: saved test card is missing');
            const card = c.characters[id];
            const response = await fetch('/api/chats/get', { method: 'POST', headers: c.getRequestHeaders(), body: JSON.stringify({ ch_name: card.name, file_name: expected.chatId, avatar_url: card.avatar }) });
            if (!response.ok) throw new Error('reload: saved test chat could not be read');
            const data = await response.json();
            const campaign = Array.isArray(data) && (data[1]?.extra?.avereth?.events || []).find((e) => e.t === 'campaign.started');
            if (!campaign || JSON.stringify(campaign) !== JSON.stringify(expected.campaign)) throw new Error('reload: saved test campaign is missing or belongs to another chat');
            const route = [c.mainApi, c.chatCompletionSettings?.chat_completion_source, c.chatCompletionSettings?.custom_url, c.chatCompletionSettings?.custom_model];
            if (JSON.stringify(route) !== JSON.stringify(expected.route)) throw new Error('reload: API route changed; refusing another connection');
            card.chat = expected.chatId;
            await c.selectCharacterById(String(id), { switchMenu: false });
            const selected = SillyTavern.getContext();
            if (selected.groupId || selected.characters[selected.characterId]?.avatar !== expected.avatar) throw new Error('reload: wrong test card after selection');
            if (selected.getCurrentChatId() !== expected.chatId) await selected.openCharacterChat(expected.chatId);
        }, expected);
        const actual = await this.identity();
        this.requireTestChat(actual, expected);
        if (JSON.stringify(actual.campaign) !== JSON.stringify(expected.campaign)) throw new Error('reload: wrong campaign in the restored test chat');
        if (JSON.stringify(actual.route) !== JSON.stringify(expected.route)) throw new Error('reload: API route changed after selecting the test card');
        const connection = await this.connect();
        if (!connection.connected) throw new Error(`reload: API connection failed (${connection.status || 'no status'}); test chat restored, no message sent`);
        this.testChat = actual;
        this.setupNotes.push(`reload restored test chat "${actual.chatId}" and its campaign; API connected`);
    }

    async chat() { return this.page.evaluate(() => JSON.parse(JSON.stringify(SillyTavern.getContext().chat))); }

    async status() { return this.page.evaluate(() => document.getElementById('avereth_status')?.textContent || ''); }

    async save() {
        if (this.persistenceBlocked) throw new Error('chat persistence failed; no further automatic save');
        const expected = await this.identity();
        this.requireTestChat(expected);
        const drained = async () => {
            const until = Date.now() + 5000;
            while (this.pendingSaves.size && Date.now() < until && !this.aborted) await sleep(50);
            if (this.pendingSaves.size) throw new Error('previous chat save did not finish');
        };
        await drained();
        await this.page.evaluate(async expected => {
            const c = SillyTavern.getContext();
            if (c.groupId || c.getCurrentChatId() !== expected.chatId || c.characters[c.characterId]?.avatar !== expected.avatar)
                throw new Error('wrong test chat before save');
            await c.saveChat();
        }, expected);
        await drained();
        await this.page.waitForTimeout(800);
    }

    async screenshot(file) { try { await this.page.screenshot({ path: file, fullPage: false }); return file; } catch { return null; } }
}
