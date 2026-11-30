import {estimateTokens} from '../../src/util.js';
import {openPane,closePane} from './hub_helpers.mjs';
import fs from 'node:fs';
import {gunzipSync} from 'node:zlib';
import path from 'node:path';
let replies;
export const partyResponse = (purpose,request) => typeof replies?.[purpose]==='function' ? replies[purpose](request) : replies?.[purpose];
export async function partySmoke({page,calls,send,idle,out,onReload}) {
    const base='/scripts/extensions/third-party/avereth-engine/';
    const original=fs.readFileSync(process.env.AVERETH_USER14_CHAT,'utf8').trim().split('\n').slice(1).map(JSON.parse);
    const who='npc.ossen',quest='quest.clear_the_old_crown_catacombs_level_1';
    const checks={}, measures=[];
    const measure=(stage,from)=>measures.push({stage,requests:calls.slice(from).map(c=>({role:c.purpose,characters:c.messages.reduce((n,m)=>n+m.content.length,0),estimatedTokens:c.messages.reduce((n,m)=>n+estimateTokens(m.content),0),ms:c.durationMs}))});
    async function seed(chat) {
        await page.evaluate(async chat=>{
            const c=SillyTavern.getContext();c.chat.splice(0,c.chat.length,...chat);
            delete c.chatMetadata.pending_action_input;await c.saveChat();await c.reloadCurrentChat();
        },chat);onReload();await idle();
    }
    const snap=()=>page.evaluate(async base=>{
        const c=SillyTavern.getContext(),{foldChat}=await import(base+'src/host.js'),fold=foldChat(c.chat);
        return {length:c.chat.length,state:fold.state,errors:fold.errors,events:c.chat.flatMap(m=>m.extra?.avereth?.events || []),last:c.chat.at(-1).extra?.avereth?.extraction,perf:c.chat.findLast(m=>m.is_user)?.extra?.avereth?.perf,context:c.chat.at(-1).extra?.avereth?.narration?.context};
    },base);
    const command=(commands,narrator,deltas=[])=>{replies={plan:JSON.stringify({commands}),narrator,extract:JSON.stringify({scene:'here',expected:{},deltas})};};
    async function panel(kind) {
        const before=await snap(),count=calls.length;
        if(kind==='hud') await openPane(page,'party'); // E3: the Party tab (its pane's summary is no control any more)
        else {await page.fill('#send_textarea','#party');if(kind==='enter') await page.press('#send_textarea','Enter');else await page.click('#send_but');}
        await page.waitForSelector('#avereth-party-panel[open]');
        if (kind === 'hud') {
            const layout = await page.evaluate(()=>{
                const button=document.querySelector('#avereth-tab-party') || document.querySelector('.avereth-action-composer [data-avereth-party]');
                const close=document.querySelector('#avereth-party-panel > summary');
                const status=document.querySelector('#avereth-action-status');
                const home=document.querySelector('#avereth-action-home');
                const peer=document.querySelector('#avereth-rest > summary');
                return {theme:getComputedStyle(close).backgroundColor===getComputedStyle(peer).backgroundColor,statusFirst:!!(status.compareDocumentPosition(home)&Node.DOCUMENT_POSITION_FOLLOWING),
                    single:[...document.querySelectorAll('#avereth-tab-party, [data-avereth-party]')].filter(el=>el.checkVisibility()).length===1,
                    route:document.querySelector('#avereth-rest').classList.contains('avereth-shop') &&
                        [...document.querySelectorAll('.avereth-shop > summary')].some(el=>el.textContent.startsWith('Wege & Ziele'))}; // UI-1: "Bekannte Wege" became "Wege & Ziele"
            });
            Object.assign(checks,layout);
        }
        const text=await page.locator('#avereth-party-panel').innerText();
        await closePane(page,'party');
        const after=await snap();
        return /Ossen/.test(text) && before.length===after.length && JSON.stringify(before.state)===JSON.stringify(after.state) && calls.length===count;
    }
    try {
        await seed(original.slice(0,15));
        const clickParty=async(act,ref)=>{
            await page.fill('#send_textarea','#party');await page.click('#send_but');
            if (act==='invite') await page.locator('#avereth-party-panel input[value="'+ref+'"]').check();
            const button=page.locator('#avereth-party-panel [data-party-action="'+act+'"]'+(ref && act!=='invite'?'[data-ref="'+ref+'"]':''));
            await button.click();
            // .276 (review B7, D3): dismissing a companion and disbanding the party ask again in the same row; the second
            // step is deliberate (a person reads the question first); without the question nothing is clicked again
            if (act==='remove' || act==='disband') {
                const yes=page.locator('#avereth-party-panel [data-party-yes="'+act+'"]');
                checks[act==='disband'?'nativeDisbandAsks':'nativeRemoveAsks']=await yes.isVisible().catch(()=>false);
                if (await yes.count()) { await page.waitForTimeout(700); await yes.click(); }
            }
            await idle();
        };
        replies={party_decision:req=>{const {invitation,who}=JSON.parse(req.messages.at(-1).content);return JSON.stringify({invitation,who,decision:'accept'});}};
        const start=calls.length;
        await clickParty('invite',who);
        checks.nativeJoin=(await snap()).state.party?.members[who]?.mode==='follow';
        await clickParty('wait',who);
        checks.nativeWait=(await snap()).state.party?.members[who]?.mode==='wait';
        await clickParty('follow',who);
        await clickParty('disband');
        checks.nativeDisband=(await snap()).state.party?.members[who]?.mode==='left' && calls.length===start+1;
        await seed(original.slice(0,15));
        let b=calls.length;
        const words='Let us fight together, half each.';
        command([],'Ossen says, "'+words+'"',[{type:'party',seq:1,act:'offer',who,quest,share:'half',combat:true,quote:words}]);
        await send('Ossen, how would we work together?');await idle();measure('proposal',b);
        let current=await snap();const id=Object.keys(current.state.party?.agreements || {})[0];
        if (!id) throw Error('Party offer failed: '+JSON.stringify(current.last).slice(0,900));
        const yes='Yes, I accept.';b=calls.length;
        command([{type:'party',seq:1,act:'accept',who,agreement:id,quote:yes}],
            'Ossen says, "I am a scout. Bows and traps are my trade."', [{seq:1,type:'fact',s:who,p:'occupation',o:'Scout — bows and traps'}]);
        await send(yes);await idle();measure('accept',b);
        current=await snap();checks.join=current.state.party?.members[who]?.combat===true && current.state.entities[who].sheet?.class==='rogue';
        const originalMember=JSON.stringify(current.state.party.members);
        b=calls.length;
        await page.locator('#chat .last_mes .swipe_right').click();await idle();measure('swipe',b);
        checks.swipe=JSON.stringify((await snap()).state.party.members)===originalMember;
        checks.enter=await panel('enter');checks.send=await panel('send');checks.hud=await panel('hud');
        const membership=current.events.filter(e=>e.t.startsWith('party.') || ['entity.sheet_set','item.equipped'].includes(e.t) && e.d.id===who || e.t==='object.created' && e.d.object?.source?.how==='equipped' && e.d.object.holder.entity===who);
        const combat=structuredClone(original.slice(0,23));combat.at(-1).extra.avereth.events.push(...membership,
            {t:'scene.position',d:{id:who,band:'ENGAGED',cover:'none'}});
        // The scout is at Alaric’s shoulder for this variant. The original pre-combat scene put him by the skeletons.
        await seed(combat);b=calls.length;
        const target='mon.old_crown_catacombs_c1_l1_e1_1',text='I use Basic Attack on Risen Bones A.';
        command([{seq:1,type:'use_skill',skill:'mage.basic_attack',target,quote:text}],'Fire strikes the bones. Ossen draws his bow.');
        await send(text);await idle();measure('first grouped attack',b);
        current=await snap();measures.at(-1).perf=current.perf;measures.at(-1).context=current.context;checks.groupCombat=current.events.some(e=>e.t==='encounter.started' && !!e.d.encounter.line);
        checks.realArrow=current.state.entities[who].sheet.inventory.standard_arrow<20;
        const narrator=calls.slice(b).find(c=>c.purpose==='narrator')?.messages.map(m=>m.content).join('\n') || '';
        const booked=narrator.slice(narrator.lastIndexOf('RESOLVED THIS TURN'));
        checks.deliveredPartyRecords=narrator.includes('Positions (one shared line)') && /Ossen/i.test(booked) &&
            /Risen Bones/i.test(booked) && /bow|arrow/i.test(booked);
        checks.oneHelperRound=calls.slice(b).map(c=>c.purpose).join('/')==='plan/narrator/extract';
        const firstRound=await page.evaluate(()=>SillyTavern.getContext().chat);
        replies={party_decision:req=>{const {invitation,who}=JSON.parse(req.messages.at(-1).content);return JSON.stringify({invitation,who,decision:'accept'});},
            narrator:'Ossen takes Alaric under his protection.',extract:'{"scene":"here","expected":{},"deltas":[]}'};
        b=calls.length;
        await page.fill('#send_textarea','#party');await page.click('#send_but');
        const tacticsPanel=page.locator('#avereth-party-panel');
        await tacticsPanel.locator('details > summary').first().click();
        await tacticsPanel.getByText('Taktik anfragen',{exact:true}).click();
        await tacticsPanel.locator('select').first().selectOption('npc.ossen protect pc');
        await tacticsPanel.getByRole('button',{name:'Fragen und eigenen Zug abwarten'}).click();await idle();
        const coordinated=await snap();
        measure('confirmed combat HUD tactic',b);
        const outcome=coordinated.events.findLast(e=>e.t==='outcome.recorded')?.d.outcome;
        measures.at(-1).tactic={priority:coordinated.state.party.members[who].priority,answer:outcome?.party_answer,
            records:outcome?.records?.map(({actor,kind})=>({actor,kind}))};
        checks.battleTactic=coordinated.state.party.members[who].priority?.target==='pc' &&
            calls.slice(b).map(c=>c.purpose).join('/')==='party_decision/narrator/extract' &&
            coordinated.events.some(e=>e.t==='outcome.recorded' && e.d.outcome.party_answer && e.d.outcome.records.some(r=>r.actor==='pc' && r.kind==='hold'));
        await seed(firstRound);
        const second='Ossen, protect me.';b=calls.length;
        command([{seq:1,type:'party',act:'coordinate',who,priority:'protect',target:'pc',quote:'Ossen, protect me.'}],'Ossen says, "Yes, I will protect Alaric."',[
            {seq:1,type:'party',act:'coordinate',who,priority:'protect',target:'pc',quote:'Yes, I will protect Alaric.'}]);
        await send(second);await idle();measure('coordination',b);
        current=await snap();checks.priority=current.state.party.members[who].priority?.kind==='protect';
        await page.evaluate(async()=>{const c=SillyTavern.getContext();await c.saveChat();await c.reloadCurrentChat();});onReload();await idle();
        const loaded=await snap();checks.reload=loaded.errors.length===0 && JSON.stringify(loaded.state)===JSON.stringify(current.state);
        // User13 continuation with an explicitly synthetic combat-ready Ossen, same hostile identities and sheets.
        const bandits=fs.readFileSync(process.env.AVERETH_USER13_CHAT,'utf8').trim().split('\n').slice(1,20).map(JSON.parse);
        await seed(bandits);
        const events=await page.evaluate(async({base,membership,person,who})=>{
            const [{foldChat},{applyEvent},{initEncounter},{Dice},cm]=await Promise.all(
                ['host','state','combat','rng','content'].map(f=>import(base+'src/'+f+'.js')));
            const content=await cm.loadContentPack(async n=>(await fetch(base+'content/'+n)).json());
            const s=foldChat(SillyTavern.getContext().chat).state, original=s.encounter;
            const events=[{t:'entity.created',d:{entity:person}},{t:'scene.entered',d:{id:who,band:'SHORT'}},...membership];
            events.forEach(e=>applyEvent(s,e));
            const foes=Object.values(original.combatants).filter(c=>c.side==='hostile');
            const enc=initEncounter(s,content,Dice.from(s),{actor:'pc',target:foes[0].id,engage:true},
                foes.map(c=>({id:c.id,side:'hostile'})),'st-party-surrender',{c:true});
            enc.order=['pc',...enc.order.filter(id=>id!=='pc')];enc.current='pc';enc.turn_index=0;enc.round=1;enc.trigger_done=true;
            return [...events,{t:'encounter.updated',d:{encounter:enc}}];
        },{base,membership,person:current.state.entities[who],who});
        bandits.at(-1).extra.avereth.events.push(...events);
        await seed(bandits);
        const nb=(await snap()).state.encounter;
        const leader='npc.npctollcudgel',label=nb.combatants[leader].label;
        const statement=label+' accepts the offer.',surrender='I surrender.';
        command([{seq:1,type:'surrender',target:null,terms:[],quote:surrender}],statement);
        replies.extract=req=>{const input=JSON.parse(req.messages.at(-1).content);
            return JSON.stringify({offer:input.offer,choice:'accept',speaker:leader,members:[{id:leader,evidence:statement}],evidence:statement,terms:[]});};
        b=calls.length;await send(surrender);await idle();measure('individual settlement in party',b);
        const agreed=(await snap()).state.encounter;checks.partialPeace=!!agreed?.agreements?.some(a=>
            a.pairs?.some(([x,y])=>x===leader && y==='pc') && !a.pairs.some(pair=>pair.includes(who)));
        const secondId='npc.garrick', trio=structuredClone(combat);
        // Synthetic accepted invitation for the third participant, in an isolated copy of the same encounter entrance.
        const threeEvents=[{t:'scene.entered',d:{id:secondId,band:'SHORT'}},
            {t:'party.agreement',d:{id:'variant.garrick',who:secondId,phase:'accepted',proposer:secondId,terms:{combat:true,text:'I will fight alongside you.'},previous:0}},
            {t:'party.member',d:{who:secondId,mode:'follow',at:'loc.old_crown_catacombs.l1_s1',agreement:'variant.garrick',combat:true,previous:0}}];
        const profile=await page.evaluate(async({base,chat,events,secondId})=>{
            const [{foldChat},{Dice},{materialise},{applyEvent},cm]=await Promise.all(['host','rng','engine','state','content'].map(f=>import(base+'src/'+f+'.js')));
            const content=await cm.loadContentPack(async n=>(await fetch(base+'content/'+n)).json());
            const s=foldChat(chat).state;events.forEach(e=>applyEvent(s,e));
            const out=[];materialise(s,content,Dice.from(s),e=>{applyEvent(s,e);out.push(e);},secondId);return out;
        },{base,chat:trio,events:threeEvents,secondId});
        trio.at(-1).extra.avereth.events.push(...threeEvents,...profile);
        for (const [k,prefix] of [[0,original.slice(0,23)],[2,trio]]) {
            await seed(prefix);command([{seq:1,type:'use_skill',skill:'mage.basic_attack',target,quote:text}],'The attack strikes the bones.');
            b=calls.length;await send(text);await idle();measure('same attack, '+k+' companions',b);
            const actual=await snap();measures.at(-1).perf=actual.perf;measures.at(-1).context=actual.context;
            checks['composition'+k]=actual.events.some(e=>e.t==='encounter.started' &&
                (e.d.encounter.participation ? Object.keys(e.d.encounter.participation).length-1 : 0)===k);
        }
        const pending=structuredClone(original);pending.at(-1).extra.avereth.events.push(...membership);
        await seed(pending.slice(0,-1)); // insert original pending assistant locally, without launching a job
        await page.evaluate(msg=>SillyTavern.getContext().chat.push(msg),pending.at(-1));
        checks.pendingPanel=await panel('enter');
        const {messages,answers}=JSON.parse(gunzipSync(fs.readFileSync(new URL('../../tests/replay/user18/original.json.gz',import.meta.url))));
        await seed(messages.slice(0,15));
        replies={party_decision:req=>{const {invitation,who}=JSON.parse(req.messages.at(-1).content);return JSON.stringify({invitation,who,decision:'accept'});}};
        const panel18=page.locator('#avereth-party-panel');
        await openPane(page,'party');
        const ids=['npc.sera','npc.npcwiry_adventurer'];
        for(const id of ids) await panel18.locator('input[value="'+id+'"]').check();
        b=calls.length;
        await panel18.locator('[data-party-action="invite"]').click();await idle();
        checks.multiInvite=calls.slice(b).map(c=>c.purpose).join('/')==='party_decision/party_decision';
        const memberState=(await snap()).state.party;
        checks.multiInvite=!!checks.multiInvite && ids.every(id=>memberState.members[id]?.mode==='follow');
        await openPane(page,'party');
        const sera=panel18.locator('details').filter({has:page.locator('select[aria-label="Taktik für Sera"]')}).first();
        await sera.locator(':scope > summary').click();
        await sera.getByText('Taktik anfragen',{exact:true}).click();
        await sera.locator('select').selectOption('npc.sera protect pc');
        await sera.getByRole('button',{name:'Gefährten fragen'}).click();await idle();
        checks.nativeTactic=(await snap()).state.party.members['npc.sera'].priority?.target==='pc';
        await seed(messages);
        await page.evaluate(()=>document.querySelector('#option_delete_mes').click());
        const firstDiscard=page.locator('#chat .mes[mesid="29"]');
        await firstDiscard.locator('.del_checkbox').waitFor({state:'visible'});
        await firstDiscard.click();
        await page.click('#dialogue_del_mes_ok');
        await page.waitForFunction(()=>SillyTavern.getContext().chat.length===29);
        await page.waitForSelector('#chat .last_mes[mesid="28"]');
        await idle();
        const originalArrival=await snap();
        replies={extract:answers[28][0].content};
        const arrival=page.locator('#chat .mes[mesid="28"]');
        b=calls.length;
        await arrival.locator('.mes_edit').click({force:true});
        const field=arrival.locator('textarea');
        await field.fill((await field.inputValue()).replace('held still a moment','held still for a moment'));
        await arrival.locator('.mes_edit_done').click({force:true});
        await idle();
        const continued=await snap();
        const foes=s=>s.scene.present.filter(id=>s.entities[id]?.kind==='creature');
        checks.continueOneX=calls.slice(b).map(c=>c.purpose).join('/')==='extract';
        checks.continueFour=foes(continued.state).length===4 && new Set(foes(continued.state)).size===4;
        checks.continueParty=JSON.stringify(continued.state.party)===JSON.stringify(originalArrival.state.party);
        checks.continueSheet=JSON.stringify(continued.state.entities.pc.sheet)===JSON.stringify(originalArrival.state.entities.pc.sheet);
        checks.continueQuest=JSON.stringify(continued.state.quests)===JSON.stringify(originalArrival.state.quests);
        checks.continueClock=continued.state.clock.minute===670 && continued.state.scene.at===originalArrival.state.scene.at;
        await page.evaluate(async()=>{const c=SillyTavern.getContext();await c.saveChat();await c.reloadCurrentChat();});onReload();await idle();
        checks.continueReload=JSON.stringify((await snap()).state)===JSON.stringify(continued.state) && calls.slice(b).length===1;
        checks.visibleFoes=await page.locator('[data-avereth-aim^="mon."]').count()===4;
        await openPane(page,'party');
        await panel18.locator('details > summary').first().click();
        await panel18.screenshot({path:path.join(out,'user18-party.png')});
        checks.inline=await panel18.evaluate(el=>el.tagName==='DETAILS' && el.closest('.avereth-action-composer')!==null);
        const recovered=await page.evaluate(()=>SillyTavern.getContext().chat);
        // Put the original failed input within the history window of an observation.
        await seed([...recovered,messages[21],messages[22]]);
        replies={plan:answers[34][0].content,narrator:'The four lizards remain by the millpond.',extract:answers[35][0].content};
        b=calls.length;
        await send(messages[34].mes);await idle();
        const n=calls.slice(b).find(c=>c.purpose==='narrator');
        const wire=n?.messages.map(m=>m.content).join('\n') || '';
        const contract=fs.readFileSync(new URL('../../content/narrator/Avereth_Narrator_Contract_v4.txt',import.meta.url),'utf8').trim();
        const expanded=await page.evaluate(text=>SillyTavern.getContext().substituteParams(text),contract);
        checks.oneContract=wire.includes(expanded) && wire.split('AVERETH RPG — SANDBOX NARRATOR CONTRACT').length===2;
        checks.contractCurrent=!/outdated|missing/i.test(await page.locator('#avereth_status').innerText().then(t=>t.match(/contract[^\n]*/i)?.[0] || ''));
        checks.wireParty=wire.includes('Dann Weaver') && wire.includes('Sera') && wire.includes('combat ready');
        checks.wireQuest=wire.includes('Cull the Millpond Gnashers') && !wire.includes('OFFICIAL GUILD OFFERS — ENGINE AUTHORITY');
        checks.wireHistory=!!n && !wire.includes(messages[21].mes) && !wire.includes('NOT EXECUTED — planner failed');
        checks.observation=foes((await snap()).state).length===4;
        if (process.env.AVERETH_USER18_CONTINUATION) {
            const continuation=fs.readFileSync(process.env.AVERETH_USER18_CONTINUATION,'utf8').trim().split('\n').slice(1,84).map(JSON.parse);
            await seed(continuation);
            const message=page.locator('.mes[mesid="82"]');
            const rows=message.locator('[class*="avereth-system-state"]');
            checks.twoAdventurers=(await rows.allTextContents()).filter(t=>/ACTIVE SCENE — Adventurer [AB] · SHORT/.test(t)).length===2 && await rows.first().isVisible();
            const shop=message.locator('details[class*="avereth-offer-history"]');
            checks.shopFolded=await shop.count()===1 && !await shop.evaluate(el=>el.open) && await shop.locator('div').count()===5;
            await rows.first().scrollIntoViewIfNeeded();
            await message.locator('[class*="avereth-system-panel"]').screenshot({path:path.join(out,'user18-guild-pair.png')});
            if (process.env.AVERETH_USER18_ANSWERS) {
                const story=fs.readFileSync(process.env.AVERETH_USER18_CONTINUATION,'utf8').trim().split('\n').slice(1).map(JSON.parse);
                const {answers}=JSON.parse(fs.readFileSync(process.env.AVERETH_USER18_ANSWERS,'utf8'));
                replies={plan:answers[83][0].content,narrator:story[84].mes,extract:answers[84][0].content};
                const start=calls.length;
                await send(story[83].mes);await idle();
                const recorded=calls.slice(start);
                const n=recorded.find(c=>c.purpose==='narrator')?.messages.find(m=>m.content.includes('HERE NOW — '));
                const row=n?.content.split('\n').find(l=>l.startsWith('HERE NOW —'));
                checks.pairWire=!!row && row.includes('Adventurer A') && row.includes('Adventurer B');
                checks.pairCalls=recorded.map(c=>c.purpose).join('/')==='plan/narrator/extract';
            }
        }
        return checks;
    } finally {replies=null;fs.writeFileSync(path.join(out,'party217.json'),JSON.stringify({checks,measures},null,2));}
}
