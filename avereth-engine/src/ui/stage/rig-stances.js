import { posture } from './rig-form.js';

// Local drawing space, facing right. Grip angle is measured from vertical.
// The sole of a planted foot lies on the same baseline in every stance.
// Shortening a prop or narrowing the chest suggests turning out of plane.
export const feet=(rear,front,heel=0,lift=0,toe=0,rise=0)=>[rear,187-heel,lift,front,187-toe,rise];
export function cue(at,x,y,body,hx,hy,angle,fx,fy,look,cloth,stance,length=1,turn=1){
    const p=posture(at,x,y,body,hx,hy,angle,[fx,fy],look,cloth,stance);
    p.weaponScale=length;
    p.chestScale=turn;
    return p;
}
