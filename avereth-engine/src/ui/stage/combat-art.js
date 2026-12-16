import {motifIndex,art} from './figures.js';
import {rig,rigType} from './rig.js';

// Stage, targeting and playback use one design. All segmented figures look
// right. The hand-painted bestiary and the fallback creature art look left.
export function battleArt(f,api) {
    const type=rigType(f);
    const jointed=!!f.resident || !['unknown','traveller'].includes(type);
    const motif=jointed?-1:motifIndex(f.kind==='pc'?{...f,label:f.role || f.label}:f);
    const basis=['monster','creature'].includes(f.kind) && !jointed?-1:1;
    const foot=motif===6 ? .153 : motif===5 ? .063 : motif>=0 && motif<4 ? .029 : 0;
    return {type,jointed,basis,foot,html:jointed?rig(f.kind==='pc' && api?.look?{...f,look:api.look}:f):art(f)};
}
