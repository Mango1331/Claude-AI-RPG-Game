// The same trail and stock exist without a contract. The desk discloses a location,
// never creates another quarry, a second lot of medicine or a hired party member.
import {fieldSites,cargoStatus} from '../../battlefield.js';
import {defineBlock,none} from '../blocks.js';
import {reservedObjectId} from '../../anchors.js';
import {truth} from '../../../knowledge.js';
import {courierId} from '../../rescue.js';
import {trailProfile} from '../../trails.js';

const unavailable = (s,f) => s.anchors?.[f.guard]?.bound?.self || s.anchors?.[f.anchorRef]?.bound?.self;
const reasons = {
    SALVAGE:'The last dose has been lost.',
    RESCUE:'The courier cannot complete this journey.',
    QUARRY:'The marked creature is no longer available.'
};
const verdict = (q,o,lost) => {
    const l=q.latched?.[o.id];
    if(l) return {met:true,impossible:false,why:null,evidence:l,perf:l.perf};
    return lost ? {...none(reasons[o.block]),impossible:true} : none();
};

// A field action already performs the transfer. No handover allocation at payment.
// A latch survives later deaths or a closed gate. Use the same evidence in both
// the world-reply and player-turn passes of latchEvents.
for(const [id,label,hit,failed] of [
    ['SALVAGE','Return supplies',({e,q},cargo)=> e.t==='object.moved' && e.d.fieldTransfer==='received' &&
        cargo?.phase==='received' && cargo.stock>0 && cargo.cargoRef===e.d.id &&
        cargo.recipientRef===e.d.to?.entity && cargo.receivedAt===q.source.board && cargo.receivedAt,
        (s,q,cargo)=>cargo?.phase==='empty'],
    ['QUARRY','Stop the raider',({s,e,q})=>{
        const foe=s.anchors?.[q.fieldJob.guard]?.bound?.self?.ref;
        if(!foe || e.t!=='entity.status' || e.d.id!==foe || e.d.status!=='dead') return false;
        const fact=truth(s,foe,'status')[0];
        return fact?.o==='dead' && fact.source?.kind==='engine' && fact.source.encounter && s.anchors[q.fieldJob.guard].place;
    },(s,q)=>{
        const foe=s.entities[s.anchors?.[q.fieldJob.guard]?.bound?.self?.ref];
        return !!(foe && (foe.surrendered_to || foe.expired || foe.status==='dead'));
    }],
    ['RESCUE','Safe passage',({s,e,q})=>{
        const r=s.rescues?.[q.rescue.personRef];
        return e.t==='rescue.arrived' && e.d.goalRef===q.source.board && e.d.personRef===q.rescue.personRef && e.d.contractRef===q.id &&
            r?.contractRef===q.id && r.goalRef===q.source.board && r.phase==='arrived' &&
            Number.isSafeInteger(r.arrivedAt) && e.d.arrivedAt===r.arrivedAt && r.arrivedAt<=r.deadline &&
            (!q.rescue.receiverRef || r.receiverRef===q.rescue.receiverRef && e.d.receiverRef===r.receiverRef &&
                r.receivedAt===r.arrivedAt && e.d.receivedAt===r.receivedAt) && r.goalRef;
    },(s,q)=>{
        const r=s.rescues?.[q.rescue.personRef];
        return s.entities[q.rescue.personRef]?.status==='dead' || (r?.contractRef===q.id &&
            (['cancelled','dead','stopped'].includes(r.phase) ||
              (r.phase==='arrived' && q.rescue.receiverRef && r.receivedAt==null) || (r.arrivedAt ?? s.clock.minute)>r.deadline));
    }]
]) defineBlock({
    id,label,single:true,combat:true,field:'fieldJob',
    keys:(s,q)=>q.fieldJob.keys,
    book(b,p) {
        const site=fieldSites[p.site.atlas];
        if(!site || site.kind!=='wagon' || unavailable(b.s,site)) return {error:'Stale field assignment'};
        const at=b.pl.site(p.site,b.pl.area(p.area));
        if(!b.extra.fieldJob) {
            const key=b.key('site'), ref=b.anchor(key,{kind:'site',place:at},{disclose:'name'});
            if(ref.error) return ref;
            b.extra.fieldJob={guard:site.guard,cargo:site.anchorRef,destination:site.destination,at,keys:p.keys};
        }
        if(id==='RESCUE') b.extra.rescue={personRef:courierId(reservedObjectId(site.anchorRef)),goalRef:site.destination};
        b.add({block:id,what:p.what,where:b.pl.get(at).name});
    },
    acceptWhy(s,c,q) {
        const f=q.fieldJob;
        return s.anchors?.[f.guard]?.bound?.self || s.anchors?.[f.cargo]?.bound?.self ? 'The incident is already under way' : null;
    },
    check(q,o) {
        const f=q.fieldJob;
        return !f?.cargo || !f.guard || f.destination!==q.source?.board || !o.what ||
            (id==='RESCUE' && (!q.rescue?.personRef || q.rescue.goalRef!==f.destination)) ? 'Invalid field terms' : null;
    },
    evaluate(s,c,q,o) {return verdict(q,o,failed(s,q,cargoStatus(s,q.fieldJob.cargo)));},
    latch(x) {
        const at=hit(x,cargoStatus(x.s,x.q.fieldJob.cargo));
        return at ? {at,by:x.e.t,perf:'field:'+x.q.fieldJob.cargo+':'+id} : null;
    },
    line:o=>o.what,result:o=>o.what,
    progress:(s,c,q,o,st)=>st.met?'confirmed':st.impossible?st.why:'open'
});

export default {
    id:'crossroads',ranks:['Novice'],weight:1,
    offers(w) {
        const offers=[];
        for(const [atlas,field] of Object.entries(fieldSites)) {
            const job=trailProfile(atlas), level=field.noticeLevel;
            if(field.kind!=='wagon' || !level || job?.id!==field.guard || w.hall!==field.destination ||
                unavailable(w.s,field) || w.s.entities.pc.sheet.level < level-2) continue;
            const pop=w.populations().find(p=>p.site.atlas===atlas && p.species===job.species);
            if(!pop) continue;
            const {site,area}=pop, keys=['site:'+atlas,'field:'+field.anchorRef,pop.key];
            const part=(block,what)=>({block,site,area,what,keys});
            const delivery=part('SALVAGE','Return at least one sealed dose to the issuing clerk');
            const hunt=part('QUARRY','Defeat '+job.name+' in combat');
            const rescue=part('RESCUE','Help the willing courier reach this hall by her agreed deadline');
            for(const other of field.courier?[hunt,rescue]:[hunt]) {
                const terms={level,qtype:'standard',scope:0.5,
                    frame:{title:'Medicine at '+site.name,client:'The infirmary',
                        why:'Inspect the '+job.sign+' at '+site.name+'. '+delivery.what+' OR '+other.what+'. One payment here.'}};
                offers.push({...w.offer([delivery,other],terms),
                    fullPaths:[{key:'medicine',needs:[0]},{key:other.block.toLowerCase(),needs:[1]}]});
            }
        }
        return offers;
    }
};
