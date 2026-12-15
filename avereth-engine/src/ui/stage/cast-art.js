import { jointTransform } from './rig-arms.js';
import { group, place } from './cast-palette.js';
import { bipeds } from './cast-figures.js';
import { grotto } from './cast-grotto.js';
import { rest } from './rig-form.js';

// All silhouettes share the same 196 baseline. Scale around that line, so
// posture and stature differ without lifting shorter actors off the floor.
const sizes={
    goblin:[.86,.76],scout:[.82,.73],warband:[.93,.84],shaman:[.97,.91],brute:[1.1,.89],
    chief:[1.08,.94],ogre:[1.16,.96],ghast:[.88,.94],lord:[1.05,.91],
    beetle:[.72,.72],queen:[1.03,1.03],slime:[.86,.86],wisp:[1,1],
};
export const castPose=rest;

export function castBody(type,weapon,p=castPose(type,weapon)) {
    const [sx,sy]=sizes[type]||[1,1];
    const j=(name,x,y,art)=>place(x,y,
        `<g data-joint="${name}" transform="${jointTransform(p,name)}">${art}</g>`);
    const body=grotto(j,type)||bipeds(j,type,weapon);
    return group(`translate(80 196) scale(${sx} ${sy}) translate(-80 -196)`,j('root',0,0,body));
}
export function castMini(type,weapon) {
    return `<svg class="avs-mini" viewBox="0 0 160 200" width="100%" height="100%" aria-hidden="true" focusable="false" stroke-linecap="round" stroke-linejoin="round" style="overflow:visible">${group('translate(160 0) scale(-1 1)',castBody(type,weapon))}</svg>`;
}
