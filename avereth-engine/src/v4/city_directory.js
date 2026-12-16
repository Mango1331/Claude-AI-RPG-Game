// The prepared public directory is a set of addresses. No occupants, offers,
// stocks, discoveries or visits are generated here. Keep the original hall id.
import {directory} from './routes_data.js';
import {atlasChildren, fixedAddress} from './geography.js';
import {hallOfSettlement, settlementOf} from './domain.js';

const publicSymbols=new Set(['guild','inn','temple','chapel','market','forge','jewel']);
const publicDoor=r=>r.type==='service' && (directory.has(r.id) || publicSymbols.has(r.detail) ||
    r.detail==='ward' && /Apotheke|Alchemie|Heilkundige/i.test(r.description));

export function cityDirectory(s,to){
    const town=settlementOf(s,to);
    if(!town || to===town+'.verge' || s.places[town].directory)return [];
    const city=fixedAddress(s,town);
    if(city?.type!=='city')return [];
    const book=[],known=Object.values(s.places);
    const hall=hallOfSettlement(s,town);
    const add=(row,parent)=>{
        const guild=row.detail==='guild';
        const old=(guild && s.places[hall]) || known.find(p=>p.atlas===row.id);
        if(old){
            if(old.known==='false')return;
            const set={atlas:row.id};
            if(old.id===to && !old.visited){
                set.known='visited';
                set.visited={turn:s.turn,minute:s.clock.minute};
            }else if(old.known==='unknown' || (!old.known && !old.visited && !s.scene.history?.includes(old.id)))set.known='reported';
            if(old.known!=='visited'&&!old.visited)set.directoryEntry=true;
            book.push({t:'place.updated',d:{id:old.id,set}});
            return old.id;
        }
        // Never reinterpret a similarly named organic or secret address.
        const id=guild?town+'.guild_hall':'loc.'+row.id;
        if(s.places[id])return;
        const place={id,atlas:row.id,name:row.name,kind:row.kind,parent,realm:s.places[town].realm,
            tags:guild?['guild_hall']:[],by:'content',known:'reported',directoryEntry:true,reports:[]};
        book.push({t:'place.created',d:{place}});
        return id;
    };
    for(const child of atlasChildren.get(city.id)||[]){
        if(child.type==='ward'){
            const district=add(child,town);
            if(district)for(const door of atlasChildren.get(child.id)||[])if(publicDoor(door))add(door,district);
        }else if(publicDoor(child))add(child,town);
    }
    book.push({t:'place.updated',d:{id:town,set:{directory:true}}});
    return book;
}
