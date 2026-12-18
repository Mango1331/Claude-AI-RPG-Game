import {installActionComposer} from '/src/action_composer.js';
import {loadContentPack} from '/src/content.js';
import {installStage} from '/src/ui/stage/frame.js';
import {travelOptions} from '/src/v4/travel_options.js';
import {remember} from '/src/ui/stage/preferences.js';

const by=id=>document.getElementById(id);
const scenes={
    guild:['Gilde · Gespräch','Ich frage Sera nach ihrem Weg.','Zwischen den Stimmen am Tresen ist das leise Kratzen einer Feder zu hören.'],
    gate:['Stadttor · Reise','Ich gehe mit meinen Gefährten.','Das Tor liegt offen. Hinter der Schwelle verliert sich das Licht auf der Straße.'],
    watch:['Kapelle · Zwiegespräch','Ich spreche den Wächter an.','Die hohen Steine halten noch die Kühle der Nacht.'],
    road:['Landstraße · Spurensuche','Ich suche am Weg nach Spuren.','In den Senken am Wegesrand steht noch das Regenwasser.'],
    cave:['Katakomben · Erkundung','Ich untersuche den Boden.','Ein gelegentliches Tropfen im Dunkeln. Dazwischen vollkommene Stille.'],
    lane:['Markt · Studium','Ich lese die Notizen.','Am Rand des Marktes bleibt ein wenig Platz abseits der Menge.'],
    market:['Markt · Rast','Ich ruhe mich aus.','Zwischen den Ständen schiebt sich das Gedränge durch eine schmale Gasse.'],
    trade:['Handel · Ration','Ich kaufe eine Ration.','Die Ware liegt auf dem Tresen.'],
    seal:['Gilde · Beitritt','Ich melde mich bei der Gilde an.','Die Feder kratzt über das Register.'],
    contract:['Gilde · Annahme','Ich nehme den Auftrag an.','Der Aushang ist mit dem Siegel der Gilde versehen.'],
    duel:['Duell · Feuerlanze','Flame Lance','Ein Wolf steht zwischen den Stämmen.'],
    steel:['Duell · Nahkampf','Angriff','Auf der Straße, in Reichweite.'],
    company:['Gruppe · Weltabgleich','Weltabgleich','Im Halbdunkel sind die Umrisse der Gruppe eben noch zu erkennen.']
};
const params=new URLSearchParams(location.search);
const id=Object.hasOwn(scenes,params.get('scene'))?params.get('scene'):'guild';
for(const [key,[title]] of Object.entries(scenes))by('scene').add(new Option(title,key,false,key===id));
by('scene').onchange=e=>location.search='?scene='+e.target.value;
let {chat,state,receipt}=await fetch('/sample/'+id).then(r=>r.json());
const content=await loadContentPack(n=>fetch('/content/'+n).then(r=>r.json()));
let phase='',version=1,timers=[],input=null;
const ctx={chat,chatMetadata:{},characters:[{avatar:'avereth.png',name:'Avereth V4'}],characterId:0,groupId:null,
    getCurrentChatId:()=>id,eventTypes:{GENERATION_ENDED:'ge',GENERATION_STARTED:'gs',GENERATION_AFTER_COMMANDS:'ga',MESSAGE_SENT:'ms'},
    eventSource:{on(){}}};
const revision=()=>String(version),common={context:()=>ctx,content:()=>content,enabled:()=>true};
const composer=installActionComposer({...common,state:()=>state,revision,settings:()=>({enabled:true,actionTextMode:'hud_free'}),
    blocked:()=>phase||null,save:async()=>{},retry(){},status:()=>phase});
remember('active.lab',true);
const stage=installStage({...common,composer,projection:{current:()=>({state}),revision,
    before:(_,index)=>({state:receipt && index===chat.indexOf(input)?receipt.before:state})},
    record:m=>m?.extra?.avereth,profile:()=>'lab',phase:()=>phase,planning:()=>phase==='Weltabgleich läuft'});
function line(who,text){
    const row=document.createElement('div'),label=document.createElement('strong'),message=document.createElement('div');
    row.className='mes';label.textContent=who;message.textContent=text;message.className='mes_text';
    row.append(label,message);by('chat').append(row);
    return row;
}
line('Avereth · Lesebeispiel',scenes[id][2]);
const quote=line(state.entities.pc.name,scenes[id][1]);quote.hidden=true;
let base=JSON.stringify(state);
function change(text){
    by('free').hidden=id!=='company' || !text;
    phase=text;by('phase').textContent=text;
    composer.refresh();stage.schedule();
}
function stop(){
    timers.forEach(clearTimeout);timers=[];
    if(input && chat.at(-1)===input){chat.pop();version++;}
    input=null;quote.hidden=true;
    change('');stage.reset();
}
function play(ms=46000){
    stop();
    quote.hidden=false;
    if(id==='company'){
        change('Weltabgleich läuft');
    }else{
        const o=id==='gate' && travelOptions(state,content).options.find(p=>p.label==='Crownheart' && !p.disabled);
        const selection=o?{kind:'go',move:o.kind,to:o.to}:null;
        input={is_user:true,mes:scenes[id][1],extra:{avereth_action_input:{selection},avereth:{
            action_input:{selection},events:receipt?.events||[]}}};
        const index=chat.push(input)-1;
        version++;
        change(id==='trade'?'Erzählung entsteht':receipt?'':'Zug wird vorbereitet');
        stage.start(chat,index);
        if(receipt)stage.book(chat,index,id==='trade');
        else{
            timers.push(setTimeout(()=>{stage.book(chat,index,true);change('Erzählung entsteht');},1250));
            timers.push(setTimeout(()=>change('Weltabgleich läuft'),28900));
        }
    }
    timers.push(setTimeout(stop,ms));
}
by('free').onclick=()=>{timers.forEach(clearTimeout);change('');};
by('play').onclick=()=>play();by('stop').onclick=stop;
composer.refresh();
window.probe={play,stop,state,composer,stage,chat,change,unchanged:()=>JSON.stringify(state)===base};

// Local measurements only. Feed already folded revisions into the same
// composer and stage without a navigation or a change of chat identity.
if(params.has('bench')){
    window.probe.switchTo=sample=>{
        chat.splice(0,chat.length,...sample.chat);
        state=sample.state;receipt=sample.receipt;version++;
        composer.refresh();stage.schedule();
    };
    window.probe.prepare=sample=>{
        stop();probe.switchTo(sample);
        probe.state=state;base=JSON.stringify(state);
    };
}
