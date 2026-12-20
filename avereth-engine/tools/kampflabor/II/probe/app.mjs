import {indexContent,skillOf} from '../../../../src/content.js';
import {combatTargets,combatSlot,weaponChange} from '../../../../src/combat.js';
import {preview,combatSkillInfo} from '../../../../src/ui/model/combat_view.js';
import {validateActionSelection} from '../../../../src/action_input.js';
import {Dice} from '../../../../src/rng.js';
import {swarmCue} from '../schwarm/trait.mjs';
import {warning} from '../../signal.mjs';
import {variants,crosses,outcome,bossRule} from '../feld.mjs';
import {begin,play} from './start.mjs';

const {pack,fighters,sites,samples}=window.labor,content=indexContent(pack);
const $=id=>document.getElementById(id);
const value=id=>$(id).value;
const put=(id,t)=>$(id).textContent=t;
const fill=(id,opts,sel)=>$(id).replaceChildren(...Object.entries(opts).map(([v,n])=>new Option(n,v,false,v===sel)));
const list=(id,data,sel)=>fill(id,Object.fromEntries(Object.entries(data).map(([k,a])=>[k,a[0]])),sel);
const label=id=>ctx.enc.id==='knot'&&id!=='pc'?(id==='foe0'?'Schwarm A':'Schwarm B'):({pc:'Alaric',foe0:'Rufer',foe1:ctx.state.entities.foe1.anchor==='wolf'?'Wolf':'Keiler'})[id];
const bands={ENGAGED:'Kontakt',SHORT:'Nah',MEDIUM:'Mittel',LONG:'Fern'};
const bearing={closer:'hin',away:'weg'};
const weapon={precision:'Dolch',melee:'Schwert',bow:'Bogen',focus:'Fokus',staff:'Stab',runebook:'Runenbuch'};
const arrows=n=>n+(n===1?' Pfeil':' Pfeile');
const pct=content.rules.cover.partial_damage_reduction_pct;
const dose=n=>n+(n===1?' Dosis':' Dosen');
const ends={win:'Sieg',death:'Gefallen',escape:'Gegner entkommen',surrender:'Aufgabe des Gegners',flight:'Entkommen'};
const names={attack:'Angriff',move:'Schritt',sprint:'Sprint',flee:'Flucht',sidestep:'Ausweichen',hold:'Warten',refill:'Nachladen',switch_weapon:'Wechsel'};
let ctx,past=[],major={},minor={},ready=null;
const pc=()=>ctx.enc.combatants.pc;
const rules=()=>['furt','turm'].includes(value('site'))?{...variants,theft:bossRule}:variants;
const goals=()=>rules()[value('mode')]?.[1]||0;
function reset() {
    if (!$('seed').reportValidity()) return;
    const kit=['frost','barbed'].includes(value('hero'));
    $('quality').disabled=kit;
    if (kit) $('quality').value='common';
    const scene=value('site'),key=[scene,value('hero'),value('quality')];
    ctx=begin(content,samples[key],Number(value('seed')),value('mode'));
    past=[];
    $('when').value='before';
    $('target').replaceChildren();
    $('attack').replaceChildren();
    $('extra').replaceChildren();
    paint();
}

function controls(target) {
    const state=ctx.state, me=pc(), current=me.current;
    const actions=Object.keys(me.fixed.actions).map(id=>skillOf(content,id,state)).filter(Boolean);
    const a={},b={none:['Ohne Nebenaktion',null]};
    for (const s of actions) {
        const act={kind:s.attack?'attack':'skill',skill:s.id};
        if (s.attack) act.target=target;
        else if (s.effects.some(e=>e.kind==='reposition')) Object.assign(act,{target,dir:'away'});
        const cost=combatSkillInfo(state,content,s.id);
        const price=cost.amount?' · '+cost.amount+' '+cost.resource.toUpperCase():'';
        const title=s.name+price;
        if (s.ammo && me.fixed.weapon_family==='bow') {
            for(const [key,amt] of Object.entries({...current.reserve,...current.ammo})) {
                if (!amt && !current.reserve[key]) continue;
                a[s.id+key]=[title+' · '+(key==='standard_arrow'?'Normal':value('hero')==='frost'?'Frost':'Widerhaken'),{...act,ammo:key}];
            }
        } else (combatSlot(act,content,state)==='minor'?b:a)[s.id]=[title,act];
    }
    for (const {id} of combatTargets(ctx.enc)) for (const dir of ['closer','away']) {
        const caption=label(id)+' · '+bearing[dir];
        b[dir+id]=['Schritt · '+caption,{kind:'move',dir,target:id}];
        a[dir+id]=['Sprint · '+caption,{kind:'sprint',dir,target:id}];
    }
    for (const o of Object.values(state.objects)) {
        if (o.holder?.entity==='pc' && o.qty!==0 && !weaponChange(state,content,o.id).illegal)
            b[o.id]=['Ziehen · '+o.name,{kind:'switch_weapon',object:o.id}];
    }
    for (const [ammo,n] of Object.entries(current.reserve||{})) if(n>0) b[ammo]=['Nachladen · '+n+' im Beutel',{kind:'refill',ammo}];
    const dodge={kind:'sidestep'};
    (combatSlot(dodge,content,state)==='minor'?b:a).dodge=['Ausweichen',dodge];
    a.pass=['Nur Nebenaktion',null];
    a.flee=['Fluchtversuch',{kind:'flee'}];
    major=a; minor=b;
    const previous=value('attack');
    list('attack',a,previous);
    list('extra',b,value('extra'));
    if (!a[previous] || previous==='flee') {
        const preferred=Object.keys(a).find(k=>{
            const act=a[k][1];
            if (act?.kind!=='attack' || act.skill.includes('basic_attack')) return false;
            return validateActionSelection({id:'a',...act},state,content).ok;
        });
        if (preferred) $('attack').value=preferred;
    }
    propose();
}
function propose() {
    ready=null;
    const a=major[value('attack')]?.[1],b=minor[value('extra')]?.[1];
    const steps=(value('when')==='before'?[b,a]:[a,b]).filter(Boolean).map((s,i)=>({id:String(i),...s}));
    $('when').disabled=steps.length<2;
    $('go').disabled=true;
    $('forecast').className='';
    if(!steps.length) { put('forecast','Wähle mindestens eine Aktion.'); return; }
    const sel=steps.length===1?steps[0]:{id:'p',kind:'phase',steps};
    const p=preview(ctx.state,past.length,content,{base_revision:past.length,encounter:ctx.enc.id,selection:sel});
    if(p.status!=='legal') {
        $('forecast').className='bad';
        put('forecast',p.status==='approach_only'?'Der Angriff reicht nicht. Wähle einen Schritt oder ein anderes Ziel.':'Nicht möglich. '+(p.reason||'Andere Richtung wählen.'));
        return;
    }
    ready=validateActionSelection(sel,ctx.state,content).mapped.intent;
    const f=ctx.enc.field,info=[];
    for (const m of p.paths) info.push('Schritt '+m.from+' → '+m.to);
    if(p.impact) {
        const i=p.impact;
        info.push(i.targets.map(label).join(' + ')+' · '+(bands[i.band]||'Fläche'));
        const crossed=i.targets.filter(t=>crosses(f,i.x,ctx.enc.line.x[t]));
        if(crossed.length) {
            const s=skillOf(content,a.skill,ctx.state);
            if(s.attack.ignores_partial_cover) info.push('Durchdringt die Deckung');
            else info.push((f.stock>0?'Fracht in Gefahr':'Mauer')+' · −'+pct+' % je gedecktem Treffer');
        }
    }
    const costs=p.costs.map(c=>c.amount+' '+c.resource.toUpperCase());
    const own=pc().current;
    const like=p.costs.filter(c=>c.amount>0);
    if(like.length){
        const repeats=Math.min(...like.map(c=>Math.floor(own[c.resource]/like.filter(d=>d.resource===c.resource).reduce((n,d)=>n+d.amount,0))));
        if (repeats===1) info.push('Danach fehlen STA oder MP für dieselbe Folge');
    }
    if(a?.skill) {
        const skill=skillOf(content,a.skill,ctx.state);
        if(skill.ammo) costs.push(arrows(skill.ammo.qty));
    }
    if(costs.length) info.push(costs.join(' + '));
    if(a?.kind==='flee') info.push(combatTargets(ctx.enc).some(t=>t.band==='ENGAGED')?'Im Kontakt entscheidet die Fluchtprobe.':'Der Weg ist frei.');
    put('forecast',info.join('   /   ')||'Aktion möglich');
    $('go').disabled=false;
}
function logline(r) {
    const article=document.createElement('li');
    const who=document.createElement('small');
    who.textContent='R'+r.round+' · '+label(r.actor);
    article.append(who);
    const actions=[r.skill_name||names[r.kind]||r.kind];
    const step=r.move||r.after_move;
    if (step?.to!=null) actions.push(step.from+' → '+step.to);
    if (r.factor!=null) actions.push(Math.round(r.factor*100)+' %');
    if(r.stolen) actions.push(dose(r.stolen)+' verbraucht', '+'+r.heal+' HP');
    if(r.kind==='flee') actions.push(r.escaped?'gelungen':'gehalten');
    if(r.why && r.trap) actions.push(r.why);
    if(r.cost) actions.push('−'+r.cost.amount+' '+r.cost.resource.toUpperCase());
    if(r.ammo?.used) actions.push('−'+arrows(r.ammo.used));
    if(r.change) actions.push(r.change);
    for(const s of r.strikes||[]) {
        actions.push(label(s.target)+' −'+(s.hp_before-s.hp_after)+' HP'+(s.crit?' ✦':''));
        if(s.bypass) actions.push('Deckung umgangen');
        if(s.cover) actions.push('Deckung '+s.cover);
        if(s.obstacle>=0) actions.push(s.obstacle+' übrig');
        if(s.defeated) actions.push('besiegt');
    }
    article.append(document.createTextNode(actions.join(' · ')));
    return article;
}

function draw() {
    const {enc}=ctx,x=enc.line.x,f=enc.field;
    const ids=Object.keys(x).filter(id=>!enc.combatants[id].current.defeated && !enc.combatants[id].current.escaped);
    const low=Math.min(-1,...ids.map(id=>x[id])),high=Math.max(2,...ids.map(id=>x[id]));
    const pos=n=>9+82*(n-low)/(high-low);
    const nodes=[];
    function point(at,cls,str) {
        const node=document.createElement('div');
        node.className=cls; node.style.left=pos(at)+'%'; node.textContent=str; nodes.push(node); return node;
    }
    for(let i=low;i<=high;i++) point(i,'tick',i);
    if(f.stock) point(f.edge,'load',f.stock<0?'▥':'✚ '+f.stock);
    const stack={};
    for (const id of ids) {
        const node=point(x[id],'token '+id,label(id));
        if(id===value('target')) node.classList.add('aim');
        if(id!=='pc' && !outcome(enc)){
            node.classList.add('pick');
            node.onclick=()=>{$('target').value=id;controls(id);draw();};
        }
        node.style.bottom=47+(stack[x[id]]||0)*35+'px';
        stack[x[id]]=(stack[x[id]]||0)+1;
    }
    $('markers').replaceChildren(...nodes);
}
function paint() {
    const {enc}=ctx,f=enc.field,done=outcome(enc),me=pc();
    put('round',done?ends[done]:'Runde '+enc.round);
    put('title',sites[enc.id][0]);
    put('badge',me.fixed.rank+' · Stufe '+sites[enc.id][1]);
    put('initiative','Zugfolge   '+enc.order.map(label).join(' → '));
    const total=goals();
    put('cargo',total>0?'Heilkräuter   '+f.stock+' / '+total:total<0?'Steinbrüstung':enc.id==='knot'?'Nest':'Offenes Gelände');
    const goal=total>0?'Besiege beide Gegner und rette mindestens eine Dosis. Jeder gedeckte Treffer kostet eine Dosis, auch dein eigener.':
        total<0?'Die Brüstung zwischen 0 und 1 senkt Schaden in beide Richtungen um 25 %. Ein Schritt kann die Deckung aufheben.':
        enc.id==='knot'?'Vergleiche einzelne Treffer und Flächenschaden. Jeder Schwarm greift in seinem eigenen Zug an.':'Besiege beide Gegner. Im Kontakt ist eine Flucht unsicher.';
    put('goal',goal+(f.variant==='theft'?' Der verwundete Boss versucht einmal, die Kräuter zu stehlen.':''));
    const parties=Object.values(enc.combatants);
    $('cards').replaceChildren(...parties.map(c=>{
        const el=document.createElement('div'),id=c.id;
        const name=document.createElement('strong');
        name.textContent=label(id)+' · '+(id==='pc'?me.fixed.rank:c.fixed.type==='boss'?'Boss':bands[c.current.band]);
        const bar=document.createElement('meter');bar.max=c.fixed.max_hp;bar.value=c.current.hp;
        const pool=document.createElement('div');
        pool.textContent=c.current.hp+' / '+bar.max+' HP';
        const line=document.createElement('small');
        line.textContent=id==='pc'?c.current.sta+' STA  ·  '+c.current.mp+' MP':
            c.current.defeated?'Besiegt':swarmCue(c)||c.fixed.attack.name+' · '+bands[c.fixed.attack.range];
        el.append(name,bar,pool,line);return el;
    }));
    const arrow=Object.entries(me.current.ammo||{}).filter(([,n])=>n).map(([k,n])=>n+' × '+me.current.arrows[k].name);
    put('kit',[weapon[me.fixed.weapon_family]||me.fixed.weapon_family,...arrow,...me.current.effects.map(e=>e.name)].filter(Boolean).join('   ·   '));
    let msg=done?ends[done]+(total>0?'  ·  '+(done==='win'&&f.stock?dose(f.stock)+' geliefert':'Keine Lieferung'):''):
        f.steal?'Kräuterraub! Der Rufer will statt seines Angriffs alle übrigen Dosen für je '+Math.floor(enc.combatants.foe0.fixed.max_hp/10)+' HP verbrauchen. Im Kontakt mit ihm oder ohne Fracht greift er normal an.':
        f.mark?'Zangenblitz! Beim Zug des Rufers zählen 140 % Kraft, wenn '+label(f.hunter)+' dich im Kontakt hält. Sonst '+(f.trap==='weak'?'70 %.':'verfällt der Angriff.')+' Jenseits von Mittel verfehlt er.':
        enc.signal?warning(enc.signal):total>0?'Treffer über die Wagenkante zwischen 0 und 1 verursachen in beiden Richtungen '+pct+' % weniger Schaden.':'Du bist am Zug.';
    if (!done && total>0 && !f.stock && !f.mark && !enc.signal) msg='Der Wagen ist zerstört. Du kannst den Kampf noch gewinnen.';
    put('call',msg);$('call').classList.toggle('alert',!!(f.steal||f.mark||enc.signal||done));
    $('form').hidden=!!done;
    $('undo').disabled=!past.length;
    $('events').replaceChildren(...enc.log.slice().reverse().map(logline));
    $('events').scrollTop=0;
    put('empty',enc.log.length?'':'Du beginnst. Wähle dein Ziel und deine Aktion.');
    const targets=combatTargets(enc);
    fill('target',Object.fromEntries(targets.map(t=>[t.id,label(t.id)+' · '+bands[t.band]])),value('target'));
    draw();
    if(!done) controls(value('target'));
}
function site(mode) {
    if (value('site')==='knot') fill('mode',{half:'Schwelle 50 %',fray:'Schwelle 70 %',double:'Doppelstich',plain:'GD5'},mode||'half');
    else list('mode',rules(),rules()[mode]?mode:'load');
    reset();
}

$('go').onclick=()=>{
    if(!ready) return;
    past.push([structuredClone(ctx.state),ctx.dice.seed,ctx.dice.n]);
    play(ctx,ready);
    ready=null;
    $('extra').value='none';
    paint();
};
$('undo').onclick=()=>{
    if(!past.length) return;
    const [state,seed,n]=past.pop();
    Object.assign(ctx,{state,enc:state.encounter,dice:new Dice(seed,n)});
    delete ctx.weaponEvents;
    paint();
};
$('retry').onclick=reset;
$('target').onchange=()=>{controls(value('target')); draw();};
for(const id of ['attack','extra','when']) $(id).onchange=propose;
for(const id of ['mode','hero','quality','seed']) $(id).onchange=reset;
$('site').onchange=()=>site(value('mode'));
list('site',sites,'steg'); fill('hero',fighters,'bow');
for(const button of document.querySelectorAll('[data-try]')) button.onclick=()=>{
    const [where,who,how,seed]=button.dataset.try.split('/');
    $('site').value=where; $('hero').value=who; $('seed').value=seed;
    $('quality').value='common'; site(how);
};
site('load');
