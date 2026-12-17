// The prepared public directory is a set of addresses. No occupants, offers,
// stocks, discoveries or visits are generated here. Keep the original hall id.
import {facilities} from './towns.js';
import {atlasChildren, fixedAddress} from './geography.js';
import {hallOfSettlement, settlementOf} from './domain.js';

const publicDoor=r=>r.type==='service' && !!r.role;

export function cityDirectory(s,to){
    const town=settlementOf(s,to);
    if(!town || to===town+'.verge')return [];
    const city=fixedAddress(s,town);
    if(!['city','village'].includes(city?.type))return [];
    const version=city.noble?5:4;
    if(s.places[town].directoryVersion>=version)return [];
    const upgrading=s.places[town].directoryVersion===4;
    const book=[],known=Object.values(s.places);
    const hall=hallOfSettlement(s,town);
    const add=(row,parent)=>{
        const guild=row.role==='guild';
        const trade=facilities[row.role]?.[2];
        const tags=guild?['guild_hall']:trade?['trade:'+trade]:[];
        const old=(guild && s.places[hall]) || known.find(p=>p.atlas===row.id);
        if(old){
            if(old.known==='false')return;
            const set={atlas:row.id};
            // Upgrade only our own published directory at a confirmed
            // arrival. Keep visits, reports, player names and organic sites.
            if(old.by==='content' && old.directoryEntry && old.atlas===row.id){
                if(row.type==='ward' && (old.name===row.alias || old.name===row.previousName))set.name=row.name;
                if(row.type==='service' && old.parent!==parent && (upgrading || row.relocated))set.parent=parent;
            }
            // The first Atlas IV already has all doors. Do not refresh
            // knowledge or visits during this one-time reassignment.
            if(upgrading){
                if(set.name || set.parent)book.push({t:'place.updated',d:{id:old.id,set}});
                return old.id;
            }
            if(tags.length)set.tags=[...new Set([...(old.tags||[]),...tags])];
            if(old.id===to && !old.visited){
                set.known='visited';
                set.visited={turn:s.turn,minute:s.clock.minute};
            }else if(old.known==='unknown' || (!old.known && !old.visited && !s.scene.history?.includes(old.id)))set.known='reported';
            if(old.known!=='visited'&&!old.visited)set.directoryEntry=true;
            book.push({t:'place.updated',d:{id:old.id,set}});
            return old.id;
        }
        if(upgrading)return;
        // Never reinterpret a similarly named organic or secret address.
        const id=guild?town+'.guild_hall':'loc.'+row.id;
        if(s.places[id])return;
        const place={id,atlas:row.id,name:row.name,kind:row.kind,parent,realm:s.places[town].realm,
            tags,by:'content',known:'reported',directoryEntry:true,reports:[]};
        book.push({t:'place.created',d:{place}});
        return id;
    };
    for(const child of atlasChildren.get(city.id)||[]){
        if(child.type==='ward'){
            const district=add(child,town);
            if(district)for(const door of atlasChildren.get(child.id)||[])if(publicDoor(door))add(door,district);
        }else if(publicDoor(child))add(child,town);
    }
    book.push({t:'place.updated',d:{id:town,set:{directory:true,directoryVersion:version}}});
    return book;
}
