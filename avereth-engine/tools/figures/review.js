const $=id=>document.getElementById(id);
const {animals,kits,cases}=library;
animals.push({family:'veil',species:'Unbekannte Gestalt',type:'unknown',sources:['Ersatz']});
const names={herd:'Huftiere',prowler:'Raubtiere',small:'Kleintiere',wing:'Flügeltiere',hybrid:'Flügelvierbeiner',shell:'Panzer & Amphibien',swarm:'Gliederfüßer',coil:'Schlangen & Würmer',tide:'Wasserwesen',grotto:'Grotte & Geister',giant:'Steinriesen',biped:'Zweibeiner',veil:'Unbekannt'};
const titles={warrior:'Warrior',mage:'Mage',rogue:'Rogue',guardian:'Guardian',duelist:'Duelist',ranger:'Ranger',weapon:'Waffen',item:'Gegenstände',munition:'Spezialmunition',dynamic:'Erlernte Techniken',evolution:'Entwicklung & Rang E',motion:'Position & Schutz'};
const gradeNames={normal:'Normal',elite:'Elite',boss:'Boss'};
const roles=['Clerk','Blacksmith','Temple Warden','Herbalist','Trader','Innkeeper','Registrar','Traveller','Alchemist','Villager'];
const people=kits.map(k=>({...k,kind:'pc',id:'pc'})).concat(roles.map((name,i)=>({name,kind:'npc',role:name,resident:After.resident(3346+i*32910199,name,i===2?'':i%2?'man':'woman','',i===4,i===1)})));
const opts=(id,list,keep=$(id).value)=>{
    const el=$(id);
    el.replaceChildren(...list.map(([k,v])=>new Option(v,k)));
    if([...el.options].some(o=>o.value===String(keep)))el.value=keep;
};
const list=(id,obj,keep)=>opts(id,Object.entries(obj),keep);
const val=id=>$(id).value;
const profile=()=>animals[+val('animal')];
const selected=()=>cases[+val('skill')];
const variants=['normal','elite','boss'];
const groupTypes=['storm griffin','spring bear','crypt ghoul','slate crow','wolf','vault ray','crystal beetle','goblin scout','white bear','bell spirit','slime'];
let tab='cast',running=true,scrub=false,elapsed=0,lengthMs=1,views=[],last=0;
function choices(){
    opts('animal',animals.map((x,i)=>[i,x]).filter(([,x])=>!val('family')||x.family===val('family')||val('family')==='named'&&x.name)
        .map(([i,x])=>[i,x.name?x.name+' · '+x.species:x.species]));
}
function techniques(){
    opts('skill',cases.map((x,i)=>[i,x]).filter(([,x])=>!val('group')||x.group===val('group'))
        .map(([i,x])=>[i,x.name+' · '+titles[x.group]]));
}
function pickTake(){
    const b=After.battleScore(selected().result).find(b=>b.e.skill)||After.battleScore(selected().result)[0];
    const v=b.recipe.fx;
    const takes=v==='bow'?{highBow:'Hoher Auszug',reed:'Tief',return:'Folgeschuss',power:'Kraft',snap:'Schnell',aim:'Gezielt'}:library.gestureVariants[v]||{};
    list('take',{'':'Original',...takes},'');
    $('take').disabled=!Object.keys(takes).length;
}
list('family',{'':'Alle Formen',named:'Benannte Begegnungen',...names});
list('group',{'':'Alle Techniken',...titles});
list('move',{idle:'Atmen',walk:'Gehen',run:'Laufen',sneak:'Anschleichen',attack:'Angriff',bow:'Bogenschuss',bolt:'Zauber',ward:'Schutz',guard:'Deckung',dodge:'Ausweichen',hit:'Treffer',death:'Niederlage',victory:'Triumph',listen:'Zuhören',speak:'Gespräch',offer:'Überreichen',scout:'Umschauen'});
list('weapon',{'':'Original',sword:'Schwert',shield:'Schwert & Schild',knife:'Dolch',axe:'Axt',spear:'Speer',club:'Keule',staff:'Stab',focus:'Fokus',book:'Runenbuch',bow:'Bogen',none:'Unbewaffnet'});
list('count',{1:'Beleg',3:'3 · gemischt',6:'6 · gemischt',10:'10 · gemischt'});
list('place',{'forest-night':'Abendwald',forest:'Lichtung',quarry:'Steinbruch',crypt:'Krypta',street:'Stadt'});
choices();techniques();
$('animal').value=animals.findIndex(x=>x.species==='storm griffin');
$('skill').value=cases.findIndex(x=>x.id==='mage.forked_ember');
function dress(a){
    const w=val('weapon');
    if(!w)return a;
    return {...a,kind:'pc',role:a.kind==='npc'?'rogue':a.role,resident:undefined,shield:w==='shield',book:w==='book',
        weapon:w==='none'?'':w==='shield'?'sword':w==='book'?'focus':w};
}
function enemy(i){
    const x=profile(),others=groupTypes.filter(s=>s!==x.species),species=i?others[(i-1)%others.length]:x.species;
    const grade=val('grade')==='mixed'?variants[(i+2)%3]:val('grade');
    return {kind:'monster',species,label:!i&&x.name?x.name:species,grade};
}
function encounter(second){
    const sample=second?cases[val('other')]:selected();
    const result=structuredClone(sample.result);
    const hero=result.cast.find(f=>f.id==='pc');
    const chosen=!second&&people[val('actor')];
    if(!second)Object.assign(hero,dress(chosen?{...chosen,id:'pc',label:chosen.name}:hero));
    for(let i=1;i<Math.max(+val('count')+1,result.cast.length);i++){
        const f=result.cast[i]||{...result.cast[1],id:'bench.'+i,x:2+Math.floor(i/2),pools:{}};
        result.cast[i]={...f,...enemy(i-1)};
    }
    return result;
}
function combat(lib,host,audible,second){
    const result=encounter(second),score=lib.battleScore(result);
    host.classList.toggle('many',result.cast.length>=5);
    let at=0;
    for(const b of score){
        b.start=at;
        at+=b.duration;
        if(!second&&val('take')&&b.e.actor==='pc'&&b.e.skill&&b.e.kind!=='path')b.recipe.variant=val('take');
    }
    const api={motion:'full',sfx:audible?cue:null};
    let scene,position=-1,now=-1;
    function reset(){
        scene?.remove();
        scene=lib.createScene(host,api,result,score,'actor');
        position=0;scene.begin(score[0],0);
    }
    return {duration:at,stop(){scene?.remove();},draw(t){
        if(!scene||t<now)reset();
        while(position+1<score.length&&score[position+1].start<=t){
            const b=score[position++];
            scene.draw(b,b.duration,b.start+b.duration);
            scene.begin(score[position],score[position].start);
        }
        const b=score[position];
        for(const cut of [b.contact,b.contact+430]){
            const mark=b.start+cut;
            if(mark>now&&mark<t)scene.draw(b,cut,mark);
        }
        scene.draw(b,t-b.start,t);
        now=t;
    }};
}
function lineup(lib,host,second){
    const group=tab==='cast'? (val('grade')==='all'?variants:[val('grade')]).map(grade=>({...enemy(0),grade,caption:gradeNames[grade]})):
        [second?people[val('other')]:dress(people[val('actor')||0])];
    if(second&&tab==='cast')for(const f of group)f.species=animals[val('other')].species;
    const tracks=[],duration=val('move')==='idle'?3200:val('move')==='bow'?3290:1900;
    host.style.setProperty('--n',group.length);
    for(const f of group){
        const node=document.createElement('div');
        node.className='portrait';
        host.append(node);
        node.innerHTML=lib.battleArt(f,{}).html;
        const tag=document.createElement('div');tag.className='tag';tag.textContent=f.caption||f.name;node.append(tag);
        const move=val('move')==='bow'&&f.weapon!=='bow'?'attack':val('move');
        for(const a of lib.playRig(node,move,duration,move==='bow'?{peak:1040/3290}:{})){
            a.pause();tracks.push(a);
        }
    }
    return {duration,draw(t){for(const a of tracks)a.currentTime=Math.min(duration-.1,t);},stop(){for(const a of tracks)a.cancel();}};
}
function paint(){
    for(const v of views)v.draw(Math.min(elapsed,v.duration));
    $('time').value=Math.round(elapsed/lengthMs*1000);
    $('clock').textContent=(elapsed/1000).toFixed(2)+' / '+(lengthMs/1000).toFixed(2)+' s';
}
function run(on){
    running=on;last=0;
    $('play').textContent=on?'Pause':'Abspielen';
    if(!on)silence();
}
function seek(ratio){
    scrub=true;elapsed=Math.min(1,Math.max(0,ratio))*lengthMs;paint();scrub=false;
}
function render(){
    silence();for(const v of views)v.stop();
    const screen=$('screen'),skill=tab==='skills',cast=tab==='cast';
    screen.replaceChildren();views=[];elapsed=0;last=0;
    const x=profile(),sample=selected(),hits=sample.result.timeline.filter(e=>e.kind==='hit').length;
    $('category').textContent=cast?names[x.family]:skill?titles[sample.group]:'Avereth · Ensemble';
    $('title').textContent=cast?x.name||x.species:skill?sample.name:people[val('actor')].name;
    $('subtitle').textContent=cast?x.species+'   /   '+x.type+'   ·   '+x.sources.join(' · '):skill?sample.id+'   /   '+hits+(hits===1?' gebuchter Treffer':' gebuchte Treffer'):$('move').selectedOptions[0].text;
    $('hint').textContent=cast?'Die Ränge sind Modellstudien. Im Spiel bestimmt allein die Engine den Rang. Die alte Darstellung kennt keine getrennten Rangstufen.':
        skill?'Lokale Testbelege · zusätzliche Figuren sind Statisten. Figur, Rang, Waffe und Variante verändern nur die Ansicht. Ältere Klassentechniken verwenden isolierte Testbögen. Der Vergleich läuft auf derselben Zeitachse.':
        'Die sechs Startstile und öffentliche Rollen in frei wählbaren Posen. Mit dem Bogen wird die vollständige Schussbewegung sichtbar.';
    const pair=val('mode')==='pair';
    $('otherField').hidden=!pair;
    const libs=pair?[After,After]:val('mode')==='both'?[Before,After]:[val('mode')==='new'?After:Before];
    screen.classList.toggle('split',libs.length===2);
    screen.style.setProperty('--place','url('+media[val('place')]+')');
    for(const [index,lib] of libs.entries()){
        const div=document.createElement('div');div.className='view';
        div.innerHTML='<div class="lab">'+(lib===After?'Neufassung':'A0 · .322')+'</div><div class="stage '+(skill?'avs-combat ac-results':'figures')+'" data-battle="actor"></div>';
        if(pair)div.firstElementChild.textContent=index?$('other').selectedOptions[0].text:skill?sample.name:cast?x.species:people[val('actor')].name;
        screen.append(div);
    }
    const stages=screen.querySelectorAll('.stage');
    libs.forEach((lib,i)=>views.push(skill?combat(lib,stages[i],pair?i===0:i===libs.length-1,pair&&i===1):lineup(lib,stages[i],pair&&i===1)));
    lengthMs=Math.max(...views.map(v=>v.duration));paint();
}
function changeTab(next){
    tab=next;
    for(const b of document.querySelectorAll('[data-tab]'))b.setAttribute('aria-pressed',String(b.dataset.tab===tab));
    for(const l of document.querySelectorAll('[data-for]'))l.hidden=!l.dataset.for.split(' ').includes(tab);
    list('grade',tab==='cast'?{all:'Alle drei Ränge',...gradeNames}:{...gradeNames,mixed:'Gemischte Ränge'},tab==='cast'?'all':'boss');
    opts('actor',[...(tab==='skills'?[['','Original']]:[]),...people.map((p,i)=>[i,p.name]).filter((_,i)=>tab!=='skills'||i<kits.length)],tab==='actors'?'0':'');
    opts('other',(tab==='skills'?cases:tab==='cast'?animals:people).map((x,i)=>[i,x.name||x.species]),
        tab==='skills'?cases.findIndex(x=>x.id==='mage.flame_lance'):tab==='cast'?animals.findIndex(x=>x.species==='vault ray'):1);
    $('weapon').value='';
    pickTake();render();
}
for(const button of document.querySelectorAll('[data-tab]'))button.onclick=()=>changeTab(button.dataset.tab);
for(const el of document.querySelectorAll('aside select'))el.onchange=()=>{
    if(el.id==='family')choices();
    if(el.id==='group')techniques();
    if(['group','skill'].includes(el.id))pickTake();
    render();
};
function step(k){
    const el=$(tab==='cast'?'animal':tab==='skills'?'skill':'actor');
    el.selectedIndex=(el.selectedIndex+k+el.length)%el.length;el.onchange();
}
$('prev').onclick=()=>step(-1);$('next').onclick=()=>step(1);
$('zoom').oninput=()=>{document.body.style.setProperty('--zoom',val('zoom'));$('zoomVal').textContent=val('zoom')+' ×';};
$('time').oninput=()=>{run(false);seek(+val('time')/1000);};
$('play').onclick=()=>{if(elapsed>=lengthMs)seek(0);run(!running);};
$('again').onclick=()=>{run(true);render();};
$('full').onclick=()=>document.fullscreenElement?document.exitFullscreen():document.querySelector('.viewer').requestFullscreen();
$('sound').onchange=()=>$('sound').checked?enableSound():silence();
document.addEventListener('visibilitychange',()=>{last=0;if(document.hidden)silence();});
function tick(t){
    if(running&&!document.hidden){
        if(last)elapsed+=Math.min(100,t-last)*Number(val('speed'));
        last=t;
        if(elapsed>=lengthMs){
            if($('loop').checked)elapsed=0;
            else{elapsed=lengthMs;run(false);}
        }
        paint();
    }
    requestAnimationFrame(tick);
}
window.bench={run,seek,render,changeTab,library,Before,After};
changeTab(tab);requestAnimationFrame(tick);
