import {playRig} from '../rig.js';
import {recipeFor} from '../combat-recipes.js';
import {paintBattle} from '../combat-effects.js';
import {weaponAnchors} from '../combat-contact.js';
import {stageClock} from '../animation-clock.js';

// Loop against a light mark. No rolls, turns, resources, target information or game state.
export function animate(root,hero,skill,rest){
    let anim=[],frame,start,pauseAt,paused=false;
    const stage=root.querySelector('.vista'),body=root.querySelector('.actor');
    function stop(){
        paused=true;
        if(frame!=null)stageClock.cancel(frame);
        for(const a of anim)a.cancel();
    }
    function pause(flag){
        if(flag===paused)return;
        paused=flag;
        for(const a of anim)flag?a.pause():a.play();
        if(!skill)return;
        if(flag){pauseAt=performance.now();stageClock.cancel(frame)}
        else {start+=performance.now()-pauseAt;frame=stageClock.request(tick)}
    }
    if(!skill){
        anim=playRig(body,'idle',stage?3100:3400);
        pause(rest);
        return {stop,pause};
    }
    const paper=stage.querySelector('canvas'),ctx=paper.getContext('2d');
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
    let painted=false;
    function tick(now){
        if(!stage.isConnected||paused)return;
        frame=stageClock.request(tick);
        const t=Math.max(0,now-start);
        // The pause between two practice swings needs neither layout nor paint.
        if(t>=duration){
            if(painted){ctx.clearRect(0,0,paper.width/dpr,paper.height/dpr);painted=false}
            if(t>duration+950)begin();
            return;
        }
        const box=paper.getBoundingClientRect();
        const w=Math.round(box.width*dpr),h=Math.round(box.height*dpr);
        if(paper.width!==w||paper.height!==h){paper.width=w;paper.height=h}
        ctx.setTransform(dpr,0,0,dpr,0,0);
        ctx.clearRect(0,0,box.width,box.height);
        const r=body.getBoundingClientRect(),to=mark.getBoundingClientRect();
        const p=anchor(box)||{};
        const source={...p,x:r.x-box.x+r.width*.5,y:r.y-box.y+r.height*.54,height:r.height*.78,
            feet:r.bottom-box.y-r.height*.06,facing:1,crystal:['focus','staff'].includes(hero.weapon)?p.tip:p.grip};
        const target={id:'mark',x:to.x-box.x+to.width*.5,y:to.y-box.y+to.height*.5,
            height:to.height*2,feet:source.feet,facing:-1};
        paintBattle(ctx,beat,t,source,[target],'full');
        painted=true;
    }
    begin();tick(start);pause(rest);
    return {stop,pause};
}
