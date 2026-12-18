import {ways} from '../../../src/v4/routes.js';
import {rankOf} from '../../../src/derived.js';
import {scaleCreature} from '../../../src/npcgen.js';

// Hypotheses, NOT content. Traverse only the inherited surface set.
// Reference terrain for the three land columns is highway.
export const profiles = {
    foot:    {column:'foot'},
    horse:   {column:'horse', anchor:'horse'},
    coach:   {column:'coach', anchor:'horse'},
    deer:    {column:'horse', anchor:'deer', base:8},
    beast:   {column:'horse', anchor:'armored_beast', base:7},
    magic:   {column:'horse', anchor:'spirit', base:13},
    ferry:   {network:'water', base:6},
    ship:    {network:'water', base:12},
    flight:  {network:'air', base:22, anchor:'raptor'},
};

export function positive(n, key) {
    if (!Number.isFinite(n) || n <= 0) throw Error('Expected positive ' + key);
    return n;
}
export function integer(n, key, min=0) {
    if (!Number.isSafeInteger(n) || n < min) throw Error('Invalid ' + key);
    return n;
}
export function factor(value, reference) {
    const ratio = positive(value,'attribute') / positive(reference,'reference');
    return 1 + .4 * (ratio - 1) / (ratio + 1);
}

function animal(c, anchorId, {level=1, variation=null, init}={}) {
    const a = c.monsters.anchors.find(x => x.id === anchorId);
    if (!a || ![null,'strong'].includes(variation)) throw Error('Unknown creature or variation');
    const fixed = scaleCreature(a, integer(level,'animal level',1), 'normal', c, variation);
    // Compress rank growth by comparing to the same body plan at the same
    // level. A supplied init models a fixed individual, never a combat roll.
    const reference = scaleCreature(a,level,'normal',c).init;
    return {anchor:anchorId, level, rank:fixed.rank, variation, init:init ?? fixed.init,
        reference, factor:factor(init ?? fixed.init,reference)};
}

export function resolve(c, {mode='foot', pc={}, animals, baseKph}) {
    if (!Object.hasOwn(profiles,mode)) throw Error('Unknown mode ' + mode);
    const {column,network='land',anchor,base} = profiles[mode];
    const {level=1,agi=c.rules.human_baseline.AGI} = pc;
    const rank = rankOf(integer(level,'level',1), c);
    if (pc.rank != null && pc.rank !== rank) throw Error('Rank conflicts with level');
    const walk = factor(agi,c.rules.human_baseline.AGI);
    if (animals != null && (!anchor || !Array.isArray(animals) || !animals.length ||
        (mode !== 'coach' && animals.length !== 1))) throw Error('Invalid animals for mode');
    const team = anchor ? (animals ?? [{}]).map(a => animal(c,anchor,a)) : [];
    const multiplier = mode === 'foot' ? walk : team.length ? Math.min(...team.map(a=>a.factor)) : 1;
    const kph = positive(baseKph ?? base ?? ways.highway[column], 'baseKph');
    const walking = {}, speeds = {};
    for (const [type,row] of Object.entries(ways)) {
        walking[type] = row.foot * walk * (mode === 'foot' ? kph/ways.highway.foot : 1);
        if (column && row[column]) speeds[type] = row[column] / ways.highway[column] * kph * multiplier;
    }
    if (network !== 'land') speeds[mode] = kph * multiplier;
    return {mode,network,pc:{level,rank,agi},team,baseKph:kph,multiplier,speeds,walking,canWalk:mode==='foot'};
}
