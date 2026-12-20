import {receiptMarker} from './battlefield.js';
import {stature} from './cast-types.js';
import {idleEnsembleLimit} from './continuity.js';
import {glint} from './combat-aegis.js';
import {weaponAnchors,closeup} from './combat-contact.js';
import {playRig,rigStart} from './rig.js';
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
    node.dataset.continuity=f.id;
    node.dataset.team=f.id==='pc'?'pc':f.side==='hostile'?'enemy':'ally';
    // Keep numbers, HP and names above even the brightest part of a hit.
    const hud=add(host,'div','ac-heads');
    hud.dataset.team=node.dataset.team;
    const data=add(hud,'div','ac-vitals');
    add(data,'b','ac-name',f.label);
    const hp=add(data,'div','ac-health');
    const resources=add(data,'span','ac-reserves');
    const body=add(node,'div','ac-body'),face=add(body,'div','ac-facing');
    const {type,html}=battleArt(f,api,variant);
    face.innerHTML=html;
    face.setAttribute('aria-hidden','true');
    const grip=face.querySelector('[data-joint=crystal]');
    const floor=add(node,'span','ac-mark');
    const number=add(hud,'span','ac-number');
    const badge=add(hud,'span','ac-location');
    const hero=f.id==='pc';
    let animations=[],began=0,idle=false;
    function stop(){for(const a of animations)a.cancel();animations=[];}
    function play(move,t,duration,recipe) {
        if(idle && move==='idle')return;
        idle=move==='idle';
        const start=rigStart(animations);
        stop();
        if(api.motion!=='full')return;
        began=t;
        animations=playRig(face,move,duration,recipe,start);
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
    return {f,node,hud,face,body,floor,hp,number,badge,pools,refresh,play,sync,stop,hero,type,grip,anchors:weaponAnchors(face),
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
    const marker=receiptMarker(stage,result.field,reduced);
    for(const f of result.cast) {
        const a=actor(stage,f,api,variant);
        a.place=slots.initial.get(f.id);
        a.arrived=!score.some(b=>b.enter.some(e=>e.actor===f.id));
        a.node.hidden=a.hud.hidden=!a.arrived;
        units.set(f.id,a);
    }
    const actors=[...units.values()];
    let width,height,zoom=1,density;
    function resize() {
        const w=Math.max(1,stage.clientWidth),h=Math.max(1,stage.clientHeight);
        const ratio=Math.min(window.devicePixelRatio || 1,1.8);
        if(w===width && h===height && density===ratio)return;
        width=w;height=h;density=ratio;
        canvas.width=Math.round(width*ratio);
        canvas.height=Math.round(height*ratio);
        context?.setTransform(ratio,0,0,ratio,0,0);
        const row=width*slots.step;
        // Reserve room for tails, capes and the lifted crystal. At close
        // range the staff must have a clear flight path in front of it.
        const margin=actors.length===2?Math.min(width*.205,Math.max(108,height*.42)):
            Math.min(width*.127,Math.max(66,height*.31));
        zoom=slots.span?Math.min(1,(width-2*margin)/(slots.span*row)):1;
        const space=row*zoom;
        const labelWidth=Math.max(54,Math.min(186,space-6,margin*2-6));
        const maxHeight=Math.max(50,Math.min(height*.545,(height*.84-82)/1.15,432));
        const normal=Math.min(maxHeight,Math.max(65,actors.length===2?width*.32:space*1.52));
        for(const a of actors) {
            a.labelWidth=labelWidth;
            a.height=Math.min(maxHeight,normal*(['warden','queen','chief','lord','shaman'].includes(a.type)?1.17:a.type==='wolf'?.95:1));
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
        a.face.style.transform='scaleX('+(a.facing)+')';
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
    let launch,trace,from,targets,path,release=false,impact=false,fall=false,step=0,crystal=null;
    function begin(b,clock) {
        const {e,pose}=b;
        impact=false;release=false;fall=false;step=0;crystal=null;
        launch=null;trace=[];
        from=units.get(e.actor);
        path=slots.trips.get(b);
        targets=b.hits.map(h=>units.get(h.target)).filter(Boolean);
        for(const entry of b.enter) {
            const a=units.get(entry.actor);
            if(a){a.arrived=true;a.node.hidden=a.hud.hidden=false;}
        }
        for(const a of actors) {
            if(!a.arrived)continue;
            a.node.classList.toggle('ac-current',a===from);
            a.hud.classList.toggle('ac-current',a===from);
            a.hud.classList.remove('ac-struck');
            a.number.textContent='';
            delete a.number.dataset.critical;
            // Large ensembles keep a grounded quiet stance outside the beat.
            // Every booked actor, hit and fall still receives its full track.
            if(a!==from && !a.defeated){
                if(actors.length>idleEnsembleLimit)a.stop();
                else a.play('idle',clock,3300);
            }
        }
        if(b.recipe.fx==='bow' && targets.length)api.sfx?.('nock',{gain:.61});
        if(b.recipe.charge)api.sfx?.(b.recipe.charge,{gain:.64});
        if(from) {
            if(path)face(from,slots.at(path.at(-1))-slots.at(path[0]));
            else if(targets[0])face(from,world(targets[0])-world(from));
            if(!from.defeated)from.play(b.recipe.pose,clock,b.duration,b.recipe);
            if(e.kind==='turn_hostile')from.node.dataset.team=from.hud.dataset.team='enemy';
        }
        if(e.kind==='end' && pc && !pc.defeated)pc.play(pose,clock,b.duration);
        distances();
    }
    function strike(b,clock) {
        impact=true;
        if(b.recipe.impact)api.sfx?.(b.recipe.impact);
        const {e}=b;
        if(from) {
            for(const change of [e.cost,e.bonusCost,e.restore,...(e.recovery || [])]) {
                const pool=from.pools[change?.resource];
                if(pool && Number.isFinite(change.after))pool.value=change.after;
            }
            if((e.shimmer || e.link?.mode==='ward') && from.hero)glint(from.face,api.motion);
            if(e.kind==='steal' && from.pools.hp && Number.isFinite(e.after)) {
                from.pools.hp.value=e.after;
                add(from.number,'small','ac-aid','+'+e.healed+' HP');
            }
            const beneficiary=e.protection && units.get(e.target);
            if(beneficiary)add(beneficiary.number,'small','ac-aid','+'+e.protection.value+(e.protection.family==='ward'?' ward':' DEF'));
            from.refresh();
        }
        for(const h of b.hits) {
            const a=units.get(h.target);
            if(!a)continue;
            a.hud.classList.add('ac-struck');
            const lost=Number.isFinite(h.before) && Number.isFinite(h.after)?h.before-h.after:null;
            const value=h.absorbed?lost:Number.isFinite(h.damage)?h.damage:lost;
            a.number.textContent=value==null?'':value===0?'0':'−'+value;
            if(e.link?.mode==='pierce')add(a.number,'small','ac-block','Linked Pierce');
            if(h.absorbed)add(a.number,'small','ac-block',h.absorbed+' absorbed');
            if(a.pools.hp && Number.isFinite(h.after))a.pools.hp.value=h.after;
            a.refresh();a.play(h.absorbed && !lost?'block':h.critical?'stagger':'hit',clock,h.defeated?640:875,
                from?.type==='skeleton' && !from.f.weapon && b.recipe.fx==='strike' ? {variant:b.recipe.variant || 'rake'}:undefined);
            if(h.critical){
                a.number.dataset.critical='true';
                add(a.number,'small','ac-block',h.regularCritical?'Critical':'Critical · Ambush');
            }
        }
    }
    function down(b,clock) {
        fall=true;
        if(b.hits.some(h=>h.defeated))api.sfx?.('fall',{gain:.55});
        for(const h of b.hits) {
            const a=units.get(h.target);
            if(!a || !h.defeated)continue;
            a.defeated=true;
            a.node.classList.add('ac-fallen');
            a.hud.classList.add('ac-fallen');
            a.badge.textContent=h.dead?'Tot':'Defeated';
            a.play('death',clock,1410);
        }
    }
    function draw(b,t,clock) {
        const progress=clamp(t/b.duration);
        const {e}=b;
        const contact=b.contact;
        if(!release && t>=b.recipe.windup){
            if(b.recipe.sound)api.sfx?.(b.recipe.sound,{gain:.78,pan:from?world(from)-.5:0});
            release=true;
        }
        if(!impact && t>=contact)strike(b,clock);
        if(impact && !fall && t>=contact+430)down(b,clock);
        if(path && from) {
            const cycle=b.recipe.pose==='blink'?Number(t>=b.recipe.windup+.5*(contact-b.recipe.windup)):
                b.recipe.pose==='dodge'?ease(clamp((t-b.recipe.windup*.5)/contact)):clamp((progress-.03)/.90);
            const n=cycle*(path.length-1);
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
        // Compress empty distance for two opponents. They share the same
        // camera throughout the approach, including a mage casting in melee.
        const spread=shown.length===2?Math.abs(xs[0]-xs[1]):0;
        const closest=slots.step*zoom;
        const near=spread && spread>=closest && closest<.395 && slots.span>1 ?
            blend(.395,closest*slots.span,clamp((spread/closest-1)/(slots.span-1))) : spread;
        const shift=a=>(.5+(a.x+camera-.5)*(spread?near/spread:1))*width;
        if (marker) {
            const x=.5+(slots.atEdge(result.field.edge)-.5)*zoom;
            marker(b,t,Math.min(width-38,Math.max(38,shift({x}))));
        }
        const pair=!reduced && closeup(b,t,from,targets,shift);
        stage.style.setProperty('--ac-pan',camera*width+'px');
        for(const a of shown) {
            const scale=stature(a.type);
            const feet=height*.87-(a.place.slot%2?Math.min(18,height*.032):0);
            const x=shift(a);
            const p=clamp((t-contact)/510);
            const hit=impact && targets.includes(a);
            const fallProgress=a.defeated?(hit?clamp((t-contact-430)/1410):1):0;
            const strikePose=a===from && e.kind==='attack' && !b.recipe.projectile;
            const focus=pair && pair(a);
            const lunge=!pair && strikePose && targets.length?Math.min(width*(b.recipe.pose==='lunge'?.11:.056),Math.abs(shift(targets[0])-x)*.28)*Math.sin(Math.PI*clamp(t/(contact*1.86))):0;
            const blow=hit && b.hits.find(h=>h.target===a.f.id);
            const blocked=blow?.absorbed && blow.before===blow.after;
            const recoil=blocked ? .027 : blow?.critical ? .115 : .079;
            const knock=hit?Math.sin(p*Math.PI)*a.height*recoil:0;
            const offset=reduced?0:a.facing*(lunge-knock)+(focus?.dx || 0);
            a.point={id:a.f.id,type:a.type,x:x+offset,y:feet-a.height*scale*.50+(focus?.dy || 0),feet,height:a.height,facing:a.facing};
            const track=focus?.track || 0;
            a.hud.style.transform=`translate3d(${x+(focus?.titles || 0)}px,${feet}px,0)`;
            a.node.style.transform=`translate3d(${x+track}px,${feet}px,0)`;
            a.body.style.transform=`translate(${offset-track}px,${reduced?0:(focus?.dy || 0)}px)`;
            a.node.style.zIndex=String(a===from?5:hit?4:a.defeated?1:2);
            a.hud.style.opacity=String(focus?.caption ?? 1);
            a.floor.style.visibility=focus?.caption===0?"hidden":"visible";
            a.body.style.opacity=String((1-.66*fallProgress)*(focus?.opacity ?? 1));
            if(path && a===from && b.recipe.pose==='blink' && !reduced)
                a.body.style.opacity=String(1-clamp(Math.sin(Math.PI*clamp((t-b.recipe.windup)/(contact-b.recipe.windup)))*1.6));
            if(e.kind==='enter' && !api.framing?.has(a.f.id) && b.enter.some(en=>en.actor===a.f.id))a.node.style.opacity=a.hud.style.opacity=String(reduced?1:clamp(progress*3));
            if(e.escaped && a===from)a.node.style.opacity=a.hud.style.opacity=String(reduced?0:1-clamp((progress-.4)*2));
            const helped=impact && (e.kind==='steal' && from===a || e.protection && e.target===a.f.id);
            if((hit || helped) && !reduced) {
                const life=clamp((t-contact)/1380);
                const rise=Math.min(a.height*.24,64);
                a.number.style.transform=`translate(-50%,${-8-rise*Math.sqrt(life)}px) scale(${1+.18*Math.sin(Math.PI*clamp(life*5))})`;
                a.number.style.opacity=String(clamp((1-life)*4));
            }
            a.sync(clock);
        }
        if(!reduced && context) {
            context.clearRect(0,0,width,height);
            // Follow the moving focus until launch. Keep the point in local
            // stage coordinates after the hand starts to lower.
            if(from?.grip && b.recipe.projectile) {
                if(!crystal || t<b.recipe.windup || !crystal.fixed) {
                    const fixed=t>=b.recipe.windup;
                    // Sample the exact release pose even on a slow frame or at 3×.
                    if(fixed)from.sync(clock-t+b.recipe.windup);
                    const matrix=from.grip.getScreenCTM();
                    if(matrix){
                        const box=stage.getBoundingClientRect();
                        crystal={x:matrix.e-box.x,y:matrix.f-box.y,fixed};
                    }
                    if(fixed)from.sync(clock);
                }
                from.point.crystal=crystal;
            }
            if(from && !from.grip && (e.kind==='attack' || e.kind==='skill')){
                const box=stage.getBoundingClientRect();
                const {windup,projectile}=b.recipe;
                if(projectile && !launch && t>=windup) {
                    from.sync(clock-t+windup);
                    launch=from.anchors(box)?.launch;
                    from.sync(clock);
                }
                const current=from.anchors(box);
                if(current){
                    const {tip,grip}=current;
                    if(!projectile && t>=windup && t<=contact+120){
                        trace.push({tip,grip});
                        if(trace.length>8)trace.shift();
                    }
                    Object.assign(from.point,{tip,grip,launch:launch || current.launch,trace});
                }
            }
            paintBattle(context,b,t,from?.point,targets.map(a=>a.point).filter(Boolean),variant,shown.filter(a=>!a.defeated || targets.includes(a)).map(a=>a.point));
        }
    }
    return {begin,draw,remove:()=>{observer.disconnect();for(const a of actors)a.stop();stage.remove();}};
}
