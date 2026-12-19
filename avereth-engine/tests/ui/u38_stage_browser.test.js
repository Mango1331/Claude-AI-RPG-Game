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
    const r=nativeAction(state,content,text,chat.length);
    sent.push({text,ok:!!r?.state});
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

test('U38-02 in the stage: the original i57 puts the bought quiver on in the fitting room and takes it off by the same plan', { skip }, async (t) => {
    const { page, open, visible, book } = await stage(t, { i57: { chat: [msg('The fletcher wraps the quiver.')], state: u38At(57) } });
    await open('i57');
    await book('inventory');
    assert.match(await visible('.quiverBox').innerText(), /5 \/ 5 AT HAND · 3 IN POUCH[\s\S]*In pack: common F-Rank Quiver \(holds 20\)/i);
    await visible('.quiverBox button:has-text("Put on quiver")').click();
    await visible('button:has-text("Capacity 20")').click();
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
