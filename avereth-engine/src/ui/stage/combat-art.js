import {rig,rigType} from './rig.js';

// Selection, tableau and playback share a right-facing drawing and baseline.
export function battleArt(f,api) {
    return {type:rigType(f),jointed:true,basis:1,html:rig(f.kind==='pc' && api?.look?{...f,look:api.look}:f)};
}
