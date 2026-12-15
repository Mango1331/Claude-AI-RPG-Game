// Stage campaign CLI. Only the explicit live mode can read an API key.
import fs from 'node:fs';
import {randomUUID} from 'node:crypto';
import {engine} from './campaign_engine.mjs';
import {burrowTurn} from '../burrow.mjs';
import {desktop} from './desktop.mjs';
import {startStub} from './stub_provider.mjs';
import {toJsonLines} from '../../extract_adapter.mjs';
import {players,playerRequest,observe,perform,composerIds} from './stage_player.mjs';
import {Tape,gateway,hash,limits} from './campaign_calls.mjs';
import {commit,versions,delta,project,fold,compare,append,read,audit} from './campaign_trace.mjs';

const script=['Mage','Mage wählen','Flame Lance','Arcane Wave','Auswahl senden',
    {text:'I look toward the city.'},'Letzte Antwort in SillyTavern neu generieren',
    {text:'#item'},'Atlas','Ortsbuch & Reisen','Buch schließen','Inventar','Zur Spielbühne','Aufträge'];
const burrow=burrowTurn((command)=>({commands:[{seq:1,...command}]}));
const battle=[...script.slice(0,5),{text:burrow.player},'Kampf','Flame Lance','Barkscorpion A','Aktion senden'];
async function rehearsal(moves) {
    let move=0, narration=0;
    return startStub({respond:({role,messages,fallback})=>{
        if (role==='player') {
            const screen=JSON.parse(messages.at(-1).content).screen;
            const next=moves[move++];
            if (typeof next==='object') return JSON.stringify(next);
            const c=screen.controls.find(x=>!x.disabled && x.label.split('\n')[0]===next)
                || screen.controls.find(x=>!x.disabled && x.label.includes(next));
            if (!c) {
                console.error('unavailable rehearsal control',next,screen.controls.map(x=>x.label.split('\n')[0]));
                throw Error('missing rehearsal control '+next);
            }
            return JSON.stringify({key:c.key});
        }
        if (moves===battle) {
            if (role==='plan') return JSON.stringify(burrow.plan);
            // The normal street PULSE does not authorize an ambush. The player
            // chooses to engage visible creatures in the combat preparation.
            if (role==='narrator') return ++narration===1 ? burrow.reply.replace('and rush at him, pincers raised','and pause') : 'The flame hits Barkscorpion A.';
            if (role==='extract' && narration===1) return toJsonLines({scene:'here',...burrow.answer,deltas:burrow.answer.deltas.filter(d=>d.type!=='hostile')});
        }
        if (role==='narrator') return ++narration===1 ? 'A light shines on the road ahead.' : 'A breeze touches the grass beside the road.';
        if (role==='extract') return toJsonLines({scene:'here',expected:{},deltas:[]});
        return fallback;
    }});
}

// The deterministic battle rehearsal checks an actual receipt, independently
// of the player. Natural campaigns have no required moves or outcomes.
function verifyAttack({inputs,patch}) {
    const message=patch.tail[inputs[0]-patch.from];
    const selection=message?.extra?.avereth_action_input?.selection;
    const records=message?.extra?.avereth?.events.flatMap(e=>e.d?.outcome?.records || []) || [];
    const moves=records.filter(r=>r.actor==='pc');
    const move=moves[0], hit=move?.strikes?.[0];
    if (inputs.length!==1 || moves.length!==1 || selection?.skill!=='mage.flame_lance' ||
        selection.target!=='mon.barkscorpion_1' || move.skill!==selection.skill || hit?.target!==selection.target ||
        hit.hp_before<=0 || hit.hp_after!==0 || move.cost?.resource!=='mp' || move.cost.before-move.cost.after!==16)
        throw Error('incorrect typed attack, result or cost');
}

async function settled(d,tape) {
    const start=Date.now();
    let since=0, previous;
    while (Date.now()-start<120000) {
        await d.page.waitForTimeout(200);
        if (tape.fault) throw tape.fault;
        const p=await d.probe();
        if (d.persistenceBlocked || d.saveFailures?.length) throw Error('save uncertain');
        // Generation and persistence can finish in the middle of an animated
        // combat beat. Only the completed receipt is a stable player view.
        const playing=await d.page.locator('#avs-motion .ac-results:not(.ac-done) .ac-cinema').count();
        if (playing || p.busy || p.extraction==='pending' || d.pendingSaves.size || tape.pending || p.engineBlocked) {
            since=0;
            continue;
        }
        const now=[p.len,p.extraction,tape.totals.calls,p.dialogs].join('/');
        if (previous!==now || !since) since=Date.now();
        previous=now;
        if (Date.now()-since>=1200) return;
    }
    throw Error('generation or save did not settle');
}

async function saved(d) {
    const chat=await d.chat();
    if (!await d.verifySaved(chat,{complete:true})) throw Error('save readback unconfirmed');
    const data=project(chat);
    compare('saved projection',fold(chat),fold(data));
    return data;
}

async function play(d,browser,ctx) {
    const {campaign,tape,recording,output,key}=ctx;
    const {person,id}=campaign;
    const seen=new Map();
    const identity=await d.identity();
    if (identity.chatId!=='Avereth '+id) throw Error('wrong campaign');
    await d.page.locator('#avs-enter').click({timeout:10000});
    await settled(d,tape);
    let chat=await saved(d);
    const head=recording?.head || {type:'start',format:'avereth-stage-1',campaign,versions:versions(),commit:commit(),
        browser,planned:ctx.count,budget:tape.config||null,opening:chat,state:fold(chat)};
    if (recording) compare('campaign start',head.opening,chat);
    // An interrupted reconstruction must never become a cheaper, shorter prefix.
    if (ctx.resume) fs.writeFileSync(output+'.pending',JSON.stringify({restoring:recording.steps.length}),
        {mode:0o600,flag:'wx',flush:true});
    if (output) append(output,head,key,seen);
    let previous=hash(head);
    const memory=[];
    for (let i=0;i<ctx.count;i++) {
        const stepId=id+'/'+(i+1), expected=recording?.steps[i];
        ctx.step=i+1;
        if (ctx.stop || tape.fault) throw tape.fault || Error('interrupted at checkpoint');
        if (!expected && recording && !ctx.resume) throw Error('missing recorded decision');
        if (ctx.resume && !expected && !ctx.unlocked) {
            ctx.unlocked=true;
            tape.key=key;
        }
        if (ctx.verbose) console.error('step',i+1);
        tape.begin(stepId,expected?.calls);
        const snapshot=await observe(d.page);
        const ids=await composerIds(d.page,expected?.actionIds);
        let decision,action;
        try {
            const reply=await tape.answer(playerRequest(person,snapshot.view,memory.slice(-6)),'player');
            try { decision=JSON.parse(reply.text); } catch { throw Error('invalid player decision'); }
            if (!decision || typeof decision!=='object' || (decision.stop!==undefined && typeof decision.stop!=='boolean') || [decision.stop===true,decision.text!==undefined,decision.key!==undefined].filter(Boolean).length!==1)
                throw Error('ambiguous player decision');
            const ready=await d.ready({requireReady:true});
            if (!ready.ok || ready.before.extraction==='pending' || d.pendingSaves.size) throw Error('not ready for action');
            compare('campaign identity',identity,await d.identity());
            compare('stale revision',chat,project(await d.chat()));
            if (ctx.stop) throw Error('interrupted before action');
            action=decision.stop ? {kind:'stop'} : await perform(d.page,snapshot,decision);
        } finally { await snapshot.handle.dispose(); }
        await settled(d,tape);
        compare('campaign identity',identity,await d.identity());
        const actionIds=await ids.evaluate(finish=>finish());
        await ids.dispose();
        const after=await saved(d);
        const patch=delta(chat,after);
        const inputs=patch.tail.flatMap((m,n)=>m.is_user?[patch.from+n]:[]);
        if (action.kind==='text' && (inputs.length!==1 || after[inputs[0]].mes!==action.text)) throw Error('unconfirmed text input');
        const result=await observe(d.page);
        const view=result.view;
        await result.handle.dispose();
        const calls=tape.end();
        const step={type:'step',id:stepId,previous,decision,action,actionIds,inputs,local:calls.length===1,
            calls,patch,revision:hash(after),state:fold(after),saved:true,
            visible:{panel:view.panel,latest:view.chat.at(-1),composer:view.composer,dialog:view.dialog}};
        if (campaign.demo && decision.text==='#item' && !/SYSTEM \/\/ BAG[\s\S]*50 gold/.test(view.chat.at(-1)))
            throw Error('missing visible bag and balance');
        if (campaign.demo && action.label==='Aktion senden') verifyAttack(step);
        if (expected) for (const k of Object.keys(step)) compare(stepId+' '+k,expected[k],step[k]);
        if (expected?.newBudget) step.newBudget=expected.newBudget;
        if (ctx.resume && i===recording.steps.length) step.newBudget=tape.config;
        if (output) {
            append(output,step,key,seen);
            if (key && !expected) fs.rmSync(output+'.pending',{force:true});
        }
        chat=after;
        previous=hash(step);
        memory.push({move:action.label || action.text,note:String(decision.note||'').slice(0,320)});
        if (decision.stop) {
            if (i+1<(recording?.steps.length||0)) throw Error('decisions after stop');
            break;
        }
    }
    await d.reload();
    compare('identity after reload',identity,await d.identity());
    const disk=await saved(d);
    compare('revision after reload',chat,disk);
    tape.check();
    const end={type:'end',last:previous,totals:tape.totals,state:fold(disk)};
    if (output) append(output,end,key,seen);
    else compare('desktop end',recording.end,end);
}

async function run() {
    const [mode,file,configFile,...rest]=process.argv.slice(2);
    const key=['live','resume'].includes(mode) && process.env.OPENROUTER_API_KEY;
    delete process.env.OPENROUTER_API_KEY; // also keep it out of sandbox child processes
    if (!['demo','battle','replay','verify','engine','live','resume'].includes(mode) || !file || rest.length ||
        (['live','resume'].includes(mode)!==!!configFile)) throw Error('usage: campaign demo|battle|replay|verify|engine FILE or live|resume NEW_FILE CONFIG');
    const resume=mode==='resume',paid=resume || mode==='live';
    const cfg=paid ? JSON.parse(fs.readFileSync(configFile,'utf8')) : {};
    const recording=resume ? read(cfg.prefix) : ['replay','verify','engine'].includes(mode) ? read(file) : null;
    const report=recording && audit(recording,resume);
    if (mode==='verify') return report;
    if (mode==='engine') return engine(recording);
    const output=mode==='replay'?null:file;
    if (output && (fs.existsSync(output) || fs.existsSync(output+'.pending'))) throw Error('recording already exists');
    if (paid && (!key || cfg.approved!==true || !Number.isSafeInteger(cfg.steps) || cfg.steps<1 ||
        !Object.hasOwn(players,cfg.person) || !['Glassmere','Ashbridge','Alderwatch'].includes(cfg.city) ||
        !Number.isInteger(cfg.seed) || cfg.seed<0 || cfg.seed>0xffffffff)) throw Error('unapproved or incomplete configuration');

    const campaign=recording?.head.campaign || {id:randomUUID(),person:cfg.person||'Ivo',seed:cfg.seed??1234,city:cfg.city||(mode==='battle'?'Alderwatch':'Glassmere'),demo:!paid};
    if (resume && (campaign.demo || campaign.person!==cfg.person || campaign.seed!==cfg.seed || campaign.city!==cfg.city ||
        fs.existsSync(cfg.prefix+'.pending') || cfg.steps<=recording.steps.length || recording.steps.at(-1)?.decision.stop))
        throw Error('prefix not eligible for continuation');
    const moves=mode==='battle'?battle:script;
    const stub=['demo','battle'].includes(mode)?await rehearsal(moves):null;
    const tape=new Tape({stub,config:paid?limits(cfg):null,liveKey:resume?null:key,
        beforeDispatch:pending=>fs.writeFileSync(output+'.pending',JSON.stringify({pending,totals:tape.totals}),{mode:0o600,flush:true})});
    const ctx={tape,key,campaign,recording,output,resume,verbose:process.env.AVERETH_VERBOSE==='1',
        count:paid?cfg.steps:recording?.steps.length??moves.length};
    // Stop at a boundary. A result still in flight remains reserved.
    const stop=()=>{ctx.stop=true; tape.fault=Error('interrupted');};
    process.once('SIGINT',stop);
    process.once('SIGTERM',stop);
    let api;
    try {
        api=await gateway(tape);
        await desktop(api.url,campaign,(driver,browser)=>play(driver,browser,ctx));

        return output ? audit(read(output)) : report;
    } catch (e) {
        console.error(JSON.stringify({step:ctx.step,totals:tape.totals,roles:tape.calls?.map(c=>c.role),failed:true}));
        if (paid) {
            const reason=tape.fault?.message || e.message;
            const kind=/budget|unapproved role/.test(reason)?'budget or role':/save|revision/.test(reason)?'persistence':
                /response|provider|cost/.test(reason)?'provider or billing':/interrupted/.test(reason)?'interrupt':'desktop or decision';
            throw Error('live run stopped ('+kind+'). Check the last checkpoint and outstanding reservations before resuming.');
        }
        throw tape.fault || e;
    } finally {
        await api?.close();
        await stub?.close();
    }
}
run().then(r=>console.log(JSON.stringify(r))).catch(e=>{console.error(e.message.slice(0,350)); process.exitCode=1;});
