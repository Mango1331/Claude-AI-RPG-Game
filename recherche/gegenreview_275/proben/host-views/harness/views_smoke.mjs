// REVIEW TOOL (reviewer "host-views", independent review of build .275; not part of the product).
// Test views of the hub (status bar, tab row, panes), the turn card and the reply HUD at several window sizes, on
// archived game states, with DOM measurements; and cheap interaction probes. Driven by tools/st_live/run_views.mjs.
// Parts (AVERETH_VIEWS_PARTS, comma separated): scenario names (town, hall, dungeon, fight, trade, party, charakter, u20),
// "creation" (the greeting and a fresh campaign), "w100" (repeat the listed scenarios with SillyTavern's chat width at
// 100 %), "light" (repeat with light theme colours), "reload" (compare a resized window with a fresh load), and the
// probes "pa" … "ph" (see PROBES below).
import fs from 'node:fs';
import path from 'node:path';
import { gunzipSync } from 'node:zlib';

let replies = null;
export const viewsResponse = (purpose, request) => (typeof replies?.[purpose] === 'function' ? replies[purpose](request) : replies?.[purpose]);
let delays = null;
export const viewsDelay = (purpose) => Number(delays?.[purpose]) || 0;

const SIZES = [[1600, 900], [1180, 900], [1000, 800], [760, 900], [600, 900]];
const NAMES = { travel: 'wege', quests: 'auftraege', present: 'anwesende', inventory: 'inventar', party: 'party', trade: 'handel', rest: 'rasten', map: 'karte', sheet: 'charakter' };
const LIGHT = { 'main-text-color-picker': 'rgba(38, 38, 44, 1)', 'italics-color-picker': 'rgba(90, 90, 100, 1)', 'underline-color-picker': 'rgba(60, 60, 60, 1)', 'quote-color-picker': 'rgba(120, 70, 20, 1)',
    'blur-tint-color-picker': 'rgba(240, 238, 232, 1)', 'chat-tint-color-picker': 'rgba(250, 248, 244, 1)', 'user-mes-blur-tint-color-picker': 'rgba(232, 236, 244, 0.96)', 'bot-mes-blur-tint-color-picker': 'rgba(246, 244, 238, 0.96)',
    'shadow-color-picker': 'rgba(255, 255, 255, 0.4)', 'border-color-picker': 'rgba(170, 170, 170, 1)' };

// ------------------------------------------------------------------------------------------------ in-page measurement
/* eslint-disable no-undef */
function MEASURE() {
    const q = (s, r = document) => r.querySelector(s), qa = (s, r = document) => [...r.querySelectorAll(s)];
    const r1 = (n) => Math.round(n * 10) / 10;
    const R = (el) => { if (!el) return null; const r = el.getBoundingClientRect(); return { x: r1(r.left), y: r1(r.top), w: r1(r.width), h: r1(r.height) }; };
    const shown = (el) => {
        if (!el || !el.isConnected || !el.getClientRects().length) return false;
        const cs = getComputedStyle(el); if (cs.visibility === 'hidden' || cs.display === 'none') return false;
        const r = el.getBoundingClientRect(); return r.width > 1.5 && r.height > 1.5;
    };
    const sig = (el) => { let s = el.tagName.toLowerCase(); if (el.id) s += `#${el.id}`; else if (typeof el.className === 'string' && el.className.trim()) s += `.${el.className.trim().split(/\s+/).slice(0, 3).join('.')}`; return s; };
    const pathOf = (el, stop) => { const parts = []; for (let e = el; e && e !== stop && parts.length < 3; e = e.parentElement) parts.unshift(sig(e)); return parts.join(' > '); };
    const txt = (el, n = 70) => String(el.innerText || el.textContent || el.getAttribute?.('aria-label') || el.value || '').replace(/\s+/g, ' ').trim().slice(0, n);
    const box = q('#avereth-action-composer'), chat = q('#chat'), sheld = q('#sheld'), form = q('#form_sheld'), ta = q('#send_textarea');
    const out = { vw: innerWidth, vh: innerHeight, dpr: devicePixelRatio, sheldWidthVar: getComputedStyle(document.documentElement).getPropertyValue('--sheldWidth').trim(),
        baseFont: parseFloat(getComputedStyle(document.body).fontSize) };
    out.sheld = R(sheld); out.chat = R(chat); out.chatClientH = chat?.clientHeight ?? null; out.chatClientW = chat?.clientWidth ?? null;
    out.form = R(form); out.sendForm = R(q('#send_form')); out.textarea = R(ta); out.textareaInView = ta ? ta.getBoundingClientRect().bottom <= innerHeight + 1 && ta.getBoundingClientRect().top >= 0 : null;
    out.topBar = R(q('#top-bar'));
    out.hubShown = shown(box); out.hub = R(box);
    if (!box || !out.hubShown) return out;
    out.hubFont = parseFloat(getComputedStyle(box).fontSize);
    const bar = q('#avereth-statusbar'), tabsEl = q('#avereth-tabs'), host = q('#avereth-panes');
    out.statusbar = R(bar); out.tabrow = R(tabsEl); out.tabsWhy = { r: R(q('.av-tabs-why', box)), text: txt(q('.av-tabs-why', box) || { innerText: '' }, 200) };
    out.statusText = bar ? bar.innerText.replace(/\n+/g, ' | ') : '';
    out.statusParts = Object.fromEntries(['.av-status-id', '.av-status-bars', '.av-status-world', '.av-status-extra', '.av-payments'].map((s) => [s, R(q(s, bar))]));
    const cluster = (tops) => { const s = [...tops].sort((a, b) => a - b), rows = []; for (const t of s) if (!rows.length || t - rows.at(-1) > 6) rows.push(t); return rows.length; };
    out.meterRows = cluster(qa('.av-meter', bar).filter(shown).map((m) => m.getBoundingClientRect().top));
    out.statusRows = cluster(qa('.av-status > *', bar).filter(shown).map((m) => m.getBoundingClientRect().top));
    const tabs = qa('.av-tab', tabsEl).filter((t) => !t.hidden);
    out.tabs = tabs.map((t) => { const r = t.getBoundingClientRect(); return { key: t.dataset.avTab, disabled: t.disabled, active: t.classList.contains('av-tab-active'), top: r1(r.top), left: r1(r.left), w: r1(r.width), h: r1(r.height), label: shown(q('.av-tab-label', t)), text: txt(t, 40), title: t.title || '' }; });
    out.tabRows = cluster(out.tabs.map((t) => t.top));
    out.tabLabels = out.tabs.every((t) => t.label) ? 'text' : out.tabs.some((t) => t.label) ? 'mixed' : 'icons';
    const pane = qa(':scope > .av-pane', host).find((p) => p.open);
    out.pane = pane ? { key: pane.dataset.avTab, r: R(pane), scrollH: pane.scrollHeight, clientH: pane.clientHeight, scrollW: pane.scrollWidth, clientW: pane.clientWidth, maxH: getComputedStyle(pane).maxHeight, chars: pane.innerText.length } : null;
    out.actionStatus = txt(q('#avereth-action-status', box) || { innerText: '' }, 200);
    const chip = q('#avereth-action-chip'), sendRow = q('#avereth-action-send-row'), controls = q('.avereth-action-controls');
    out.chip = chip && !chip.hidden ? { text: txt(q('span', chip), 200), r: R(chip) } : null;
    out.sendRow = sendRow && !sendRow.hidden ? { r: R(sendRow), mode: q('#avereth-action-mode')?.value } : null;
    out.controlsIn = controls ? (box.contains(controls) ? 'hub' : controls.closest('#chat') ? 'chat' : 'other') : null;
    out.controls = R(controls);
    // horizontal overflow and clipping
    const hr = box.getBoundingClientRect();
    out.overflow = { doc: document.documentElement.scrollWidth - innerWidth, body: document.body.scrollWidth - innerWidth, sheld: sheld ? sheld.scrollWidth - sheld.clientWidth : null, form: form ? form.scrollWidth - form.clientWidth : null,
        hub: box.scrollWidth - box.clientWidth, pane: pane ? pane.scrollWidth - pane.clientWidth : null, hubLeftOfSheld: sheld ? r1(hr.left - sheld.getBoundingClientRect().left) : null, hubRightOfSheld: sheld ? r1(sheld.getBoundingClientRect().right - hr.right) : null,
        hubTopVsSheld: sheld ? r1(hr.top - sheld.getBoundingClientRect().top) : null };
    const scan = (root, limitRect) => {
        const over = [], outside = [], vclip = [];
        for (const el of qa('*', root)) {
            if (!shown(el)) continue;
            const cs = getComputedStyle(el), r = el.getBoundingClientRect();
            const sw = el.scrollWidth, cw = el.clientWidth;
            if (cw > 0 && sw > cw + 1) over.push({ kind: cs.textOverflow === 'ellipsis' ? 'ellipsis' : cs.overflowX === 'visible' ? 'spill' : ['hidden', 'clip'].includes(cs.overflowX) ? 'clipped' : 'hscroll', el: pathOf(el, root), sw, cw, text: txt(el, 90) });
            if (limitRect && (r.right > limitRect.right + 1.5 || r.left < limitRect.left - 1.5)) outside.push({ el: pathOf(el, root), left: r1(r.left - limitRect.left), right: r1(r.right - limitRect.right), text: txt(el, 60) });
            if (['hidden', 'clip'].includes(cs.overflowY) && el.scrollHeight > el.clientHeight + 1 && el.clientHeight > 0) vclip.push({ el: pathOf(el, root), sh: el.scrollHeight, ch: el.clientHeight, text: txt(el, 60) });
        }
        return { over: over.slice(0, 14), overN: over.length, outside: outside.slice(0, 10), outsideN: outside.length, vclip: vclip.slice(0, 8), vclipN: vclip.length };
    };
    out.hubScan = scan(box, hr);
    // fonts below 12 px and controls below 24x24 px, in the hub, the last reply's turn card and HUD, and the fight controls
    const lastMes = qa('#chat .mes').at(-1) || null;
    const lastReply = qa('#chat .mes[is_user="false"]').at(-1) || null;
    const roots = [['hub', box]];
    const card = qa('#chat .av-turncard').at(-1) || null;
    if (card) roots.push(['turncard', card]);
    for (const h of qa('.mes_text details[class*="avereth-hud"]', lastReply || document.createElement('div'))) roots.push(['hud', h]);
    if (controls && !box.contains(controls)) roots.push(['fightcontrols', controls]);
    const fonts = {}, hist = {}, small = {};
    let minFont = 999;
    for (const [where, root] of roots) {
        for (const el of [root, ...qa('*', root)]) {
            if (!shown(el)) continue;
            let has = false; for (const n of el.childNodes) if (n.nodeType === 3 && n.nodeValue.trim()) { has = true; break; }
            if (has && !el.closest('svg')) {
                const fs = parseFloat(getComputedStyle(el).fontSize), k1 = `${where}:${fs.toFixed(1)}`;
                hist[k1] = (hist[k1] || 0) + 1; if (fs < minFont) minFont = fs;
                if (fs < 12) { const k = `${where}:${sig(el)}@${fs.toFixed(1)}`; (fonts[k] ||= { where, el: sig(el), px: r1(fs), n: 0, sample: txt(el, 48) }).n++; }
            }
            if (el.matches('button, select, input:not([type="hidden"]), summary, a[href], [role="tab"], [role="button"], [tabindex="0"]')) {
                const r = el.getBoundingClientRect();
                if (r.width < 24 || r.height < 24) { const k = `${where}:${sig(el).replace(/#avereth-tab-\w+/, '.av-tab')}`; const e = (small[k] ||= { where, el: sig(el), n: 0, minW: 999, minH: 999, samples: [] }); e.n++; e.minW = Math.min(e.minW, r1(r.width)); e.minH = Math.min(e.minH, r1(r.height)); if (e.samples.length < 3) e.samples.push(txt(el, 28)); }
            }
        }
    }
    out.fontsBelow12 = Object.values(fonts).sort((a, b) => a.px - b.px); out.fontHist = hist; out.minFont = minFont === 999 ? null : r1(minFont);
    out.smallControls = Object.values(small);
    // svg map: its nominal text size is scaled by the drawing
    const svg = pane && q('svg.av-map', pane);
    if (svg) { const vb = svg.viewBox?.baseVal, sr = svg.getBoundingClientRect(), sc = q('.av-map-scroll', pane); out.map = { svg: R(svg), viewBoxW: vb?.width || null, scale: vb?.width ? r1(sr.width / vb.width * 100) / 100 : null, scrollW: sc?.scrollWidth ?? null, clientW: sc?.clientWidth ?? null, nodes: qa('.av-map-node', svg).length, fontPx: parseFloat(getComputedStyle(svg).fontSize) }; }
    // the chat: what is left for the messages, and where the last reply stands
    const cr = chat.getBoundingClientRect();
    const vis = (el) => { if (!el) return null; const r = el.getBoundingClientRect(); return r1(Math.max(0, Math.min(r.bottom, cr.bottom) - Math.max(r.top, cr.top))); };
    const lastText = lastMes && q('.mes_text', lastMes);
    out.chatPos = { scrollTop: r1(chat.scrollTop), scrollH: chat.scrollHeight, clientH: chat.clientHeight, fromBottom: r1(chat.scrollHeight - chat.scrollTop - chat.clientHeight),
        lastMesH: lastMes ? r1(lastMes.getBoundingClientRect().height) : null, lastMesVisiblePx: vis(lastMes), lastTextVisiblePx: vis(lastText),
        lastBottomInView: lastMes ? lastMes.getBoundingClientRect().bottom <= cr.bottom + 2 : null, lastIsUser: lastMes?.getAttribute('is_user') === 'true', lastIsSystem: lastMes?.getAttribute('is_system') === 'true',
        messagesDrawn: qa('#chat .mes').length };
    out.turncard = card ? { r: R(card), inLast: !!card.closest('.last_mes'), visiblePx: vis(card), chips: qa('.av-chip', card).length, details: !!q('details', card), text: txt(card, 400), scan: scan(card, card.getBoundingClientRect()) } : null;
    out.turncards = qa('#chat .av-turncard').length;
    const huds = lastReply ? qa('.mes_text details[class*="avereth-hud"]', lastReply) : [];
    out.huds = huds.map((h) => ({ cls: h.className, open: h.open, r: R(h), summary: txt(q('summary', h), 160), visiblePx: vis(h), scan: h.open ? scan(h, h.getBoundingClientRect()) : null }));
    out.bg = { layer: q('#avereth-scene-bg')?.className || null };
    return out;
}
function CHATPOS() {
    const chat = document.querySelector('#chat'), last = [...document.querySelectorAll('#chat .mes')].at(-1), cr = chat.getBoundingClientRect();
    const lr = last?.getBoundingClientRect();
    return { clientH: chat.clientHeight, fromBottom: Math.round(chat.scrollHeight - chat.scrollTop - chat.clientHeight), lastBottomInView: last ? lr.bottom <= cr.bottom + 2 : null, lastVisiblePx: last ? Math.round(Math.max(0, Math.min(lr.bottom, cr.bottom) - Math.max(lr.top, cr.top))) : null };
}
function UISTATE() {
    const q = (s) => document.querySelector(s);
    const d = (el) => { if (!el) return null; return `${el.tagName.toLowerCase()}${el.id ? `#${el.id}` : ''}${typeof el.className === 'string' && el.className ? `.${el.className.trim().split(/\s+/).slice(0, 2).join('.')}` : ''}${[...el.attributes].filter((a) => a.name.startsWith('data-av')).map((a) => `[${a.name}=${a.value.slice(0, 40)}]`).join('')} "${String(el.innerText || el.value || el.getAttribute('aria-label') || '').replace(/\s+/g, ' ').trim().slice(0, 40)}"`; };
    const chip = q('#avereth-action-chip'), row = q('#avereth-action-send-row');
    const pane = [...document.querySelectorAll('#avereth-panes > .av-pane')].find((p) => p.open);
    const ta = q('#send_textarea');
    return { textarea: ta.value, textareaDisabled: ta.disabled, status: q('#avereth-action-status')?.textContent || '', chip: chip && !chip.hidden ? q('#avereth-action-chip > span').textContent : null, sendRow: !!row && !row.hidden, mode: row && !row.hidden ? q('#avereth-action-mode').value : null,
        stealth: q('#avereth-travel-stealth') && !q('#avereth-travel-stealth').hidden ? q('#avereth-travel-stealth span').textContent : null,
        pane: pane?.dataset.avTab || null, focus: d(document.activeElement), generating: getComputedStyle(q('#mes_stop')).display !== 'none', sendVisible: getComputedStyle(q('#send_but')).display !== 'none',
        confirmRows: document.querySelectorAll('#avereth-action-composer .av-confirm').length, toasts: [...document.querySelectorAll('#toast-container .toast')].map((t) => t.textContent.trim().slice(0, 160)) };
}
/* eslint-enable no-undef */

export async function viewsSmoke({ page, idle, calls, out, parts, errors, card, lists, chatDir }) {
    const base = '/scripts/extensions/third-party/avereth-engine/';
    const engine = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..', '..');
    const SC = JSON.parse(gunzipSync(fs.readFileSync(path.join(engine, 'tests/ui/fixtures/scenarios.json.gz')))).scenarios;
    const U20 = JSON.parse(gunzipSync(fs.readFileSync(path.join(engine, 'tests/v4/fixtures/user20_270.json.gz')))).chat;
    const SCEN = {
        town: () => SC.s01_stadt.chat, hall: () => SC.s01_stadt.chat.slice(0, 67), dungeon: () => SC.s06_dungeon.chat, fight: () => SC.s07_kampf.chat, trade: () => SC.s08_handel.chat,
        party: () => SC.s09_party.chat, charakter: () => SC.s10_charakter.chat, u20: () => U20.slice(0, 49), market: () => SC.s07_kampf.chat.slice(0, 25), crypt: () => SC.s07_kampf.chat.slice(0, 75),
    };
    const run = { started: new Date().toISOString(), parts, checks: {}, measures: {}, texts: {}, probes: {}, notes: [], scenarios: {} };
    const save = () => fs.writeFileSync(path.join(out, 'views.json'), JSON.stringify(run, null, 1));
    const log = (...a) => { const line = `[views ${new Date().toISOString().slice(11, 19)}] ${a.join(' ')}`; console.log(line); fs.appendFileSync(path.join(out, 'views.log'), `${line}\n`); };
    const wait = (ms) => page.waitForTimeout(ms);

    async function seed(chat) {
        await page.evaluate(async () => {
            const host = await import('/script.js');
            for (let quiet = 0, i = 0; quiet < 6 && i < 400; i++) { await new Promise((r) => setTimeout(r, 50)); quiet = host.isChatSaving ? 0 : quiet + 1; }
        });
        await idle();
        await page.evaluate(async (chat) => {
            const c = SillyTavern.getContext(); c.chat.splice(0, c.chat.length, ...chat.map((m) => ({ ...m, name: m.is_user ? c.name1 : c.name2 })));
            delete c.chatMetadata.pending_action_input; await c.saveChat(); await c.reloadCurrentChat();
        }, structuredClone(chat));
        await idle();
        await wait(400);
    }
    const world = () => page.evaluate(async (base) => {
        const c = SillyTavern.getContext(), { foldChat } = await import(base + 'src/host.js'), f = foldChat(c.chat), s = f.state, sh = s.entities.pc.sheet;
        const hold = (o) => o.holder?.entity || (o.holder?.loc ? `loc:${o.holder.loc}` : o.holder?.consumed ? `consumed:${o.holder.consumed}` : null);
        return { length: c.chat.length, users: c.chat.filter((m) => m.is_user).length, errors: f.errors.length, events: c.chat.reduce((n, m) => n + (m.extra?.avereth?.events?.length || 0), 0),
            at: s.scene?.at || null, place: s.places?.[s.scene?.at]?.name || null, minute: s.clock?.minute ?? null, hp: sh?.hp ?? null, mp: sh?.mp ?? null, coin: sh?.coin_cp ?? null, weapon: sh?.equipment?.weapon ?? null, encounter: !!s.encounter, mode: s.mode, free: sh?.free_points ?? null, stats: sh?.stats || null,
            holders: Object.fromEntries(Object.entries(s.objects || {}).map(([k, o]) => [k, `${hold(o)}${o.qty > 1 ? ` x${o.qty}` : ''}`])),
            quests: Object.fromEntries(Object.entries(s.quests || {}).filter(([, v]) => v.status !== 'listed').map(([k, v]) => [k, v.status])),
            tail: c.chat.slice(-4).map((m, i) => ({ i: c.chat.length - Math.min(4, c.chat.length) + i, user: !!m.is_user, system: !!m.is_system, mes: String(m.mes || '').replace(/\s+/g, ' ').slice(0, 110), swipes: m.swipes?.length || 0, extraction: m.extra?.avereth?.extraction?.status || null,
                input: m.extra?.avereth_action_input ? { kind: m.extra.avereth_action_input.selection?.kind, mode: m.extra.avereth_action_input.mode, label: m.extra.avereth_action_input.label } : null,
                events: (m.extra?.avereth?.events || []).map((e) => e.t), display: m.extra?.display_text ? String(m.extra.display_text).replace(/\s+/g, ' ').slice(0, 200) : null })) };
    }, base);
    const ui = () => page.evaluate(UISTATE);
    const bottom = () => page.evaluate(() => { const c = document.querySelector('#chat'); c.scrollTop = c.scrollHeight; });
    const closeAll = async () => {
        await page.evaluate(() => {
            const chip = document.querySelector('#avereth-action-chip'); if (chip && !chip.hidden) document.querySelector('#avereth-action-clear')?.click();
            for (const c of document.querySelectorAll('#avereth-panes [data-av-cancel], #avereth-panes [data-av-abandon-no], #avereth-panes [data-av-growth-no]')) c.click();
            const t = document.querySelector('#avereth-tabs .av-tab.av-tab-active'); if (t) t.click();
            const ta = document.querySelector('#send_textarea'); if (ta.value) { ta.value = ''; ta.dispatchEvent(new Event('input', { bubbles: true })); }
            document.activeElement?.blur?.();
        });
        await wait(100);
    };
    const openPane = async (key) => {
        const open = await page.evaluate((key) => [...document.querySelectorAll('#avereth-panes > .av-pane')].find((p) => p.open)?.dataset.avTab === key, key);
        if (!open) await page.locator(`#avereth-tab-${key}`).click();
        await wait(220);
    };
    const jsClick = (sel) => page.evaluate((sel) => { const e = document.querySelector(sel); if (e) e.click(); return !!e; }, sel);
    const setChatWidth = (pct) => page.evaluate((pct) => { $('#chat_width_slider').val(pct).trigger('input', { forced: true }); return getComputedStyle(document.documentElement).getPropertyValue('--sheldWidth').trim(); }, pct);
    const setColours = (colours) => page.evaluate((colours) => { for (const [id, rgba] of Object.entries(colours)) document.getElementById(id)?.dispatchEvent(new CustomEvent('change', { detail: { rgba } })); }, colours);
    const colourNow = () => page.evaluate((ids) => Object.fromEntries(ids.map((id) => [id, document.getElementById(id)?.getAttribute('color') || document.getElementById(id)?.color || null])), Object.keys(LIGHT));
    /** Reload the page and open the very same chat file again (a card written by the harness names no current chat, so
     *  SillyTavern would start a new one: the product's own driver restores it the same way, tools/st_live/live/driver.mjs). */
    const chatIdentity = () => page.evaluate(() => { const c = SillyTavern.getContext(); return { chatId: c.getCurrentChatId(), avatar: c.characters[c.characterId]?.avatar }; });
    const reloadSameChat = async () => {
        const id = await chatIdentity();
        await page.evaluate(async () => { const host = await import('/script.js'); for (let quiet = 0, i = 0; quiet < 8 && i < 400; i++) { await new Promise((x) => setTimeout(x, 50)); quiet = host.isChatSaving ? 0 : quiet + 1; } });
        await page.reload({ waitUntil: 'domcontentloaded' });
        return reopenChat(id);
    };
    const reopenChat = async (id) => {
        await page.waitForFunction(() => window.SillyTavern?.getContext?.()?.characters?.length > 0, null, { timeout: 60000 });
        await wait(1500);
        await page.evaluate(() => document.querySelectorAll('dialog[open] .popup-button-ok, dialog[open] .popup-button-cancel').forEach((b) => b.click()));
        const opened = await page.evaluate(async (id) => {
            const c = SillyTavern.getContext(), i = c.characters.findIndex((x) => x.avatar === id.avatar);
            const onDisk = await fetch('/api/chats/get', { method: 'POST', headers: c.getRequestHeaders(), body: JSON.stringify({ ch_name: c.characters[i].name, file_name: id.chatId, avatar_url: id.avatar }) }).then((r) => r.json()).catch(() => null);
            c.characters[i].chat = id.chatId;
            await c.selectCharacterById(String(i), { switchMenu: false });
            const now = SillyTavern.getContext();
            if (now.getCurrentChatId() !== id.chatId) await now.openCharacterChat(id.chatId);
            return { want: id.chatId, got: SillyTavern.getContext().getCurrentChatId(), onDiskMessages: Array.isArray(onDisk) ? onDisk.length - 1 : null };
        }, id);
        await page.waitForFunction(() => SillyTavern.getContext().chat.length >= 1, null, { timeout: 30000 });
        await wait(1500);
        // as the product's driver does after a reload: ask the real connection UI again (without a connection SillyTavern
        // sends nothing, a system action's command would then stay in the input), and drop a restored input draft
        opened.onlineAfterLoad = await page.evaluate(() => SillyTavern.getContext().onlineStatus);
        opened.restoredInput = await page.evaluate(() => document.querySelector('#send_textarea').value);
        await page.evaluate(() => { if (SillyTavern.getContext().onlineStatus === 'no_connection') $('#api_button_openai').trigger('click'); });
        await page.waitForFunction(() => SillyTavern.getContext().onlineStatus && SillyTavern.getContext().onlineStatus !== 'no_connection', null, { timeout: 30000 });
        await page.waitForSelector('#send_but', { state: 'visible', timeout: 15000 }).catch(() => {});
        await page.evaluate(() => { const ta = document.querySelector('#send_textarea'); if (ta.value) { ta.value = ''; ta.dispatchEvent(new Event('input', { bubbles: true })); } });
        await wait(500); await idle();
        return opened;
    };
    const shot = async (name) => { await page.screenshot({ path: path.join(out, `${name}.png`) }).catch((e) => run.notes.push(`screenshot ${name}: ${e.message}`)); return `${name}.png`; };

    async function capture(scn, size, state, extra = {}) {
        await wait(180);
        const m = await page.evaluate(MEASURE);
        const sizeKey = `${size[0]}x${size[1]}`, name = `${scn}_${sizeKey}_${state}`;
        m.shot = await shot(name);
        Object.assign(m, extra);
        ((run.measures[scn] ||= {})[sizeKey] ||= {})[state] = m;
        return m;
    }

    /** One scenario at the given sizes: closed hub, every open pane (with its second steps), the reply HUD, the turn card. */
    async function views(scn, { prefix = '', sizes = SIZES, deep = true } = {}) {
        for (const size of sizes) {
            const [w, h] = size;
            await page.setViewportSize({ width: w, height: h });
            await wait(450);
            await closeAll(); await bottom();
            const closed = await capture(scn, size, `${prefix}closed`);
            if (!closed.hubShown) { run.notes.push(`${scn} ${w}x${h}: hub not shown`); continue; }
            for (const t of closed.tabs.filter((x) => !x.disabled)) {
                const k = t.key;
                try {
                    await closeAll(); await bottom(); await wait(60);
                    const before = await page.evaluate(CHATPOS);
                    // where the tab is before its pane opens: the hub grows upwards, so a second click at the same spot (a
                    // double click on the tab) lands on whatever of the pane is there afterwards
                    const spot = await page.evaluate((k) => { const r = document.querySelector(`#avereth-tab-${k}`).getBoundingClientRect(); return { x: Math.round(r.left + r.width / 2), y: Math.round(r.top + r.height / 2) }; }, k);
                    await page.locator(`#avereth-tab-${k}`).click();
                    await wait(260);
                    const underOldTab = await page.evaluate(({ x, y }) => {
                        const e = document.elementFromPoint(x, y); if (!e) return null;
                        const c = e.closest('button, select, input, summary, [data-av-map-travel], a[href]');
                        const d = (el) => `${el.tagName.toLowerCase()}${el.id ? `#${el.id}` : ''}${typeof el.className === 'string' && el.className ? `.${el.className.trim().split(/\s+/).slice(0, 2).join('.')}` : ''}`;
                        return { x, y, element: d(e), inPane: !!e.closest('#avereth-panes'), inChat: !!e.closest('#chat'), control: c ? { el: d(c), text: String(c.innerText || c.value || c.getAttribute('aria-label') || '').replace(/\s+/g, ' ').trim().slice(0, 50), disabled: !!c.disabled, data: [...c.attributes].filter((a) => a.name.startsWith('data-av')).map((a) => `${a.name}=${a.value.slice(0, 50)}`).join(' ') } : null };
                    }, spot);
                    const m = await capture(scn, size, `${prefix}pane_${NAMES[k]}`, { before, underOldTab });
                    if (w === 1180 && !prefix) (run.texts[scn] ||= {})[k] = await page.evaluate(() => [...document.querySelectorAll('#avereth-panes > .av-pane')].find((p) => p.open)?.innerText || '');
                    if (!deep) continue;
                    if (k === 'travel' && await jsClick('#avereth-travel [data-avereth-travel]:not(:disabled)')) {
                        await wait(220); await capture(scn, size, `${prefix}draft_wege`);
                        await jsClick('#avereth-action-clear'); await wait(80);
                    }
                    if (k === 'quests' && await jsClick('#avereth-quests [data-av-abandon]')) {
                        await wait(180); await capture(scn, size, `${prefix}confirm_aufgeben`);
                        await jsClick('#avereth-quests [data-av-abandon-no]'); await wait(80);
                    }
                    if (k === 'inventory') {
                        if (await jsClick('#avereth-inventory [data-av-drop-ask]')) { await wait(180); await capture(scn, size, `${prefix}confirm_fallenlassen`); await jsClick('#avereth-inventory [data-av-cancel]'); await wait(80); }
                        if (await jsClick('#avereth-inventory [data-av-give]')) { await wait(180); await capture(scn, size, `${prefix}confirm_geben`); await jsClick('#avereth-inventory [data-av-cancel]'); await wait(80); }
                    }
                    if (k === 'sheet') {
                        if (await jsClick('#avereth-sheet [data-av-pt-plus]:not(:disabled)')) {
                            await jsClick('#avereth-sheet [data-av-pt-plus]:not(:disabled)'); await jsClick('#avereth-sheet [data-av-assign]');
                            await wait(180); await capture(scn, size, `${prefix}confirm_verteilen`);
                            await jsClick('#avereth-sheet [data-av-growth-no]'); await jsClick('#avereth-sheet [data-av-pt-minus]:not(:disabled)'); await jsClick('#avereth-sheet [data-av-pt-minus]:not(:disabled)'); await wait(80);
                        }
                        if (await jsClick('#avereth-sheet [data-av-accept]:not(:disabled)')) { await wait(180); await capture(scn, size, `${prefix}confirm_wahl`); await jsClick('#avereth-sheet [data-av-growth-no]'); await wait(80); }
                        if (await jsClick('#avereth-sheet details[data-av-learn-box] > summary')) { await wait(200); await capture(scn, size, `${prefix}pane_charakter_lernen`); await jsClick('#avereth-sheet details[data-av-learn-box] > summary'); await wait(80); }
                    }
                    if (k === 'trade') {
                        const sold = await page.evaluate(() => { const s = document.querySelector('#avereth-trade select[aria-label="Waren und Gebote"]'); if (!s || ![...s.options].some((o) => o.value === 'inventory')) return false; s.dataset.prev = s.value; s.value = 'inventory'; s.dispatchEvent(new Event('change')); return true; });
                        if (sold) { await wait(200); await capture(scn, size, `${prefix}pane_handel_verkaufen`); await page.evaluate(() => { const s = document.querySelector('#avereth-trade select[aria-label="Waren und Gebote"]'); s.value = s.dataset.prev; s.dispatchEvent(new Event('change')); }); }
                    }
                } catch (e) { run.notes.push(`${scn} ${w}x${h} ${k}: ${String(e.message).split('\n')[0]}`); }
            }
            if (!deep) { await closeAll(); continue; }
            // the reply HUD (collapsed in "closed"), expanded
            try {
                await closeAll(); await bottom();
                const n = await page.evaluate(() => { const last = [...document.querySelectorAll('#chat .mes[is_user="false"]')].at(-1); const ds = [...(last?.querySelectorAll('.mes_text details[class*="avereth-hud"]') || [])]; let n = 0; for (const d of ds) if (!d.open) { d.open = true; d.dataset.viewOpened = '1'; n++; } return { all: ds.length, opened: n }; });
                if (n.all) {
                    await bottom(); await capture(scn, size, `${prefix}hud_expanded`);
                    await page.evaluate(() => { const last = [...document.querySelectorAll('#chat .mes[is_user="false"]')].at(-1); const first = last?.querySelector('.mes_text details[class*="avereth-hud"]'); first?.scrollIntoView({ block: 'start' }); });
                    await capture(scn, size, `${prefix}hud_expanded_top`);
                    await page.evaluate(() => { for (const d of document.querySelectorAll('#chat details[data-view-opened]')) { d.open = false; delete d.dataset.viewOpened; } });
                }
                const tc = await page.evaluate(() => { const c = [...document.querySelectorAll('#chat .av-turncard')].at(-1); if (!c) return null; c.scrollIntoView({ block: 'center' }); return { details: !!c.querySelector('details') }; });
                if (tc) {
                    await capture(scn, size, `${prefix}turncard`);
                    if (tc.details) { await page.evaluate(() => { const c = [...document.querySelectorAll('#chat .av-turncard')].at(-1); c.querySelector('details').open = true; c.scrollIntoView({ block: 'center' }); }); await capture(scn, size, `${prefix}turncard_details`); await page.evaluate(() => { const c = [...document.querySelectorAll('#chat .av-turncard')].at(-1); c.querySelector('details').open = false; }); }
                }
                await bottom();
            } catch (e) { run.notes.push(`${scn} ${w}x${h} hud/card: ${String(e.message).split('\n')[0]}`); }
        }
        await page.setViewportSize({ width: 1180, height: 900 });
        await wait(200);
    }

    const scenarioParts = parts.filter((p) => SCEN[p]);
    try {
        // ---------------------------------------------------------------- the greeting and a fresh campaign
        if (parts.includes('creation')) {
            log('creation');
            await views('creation', { sizes: [[1180, 900], [760, 900]], deep: false });
            run.scenarios.creation = await page.evaluate(() => ({ length: SillyTavern.getContext().chat.length }));
            for (const text of ['Mage', 'Flame Lance + Arcane Wave']) {
                await page.fill('#send_textarea', text); await page.press('#send_textarea', 'Enter');
                await wait(600); await idle();
            }
            run.scenarios.fresh = await world();
            await views('fresh', { sizes: [[1180, 900], [760, 900]] });
            save();
        }
        // ---------------------------------------------------------------- the scenarios at five sizes
        for (const scn of scenarioParts) {
            log('scenario', scn);
            const e0 = errors();
            await seed(SCEN[scn]());
            run.scenarios[scn] = await world();
            if (!parts.includes('nobase')) await views(scn);
            if (parts.includes('w100')) {
                const v = await setChatWidth(100); await wait(300);
                run.scenarios[scn].w100 = v;
                await views(scn, { prefix: 'w100_', sizes: [[1600, 900], [1180, 900]], deep: false });
                await setChatWidth(50); await wait(300);
            }
            if (parts.includes('light')) {
                const prev = await colourNow();
                await setColours(LIGHT); await wait(400);
                await views(scn, { prefix: 'light_', sizes: [[1180, 900]] });
                run.scenarios[scn].lightColours = await page.evaluate(() => {
                    const cs = (sel, props) => { const e = document.querySelector(sel); if (!e) return null; const c = getComputedStyle(e); return Object.fromEntries(props.map((p) => [p, c[p]])); };
                    return { body: cs('body', ['color', 'backgroundColor']), mes: cs('#chat .mes', ['color', 'backgroundColor']), mesText: cs('#chat .last_mes .mes_text', ['color']), hub: cs('#avereth-action-composer', ['color', 'backgroundImage', 'backgroundColor']),
                        tab: cs('#avereth-tabs .av-tab', ['color', 'backgroundColor']), status: cs('#avereth-action-status', ['color']), card: cs('#chat .av-turncard', ['color', 'backgroundImage']), hud: cs('#chat .mes_text details[class*="avereth-hud"]', ['color', 'backgroundImage']),
                        sent: cs('#chat small[class*="avereth-action-sent"]', ['color', 'opacity']), sysPanel: cs('#chat .mes_text [class*="avereth-system-panel"]', ['color', 'backgroundImage']), textarea: cs('#send_textarea', ['color', 'backgroundColor']),
                        meterMax: cs('#avereth-statusbar .av-meter-num small', ['color', 'opacity']), meterNum: cs('#avereth-statusbar .av-meter-num', ['color']), headingCount: cs('#avereth-panes .av-h small', ['color', 'opacity']), tabCount: cs('#avereth-tabs .av-tab-count', ['color', 'opacity']),
                        markSmall: cs('#avereth-statusbar .av-mark small', ['color', 'opacity']), partyLine: cs('#chat .mes_text [class*="avereth-party"]', ['color', 'opacity']), smallRule: (() => { const e = document.createElement('small'); document.body.append(e); const c = getComputedStyle(e); const o = { color: c.color, opacity: c.opacity }; e.remove(); return o; })() };
                });
                const back = Object.fromEntries(Object.entries(prev).filter(([, v]) => v));
                if (Object.keys(back).length === Object.keys(LIGHT).length) await setColours(back); else run.notes.push('light: previous colours not readable; the settings file is restored by the runner');
                await wait(300);
            }
            run.scenarios[scn].errorsDuring = { before: e0, after: errors() };
            save();
        }
        // ---------------------------------------------------------------- a resized window against a fresh load
        if (parts.includes('reload')) {
            log('reload check');
            await seed(SCEN.town());
            const res = {};
            for (const [w, h] of [[760, 900], [1000, 800], [1180, 900]]) {
                await page.setViewportSize({ width: w, height: h }); await wait(400); await closeAll(); await bottom();
                const a = await page.evaluate(MEASURE);
                const opened = await reloadSameChat(); await bottom(); await wait(300);
                const b = await page.evaluate(MEASURE);
                await shot(`reload_${w}x${h}_closed`);
                const pick = (m) => ({ sheldW: m.sheld?.w, hubW: m.hub?.w, hubH: m.hub?.h, statusH: m.statusbar?.h, tabH: m.tabrow?.h, tabRows: m.tabRows, chatH: m.chatClientH, labels: m.tabLabels, hubFont: m.hubFont });
                res[`${w}x${h}`] = { resized: pick(a), loaded: pick(b), opened, chatLength: await page.evaluate(() => SillyTavern.getContext().chat.length) };
            }
            run.probes.reload = res;
            await page.setViewportSize({ width: 1180, height: 900 });
            save();
        }
        // ---------------------------------------------------------------- the interaction probes
        const P = run.probes;
        const TEXT = 'I look over the stalls for a whetstone.';
        const since = (n) => calls.slice(n).map((c) => c.purpose);
        const probe = async (key, work) => { if (!parts.includes(key)) return; log('probe', key); const e0 = errors(); try { P[key] = {}; await work(P[key]); } catch (e) { (P[key] ||= {}).error = String(e.stack || e).split('\n').slice(0, 4).join(' | '); await shot(`probe_${key}_error`); } P[key].errors = { before: e0, after: errors() }; save(); };

        // a) a typed sentence, then a system action
        await probe('pa', async (r) => {
            await page.setViewportSize({ width: 1180, height: 900 });
            await seed(SCEN.market());
            r.start = await world();
            await page.fill('#send_textarea', TEXT);
            await openPane('inventory');
            r.steps = [];
            for (const [name, sel] of [['Ablegen (unequip weapon)', '#avereth-inventory [data-av-unequip="weapon"]'], ['Benutzen (use-now ration)', '#avereth-inventory [data-av-use-now]'], ['Fallen lassen (drop)', '#avereth-inventory [data-av-drop]']]) {
                const n = calls.length, before = await world();
                const found = await page.locator(sel).count();
                if (found) await page.locator(sel).first().click();
                await wait(600);
                const after = await world();
                r.steps.push({ action: name, found, ui: await ui(), sent: after.length - before.length, events: after.events - before.events, calls: since(n) });
            }
            await shot('probe_a_text_then_system');
            // the same with a typed turn of a pane: "Benutzen…" (a draft) and "Geben…" (sends at once when the input is empty)
            const n = calls.length, before = await world();
            if (await page.locator('#avereth-inventory [data-av-use-turn]').count()) await page.locator('#avereth-inventory [data-av-use-turn]').first().click();
            await wait(400);
            r.useTurn = { ui: await ui(), sent: (await world()).length - before.length, calls: since(n) };
            await shot('probe_a_text_then_typed_turn');
            await jsClick('#avereth-action-clear'); await wait(150);
            r.afterRemove = await ui();
            if (await page.locator('#avereth-inventory [data-av-give]').count()) {
                await page.locator('#avereth-inventory [data-av-give]').first().click(); await wait(200);
                await page.locator('#avereth-inventory [data-av-give-yes]').first().click(); await wait(500);
                r.giveWithText = { ui: await ui(), sent: (await world()).length - before.length, calls: since(n) };
                await shot('probe_a_text_then_give');
                await jsClick('#avereth-action-clear'); await wait(150);
            }
            // "Ansprechen…" with a typed sentence
            await openPane('present');
            if (await page.locator('#avereth-present [data-av-talk]').count()) { await page.locator('#avereth-present [data-av-talk]').first().click(); await wait(250); r.talkWithText = await ui(); }
            await page.fill('#send_textarea', ''); await wait(100);
            if (await page.locator('#avereth-present [data-av-talk]').count()) { await page.locator('#avereth-present [data-av-talk]').first().click(); await wait(250); r.talkEmpty = await ui(); await shot('probe_a_talk_draft'); }
            await page.fill('#send_textarea', '');
            r.end = await world();
        });

        // b) a typed sentence, then a draft (travel); a second destination; remove; a system command in the input; send
        await probe('pb', async (r) => {
            await page.setViewportSize({ width: 1180, height: 900 });
            await seed(SCEN.market());
            await page.fill('#send_textarea', TEXT);
            await openPane('travel');
            const keys = await page.evaluate(() => [...document.querySelectorAll('#avereth-travel [data-avereth-travel]:not(:disabled)')].map((b) => ({ key: b.dataset.averethTravel, label: b.querySelector('.av-option-title')?.textContent || '' })));
            r.options = keys.length;
            const n0 = calls.length, before = await world();
            const clickKey = (k) => page.evaluate((k) => { const b = [...document.querySelectorAll('#avereth-travel [data-avereth-travel]')].find((x) => x.dataset.averethTravel === k); b?.scrollIntoView({ block: 'nearest' }); b?.click(); return !!b; }, k);
            await clickKey(keys[0].key); await wait(300);
            r.first = { chose: keys[0], ui: await ui() };
            await shot('probe_b_draft_first');
            await clickKey(keys[1].key); await wait(300);
            r.second = { chose: keys[1], ui: await ui(), pressed: await page.evaluate(() => [...document.querySelectorAll('#avereth-travel [data-avereth-travel][aria-pressed="true"]')].map((b) => b.dataset.averethTravel)) };
            await shot('probe_b_draft_second');
            r.noSendYet = { sent: (await world()).length - before.length, calls: since(n0) };
            // with a draft waiting: a system action, another typed turn
            await openPane('inventory');
            await page.locator('#avereth-inventory [data-av-unequip="weapon"]').click(); await wait(400);
            r.systemWhileDraft = { ui: await ui(), sent: (await world()).length - before.length };
            if (await page.locator('#avereth-inventory [data-av-use-turn]').count()) { await page.locator('#avereth-inventory [data-av-use-turn]').first().click(); await wait(300); r.typedWhileDraft = { ui: await ui() }; }
            await shot('probe_b_draft_then_system');
            await jsClick('#avereth-action-clear'); await wait(200);
            r.afterRemove = await ui();
            // a system command in the input, then a destination
            await page.fill('#send_textarea', '#status');
            await openPane('travel'); await clickKey(keys[0].key); await wait(300);
            r.commandThenTravel = await ui();
            await page.fill('#send_textarea', TEXT);
            // send the sentence with a draft: what is sent, and how it is shown
            await clickKey(keys[0].key); await wait(300);
            const to = /^go:([^:]+):/.exec(keys[0].key)?.[1] || null;
            replies = { narrator: 'He shoulders his pack and goes. The way is short, and he arrives without trouble.', extract: JSON.stringify({ scene: 'here', expected: to ? { 1: { arrived: true, at: to, with: null } } : {}, deltas: to ? [{ seq: 1, type: 'arrive', at: to, with: null, forced_by: null }] : [], memory: null }) };
            const n1 = calls.length;
            await shot('probe_b_before_send');
            await page.press('#send_textarea', 'Enter');
            await wait(600); await idle();
            replies = null;
            const after = await world();
            r.sent = { to, sentMessages: after.length - before.length, calls: since(n1), at: [before.at, after.at], tail: after.tail, ui: await ui(), shownUser: await page.evaluate(() => [...document.querySelectorAll('#chat .mes[is_user="true"]')].at(-1)?.querySelector('.mes_text')?.innerText || '') };
            await bottom(); await shot('probe_b_after_send');
        });

        // c) a quick double click on a system action; clicks while a reply is generated or streamed
        await probe('pc', async (r) => {
            await page.setViewportSize({ width: 1180, height: 900 });
            await seed(SCEN.crypt());
            await openPane('inventory');
            const first = await page.evaluate(() => { const b = document.querySelector('#avereth-inventory [data-av-drop]'); return b ? { id: b.dataset.avDrop, row: b.closest('li')?.innerText.replace(/\s+/g, ' ').slice(0, 80) } : null; });
            let before = await world(), n = calls.length;
            await page.locator('#avereth-inventory [data-av-drop]').first().dblclick();
            await wait(500); await idle();
            let after = await world();
            const moved = (a, b) => Object.fromEntries(Object.keys(b.holders).filter((k) => a.holders[k] !== b.holders[k]).map((k) => [k, `${a.holders[k]} -> ${b.holders[k]}`]));
            r.dblclickDrop = { target: first, sentMessages: after.length - before.length, users: after.users - before.users, moved: moved(before, after), calls: since(n), ui: await ui(), tail: after.tail };
            await shot('probe_c_after_dblclick_drop');
            // how long is the pane's old button there after one click (the time a second click can still reach it)?
            await openPane('inventory');
            const t = await page.evaluate(async () => {
                const b = document.querySelector('#avereth-inventory [data-av-drop]'); if (!b) return null;
                const id = b.dataset.avDrop, len = SillyTavern.getContext().chat.length, t0 = performance.now(); b.click();
                const res = { id, redrawMs: null, twoMessagesMs: null, textareaClearedMs: null, paneOpenAfter: null };
                for (let i = 0; i < 400; i++) {
                    await new Promise((x) => setTimeout(x, 10));
                    const now = performance.now() - t0;
                    if (res.textareaClearedMs === null && !document.querySelector('#send_textarea').value) res.textareaClearedMs = Math.round(now);
                    if (res.twoMessagesMs === null && SillyTavern.getContext().chat.length >= len + 2) res.twoMessagesMs = Math.round(now);
                    if (res.redrawMs === null && !document.querySelector(`#avereth-inventory [data-av-drop="${CSS.escape(id)}"]`)) res.redrawMs = Math.round(now);
                    if (res.redrawMs !== null && res.twoMessagesMs !== null) break;
                }
                res.paneOpenAfter = document.querySelector('#avereth-inventory')?.open === true;
                return res;
            });
            await idle();
            r.systemActionTiming = t;
            // two clicks at the same spot with a pause (an impatient second click): what does the second one hit?
            r.spaced = [];
            for (const gap of [150, 300, 600, 1200]) {
                await seed(SCEN.crypt());
                await openPane('inventory');
                const btn = page.locator('#avereth-inventory [data-av-drop]').first();
                await btn.scrollIntoViewIfNeeded();
                const bb = await btn.boundingBox(), target = await btn.getAttribute('data-av-drop');
                before = await world(); n = calls.length;
                await page.mouse.click(bb.x + bb.width / 2, bb.y + bb.height / 2);
                await wait(gap);
                const under = await page.evaluate(({ x, y }) => { const e = document.elementFromPoint(x, y); const b = e?.closest?.('button'); return b ? { text: b.innerText, attrs: [...b.attributes].filter((a) => a.name.startsWith('data-av')).map((a) => `${a.name}=${a.value}`).join(' '), disabled: b.disabled, row: b.closest('li')?.innerText.replace(/\s+/g, ' ').slice(0, 70) || null } : { text: e ? e.tagName : null }; }, { x: bb.x + bb.width / 2, y: bb.y + bb.height / 2 });
                await page.mouse.click(bb.x + bb.width / 2, bb.y + bb.height / 2);
                await wait(700); await idle();
                after = await world();
                r.spaced.push({ gapMs: gap, firstTarget: target, underSecondClick: under, sentMessages: after.length - before.length, users: after.users - before.users, moved: moved(before, after), status: (await ui()).status, pane: (await ui()).pane });
            }
            await shot('probe_c_after_spaced_clicks');
            // clicks while a reply is being generated (not streamed)
            await seed(SCEN.market());
            before = await world(); n = calls.length;
            await page.fill('#send_textarea', 'I wait by the stall and watch the row. VIEW_SLOW');
            await page.press('#send_textarea', 'Enter');
            await page.waitForSelector('#mes_stop', { state: 'visible', timeout: 15000 });
            const during = {};
            await page.locator('#avereth-tab-inventory').click(); await wait(200);
            during.tabOpens = (await ui()).pane;
            await page.locator('#avereth-inventory [data-av-unequip="weapon"]').click(); await wait(250);
            during.unequip = (await ui()).status;
            await page.locator('#avereth-inventory [data-av-use-now]').first().click(); await wait(250);
            during.useNow = (await ui()).status;
            await shot('probe_c_during_generation');
            await page.locator('#avereth-tab-travel').click(); await wait(200);
            await jsClick('#avereth-travel [data-avereth-travel]:not(:disabled)'); await wait(250);
            during.travel = await ui();
            await page.locator('#avereth-tab-rest').click(); await wait(200);
            during.rest = await page.evaluate(() => ({ disabled: document.querySelector('#avereth-rest button').disabled, reason: document.querySelector('#avereth-rest-reason').textContent }));
            await page.locator('#avereth-tab-quests').click(); await wait(200);
            if (await jsClick('#avereth-quests [data-av-abandon]')) { await wait(150); await jsClick('#avereth-quests [data-av-abandon-yes]'); await wait(250); during.abandonYes = (await ui()).status; }
            await page.fill('#send_textarea', 'A second message typed during the lock.');
            await page.press('#send_textarea', 'Enter'); await wait(300);
            during.secondEnter = { ui: await ui(), stillGenerating: await page.evaluate(() => getComputedStyle(document.querySelector('#mes_stop')).display !== 'none') };
            during.midWorld = { length: (await world()).length };
            await idle();
            after = await world();
            r.duringGeneration = { ...during, sentMessages: after.length - before.length, users: after.users - before.users, calls: since(n), weapon: [before.weapon, after.weapon], ui: await ui(), tail: after.tail };
            await page.fill('#send_textarea', '');
            // clicks while a reply is streamed
            await seed(SCEN.market());
            const streamWas = await page.evaluate(() => { const was = $('#stream_toggle').prop('checked'); $('#stream_toggle').prop('checked', true).trigger('change'); return was; });
            before = await world(); n = calls.length;
            await page.fill('#send_textarea', 'I listen to the crowd for a while. VIEW_STREAM');
            await page.press('#send_textarea', 'Enter');
            await page.waitForFunction((len) => { const c = SillyTavern.getContext().chat; return c.length >= len + 2 && !c.at(-1).is_user && String(c.at(-1).mes || '').length > 40; }, before.length, { timeout: 30000, polling: 50 });
            const s1 = {};
            s1.lenAtClick = await page.evaluate(() => String(SillyTavern.getContext().chat.at(-1).mes || '').length);
            await page.locator('#avereth-tab-inventory').click(); await wait(200);
            s1.tabOpens = (await ui()).pane;
            await page.locator('#avereth-inventory [data-av-unequip="weapon"]').click(); await wait(250);
            s1.unequip = (await ui()).status;
            await page.locator('#avereth-tab-travel').click(); await wait(200);
            await jsClick('#avereth-travel [data-avereth-travel]:not(:disabled)'); await wait(250);
            s1.travel = (await ui()).status; s1.chip = (await ui()).chip;
            await shot('probe_c_during_stream');
            s1.lenLater = await page.evaluate(() => String(SillyTavern.getContext().chat.at(-1).mes || '').length);
            s1.stillStreaming = await page.evaluate(() => getComputedStyle(document.querySelector('#mes_stop')).display !== 'none');
            await idle();
            after = await world();
            r.duringStream = { ...s1, sentMessages: after.length - before.length, users: after.users - before.users, calls: calls.slice(n).map((c) => `${c.purpose}${c.stream ? ':stream' : ''}`), weapon: [before.weapon, after.weapon], finalLen: after.tail.at(-1).mes.length, finalChars: await page.evaluate(() => String(SillyTavern.getContext().chat.at(-1).mes || '').length), pane: (await ui()).pane };
            await page.evaluate((was) => { $('#stream_toggle').prop('checked', !!was).trigger('change'); }, streamWas);
        });

        // d) Escape, focus, keyboard reach, the focus ring
        await probe('pd', async (r) => {
            await page.setViewportSize({ width: 1180, height: 900 });
            await seed(SCEN.hall());
            const foc = () => page.evaluate(() => { const el = document.activeElement; if (!el || el === document.body) return 'body'; const cs = getComputedStyle(el); return { el: `${el.tagName.toLowerCase()}${el.id ? `#${el.id}` : ''}${typeof el.className === 'string' && el.className ? `.${el.className.trim().split(/\s+/).slice(0, 2).join('.')}` : ''}`, text: String(el.innerText || el.value || el.getAttribute('aria-label') || '').replace(/\s+/g, ' ').trim().slice(0, 36), inHub: !!el.closest('#avereth-action-composer'), ring: cs.boxShadow !== 'none' ? cs.boxShadow.slice(0, 90) : cs.outlineStyle !== 'none' ? `outline ${cs.outlineWidth} ${cs.outlineStyle} ${cs.outlineColor}` : 'none', focusVisible: el.matches(':focus-visible') }; });
            const openNow = () => page.evaluate(() => [...document.querySelectorAll('#avereth-panes > .av-pane')].find((p) => p.open)?.dataset.avTab || null);
            r.aria = await page.evaluate(() => ({ tablist: document.querySelector('#avereth-tabs')?.getAttribute('role'), label: document.querySelector('#avereth-tabs')?.getAttribute('aria-label'), tabindex0: document.querySelectorAll('#avereth-tabs .av-tab[tabindex="0"]').length,
                tabs: [...document.querySelectorAll('#avereth-tabs .av-tab')].filter((t) => !t.hidden).map((t) => `${t.dataset.avTab}:${t.getAttribute('role')}:sel=${t.getAttribute('aria-selected')}:ctl=${t.getAttribute('aria-controls')}:ti=${t.tabIndex}${t.disabled ? ':disabled' : ''}`),
                panes: [...document.querySelectorAll('#avereth-panes > .av-pane')].filter((p) => !p.hidden).map((p) => `${p.id}:${p.getAttribute('role')}:by=${p.getAttribute('aria-labelledby')}`) }));
            // 1 a pane opened by a click, Escape at once (the focus is on the tab)
            await page.locator('#avereth-tab-quests').click(); await wait(150);
            await page.keyboard.press('Escape'); await wait(150);
            r.escOnTab = { open: await openNow(), focus: await foc() };
            // 2 Escape with the focus inside the pane
            await page.locator('#avereth-tab-quests').click(); await wait(150);
            await page.keyboard.press('Tab'); await wait(80);
            r.tabIntoPane = await foc();
            await shot('probe_d_focus_in_pane');
            await page.keyboard.press('Escape'); await wait(150);
            r.escInPane = { open: await openNow(), focus: await foc() };
            // 3 Escape with the focus in the input while a pane is open
            await page.locator('#avereth-tab-quests').click(); await wait(150);
            await page.focus('#send_textarea');
            await page.keyboard.press('Escape'); await wait(200);
            r.escInTextarea = { open: await openNow(), focus: await foc() };
            await closeAll();
            // 4 from the input backwards with Shift+Tab (pane closed), then forwards with Tab
            await page.focus('#send_textarea');
            r.shiftTabFromInput = [];
            for (let i = 0; i < 8; i++) { await page.keyboard.press('Shift+Tab'); await wait(40); r.shiftTabFromInput.push(await foc()); }
            // 5 arrows on the tab row, Enter and Space
            await page.evaluate(() => document.querySelector('#avereth-tabs .av-tab[tabindex="0"]')?.focus());
            r.arrows = [];
            for (const key of ['ArrowRight', 'ArrowRight', 'ArrowLeft', 'End', 'Home', 'ArrowLeft']) { await page.keyboard.press(key); await wait(60); r.arrows.push({ key, focus: (await foc()).el, open: await openNow() }); }
            await page.evaluate(() => document.querySelector('#avereth-tab-quests')?.focus());
            await page.keyboard.press('Enter'); await wait(200);
            r.enterOpens = { open: await openNow(), focus: (await foc()).el };
            await page.keyboard.press('ArrowRight'); await wait(100);
            r.arrowWhileOpen = { open: await openNow(), focus: (await foc()).el, tabindex0: await page.evaluate(() => [...document.querySelectorAll('#avereth-tabs .av-tab[tabindex="0"]')].map((t) => t.dataset.avTab)) };
            await page.keyboard.press('Space'); await wait(200);
            r.spaceOnOtherTab = { open: await openNow(), focus: (await foc()).el };
            await closeAll();
            // 6 a whole keyboard path: open "Aufträge", walk its controls with Tab, open the confirm row with Enter, cancel
            await page.evaluate(() => document.querySelector('#avereth-tab-quests')?.focus());
            await page.keyboard.press('Enter'); await wait(200);
            r.walkPane = [];
            for (let i = 0; i < 9; i++) { await page.keyboard.press('Tab'); await wait(40); const f = await foc(); r.walkPane.push(f); if (f !== 'body' && /Aufgeben/.test(f.text)) break; }
            await shot('probe_d_focus_ring_button');
            await page.keyboard.press('Enter'); await wait(200);
            r.confirmByKeyboard = { rows: (await ui()).confirmRows, focus: await foc() };
            await shot('probe_d_confirm_focus');
            await page.keyboard.press('Enter'); await wait(200);
            r.cancelByKeyboard = { rows: (await ui()).confirmRows, focus: await foc(), sent: (await world()).length };
            // 7 the focus ring on a tab reached by keyboard
            await page.evaluate(() => document.querySelector('#avereth-tab-quests')?.focus());
            await page.keyboard.press('ArrowRight'); await wait(80);
            r.ringOnTab = await foc();
            await shot('probe_d_focus_ring_tab');
            await page.keyboard.press('Escape'); await wait(150);
            r.escAfterArrow = { open: await openNow(), focus: await foc() };
            // 8 Tab from the tab row with no pane open: where does it go?
            await closeAll();
            await page.evaluate(() => document.querySelector('#avereth-tabs .av-tab[tabindex="0"]')?.focus());
            r.tabFromRowClosed = [];
            for (let i = 0; i < 5; i++) { await page.keyboard.press('Tab'); await wait(40); r.tabFromRowClosed.push(await foc()); }
            // 9 a closed tab in a fight: reachable? what does it say?
            await seed(SCEN.fight());
            await page.evaluate(() => document.querySelector('#avereth-tabs .av-tab[tabindex="0"]')?.focus());
            r.fightArrows = [];
            for (let i = 0; i < 6; i++) { await page.keyboard.press('ArrowRight'); await wait(50); r.fightArrows.push((await foc()).el); }
            r.fightWhy = await page.evaluate(() => ({ why: document.querySelector('.av-tabs-why')?.textContent, disabled: [...document.querySelectorAll('#avereth-tabs .av-tab:disabled')].filter((t) => !t.hidden).map((t) => `${t.dataset.avTab}:${t.title}`) }));
            await shot('probe_d_fight_tabs');
        });

        // e) a pane open, then a turn: does the pane stay, does the view follow, is the turn card in view?
        await probe('pe', async (r) => {
            r.runs = [];
            for (const [w, h] of [[1180, 900], [1000, 800]]) {
                await page.setViewportSize({ width: w, height: h });
                await seed(SCEN.hall());
                await bottom();
                await openPane('quests');
                const n = calls.length, before = await world();
                await page.locator('#avereth-quests [data-av-turnin]').first().click();
                await wait(600); await idle(); await wait(500);
                const after = await world();
                const m = await page.evaluate(MEASURE);
                await shot(`probe_e_${w}x${h}_after_turnin`);
                const one = { size: `${w}x${h}`, turnIn: { sentMessages: after.length - before.length, calls: since(n), paneAfter: m.pane?.key || null, chatH: m.chatClientH, chatPos: m.chatPos, card: m.turncard ? { inLast: m.turncard.inLast, visiblePx: m.turncard.visiblePx, h: m.turncard.r.h, text: m.turncard.text } : null, hubH: m.hub.h, tail: after.tail.slice(-2) } };
                // free text with a pane open
                await openPane('inventory'); await bottom();
                const n2 = calls.length, b2 = await world();
                await page.fill('#send_textarea', 'I look around the hall and listen.');
                await page.press('#send_textarea', 'Enter');
                await wait(600); await idle(); await wait(500);
                const a2 = await world(), m2 = await page.evaluate(MEASURE);
                await shot(`probe_e_${w}x${h}_after_freetext`);
                one.freeText = { sentMessages: a2.length - b2.length, calls: since(n2), paneAfter: m2.pane?.key || null, chatH: m2.chatClientH, chatPos: m2.chatPos, card: m2.turncard ? { inLast: m2.turncard.inLast, visiblePx: m2.turncard.visiblePx, text: m2.turncard.text } : null, tail: a2.tail.slice(-2) };
                // a system action with the pane open (the answer is a System panel)
                await openPane('inventory'); await bottom();
                const b3 = await world();
                await page.locator('#avereth-inventory [data-av-unequip="weapon"]').click();
                await wait(500); await idle(); await wait(400);
                const a3 = await world(), m3 = await page.evaluate(MEASURE);
                await shot(`probe_e_${w}x${h}_after_system_action`);
                one.systemAction = { sentMessages: a3.length - b3.length, paneAfter: m3.pane?.key || null, chatH: m3.chatClientH, chatPos: m3.chatPos, card: m3.turncard ? { inLast: m3.turncard.inLast, visiblePx: m3.turncard.visiblePx, text: m3.turncard.text } : null, tail: a3.tail.slice(-2), status: m3.actionStatus };
                r.runs.push(one);
            }
        });

        // f) after a system action: swipe, regenerate, delete
        await probe('pf', async (r) => {
            await page.setViewportSize({ width: 1180, height: 900 });
            await seed(SCEN.market());
            const s0 = await world();
            await openPane('inventory');
            await page.locator('#avereth-inventory [data-av-unequip="weapon"]').click();
            await wait(500); await idle();
            const s1 = await world();
            r.afterAction = { weapon: [s0.weapon, s1.weapon], sentMessages: s1.length - s0.length, tail: s1.tail.slice(-2) };
            const lastDom = () => page.evaluate(() => {
                const last = document.querySelector('#chat .last_mes'); if (!last) return null;
                const see = (sel) => { const e = last.querySelector(sel); if (!e) return 'absent'; const c = getComputedStyle(e); return e.getClientRects().length && c.display !== 'none' && c.visibility !== 'hidden' && Number(c.opacity) > 0.05 ? `visible(opacity ${c.opacity})` : `hidden(display ${c.display}, opacity ${c.opacity})`; };
                return { mesid: last.getAttribute('mesid'), is_user: last.getAttribute('is_user'), is_system: last.getAttribute('is_system'), swipeRight: see('.swipe_right'), swipeLeft: see('.swipe_left'), text: last.querySelector('.mes_text').innerText.replace(/\s+/g, ' ').slice(0, 160),
                    regenerateOption: (() => { const o = document.querySelector('#option_regenerate'); return o ? getComputedStyle(o).display : 'absent'; })() };
            });
            r.lastMessage = await lastDom();
            await bottom(); await shot('probe_f_after_system_action');
            // the swipe arrow of the System answer, if SillyTavern shows one
            let n = calls.length;
            if (/^visible/.test(r.lastMessage.swipeRight)) {
                await page.locator('#chat .last_mes .swipe_right').click({ timeout: 3000 }).catch((e) => { r.swipeClickError = String(e.message).split('\n')[0]; });
                await page.waitForFunction(() => getComputedStyle(document.querySelector('#mes_stop')).display !== 'none', null, { timeout: 3000 }).catch(() => {});
                await idle(); await wait(400);
                const s2 = await world();
                r.swipe = { calls: since(n), weapon: s2.weapon, length: [s1.length, s2.length], errors: s2.errors, tail: s2.tail.slice(-3), last: await lastDom(), status: (await ui()).status, toasts: (await ui()).toasts };
                await bottom(); await shot('probe_f_after_swipe');
            } else r.swipe = 'no swipe arrow shown on the System answer';
            // regenerate from the options menu
            const s2 = await world(); n = calls.length;
            await page.evaluate(() => document.querySelector('#option_regenerate')?.click());
            await page.waitForFunction(() => getComputedStyle(document.querySelector('#mes_stop')).display !== 'none', null, { timeout: 3000 }).catch(() => {});
            await idle(); await wait(500);
            const s3 = await world();
            r.regenerate = { calls: since(n), weapon: [s2.weapon, s3.weapon], length: [s2.length, s3.length], users: [s2.users, s3.users], errors: s3.errors, events: [s2.events, s3.events], tail: s3.tail.slice(-3), last: await lastDom(), status: (await ui()).status, toasts: (await ui()).toasts };
            await bottom(); await shot('probe_f_after_regenerate');
            // delete the system action through SillyTavern's own "Delete messages" (from the #unequip message to the end)
            await seed(SCEN.market());
            await openPane('inventory');
            await page.locator('#avereth-inventory [data-av-unequip="weapon"]').click();
            await wait(500); await idle();
            const d0 = await world();
            const shownBefore = await page.evaluate(() => ({ worn: document.querySelector('#avereth-inventory .av-equipped')?.innerText.replace(/\s+/g, ' ') || '', status: document.querySelector('#avereth-statusbar')?.innerText.replace(/\s+/g, ' ') }));
            await page.evaluate(() => document.querySelector('#option_delete_mes')?.click());
            await wait(400);
            const userId = await page.evaluate(() => [...document.querySelectorAll('#chat .mes[is_user="true"]')].at(-1)?.getAttribute('mesid'));
            await page.locator(`#chat .mes[mesid="${userId}"]`).click({ position: { x: 60, y: 12 } }).catch(async () => { await page.evaluate((id) => document.querySelector(`#chat .mes[mesid="${id}"]`)?.click(), userId); });
            await wait(300);
            await shot('probe_f_delete_mode');
            await page.evaluate(() => document.querySelector('#dialogue_del_mes_ok')?.click());
            await wait(1500); await idle();
            const d1 = await world();
            const shownAfter = await page.evaluate(() => ({ paneOpen: [...document.querySelectorAll('#avereth-panes > .av-pane')].find((p) => p.open)?.dataset.avTab || null, worn: document.querySelector('#avereth-inventory .av-equipped')?.innerText.replace(/\s+/g, ' ') || '', status: document.querySelector('#avereth-statusbar')?.innerText.replace(/\s+/g, ' ') }));
            await openPane('inventory');
            const wornAfter = await page.evaluate(() => document.querySelector('#avereth-inventory .av-equipped')?.innerText.replace(/\s+/g, ' ') || '');
            r.delete = { deletedFrom: userId, length: [d0.length, d1.length], weapon: [d0.weapon, d1.weapon], errors: d1.errors, shownBefore, shownAfter, wornAfterOpen: wornAfter, status: (await ui()).status };
            await shot('probe_f_after_delete');
        });

        // g) another chat without a campaign, and back
        await probe('pg', async (r) => {
            await page.setViewportSize({ width: 1180, height: 900 });
            await seed(SCEN.town());
            await openPane('inventory');
            const ids = await page.evaluate((card) => { const c = SillyTavern.getContext(); return { av: c.characters.findIndex((x) => x.name === card), other: c.characters.findIndex((x) => x.name !== card), names: c.characters.map((x) => x.name) }; }, card);
            r.characters = ids;
            const look = () => page.evaluate(() => {
                const box = document.querySelector('#avereth-action-composer'), c = SillyTavern.getContext();
                return { character: c.characters[c.characterId]?.name, chatLength: c.chat.length, hubHidden: !box || box.hidden || !box.getClientRects().length, hubInDom: !!box, statusText: (document.querySelector('#avereth-statusbar')?.innerText || '').replace(/\s+/g, ' ').slice(0, 80),
                    openPane: [...document.querySelectorAll('#avereth-panes > .av-pane')].find((p) => p.open)?.dataset.avTab || null, turncards: document.querySelectorAll('#chat .av-turncard').length, bg: document.querySelector('#avereth-scene-bg')?.className || null,
                    textareaUsable: !document.querySelector('#send_textarea').disabled, actionStatus: document.querySelector('#avereth-action-status')?.textContent || '', formH: Math.round(document.querySelector('#form_sheld').getBoundingClientRect().height) };
            });
            r.before = await look();
            const e0 = errors();
            await page.evaluate(async (id) => { await SillyTavern.getContext().selectCharacterById(String(id)); }, ids.other);
            await page.waitForFunction((name) => { const c = SillyTavern.getContext(); return c.characters[c.characterId]?.name !== name && c.chat.length >= 1; }, card, { timeout: 30000 });
            await wait(1500);
            r.other = await look();
            await shot('probe_g_other_chat');
            r.errorsAfterLeaving = errors();
            await page.evaluate(async (id) => { await SillyTavern.getContext().selectCharacterById(String(id)); }, ids.av);
            await page.waitForFunction((name) => { const c = SillyTavern.getContext(); return c.characters[c.characterId]?.name === name && c.chat.length >= 1; }, card, { timeout: 30000 });
            await wait(2000); await idle();
            r.back = await look();
            r.backWorld = await world().then((w) => ({ length: w.length, place: w.place, errors: w.errors }));
            await shot('probe_g_back');
            // twice more, quickly
            for (let i = 0; i < 2; i++) {
                await page.evaluate(async (id) => { await SillyTavern.getContext().selectCharacterById(String(id)); }, ids.other); await wait(900);
                await page.evaluate(async (id) => { await SillyTavern.getContext().selectCharacterById(String(id)); }, ids.av); await wait(1200);
            }
            await idle();
            r.afterQuickSwitches = await look();
            r.errorsDelta = { before: e0, after: errors(), new: lists.pageErrors.concat(lists.consoleErrors).filter((x) => x.at >= Date.now() - 60000).map((x) => x.text).slice(0, 6) };
        });
        // i) the save race under quick system actions (asked by the lead reviewer): about ten one-click system actions
        // with 0, 150 and 600 ms between the appearing of one panel and the next click, a double click, and a burst
        await probe('pi', async (r) => {
            await page.setViewportSize({ width: 1180, height: 900 });
            const INV = { tab: '#avereth-tab-inventory', pane: '#avereth-inventory' }, PRES = { tab: '#avereth-tab-present', pane: '#avereth-present' };
            const STEPS = [
                { name: 'equip the spare staff', ...INV, sel: '[data-av-equip]' },
                { name: 'unequip weapon', ...INV, sel: '[data-av-unequip="weapon"]' },
                { name: 'equip a staff again', ...INV, sel: '[data-av-equip]' },
                { name: 'drop bones', ...INV, sel: '[data-av-drop="obj.loot.risen_bones.bone.f"]' },
                { name: 'take bones back', ...PRES, sel: '[data-av-take="obj.loot.risen_bones.bone.f"]' },
                { name: 'eat the ration', ...INV, sel: '[data-av-use-now]' },
                { name: 'unequip armor', ...INV, sel: '[data-av-unequip="armor"]' },
                { name: 'equip armor again', ...INV, sel: '[data-av-equip]', text: 'Robes' },
                { name: 'drop dust', ...INV, sel: '[data-av-drop="obj.loot.risen_bones.dust.f"]' },
                { name: 'take dust back', ...PRES, sel: '[data-av-take="obj.loot.risen_bones.dust.f"]' },
                { name: 'unequip clothing (double click)', ...INV, sel: '[data-av-unequip="clothing"]', double: true },
            ];
            /* eslint-disable no-undef */
            const SERIES = async ({ steps, gap, retryMs, maxTries }) => {
                const sleep = (ms) => new Promise((x) => setTimeout(x, ms));
                const C = () => SillyTavern.getContext().chat;
                const status = () => document.querySelector('#avereth-action-status')?.textContent || '';
                const retryShown = () => { const b = document.querySelector('#avereth-action-retry'); return !!b && !b.hidden; };
                const ta = () => document.querySelector('#send_textarea');
                const out = [], seen = new Set(), t00 = performance.now();
                const watch = setInterval(() => { seen.add(status()); if (retryShown()) seen.add('RETRY BUTTON SHOWN'); }, 20);
                try {
                    for (const step of steps) {
                        const e = { name: step.name, accepted: false, refused: [], id: null };
                        let missing = 0;
                        for (let i = 0; i < maxTries && !e.accepted; i++) {
                            if (ta().value.trim()) { e.stuck = { textarea: ta().value, status: status(), why: 'input not empty before the click' }; break; }
                            const pane = document.querySelector(step.pane);
                            if (!pane.open) { document.querySelector(step.tab).click(); await sleep(0); }
                            const b = [...pane.querySelectorAll(step.sel)].find((x) => !step.text || (x.closest('li')?.innerText || '').includes(step.text));
                            if (!b) { if (++missing >= 4) { e.missing = true; e.paneText = pane.innerText.replace(/\s+/g, " ").slice(-420); break; } await sleep(retryMs); continue; }
                            e.id = [...b.attributes].find((a) => a.name.startsWith('data-av'))?.value || null;
                            const len = C().length, t0 = performance.now();
                            b.click(); if (step.double) b.click();
                            const typed = ta().value;
                            if (!typed.startsWith('#')) {
                                const reason = status();
                                e.refused.push({ at: Math.round(t0 - t00), reason });
                                if (e.refused.filter((x) => x.reason === reason).length >= 8) { e.gaveUp = reason; break; }
                                await sleep(retryMs); continue;
                            }
                            e.command = typed;
                            let done = false;
                            for (let k = 0; k < 1600; k++) {
                                await sleep(5);
                                if (C().length >= len + 2 && document.querySelector(`#chat .mes[mesid="${len + 1}"] .mes_text`)?.textContent.trim()) { done = true; break; }
                                if (k > 400 && ta().value === typed && C().length === len) break;
                            }
                            e.ms = Math.round(performance.now() - t0);
                            if (done) { e.accepted = true; e.grew = C().length - len; e.statusAtPanel = status(); e.panel = String(C()[len + 1]?.mes || '').replace(/\s+/g, ' ').slice(0, 90); }
                            else { e.stuck = { textarea: ta().value, grew: C().length - len, status: status(), why: 'written into the input, no panel within the wait' }; break; }
                        }
                        out.push(e);
                        if (e.stuck) break;
                        await sleep(gap);
                    }
                } finally { clearInterval(watch); }
                return { steps: out, totalMs: Math.round(performance.now() - t00), statusAtEnd: status(), retryAtEnd: retryShown(), textareaAtEnd: ta().value, statusesSeen: [...seen] };
            };
            /* eslint-enable no-undef */
            const settle = async () => { await idle(); await page.evaluate(async () => { const host = await import('/script.js'); for (let quiet = 0, i = 0; quiet < 8 && i < 400; i++) { await new Promise((x) => setTimeout(x, 50)); quiet = host.isChatSaving ? 0 : quiet + 1; } }); await wait(600); };
            const pick = (w) => ({ length: w.length, users: w.users, events: w.events, errors: w.errors, minute: w.minute, weapon: w.weapon, coin: w.coin, hp: w.hp, mp: w.mp, holders: w.holders });
            const disk = () => { try { const f = fs.readdirSync(chatDir).filter((x) => x.endsWith('.jsonl')).map((x) => ({ x, t: fs.statSync(path.join(chatDir, x)).mtimeMs })).sort((a, b) => b.t - a.t)[0]; const lines = fs.readFileSync(path.join(chatDir, f.x), 'utf8').split('\n').filter(Boolean); const last = JSON.parse(lines.at(-1)); return { file: f.x, messages: lines.length - 1, lastMes: String(last.mes || '').replace(/\s+/g, ' ').slice(0, 60), revision: JSON.parse(lines[0]).chat_metadata?.avereth_save_revision ?? null }; } catch (e) { return { error: String(e.message) }; } };
            const paneState = () => page.evaluate(() => ({ worn: [...document.querySelectorAll('#avereth-inventory .av-equipped .av-chip')].map((c) => c.innerText.replace(/\s*Ablegen\s*$/, '').trim()), rows: [...document.querySelectorAll('#avereth-inventory .av-list > li')].map((li) => li.firstChild?.textContent?.trim() + (li.innerText.match(/×\d+/)?.[0] || '')),
                projection: globalThis.averethProjection?.verify?.() ?? null }));
            const reloadPage = reloadSameChat;
            r.series = [];
            for (const gap of [0, 150, 600]) {
                await seed(SCEN.crypt());
                const e0 = errors(), w0 = await world(), n0 = calls.length;
                const res = await page.evaluate(SERIES, { steps: STEPS, gap, retryMs: 160, maxTries: 30 });
                await settle();
                const w1 = await world();
                await openPane('inventory');
                const pane1 = await paneState();
                const accepted = res.steps.filter((s) => s.accepted).length, commands = w1.users - w0.users, panels = (w1.length - w0.length) - commands;
                const one = { gapMs: gap, accepted, commandsInChat: commands, panelsInChat: panels, bookedExactlyOnce: accepted === commands && commands === panels, foldErrors: w1.errors, modelCalls: since(n0),
                    refusedClicks: res.steps.reduce((n, s) => n + s.refused.length, 0), refusalReasons: Object.entries(res.steps.flatMap((s) => s.refused.map((x) => x.reason)).reduce((o, x) => { o[x] = (o[x] || 0) + 1; return o; }, {})),
                    stuck: res.steps.filter((s) => s.stuck).map((s) => ({ step: s.name, ...s.stuck })), missing: res.steps.filter((s) => s.missing).map((s) => ({ step: s.name, pane: s.paneText })), gaveUp: res.steps.filter((s) => s.gaveUp).map((s) => `${s.name}: ${s.gaveUp}`),
                    steps: res.steps.map((s) => ({ name: s.name, accepted: s.accepted, ms: s.ms ?? null, refused: s.refused.length, command: s.command || null, panel: s.panel || null })),
                    totalMs: res.totalMs, statusesSeen: res.statusesSeen, statusAtEnd: res.statusAtEnd, retryAtEnd: res.retryAtEnd, textareaAtEnd: res.textareaAtEnd,
                    change: { weapon: [w0.weapon, w1.weapon], moved: Object.fromEntries(Object.keys(w1.holders).filter((k) => w0.holders[k] !== w1.holders[k]).map((k) => [k, `${w0.holders[k]} -> ${w1.holders[k]}`])) }, pane: pane1 };
                // the next normal message
                const n1 = calls.length;
                await page.fill('#send_textarea', 'I take a breath and look around.'); await page.press('#send_textarea', 'Enter');
                await wait(700); await settle();
                const w2 = await world();
                one.nextMessage = { grew: w2.length - w1.length, calls: since(n1), lastIsReply: !w2.tail.at(-1).user && !w2.tail.at(-1).system, status: (await ui()).status, retry: await page.evaluate(() => !document.querySelector('#avereth-action-retry').hidden) };
                // what is on disk, and what a reload of the page shows
                one.disk = disk();
                one.diskEqualsMemory = one.disk.messages === w2.length;
                one.reopened = await reloadPage();
                const w3 = await world();
                one.reload = { same: JSON.stringify(pick(w2)) === JSON.stringify(pick(w3)), length: [w2.length, w3.length], events: [w2.events, w3.events], weapon: [w2.weapon, w3.weapon], errors: w3.errors, status: (await ui()).status };
                await openPane('inventory');
                one.paneAfterReload = await paneState();
                one.paneSameAfterReload = JSON.stringify(one.paneAfterReload.worn) === JSON.stringify(pane1.worn) && JSON.stringify(one.paneAfterReload.rows) === JSON.stringify(pane1.rows);
                one.errors = { before: e0, after: errors(), texts: lists.pageErrors.concat(lists.consoleErrors).slice(e0.page + e0.console).map((x) => x.text).slice(0, 6) };
                r.series.push(one);
                await shot(`probe_i_gap${gap}_end`);
                save();
            }
            // a burst: twelve clicks 70 ms apart on whatever "Fallen lassen" is first (far beyond ordinary play)
            await seed(SCEN.crypt());
            const e0 = errors(), w0 = await world();
            await openPane('inventory');
            const burst = await page.evaluate(async () => {
                const sleep = (ms) => new Promise((x) => setTimeout(x, ms));
                const seen = new Set(), clicks = [];
                const status = () => document.querySelector('#avereth-action-status')?.textContent || '';
                for (let i = 0; i < 12; i++) {
                    const b = document.querySelector('#avereth-inventory [data-av-drop]');
                    const before = document.querySelector('#send_textarea').value;
                    b?.click();
                    const after = document.querySelector('#send_textarea').value;
                    clicks.push({ i, id: b?.dataset.avDrop || null, wrote: after !== before && after.startsWith('#'), status: status() });
                    seen.add(status());
                    await sleep(70);
                }
                return { clicks, seen: [...seen], retry: !document.querySelector('#avereth-action-retry').hidden };
            });
            await settle();
            const w1 = await world();
            r.burst = { clicks: burst.clicks.map((c) => `${c.i}:${c.wrote ? 'sent' : 'refused'}:${c.status.slice(0, 40)}`), wrote: burst.clicks.filter((c) => c.wrote).length, commandsInChat: w1.users - w0.users, panelsInChat: (w1.length - w0.length) - (w1.users - w0.users), foldErrors: w1.errors,
                moved: Object.fromEntries(Object.keys(w1.holders).filter((k) => w0.holders[k] !== w1.holders[k]).map((k) => [k, `${w0.holders[k]} -> ${w1.holders[k]}`])), statusAtEnd: (await ui()).status, retry: await page.evaluate(() => !document.querySelector('#avereth-action-retry').hidden), textarea: (await ui()).textarea,
                disk: disk(), errors: { before: e0, after: errors() } };
            r.burst.diskEqualsMemory = r.burst.disk.messages === w1.length;
            await shot('probe_i_burst_end');
            // back and forth between two chats right after a system action (a chat change while its save may still run)
            await seed(SCEN.crypt());
            const ids = await page.evaluate((card) => { const c = SillyTavern.getContext(); return { av: c.characters.findIndex((x) => x.name === card), other: c.characters.findIndex((x) => x.name !== card) }; }, card);
            const e1 = errors(), s0 = await world();
            await openPane('inventory');
            await page.evaluate(() => document.querySelector('#avereth-inventory [data-av-unequip="weapon"]')?.click());
            await page.waitForFunction((len) => SillyTavern.getContext().chat.length >= len + 2, s0.length, { timeout: 10000 });
            const memory = await world();
            await page.evaluate(async (id) => { await SillyTavern.getContext().selectCharacterById(String(id)); }, ids.other);
            await wait(1500);
            await page.evaluate(async (id) => { await SillyTavern.getContext().selectCharacterById(String(id)); }, ids.av);
            await page.waitForFunction((name) => { const c = SillyTavern.getContext(); return c.characters[c.characterId]?.name === name && c.chat.length >= 1; }, card, { timeout: 30000 });
            await wait(2000); await idle();
            const back = await world();
            r.switchRightAfterAction = { memoryBeforeSwitch: { length: memory.length, weapon: memory.weapon }, afterReturn: { length: back.length, weapon: back.weapon, errors: back.errors }, lost: back.length < memory.length, status: (await ui()).status, retry: await page.evaluate(() => !document.querySelector('#avereth-action-retry').hidden), disk: disk(),
                errors: { before: e1, after: errors(), texts: lists.pageErrors.concat(lists.consoleErrors).slice(e1.page + e1.console).map((x) => x.text).slice(0, 6) } };
            await shot('probe_i_switch_after_action');
        });

        // j) a typed turn, and a system action or another action while its reply or its world reading is still being worked on
        await probe('pj', async (r) => {
            await page.setViewportSize({ width: 1180, height: 900 });
            const status = async () => (await ui()).status;
            const pendingWorld = () => page.waitForFunction(() => { const m = SillyTavern.getContext().chat.at(-1); return !m?.is_user && m?.extra?.avereth?.extraction?.status === 'pending'; }, null, { timeout: 30000, polling: 40 });
            const poke = async (label) => {
                const o = { label };
                await page.locator('#avereth-tab-inventory').click(); await wait(120);
                o.inventoryOpens = (await ui()).pane === 'inventory';
                o.unequip = await page.evaluate(() => { const b = document.querySelector('#avereth-inventory [data-av-unequip="weapon"]'); if (!b) return 'no button'; b.click(); return `${document.querySelector('#avereth-action-status').textContent} | input="${document.querySelector('#send_textarea').value}"`; });
                o.equip = await page.evaluate(() => { const b = document.querySelector('#avereth-inventory [data-av-equip]'); if (!b) return 'no button'; b.click(); return `${document.querySelector('#avereth-action-status').textContent} | input="${document.querySelector('#send_textarea').value}"`; });
                await page.locator('#avereth-tab-travel').click().catch(() => {}); await wait(120);
                o.travel = await page.evaluate(() => { const b = document.querySelector('#avereth-travel [data-avereth-travel]:not(:disabled)'); if (!b) return 'no card'; b.click(); const chip = document.querySelector('#avereth-action-chip'); return `${document.querySelector('#avereth-action-status').textContent} | chip=${chip && !chip.hidden ? chip.querySelector('span').textContent : 'none'}`; });
                await page.locator('#avereth-tab-quests').click().catch(() => {}); await wait(120);
                o.board = await page.evaluate(() => { const b = document.querySelector('#avereth-quests [data-av-board]'); if (!b) return 'no button'; b.click(); return `${document.querySelector('#avereth-action-status').textContent} | input="${document.querySelector('#send_textarea').value}"`; });
                await page.locator('#avereth-tab-rest').click().catch(() => {}); await wait(120);
                o.rest = await page.evaluate(() => { const b = document.querySelector('#avereth-rest button'); return b ? `disabled=${b.disabled} | ${document.querySelector('#avereth-rest-reason').textContent}` : 'no rest pane'; });
                o.statusLine = await status();
                o.retry = await page.evaluate(() => !document.querySelector('#avereth-action-retry').hidden);
                return o;
            };
            // 1 "Abgeben" in the hall, slow narrator and slow world reading
            await seed(SCEN.hall());
            let before = await world(), n = calls.length;
            delays = { narrator: 2500, extract: 5000 };
            await openPane('quests');
            await page.locator('#avereth-quests [data-av-turnin]').first().click();
            await page.waitForSelector('#mes_stop', { state: 'visible', timeout: 15000 });
            const t1 = {};
            t1.narrating = await poke('while the reply is generated');
            await shot('probe_j_turnin_narrating');
            await pendingWorld();
            t1.worldPending = await poke('reply there, world reading pending');
            await shot('probe_j_turnin_world_pending');
            // typed text during the world reading
            await page.fill('#send_textarea', 'I thank the clerk.'); await page.press('#send_textarea', 'Enter'); await wait(250);
            t1.typedDuringWorld = { ui: await ui(), grew: (await world()).length - before.length };
            await page.fill('#send_textarea', '');
            // the instant the reading is applied
            t1.atApplied = await page.evaluate(async () => {
                const sleep = (ms) => new Promise((x) => setTimeout(x, ms));
                const C = () => SillyTavern.getContext().chat, st = () => document.querySelector('#avereth-action-status').textContent;
                for (let i = 0; i < 3000 && C().at(-1)?.extra?.avereth?.extraction?.status !== 'applied'; i++) await sleep(5);
                if (!document.querySelector('#avereth-inventory').open) document.querySelector('#avereth-tab-inventory').click();
                const tries = [];
                for (let i = 0; i < 40; i++) {
                    const b = document.querySelector('#avereth-inventory [data-av-unequip="weapon"]'); const len = C().length;
                    b?.click();
                    const wrote = document.querySelector('#send_textarea').value.startsWith('#');
                    tries.push({ i, wrote, status: st() });
                    if (wrote) { for (let k = 0; k < 600 && C().length < len + 2; k++) await sleep(5); return { tries, sent: C().length >= len + 2, status: st(), input: document.querySelector('#send_textarea').value }; }
                    await sleep(60);
                }
                return { tries, sent: false, status: st() };
            });
            delays = null;
            await idle(); await wait(800);
            let after = await world();
            r.turnIn = { ...t1, sentMessages: after.length - before.length, users: after.users - before.users, calls: since(n), quests: [before.quests, after.quests], coin: [before.coin, after.coin], weapon: [before.weapon, after.weapon], foldErrors: after.errors, status: await status(), tail: after.tail };
            await shot('probe_j_turnin_end');
            // 2 a travel draft sent with "Aktion senden", slow reply and slow world reading
            await seed(SCEN.hall());
            before = await world(); n = calls.length;
            await openPane('travel');
            const key = await page.evaluate(() => { const b = [...document.querySelectorAll('#avereth-travel [data-avereth-travel]:not(:disabled)')].find((x) => /^go:/.test(x.dataset.averethTravel)); b?.click(); return b?.dataset.averethTravel || null; });
            await wait(250);
            const to = /^go:([^:]+):/.exec(key || '')?.[1] || null;
            replies = { narrator: 'He leaves the hall and walks the short way. He arrives without trouble.', extract: JSON.stringify({ scene: 'here', expected: to ? { 1: { arrived: true, at: to, with: null } } : {}, deltas: to ? [{ seq: 1, type: 'arrive', at: to, with: null, forced_by: null }] : [], memory: null }) };
            delays = { narrator: 2500, extract: 5000 };
            await page.locator('#avereth-action-send').click();
            await page.waitForSelector('#mes_stop', { state: 'visible', timeout: 15000 });
            const t2 = { key, to };
            t2.narrating = await poke('while the reply is generated');
            await pendingWorld();
            t2.worldPending = await poke('reply there, world reading pending');
            await shot('probe_j_travel_world_pending');
            delays = null; replies = null;
            await idle(); await wait(800);
            after = await world();
            r.travel = { ...t2, sentMessages: after.length - before.length, users: after.users - before.users, calls: since(n), at: [before.at, after.at], weapon: [before.weapon, after.weapon], foldErrors: after.errors, status: await status(), chip: (await ui()).chip, tail: after.tail.slice(-2) };
            // afterwards a normal message still sends
            const n2 = calls.length, b2 = await world();
            await closeAll();
            await page.fill('#send_textarea', 'I look around.'); await page.press('#send_textarea', 'Enter');
            await wait(700); await idle();
            const a2 = await world();
            r.nextMessage = { grew: a2.length - b2.length, calls: since(n2), status: await status() };
        });
        // k) a double click on a tab: the hub grows upwards when its pane opens, so the second click lands inside the pane;
        // and the second steps opened by a real click: is the whole confirm row in view?
        await probe('pk', async (r) => {
            const changed = (a, b) => ({ ...(a.at !== b.at ? { at: [a.at, b.at] } : {}), ...(a.minute !== b.minute ? { minute: [a.minute, b.minute] } : {}), ...(a.weapon !== b.weapon ? { weapon: [a.weapon, b.weapon] } : {}), ...(a.coin !== b.coin ? { coin: [a.coin, b.coin] } : {}), ...(a.hp !== b.hp ? { hp: [a.hp, b.hp] } : {}),
                ...(JSON.stringify(a.quests) !== JSON.stringify(b.quests) ? { quests: [a.quests, b.quests] } : {}), moved: Object.fromEntries(Object.keys(b.holders).filter((k) => a.holders[k] !== b.holders[k]).map((k) => [k, `${a.holders[k]} -> ${b.holders[k]}`])) });
            r.dbl = [];
            const cases = String(process.env.AVERETH_VIEWS_DBL || 'crypt:1180x900,crypt:1000x800,hall:1180x900,trade:1180x900,trade:1000x800,market:1600x900,party:1180x900').split(',').map((x) => { const [scn, size] = x.split(':'); const [w, h] = size.split('x').map(Number); return { scn, w, h }; });
            for (const { scn, w, h } of cases) {
                await page.setViewportSize({ width: w, height: h });
                await seed(SCEN[scn]());
                const tabs = await page.evaluate(() => [...document.querySelectorAll('#avereth-tabs .av-tab')].filter((t) => !t.hidden && !t.disabled).map((t) => t.dataset.avTab));
                for (const k of tabs) {
                    await closeAll(); await bottom(); await wait(150);
                    const before = await world(), n = calls.length;
                    const bb = await page.locator(`#avereth-tab-${k}`).boundingBox();
                    const x = Math.round(bb.x + bb.width / 2), y = Math.round(bb.y + bb.height / 2);
                    await page.mouse.click(x, y);
                    await wait(130);
                    const under = await page.evaluate(({ x, y }) => { const e = document.elementFromPoint(x, y); const c = e?.closest?.('button, select, input, summary, [data-av-map-travel]'); return c ? `${c.tagName.toLowerCase()} "${String(c.innerText || c.value || c.getAttribute('aria-label') || '').replace(/\s+/g, ' ').trim().slice(0, 44)}" ${[...c.attributes].filter((a) => a.name.startsWith('data-av')).map((a) => `${a.name}=${a.value.slice(0, 44)}`).join(' ')}${c.disabled ? ' (disabled)' : ''}` : e ? `${e.tagName.toLowerCase()}.${String(e.className).split(' ')[0]}${e.closest('#avereth-panes') ? ' (in the pane)' : e.closest('#chat') ? ' (in the chat)' : ''}` : null; }, { x, y });
                    await page.mouse.click(x, y);
                    await wait(600);
                    let u = await ui(), after = await world();
                    const sent = after.length > before.length || u.generating;
                    if (sent) { await idle(); await wait(300); after = await world(); u = await ui(); }
                    const one = { scn, size: `${w}x${h}`, tab: k, at: [x, y], secondClickHits: under, paneAfter: u.pane, chip: u.chip, input: u.textarea, status: u.status, confirmRows: u.confirmRows, sentMessages: after.length - before.length, calls: since(n), changed: changed(before, after) };
                    r.dbl.push(one);
                    if (sent || u.chip || u.textarea || u.confirmRows) await shot(`probe_k_dblclick_${scn}_${w}x${h}_${NAMES[k]}`);
                    if (sent) await seed(SCEN[scn]());
                }
                save();
            }
            // the second steps by real clicks: is the whole confirm row inside the pane's visible part?
            const rowInView = () => page.evaluate(() => { const pane = [...document.querySelectorAll('#avereth-panes > .av-pane')].find((p) => p.open), row = pane?.querySelector('.av-confirm'); if (!row) return null; const p = pane.getBoundingClientRect(), q = row.getBoundingClientRect(); return { rowTop: Math.round(q.top - p.top), rowBottomBelowPane: Math.round(q.bottom - p.bottom), fully: q.top >= p.top - 1 && q.bottom <= p.bottom + 1, paneScrollTop: Math.round(pane.scrollTop), text: row.innerText.replace(/\s+/g, ' ').slice(0, 120), focus: document.activeElement?.innerText?.slice(0, 30) || null }; });
            r.confirmRows = [];
            for (const [w, h] of [[1180, 900], [1000, 800], [760, 900]]) {
                await page.setViewportSize({ width: w, height: h });
                await seed(SCEN.trade());
                for (const [tab, sel, name] of [['sheet', '#avereth-sheet [data-av-accept]:not(:disabled)', 'Wählen…'], ['sheet', '#avereth-sheet [data-av-decline]:not(:disabled)', 'Später'], ['quests', '#avereth-quests [data-av-abandon]', 'Aufgeben…'], ['inventory', '#avereth-inventory [data-av-drop-ask]', 'Fallen lassen (Auftrag)'], ['inventory', '#avereth-inventory [data-av-give]', 'Geben…']]) {
                    await closeAll(); await openPane(tab);
                    if (!(await page.locator(sel).count())) { r.confirmRows.push({ size: `${w}x${h}`, name, missing: true }); continue; }
                    await page.locator(sel).first().click();
                    await wait(250);
                    const v = await rowInView();
                    r.confirmRows.push({ size: `${w}x${h}`, name, ...v });
                    if (v && !v.fully) await shot(`probe_k_confirm_cut_${w}x${h}_${name.replace(/[^a-zA-Z]/g, '')}`);
                }
                // the points: plus twice, then "Verteilen…"
                await closeAll(); await openPane('sheet');
                if (await page.locator('#avereth-sheet [data-av-pt-plus]:not(:disabled)').count()) {
                    await page.locator('#avereth-sheet [data-av-pt-plus]:not(:disabled)').first().click(); await wait(120);
                    await page.locator('#avereth-sheet [data-av-pt-plus]:not(:disabled)').first().click(); await wait(120);
                    await page.locator('#avereth-sheet [data-av-assign]').click(); await wait(250);
                    r.confirmRows.push({ size: `${w}x${h}`, name: 'Verteilen…', ...(await rowInView()) });
                    await shot(`probe_k_confirm_verteilen_${w}x${h}`);
                }
                await closeAll();
            }
        });
        // l) the arrow keys of the tab row (tablist) and SillyTavern's own hotkey: ArrowRight/ArrowLeft swipe the last reply
        // whenever the input is empty and the focus is in no input field (RossAscends-mods.js processHotkeys)
        await probe('pl', async (r) => {
            await page.setViewportSize({ width: 1180, height: 900 });
            const lastInfo = () => page.evaluate(() => { const c = SillyTavern.getContext().chat, m = c.at(-1); return { length: c.length, swipes: m.swipes?.length || 0, swipe_id: m.swipe_id ?? null, mes: String(m.mes).replace(/\s+/g, ' ').slice(0, 70), chars: String(m.mes).length }; });
            const genStarts = (ms) => page.waitForFunction(() => getComputedStyle(document.querySelector('#mes_stop')).display !== 'none', null, { timeout: ms }).then(() => true).catch(() => false);
            r.cases = [];
            for (const scn of String(process.env.AVERETH_VIEWS_ARROW || 'town,hall,fight').split(',')) {
                await seed(SCEN[scn]());
                const w0 = await world(), l0 = await lastInfo(), n = calls.length;
                // keyboard only: from the input, Shift+Tab until a tab of the hub has the focus
                await page.focus('#send_textarea');
                let steps = 0;
                for (; steps < 8; steps++) { await page.keyboard.press('Shift+Tab'); await wait(40); if (await page.evaluate(() => !!document.activeElement?.closest?.('#avereth-tabs'))) break; }
                const f0 = await page.evaluate(() => document.activeElement?.id || null);
                await page.keyboard.press('ArrowRight');
                await wait(120);
                const f1 = await page.evaluate(() => document.activeElement?.id || null);
                const started = await genStarts(4000);
                const statusDuring = (await ui()).status;
                await shot(`probe_l_${scn}_after_arrowright`);
                await idle(); await wait(600);
                const w1 = await world(), l1 = await lastInfo();
                const one = { scn, shiftTabsToReachTabs: steps + 1, focusBefore: f0, focusAfter: f1, generationStarted: started, statusDuring, calls: since(n), lastReply: { before: l0, after: l1 },
                    world: { at: [w0.at, w1.at], events: [w0.events, w1.events], minute: [w0.minute, w1.minute], foldErrors: w1.errors }, paneOpened: (await ui()).pane };
                await bottom(); await shot(`probe_l_${scn}_after_swipe`);
                // ArrowLeft on the tab row: back to the first reply (no call expected)
                const n2 = calls.length;
                await page.evaluate(() => document.querySelector('#avereth-tabs .av-tab[tabindex="0"]')?.focus());
                await page.keyboard.press('ArrowLeft'); await wait(1500); await idle();
                const w2 = await world(), l2 = await lastInfo();
                one.arrowLeft = { calls: since(n2), lastReply: l2, at: w2.at, events: w2.events, backToStart: l2.mes === l0.mes && w2.at === w0.at };
                r.cases.push(one);
                save();
            }
            // a focused select of the hub: ArrowRight changes its value; does SillyTavern swipe too?
            await seed(SCEN.town());
            await openPane('rest');
            const n3 = calls.length, l3 = await lastInfo();
            await page.focus('#avereth-rest select');
            const v0 = await page.evaluate(() => document.querySelector('#avereth-rest select').value);
            await page.keyboard.press('ArrowRight'); await wait(200);
            const started = await genStarts(3000);
            await idle(); await wait(500);
            r.selectArrowRight = { valueBefore: v0, valueAfter: await page.evaluate(() => document.querySelector('#avereth-rest select').value), generationStarted: started, calls: since(n3), lastReply: { before: l3, after: await lastInfo() } };
            // the baseline of SillyTavern itself: ArrowRight with the focus in the empty input
            await seed(SCEN.town());
            const n4 = calls.length, l4 = await lastInfo();
            await page.focus('#send_textarea'); await page.keyboard.press('ArrowRight'); await wait(200);
            const started4 = await genStarts(3000);
            await idle(); await wait(500);
            r.baselineInputArrowRight = { generationStarted: started4, calls: since(n4), lastReply: { before: l4, after: await lastInfo() } };
        });

        // m) after a turn: is the newest reply's turn card in view? (panes closed; a trace of the chat's scroll position)
        await probe('pm', async (r) => {
            const snapNow = () => page.evaluate(() => {
                const chat = document.querySelector('#chat'), cr = chat.getBoundingClientRect(), last = [...document.querySelectorAll('#chat .mes')].at(-1), card = last?.querySelector('.av-turncard');
                const vis = (el) => { if (!el) return null; const q = el.getBoundingClientRect(); return Math.round(Math.max(0, Math.min(q.bottom, cr.bottom) - Math.max(q.top, cr.top))); };
                return { mes: document.querySelectorAll('#chat .mes').length, fromBottom: Math.round(chat.scrollHeight - chat.scrollTop - chat.clientHeight), card: card ? `${vis(card)}/${Math.round(card.getBoundingClientRect().height)}` : 'none', cardText: card ? card.textContent.replace(/\s+/g, ' ').slice(0, 50) : null,
                    world: SillyTavern.getContext().chat.at(-1)?.extra?.avereth?.extraction?.status || null, gen: getComputedStyle(document.querySelector('#mes_stop')).display !== 'none' };
            });
            const trace = async (ms) => { const out = [], t0 = Date.now(); let prev = ''; while (Date.now() - t0 < ms) { const s = await snapNow(), k = JSON.stringify(s); if (k !== prev) { out.push({ t: Date.now() - t0, ...s }); prev = k; } await wait(60); } return out; };
            r.cases = [];
            for (const [w, h] of [[1180, 900], [1000, 800], [1600, 900]]) {
                await page.setViewportSize({ width: w, height: h });
                await seed(SCEN.hall());
                await openPane('travel');
                const key = await page.evaluate(() => [...document.querySelectorAll('#avereth-travel [data-avereth-travel]:not(:disabled)')].map((b) => b.dataset.averethTravel).find((k) => /^go:/.test(k)) || null);
                await closeAll(); await bottom();
                const to = /^go:([^:]+):/.exec(key || '')?.[1] || null;
                const one = { size: `${w}x${h}`, to };
                // 1 a narrated turn (#go), every pane closed
                replies = { narrator: 'He leaves the hall and walks the short way under a paling sky. Nothing bars the road, and he arrives without trouble.', extract: JSON.stringify({ scene: 'here', expected: { 1: { arrived: true, at: to, with: null } }, deltas: [{ seq: 1, type: 'arrive', at: to, with: null, forced_by: null }], memory: null }) };
                await page.fill('#send_textarea', `#go ${to}`); await page.press('#send_textarea', 'Enter');
                const t1 = await trace(4500); await idle(); replies = null; await wait(600);
                const m1 = await page.evaluate(MEASURE);
                await shot(`probe_m_${w}x${h}_after_turn`);
                one.narratedTurn = { hubH: m1.hub.h, chatH: m1.chatClientH, fromBottom: m1.chatPos.fromBottom, lastBottomInView: m1.chatPos.lastBottomInView, card: m1.turncard ? { inLast: m1.turncard.inLast, visiblePx: m1.turncard.visiblePx, h: m1.turncard.r.h, text: m1.turncard.text.slice(0, 160) } : null, trace: t1 };
                // 2 a system action typed by hand (#unequip weapon), every pane closed
                await bottom();
                await page.fill('#send_textarea', '#unequip weapon'); await page.press('#send_textarea', 'Enter');
                const t2 = await trace(3500); await idle(); await wait(600);
                const m2 = await page.evaluate(MEASURE);
                await shot(`probe_m_${w}x${h}_after_system_action`);
                one.systemAction = { chatH: m2.chatClientH, fromBottom: m2.chatPos.fromBottom, lastBottomInView: m2.chatPos.lastBottomInView, card: m2.turncard ? { inLast: m2.turncard.inLast, visiblePx: m2.turncard.visiblePx, h: m2.turncard.r.h, text: m2.turncard.text.slice(0, 160) } : null, trace: t2 };
                // 3 a free text turn with an effect of its own: a rest (system panel, time passes)
                await bottom();
                await page.fill('#send_textarea', '#rest 30'); await page.press('#send_textarea', 'Enter');
                const t3 = await trace(3500); await idle(); await wait(600);
                const m3 = await page.evaluate(MEASURE);
                await shot(`probe_m_${w}x${h}_after_rest`);
                one.rest = { fromBottom: m3.chatPos.fromBottom, lastBottomInView: m3.chatPos.lastBottomInView, card: m3.turncard ? { inLast: m3.turncard.inLast, visiblePx: m3.turncard.visiblePx, h: m3.turncard.r.h, text: m3.turncard.text.slice(0, 160) } : null, trace: t3.slice(-6) };
                // how the command of a system action stands in the chat
                one.commandEcho = await page.evaluate(() => { const u = [...document.querySelectorAll('#chat .mes[is_user="true"]')].find((m) => /unequip/.test(m.textContent)); if (!u) return null; const t = u.querySelector('.mes_text'); const h = t.querySelector('h1, h2, h3'); u.scrollIntoView({ block: 'center' }); return { html: t.innerHTML.replace(/\s+/g, ' ').slice(0, 160), heading: h ? { tag: h.tagName, fontPx: parseFloat(getComputedStyle(h).fontSize), text: h.textContent } : null, h: Math.round(u.getBoundingClientRect().height) }; });
                await shot(`probe_m_${w}x${h}_command_echo`);
                r.cases.push(one);
                save();
            }
        });

        // n) "Regenerate" after a system action (SillyTavern offers it in its menu): twice, then a normal message
        await probe('pn', async (r) => {
            await page.setViewportSize({ width: 1180, height: 900 });
            const diff = (a, b) => ({ ...(a.weapon !== b.weapon ? { weapon: [a.weapon, b.weapon] } : {}), ...(a.minute !== b.minute ? { minute: [a.minute, b.minute] } : {}), ...(a.hp !== b.hp ? { hp: [a.hp, b.hp] } : {}), ...(a.free !== b.free ? { free: [a.free, b.free] } : {}), ...(JSON.stringify(a.stats) !== JSON.stringify(b.stats) ? { stats: [a.stats, b.stats] } : {}),
                moved: Object.fromEntries(Object.keys(b.holders).filter((k) => a.holders[k] !== b.holders[k]).map((k) => [k, `${a.holders[k]} -> ${b.holders[k]}`])) });
            const compact = (t) => `${t.user ? 'U' : 'A'}${t.system ? '(sys)' : ''}: ${t.mes.slice(0, 70)} [${t.events.length} ev]`;
            r.cases = [];
            for (const [name, scn, how] of [['use the ration', 'market', { pane: 'inventory', sel: '[data-av-use-now]' }], ['drop the pouch', 'market', { pane: 'inventory', sel: '[data-av-drop]' }], ['assign a point', 'trade', { text: '#assign STR 1' }]]) {
                await seed(SCEN[scn]());
                const w0 = await world();
                if (how.pane) { await openPane(how.pane); await page.locator(`#avereth-${how.pane} ${how.sel}`).first().click(); }
                else { await page.fill('#send_textarea', how.text); await page.press('#send_textarea', 'Enter'); }
                await wait(600); await idle(); await wait(400);
                const w1 = await world();
                const one = { name, action: { length: [w0.length, w1.length], changed: diff(w0, w1), tail: w1.tail.slice(-2).map(compact) } };
                for (const round of [1, 2]) {
                    const n = calls.length, b = await world();
                    await page.evaluate(() => document.querySelector('#option_regenerate')?.click());
                    await page.waitForFunction(() => getComputedStyle(document.querySelector('#mes_stop')).display !== 'none', null, { timeout: 2500 }).catch(() => {});
                    await idle(); await wait(900);
                    const a = await world(), u = await ui();
                    one[`regenerate${round}`] = { calls: since(n), length: [b.length, a.length], events: [b.events, a.events], changed: diff(b, a), foldErrors: a.errors, status: u.status, toasts: u.toasts, retry: await page.evaluate(() => !document.querySelector('#avereth-action-retry').hidden), tail: a.tail.slice(-2).map(compact) };
                    await bottom(); await shot(`probe_n_${name.replace(/ /g, '_')}_regenerate${round}`);
                }
                const n2 = calls.length, b2 = await world();
                await closeAll();
                await page.fill('#send_textarea', 'I look around.'); await page.press('#send_textarea', 'Enter'); await wait(800); await idle(); await wait(500);
                const a2 = await world();
                one.nextMessage = { grew: a2.length - b2.length, calls: since(n2), status: (await ui()).status, changed: diff(b2, a2), foldErrors: a2.errors, tail: a2.tail.slice(-3).map(compact) };
                await bottom(); await shot(`probe_n_${name.replace(/ /g, '_')}_next_message`);
                r.cases.push(one);
                save();
            }
        });

        // o) a double click on a control that "asks again" (D3): does the second click land on the confirming button?
        await probe('po', async (r) => {
            const PANE = { quests: '#avereth-quests', inventory: '#avereth-inventory', sheet: '#avereth-sheet' };
            const hitAt = (x, y) => page.evaluate(({ x, y }) => { const e = document.elementFromPoint(x, y); const c = e?.closest?.('button, select, input, summary'); return c ? `${c.tagName.toLowerCase()} "${String(c.innerText || c.value || c.getAttribute('aria-label') || '').replace(/\s+/g, ' ').trim().slice(0, 40)}" ${[...c.attributes].filter((a) => a.name.startsWith('data-av')).map((a) => a.name).join(' ')}${c.disabled ? ' (disabled)' : ''}` : e ? `${e.tagName.toLowerCase()}.${String(e.className).split(' ')[0]}` : null; }, { x, y });
            const short = (w) => ({ quests: w.quests, weapon: typeof w.weapon === 'string' ? w.weapon : w.weapon?.name || null, free: w.free, slip: Object.entries(w.holders).filter(([k]) => /slip/.test(k)).map(([k, v]) => `${k.slice(-28)}:${v}`).join(',') });
            r.cases = [];
            const sizes = String(process.env.AVERETH_VIEWS_PO_SIZES || '1180x900,1000x800,1600x900,760x900').split(',').map((x) => x.split('x').map(Number));
            for (const [w, h] of sizes) {
                await page.setViewportSize({ width: w, height: h });
                for (const [scn, tab, sel, name] of [['trade', 'inventory', '[data-av-drop-ask]', 'Fallen lassen (Auftragsstück)'], ['trade', 'quests', '[data-av-abandon]', 'Aufgeben…'], ['hall', 'quests', '[data-av-abandon]', 'Aufgeben… (in der Halle)'],
                    ['trade', 'sheet', '[data-av-accept]:not(:disabled)', 'Wählen… (Klasse)'], ['trade', 'sheet', '[data-av-decline]:not(:disabled)', 'Später (Klassenwahl)'], ['trade', 'inventory', '[data-av-give]', 'Geben…']]) {
                    await seed(SCEN[scn]());
                    await openPane(tab);
                    const loc = page.locator(`${PANE[tab]} ${sel}`).first();
                    if (!(await loc.count())) { r.cases.push({ size: `${w}x${h}`, scn, name, missing: true }); continue; }
                    await loc.scrollIntoViewIfNeeded(); await wait(120);
                    const bb = await loc.boundingBox(), x = Math.round(bb.x + bb.width / 2), y = Math.round(bb.y + bb.height / 2);
                    const before = await world(), n = calls.length;
                    await page.mouse.click(x, y);
                    await wait(130);
                    const under = await hitAt(x, y);
                    await page.mouse.click(x, y);
                    await wait(700);
                    let u = await ui(), after = await world();
                    const sent = after.length > before.length || u.generating;
                    if (sent) { await idle(); await wait(300); after = await world(); u = await ui(); }
                    const one = { size: `${w}x${h}`, scn, name, at: [x, y], secondClickHits: under, confirmRowsAfter: u.confirmRows, sentMessages: after.length - before.length, calls: since(n), chip: u.chip, status: u.status, before: short(before), after: short(after), lastMes: after.tail.at(-1).mes.slice(0, 90) };
                    r.cases.push(one);
                    if (sent) { await bottom(); await shot(`probe_o_${w}x${h}_${tab}_${name.replace(/[^a-zA-Z]/g, '').slice(0, 14)}_sent`); }
                }
                // the Stat Points: two plus, then a double click on "Verteilen…"
                await seed(SCEN.trade());
                await openPane('sheet');
                for (let i = 0; i < 6; i++) if (!(await jsClick('#avereth-sheet [data-av-pt-minus]:not(:disabled)'))) break;
                const plus = page.locator('#avereth-sheet [data-av-pt-plus]:not(:disabled)').first();
                if (await plus.count()) {
                    await plus.click(); await wait(100); await page.locator('#avereth-sheet [data-av-pt-plus]:not(:disabled)').first().click(); await wait(120);
                    const loc = page.locator('#avereth-sheet [data-av-assign]');
                    await loc.scrollIntoViewIfNeeded(); await wait(100);
                    const bb = await loc.boundingBox(), x = Math.round(bb.x + bb.width / 2), y = Math.round(bb.y + bb.height / 2);
                    const before = await world(), n = calls.length;
                    await page.mouse.click(x, y); await wait(130);
                    const under = await hitAt(x, y);
                    await page.mouse.click(x, y); await wait(700);
                    let u = await ui(), after = await world();
                    const sent = after.length > before.length || u.generating;
                    if (sent) { await idle(); await wait(300); after = await world(); u = await ui(); }
                    r.cases.push({ size: `${w}x${h}`, scn: 'trade', name: 'Verteilen… (Attributpunkte)', at: [x, y], secondClickHits: under, confirmRowsAfter: u.confirmRows, sentMessages: after.length - before.length, calls: since(n), status: u.status, before: short(before), after: short(after), lastMes: after.tail.at(-1).mes.slice(0, 90) });
                    if (sent) { await bottom(); await shot(`probe_o_${w}x${h}_sheet_Verteilen_sent`); }
                    else { await jsClick('#avereth-sheet [data-av-growth-no]'); for (let i = 0; i < 6; i++) if (!(await jsClick('#avereth-sheet [data-av-pt-minus]:not(:disabled)'))) break; }
                }
                save();
            }
        });

        // q) what the turn card says while the world reading of its reply is still running (a slow extractor)
        await probe('pq', async (r) => {
            await page.setViewportSize({ width: 1180, height: 900 });
            const cardNow = () => page.evaluate(() => { const m = SillyTavern.getContext().chat.at(-1), c = document.querySelector('#chat .last_mes .av-turncard'); return { world: m?.extra?.avereth?.extraction?.status || null, card: c ? [...c.querySelectorAll('.av-chip')].map((x) => x.textContent.trim()) : null, details: c ? [...c.querySelectorAll('details li')].map((x) => x.textContent.trim()).slice(0, 6) : null, status: document.querySelector('#avereth-action-status').textContent,
                statusbarPlace: document.querySelector('.av-status-world')?.innerText.replace(/\s+/g, ' ') || '' }; });
            const pending = () => page.waitForFunction(() => { const m = SillyTavern.getContext().chat.at(-1); return !m?.is_user && m?.extra?.avereth?.extraction?.status === 'pending' && !!document.querySelector('#chat .last_mes .av-turncard'); }, null, { timeout: 30000, polling: 50 });
            r.cases = [];
            // 1 travel by a draft of "Wege & Ziele"
            await seed(SCEN.hall());
            await openPane('travel');
            const key = await page.evaluate(() => { const b = [...document.querySelectorAll('#avereth-travel [data-avereth-travel]:not(:disabled)')].find((x) => /^go:/.test(x.dataset.averethTravel)); b?.click(); return b?.dataset.averethTravel || null; });
            await wait(250);
            const to = /^go:([^:]+):/.exec(key || '')?.[1] || null;
            replies = { narrator: 'He leaves the hall and walks the short way. He arrives without trouble.', extract: JSON.stringify({ scene: 'here', expected: { 1: { arrived: true, at: to, with: null } }, deltas: [{ seq: 1, type: 'arrive', at: to, with: null, forced_by: null }], memory: null }) };
            delays = { extract: 6000 };
            await page.locator('#avereth-action-send').click();
            await pending(); await wait(700);
            await closeAll(); await bottom(); await wait(200);
            const during = await cardNow();
            await shot('probe_q_travel_card_while_world_pending');
            delays = null;
            await idle(); await wait(800); await bottom();
            const after = await cardNow();
            await shot('probe_q_travel_card_after_world');
            replies = null;
            r.cases.push({ turn: `travel draft to ${to}`, whileWorldReadingRuns: during, afterWorldReading: after });
            // 2 "Abgeben" in the hall
            await seed(SCEN.hall());
            delays = { extract: 6000 };
            await openPane('quests');
            await page.locator('#avereth-quests [data-av-turnin]').first().click();
            await pending(); await wait(700);
            await closeAll(); await bottom(); await wait(200);
            const d2 = await cardNow();
            await shot('probe_q_turnin_card_while_world_pending');
            delays = null;
            await idle(); await wait(800); await bottom();
            r.cases.push({ turn: 'Abgeben', whileWorldReadingRuns: d2, afterWorldReading: await cardNow() });
        });

        // r) the page reloaded at the moment a system action's panel appears (its save may still run): a second writer?
        await probe('pr', async (r) => {
            await page.setViewportSize({ width: 1180, height: 900 });
            r.trials = [];
            for (const gap of [0, 120, 400]) {
                await seed(SCEN.crypt());
                await openPane('inventory');
                const w0 = await world(), e0 = errors(), id = await chatIdentity();
                await page.evaluate(async (gap) => {
                    const len = SillyTavern.getContext().chat.length;
                    document.querySelector('#avereth-inventory [data-av-unequip="weapon"]').click();
                    for (let i = 0; i < 1200 && SillyTavern.getContext().chat.length < len + 2; i++) await new Promise((x) => setTimeout(x, 5));
                    await new Promise((x) => setTimeout(x, gap));
                    setTimeout(() => location.reload(), 0);
                }, gap).catch(() => {});
                await wait(600);
                await page.waitForLoadState('domcontentloaded').catch(() => {});
                const opened = await reopenChat(id);
                const w1 = await world();
                const one = { reloadAfterPanelMs: gap, reopened: opened, afterReload: { length: [w0.length, w1.length], actionOnDisk: w1.length === w0.length + 2, weapon: typeof w1.weapon === 'string' ? w1.weapon : w1.weapon?.name || null, foldErrors: w1.errors, status: (await ui()).status, retry: await page.evaluate(() => !document.querySelector('#avereth-action-retry').hidden) } };
                // the next system action and a normal message
                await openPane('inventory');
                const acted = await page.evaluate(async () => {
                    const sleep = (ms) => new Promise((x) => setTimeout(x, ms)), C = () => SillyTavern.getContext().chat, st = () => document.querySelector('#avereth-action-status').textContent, seen = new Set();
                    for (let i = 0; i < 20; i++) {
                        const b = document.querySelector('#avereth-inventory [data-av-unequip="armor"]'); if (!b) return { error: 'no armor button', seen: [...seen] };
                        const len = C().length; b.click(); seen.add(st());
                        if (document.querySelector('#send_textarea').value.startsWith('#')) { for (let k = 0; k < 800 && C().length < len + 2; k++) { await sleep(5); seen.add(st()); } await sleep(1500); seen.add(st()); return { sent: C().length >= len + 2, tries: i + 1, seen: [...seen], retry: !document.querySelector('#avereth-action-retry').hidden, input: document.querySelector('#send_textarea').value }; }
                        await sleep(200);
                    }
                    return { sent: false, seen: [...seen] };
                });
                one.nextSystemAction = acted;
                await idle(); await wait(500);
                const n = calls.length, b = await world();
                await closeAll();
                await page.fill('#send_textarea', 'I take a breath and look around.'); await page.press('#send_textarea', 'Enter'); await wait(800); await idle(); await wait(800);
                const a = await world(), u = await ui();
                one.nextMessage = { grew: a.length - b.length, calls: since(n), status: u.status, retry: await page.evaluate(() => !document.querySelector('#avereth-action-retry').hidden), toasts: u.toasts };
                const files = fs.readdirSync(chatDir).filter((x) => x.endsWith('.jsonl')).map((x) => ({ x, t: fs.statSync(path.join(chatDir, x)).mtimeMs })).sort((p, q) => q.t - p.t)[0];
                const lines = fs.readFileSync(path.join(chatDir, files.x), 'utf8').split('\n').filter(Boolean);
                one.disk = { messages: lines.length - 1, memory: a.length, equal: lines.length - 1 === a.length };
                one.errors = { before: e0, after: errors(), texts: lists.pageErrors.concat(lists.consoleErrors).slice(e0.page + e0.console).map((x) => x.text.slice(0, 200)) };
                await shot(`probe_r_reload_${gap}ms_end`);
                r.trials.push(one);
                save();
            }
        });

        // s) one natural sequence: a double click on "Wege & Ziele" (a draft appears unasked), Escape, then a typed sentence
        await probe('ps', async (r) => {
            await page.setViewportSize({ width: 1180, height: 900 });
            await seed(SCEN.hall());
            await closeAll(); await bottom();
            const before = await world(), n = calls.length;
            const bb = await page.locator('#avereth-tab-travel').boundingBox(), x = Math.round(bb.x + bb.width / 2), y = Math.round(bb.y + bb.height / 2);
            await page.mouse.click(x, y); await wait(130); await page.mouse.click(x, y); await wait(400);
            r.afterDoubleClick = await ui();
            await shot('probe_s_after_double_click_on_tab');
            await page.keyboard.press('Escape'); await wait(200);
            r.afterEscape = await ui();
            await page.mouse.click(600, 300); await wait(100);
            await page.locator('#send_textarea').click();
            await page.keyboard.type('I ask the clerk whether there is more work for a Novice.');
            await shot('probe_s_typed_with_unasked_draft');
            const to = /^Reise: (.*)$/.exec(r.afterEscape.chip || '')?.[1] || null;
            const key = await page.evaluate(() => document.querySelector('#avereth-travel [data-avereth-travel][aria-pressed="true"]')?.dataset.averethTravel || null);
            const dest = /^go:([^:]+):/.exec(key || '')?.[1] || null;
            replies = { narrator: 'He turns from the counter and goes. The way is short, and he arrives without trouble.', extract: JSON.stringify({ scene: 'here', expected: dest ? { 1: { arrived: true, at: dest, with: null } } : {}, deltas: dest ? [{ seq: 1, type: 'arrive', at: dest, with: null, forced_by: null }] : [], memory: null }) };
            await page.keyboard.press('Enter');
            await wait(700); await idle(); await wait(500);
            replies = null;
            const after = await world();
            r.sent = { draftLabel: to, destination: dest, sentMessages: after.length - before.length, calls: since(n), place: [before.place, after.place], minute: [before.minute, after.minute], tail: after.tail.slice(-2), shownUser: await page.evaluate(() => [...document.querySelectorAll('#chat .mes[is_user="true"]')].at(-1)?.querySelector('.mes_text')?.innerText || '') };
            await bottom(); await shot('probe_s_after_send');
        });

        // t) (lead reviewer's probe k) what the turn card says under a travel reply before its world reading is applied:
        // as soon as the reply row is there / while it streams, while the reading is held back, and after it is applied
        await probe('pt', async (r) => {
            await page.setViewportSize({ width: 1180, height: 900 });
            /* eslint-disable no-undef */
            const startSampler = () => page.evaluate(() => {
                const snap = () => {
                    const chat = document.querySelector('#chat'), cr = chat.getBoundingClientRect(), rows = [...document.querySelectorAll('#chat .mes')], last = rows.at(-1);
                    const c = SillyTavern.getContext().chat, lastMsg = c.at(-1);
                    const card = last && last.getAttribute('is_user') !== 'true' ? last.querySelector('.av-turncard') : null;
                    const q = card?.getBoundingClientRect();
                    return { rows: rows.length, len: c.length, lastIsUser: !!lastMsg?.is_user, gen: getComputedStyle(document.querySelector('#mes_stop')).display !== 'none', world: !lastMsg?.is_user ? lastMsg?.extra?.avereth?.extraction?.status || null : null,
                        card: card ? [...card.querySelectorAll('.av-chip')].map((x) => x.textContent.trim()).join(' | ') : null, cardVisiblePx: card ? Math.round(Math.max(0, Math.min(q.bottom, cr.bottom) - Math.max(q.top, cr.top))) : null, cardH: card ? Math.round(q.height) : null,
                        fromBottom: Math.round(chat.scrollHeight - chat.scrollTop - chat.clientHeight), chars: !lastMsg?.is_user ? String(lastMsg?.mes || '').length : 0, status: document.querySelector('#avereth-action-status')?.textContent || '' };
                };
                globalThis.__cardTrace = []; let prev = '';
                globalThis.__cardTimer = setInterval(() => { const s = snap(), k = JSON.stringify([s.rows, s.len, s.gen, s.world, s.card, s.cardVisiblePx, s.status]); if (k !== prev) { globalThis.__cardTrace.push({ at: Date.now(), ...s }); prev = k; } }, 25);
            });
            const stopSampler = () => page.evaluate(() => { clearInterval(globalThis.__cardTimer); return globalThis.__cardTrace; });
            /* eslint-enable no-undef */
            // two passes per variant: "untouched" never moves the chat (what the host itself shows, and the timeline);
            // "scrolled" moves the chat to its bottom before each picture (readable pictures of the card)
            let pass = 'untouched';
            const cardShot = async (name) => { if (pass === 'scrolled') { await page.evaluate(() => { const c = document.querySelector('#chat'); c.scrollTop = c.scrollHeight; }); await wait(150); await shot(`${name}_scrolled_to_bottom`); } else await shot(`${name}_as_shown`); };
            const NARR = 'He leaves the hall by the side door and takes the lane down toward the verge. The evening has gone grey over the roofs, and the road is empty but for a carter leading his horse the other way. Nothing bars the way. He walks the short distance without hurry, his staff ticking on the stones, and comes out past the last house where the grass begins. He has arrived at the roadside verge outside Ashbridge.';
            const summarise = (trace, sendAt, n0) => {
                const rel = (t) => t - sendAt, first = (f) => trace.find(f);
                const rows0 = trace[0]?.rows ?? 0;
                const replyRow = first((s) => s.rows >= rows0 + 2 && !s.lastIsUser), cardFirst = first((s) => s.card), pending = first((s) => s.world === 'pending'), applied = first((s) => s.world === 'applied'), genEnd = trace.filter((s) => s.gen).at(-1);
                const texts = [];
                for (const s of trace) { if (!s.card) continue; const last = texts.at(-1); if (last && last.text === s.card) { last.to = rel(s.at); last.maxVisiblePx = Math.max(last.maxVisiblePx, s.cardVisiblePx); last.worldStates.add(String(s.world)); last.generating = last.generating || s.gen; } else texts.push({ text: s.card, from: rel(s.at), to: rel(s.at), maxVisiblePx: s.cardVisiblePx, cardH: s.cardH, worldStates: new Set([String(s.world)]), generating: s.gen }); }
                const end = rel(trace.at(-1).at);
                for (const [i, t] of texts.entries()) { t.shownForMs = (texts[i + 1] ? texts[i + 1].from : end) - t.from; t.worldStates = [...t.worldStates]; delete t.to; }
                // how long a line with "nicht erreicht" stood inside the visible part of the chat (px > 0), sample to sample
                let seenMs = 0, seenFullMs = 0;
                for (const [i, s] of trace.entries()) { const next = trace[i + 1]; if (!next || !s.card || !/nicht erreicht/.test(s.card)) continue; if (s.cardVisiblePx > 0) seenMs += next.at - s.at; if (s.cardVisiblePx >= 30) seenFullMs += next.at - s.at; }
                const mock = calls.slice(n0).map((c) => ({ purpose: c.purpose, stream: c.stream, startedMs: c.at - sendAt, tookMs: c.durationMs ?? null }));
                const wrong = texts.filter((t) => /nicht erreicht/.test(t.text));
                return { replyRowAtMs: replyRow ? rel(replyRow.at) : null, charsWhenReplyRowAppeared: replyRow?.chars ?? null, cardFirstAtMs: cardFirst ? rel(cardFirst.at) : null, generationShownUntilMs: genEnd ? rel(genEnd.at) : null, worldPendingAtMs: pending ? rel(pending.at) : null, worldAppliedAtMs: applied ? rel(applied.at) : null,
                    cardTexts: texts, notReachedInDomForMs: wrong.reduce((a, t) => a + t.shownForMs, 0), notReachedInViewForMs: seenMs, notReachedChipLineInViewForMs: seenFullMs, notReachedMaxVisiblePx: wrong.length ? Math.max(...wrong.map((t) => t.maxVisiblePx)) : null, mockCalls: mock, samples: trace.length,
                    visibility: trace.filter((s) => s.card && /nicht erreicht/.test(s.card)).map((s) => ({ ms: rel(s.at), px: s.cardVisiblePx, h: s.cardH, fromBottom: s.fromBottom, world: s.world, generating: s.gen, chars: s.chars })) };
            };
            r.variants = [];
            for (const base of [{ name: 'A_typed_go_not_streamed', stream: false, how: 'go', arrive: true }, { name: 'B_travel_draft_streamed', stream: true, how: 'draft', arrive: true }, { name: 'C_typed_go_not_confirmed_by_the_reading', stream: false, how: 'go', arrive: false }, { name: 'D_typed_go_streamed', stream: true, how: 'go', arrive: true }])
            for (const p2 of ['untouched', 'scrolled']) {
                pass = p2;
                const v = base;
                await seed(SCEN.hall());
                await openPane('travel');
                const key = await page.evaluate(() => [...document.querySelectorAll('#avereth-travel [data-avereth-travel]:not(:disabled)')].map((b) => b.dataset.averethTravel).find((k) => /^go:loc\./.test(k)) || null);
                const to = /^go:([^:]+):/.exec(key || '')?.[1] || null;
                const streamWas = await page.evaluate((on) => { const was = $('#stream_toggle').prop('checked'); $('#stream_toggle').prop('checked', on).trigger('change'); return was; }, v.stream);
                if (v.how === 'draft') { await page.evaluate((key) => [...document.querySelectorAll('#avereth-travel [data-avereth-travel]')].find((x) => x.dataset.averethTravel === key)?.click(), key); await wait(250); }
                await closeAll().catch(() => {});
                if (v.how === 'draft') { await openPane('travel'); await page.evaluate((key) => [...document.querySelectorAll('#avereth-travel [data-avereth-travel]')].find((x) => x.dataset.averethTravel === key)?.click(), key); await wait(250); await page.locator('#avereth-tab-travel').click(); await wait(200); }
                await bottom(); await wait(200);
                replies = { narrator: NARR, ...(v.arrive ? { extract: JSON.stringify({ scene: 'here', expected: { 1: { arrived: true, at: to, with: null } }, deltas: [{ seq: 1, type: 'arrive', at: to, with: null, forced_by: null }], memory: null }) } : {}) };
                delays = { narrator: v.stream ? 800 : 2500, extract: 6000, streamChunkMs: v.stream ? 250 : 0 };
                const n0 = calls.length, w0 = await world();
                await startSampler();
                const sendAt = Date.now();
                if (v.how === 'go') { await page.fill('#send_textarea', `#go ${to}`); await page.press('#send_textarea', 'Enter'); }
                else await page.locator('#avereth-action-send').click();
                // (1) the reply row is there (streamed: while it streams)
                await page.waitForFunction((len) => { const c = SillyTavern.getContext().chat; return c.length >= len + 2 && !c.at(-1).is_user && String(c.at(-1).mes || '').length > 20; }, w0.length, { timeout: 30000, polling: 30 });
                await wait(v.stream ? 900 : 60);
                const one = { variant: v.name, pass, to, mockTimings: { narratorDelayMs: delays.narrator, streamChunkMs: delays.streamChunkMs, extractorDelayMs: delays.extract } };
                one.phase1 = { when: v.stream ? 'while the reply streams' : 'right after the reply row appeared', ms: Date.now() - sendAt, ...(await page.evaluate(() => { const m = SillyTavern.getContext().chat.at(-1), c = document.querySelector('#chat .last_mes .av-turncard'); return { generating: getComputedStyle(document.querySelector('#mes_stop')).display !== 'none', chars: String(m.mes || '').length, world: m.extra?.avereth?.extraction?.status || null, card: c ? [...c.querySelectorAll('.av-chip')].map((x) => x.textContent.trim()) : null }; })) };
                await cardShot(`probe_t_${v.name}_1_reply_row`);
                // (2) the reading is held back
                await page.waitForFunction(() => { const m = SillyTavern.getContext().chat.at(-1); return !m?.is_user && m?.extra?.avereth?.extraction?.status === 'pending'; }, null, { timeout: 60000, polling: 30 });
                await wait(1200);
                one.phase2 = { when: 'world reading pending', ms: Date.now() - sendAt, ...(await page.evaluate(() => { const m = SillyTavern.getContext().chat.at(-1), c = document.querySelector('#chat .last_mes .av-turncard'), chat = document.querySelector('#chat'), cr = chat.getBoundingClientRect(), q = c?.getBoundingClientRect(); return { world: m.extra?.avereth?.extraction?.status || null, card: c ? [...c.querySelectorAll('.av-chip')].map((x) => x.textContent.trim()) : null, cardVisiblePx: c ? Math.round(Math.max(0, Math.min(q.bottom, cr.bottom) - Math.max(q.top, cr.top))) : null, cardH: c ? Math.round(q.height) : null, status: document.querySelector('#avereth-action-status').textContent, place: document.querySelector('.av-status-world')?.innerText.replace(/\s+/g, ' ') || '' }; })) };
                await cardShot(`probe_t_${v.name}_2_world_pending`);
                // (3) applied
                await page.waitForFunction(() => { const s = SillyTavern.getContext().chat.at(-1)?.extra?.avereth?.extraction?.status; return s && s !== 'pending'; }, null, { timeout: 60000, polling: 30 });
                delays = null;
                await idle(); await wait(900);
                one.phase3 = { when: 'world reading applied', ms: Date.now() - sendAt, ...(await page.evaluate(() => { const m = SillyTavern.getContext().chat.at(-1), c = document.querySelector('#chat .last_mes .av-turncard'), chat = document.querySelector('#chat'), cr = chat.getBoundingClientRect(), q = c?.getBoundingClientRect(); return { world: m.extra?.avereth?.extraction?.status || null, card: c ? [...c.querySelectorAll('.av-chip')].map((x) => x.textContent.trim()) : null, cardVisiblePx: c ? Math.round(Math.max(0, Math.min(q.bottom, cr.bottom) - Math.max(q.top, cr.top))) : null, cardH: c ? Math.round(q.height) : null, status: document.querySelector('#avereth-action-status').textContent, place: document.querySelector('.av-status-world')?.innerText.replace(/\s+/g, ' ') || '' }; })) };
                await cardShot(`probe_t_${v.name}_3_world_applied`);
                const trace = await stopSampler();
                replies = null;
                const w1 = await world();
                one.arrived = w1.at === to; one.place = [w0.place, w1.place];
                one.timeline = summarise(trace, sendAt, n0);
                await page.evaluate((was) => { $('#stream_toggle').prop('checked', !!was).trigger('change'); }, streamWas);
                r.variants.push(one);
                save();
            }
        });

        // c2) clicks while a reply is generated, and while it is streamed (in-page clicks: no waiting for actionability)
        await probe('pc2', async (r) => {
            await page.setViewportSize({ width: 1180, height: 900 });
            const press = (sel) => page.evaluate((sel) => { const b = document.querySelector(sel); if (!b) return 'no such control'; if (b.disabled) return `disabled (${b.title || ''})`; b.click(); const chip = document.querySelector('#avereth-action-chip'); return `${document.querySelector('#avereth-action-status').textContent} | input="${document.querySelector('#send_textarea').value}" | chip=${chip && !chip.hidden ? chip.querySelector('span').textContent : 'none'}`; }, sel);
            const paneNow = async () => (await ui()).pane;
            await seed(SCEN.market());
            let before = await world(), n = calls.length;
            await page.fill('#send_textarea', 'I wait by the stall and watch the row. VIEW_SLOW');
            await page.press('#send_textarea', 'Enter');
            await page.waitForSelector('#mes_stop', { state: 'visible', timeout: 15000 });
            const d = {};
            await press('#avereth-tab-inventory'); await wait(150); d.inventoryTabOpens = await paneNow();
            d.unequip = await press('#avereth-inventory [data-av-unequip="weapon"]');
            d.useNow = await press('#avereth-inventory [data-av-use-now]');
            d.drop = await press('#avereth-inventory [data-av-drop]');
            await shot('probe_c2_during_generation');
            await press('#avereth-tab-travel'); await wait(150); d.travelTabOpens = await paneNow();
            d.travelCard = await press('#avereth-travel [data-avereth-travel]:not(:disabled)');
            await press('#avereth-tab-rest'); await wait(150);
            d.rest = await page.evaluate(() => ({ disabled: document.querySelector('#avereth-rest button').disabled, reason: document.querySelector('#avereth-rest-reason').textContent }));
            await press('#avereth-tab-quests'); await wait(150);
            d.abandon = await press('#avereth-quests [data-av-abandon]'); await wait(100);
            d.abandonYes = await press('#avereth-quests [data-av-abandon-yes]');
            await press('#avereth-tab-present'); await wait(150);
            d.talk = await press('#avereth-present [data-av-talk]');
            d.invite = await press('#avereth-present [data-av-invite]');
            await page.evaluate(() => { const ta = document.querySelector('#send_textarea'); ta.value = ''; ta.dispatchEvent(new Event('input', { bubbles: true })); });
            d.stillGenerating = await page.evaluate(() => getComputedStyle(document.querySelector('#mes_stop')).display !== 'none');
            d.midLength = (await world()).length - before.length;
            await idle(); await wait(500);
            let after = await world();
            r.duringGeneration = { ...d, sentMessages: after.length - before.length, users: after.users - before.users, calls: since(n), weapon: [before.weapon, after.weapon], moved: Object.fromEntries(Object.keys(after.holders).filter((k) => before.holders[k] !== after.holders[k]).map((k) => [k, `${before.holders[k]} -> ${after.holders[k]}`])), status: (await ui()).status, input: (await ui()).textarea, pane: await paneNow() };
            // while a reply is streamed
            await seed(SCEN.market());
            const streamWas = await page.evaluate(() => { const was = $('#stream_toggle').prop('checked'); $('#stream_toggle').prop('checked', true).trigger('change'); return was; });
            before = await world(); n = calls.length;
            await page.fill('#send_textarea', 'I listen to the crowd for a while. VIEW_STREAM');
            await page.press('#send_textarea', 'Enter');
            await page.waitForFunction((len) => { const c = SillyTavern.getContext().chat; return c.length >= len + 2 && !c.at(-1).is_user && String(c.at(-1).mes || '').length > 60; }, before.length, { timeout: 30000, polling: 50 });
            const s1 = { charsAtFirstClick: await page.evaluate(() => String(SillyTavern.getContext().chat.at(-1).mes || '').length) };
            await press('#avereth-tab-inventory'); await wait(150); s1.inventoryTabOpens = await paneNow();
            s1.unequip = await press('#avereth-inventory [data-av-unequip="weapon"]');
            s1.useNow = await press('#avereth-inventory [data-av-use-now]');
            await press('#avereth-tab-travel'); await wait(150);
            s1.travelCard = await press('#avereth-travel [data-avereth-travel]:not(:disabled)');
            await shot('probe_c2_during_stream');
            s1.charsLater = await page.evaluate(() => String(SillyTavern.getContext().chat.at(-1).mes || '').length);
            s1.stillStreaming = await page.evaluate(() => getComputedStyle(document.querySelector('#mes_stop')).display !== 'none');
            await idle(); await wait(500);
            after = await world();
            r.duringStream = { ...s1, sentMessages: after.length - before.length, users: after.users - before.users, calls: calls.slice(n).map((c) => `${c.purpose}${c.stream ? ':stream' : ''}`), weapon: [before.weapon, after.weapon], finalChars: await page.evaluate(() => String(SillyTavern.getContext().chat.at(-1).mes || '').length), expectedChars: Array.from({ length: 40 }, (_, i) => `Sentence ${i + 1} of a long streamed reply rolls slowly across the hall.`).join(' ').length, pane: await paneNow(), status: (await ui()).status,
                cardAfter: await page.evaluate(() => document.querySelector('#chat .last_mes .av-turncard')?.textContent.slice(0, 80) || null), chatFromBottom: await page.evaluate(() => { const c = document.querySelector('#chat'); return Math.round(c.scrollHeight - c.scrollTop - c.clientHeight); }) };
            await page.evaluate((was) => { $('#stream_toggle').prop('checked', !!was).trigger('change'); }, streamWas);
        });

        // x) what happens to an open pane and its buttons while a reply is generated (a trace every 100 ms)
        await probe('px', async (r) => {
            await page.setViewportSize({ width: 1180, height: 900 });
            await seed(SCEN.market());
            await page.evaluate(() => { globalThis.__paneMut = 0; new MutationObserver((ms) => { globalThis.__paneMut += ms.length; }).observe(document.querySelector('#avereth-panes'), { childList: true, subtree: true, attributes: true }); });
            const before = await world(), n = calls.length;
            await page.fill('#send_textarea', 'I wait by the stall and watch the row. VIEW_SLOW');
            await page.press('#send_textarea', 'Enter');
            await page.waitForSelector('#mes_stop', { state: 'visible', timeout: 15000 });
            await page.locator('#avereth-tab-inventory').click();
            r.trace = [];
            const t0 = Date.now();
            let clicked = null;
            for (let i = 0; i < 70; i++) {
                const s = await page.evaluate(() => {
                    const p = document.querySelector('#avereth-inventory'), b = p.querySelector('[data-av-unequip="weapon"]'), rr = b?.getBoundingClientRect();
                    const top = b && rr.width ? document.elementFromPoint(rr.left + rr.width / 2, rr.top + rr.height / 2) : null;
                    const mut = globalThis.__paneMut; globalThis.__paneMut = 0;
                    return { open: p.open, hidden: p.hidden, btn: !!b, rect: rr ? [rr.left, rr.top, rr.width, rr.height].map(Math.round).join(',') : null, hit: top ? (top === b ? 'the button' : `${top.tagName.toLowerCase()}#${top.id}.${String(top.className).split(' ')[0]}`) : null,
                        gen: getComputedStyle(document.querySelector('#mes_stop')).display !== 'none', mut, status: document.querySelector('#avereth-action-status').textContent, len: SillyTavern.getContext().chat.length, active: document.querySelector('#avereth-tabs .av-tab-active')?.dataset.avTab || null };
                });
                r.trace.push({ t: Date.now() - t0, ...s });
                if (i === 5) { clicked = await page.evaluate(() => { const b = document.querySelector('#avereth-inventory [data-av-unequip="weapon"]'); if (!b) return 'no button'; b.click(); return `${document.querySelector('#avereth-action-status').textContent} | input="${document.querySelector('#send_textarea').value}"`; }); }
                if (i === 8) await shot('probe_x_pane_during_generation');
                if (!s.gen && i > 20 && s.status !== 'Weltabgleich läuft; Text bleibt als Entwurf erhalten') { if (r.trace.filter((x) => !x.gen).length > 12) break; }
                await wait(100);
            }
            r.clickDuring = clicked;
            await idle();
            const after = await world();
            r.end = { sentMessages: after.length - before.length, calls: since(n), weapon: [before.weapon, after.weapon], pane: (await ui()).pane };
            // the same with a real mouse click while generating, with a short timeout
            await seed(SCEN.market());
            await page.fill('#send_textarea', 'I wait a little longer. VIEW_SLOW');
            await page.press('#send_textarea', 'Enter');
            await page.waitForSelector('#mes_stop', { state: 'visible', timeout: 15000 });
            await page.locator('#avereth-tab-inventory').click();
            await wait(300);
            r.realClick = await page.locator('#avereth-inventory [data-av-unequip="weapon"]').click({ timeout: 2500 }).then(() => 'clicked').catch((e) => String(e.message).split('\n').slice(0, 12).join(' | '));
            r.realClickUi = await ui();
            await idle();
        });
        run.checks.finished = true;
    } finally {
        delays = null;
        replies = null;
        run.finished = new Date().toISOString();
        run.errorsTotal = errors();
        run.errorTexts = { page: lists.pageErrors.map((e) => e.text), console: lists.consoleErrors.map((e) => e.text), failedRequests: lists.failedRequests.map((e) => e.text).slice(0, 20) };
        save();
    }
    return run;
}
