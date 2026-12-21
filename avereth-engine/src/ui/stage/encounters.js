import {wildChoices} from '../../v4/wild_search.js';
import {ruinPuzzle} from '../../v4/wild_dungeons.js';
import {fieldGlyph,searchDraft} from './wild.js';
import {perception} from './awareness.js';
import { shortcuts, sneakControl } from './ways.js';
import { travelOptions } from '../../v4/travel_options.js';
import { localOffers, choosableOffer } from '../../trade_input.js';
import { paymentsModel } from '../model/panes.js';
import { icon } from './figures.js';

// A door is a shortcut to an actual travel draft, not a way to turn a destination into an entry.
export function nearbyWays(state, content) {
    return shortcuts(state, travelOptions(state,content));
}

function button({label,glyph,run,title,disabled=false},dest) {
    const b=document.createElement('button');
    b.type='button'; b.disabled=disabled;
    if(glyph)b.innerHTML=icon(glyph);
    const node=document.createElement('span');
    node.textContent=label;b.append(node);
    if(title)b.title=title;
    if(run)b.onclick=e=>{if(e.detail<=1)run();};
    dest.append(b);
    return b;
}
export function localActions(host,api,people){
    const {state:s,content}=api;
    const travel=api.routes || travelOptions(s,content);
    const tray=host.querySelector('.avs-doors');
    const draft=api.composer?.selected()?.selection;
    const quiet=sneakControl(draft?.stealth,api.blocked);
    // Once selected, the existing draft chip owns the editable switch.
    if(draft?.kind!=='go' && travel.options.some(o=>!o.disabled))tray.append(quiet.label);
    for(const way of shortcuts(s,travel)){
        const door=button({...way,disabled:api.blocked,run:()=>api.go(way.key,quiet.input.checked)},tray);
        door.dataset.route=way.route;
        if(way.priority<4){
            const detail=document.createElement('small');
            detail.textContent=way.detail;
            door.lastElementChild.append(detail);
        }
    }
    if(travel.options.length)button({label:'All routes',glyph:'atlas',title:'Show all travel options on the map',
        run:()=>api.open('atlas',{target:'routes',quiet:quiet.input.checked})},tray).dataset.route='all';
    const cards=paymentsModel(s,content);
    const seller=people.find(p=>p.actions.trade && localOffers(s,p.id,content).some(o=>choosableOffer(s,o)));
    if(cards.length || seller){
        const payment=!!cards.length;
        button({label:payment?'Payment pending':('Offer · '+seller.label),glyph:'trade',
            run:()=>api.open('trade',payment?'payments':seller.id)},tray).dataset.deal='open';
    }
    const puzzle=ruinPuzzle(s);
    const searches=puzzle ? [] : wildChoices(s,content);
    if(puzzle || searches.length) {
        const label=puzzle?'Read inscription':'Hunt & scout';
        const trigger=button({label,glyph:puzzle?'ruin':'hunt',disabled:api.blocked},tray);
        trigger.setAttribute('aria-expanded','false');
        return {trigger,puzzle:!!puzzle,title:puzzle?.clue || label,at:s.scene.at,options:puzzle?.options || searches};
    }
    if(!tray.childElementCount)tray.hidden=true;
    return null;
}

// The book and the popover use precisely the same projected permissions and actions.
export function bindPeople(host,api,people,field) {
    const menu=host.querySelector('.avs-interact');
    let current=null;
    function hide(){
        if(!current)return;
        resize.disconnect();
        document.removeEventListener('pointerdown',outside,true);
        document.removeEventListener('focusin',outside,true);
        document.removeEventListener('keydown',escape,true);
        current.setAttribute('aria-expanded','false');
        current=null;menu.hidden=true;menu.replaceChildren();menu.classList.remove('avs-scout');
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
        if(current===field?.trigger){
            menu.style.left=Math.max(6,Math.min(host.clientWidth-menu.offsetWidth-6,centre-menu.offsetWidth/2))+'px';
            menu.style.top=Math.max(host.scrollTop+6,current.offsetTop-menu.offsetHeight-6)+'px';
            return;
        }
        // Keep the selected portrait in view whenever there is room on one side.
        const space=host.clientWidth-menu.offsetWidth-6;
        const beside=Math.min(current.offsetWidth*.46,112);
        const left=centre-beside-menu.offsetWidth>6 ? centre-beside-menu.offsetWidth :
            centre+beside<space ? centre+beside : Math.max(6,Math.min(space,centre-menu.offsetWidth/2));
        menu.style.left=left+'px';
        menu.style.top=Math.max(6, Math.min(host.clientHeight-menu.offsetHeight-6,
            current.offsetTop+current.offsetHeight-menu.offsetHeight-50))+'px';
    }
    function show(target,label,fill){
        if(target===current){hide();return;}
        hide();current=target;
        target.setAttribute('aria-expanded','true');
        menu.setAttribute('aria-label',label);
        const title=document.createElement('strong');
        title.textContent=label;
        menu.append(title);
        fill(title);
        menu.hidden=false;position();
        resize.observe(host);
        document.addEventListener('pointerdown',outside,true);
        document.addEventListener('focusin',outside,true);
        document.addEventListener('keydown',escape,true);
        menu.querySelector('button:enabled')?.focus({preventScroll:true});
    }
    function add(label,glyph,run,disabled=false,title){
        return button({label,glyph,title,run:()=>{hide();run();},disabled},menu);
    }
    function portraitActions(p,title){
        if(p.actions.attack)title.insertAdjacentHTML('beforeend',perception(p.awareness));
        const {id,actions:a}=p;
        if(a.talk)add('Talk','talk',()=>api.action('talk',id),api.blocked);
        const register=api.registration(id);
        if(register)add(register.label,'quests',register.run,register.disabled,register.title);
        if(a.trade)add('Trade','trade',()=>api.open('trade',id));
        if(a.invite)add('Invite','people',()=>api.action('invite',id),api.blocked);
        if(a.give)add('Give item','inventory',()=>api.open('inventory',id));
        if(a.attack)add('Mark target','fight',()=>api.action('attackTarget',id),api.blocked);
        add('More…','chronicle',()=>api.open('people',id));
    }
    if(field)field.trigger.onclick=e=>{
        if(e.detail>1 || api.blocked)return;
        show(field.trigger,field.title,()=>{
            menu.classList.add('avs-scout');
            for(const o of field.options){
                if(field.puzzle){
                    add(o.label,'ruin',()=>!api.blocked && api.command(o.command));
                }else{
                    const row=add(o.label,fieldGlyph(o.key),()=>searchDraft(api,field.at,o));
                    const note=document.createElement('small');
                    note.textContent=o.hint;
                    row.lastElementChild.append(note);
                }
            }
        });
    };
    host.querySelectorAll('[data-actor]').forEach((el,i)=>{
        if(i)el.setAttribute('aria-expanded','false');
        el.onclick=()=>i?show(el,people[i-1].label,title=>portraitActions(people[i-1],title)):api.open('character');
    });
    const resize=new ResizeObserver(position);
    return hide;
}
