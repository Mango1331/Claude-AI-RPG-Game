import { load, scenarios, user20, fmtErr } from './lib.mjs';
import { mountComposer, PANES, SECOND_STEPS } from './composer_harness.mjs';
const L = await load();
const SC = scenarios();
for (const [k, n] of [['s01_stadt', 74], ['s08_handel', 46], ['s07_kampf', 81], ['s10_charakter', 83], ['s06_dungeon', 27]]) {
    const chat = SC[k].chat.slice(0, n), s = L.host.foldChat(chat).state;
    const c = await mountComposer(L, { getState: () => s, chat });
    try { c.api.refresh(); } catch (e) { console.log(k, 'refresh threw', fmtErr(e)); continue; }
    const opened = [];
    for (const p of PANES) {
        try {
            if (!c.openTab(p)) continue;
            opened.push(p);
            if (p === 'party') { const el = c.dom.document.getElementById('avereth-party-panel'); el.ontoggle?.(); }
            if (p === 'trade') { const el = c.dom.document.getElementById('avereth-trade'); el.ontoggle?.(); }
            for (const sel of SECOND_STEPS) { const b = (p === 'travel' ? null : c.pane(p)?.querySelector(sel)) || null; if (b && !b.disabled) b.click(); }
        } catch (e) { console.log(k, p, 'threw', fmtErr(e)); }
    }
    console.log(k, n, 'writes', c.dom.writes.length, 'bytes', c.dom.writes.reduce((a, w) => a + w.html.length, 0), 'opened', opened.join(','), '| status:', JSON.stringify(c.told()), '| sent', c.sent.length, '| unsupported selectors', [...c.dom.unsupported].join(' ; '));
    const labels = new Map();
    for (const w of c.dom.writes) labels.set(w.label, (labels.get(w.label) || 0) + 1);
    console.log('   ', [...labels.entries()].map(([l, x]) => `${l} x${x}`).join(' | '));
}
