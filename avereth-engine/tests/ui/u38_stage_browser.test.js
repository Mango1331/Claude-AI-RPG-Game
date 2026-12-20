// U38 (.321) in the real stage (src/ui/stage, the living stage lab's mount, a desktop window): the original U38 state
// i57 puts the bought quiver on through the fitting room (preview, apply) and takes it off again by the same plan; and an
// ordinary walk away from a fight's arrows says once, briefly, that they stay behind (until .321 only a turn with a
// result to play said it, so the usual walk away said nothing). A sent line is booked by the engine in the page. No
// model call, no ST server.
import test from 'node:test';
import assert from 'node:assert/strict';
import { skip } from '../helpers/browser.js';
import { stage } from '../helpers/stage_browser.js';
import { loadProductContent, Game } from '../helpers.js';
import { applyEvent } from '../../src/state.js';
import { scaleCreature } from '../../src/npcgen.js';
import { playerTurn } from '../../src/engine.js';
import { u38At } from '../v4/u38_lib.js';

const c = await loadProductContent();
const msg = (mes) => ({ is_user: false, name: 'Avereth', mes, extra: {} });
function walkAway() {
    const table = c.gear.ammunition.recovery, keep = structuredClone(table);
    for (const k of Object.keys(table.quality)) table.quality[k] = 1;
    table.per_rank = 0;
    try {
        const g = new Game(c, { seed: 5 });
        g.turn('Rogue');
        g.turn('Reedwatch: Reedline Shot + Power Shot');
        let s = g.state;
        const profile = scaleCreature(c.anchors.get('boar'), 2, 'normal', c);
        for (const e of [{ t: 'entity.created', d: { entity: { id: 'mon.a', kind: 'creature', name: null, descriptors: ['boar'], anchor: 'boar', species: 'boar', status: 'alive', location: s.scene.location, profile } } },
            { t: 'scene.entered', d: { id: 'mon.a', band: 'SHORT', cover: 'none' } }, { t: 'scene.awareness', d: { id: 'mon.a', level: 'aware' } }]) applyEvent(s, e);
        for (let i = 0; i < 14 && (i === 0 || s.encounter); i++) s = playerTurn(s, c, 'I shoot.', { intent: { kind: 'attack', skill: 'rogue.reedline_shot', target: 'mon.a' }, c: true }).state;
        assert.equal(s.encounter, null);
        const n = s.arrows_lying.arrows.reduce((k, a) => k + a.qty, 0);
        assert.ok(n >= 1, 'his arrows lie where he fought');
        const after = structuredClone(s);
        const ev = { t: 'scene.moved', d: { at: s.scene.location, location: s.scene.location, reset_present: true } };
        applyEvent(after, ev);
        assert.equal(after.arrows_lying ?? null, null, 'gone once he leaves');
        return { n, sample: { chat: [msg('The boar lies still.')], state: after, receipt: { before: s, events: [ev] } } };
    } finally { Object.assign(table, keep); }
}

for(const width of [1440,760]) test('U38-02 in the stage at '+width+': the original i57 puts the bought quiver on in the fitting room and takes it off by the same plan', { skip }, async (t) => {
    const { page, open, visible, book } = await stage(t, { i57: { chat: [msg('The fletcher wraps the quiver.')], state: u38At(57) } });
    await page.setViewportSize({width,height:900});
    await open('i57');
    await book('inventory');
    assert.match(await visible('.quiverBox').innerText(), /5 \/ 5 AT HAND · 3 IN POUCH[\s\S]*In pack: common F-Rank Quiver \(holds 20\)/i);
    await visible('.quiverBox button:has-text("Put on quiver")').click();
    const slot = visible('.outfit [data-slot="offhand"]');
    assert.match(await slot.innerText(), /Empty/i);
    assert.equal(await slot.locator('i path').getAttribute('d'),'M4 4H20V20H4ZM8 12H16');
    await visible('button:has-text("Capacity 20")').click();
    await fits(page,'.outfit,.outfitBody,.socketList,.fittingBag,.fittingEffects,.choosePlace');
    await visible('button:has-text("Apply changes")').click();
    await page.waitForFunction(() => window.__u38.sent.length === 1);
    assert.deepEqual(await page.evaluate(() => window.__u38.sent.map((x) => [x.text.split(' ')[0], x.ok])), [['#outfit', true]]);
    assert.equal(await page.evaluate(() => window.__u38.state().entities.pc.sheet.equipment.quiver?.slot), 'quiver');
    await book('inventory');
    assert.match(await visible('.quiverBox').innerText(), /8 \/ 20 AT HAND · 0 IN POUCH[\s\S]*Worn: common F-Rank Quiver/i);
    await visible('.quiverBox button:has-text("Change or take off quiver")').click();
    await visible('button:has-text("Unequip")').click();
    await visible('button:has-text("Apply changes")').click();
    await page.waitForFunction(() => window.__u38.sent.length === 2);
    assert.equal(await page.evaluate(() => window.__u38.state().entities.pc.sheet.equipment.quiver ?? null), null);
    await book('inventory');
    assert.match(await visible('.quiverBox').innerText(), /5 \/ 5 AT HAND · 3 IN POUCH/i, 'back to loose at hand; no arrow lost');
});

test('U38-06 in the stage: an ordinary walk away from his arrows says once that they stay behind', { skip }, async (t) => {
    const { n, sample } = walkAway();
    const { page, open } = await stage(t, { leave: sample });
    await open('leave');
    await page.evaluate(() => window.__u38.play());
    const note = page.locator('#avs-note');
    await note.filter({ hasText: 'left behind' }).waitFor();
    assert.equal(await note.innerText(), `${n} ${n === 1 ? 'arrow' : 'arrows'} left behind (${n} Standard Arrow): lost.`);
});

async function fits(page,selector) {
    const bad=await page.locator(selector).evaluateAll(els=>els.filter(e=>e.clientWidth && e.scrollWidth>e.clientWidth+2)
        .map(e=>[e.className,e.scrollWidth,e.clientWidth,e.textContent.slice(0,40)]));
    assert.deepEqual(bad,[],selector+' overflow '+JSON.stringify(bad));
}

for(const width of [1440,760]) {
    test('U38 · all six live choices, spellbook and practice at '+width, {skip}, async t=>{
        const {page,open,visible}=await stage(t,{start:{state:new Game(c).state,chat:[msg('Choose a class.')] }});
        await page.setViewportSize({width,height:900});
        for(const cls of ['warrior','rogue','mage']) {
            const styles=c.start.rulesets[2].starter_styles[cls];
            for(const [index,style] of styles.entries()){
                await open('start');
                await page.locator('.av-classes [data-start]').filter({hasText:new RegExp(cls,'i')}).click();
                await page.locator('.av-look [data-begin]').click();
                await page.locator('[data-style="'+index+'"]').click();
                const ids=style.pool.slice(0,2);
                const k=c.skills.get(ids[0]);
                const summary=await page.innerText('.avs-technique');
                assert.ok(summary.includes(k.name) && summary.includes(k.cost.amount+' '+k.cost.resource.toUpperCase()),summary);
                assert.ok(summary.includes(k.effect_text),summary);
                if(k.offhand) assert.ok(summary.includes('offhand'));
                if(k.attack) assert.match(summary,/Raw =/);
                await fits(page,'#avs-stage,.avs-create,.avs-technique,.avs-kit,.avs-styles,[data-start]');
                for(const id of ids) await page.locator('[data-start="'+id+'"]').click();
                await page.locator('.avs-create [data-begin]').click();
                await page.waitForFunction(()=>window.__u38.state().mode==='story');
                const s=await page.evaluate(()=>window.__u38.state());
                assert.equal(s.creation.style,style.id);
                assert.equal(s.entities.pc.sheet.gold,50);
                assert.ok(ids.every(id=>s.entities.pc.sheet.skills[id]));
                if(style.id==='rogue.bow')assert.equal(s.entities.pc.sheet.inventory.standard_arrow,20);
                await page.locator('.avs-head nav [data-avs-open=spellbook]').click();
                await visible('.skillItem:has-text("'+k.name+'")').click();
                await visible('.skillDetail').filter({hasText:k.name}).waitFor();
                const text=await visible('.skillDetail').innerText();
                assert.ok(text.includes(k.name) && text.includes(k.cost.amount+' '+k.cost.resource.toUpperCase()),text);
                await fits(page,'.skillDetail,.skillItem,#avs-book');
                if(style.id!=='rogue.bow') continue;
                await visible('[data-a=learn]').click();
                const lesson=page.locator('.bb-lesson').filter({hasText:k.name});
                await lesson.getByRole('button',{name:'Practice'}).click();
                await page.waitForFunction(()=>window.__u38.sent.some(x=>x.text.startsWith('#practice')));
                const after=await page.evaluate(()=>window.__u38.state());
                assert.equal(after.clock.minute-s.clock.minute,60);
                assert.equal(after.entities.pc.sheet.skills[k.id].pp,18);
                await fits(page,'#avs-stage,#avs-book');
            }
        }
    });
    test('U38 · checkout at the fletcher at '+width, {skip}, async t=>{
        const state=u38At(54);
        state.entities.pc.sheet.gold=200;
        const {page,open}=await stage(t,{shop:{state,chat:[msg('At the fletcher.')] }});
        await page.setViewportSize({width,height:900});
        await open('shop');
        await page.locator('.avs-head nav [data-avs-open=trade]').click();
        await page.locator('select[aria-label="Trading partner"]').selectOption('npc.shop_85d8bd68_smith');
        await page.locator('.ct-sign strong').filter({hasText:'Fletcher'}).waitFor();
        await page.getByLabel('Quantity Standard Arrow',{exact:true}).fill('40');
        const negotiate=page.getByRole('button',{name:'Negotiate'});
        assert.equal(await negotiate.evaluate(el=>getComputedStyle(el).whiteSpace),'nowrap');
        await page.locator('.ct-foot').getByRole('button',{name:/View cart/}).click();
        await fits(page,'#avs-stage,#avs-book,.ct-main,.ct-focus,.ct-scroll,.ct-foot,.ct-card,.ct-qty');
        await page.locator('.ct-foot').getByRole('button',{name:/Buy.*40 Gold/}).click();
        await page.waitForFunction(()=>window.__u38.sent.length===1);
        const [after,sent]=await page.evaluate(()=>[window.__u38.state(),window.__u38.sent]);
        assert.equal(sent[0].events.filter(x=>x==='transaction.completed').length,1);
        assert.equal(after.entities.pc.sheet.gold,160);
        const arrows=s=>Object.values(s.objects).filter(o=>o.holder?.entity==='pc' && /Standard Arrow/.test(o.name)).reduce((n,o)=>n+o.qty,0);
        assert.equal(arrows(after)-arrows(state),40);
    });
}
