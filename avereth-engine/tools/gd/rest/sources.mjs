// Shadow of a knowledge gate. Evidence is stipulated, never parsed from prose.
import {writeFileSync} from 'node:fs';
import assert from 'node:assert/strict';
import {begin,sites} from '../bench/hunt/game.mjs';
import {occurs,clue} from '../bench/hunt/trail.mjs';
import {c} from '../bench/craft/game.mjs';
import {populationByKey,populationsOf,takeOver} from '../../../src/v4/population.js';
import {canExplore} from '../../../src/v4/atlas_access.js';
import {localQuarry} from '../../../src/v4/quarry.js';
const out=[];
for(const site of sites){
    const w=begin(site,1,'shield'),{s,p}=w;
    const at=s.scene.at,atlas=s.places[at].atlas;
    const seed=Array.from({length:1024},(_,i)=>i+1).find(n=>occurs(n,atlas,p.species));
    s.rng.seed=seed;
    const before=JSON.stringify(s);
    assert.ok(populationByKey(s,p.key)&&localQuarry(s,c,p)&&canExplore(s,c,at));
    assert.equal(takeOver(s,at,{species:p.species,anchor:p.anchor},c).population.key,p.key);
    assert.equal(clue(s,c,p.key),null);
    const evidence={area:at,pop:p.key,kind:'sight',source:'record',adult:true,visible:true,current:true};
    const tests={
        sight:{},track:{kind:'trace'},report:{kind:'report',witness:true},
        stale:{current:false},unseen:{visible:false},young:{adult:false},other:{area:'elsewhere'},
        forged:{source:'words'},unverified:{kind:'report'},catalog:{kind:'atlas'},sameName:{pop:'foreign#'+p.species},
    };
    for(const [name,changes] of Object.entries(tests)){
        const e={...evidence,...changes};
        const supported=e.source==='record'&&e.visible&&e.current&&e.adult&&e.area===at&&
            populationsOf(s,at).filter(x=>x.key===e.pop&&x.key===p.key).length===1;
        const direct=supported&&['sight','trace'].includes(e.kind);
        const indirect=supported&&e.kind==='report'&&e.witness===true;
        const result=direct?'trail':indirect?'lead':'none';
        assert.equal(result,['sight','track'].includes(name)?'trail':name==='report'?'lead':'none');
        out.push({site:site[0],seed,name,result});
    }
    assert.equal(JSON.stringify(s),before);
}
writeFileSync(new URL('sources.json',import.meta.url),JSON.stringify(out,null,2)+'\n');
console.log(out.length,'policy cases');
