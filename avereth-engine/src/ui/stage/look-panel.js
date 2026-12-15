import {esc} from '../view/components.js';
import {heroHead} from './rig-face.js';
import {place} from './cast-palette.js';
import {options, normalizeLook, paintLook} from './look.js';
import {rig, playRig} from './rig.js';

const labels={hair:'Frisur',hairColor:'Haarfarbe',eyes:'Augenfarbe',cloth:'Kleidung',armor:'Rüstung'};
const supported=['warrior','mage','rogue'];

function row(field){
    const name=labels[field];
    const buttons=options[field].map(({id,label,color})=>
        `<button type="button" data-look="${field}" data-value="${id}" aria-label="${name} · ${label}" title="${label}"
            ${color?`style="--dye:${color}"`:''}>${color?'':label}</button>`).join('');
    return `<section role="group" aria-label="${name}"><p>${name}<span data-label="${field}"></span></p><div>${buttons}</div></section>`;
}

// Keep unconfirmed edits within this one class chooser. Preview, close-up
// and switching classes are pure presentation, even in a live ST chat.
export function chooseHero(host,api,choices,detail) {
    const drafts=choices.map(a=>normalizeLook(a.id,api.lookFor?.(a.id)));
    let index=Math.max(0,choices.findIndex(a=>a.id==='warrior')),tracks=[];
    host.innerHTML=`<section class="avs-create av-look">
        <h2>Wähle deine Klasse</h2>
        <section class="av-classes">${choices.map((a,i)=>`<button type="button" data-start="${i}">
            <strong>${esc(a.name)}</strong><small>${esc(detail(a))}</small></button>`).join('')}</section>
        <article>
          <button type="button" class="av-mirror" aria-pressed="false" aria-label="Gesicht vergrößern">
            <span class="av-model"></span><span class="av-zoom">Gesicht ansehen</span>
          </button>
          <section class="av-swatches">${Object.keys(labels).map(row).join('')}</section>
        </article>
        <footer><button type="button" data-default>Vorgabe</button>
        <button type="button" data-begin>Klasse wählen</button></footer>
    </section>`;
    const find=key=>host.querySelector(key);
    const mirror=find('.av-mirror'),model=find('.av-model'),reset=find('[data-default]'),begin=find('[data-begin]');
    const tabs=host.querySelectorAll('[data-start]'),picks=host.querySelectorAll('[data-look]');
    const stop=()=>tracks.forEach(track=>track.cancel());
    let previewKey;
    function paint(){
        const {id:role,name}=choices[index],look=drafts[index];
        const editable=supported.includes(role);
        find('.av-swatches').hidden=reset.hidden=!editable;
        mirror.disabled=!editable;
        tabs.forEach((b,i)=>b.setAttribute('aria-pressed',String(i===index)));
        const key=JSON.stringify([role,look.hairColor,look.cloth,look.eyes,look.armor]);
        for(const b of picks){
            const {look:field,value}=b.dataset;
            const on=look[field]===value;
            b.setAttribute('aria-pressed',String(on));
            if(on)find('[data-label="'+field+'"]').textContent=b.title;
            if(field==='hair' && editable && previewKey!==key){
                const head=heroHead(role,(_,x,y,art)=>place(x,y,art),paintLook(role,{...look,hair:value}));
                b.innerHTML=`<svg aria-hidden="true" viewBox="-58 -53 90 72" stroke-linecap="round" stroke-linejoin="round">${head}</svg>`;
            }
        }
        previewKey=key;
        begin.textContent=name+' wählen';
        const elapsed=tracks[0]?.currentTime || 0;
        stop();
        model.innerHTML=editable?rig({kind:'pc',role,look}):api.art({label:name});
        tracks=api.motion==='full'?playRig(model,'idle',3500):[];
        for(const track of tracks)track.currentTime=elapsed;
    }
    tabs.forEach((b,i)=>b.onclick=()=>{index=i;paint();});
    picks.forEach(b=>b.onclick=()=>{
        drafts[index][b.dataset.look]=b.dataset.value;
        paint();
    });
    mirror.onclick=()=>{
        const close=mirror.classList.toggle('av-close');
        mirror.setAttribute('aria-pressed',String(close));
        find('.av-zoom').textContent=close?'Ganze Figur':'Gesicht ansehen';
    };
    reset.onclick=()=>{drafts[index]=normalizeLook(choices[index].id);paint();};
    begin.disabled=!!api.blocked;
    begin.onclick=e=>{
        if(e.detail>1 || begin.disabled)return;
        const {id,name}=choices[index];
        api.begin(name,id,drafts[index]);
    };
    paint();
    return stop;
}
