import { group, place } from './cast-palette.js';
import { bipeds } from './cast-figures.js';
import { grotto } from './cast-grotto.js';
import { poses } from './rig-motion.js';

// All silhouettes share the same 196 baseline. Scale around that line, so
// posture and stature differ without lifting shorter actors off the floor.
const sizes={
    goblin:[.86,.76],scout:[.82,.73],warband:[.93,.84],shaman:[.97,.91],brute:[1.1,.89],
    chief:[1.08,.94],ogre:[1.16,.96],ghast:[.88,.94],lord:[1.05,.91],
    beetle:[.72,.72,133],queen:[1.03,1.03,133],slime:[.86,.86,162],wisp:[1,1,112],
};
export function castPose(type,weapon) {
    const y=sizes[type]?.[2];
    if(y)return {x:80,y};
    const p=poses(weapon==='bow'?'ranger':weapon==='staff'||weapon==='focus'?'mage':'skeleton','rest')[0];
    // A lookout peers forward under its hood. The dead reach with their
    // far hand, while the chief leads with the weight of his shoulder.
    const lean=({scout:15,warband:7,brute:9,ogre:8,ghast:21,ghoul:17,lord:8,chief:4,shaman:-3,gravekeeper:7})[type]||0;
    p.chest=p.body=lean;
    p.head=-lean*.78;
    p.cape=-lean*.7;
    p.skirt=-lean;
    p.arm-=lean;
    p.farArm-=lean;
    if(!weapon) {
        p.hand-=45;
        p.elbow+=29;
        p.farArm-=24;
        p.farHand+=17;
    }else{
        p.farArm+=13;
        p.farElbow+=24;
        p.hand+=lean*.75;
        p.arm-=7;
    }
    if(weapon==='axe'||weapon==='spear')p.hand-=5;
    return p;
}

export function castBody(type,weapon,p=castPose(type,weapon)) {
    const [sx,sy]=sizes[type]||[1,1];
    const j=(name,x,y,art)=>place(x,y,
        `<g data-joint="${name}" transform="${name==='root'?`translate(${p.x} ${p.y}) `:''}rotate(${p[name]||0})">${art}</g>`);
    const body=grotto(j,type)||bipeds(j,type,weapon);
    return group(`translate(80 196) scale(${sx} ${sy}) translate(-80 -196)`,j('root',0,0,body));
}
export function castMini(type,weapon) {
    return `<svg class="avs-mini" viewBox="0 0 160 200" width="100%" height="100%" aria-hidden="true" focusable="false" stroke-linecap="round" stroke-linejoin="round" style="overflow:visible">${group('translate(160 0) scale(-1 1)',castBody(type,weapon))}</svg>`;
}
