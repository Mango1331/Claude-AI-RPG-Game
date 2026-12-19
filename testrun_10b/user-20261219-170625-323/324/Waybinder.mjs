import {campaign,say,GO,ALDERWATCH} from './tests/v4/patch8_lib.js';
import {content} from './tests/v4/chain_lib.js';
import {registrationClerks} from './src/action_input.js';
import {rec} from './src/host.js';
const hall='loc.glassmere.guild_hall';
const g=await campaign(content,{greeting:ALDERWATCH.replace('Alderwatch','Glassmere'),skills:'Waybinder: Flame Lance + Arcane Wave',seed:42});
const enter=()=>say(g,'I walk to the Glassmere Guild hall.',GO(hall,'I walk to the Glassmere Guild hall'));
const place=JSON.stringify({type:'place',ref:hall,name:'Guild hall',kind:'site',known:'here',alaric_here:true,function:'guild_hall'});
const line='The clerk looked up, finished her stamp, and set it down. “Morning. Registering, taking work, or turning something in?”';
const report=JSON.stringify({type:'answer',step:'1',with:null,met:null})+'\n'+place;
await enter();const r=await g.reply(line,report);const s=g.state();
import {testBrowser} from './tests/helpers/browser.js';
import {execFileSync} from 'node:child_process';
import {writeFileSync} from 'node:fs';
import {portrait} from './src/ui/stage/portraits.js';
import {knownHandle} from './src/ui/model/visibility.js';
import {voyageCast} from './src/ui/stage/voyage.js';
import {battleArt} from './src/ui/stage/combat-art.js';
import {atelierModel} from './src/ui/stage/atelier/model.js';
import {practiceScore} from './src/ui/stage/atelier/vorschau.js';
import {registration} from './src/ui/stage/guild.js';
import {rig} from './src/ui/stage/rig.js';
import assert from 'node:assert/strict';
const api={state:s,content,chat:g.chat},pc={id:'pc',kind:'pc'},id=registrationClerks(s,content)[0];
const fig=portrait(s,g.chat,pc,content), a=atelierModel(api), spell=a.skills.find(x=>x.id==='mage.flame_lance');
const code=execFileSync(process.env.ESBUILD||'esbuild',['--bundle','--global-name=kit','--format=iife','--target=es2022'],{input:"export {playRig} from './src/ui/stage/rig.js';export {bindPeople} from './src/ui/stage/encounters.js';",maxBuffer:8000000,encoding:'utf8'});
const shots=[
    ['Gilde',rig(portrait(s,g.chat,{id,kind:'npc',label:knownHandle(s,content,id)},content)),'listen',{},.47],
    ['Alltag',rig({...fig,stowed:true}),'speak',{},.36],
    ['Reise',rig(voyageCast(api).actor),'walk',{loop:true},.28],
    ['Ruhe',battleArt(fig,{}).html,'idle',{ready:true},.38],
    ['Zauber',battleArt(fig,{}).html,'flame',practiceScore(a.avatar,spell)[0].recipe,.44],
    ['Atelier',rig(a.avatar),'ward',{},.55]
];
const browser=await testBrowser(),page=await browser.newPage({viewport:{width:1248,height:328}});
const errors=[];page.on('pageerror',e=>errors.push(String(e)));
try{
    await page.setContent('<style>body{display:flex;margin:0;color:#ffe8b1;background:#101826;font:20px Georgia}section{text-align:center;width:208px;background:radial-gradient(ellipse at center,#405369,transparent 71%)}svg{width:205px;height:267px}small{color:#9edfdc;font:13px sans-serif}</style>'+shots.map(([name,html])=>'<section>'+html+'<div>'+name+'</div></section>').join(''));
    await page.addScriptTag({content:code});
    const action=registration(api,id);
    assert.equal(action.disabled,false);
    const clicked=await page.evaluate(({id,label})=>{
        const h=document.createElement('div');
        h.innerHTML='<button data-actor></button><button data-actor></button><div class="avs-interact" hidden></div>';
        document.body.append(h);
        let fired=0;
        const hide=kit.bindPeople(h,{registration:key=>key===id?{label,run:()=>{fired++}}:null},[{id,label:'Guild clerk',actions:{talk:true}}]);
        h.querySelectorAll('[data-actor]')[1].click();
        const btn=[...h.querySelectorAll('.avs-interact button')].find(x=>x.textContent.includes(label));
        btn.click();
        hide();h.remove();
        return fired;
    },{id,label:action.label});
    assert.equal(clicked,1);
    await page.locator('section').first().evaluate((el,label)=>{const a=document.createElement('small');a.textContent=label;el.append(a)},action.label);
    const checks=await page.evaluate(shots=>shots.map(([name,html,pose,recipe,t],i)=>{
        const el=document.querySelectorAll('section')[i];
        const svg=el.querySelector('svg');
        const anim=kit.playRig(el,pose,2000,recipe);
        for(const a of anim)a.pause();
        const sel=k=>svg.querySelector('[data-joint="'+k+'"]');
        const steps=[];
        for(const time of [0,.16,.41,.59,.79,.96,t]){
            for(const a of anim)a.currentTime=time*2000;
            const m=(sel('crystal')||sel('ribbon')||sel('hand')).getScreenCTM();
            steps.push([m.e,m.f].map(Math.round));
        }
        return {name,pose,mode:svg.dataset.runebook,anchors:svg.querySelectorAll('[data-joint=crystal]').length,frames:new Set(steps.map(String)).size};
    }),shots);
    assert.deepEqual(checks.map(x=>x.mode),[undefined,'belt','carry','open','open','open']);
    assert.deepEqual(checks.map(x=>x.anchors),[0,0,0,1,1,1]);
    assert.ok(checks.every(x=>x.frames>1),JSON.stringify(checks));
    assert.deepEqual(errors,[]);
    const out=process.env.OUT||'.';
    await page.screenshot({path:out+'/Waybinder.png'});
    writeFileSync(out+'/Browser.json',JSON.stringify({chromium:browser.version(),registration:action.label,clicked,checks,errors},null,2)+'\n');
}finally{await browser.close()}
