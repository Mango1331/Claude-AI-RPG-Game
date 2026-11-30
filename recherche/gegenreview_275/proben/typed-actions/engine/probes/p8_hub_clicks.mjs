// The hub's click paths on the probe DOM (probes/dom.mjs): which action a click reaches, how often, and only after the
// second step where D3 asks for one. The `actions` are recorded, not executed (the composer's own code is read).
import fs from 'node:fs';
import { installDom, click, fire } from './dom.mjs';
import { load, scenarios, scripted } from './lib.mjs';
installDom();
const root = process.cwd();
const { content, foldChat, rec, prepareGenerationAsync, processReplyAny, runExtraction } = await load(root);
const { installHub } = await import(`${root}/src/ui/view/hub.js`);
const SC = scenarios(root);
function hubFor(state, returns = {}) {
    const box = document.createElement('div'), calls = [], told = [];
    let s = state;
    const actions = new Proxy({}, { get: (_, k) => (k === 'travelOption' ? () => null : k === 'usable' ? () => [] : (...a) => { calls.push([k, ...a]); return returns[k]; }) });
    const hub = installHub(box, { state: () => s, content: () => content, generating: () => false, panes: {}, counts: () => ({ travel: 0, trade: 0, partyShown: false, map: false, restOk: true }), actions, tell: (t) => told.push(t) });
    hub.refresh();
    return { box, hub, calls, told, set: (x) => { s = x; hub.refresh(); }, q: (sel) => box.querySelector(sel), qa: (sel) => box.querySelectorAll(sel), text: () => box.querySelector('#avereth-panes').textContent };
}
const show = (label, h) => console.log(`  ${label}: actions=${JSON.stringify(h.calls)} told=${JSON.stringify(h.told)}`);

console.log('=== quests pane (s01_stadt@67: a ready contract in the hall)');
{
    const s = foldChat(SC.s01_stadt.chat, 67).state, Q = 'quest.clear_mossback_warrens_level_1';
    const h = hubFor(s); h.hub.select('quests');
    console.log('  buttons:', h.qa('button').filter((b) => b.closest('#avereth-panes')).map((b) => b.textContent).join(' | '));
    click(h.q('[data-av-abandon]')); show('after "Aufgeben…"', h);
    console.log('   confirm row:', h.q('.av-confirm')?.textContent, '| focus on:', document.activeElement?.textContent);
    h.hub.refresh(); console.log('   after a redraw from outside the row is', h.q('[data-av-abandon-yes]') ? 'still there' : 'gone');
    click(h.q('[data-av-abandon-no]')); show('after "Abbrechen"', h);
    click(h.q('[data-av-abandon]')); h.hub.select('inventory'); h.hub.select('quests');
    console.log('   after a change of tab and back the row is', h.q('[data-av-abandon-yes]') ? 'STILL ARMED' : 'gone');
    click(h.q('[data-av-abandon]')); click(h.q('[data-av-abandon-yes]')); show('after "Aufgeben…" + "Ja, aufgeben"', h);
    console.log('   the row after it:', h.q('[data-av-abandon-yes]') ? 'still there' : 'gone');
    h.calls.length = 0;
    click(h.q('[data-av-turnin]')); click(h.q('[data-av-turnin]')); show('two clicks on "Abgeben"', h);
    h.calls.length = 0;
    click(h.q('[data-av-board]')); show('"Gildenbrett lesen"', h);
}
console.log('\n=== inventory pane (s07_kampf@75: three bones, Ossen here)');
{
    const s = foldChat(SC.s07_kampf.chat, 75).state, BONES = 'obj.loot.risen_bones.bone.f', DUST = 'obj.loot.risen_bones.dust.f';
    const h = hubFor(s); h.hub.select('inventory');
    click(h.q(`[data-av-give="${CSS.escape(BONES)}"]`)); show('after "Geben…" (stack of 3)', h);
    const row = h.q('.av-confirm');
    console.log('   row:', row.textContent.replace(/\s+/g, ' '), '| select value:', h.q('[data-av-give-select]').value, '| amount field value:', h.q('[data-av-give-qty]')?.value, 'max', h.q('[data-av-give-qty]')?.max);
    click(h.q('[data-av-give-yes]')); show('"Übergeben" with the default amount', h);
    h.calls.length = 0;
    click(h.q(`[data-av-give="${CSS.escape(BONES)}"]`)); const n = h.q('[data-av-give-qty]'); n.value = ''; fire(n, 'input'); click(h.q('[data-av-give-yes]')); show('an emptied amount', h);
    h.told.length = 0; n.value = '3'; fire(n, 'input'); click(h.q('[data-av-give-yes]')); show('amount 3', h);
    h.calls.length = 0;
    click(h.q(`[data-av-give="${CSS.escape(DUST)}"]`)); console.log('   single unit: amount field', h.q('[data-av-give-qty]') ? 'present' : 'absent'); click(h.q('[data-av-give-yes]')); show('single unit "Übergeben"', h);
    h.calls.length = 0;
    click(h.q(`[data-av-give="${CSS.escape(BONES)}"]`)); click(h.q('[data-av-cancel]')); show('"Geben…" then "Abbrechen"', h);
    // drop of a contract piece asks again, of another thing does not
    const slip = 'obj.slip.clear_the_old_crown_catacombs_level_1';
    click(h.q(`[data-av-drop-ask="${CSS.escape(slip)}"]`)); show('"Fallen lassen" of the contract slip (first click)', h);
    console.log('   row:', h.q('.av-confirm')?.textContent.replace(/\s+/g, ' '));
    click(h.q('[data-av-drop-yes]')); show('"Ja, fallen lassen"', h);
    h.calls.length = 0; click(h.q(`[data-av-drop="${CSS.escape(DUST)}"]`)); show('"Fallen lassen" of grave dust', h);
}
console.log('\n=== Charakter pane (s10_charakter@83: 10 free points, a Skill evolution, the class choice)');
{
    const s = foldChat(SC.s10_charakter.chat, 83).state, EVO = 'dec.skill.evo_mage_flame_lance_rank_enc_t33_enc_t36';
    for (const sent of [false, true]) {
        const h = hubFor(s, { assign: sent }); h.hub.select('sheet');
        click(h.q('[data-av-pt-plus="INT"]')); click(h.q('[data-av-pt-plus="INT"]')); click(h.q('[data-av-pt-plus="WIL"]'));
        click(h.q('[data-av-assign]')); show('after +INT +INT +WIL and "Verteilen…"', h);
        console.log('   confirm:', h.q('.av-confirm')?.textContent.replace(/\s+/g, ' '));
        click(h.q('[data-av-assign-yes]')); show(`"Ja, verteilen" (the send ${sent ? 'goes out' : 'is refused'})`, h);
        console.log('   points still chosen:', h.qa('.av-pt-n').map((b) => b.textContent).join(' '), '| confirm row', h.q('[data-av-assign-yes]') ? 'open' : 'closed');
    }
    {
        const h = hubFor(s, { assign: true }); h.hub.select('sheet');
        for (let i = 0; i < 14; i++) click(h.q('[data-av-pt-plus="INT"]'));
        console.log('   14 clicks on +INT with 10 free:', h.qa('.av-pt-n').map((b) => b.textContent).join(' '), '| "+" disabled:', h.q('[data-av-pt-plus="INT"]').disabled);
        click(h.q('[data-av-assign]')); click(h.q('[data-av-assign-yes]')); show('all ten on INT', h);
    }
    const h = hubFor(s); h.hub.select('sheet');
    click(h.q(`[data-av-accept="${CSS.escape(EVO)}"]`)); show('"Annehmen…" (evolution)', h);
    console.log('   confirm:', h.q('.av-confirm')?.textContent.replace(/\s+/g, ' '));
    click(h.q('[data-av-growth-no]')); show('"Abbrechen"', h);
    click(h.q(`[data-av-accept="${CSS.escape(EVO)}"]`)); click(h.q('[data-av-accept-yes]')); show('"Annehmen…" + "Ja, annehmen"', h);
    h.calls.length = 0;
    click(h.q(`[data-av-decline="${CSS.escape(EVO)}"]`)); console.log('   confirm:', h.q('.av-confirm')?.textContent.replace(/\s+/g, ' ')); click(h.q('[data-av-decline-yes]')); show('"Ablehnen…" + "Ja, ablehnen"', h);
    h.calls.length = 0;
    click(h.q('[data-av-accept="class.e.arcane"]')); console.log('   confirm:', h.q('.av-confirm')?.textContent.replace(/\s+/g, ' ')); click(h.q('[data-av-accept-yes]')); show('class option "Wählen…" + "Ja, wählen"', h);
    h.calls.length = 0;
    click(h.q('[data-av-decline="dec.class.e"]')); console.log('   confirm:', h.q('.av-confirm')?.textContent.replace(/\s+/g, ' ')); click(h.q('[data-av-decline-yes]')); show('"Später" + "Ja, später"', h);
    h.calls.length = 0;
    const box2 = h.q('[data-av-learn-box]'); box2.open = true;
    const d = h.q('[data-av-learn-duration]'); d.value = 'until:evening'; fire(d, 'change');
    click(h.q('[data-av-learn="train|learn|mage.flame_lance"]')); show('"Üben" Flame Lance with "Bis zum Abend"', h);
    h.calls.length = 0; d.value = '120'; fire(d, 'change'); click(h.q('[data-av-learn="train|learn|STR"]')); show('"Stärke" with 2 Stunden', h);
}
console.log('\n=== status bar: an open payment card (s07_kampf@25 + a payment in his words)');
{
    const chat = structuredClone(SC.s07_kampf.chat.slice(0, 25)), s0 = foldChat(chat).state;
    const seller = s0.scene.present.find((id) => id !== 'pc' && s0.entities[id]?.kind === 'npc' && s0.entities[id]?.name), name = s0.entities[seller].name, m = `I leave five copper on the counter for ${name}.`;
    chat.push({ mes: m, is_user: true, is_system: false, extra: {} });
    await prepareGenerationAsync(chat, content, { type: 'normal', llm: scripted([{ purpose: 'plan', content: JSON.stringify({ commands: [{ seq: 1, type: 'pay', to: seller, amount_cp: 5, for: null, money: { quote: 'five copper', currency_quote: null }, recipient_quote: name, quote: m }] }) }], [], { strict: false }) });
    chat.push({ mes: `${name} looks at the coins.`, is_user: false, is_system: false, extra: {} });
    if (processReplyAny(chat, chat.length - 1, content, {})?.extract) await runExtraction(chat, chat.length - 1, content, scripted([{ purpose: 'extract', content: JSON.stringify({ scene: 'here', expected: {}, deltas: [], memory: null }) }], [], { strict: false }));
    const s = foldChat(chat).state;
    const h = hubFor(s);
    console.log('  bar:', h.q('.av-payments')?.textContent.replace(/\s+/g, ' '));
    click(h.q('[data-av-pay]')); show('after "Bezahlen…"', h);
    console.log('   confirm:', h.q('[data-av-pay-yes]')?.closest('.av-confirm')?.textContent.replace(/\s+/g, ' '), '| focus on:', document.activeElement?.textContent);
    click(h.q('[data-av-pay-no]')); show('"Abbrechen"', h);
    click(h.q('[data-av-pay]')); click(h.q('[data-av-pay-yes]')); show('"Bezahlen…" + "Ja, zahlen"', h);
    console.log('   after it: confirm row', h.q('[data-av-pay-yes]') ? 'open' : 'closed', '| the card is still shown (the state has not changed yet):', !!h.q('[data-av-pay]'));
    // not enough coin: the button is closed
    const poor = structuredClone(s); poor.entities.pc.sheet.coin_cp = 2;
    const h2 = hubFor(poor);
    console.log('  with 2 cp: button disabled =', h2.q('[data-av-pay]').disabled, '| title:', h2.q('[data-av-pay]').title);
}
