// Confirm a single first decision with both continuations and deployments pre-specified.
import {load} from '../../sim/combat.mjs';
import {make} from './ufer.mjs';
import {simulate} from './vergleich.mjs';
import {turn} from './feld.mjs';
import {orderedPhase} from '../../../src/combat.js';
import assert from 'node:assert/strict';
const c=await load(), cases=process.argv.slice(2);
const combos={bow:'ranger.power_shot',book:'mage.flame_lance',staff:'mage.arcane_bolt'};
function open(skill,way) {
    const shot={kind:'attack',target:'foe0',skill};
    const step={kind:'move',dir:'closer',target:'foe0'};
    return {phase:way==='before'?[step,shot]:[shot,step]};
}
const rows=[];
for(const [hero,skill] of Object.entries(combos)) for(const mode of ['plain','load','pair'])
for(const continuation of ['routine','spare']) for(const quality of ['common','fine']) {
    const build=['steg','zoll','furt'].map(site=>[site,make(c,site,hero,quality)]);
    for(let seed=33100;seed<33132;seed++) for(const [site,create] of build) {
        const key=[site,hero,quality,mode,continuation,seed].join('/');
        if (cases.length && !cases.includes(key)) continue;
        const row={key}, ctx=create(seed,mode); turn(ctx,null);
        for (const way of ['before','after']) {
            const first=open(skill,way);
            assert.ok(!orderedPhase(ctx,first.phase,{preview:true}).illegal);
            const trace=cases.length?[]:null;
            const r=simulate(create(seed,mode),continuation,trace,first);
            if(trace) console.log(way,key,JSON.stringify(trace));
            for (const stat of ['win','delivered','hp','round','sta','mp','arrows']) row[way+'_'+stat]=r[stat];
        }
        rows.push(row);
    }
}
if(!cases.length) {
    console.log(Object.keys(rows[0]).join(','));
    for(const row of rows) console.log(Object.values(row).join(','));
}
