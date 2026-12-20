// GD3 B. A read-only local clue and one optional quarry resolution at the
// existing search/contact boundary. No new roll, notebook or spawn timer.
import {hash32,slug} from '../../../../src/util.js';
import {truth} from '../../../../src/knowledge.js';
import {populationByKey,populationOf} from '../../../../src/v4/population.js';
import {canExplore} from '../../../../src/v4/atlas_access.js';
import {atlasPlaces} from '../../../../src/v4/geography.js';
import {localQuarry,findIndividual} from '../../../../src/v4/quarry.js';
import {searchSought} from '../../../../src/v4/pulse.js';
import {materialise} from '../../../../src/engine.js';

export const occurs=(seed,atlas,species)=>
    parseInt(hash32([seed,'single',atlas,species].join('|')),16)<2**29;
const member=(s,p,e)=>populationOf(s,e)?.key===p.key && e.life_stage!=='young';
const identity=(s,p)=>'mon.gd.'+s.places[p.area].atlas+'.'+slug(p.species);

export function clue(s,c,key,rule='witness') {
    const p=populationByKey(s,key), at=s.scene.at;
    if (!p || p.area!==at || !canExplore(s,c,at) || !localQuarry(s,c,p) ||
        s.entities.pc.status==='dead' || !['fixed','witness'].includes(rule)) return null;
    const site=s.places[at], atlas=site.atlas, original=atlasPlaces.get(atlas);
    if(!original || original.realm!==site.realm || !site.visited || site.known!=='visited' ||
        Object.values(s.places).filter(x=>x.atlas===atlas).length!==1 ||
        p.group?.[0]!==1 || !p.levels || p.levels[1]>29 ||
        (rule==='fixed' && p.regional) || !occurs(s.rng.seed,atlas,p.species)) return null;
    // Do not repurpose a contract search or a live pack. Closed orders have no priority.
    if(Object.values(s.quests).some(q=>q.status==='active' && q.hunt &&
        (q.hunt.area===at || q.hunt.at===at) && q.hunt.species===p.species)) return null;
    const id=identity(s,p), prior=s.entities[id];
    if (prior && (prior.status!=='alive' || prior.expired || prior.surrendered_to ||
        prior.source?.why!=='single' || !member(s,p,prior) || s.party?.members?.[id] || s.scene.present.includes(id))) return null;
    const family=Object.values(s.entities).filter(e=>e.id!==id && member(s,p,e));
    if (family.some(e=>e.status==='alive' && !e.expired) ||
        !family.some(e=>e.status==='dead' && e.looted && truth(s,e.id,'status').some(f=>f.o==='dead' && f.source?.kind==='engine' && f.source.encounter===e.looted))) return null;
    const sign={boar:'A second furrow cuts far deeper into the bark.',bear:'One pawprint covers two of the others.',
        feline:'One set of wide prints runs apart.',serpent:'One deep channel crosses all the others.',
        armored_beast:'The reeds have been crushed flat in a single broad swath.'}[p.anchor];
    if(!sign) return null;
    return {id,species:p.species,again:!!prior,text:(prior?'The same oversized tracks lead back.':sign)+
        ' A lone elite '+p.species+'. Follow or continue the ordinary hunt?'};
}

// Called by the experiment only on a settled, successful search of this
// exact species. A projected regular hunt must not summon the special animal.
export function contact(s,c,key,{follow=false,stronger=false,rule,ref}={},dice,emit) {
    const p=populationByKey(s,key), at=s.scene.at;
    if(!p || !canExplore(s,c,at) || p.area!==at || s.entities.pc.status==='dead' ||
        searchSought(s,c,p.species).filter(q=>q.population).length!==1) return null;
    const id=identity(s,p);
    if(typeof follow!=='boolean' || typeof stronger!=='boolean' ||
        (follow ? (ref!==id || stronger) : ref!=null)) return null;
    if(!follow) {
        const ordinary={...s,entities:{...s.entities}};
        if(s.scene.present.includes(id) && s.entities[id].status==='alive') return null;
        delete ordinary.entities[id];
        return findIndividual(ordinary,c,{...p,age:'adult',goal:'individual',population:key,stronger},dice,e=>{emit(e); ordinary.entities={...s.entities}; delete ordinary.entities[id];});
    }
    const sign=clue(s,c,key,rule);
    if(!sign || sign.id!==ref) return null;
    if(!sign.again) {
        emit({t:'entity.created',d:{entity:{id,kind:'creature',species:p.species,anchor:p.anchor,
            type:'elite',level:p.levels[1],status:'alive',life_stage:'adult',location:s.scene.location,
            at,met_at:at,habitat:at,name:null,descriptors:[],traits:'',card:{},
            created:{turn:s.turn,minute:s.clock.minute},source:{kind:'engine',why:'single'}}}});
    }
    emit({t:'scene.entered',d:{id,band:'MEDIUM'}});
    if(!sign.again) materialise(s,c,dice,emit,id);
    return {kind:'contact',ref:id,ids:[id],again:sign.again};
}
