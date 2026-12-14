import { travelOptions, travelSituation } from '../../v4/travel_options.js';
import { localOffers, choosableOffer } from '../../trade_input.js';
import { paymentsModel } from '../model/panes.js';
import { icon } from './figures.js';

// A door is a shortcut to an actual travel draft, not a way to turn a destination into an entry.
export function nearbyWays(state, content) {
    const { blocked, options } = travelOptions(state,content);
    if(blocked)return [];
    const site=travelSituation(state), here=state.places[site.at];
    const ways=[];
    for(const o of options) {
        if(o.disabled || o.gate)continue;
        const dest=state.places[o.to];
        let glyph, label, priority;
        if(o.enter) {
            glyph='door';label='Eintreten';priority=0;
        } else if(o.kind==='continue' || o.to?.new) {
            glyph='steps';label=o.to?.new==='down'?'Hinab':'Weitergehen';priority=1;
        } else if(o.group==='exits' && o.to===(site.root || site.complex)) {
            glyph='exit';label='Zum Ausgang';priority=2;
        } else if(o.group==='here' && here?.parent===o.to && here.kind==='interior') {
            glyph='exit';label='Hinaus';priority=3;
        } else if(o.scope==='action' && o.group==='here' && dest?.kind==='interior' && dest.parent===here?.id) {
            glyph='door';label=dest.name;priority=4;
        } else continue;
        ways.push({key:o.key,glyph,label,priority,detail:[o.label,o.sub].filter(Boolean).join(' · ')});
    }
    return ways.sort((a,b)=>a.priority-b.priority).slice(0,3);
}

function button({label,glyph,run,title,disabled=false},dest) {
    const b=document.createElement('button');
    b.type='button'; b.disabled=disabled;
    if(glyph)b.innerHTML=icon(glyph);
    const node=document.createElement('span');
    node.textContent=label;b.append(node);
    if(title)b.title=title;
    b.onclick=e=>{if(e.detail<=1)run();};
    dest.append(b);
    return b;
}
export function localActions(host,api,people){
    const {state:s,content}=api;
    const ways=nearbyWays(s,content);
    const tray=host.querySelector('.avs-doors');
    for(const way of ways){
        const door=button({...way,title:way.detail,disabled:api.blocked,run:()=>api.go(way.key)},tray);
        door.dataset.route=way.glyph;
        if(way.priority<4){
            const detail=document.createElement('small');
            detail.textContent=way.detail;
            door.lastElementChild.append(detail);
        }
    }
    const cards=paymentsModel(s,content);
    const seller=people.find(p=>p.actions.trade && localOffers(s,p.id).some(o=>choosableOffer(s,o)));
    if(cards.length || seller){
        const payment=!!cards.length;
        button({label:payment?'Offene Zahlung':('Angebot · '+seller.label),glyph:'trade',
            run:()=>api.open('trade',payment?'payments':seller.id)},tray).dataset.deal='open';
    }
    if(!tray.childElementCount)tray.hidden=true;
}

// The book and the popover use precisely the same projected permissions and actions.
export function bindPeople(host,api,people) {
    const menu=host.querySelector('.avs-interact');
    let current=null;
    function hide(){
        current?.setAttribute('aria-expanded','false');
        current=null;menu.hidden=true;menu.replaceChildren();
    }
    function outside(e){
        if(current && !current.contains(e.target) && !menu.contains(e.target))hide();
    }
    function escape(e){
        if(!current || e.key!=='Escape' || e.isComposing)return;
        e.preventDefault();e.stopImmediatePropagation();
        current.focus({preventScroll:true});hide();
    }
    function position(){
        if(!current)return;
        const centre=current.offsetLeft+current.offsetWidth/2;
        // Keep the selected portrait in view whenever there is room on one side.
        const space=host.clientWidth-menu.offsetWidth-6;
        const beside=Math.min(current.offsetWidth*.46,112);
        const left=centre-beside-menu.offsetWidth>6 ? centre-beside-menu.offsetWidth :
            centre+beside<space ? centre+beside : Math.max(6,Math.min(space,centre-menu.offsetWidth/2));
        menu.style.left=left+'px';
        menu.style.top=Math.max(6, Math.min(host.clientHeight-menu.offsetHeight-6,
            current.offsetTop+current.offsetHeight-menu.offsetHeight-50))+'px';
    }
    function show(target,p){
        if(target===current){hide();return;}
        hide();current=target;
        target.setAttribute('aria-expanded','true');
        menu.setAttribute('aria-label',p.label);
        const title=document.createElement('strong');
        title.textContent=p.label;
        menu.append(title);
        function add(label,glyph,run,disabled=false,title){
            button({label,glyph,title,run:()=>{hide();run();},disabled},menu);
        }
        const {id,actions:a}=p;
        if(a.talk)add('Ansprechen','talk',()=>api.action('talk',id),api.blocked);
        const register=api.registration(id);
        if(register)add(register.label,'quests',register.run,register.disabled,register.title);
        if(a.trade)add('Handeln','trade',()=>api.open('trade',id));
        if(a.invite)add('Einladen','people',()=>api.action('invite',id),api.blocked);
        if(a.give)add('Gegenstand geben','inventory',()=>api.open('inventory',id));
        if(a.attack)add('Ziel markieren','fight',()=>api.action('attackTarget',id),api.blocked);
        add('Mehr …','chronicle',()=>api.open('people',id));
        menu.hidden=false;position();
        menu.querySelector('button:enabled')?.focus({preventScroll:true});
    }
    host.querySelectorAll('[data-actor]').forEach((el,i)=>{
        if(i)el.setAttribute('aria-expanded','false');
        el.onclick=()=>i?show(el,people[i-1]):api.open('character');
    });
    const resize=new ResizeObserver(position);
    resize.observe(host);
    document.addEventListener('pointerdown',outside,true);
    document.addEventListener('focusin',outside,true);
    document.addEventListener('keydown',escape,true);
    return ()=>{
        resize.disconnect();
        document.removeEventListener('pointerdown',outside,true);
        document.removeEventListener('focusin',outside,true);
        document.removeEventListener('keydown',escape,true);
    };
}
