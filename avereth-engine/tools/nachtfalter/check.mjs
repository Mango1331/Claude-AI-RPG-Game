// Targeted presentation check only. No account, ST process, network provider
// or persisting chat. Pass the exported HTML as first argument.
import {readFileSync as read} from 'node:fs';
import {testBrowser} from '../../tests/helpers/browser.js';
import {lab} from '../living_stage/lab.mjs';
import assert from 'node:assert/strict';

const server=await lab(),b=await testBrowser(),issues=[];
try{
    const p=await b.newPage({viewport:{width:1280,height:800}});
    p.setDefaultTimeout(7500);
    const run=(fn,arg)=>p.evaluate(fn,arg),click=s=>p.locator(s).first().click();
    const ui=text=>p.getByText(text,{exact:true}).first().click();
    const wait=ms=>p.waitForTimeout(ms);
    const shot=async n=>{await wait(420);if(process.argv[3])await p.screenshot({path:process.argv[3]+'/'+n+'.jpg',quality:90})};
    p.on('pageerror',e=>issues.push(e.message));
    p.on('console',m=>{if(['warning','error'].includes(m.type()))issues.push(m.text().slice(0,160))});
    p.on('requestfailed',q=>issues.push(q.url().slice(0,100)));
    async function scene(id){
        await p.goto(server.url+'/?scene='+id);
        await p.waitForFunction(()=>window.probe?.stage.isActive());
        await wait(340);
    }
    const bubble=p.locator('.avs-voice');
    for(const id of ['trade','contract','seal']){
        await scene(id);
        await click('#play');
        await bubble.waitFor();
        assert.ok(await run(()=>probe.unchanged()));
        const words=await bubble.locator('p[lang=en]').innerText();
        assert.match(words,{trade:/choice|custom|yours/i,seal:/welcome/i,contract:/contract|name|yours/i}[id]);
        assert.equal(await bubble.locator('button').count(),1);
        await shot('stage-'+id);
        await click('#stop');assert.equal(await bubble.isVisible(),false);
    }
    await scene('contract');
    await click('#play');await bubble.waitFor();
    await click('.avs-voice button');await bubble.waitFor({state:'hidden'});
    await run(()=>probe.stage.book(probe.chat,probe.chat.length-1));
    await wait(140);assert.equal(await bubble.isVisible(),false);
    await scene('trade');
    await click('#play');await bubble.waitFor();
    await run(()=>{const {chat}=probe;chat[chat.length-1].avereth_inactive=true;});
    await bubble.waitFor({state:'hidden'});
    await scene('guild');
    const text='Sera: "Coming along?" "Wait," said Dann Weaver.';
    assert.ok(await run(text=>{
        const {stage,chat}=probe,base=chat.length;
        chat.push({is_user:true,mes:'Sera?',extra:{avereth:{events:[]}}});
        stage.start(chat,base);stage.book(chat,base,true);
        chat.push({mes:text,extra:{avereth:{events:[],narration:{},extraction:{status:'applied'}}}});
        stage.settle(chat,base+1);
        return !('narrate' in stage || 'cancelSpeech' in stage);
    },text));
    await wait(280);
    assert.equal(await bubble.isVisible(),false);
    assert.equal(await run(()=>probe.chat.at(-1).mes),text);
    await scene('gate');
    await click('#play');
    await p.waitForSelector('.avv-journey');
    await wait(350);
    await click('#avs-place');await p.waitForSelector('#board[data-ready]');
    const position=()=>run(()=>document.querySelector('.avv-hero').style.transform);
    const covered=await position();
    await wait(220);assert.equal(await position(),covered);
    await click('#avs-back');await wait(430);assert.notEqual(await position(),covered);
    await click('.avv-skip');assert.ok(await run(()=>probe.unchanged()));
    await click('#stop');await wait(270);
    console.log('Bühne OK · Handel, Beitritt, Annahme, keine Narrator-Sprechblase, Abbruch, Inaktivierung, Überspringen, verdeckte Reise');
    await p.goto('about:blank');
    const requests=[];
    p.on('request',req=>{if(/^https?:/.test(req.url()))requests.push(req.url())});
    await p.setContent(read(process.argv[2],'utf8'),{timeout:30000});
    const board=p.locator('#board[data-ready]');
    await board.waitFor();
    const ready=()=>board.getAttribute('data-ready');
    await shot('atlas');
    const market=await ready();
    assert.ok(await p.locator('.neighbor').count()>0);
    await click('.ap-window');
    assert.match(await p.locator('#note').innerText(),/Adresse/);
    await click('button.tag.edge');
    await board.waitFor();assert.notEqual(await ready(),market);
    await ui('Gilde');await p.waitForSelector('.ap-window');
    await ui('Weltkarte');await board.waitFor();
    const pages=['world','vale','vale-09','town.alderwatch',market];
    for(const key of pages){
        if(key!=='world')await run(id=>{
            const root=document.querySelector('#viewer>div').shadowRoot;
            const control=[...root.querySelectorAll('#board [data-id]')].find(el=>el.dataset.id===id);
            if(!control)throw Error('missing '+id);
            control.dispatchEvent(new MouseEvent('click',{bubbles:true,detail:0}));
        },key);
        await p.locator('#board[data-ready="'+key+'"]').waitFor();
    }
    await ui('Weg nach Matwick');
    await p.waitForSelector('.ap-wake');
    assert.equal(await p.locator('.ap-nodes path').count(),2);
    const wake=p.locator('.ap-wake');
    const line=await wake.getAttribute('d');await wait(810);
    assert.notEqual(await wake.getAttribute('d'),line);
    await ui('Reise');await wait(340);
    await ui('Lichtstudie · Nacht');await wait(540);await ui('Bestätigten Halt zeigen');
    await p.waitForSelector('.avv-stop');await shot('halt');
    const marker=await p.locator('.ap-arrow').getAttribute('transform');
    await wait(140);assert.equal(await p.locator('.ap-arrow').getAttribute('transform'),marker);
    await ui('Magie');
    const ability=p.locator('[aria-label=Fähigkeit]');
    const range=p.locator('[aria-label="Moment der Aktion"]');
    const ink=()=>p.locator('.ac-effects').evaluate(canvas=>{
        const tile=document.createElement('canvas');
        tile.width=200;tile.height=96;
        const ctx=tile.getContext('2d',{willReadFrequently:true});
        ctx.drawImage(canvas,0,0,tile.width,tile.height);
        return new Uint32Array(ctx.getImageData(0,0,200,96).data.buffer).some(n=>(n>>>24)>20);
    });
    const scenes=['feuer','funke','knoten','welle','schild','linse','blink','absorption','heilung','eis'];
    assert.equal(await ability.locator('option').count(),scenes.length);
    for(const [i,name] of scenes.entries()){
        await ability.selectOption(String(i));
        const values=[];
        const hp=p.locator('.ac-heads[data-team=pc] .ac-health');
        for(const phase of ['Aufbau','Ausführung','Wirkung','Nachhall']){
            await ui(phase);values.push(Number(await range.inputValue()));
            if(name==='heilung')assert.match(await hp.innerText(),values.length>2?/80 \/ 80/:/66 \/ 80/);
            if(name==='absorption')assert.match(await hp.innerText(),/80 \/ 80/);
            if(phase==='Nachhall'){
                assert.ok(await ink(),name+' without residual light');
                await shot(name);
            }
            if(name==='feuer'&&phase==='Ausführung')await shot('lanze');
        }
        assert.ok(values.every((n,i)=>n>(values[i-1]||0)),name);
        await range.fill('190');
        if(name==='heilung')assert.match(await hp.innerText(),/66 \/ 80/);
        await ui('Weiter');await wait(160);
        assert.ok(+await range.inputValue()>190);
    }
    await ui('Zeitlupe');assert.equal(await p.getByText('Zeitlupe',{exact:true}).getAttribute('aria-pressed'),'true');
    await ui('Gespräche');await bubble.waitFor();
    for(const n of ['Gilde','Brett','Annahme','Abgabe','Rangaufstieg','Kauf','Verkauf','Dienstleistung']){
        const texts=new Set();
        for(let i=0;i<3;i++){
            await ui(n);await bubble.waitFor();
            texts.add(await bubble.locator('p[lang=en]').innerText());
            if(i===0&&n==='Kauf')await shot('rede');
        }
        assert.equal(texts.size,3,n);
    }
    await click('.avs-voice button');assert.equal(await bubble.isVisible(),false);
    await ui('Atlas IV');await p.waitForSelector('.ap-window');await wait(450);
    assert.deepEqual(requests,[]);
    assert.deepEqual(issues,[]);
    console.log('HTML OK · Nachbar, Adresse, vier Ebenen, 3 Abschnitte, Halt, 10 Kampfszenen mit vier Phasen, 8 Buchungen mit je 3 Sätzen, null HTTP-Anfragen');
}finally{await b.close();server.close()}
