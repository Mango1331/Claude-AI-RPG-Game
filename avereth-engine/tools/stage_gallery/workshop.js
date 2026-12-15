import {slots,composeParts,partsFor} from '../../src/ui/stage/combat-parts.js';
import {battleScore} from '../../src/ui/stage/combat-timeline.js';
import {gestureVariants} from '../../src/ui/stage/rig-martial.js';
import {rigType} from '../../src/ui/stage/rig.js';

const by=id=>document.getElementById(id);
const names={
    sigil:'Zeichen',charge:'Aufbau',core:'Spitze',trail:'Schweif',path:'Flugbahn',wave:'Fläche',barrier:'Schutz',
    impact:'Einschlag',echo:'Nachhall',particles:'Partikel',steel:'Schwung',blade:'Wurfklinge',
    element:'Material',scale:'Größe',pose:'Zaubergeste',sound:'Abgabe',prepare:'Klang beim Aufbau',land:'Klang beim Treffer'
};
const labels={
    sigil:['Zauberkreis','Kompass','Knoten'],charge:['Bündelung','Umlauf','Esse'],
    core:['Lanze','Funke','Bolzen','Splitter','Kugel'],trail:['Flamme','Geflecht','Rauch','Blitz','Frost'],
    path:['Bogen','Gerade','Hoher Bogen','Schlange'],wave:['Druckfront','Energiewand','Bodenentladung'],
    barrier:['Hülle','Linse'],impact:['Lichtstoß','Nova','Bruch','Wirbel'],echo:['Ring','Glut','Polarlicht','Reif'],
    particles:['Funken','Kohlen','Scherben','Sterne'],steel:['Stahl','Feder','Prisma'],blade:['Dolch','Splitter','Sichel']
};
const options=Object.fromEntries(Object.entries(slots).map(([k,ids])=>[k,Object.fromEntries(ids.map((id,i)=>[id,labels[k][i]]))]));
const material={arcane:'Arkan',fire:'Feuer',ice:'Eis',lightning:'Blitz',water:'Wasser',light:'Licht',
    shadow:'Schatten',earth:'Erde',wind:'Wind',neutral:'Naturton',steel:'Stahl',gold:'Gold'};
const kits={fire:'Feuerkugel',ice:'Eissplitter',lightning:'Blitz',shadow:'Schatten'};
const actions={spark:'Funke',bolt:'Bolzen',flame:'Feuerspeer',wave:'Welle'};
const carry={normal:'Bereit',lowCarry:'Tief getragen'};
const extras={...gestureVariants,wave:options.wave,bow:{steady:'Ruhiger Stand',highBow:'Hoher Zug'},walk:carry,run:carry};
function study(sample){
    const score=sample.result?battleScore(sample.result):[];
    const actor=b=>sample.result.cast.find(f=>f.id===b.e.actor);
    const bone=score.find(b=>b.recipe.fx==='strike' && rigType(actor(b))==='skeleton');
    const wolf=score.find(b=>b.recipe.fx==='run' && rigType(actor(b))==='wolf');
    const beat=bone || wolf || score.find(b=>b.e.actor==='pc' && !['enter','walk','run','idle'].includes(b.recipe.fx)) || score[0];
    const recipe=beat?.recipe,fx=recipe?.fx;
    const takes=sample.plan ? carry : wolf ? {normal:'Trab',bound:'Sprünge'} : extras[fx] || {};
    const initial=recipe?.parts.wave!=='off' && fx==='wave' ? recipe.parts.wave:recipe?.variant ?? Object.keys(takes)[0];
    return {fx,takes,initial,recipe,who:beat?.e.actor};
}

function button(label,pressed,click){
    const b=document.createElement('button');
    b.textContent=label;
    b.setAttribute('aria-pressed',String(pressed));
    b.onclick=click;
    return b;
}
export function recipeDesk(onchange){
    let studyCase,value;
    const reset=()=>{
        value={take:studyCase.initial,choices:{},solo:null};
        draw();
    };
    by('reset').onclick=()=>{reset();onchange();};
    by('all').onclick=()=>{value.solo=null;draw();onchange();};
    function draw(){
        const {takes,recipe:r,fx,initial}=studyCase;
        const row=by('takes'),parts=by('parts');
        row.replaceChildren();parts.replaceChildren();
        const {choices:c,solo}=value;
        if(r && r.parts.core!=='off'){
            row.append(button('Original',!Object.keys(c).length && !solo,()=>{reset();onchange();}));
            for(const [element,name] of Object.entries(kits)){
                row.append(button(name,value.kit===element,()=>{
                    const set=partsFor('bolt',element);
                    const choices=Object.fromEntries(Object.entries(set).filter(([,v])=>v!=='off'));
                    value={kit:element,choices:{...choices,element},solo:null};
                    draw();onchange();
                }));
            }
        }
        for(const [id,title] of Object.entries(takes)){
            const take=button(title,id===value.take,()=>{
                value.take=id;
                if(fx==='wave')c.wave=id;
                draw();onchange();
            });
            if(id===initial)take.title='Standard der Spielbühne';
            row.append(take);
        }
        const editable=r && Object.values(r.parts).some(id=>id!=='off');
        by('workshop').hidden=!editable;
        if(!editable)return;
        by('all').setAttribute('aria-pressed',String(!solo));
        function field(k,items,fallback,layer=false){
            const el=document.createElement('div'),select=document.createElement('select'),label=document.createElement('label');
            select.id='part-'+k;
            label.htmlFor=select.id;label.textContent=names[k];
            for(const [id,name] of Object.entries(items))select.add(new Option(name,id));
            if(layer)select.add(new Option('Aus','off'));
            select.value=c[k]??fallback;
            select.onchange=()=>{
                value.kit=null;
                c[k]=select.value;
                if(k==='wave')value.take=c[k];
                if(solo && layer)value.solo=c[k]==='off'?null:k;
                draw();by('part-'+k).focus({preventScroll:true});onchange();
            };
            el.append(label,select);
            if(layer){
                const control=button('Solo',solo===k,()=>{
                    value.solo=solo===k?null:k;
                    if(c[k]==='off'){delete c[k];if(k==='wave')value.take=initial;}
                    draw();onchange();
                });
                control.setAttribute('aria-label',names[k]+' einzeln');
                el.append(control);
            }
            parts.append(el);
        }
        for(const [k,id] of Object.entries(r.parts))if(id!=='off')field(k,options[k],id,true);
        field('element',material,r.element);
        field('scale',{small:'Klein',normal:'Original',big:'Groß'},'normal');
        if(fx in actions)field('pose',actions,fx);
        const cues={auto:'Original',none:'Stumm'};
        if(r.charge)field('prepare',{...cues,cast:'Laden',ward:'Schutz',blink:'Flimmern'},'auto');
        field('sound',{...cues,flame:'Feuer',bolt:'Bolzen',wave:'Welle',slash:'Hieb',thrust:'Stich',fan:'Fächer'},'auto');
        if(r.impact)field('land',{...cues,burn:'Glut',hit:'Treffer',impact:'Wucht',absorb:'Absorption'},'auto');
    }
    return {
        load(sample){studyCase=study(sample);reset();},
        snapshot(){
            const {fx,takes,who,initial}=studyCase;
            const {choices:c,solo,take}=structuredClone(value);
            const title=[takes[take],kits[value.kit],solo?'Solo · '+names[solo]:null,
                value.kit?null:Object.keys(c).filter(k=>k!=='wave').map(k=>by('part-'+k)?.selectedOptions[0]?.textContent).join(' · ')].filter(Boolean).join(' · ');
            return {title:title || 'Originalrezept',carry:take===initial?undefined:take,arrange(score){
                for(const b of score){
                    const r=b.recipe;
                    if(b.e.actor!==who || r.fx!==fx)continue;
                    if(take!==initial && fx!=='wave')r.variant=take;
                    r.parts=composeParts(r.parts,c,solo);
                    r.element=c.element || r.element;
                    r.scale*=c.scale==='big'?1.26:c.scale==='small'?.73:1;
                    if(c.pose)r.pose=c.pose;
                    for(const [key,slot] of [['sound','sound'],['charge','prepare'],['impact','land']]){
                        if(c[slot] && c[slot]!=='auto')r[key]=c[slot]==='none'?null:c[slot];
                    }
                }
            }};
        }
    };
}
