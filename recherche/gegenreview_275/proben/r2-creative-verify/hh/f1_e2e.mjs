// r2-creative-verify F1: end-to-end on the stand-in host with the REAL index.js/composer/hub (DOM shim copied from r2-page).
// A travel card waits; the "Untersuchen…" draft of "Bekannt hier" is clicked; the message is sent. What does the turn do?
import { bootHost } from './harness/st.mjs';
import { ui } from './harness/ui.mjs';
import { ENGINE, SC, out } from './harness/lib.mjs';
import { pathToFileURL } from 'node:url';
import path from 'node:path';
const { foldChat, rec } = await import(pathToFileURL(path.join(ENGINE, 'src/host.js')).href);

const ORDER = process.argv[2] || 'travel-first'; // travel-first | draft-first | draft-only | talk-control | travel-first-free
const planCalls = [];
const llm = async ({ purpose, messages }) => {
    if (purpose === 'plan') {
        const user = messages.map((m) => m.content).join('\n');
        planCalls.push(user);
        const travel = /HOST HUD SELECTION/.test(user);
        const cmds = [{ seq: 1, type: 'attempt', feature: 'feat.1', aim: 'examine', approach: 'examine', stat: null, tool: null, possible: null, quote: 'I examine the slick moss' }];
        if (travel) cmds.push({ seq: 2, type: 'go', to: 'loc.mossback_warrens' });
        const id = (user.match(/HOST HUD SELECTION[^{]*\{"id":"([^"]+)"/) || [])[1];
        return JSON.stringify({ commands: cmds, ...(travel ? { hud_binding: { id, decision: 'use', seqs: [2] } } : {}) });
    }
    if (purpose === 'extract') return JSON.stringify({ scene: 'here', expected: {}, deltas: [], memory: null });
    return '{}';
};
const host = await bootHost({ engineDir: ENGINE, chats: { gate: SC.s01_stadt.chat.slice(0, 65) }, current: 'gate', llm });
const { click } = ui(host);
const n0 = host.chat.length;
const modeSel = () => host.$('#avereth-action-mode');
const sendRow = () => host.$('#avereth-action-send-row');
async function pickTravel() {
    await host.openPane('travel');
    const cards = host.$$('#avereth-travel [data-avereth-travel]');
    const card = cards.find((x) => /Eintreten/.test(x.textContent)) || cards.find((x) => !x.disabled);
    out('travel card', card?.textContent.replace(/\s+/g, ' ').trim().slice(0, 80));
    await click(card);
    out('  chip after travel pick', host.chip());
    out('  status', host.status());
}
async function clickDraft() {
    await host.openPane('present');
    const ds = host.$$('#avereth-present [data-avereth-draft]').map((x) => [x.textContent, x.getAttribute('data-avereth-draft')]);
    out('feature drafts in the pane', ds);
    const r = await click('#avereth-present [data-avereth-draft]');
    out('  click', r);
    out('  textarea', JSON.stringify(host.textarea.value));
    out('  chip', host.chip());
    out('  status', host.status());
}
if (ORDER === 'travel-first' || ORDER === 'travel-first-free') { await pickTravel(); await clickDraft(); }
else if (ORDER === 'draft-first') { await clickDraft(); await pickTravel(); out('  textarea after travel pick', JSON.stringify(host.textarea.value)); }
else if (ORDER === 'draft-only') { await clickDraft(); }
else if (ORDER === 'talk-control') {
    await pickTravel(); await host.openPane('present');
    const t = host.$('[data-av-talk]'); out('talk button', t ? t.dataset.avTalk : 'none');
    if (t) { await click(t); out('  textarea', JSON.stringify(host.textarea.value)); out('  status', host.status()); }
}
if (ORDER === 'travel-first-free') { const sel = modeSel(); sel.value = 'hud_free'; sel.dispatchEvent(new Event('change', { bubbles: true })); await host.settle(5); }
out('send row visible', !!sendRow() && !sendRow().hidden);
out('mode select value', `${modeSel()?.value} / shown option: ${[...(modeSel()?.options || [])].find((o) => o.value === modeSel()?.value)?.textContent}`);
const btn = host.chip() ? '#avereth-action-send' : '#send_but';
out('press', btn);
await click(btn, { settle: 10 });
await host.idle();
const u = host.chat.findLastIndex((m) => m.is_user);
const m = host.chat[u];
out('new messages', host.chat.length - n0);
out('user message', JSON.stringify(m?.mes));
out('bound input', JSON.stringify(m?.extra?.avereth_action_input ? { kind: m.extra.avereth_action_input.selection?.kind, mode: m.extra.avereth_action_input.mode, label: m.extra.avereth_action_input.label } : null));
out('display_text tail', JSON.stringify(String(m?.extra?.display_text || '').slice(-90)));
out('model calls', host.calls.map((c) => c.purpose));
const evs = (rec(m)?.events || []).map((e) => e.t).filter((t) => !['turn.started'].includes(t));
out('events on the player message', evs);
const oc = (rec(m)?.events || []).findLast((e) => e.t === 'outcome.recorded')?.d?.outcome;
out('resolutions', (oc?.resolutions || []).map((x) => `${x.type}:${x.status}`));
const st = foldChat(host.chat).state;
out('feat.1 history', (st.features?.['feat.1']?.history || []).map((h) => h.what));
out('pc at', st.scene?.at);
if (planCalls[0]) out('planner saw', planCalls[0].split('\n').filter((l) => /^PLAYER MESSAGE|I examine|HOST HUD SELECTION/.test(l)).map((l) => l.slice(0, 120)));
const nb = Object.values(host.prompts || {}).join('\n').split('\n').filter((l) => /INPUT MODE|EXAMINES|slick moss/.test(l)).map((l) => l.slice(0, 200));
out('narrator prompt lines', nb);
out('errors', { dom: host.doc._errors.length, emitter: host.eventSource.errors.map((e) => String(e.err).slice(0, 120)), toasts: host.toasts });
process.exit(0);
