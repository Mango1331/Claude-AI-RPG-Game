// U38 (.321) in the real stage (src/ui/stage, the living stage lab's mount, a desktop window): the original U38 state
// i57 puts the bought quiver on through the fitting room (preview, apply) and takes it off again by the same plan; and an
// ordinary walk away from a fight's arrows says once, briefly, that they stay behind (until .321 only a turn with a
// result to play said it, so the usual walk away said nothing). A sent line is booked by the engine in the page. No
// model call, no ST server.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { testBrowser, skip } from '../helpers/browser.js';
import { loadProductContent, Game } from '../helpers.js';
import { applyEvent } from '../../src/state.js';
import { scaleCreature } from '../../src/npcgen.js';
import { playerTurn } from '../../src/engine.js';
import { u38At } from '../v4/u38_lib.js';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const c = await loadProductContent();
const PAGE = fs.readFileSync(path.join(ROOT, 'tools/living_stage/index.html'), 'utf8').replace('/tools/living_stage/preview.js', '/u38/preview.js');
// the lab's mount (tools/living_stage/preview.js) with a sample's state; the send button books the line in the page
const PREVIEW = `import {installActionComposer} from '/src/action_composer.js';
import {loadContentPack} from '/src/content.js';
import {installStage} from '/src/ui/stage/frame.js';
import {remember} from '/src/ui/stage/preferences.js';
import {nativeAction} from '/src/v4/native_actions.js';
import {playerTurn} from '/src/engine.js';
import {playerTurnV4} from '/src/v4/turn.js';
import {validateActionSelection} from '/src/action_input.js';
import {tradeDraft} from '/src/trade_input.js';
const by=id=>document.getElementById(id);
const id=new URLSearchParams(location.search).get('id');
const {chat,receipt,state:first}=await fetch('/sample/'+id).then(r=>r.json());
let state=first,version=1,input=null;
const content=await loadContentPack(n=>fetch('/content/'+n).then(r=>r.json()));
const ctx={chat,chatMetadata:{},characters:[{avatar:'avereth.png',name:'Avereth V4'}],characterId:0,groupId:null,getCurrentChatId:()=>id,
    eventTypes:{GENERATION_ENDED:'ge',GENERATION_STARTED:'gs',GENERATION_AFTER_COMMANDS:'ga',MESSAGE_SENT:'ms'},eventSource:{on(){}}};
const revision=()=>String(version),common={context:()=>ctx,content:()=>content,enabled:()=>true};
const composer=installActionComposer({...common,state:()=>state,revision,settings:()=>({enabled:true,actionTextMode:'hud_free'}),
    blocked:()=>null,save:async()=>{},retry(){},status:()=>''});
remember('active.lab',true);
const stage=installStage({...common,composer,projection:{current:()=>({state}),revision,
    before:(_,index)=>({state:receipt && index===chat.indexOf(input)?receipt.before:state})},
    record:m=>m?.extra?.avereth,profile:()=>'lab',phase:()=>'',planning:()=>false});
const sent=[];
by('send_but').disabled=false;
by('send_but').onclick=()=>{
    const text=by('send_textarea').value.trim();by('send_textarea').value='';
    const draft=composer.selected();
    let r;
    if(state.mode==='creation') r=playerTurn(state,content,text);
    else if(draft?.tradeRoutine){
        const valid=validateActionSelection(draft.selection,state,content);
        const trade=tradeDraft(state,content,draft.selection);
        if(!valid.ok || !trade.routine || trade.label!==text) throw new Error('Rejected stale trade');
        r=playerTurnV4(state,content,text,{c:true,panelUnlessOpen:true,commands:valid.mapped.commands});
    } else r=nativeAction(state,content,text,chat.length);
    sent.push({text,ok:!!r?.state,events:r?.events?.map(e=>e.t)});
    if(r?.state){state=r.state;version++;}
    composer.refresh();stage.schedule();
};
window.__u38={sent,state:()=>state,play(){
    input={is_user:true,mes:'I walk back.',extra:{avereth:{events:receipt.events}}};
    const index=chat.push(input)-1;version++;stage.start(chat,index);stage.book(chat,index,true);
}};
window.__ready=true;`;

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

async function stage(t, samples) {
    const browser = await testBrowser();
    t.after(() => browser.close());
    const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
    const problems = [];
    page.on('pageerror', (e) => problems.push(String(e.message || e)));
    page.on('console', (m) => { if (m.text().includes('[Avereth]')) problems.push(m.text()); });
    t.after(() => assert.deepEqual(problems, []));
    await page.route('http://avereth.test/**', (route) => {
        const rel = decodeURIComponent(new URL(route.request().url()).pathname);
        if (rel === '/page.html') return route.fulfill({ status: 200, contentType: 'text/html', body: PAGE });
        if (rel === '/u38/preview.js') return route.fulfill({ status: 200, contentType: 'text/javascript', body: PREVIEW });
        if (rel.startsWith('/sample/')) return route.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify(samples[rel.slice(8)]) });
        const file = path.join(ROOT, rel);
        if (!file.startsWith(ROOT + path.sep) || !fs.existsSync(file) || fs.statSync(file).isDirectory()) return route.fulfill({ status: 404, body: '' });
        const ext = path.extname(file);
        return route.fulfill({ status: 200, body: fs.readFileSync(file), contentType: { '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.svg': 'image/svg+xml' }[ext] || 'application/octet-stream' });
    });
    page.setDefaultTimeout(10000);
    return {
        page,
        async open(id) {
            await page.goto('http://avereth.test/page.html?id=' + id);
            await page.waitForFunction(() => window.__ready === true);
            // the stage's lazy modules (books, rewards) load after its first paint
            await page.waitForSelector('#avs-stage:not([hidden])');
            await page.waitForLoadState('networkidle');
        },
        visible: (sel) => page.locator(sel).filter({ visible: true }).first(),
        // after a booked line the stage first redraws for the new revision (src/ui/stage/frame.js open), as a player
        // clicks after it: a second click once the redraw has run
        async book(key) {
            const box = page.locator('.quiverBox').filter({ visible: true }).first();
            for (let i = 0; i < 3; i++) {
                await page.evaluate((key) => document.querySelector(`[data-avs-open="${key}"]`).click(), key);
                if (await box.waitFor({ timeout: 2500 }).then(() => true, () => false)) return;
            }
            await box.waitFor({ timeout: 1 });
        },
    };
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
