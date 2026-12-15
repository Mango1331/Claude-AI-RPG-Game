import {motifIndex} from './figures.js';
import {rig,rigType} from './rig.js';

// The actor SVGs face right. Painted opponents already look left in the
// source atlas, and some cells have generous transparent space below them.
export function battleArt(f,api,variant=api.battle) {
    const type=rigType(f);
    const jointed=variant==='actor' && !(type==='ranger' && ['creature','monster'].includes(f.kind)) && !['unknown','traveller'].includes(type);
    const motif=jointed?-1:motifIndex(f.kind==='pc'?{...f,label:f.role || f.label}:f);
    const basis=f.kind==='monster' && !jointed?-1:1;
    const foot=motif===6 ? .153 : motif===5 ? .063 : motif>=0 && motif<4 ? .029 : 0;
    return {type,jointed,basis,foot,html:jointed?rig(f):api.art(f)};
}
