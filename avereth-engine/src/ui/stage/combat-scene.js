import {playRig} from './rig.js';
import {battleArt} from './combat-art.js';
import {paintBattle} from './combat-effects.js';
import {stageSlots} from './combat-timeline.js';
import {relation} from '../../party_line.js';

const clamp=n=>Math.min(1,Math.max(0,n));
const blend=(a,b,t)=>a+(b-a)*t;
const ease=n=>n*n*(3-2*n);
function add(host,tag,cls,text) {
    const node=document.createElement(tag);node.className=cls;
    if(text!=null)node.textContent=text;
    host.append(node);return node;
}
function actor(host,f,api,variant) {
    const node=add(host,'div','ac-unit');
    node.dataset.team=f.id==='pc'?'pc':f.side==='hostile'?'enemy':'ally';
    // Keep numbers, HP and names above even the brightest part of a hit.
    const hud=add(host,'div','ac-heads');
    hud.dataset.team=node.dataset.team;
    const data=add(hud,'div','ac-vitals');
    add(data,'b','ac-name',f.label);
    const hp=add(data,'div','ac-health');
    const resources=add(data,'span','ac-reserves');
    const body=add(node,'div','ac-body'),face=add(body,'div','ac-facing');
    const {type,jointed,basis,foot,html}=battleArt(f,api,variant);
    face.innerHTML=html;
    if(foot)face.style.translate='0 '+(100*foot)+'%';
    face.setAttribute('aria-hidden','true');
    const grip=jointed && type==='mage' && face.querySelector('[data-joint=hand]');
    const floor=add(node,'span','ac-mark');
    const number=add(hud,'span','ac-number');
    const badge=add(hud,'span','ac-location');
    const hero=f.id==='pc';
    let animations=[],began=0;
    function stop(){for(const a of animations)a.cancel();animations=[];}
    function play(move,t,duration) {
        stop();
        if(!jointed || api.motion!=='full')return;
        began=t;
        animations=playRig(face,move,duration);
        // All animation systems, including joints and canvas effects, sample the same
        // clock. A speed change midway through a spell must not move its impact.
        for(const a of animations)a.pause();
    }
    function sync(t) {for(const a of animations)a.currentTime=Math.max(0,t-began);}
    const pools=structuredClone(f.pools);
    function refresh() {
        const life=pools.hp;
        hp.hidden=!life;
        if(life) {
            hp.textContent=life.value+' / '+(life.max??'–')+' HP';
            hp.style.setProperty('--ac-life',100*clamp(life.value/(life.max||1))+'%');
        }
        resources.textContent=['mp','sta'].filter(k=>pools[k]).map(k=>k.toUpperCase()+' '+pools[k].value+'/'+pools[k].max).join('  ·  ');
    }
    refresh();
    return {f,node,hud,face,body,floor,hp,number,badge,pools,refresh,play,sync,stop,hero,type,jointed,grip,basis,
        facing:f.side==='hostile'?-1:1,defeated:false};
}

// A purpose-built result layer. It never reads figures from the already advanced
// live board, which may have changed scene or ceased to exist on a killing blow.
export function createScene(host,api,result,score,variant) {
    const stage=add(host,'div','ac-arena'),canvas=add(stage,'canvas','ac-effects');
    canvas.setAttribute('aria-hidden','true');
    const context=canvas.getContext('2d');
    const slots=stageSlots(result.cast,score);
    const units=new Map();
    const reduced=api.motion!=='full';
    for(const f of result.cast) {
        const a=actor(stage,f,api,variant);
        a.place=slots.initial.get(f.id);
        a.arrived=!score.some(b=>b.enter.some(e=>e.actor===f.id));
        a.node.hidden=a.hud.hidden=!a.arrived;
        units.set(f.id,a);
    }
    const actors=[...units.values()];
    let width=1,height=1,zoom=1;
    function resize() {
        width=Math.max(1,stage.clientWidth);
        height=Math.max(1,stage.clientHeight);
        const ratio=Math.min(window.devicePixelRatio || 1,1.8);
        canvas.width=Math.round(width*ratio);
        canvas.height=Math.round(height*ratio);
        context?.setTransform(ratio,0,0,ratio,0,0);
        const row=width*slots.step;
        // A 3-person melee on a short stage can fill the width almost exactly.
        // Reserve half a nameplate at either edge as the camera follows the cast.
        const labelWidth=Math.max(54,Math.min(186,(width-8)/(slots.span+1)-6,row-7));
        zoom=slots.span?Math.min(1,(width-labelWidth-10)/(slots.span*row)):1;
        const space=row*zoom;
        const maxHeight=Math.max(50,Math.min(height*.58,(height*.84-82)/1.15,432));
        const normal=Math.min(maxHeight,Math.max(65,space*1.25));
        for(const a of actors) {
            a.height=Math.min(maxHeight,normal*(a.type==='warden'?1.14:a.type==='wolf'?1.02:1));
            a.node.style.setProperty('--ac-unit',a.height+'px');
            a.hud.style.setProperty('--ac-unit',a.height+'px');
            a.hud.style.setProperty('--ac-name',labelWidth+'px');
        }
    }
    const observer=new ResizeObserver(resize);
    observer.observe(stage);resize();
    const world=(a,p)=>.5+(slots.at(p||a.place)-.5)*zoom;
    function face(a,x) {
        if(!a || !x)return;
        a.facing=Math.sign(x);
        a.face.style.transform='scaleX('+(a.facing*a.basis)+')';
    }
    function distances() {
        const pc=units.get('pc');
        for(const a of actors) {
            if(!a.arrived || a.defeated)continue;
            const x=a.place.x;
            const band=pc?.f.x!=null && a.f.x!=null?relation({x:{me:pc.place.x,here:x}},'me','here').band:a.f.band;
            const label=a.f.x!=null?'x '+(x>0?'+':'')+x:'';
            a.badge.textContent=a.hero?label:[band,label].filter(Boolean).join(' · ');
        }
    }
    const pc=units.get('pc');
    for(const a of actors) {
        const foe=a.f.side==='hostile'?pc:actors.find(b=>b.f.side==='hostile' && b.arrived);
        face(a,foe?world(foe)-world(a):a.facing);
    }
    let from,targets,path,impact=false,fall=false,step=0,crystal=null;
    function begin(b,clock) {
        const {e,pose}=b;
        impact=false;fall=false;step=0;crystal=null;
        from=units.get(e.actor);
        path=slots.trips.get(b);
        targets=b.hits.map(h=>units.get(h.target)).filter(Boolean);
        for(const a of actors) {
            a.node.classList.toggle('ac-current',a===from);
            a.hud.classList.toggle('ac-current',a===from);
            a.hud.classList.remove('ac-struck');
            a.number.textContent='';
            if(a!==from && !a.defeated)a.play('idle',clock,3300);
        }
        for(const entry of b.enter) {
            const a=units.get(entry.actor);
            if(a){a.arrived=true;a.node.hidden=a.hud.hidden=false;}
        }
        const sound=pose==='wave'?'wave':pose==='cast'?'cast':pose==='attack'?'strike':
            pose==='run'?'sprint':pose==='walk'?'step':null;
        if(sound)api.sfx?.(sound,{gain:.72});
        if(from) {
            if(path)face(from,slots.at(path.at(-1))-slots.at(path[0]));
            else if(targets[0])face(from,world(targets[0])-world(from));
            if(!from.defeated)from.play(pose,clock,e.kind==='attack'?pose==='attack'?1100:b.contact:b.duration);
            if(e.kind==='turn_hostile')from.node.dataset.team=from.hud.dataset.team='enemy';
        }
        if(e.kind==='end' && pc && !pc.defeated)pc.play(pose,clock,b.duration);
        distances();
    }
    function strike(b,clock) {
        impact=true;
        if(b.hits.length)api.sfx?.(b.hits.some(h=>h.absorbed)?'absorb':'hit');
        const {e}=b;
        if(from) {
            for(const change of [e.cost,e.restore]) {
                const pool=from.pools[change?.resource];
                if(pool && Number.isFinite(change.after))pool.value=change.after;
            }
            from.refresh();
        }
        for(const h of b.hits) {
            const a=units.get(h.target);
            if(!a)continue;
            a.hud.classList.add('ac-struck');
            const lost=Number.isFinite(h.before) && Number.isFinite(h.after)?h.before-h.after:null;
            const value=h.absorbed?lost:Number.isFinite(h.damage)?h.damage:lost;
            a.number.textContent=value==null?'':value===0?'0':'−'+value;
            if(h.absorbed)add(a.number,'small','ac-block',h.absorbed+' absorbiert');
            if(a.pools.hp && Number.isFinite(h.after))a.pools.hp.value=h.after;
            a.refresh();a.play('hit',clock,620);
        }
    }
    function down(b,clock) {
        fall=true;
        for(const h of b.hits) {
            const a=units.get(h.target);
            if(!a || !h.defeated)continue;
            a.defeated=true;
            a.node.classList.add('ac-fallen');
            a.hud.classList.add('ac-fallen');
            a.badge.textContent=h.dead?'Tot':'Besiegt';
            a.play('death',clock,1010);
        }
    }
    function draw(b,t,clock) {
        const progress=clamp(t/b.duration);
        const {e}=b;
        const contact=b.contact;
        if(!impact && t>=contact)strike(b,clock);
        if(impact && !fall && t>=contact+430)down(b,clock);
        if(path && from) {
            const n=clamp((progress-.03)/.90)*(path.length-1);
            const i=Math.min(Math.floor(n),path.length-2);
            const frac=path.length>2?n-i:ease(n-i);
            from.x=blend(world(from,path[i]),world(from,path[i+1]),reduced?Math.round(frac):frac);
            const index=Math.min(path.length-1,Math.floor(n+.001));
            if(index!==step){step=index;from.place=path[step];distances();}
        }
        const shown=actors.filter(a=>a.arrived);
        for(const a of shown)if(!path || a!==from)a.x=world(a);
        const xs=shown.map(a=>a.x);
        // Pan the ground together with the whole cast. Relative distances and
        // left/right orientation are preserved through every waypoint.
        const camera=xs.length ? .5-(Math.min(...xs)+Math.max(...xs))*.5 : 0;
        const shift=a=>(a.x+camera)*width;
        stage.style.setProperty('--ac-pan',camera*width+'px');
        for(const a of shown) {
            const scale=a.type==='wolf' ? .7 : 1;
            const feet=height*.87-(a.place.slot%2?Math.min(18,height*.032):0);
            const x=shift(a);
            const p=clamp((t-contact)/510);
            const hit=impact && targets.includes(a);
            const fallProgress=a.defeated?(hit?clamp((t-contact-430)/1010):1):0;
            const strikePose=a===from && e.kind==='attack' && b.pose==='attack';
            const lunge=strikePose && targets.length?Math.min(width*.064,Math.abs(shift(targets[0])-x)*.28)*Math.sin(Math.PI*clamp(t/(contact*1.86))):0;
            const knock=hit?Math.sin(p*Math.PI)*a.height*.079:0;
            const bob=path && a===from && !a.jointed?Math.abs(Math.sin(progress*(path.length>2?6:3)*Math.PI))*a.height*.036:0;
            const offset=reduced?0:a.facing*(lunge-knock);
            a.point={x:x+offset,y:feet-a.height*scale*.50,feet,height:a.height,facing:a.facing};
            if(a.type==='mage' && !a.jointed)a.point.crystal={x:x+a.facing*a.height*.224,y:feet-a.height*.84};
            a.node.style.transform=a.hud.style.transform=`translate3d(${x}px,${feet}px,0)`;
            a.body.style.transform=`translate(${offset}px,${reduced?0:-bob}px)`;
            a.node.style.zIndex=String(a===from?5:hit?4:a.defeated?1:2);
            if(!a.jointed && !reduced && a.defeated) {
                a.body.style.transform+=` rotate(${-a.facing*81*ease(fallProgress)}deg)`;
            }
            a.body.style.opacity=String(1-.66*fallProgress);
            if(e.kind==='enter' && b.enter.some(en=>en.actor===a.f.id))a.node.style.opacity=a.hud.style.opacity=String(reduced?1:clamp(progress*3));
            if(e.escaped && a===from)a.node.style.opacity=a.hud.style.opacity=String(reduced?0:1-clamp((progress-.4)*2));
            if(hit && !reduced) {
                const life=clamp((t-contact)/1380);
                const rise=Math.min(a.height*.24,64);
                a.number.style.transform=`translate(-50%,${-8-rise*Math.sqrt(life)}px) scale(${1+.18*Math.sin(Math.PI*clamp(life*5))})`;
                a.number.style.opacity=String(clamp((1-life)*4));
            }
            a.sync(clock);
        }
        if(!reduced && context) {
            context.clearRect(0,0,width,height);
            // In the mage rig the crystal is 77 local units above the grip.
            // Follow it throughout wind-up. Once launched the spell flies free.
            if(from?.grip && e.kind==='attack' && b.pose!=='attack' && t<contact) {
                if(!crystal || t<contact*.55) {
                    const matrix=from.grip.getScreenCTM();
                    if(matrix) {
                        const tip=new DOMPoint(0,-77).matrixTransform(matrix);
                        const box=stage.getBoundingClientRect();
                        crystal={x:tip.x-box.x,y:tip.y-box.y};
                    }
                }
                from.point.crystal=crystal;
            }
            paintBattle(context,b,t,from?.point,targets.map(a=>a.point).filter(Boolean),variant);
        }
    }
    return {begin,draw,remove:()=>{observer.disconnect();for(const a of actors)a.stop();stage.remove();}};
}
