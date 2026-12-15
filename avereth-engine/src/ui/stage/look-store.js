import {normalizeLook} from './look.js';
import {preference,remember} from './preferences.js';

const key='avereth_stage_look';
const roleOf=value=>typeof value==='string'?value.toLowerCase():'';
const supported=role=>['warrior','rogue','mage'].includes(role);

// Store only the committed costume in ST's own chat header. The ordinary
// class/skill submission takes the snapshot, performs revision checks and
// verifies persistence. This view never writes a chat or requests a save.
export function wardrobe(context,profile) {
    const metadata=context?.chatMetadata;
    const seed=context?.chat?.[0]?.extra?.avereth?.events?.find(e=>e.t==='campaign.started')?.d?.seed;
    const active=typeof profile==='string' && profile && (typeof seed==='string'||Number.isFinite(seed));
    const local='look.'+profile;
    const read=role=>{
        if(!active)return;
        const saved=metadata?.[key] ?? preference(local,{});
        if(saved?.v!==1 || saved.seed!==seed || !supported(saved.role) || saved.role!==roleOf(role))return;
        return normalizeLook(saved.role,saved.look);
    };
    function submit(role,look,send){
        role=roleOf(role);
        if(!active || !supported(role))return send();
        const value={v:1,seed,role,look:normalizeLook(role,look)};
        const prior=metadata?.[key];
        let installed=false,accepted=false;
        try{
            if(metadata && typeof metadata==='object'){
                try {metadata[key]=value;installed=true;}catch{/* read-only host */}
            }
            accepted=send();
            if(accepted)remember(local,value);
            return accepted;
        }finally{
            // A disabled, stale or blocked composer must leave no selection
            // on a different chat. Never roll back someone else's changes.
            if(!accepted && installed && metadata[key]===value){
                if(prior===undefined)delete metadata[key];
                else metadata[key]=prior;
            }
        }
    }
    return {read,submit};
}
