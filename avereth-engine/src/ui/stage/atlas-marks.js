import { hash32 } from '../../util.js';
import { preference, remember } from './preferences.js';

// Only location fingerprints and a viewport are local preferences. Resolve
// names, access and routes from this revision's known entries on each open.
export function atlasMarks(api, entries=new Map()) {
    const seed=api.chat?.[0]?.extra?.avereth?.events?.find(e=>e.t==='campaign.started')?.d?.seed;
    const prefix=api.profile && seed!=null ? 'atlas.'+hash32(JSON.stringify([api.profile,seed]))+'.' : null;
    const stamp=p=>hash32(JSON.stringify([p.id,p.parent,p.kind,p.name]));
    const saved=prefix && preference(prefix+'stars',[]);
    const stars=new Set(Array.isArray(saved)?saved.filter(k=>typeof k==='string'):[]);
    const marked=p=>stars.has(stamp(p));
    return {
        marked,
        list:()=>[...entries.values()].filter(marked),
        toggle(p){
            if(!entries.has(p.id))return;
            if(marked(p))stars.delete(stamp(p));
            else stars.add(stamp(p));
            if(prefix)remember(prefix+'stars',[...stars]);
        },
        camera:()=>prefix && preference(prefix+'view',{}),
        store:view=>{if(prefix)remember(prefix+'view',view);},
    };
}
