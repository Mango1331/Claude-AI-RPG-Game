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
        await shot('stage-'+id);
        await click('#stop');assert.equal(await bubble.isVisible(),false);
    }
    await scene('guild');
    await run(async()=>{
        const {stage,chat}=probe;
        const {hash32}=await import('/src/util.js');
        const {streamReply}=await import('/src/v4/narrator_stream.js');
        const base=chat.length;
        window.input=()=>{
            chat.length=base;
            const user={is_user:true,mes:'Sera?',extra:{avereth:{events:[]}}};
            chat.push(user);
            stage.start(chat,base);stage.book(chat,base,true);
            const msg={mes:'',swipe_id:0,extra:{}};
            const processor={messageId:chat.push(msg)-1};
            const ctx={chat,getCurrentChatId:()=>1,streamingProcessor:processor};
            const owner={chat,index:base,user,input:user.mes,processor,reply:msg,swipe:0,chatId:1,epoch:1};
            window.speak=(text,done=false)=>{
                if(!streamReply(owner,ctx,1))return false;
                msg.mes=text;
                if(done)msg.extra.avereth={narration:{},text_hash:hash32(text),extraction:{status:'applied'}};
                stage.narrate(chat,base+1,done);
                if(done)stage.settle(chat,base+1);
                return true;
            };
        };
        input();speak('Sera fragt: „Komm');
    });
    await bubble.waitFor();
    assert.equal(await bubble.locator('strong').innerText(),'Sera');
    const text='Sera fragt: „Kommst du mit?“ »Gleich«, sagt Dann Weaver. „Warte!“';
    await run(t=>speak(t,true),text);
    await p.locator('.avs-voice:not([hidden]) button').first().waitFor();
    assert.equal(await bubble.locator('p').innerText(),'Kommst du mit?');
    await shot('stage-rede');
    await click('.avs-voice button');
    assert.equal(await bubble.locator('strong').innerText(),'Dann Weaver');
    await click('.avs-voice button');
    assert.equal(await bubble.locator('strong').innerText(),'Direkte Rede');
    await click('.avs-voice button:last-child');
    assert.equal(await run(()=>probe.chat.at(-1).mes),text);
    await run(()=>{input();speak('Sera: "Halt');});
    await bubble.waitFor();
    await click('.avs-voice button:last-child');
    await run(()=>speak('Sera: "Halt!"',true));
    await wait(120);assert.equal(await bubble.isVisible(),false);
    for(const why of ['cancel','reset','swipe','replace','next','fail']){
        await run(()=>{input();speak('Sera: "Halt');});
        await bubble.waitFor();
        await run(why=>{
            const {chat,stage}=probe,i=chat.length-1;
            if(why==='cancel')stage.cancelSpeech(chat,i);
            if(why==='reset')stage.reset();
            if(why==='swipe'){chat[i].swipe_id++;if(speak('late'))throw Error('swipe');}
            if(why==='replace')chat[i]={...chat[i]};
            if(why==='next')stage.start(chat,chat.push({is_user:true,mes:'weiter'})-1);
            if(why==='fail')stage.settle(chat,i);
        },why);
        await bubble.waitFor({state:'hidden'});
    }
    assert.ok(await run(()=>probe.unchanged()));
    await run(()=>{input();speak('Sera: "Halt');});
    await bubble.waitFor();
    await click('#avs-place');await bubble.waitFor({state:'hidden'});
    await p.waitForSelector('#board[data-ready]');
    await click('#avs-back');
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
    console.log('Bühne OK · Handel, Beitritt, Annahme, laufender Text, Abschluss, drei Stimmen, Abbruch, Wechsel, Swipe, Fehler, Überspringen, verdeckte Reise');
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
    for(const [scene,style] of [[0,'fire'],[0,'shadow'],[1,''],[2,''],[3,'']]){
        await p.locator('[aria-label=Fähigkeit]').selectOption(String(scene));
        await p.locator('[aria-label=Stil]').selectOption(style);
        const range=p.locator('[type=range]');
        for(const t of ['320','450','620','190']){
            await range.fill(t);
            if(t==='450'&&style==='fire')await shot('feuer');
            if(t==='620'&&scene===1)await shot('welle');
        }
        await ui('Weiter');await wait(150);
    }
    await ui('Gespräche');await wait(1320);await shot('rede');
    for(const n of ['Gilde','Annahme','Abgabe','Kauf','Verkauf','Dienstleistung']){
        await ui(n);await bubble.waitFor();
        assert.ok((await bubble.locator('p').innerText()).length>4);
    }
    await ui('Atlas IV');await p.waitForSelector('.ap-window');await wait(450);
    assert.deepEqual(requests,[]);
    assert.deepEqual(issues,[]);
    console.log('HTML OK · Nachbar, Adresse, vier Ebenen, 3 Abschnitte, Halt, 5 Zaubervarianten, 6 Buchungen, null HTTP-Anfragen');
}finally{await b.close();server.close()}
