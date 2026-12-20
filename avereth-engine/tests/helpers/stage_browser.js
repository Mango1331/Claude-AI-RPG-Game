import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { testBrowser } from './browser.js';
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const PAGE = fs.readFileSync(path.join(ROOT, 'tools/living_stage/index.html'), 'utf8').replace('/tools/living_stage/preview.js', '/u38/preview.js');
// the lab's mount (tools/living_stage/preview.js) with a sample's state; the send button books the line in the page
// Register the same objective blocks as the ST runtime before reading archived quests.
const PREVIEW = `import '/src/v4/quests/index.js';
import {installActionComposer} from '/src/action_composer.js';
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
    input={is_user:true,mes:receipt.text||'I walk back.',extra:{avereth:{events:receipt.events}}};
    const index=chat.push(input)-1;version++;stage.start(chat,index);stage.book(chat,index,true);
}};
window.__ready=true;`;

export async function stage(t, samples) {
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
