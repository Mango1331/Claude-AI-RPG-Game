// Q1 (second half): the trade panel in its own click path: who is preselected, what a selection is bound to, and what
// typed or tampered quantities reach the composer's submit. Usage: node q1_panel.mjs <root>
import { load, scenarios, root } from './lib.mjs';
import { makeTurns } from './turn.mjs';
import { El, installDom } from './dom.mjs';
installDom();
const rootName = process.argv[2] || 'p275';
const E = await load(rootName);
const T = makeTurns(E);
const SC = scenarios();
const { installTradePanel } = await import(`${root(rootName)}/src/ui_trade.js`);
function panel(chatOf) {
    const box = new El('div'), submitted = [], notices = [], drafts = [];
    let rev = 0;
    const refresh = installTradePanel(box, { revision: () => 'r' + rev, live: () => T.state(chatOf()), notice: (t) => notices.push(t), draftText: (t) => drafts.push(t),
        submit: (result, stamp, companion) => submitted.push({ result, stamp, companion }) });
    const trade = box.children[0];
    const [title, party, source, purse, rows, output, buttons] = trade.children;
    const btn = (re) => buttons.children.find((b) => b.tagName === 'BUTTON' && re.test(b.textContent));
    const api = { box, trade, party, source, rows, output, submitted, notices, drafts, title, purse,
        open() { refresh(T.state(chatOf()), E.content); trade.open = true; trade.ontoggle(); },
        redraw() { rev++; refresh(T.state(chatOf()), E.content); },
        confirm: () => btn(/^(Kaufen|Verkaufen|Sortiment erfragen|Gebot erfragen|Bestätigen)/), ask: () => btn(/^Verhandeln/),
        inputs: () => rows.querySelectorAll('input[data-row]'),
        type(id, v) { const el = api.inputs().find((x) => x.dataset.row === id); el.value = v; rows.oninput(); return el; } };
    return api;
}
const show = (p) => `partner shown="${p.party.selectedLabel}" value=${p.party.value} options=${JSON.stringify(p.party.options.map(o => o._value))} source=${p.source.value} sources=${JSON.stringify(p.source.options.map(o => o._value))}`;
// --- 1. the trade scenario: companion first in the scene, an open offer of the stallholder
{
    const chat = structuredClone(SC.s08_handel.chat.slice(0, 23));
    const p = panel(() => chat);
    p.open();
    console.log('1. s08@23 opened:', show(p));
    console.log('   output:', p.output.textContent, '| confirm:', p.confirm()?.textContent, 'disabled=', p.confirm()?.disabled);
    console.log('   inputs:', p.inputs().map((i) => `${i.dataset.row} max=${i.max} value=${i.value}`));
    if (p.party.value !== 'npc.npcstallholder') { console.log('   (the player has to pick the stallholder by hand)'); p.party.value = 'npc.npcstallholder'; p.party.onchange(); console.log('   after picking:', show(p)); }
    p.type('l1', '1');
    console.log('   typed 1 -> output:', p.output.textContent, '| confirm:', p.confirm().textContent);
    p.confirm().click();
    const sub = p.submitted.at(-1);
    console.log('   submitted party:', sub?.result.selection.party, 'label:', sub?.result.label, 'total:', sub?.result.selection.total_cp);
    console.log('   BOUND == SHOWN:', sub?.result.selection.party === p.party.value);
    // tampered / odd quantities
    for (const v of ['2', '-1', '1.5', '0', '00', '1e2', ' 1', 'abc', '']) {
        const q = panel(() => chat); q.open();
        if (q.party.value !== 'npc.npcstallholder') { q.party.value = 'npc.npcstallholder'; q.party.onchange(); }
        const el = q.type('l1', v);
        const before = q.submitted.length;
        const clicked = q.confirm().click();
        console.log(`   qty "${v}" (valueAsNumber=${el.valueAsNumber}) -> confirm.disabled=${q.confirm().disabled} output="${q.output.textContent}" clicked=${clicked} submitted=${q.submitted.length - before} notice=${JSON.stringify(q.notices.at(-1) || null)}`);
        // a tampered DOM: the button enabled by hand
        if (q.confirm().disabled) { q.confirm().disabled = false; q.confirm().click(); console.log(`      forced click: submitted=${q.submitted.length - before} notice=${JSON.stringify(q.notices.at(-1) || null)}`); }
    }
    // the partner changed by hand to the companion: what is offered, what is bound
    const c = panel(() => chat); c.open();
    c.party.value = 'npc.ossen'; c.party.onchange();
    console.log('   companion chosen:', show(c), '| output:', c.output.textContent, '| confirm:', c.confirm().textContent, 'disabled=', c.confirm().disabled);
    // a stale selection: the stallholder's offer id kept while the partner is the companion (tampered source option)
    const t = panel(() => chat); t.open();
    if (t.party.value !== 'npc.npcstallholder') { t.party.value = 'npc.npcstallholder'; t.party.onchange(); }
    t.type('l1', '1');
    t.party._selected = t.party.options.findIndex(o => o._value === 'npc.ossen'); // changed without the change event
    console.log('   tampered partner without redraw:', show(t));
    t.confirm().click();
    console.log('     -> submitted', t.submitted.length, 'notice', JSON.stringify(t.notices.at(-1) || null));
}
// --- 2. the guild hall of s07@31: three partners, two with offers
{
    const chat = structuredClone(SC.s07_kampf.chat.slice(0, 31));
    const p = panel(() => chat); p.open();
    console.log('\n2. s07@31 opened:', show(p));
    p.party.value = 'npc.npcoutfitter'; p.party.onchange();
    console.log('   outfitter chosen:', show(p), 'inputs', p.inputs().map((i) => `${i.dataset.row} max=${i.max}`));
    p.type('l1', '1'); p.confirm().click();
    console.log('   submitted:', p.submitted.at(-1)?.result.label);
    // a redraw after the world changed keeps the chosen partner if still here
    p.redraw();
    console.log('   after a redraw (new revision):', show(p));
    // a click with an old stamp
    const q = panel(() => chat); q.open(); q.party.value = 'npc.npcoutfitter'; q.party.onchange(); q.type('l1', '1');
    // the world changes without the panel being redrawn (revision moved): the send is refused
    q.redrawRev = true;
}
// --- 3. hostile people at the gate (s09@37): who is preselected
{
    const chat = structuredClone(SC.s09_party.chat.slice(0, 37));
    const p = panel(() => chat); p.open();
    console.log('\n3. s09@37 opened:', show(p), '| title:', p.title.textContent, '| confirm:', p.confirm().textContent);
}
