import {playRig} from 'engine/ui/stage/rig.js';
import {recipeFor} from 'engine/ui/stage/combat-recipes.js';
import {paintBattle} from 'engine/ui/stage/combat-effects.js';
import {weaponAnchors} from 'engine/ui/stage/combat-contact.js';

let anim=[], frame, callback, timer, start, pauseAt, paused;
export function stop(){
    cancelAnimationFrame(frame); clearTimeout(timer);
    for(const a of anim)a.cancel();
    anim=[]; callback=null;
}
export function pause(flag){
    if(flag===paused)return;
    paused=flag;
    for(const a of anim)flag?a.pause():a.play();
    if(flag){pauseAt=performance.now();cancelAnimationFrame(frame)}
    else if(callback){start+=performance.now()-pauseAt;frame=requestAnimationFrame(callback)}
}
// Loop against a light mark. No rolls, turns, resources, target information or game state.
export function animate(hero,skill,rest){
    stop();
    paused=false;
    const stage=document.querySelector('.vista'),body=stage.querySelector('.actor');
    const paper=stage.querySelector('canvas'),ctx=paper.getContext('2d');
    const idle=()=>{anim=playRig(body,'idle',3100)};
    if(!skill){idle();pause(rest);return}
    const mark=stage.querySelector('.mark');
    const attack=!!skill.attack;
    const e={kind:attack?'attack':'skill',motion:skill.motion,skill:skill.id,band:skill.range?.band};
    const hits=attack?[{target:'mark'}]:[];
    const recipe=recipeFor(e,hero,hits),{contact,duration}=recipe;
    const beat={recipe,contact,duration,e,hits};
    const anchor=weaponAnchors(body);
    const dpr=Math.min(devicePixelRatio,2);
    function begin(){
        for(const a of anim)a.cancel();
        anim=playRig(body,recipe.pose,duration,recipe);
        start=performance.now();
    }
    const tick=now=>{
        if(!stage.isConnected||paused)return;
        const t=Math.max(0,now-start), box=paper.getBoundingClientRect();
        const w=Math.round(box.width*dpr),h=Math.round(box.height*dpr);
        if(paper.width!==w||paper.height!==h){paper.width=w;paper.height=h;ctx.setTransform(dpr,0,0,dpr,0,0)}
        ctx.clearRect(0,0,box.width,box.height);
        if(t>duration+950)begin();
        else if(t<duration){
            const r=body.getBoundingClientRect(),to=mark.getBoundingClientRect();
            const p=anchor(box)||{};
            const source={...p,x:r.x-box.x+r.width*.5,y:r.y-box.y+r.height*.54,height:r.height*.78,
                feet:r.bottom-box.y-r.height*.06,facing:1,crystal:['focus','staff'].includes(hero.weapon)?p.tip:p.grip};
            const target={id:'mark',x:to.x-box.x+to.width*.5,y:to.y-box.y+to.height*.5,
                height:to.height*2,feet:source.feet,facing:-1};
            paintBattle(ctx,beat,t,source,[target],'full');
        }
        frame=requestAnimationFrame(tick);
    };
    begin(); callback=tick; tick(start);pause(rest);
}
