// node bau.mjs <A0>/avereth-engine <Versuch>/avereth-engine [esbuild]
// Nur beim Bauen laufen die Engineproben. Das HTML enthält keine Spielstände.
import assert from 'node:assert/strict';
import {readFileSync as read, writeFileSync, readdirSync} from 'node:fs';
import {resolve, join} from 'node:path';
import {fileURLToPath, pathToFileURL} from 'node:url';
import {execFileSync} from 'node:child_process';
import {gunzipSync} from 'node:zlib';

const dir=fileURLToPath(new URL('.',import.meta.url));
const [a,b,esbuild='esbuild']=process.argv.slice(2);
const home=resolve(a), candidate=resolve(b);
const stage=root=>join(root,'src/ui/stage');
const string=file=>read(file,'utf8');
const lib=(p,root=home)=>import(pathToFileURL(join(root,p)));
const commit=root=>execFileSync('git',['rev-parse','--short=10','HEAD'],{cwd:root,encoding:'utf8'}).trim();
assert.match(commit(home),/^2a3df80a/);
const {loadProductContent}=await lib('tests/helpers.js');
const {duel}=await lib('tools/stage_gallery/duels.mjs');
const {foldChat,rec}=await lib('src/host.js');
const {sceneryFor}=await lib('src/ui/stage/scenery.js');
const {voyagePlan,voyageResult,pulseStop}=await lib('src/ui/stage/voyage-plan.js');
const {tradeScene}=await lib('src/ui/stage/interlude-model.js');
const {resident}=await lib('src/ui/stage/rig-resident.js');
const content=await loadProductContent();
const scenes=JSON.parse(gunzipSync(read(join(home,'tests/ui/fixtures/scenarios.json.gz')))).scenarios;
function sample(scene,i){
    const {chat}=scenes[scene];
    function fold(n){
        const {state,errors}=foldChat(chat,n);
        assert.deepEqual(errors,[]);
        return state;
    }
    const before=fold(i),state=fold(i+1);
    const {events,action_input}=rec(chat[i]);
    return {before,state,events,selection:action_input?.selection,content,
        receipt:{before,after:state,events},next:()=>fold(i+2),reply:()=>rec(chat[i+1]).events};
}
function journey(scene,i){
    const api=sample(scene,i);
    const plan=voyagePlan({...api,state:api.before},api.selection);
    const state=api.next(),at=state.scene.at;
    const events=api.reply().filter(e=>['scene.moved','pulse.outcome','pulse.rolled'].includes(e.t))
        .map(({t,d:{open,halt,at}})=>({t,d:{open,halt,at}}));
    const arrival={state:{scene:{at},places:{[at]:{name:state.places[at]?.name,parent:state.places[at]?.parent}}},events};
    const result=voyageResult(plan,arrival),stop=pulseStop(plan,arrival,result);
    assert.deepEqual(result,voyageResult(plan,{state,events:api.reply()}));
    // The animation needs no route graph, just the visible leg.
    delete plan.route;
    return {scene:sceneryFor(api.before,content).key,plan,arrival,resultView:result,stop,land:sceneryFor(state,content).key};
}
function fight(id,scene){
    const {cast,timeline}=duel(content,id,{scene,bystander:id==='mage.arcane_wave'}).result;
    return {scene,result:{cast,timeline:timeline.map(({key,...visible})=>visible)}};
}
const {receipt}=sample('s01_stadt',51);
const plates=await Promise.all([home,candidate].map(async root=>
    (await lib('src/ui/stage/rewards-model.js',root)).rewardModel(receipt,content)));
assert(plates[0].victory && plates[1].progress?.some(p=>p.from.prof<p.to.prof));
// Preserve the one highlighted item's identity across JSON. The plaque
// uses reference equality when omitting it from the remaining loot.
for(const plate of plates){
    plate.highlight=plate.items.indexOf(plate.special);
    assert(plate.highlight>=0);
    delete plate.special;
}
const models={
    zauber:fight('mage.flame_lance','forest'),
    klinge:fight('rogue.long_lunge','road'),
    gruppe:fight('mage.arcane_wave','road'),
    gilde:{scene:'guild',gesture:'speak',partner:{kind:'npc',id:'desk',label:'Gildenschreiberin',resident:resident(976,'clerk','woman','braid',false,false)}},
    markt:{scene:'market',counter:tradeScene(sample('s08_handel',23))},
    reise:journey('s01_stadt',15),
    halt:journey('s01_stadt',83),
    sieg:{scene:sceneryFor(receipt.before,content).key,plates}
};
assert(models.markt.counter?.shop?.resident);
assert(!/input_hash|extraction|narration|chat_id|skill_defs|message_id|extra\.avereth|api_key/.test(JSON.stringify(models)));

const source=[
    ['combat-motion','playSequence'],['voyage','playVoyage'],['presentation','presentation'],['living','stageBusiness'],
    ['rewards','playPlate'],['interlude','playCounter'],['combat-art','battleArt'],
    ['sfx','createStageSfx,rewardCue'],['continuity','camera,breathe']
].map(([module,exports])=>'export {'+exports+'} from "./'+module+'.js"').join(';\n');
function bundle(root,name){
    return execFileSync(esbuild,['--bundle','--format=iife','--global-name='+name,'--target=es2022',
        '--define:import.meta.url=document.baseURI','--define:URL=LocalAsset','--minify','--charset=utf8','--legal-comments=none'],
        {input:source+(root===candidate?'; export {playTrail,voyageCast} from "./voyage.js"; export {restActors} from "./continuity.js"; export {actorLayer} from "./actor-layer.js"; export {playbackOptions} from "./scene-model.js"':''),cwd:stage(root),encoding:'utf8',maxBuffer:4e6});
}
const old=bundle(home,'before'),current=bundle(candidate,'after');
const fonts=readdirSync(join(stage(home),'fonts'));
const license=fonts.filter(f=>f.endsWith('.txt')).map(f=>string(join(stage(home),'fonts',f))).join('\n\n');
const css=root=>['frame','combat','rewards','interlude','voyage'].map(f=>string(join(stage(root),f+'.css'))).join('\n');
const images=new Set(['street','road','forest',...Object.values(models).flatMap(m=>[m.scene,m.land]).filter(Boolean)]);
const assets={};
for(const name of [...fonts.filter(f=>f.endsWith('.woff2')).map(f=>'fonts/'+f),'rewards.png','sfx.wav',...[...images].map(n=>'scenery/'+n+'.webp')]){
    const bytes=read(join(stage(home),name));
    assert(bytes.equals(read(join(stage(candidate),name))),name+' wurde verändert');
    assets['./'+name]=bytes.toString('base64');
}
const lab=join(dir,'../labor');
function labPage(){
    const html=string(join(lab,'index.html'));
    return html.replace(/<option value="pixi">.*?<\/option>/,'')
        .replace(/PixiJS benötigt .*?<\/a>\./,'Die getrennte Laborfassung enthält zusätzlich den optionalen PixiJS-Vergleich.')
        .replace(/<script\b[^>]*src=["'](?:\.\/)?(figuren|renderer|labor)\.js["'][^>]*><\/script>/g,
        (_,name)=>'<script>'+string(join(lab,name+'.js'))+'</script>')
        .replaceAll(/(?:\.\/)?wiese\.webp/g,()=> 'data:image/webp;base64,'+read(join(lab,'wiese.webp')).toString('base64'));
}
const data={models,assets,sheets:[css(home),css(candidate)],versions:[commit(home),commit(candidate)],license,
    lab:labPage(), studies:Object.fromEntries(['atelier','tusche','reise','gasse','falz'].map(key=>
        [key,string(join(dir,'../studien',key,'index.html'))]))};
const script=['const archive='+JSON.stringify(data)+';',string(join(dir,'assets.js')),old,current,string(join(dir,'player.js'))].join('\n');
const html=string(join(dir,'rahmen.html')).replace('/* BUNDLE */',()=>script.replaceAll(/<\/script/gi,'<\\/script'));
writeFileSync(join(dir,'../Sichtung.html'),html);
console.log(data.versions.join(' → '),Object.keys(models),Math.round(Buffer.byteLength(html)/1024)+' KiB');
