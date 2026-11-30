// Q6: the claim payment in the Party pane's click path beyond the existing test: a lock between asking and "Ja, zahlen",
// a redraw, closing and reopening, the amount sent.
import { load, scenarios, root } from './lib.mjs';
import { makeTurns } from './turn.mjs';
import { El, installDom } from './dom.mjs';
installDom();
const E = await load('p275'); const T = makeTurns(E); const SC = scenarios();
const { installPartyPanel } = await import(`${root('p275')}/src/ui_party.js`);
const CLAIM = 'quest.rid_the_coldwell_boathouses_of_the_dock_bear/npc.ossen';
const s = structuredClone(E.foldChat(SC.s08_handel.chat, 47).state); s.party.claims[CLAIM].paid = 40; // 125 cp still due
function pane({ state = s } = {}) {
    const sent = [], told = [], box = new El('div'); let stamp = 'r1', lock = '';
    const api = installPartyPanel(box, { state: () => state, content: () => E.content, revision: () => stamp, blocked: () => lock, send: (t) => sent.push(t), tell: (t) => told.push(t) });
    api.open();
    const panel = box.children[0];
    const buttons = () => [...box.all()].filter((n) => n.tagName === 'BUTTON');
    return { api, panel, sent, told, buttons, find: (re) => buttons().find((b) => re.test(b.textContent)), setStamp: (v) => { stamp = v; }, setLock: (v) => { lock = v; }, reason: () => panel.children[1].textContent };
}
{
    const p = pane(), pay = p.find(/^Anspruch bezahlen/);
    console.log('button:', pay.textContent);
    pay.onclick();
    p.setLock('Erzählung läuft.');
    p.find(/^Ja, zahlen$/).onclick();
    console.log('1. locked between asking and yes -> sent', JSON.stringify(p.sent), 'reason shown:', JSON.stringify(p.reason()));
    p.api.update();
    console.log('   after update(): yes disabled =', p.find(/^Ja, zahlen$/)?.disabled, 'row still there =', !!p.find(/^Ja, zahlen$/));
    p.setLock('');
    p.api.update();
    p.find(/^Ja, zahlen$/).onclick();
    console.log('   unlocked -> sent', JSON.stringify(p.sent), 'panel open after sending:', p.panel.open);
}
{
    const p = pane(); p.find(/^Anspruch bezahlen/).onclick();
    p.panel.open = false; p.panel.ontoggle(); p.panel.open = true; p.panel.ontoggle();
    console.log('2. closed and reopened: confirm row gone =', !p.find(/^Ja, zahlen$/), 'sent', JSON.stringify(p.sent));
}
{
    // the amount: with less coin than the claim no button; a claim of somebody not here no button
    const poor = structuredClone(s); poor.entities.pc.sheet.coin_cp = 100;
    console.log('3. 100 cp for a claim of 125: pay button =', !!pane({ state: poor }).find(/^Anspruch bezahlen/));
    const away = structuredClone(s); away.scene.present = away.scene.present.filter((id) => id !== 'npc.ossen');
    console.log('   the companion not here: pay button =', !!pane({ state: away }).find(/^Anspruch bezahlen/));
    const dead = structuredClone(s); dead.entities['npc.ossen'].status = 'dead';
    console.log('   the companion dead: pay button =', !!pane({ state: dead }).find(/^Anspruch bezahlen/));
    const fight = structuredClone(s); fight.encounter = { id: 'x', combatants: {}, current: 'pc' };
    const f = pane({ state: fight }), b = f.find(/^Anspruch bezahlen/);
    console.log('   in a fight: button drawn =', !!b, 'disabled =', b?.disabled, 'reason:', JSON.stringify(f.reason()));
}
