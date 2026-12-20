// K4/H1. One person's agreement to leave a conflict, separate from a
// helper's participation, an escort, group travel and the Guild's payment.
import {hash32,normText,formatClock} from '../util.js';
import {npcTemplate} from '../content.js';
import {humanSheet} from '../npcgen.js';
import {statusOf} from '../knowledge.js';
import {knownPlace} from './place_book.js';
import {reportPlace} from './known.js';
import {travelPlan} from './routes.js';
import {locationOf,travelRegenEvent} from './arrival.js';
import {linksBetween,blockerOf,goesFrom,dungeonOf} from './dungeon.js';
import {fieldSites} from './battlefield.js';
import {settlementOf,placeName} from './domain.js';
import {staffedDesk} from './shop_staff.js';
import {combatMinutes} from './combat_time.js';

const alive=(s,id)=>s.entities[id]?.status==='alive' && !['dead','unconscious'].includes(statusOf(s,id)) && s.entities[id].sheet?.hp!==0;
const busy=(s,id)=>['agreed','travelling'].includes(s.rescues?.[id]?.phase);
const inGroup=(s,id)=>s.party?.members?.[id] && s.party.members[id].mode!=='left';
export const courierId=ref=>'npc.courier_'+hash32(ref);

// The anchored wagon may be found without accepting any contract. Its
// courier has one real body, already hurt, and her own intended destination.
// Her offer does not put her into combat or promise the player a reward.
export function rescueCourierEvents(s,content,ref) {
    const at=s.scene.at,id=courierId(ref),site=fieldSites[s.places[at]?.atlas];
    const goalRef=site?.destination, profile=site?.courier;
    if(!ref || !s.places[goalRef] || !profile || s.entities[id])return [];
    const sheet=humanSheet(npcTemplate(content,2,profile.template),{class:profile.role,level:profile.level},content);
    sheet.hp=Math.ceil(sheet.hp*profile.healthShare);
    const guard=s.objects[ref]?.fieldCargo?.guard;
    const dangerRef=s.scene.present.find(who=>(!guard || who===guard) && s.entities[who]?.special && s.entities[who].status==='alive' &&
        !s.scene.concealed?.includes(who));
    const entity={id,kind:'npc',name:profile.name,appearance:profile.appearance,descriptors:[...profile.descriptors],
        status:'alive',at,location:s.scene.location,template:profile.template,sheet,
        courier:{ref,goalRef,at,...dangerRef?{dangerRef}:{}},source:{why:'courier',ref}};
    const events=[{t:'entity.created',d:{entity}},{t:'scene.entered',d:{id,band:'SHORT'}},
        {t:'scene.awareness',d:{id,level:'aware'}}];
    for(const place of [settlementOf(s,goalRef),goalRef])if(place && !knownPlace(s,place))reportPlace(s,{place,how:'told',where:'The courier points out her destination in Alderwatch.'},
        e=>events.push(e),{by:id,place:key=>({id:key})});
    return events;
}

// No PC travel credit, private shortcut, invented dungeon access, or
// navigation through a chain of offscreen stops. A measured approach to a
// town plus its local street is allowed. A new measured detour must be agreed.
function itinerary(s,content,from,to) {
    if(!content || from===to || !knownPlace(s,from) || !knownPlace(s,to) ||
        dungeonOf(s,from) || dungeonOf(s,to) || s.places[to].closed || s.places[to].kind==='realm')return null;
    const ways=linksBetween(s,from,to);
    if(ways.length && !ways.some(w=>!w.hidden && goesFrom(w,from) && !blockerOf(s,w)))return null;
    const plan=travelPlan({...s,scene:{...s.scene,at:from,passage:null,approaching:null}},content,from,to);
    if(!plan?.minutes || plan.legs.some(l=>!['wild','town','road','local'].includes(l.kind)) ||
        plan.legs.filter(l=>l.kind==='road').length>1)return null;
    const town=settlementOf(s,to);
    const street=plan.legs.at(-1);
    const via=town && town!==to && street.kind==='town' && plan.minutes>street.minutes && knownPlace(s,town) ? town : null;
    return {minutes:plan.minutes,legs:plan.legs.map(l=>({kind:l.kind,minutes:l.minutes,...l.crossing?{crossing:l.crossing}:{}})),
        ...(via?{via,approach:plan.minutes-street.minutes}:{})};
}

export function rescueRequest(s,content,who,goalRef) {
    if(!alive(s,who) || inGroup(s,who) || busy(s,who) || s.scene.passage || s.scene.concealed?.includes(who))return null;
    const route=itinerary(s,content,s.scene.at,goalRef);
    if(!route)return null;
    const matching=Object.values(s.quests || {}).filter(q=>q.status==='active' && (!q.taker || q.taker==='pc') &&
        q.rescue?.personRef===who && q.rescue.goalRef===goalRef);
    if(matching.length>1)return null;
    const contract=matching[0],receiverRef=contract?.rescue.receiverRef;
    return {personRef:who,goalRef,...receiverRef?{receiverRef}:{},...contract?{contractRef:contract.id}:{},route,
        deadline:contract?.rescue.deadline ?? s.clock.minute+route.minutes+2};
}

// A literal destination follows "->" on native requests. Prose must name
// an unambiguous known destination and explicitly ask for a departure.
export function rescueGoal(s,source,explicit) {
    if(!explicit && !/\b(run|break away|escape|flee|head|make your way|lauf|flieh|brich durch)\b/i.test(source || ''))return;
    if(explicit && knownPlace(s,explicit))return explicit;
    const words=text=>' '+normText(text).replace(/[^\p{L}\d]+/gu,' ').trim()+' ';
    const query=words(explicit || source);
    const places=Object.values(s.places).filter(p=>knownPlace(s,p.id) && p.id!==s.scene.at);
    for(const label of [p=>placeName(s,p.id),p=>p.name]) {
        const hits=places.filter(p=>label(p) && (explicit?words(label(p))===query:query.includes(words(label(p)))));
        const exact=hits.filter(p=>!hits.some(o=>o.parent===p.id));
        if(exact.length)return exact.length===1 ? exact[0].id : null;
    }
    return explicit ? null : undefined;
}

export function rescueAgreement(s,content,{personRef,goalRef,receiverRef,deadline,contractRef}) {
    const help=s.helpers?.[personRef],request=rescueRequest(s,content,personRef,goalRef);
    if(!request || help?.phase!=='accepted' || help.at!==s.scene.at || !help.request ||
        help.escapeTo!==goalRef || !s.scene.present.includes(personRef) || (contractRef && contractRef!==request.contractRef) ||
        (receiverRef && (!alive(s,receiverRef) || receiverRef===personRef)) ||
        (deadline!=null && (!Number.isSafeInteger(deadline) || deadline<s.clock.minute)))return null;
    return {t:'rescue.agreed',d:{...request,id:'rescue.'+help.request,phase:'agreed',sourceRef:s.scene.at,
        consentRef:help.request,agreedAt:s.clock.minute,...receiverRef?{receiverRef}:{},...deadline!=null?{deadline}:{}}};
}

// Settle from the initiative record even when the PC stayed behind. Do not
// lay claim to a bystander, a stand-down or the PC's own early withdrawal.
export function rescueAfterCombat(s,enc,finished) {
    const events=[];
    for(const r of Object.values(s.rescues || {})) {
        const id=r.personRef,me=enc.combatants[id],h=enc.helpers?.[id];
        if(r.phase!=='agreed' || r.sourceRef!==s.scene.at)continue;
        const breakout=enc.breakouts?.[id];
        const safe=finished && h && h.to==null && !me?.current.surrendered && !me?.current.escaped &&
            !enc.combatants.pc.current.escaped && !enc.combatants.pc.current.defeated &&
            !Object.values(enc.combatants).some(c=>c.side==='hostile' && !c.current.escaped && !c.current.defeated &&
                !c.current.surrendered && !c.current.peace);
        if(!alive(s,id) || me?.current.defeated)events.push(close(r,'dead',s.clock.minute,'fell'));
        else if(h?.turned || h?.stood_down || me?.current.surrendered || inGroup(s,id))
            events.push(close(r,'cancelled',s.clock.minute,'withdrew'));
        else if(h && (breakout && me.current.escaped || safe)) {
            const round=breakout?.round ?? enc.log.at(-1)?.round ?? enc.round;
            const departedAt=s.clock.minute+(breakout?.minutes ?? combatMinutes(round));
            events.push({t:'rescue.departed',d:{...r,phase:'travelling',encounterRef:enc.id,departedAt,round,
                via:breakout?'breakout':'clear',hp:me.current.hp,lastAt:r.sourceRef,
                nextDue:departedAt+(r.route.approach??r.route.minutes),due:departedAt+r.route.minutes}});
            if(s.scene.present.includes(id))events.push({t:'scene.left',d:{id}});
            events.push({t:'entity.updated',d:{id,set:{at:null,location:null}}});
        } else if(finished)events.push(close(r,'cancelled',s.clock.minute,'no confirmed escape'));
    }
    return events;
}
const close=(r,phase,minute,reason)=>({t:'rescue.closed',d:{...r,phase,minute,reason}});
const enter=id=>[{t:'scene.entered',d:{id,band:'SHORT'}},{t:'scene.awareness',d:{id,level:'aware'}}];

function closed(s,id,minute) {
    const p=s.places[id];
    if(!p || p.closed)return true;
    if(!p.tags?.includes('guild_hall'))return false;
    const local=minute%1440;
    if(local>=360 && local<1320)return false;
    return s.scene.at!==id || !staffedDesk({...s,clock:{minute}},{postedSince:minute-local+1320-(local<360?1440:0)});
}
function danger(s,at) {
    return (at===s.scene.at && (s.pending_combat?.length || s.scene.threats?.some(id=>alive(s,id)))) ||
        Object.values(s.entities).some(e=>e.kind==='creature' && e.left?.standing && e.left.at===at && alive(s,e.id));
}

// Process the due stops chronologically on the ONE booked time advance.
// A pause cut by PULSE sees only its paid minutes. No offscreen rolls.
export function rescueEvents(s,content,event) {
    if(!s.rescues)return [];
    const out=[];
    const pending=[];
    for(const r of Object.values(s.rescues)) {
        const id=r.personRef;
        if(!['agreed','travelling'].includes(r.phase)) {
            if(event.t==='scene.moved' && ['arrived','stopped'].includes(r.phase) && !r.metAt && alive(s,id) &&
                s.entities[id].at===s.scene.at && !s.scene.present.includes(id) && !inGroup(s,id)) {
                out.push(...enter(id),{t:'rescue.seen',d:{...r,metAt:s.clock.minute}});
            }
            continue;
        }
        if(event.t==='entity.status' && event.d.id===id && event.d.status==='dead')out.push(close(r,'dead',s.clock.minute,'fell'));
        else if(r.phase==='agreed') {
            if((event.t==='scene.moved' && !s.helpers?.[id]) || (event.t==='helper.agreement' && event.d.who===id && event.d.phase!=='accepted') ||
                (event.t==='party.member' && event.d.who===id && event.d.mode!=='left'))
                out.push(close(r,'cancelled',s.clock.minute,'agreement ended'));
        } else if(event.t==='time.advanced' && s.clock.minute>=r.nextDue)pending.push(r);
    }
    while(pending.length) {
        pending.sort((a,b)=>a.nextDue-b.nextDue || a.id.localeCompare(b.id));
        const r=pending.shift(),id=r.personRef,t=r.nextDue;
        if(!alive(s,id)) {out.push(close(r,'dead',t,'fell'));continue;}
        const goal=t===r.due,to=goal?r.goalRef:r.route.via;
        const plan=itinerary(s,content,r.sourceRef,r.goalRef);
        const reason=!plan || JSON.stringify(plan)!==JSON.stringify(r.route)?'passage changed':
            closed(s,to,t)?'closed':danger(s,to)?'danger':null;
        if(!reason && !goal) {
            const leg={...r,lastAt:to,nextDue:r.due};
            out.push({t:'rescue.advanced',d:leg});
            if(r.due<=s.clock.minute)pending.push(leg);
            continue;
        }
        const at=reason?r.lastAt:to;
        const here=s.scene.at===at;
        const holder=r.receiverRef,sent=holder && alive(s,holder) && s.entities[holder].at===to && !s.entities[holder].away;
        const d={...r,lastAt:at,...here?{metAt:t}:{}};
        out.push({t:'entity.updated',d:{id,set:{at,location:locationOf(s,at)}}});
        if(here && !s.scene.present.includes(id))out.push(...enter(id));
        if(reason)out.push(close(d,'stopped',t,reason));
        else {
            for(const resource of ['mp','sta']) {
                const gain=travelRegenEvent(s,content,r.route.minutes,id,resource);
                if(gain)out.push(gain);
            }
            out.push({t:'rescue.arrived',d:{...d,phase:'arrived',arrivedAt:t,at,minute:t,...sent?{receivedAt:t}:{}}});
        }
    }
    return out;
}

export function rescueLine(s,r,name) {
    const goal=placeName(s,r.goalRef);
    const due='by '+formatClock(r.deadline);
    const visible=r.metAt!=null || s.scene.present.includes(r.personRef) || !!r.contractRef && s.quests?.[r.contractRef]?.status==='completed';
    const state=r.phase==='agreed'?'Will try to break away after one turn':
        r.phase==='cancelled'?'No journey · '+r.reason:
        r.phase==='dead' && visible?'Fell before arrival':
        r.phase==='stopped' && visible?'Stopped · '+r.reason:
        r.phase==='arrived' && visible?'Arrived '+formatClock(r.arrivedAt)+(r.arrivedAt>r.deadline?' · late':' · on time')+
            (r.receiverRef?r.receivedAt?' · received':' · receipt missing':''):
        'Left the fight · arrival unconfirmed';
    return name+' → '+goal+' · '+state+' · '+r.route.minutes+' min on foot · '+due+(r.contractRef?' · Guild terms':' · no Guild reward');
}
