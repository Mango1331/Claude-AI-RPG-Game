import {faunaMotion} from './rig-fauna.js';
import {anatomy} from './cast-types.js';
import {accent} from './rig-accents.js';
import { everyday } from './rig-life.js';
import { rest, limb } from './rig-form.js';
import { steps, collapse, gestures } from './rig-step.js';
import { fist, spell } from './rig-cues.js';
import { rogue } from './rig-rogue.js';
import { gestureVariants } from './rig-martial.js';
import { warrior } from './rig-warrior.js';
import { braceSpear, holdBook } from './rig-carry.js';
import { bowDraw } from './rig-bow.js';
import { evade, boneSwipe, boneRecoil } from './rig-evade.js';
import { other } from './rig-animals.js';

const walking=action=>['walk','run','sneak'].includes(action);
const clawed=type=>['ghoul','ghast','lord'].includes(type);
const basic=weapon=>({
    knife:'cut',sword:'slash',spear:'thrust',axe:'heavy',club:'heavy',bow:'bow',staff:'spark',focus:'spark'
})[weapon]||'fist';

function breathing(p,type,ready){
    const lurch=clawed(type)?2.4:type==='warden'?1.4:1;
    const breath=(at,lift,sway,look,wind)=>{
        const body=p.body+sway;
        const f={...p,at,y:p.y-lift,x:p.x+sway,body,chest:body,head:p.head+look-.7*sway,
            arm:p.arm+.8*lift,elbow:p.elbow-1.6*lift,hand:p.hand-sway,
            farArm:p.farArm-2*lift,farElbow:p.farElbow+lift,farHand:p.farHand+lift,
            cape:p.cape+wind,scarf:p.scarf+2*wind,plume:p.plume+wind-look,hair:p.hair+wind,
            crystal:wind*2,jaw:lurch*lift};
        if(ready){
            // Lower the centre before shifting weight, keep both heels planted.
            const weight=Math.sin(Math.PI*at)**2;
            f.y+=4*weight;f.x+=3*weight;f.head-=4*weight;
            f.arm+=9*weight;f.elbow-=17*weight;f.hand+=8*weight;
            f.farArm-=13*weight;f.farElbow+=6*weight;
        }
        limb(f,'root','hip','knee','foot',-10,0,48,187,0,42,-1);
        limb(f,'root','farHip','farKnee','farFoot',9,0,110,187,0,42,-1);
        return f;
    };
    return [p,breath(.25,1.45,-1,-3,3),breath(.43,2,0,-2,5),breath(.69,-.8,1,2,-1),{...p,at:1}];
}

function twoLegs(type,action,weapon,recipe) {
    const start=rest(type,weapon);
    if(action==='rest')return [start];
    if(action==='idle')return breathing(start,type,recipe.ready);
    if(action==='death')return [start,...collapse(weapon)];
    if(walking(action))return steps(type,action,weapon,start,recipe.loop,recipe.variant);
    const ordinary=action==='attack'||action==='strike';
    const bone=ordinary && !weapon && ['skeleton','bones','gravekeeper'].includes(type);
    if(ordinary && !bone)action=basic(weapon);
    if(action==='bow')return [start,...bowDraw(recipe.variant),{...start,at:1}];
    if(action==='evade')action='sidestep';
    const family=gestureVariants[bone?'strike':action];
    const variant=recipe.variant==='blind'?'bound':family && !Object.hasOwn(family,recipe.variant) ? Object.keys(family)[0] : recipe.variant;
    const moves=accent(recipe.variant) || (bone ? boneSwipe(variant) : action==='dodge'||action==='sidestep' ? evade(variant,weapon) :
        everyday(action) || (action==='hit' && boneRecoil(variant,weapon)) || spell(action)||warrior(action,variant)||
        rogue(action,variant)||(action==='fist' && fist())||gestures(action,weapon));
    if(!moves)return breathing(start,type);
    // A larger body transfers more weight into the same local stroke.
    const weight=['chief','brute','ogre','warden'].includes(type)?1.28:1;
    const claws=clawed(type)&&action==='fist';
    for(const p of moves){
        const drive=Math.sin(p.at*Math.PI);
        if(recipe.variant==='fold'){
            p.head-=14*drive;
            p.scarf+=34*drive;
            p.farArm-=39*drive;
            p.chestScale=1-.32*drive;
        }
        if(!recipe.book && weapon==='focus' && ['spark','bolt','stone','wave','flame','ward','focus','blink'].includes(action)){
            // A short crystal focus tilts into the cast.
            p.hand-=drive*(action==='wave'?38:24);
            p.farArm-=drive*25;
            p.farElbow+=drive*15;
            p.head+=drive*9;
        }
        p.body*=weight;
        p.chest=p.body;
        p.cape*=weight;
        // At deep crouches fold the loose hem back over the rear leg.
        // Leave plate armour and the original spell cues alone.
        if((type==='rogue'||type==='mage') && p.y>132)p.skirt+=(p.y-132)*1.76;
        if(claws) {
            p.head+=8*drive;
            p.jaw=22*drive;
            p.arm+=p.at<.5?-26:8;
            p.elbow+=13*drive;
        }
        if(['shaman','chief','ogre','brute'].includes(type))p.jaw+=10*drive;
        if(weapon==='staff'||weapon==='focus')p.crystal=7*drive;
        if(action==='thrust'&&weapon==='spear'&&variant==='straight')braceSpear(p);
    }
    return [start,...moves,{...start,at:1}];
}

export function poses(type,action,weapon,recipe={}) {
    const family=anatomy(type);
    const samples=family==='human'||family==='biped'?twoLegs(type,action,weapon,recipe):
        family==='grotto'?other(type,action,recipe.loop):faunaMotion(type,action,recipe);
    if(recipe.book)for(const p of samples)holdBook(p,recipe.book,action,recipe.loop);
    if(recipe.grade){
        const force=recipe.grade==='boss'?1.5:1;
        for(const p of samples){
            const wave=p.at===1?0:Math.sin(p.at*2*Math.PI);
            p.crest=force*(action==='death'?p.at*29:(action==='idle'?4:12)*wave);
            if(action==='idle')p.head-=force*3*wave;
        }
    }
    // Only the performing actor is retimed. A hit or fall belongs to its
    // own reaction clock even if a caller forwards the attack recipe.
    if(Number.isFinite(recipe.peak) && recipe.peak>0 && recipe.peak<1 &&
        !walking(action) && !['death','hit','stagger','idle'].includes(action)){
        for(const p of samples)
            p.at=p.at<=.5 ? p.at*2*recipe.peak : recipe.peak+(p.at-.5)*2*(1-recipe.peak);
    }
    return samples;
}
