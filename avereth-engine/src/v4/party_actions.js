import { rescueRequest, rescueGoal, rescueAgreement, rescueLine } from './rescue.js';
import { placeName } from './domain.js';
import { activePartner } from '../combat_roles.js';
import { materialise } from '../engine.js';
import { applyEvent } from '../state.js';
import { truth, sharedHistory, historyText, regardLines, ownConcern, anyLabel } from '../knowledge.js';
import { Dice } from '../rng.js';
import { agreementsOf, membersOf, partyDecision, tacticalChange, bindPartyEquipment, invitationShare, shareTalk, invitationSituation } from '../party.js';
import { payClaim, vestOnLeave, openOf } from '../party_rewards.js';
import { contractReady } from './guild.js';
import {canFight, lineBand} from '../party_line.js';
import { sceneHandle, tacticalHere, sideOf, attackTargetHere } from './scene_handles.js';
import { trueDungeonOf } from './dungeon.js';
import { hash32, normText } from '../util.js';
import { helperRefusal, conflictFoes, HELP_DECISION } from './fight_help.js';

const standard = 'Travel and fight together; equal shares of shared quest work. Personal gear stays personal.';
const available = (s,id) => s.scene.present.includes(id) && s.entities[id]?.kind==='npc' && s.entities[id].status!=='dead';

const tacticLabels = {
    target:'Prioritize target', protect:'Protect person', independent:'No priority',
    front:'Front (default)', rear:'Start at the back', watch:'Keep watch (better detection, no rest recovery)', rest:'End watch',
};

function activeCombatant(enc,id) {
    const c=enc.combatants[id]?.current;
    return c && !c.defeated && !c.escaped && !c.surrendered;
}

export function tacticOptions(s,who,content, displayName = id => s.encounter?.combatants[id]?.label || sceneHandle(s,content,id)) {
    if (s?.entities?.pc?.status==='dead') return []; // review of .275: the campaign has ended
    const member=s.party?.members[who];
    if (!available(s,who) || member?.mode!=='follow') return [];
    return Object.entries(tacticLabels).flatMap(([kind,label])=>{
        if (s.encounter && (!activePartner(s.encounter,who) || s.encounter.current!=='pc' || s.encounter.negotiation ||
            !['target','protect','independent'].includes(kind) || !activeCombatant(s.encounter,who))) return [];
        if (!member.combat && !['watch','rest'].includes(kind)) return [];
        const targets=kind==='target' ? tacticalHere(s,{friendly:false}).filter(id=>sideOf(s,id)==='hostile' && attackTargetHere(s,id)) :
            kind==='protect' ? ['pc',...s.scene.present.filter(id=>id!==who && available(s,id) && sideOf(s,id)==='ally')] : [null];
        // .279 (K4.2): protecting a person is going for whoever struck them, never stepping into the blows (no interception);
        // .280 (Fable §6.2): said once in the note under the choice (ui/model/tactic_ask.js), not in every option
        return targets.filter(id=>!s.encounter || !id || (kind==='target' ? canFight(s.encounter,who,id) : activeCombatant(s.encounter,id))).map(target=>({kind,target,label:label+(target?' · '+displayName(target):'')}));
    });
}

/**
 * .280 (Fable F15): the tactic as the narrator reads it, in English from its kind and target (the German label is the
 * player's display only)
 */
export function tacticText(s, content, kind, target = null) {
    const name = target === 'pc' ? 'Alaric' : target ? (s.encounter?.combatants[target]?.label || sceneHandle(s, content, target)) : '';
    return { target: `focus on ${name}`, protect: `protect ${name} (strike whoever attacks them; no intercepting blows)`, independent: 'fight as they judge best',
        front: 'keep to the front', rear: 'start at the rear', watch: 'keep watch at rest', rest: 'stand down from the watch' }[kind] || kind;
}
/**
 * .281 (GPT-280-06): the id of a tactical request, from the revision it is sent on and its ref (who, kind, target); the
 * action draft keeps a drafted action across an instruction only once exactly this request is booked
 * (ui/model/tactic_ask.js leadBooked)
 */
export const tacticRequest = (revision, ref) => 'tactic.' + hash32(revision + '|' + ref);
/** .280 (FV2, ENT-306): the member's accepted agreement gives Alaric the tactical lead (terms.tactics). */
export const tacticalLead = (s, who) => { const a = s.party?.agreements[s.party?.members[who]?.agreement]; return a?.phase === 'accepted' && !!a.terms?.tactics; };

/**
 * .281 Etappe 11 (C-3, Fachplan C §4.9 step 3.1; ENT-98, ENT-97, ENT-147): what the invitation call knows of this person
 * besides their record – only what is there, from their own side: history (what they lived through with him, knowledge.js
 * sharedHistory/historyText as their card has it), regard (their own notes: current, an overcome one as earlier), anchors
 * (voice, manner, interest as play established them), concern (their own, never a secret one) and last_invitation (how they
 * answered his last one). Nothing of another person's knowledge, no counts beyond the history line, no vote of the party.
 */
export function invitationContext(s, who, terms = null) {
    const out = {};
    // caps: history ≤ 200 (the card's form), a note ≤ 80 (its own form), an anchor ≤ 80, concern and old terms ≤ 120
    const cap = (t, n) => (String(t).length > n ? `${String(t).slice(0, n - 1)}…` : String(t));
    const history = historyText(s, who, sharedHistory(s, who), { form: 'card' });
    if (history) out.history = history;
    const regard = regardLines(s, who);
    if (regard.length) out.regard = regard;
    const anchors = Object.fromEntries(['voice', 'manner', 'interest'].map((p) => [p, truth(s, who, p).find((f) => f.visibility !== 'secret' && normText(f.o) !== 'none')?.o]).filter(([, o]) => o).map(([p, o]) => [p, cap(o, 80)]));
    if (Object.keys(anchors).length) out.anchors = anchors;
    const concern = ownConcern(s, who);
    if (concern) out.concern = cap(concern.o, 120);
    // their own last answer to a proposal of his (answer.actor: the person; an offer of theirs he answered is not theirs)
    const last = agreementsOf(s).filter((a) => a.who === who && a.answer?.actor === who && ['accepted', 'declined'].includes(a.phase))
        .sort((a, b) => (a.answer.turn ?? a.source?.turn ?? 0) - (b.answer.turn ?? b.source?.turn ?? 0)).at(-1);
    // where it was, and its terms (the same as now, or what they were)
    const was = last?.terms?.text && last.terms.text === (terms?.text ?? terms) ? 'the same terms' : last?.terms?.text && cap(last.terms.text, 120);
    if (last) out.last_invitation = { answer: last.phase, situation: [s.places?.[last.answer.at ?? last.source?.at]?.name, was].filter(Boolean).join(': '), turn: last.answer.turn ?? last.source?.turn ?? null };
    return out;
}

function readDecision(answer) {
    const text=String(answer.content || '').trim();
    const fence=/^```(?:json)?\s*\n([\s\S]*?)\n```$/i.exec(text);
    try { return JSON.parse(fence ? fence[1] : text); } catch { return null; }
}

export function partyControls(s, content = null, displayName = null) {
    const actions=[];
    if(s?.entities?.pc?.status==='dead') return actions; // review of .275: the campaign has ended
    // E2 (UI masterplan §6.3): a person he has no name for is shown by the scene's own label (sceneHandle), never "null";
    // these labels are buttons only and go into no event or System line
    const label=displayName || (id=>content ? sceneHandle(s,content,id) : (s.entities[id]?.name || id));
    for (const id of s.scene.present.filter(id=>available(s,id))) {
        const m=s.party?.members[id];
        const name=label(id);
        const offers=agreementsOf(s).filter(a=>a.who===id && a.phase==='open' && a.proposer===id);
        for(const a of offers) actions.push({act:'accept',ref:a.id,label:'Accept · '+name+' · '+a.terms.text});
        if (!m || m.mode==='left') {
            if (!offers.length) actions.push({act:'invite',ref:id,label:'Invite · '+name});
        } else actions.push(m.mode==='wait' ? {act:'follow',ref:id,label:'Follow · '+name}
            : {act:'wait',ref:id,label:'Wait here · '+name});
    }
    for (const row of Object.values(s.party?.claims || {})) {
        const due = openOf(row);
        if (due > 0 && available(s, row.who) && s.entities.pc.sheet.gold >= due)
            actions.push({act:'pay', ref:row.id+' '+due, label:'Pay share · '+label(row.who)+' · '+due+' gold · '+(s.quests[row.source]?.title || row.source)});
    }
    // User29 P06 (Fachplan §6 P06 item 7): before a fight here or in it, a present person outside his party may be asked for
    // help in this one fight (their own decision; in a fight the request is his Turn)
    for (const id of s.scene.present.filter(id=>available(s,id) && !helperRefusal(s,id))) {
        const h=s.helpers?.[id];
        if (h?.phase==='accepted' && h.at===s.scene.at) continue;
        const when=s.encounter?' (uses your turn)':'';
        const destination=s.entities[id].courier?.goalRef || Object.values(s.quests || {}).find(q=>q.status==='active' && q.rescue?.personRef===id)?.rescue.goalRef;
        const request=destination && rescueRequest(s,content,id,destination);
        if(request)actions.push({act:'help',ref:id+' -> '+destination,
            label:'Cover '+label(id)+'’s escape → '+placeName(s,destination)+' · '+request.route.minutes+' min'+when});
        actions.push({act:'help',ref:id,label:'Ask for combat support · '+label(id)+when});
    }
    const members=membersOf(s).filter(m=>m.mode!=='left');
    for(const m of members) actions.push({act:'remove',ref:m.who,label:'Remove · '+label(m.who)});
    if(members.length) actions.push({act:'disband',ref:'',label:'Disband party'});
    return actions;
}

// Mechanik-Naturtest PARTY-02 (M3-R-32061 #32: "null joined the party."): a person without a name is told by the label the
// story gives them (the roadwoman), as everywhere else
const called=(s,content,id)=>{const n=s.entities[id]?.name || anyLabel(s,content,id) || 'the companion'; return n[0].toUpperCase()+n.slice(1);};

export async function partyControl(before,content,{act,ref='',source,revision,proposal,quote=null},ask) {
    const s=structuredClone(before),events=[],dice=Dice.from(s);
    const emit=e=>{applyEvent(s,e);events.push(e);};
    let call;
    const result=text=>({events,command:{panels:['[SYSTEM // PARTY]\n'+text],llm:null},...(call?{party_call:call}:{})});
    if((s.encounter && !['tactic','help'].includes(act)) || (s.pending_combat?.length && act!=='help')) return result('Finish the encounter first.');
    // review of .275: a dead PC has no party to lead (the campaign has ended, as for every other system action)
    if(s.entities?.pc?.status==='dead') return result('Alaric is dead (0 HP). The campaign has ended; nothing further is resolved.');
    if (act === 'pay') {
        const payment = /^(\S+)\s+([1-9]\d*)$/u.exec(ref);
        const row = payment && s.party?.claims?.[payment[1]];
        if (!row || !payClaim(s, emit, row, Number(payment[2])))
            return result('Select an outstanding claim and an affordable amount in gold for its present recipient.');
        return result((s.entities[row.who].name || row.who)+' received '+payment[2]+' gold. Outstanding: '+(openOf(row)-Number(payment[2]))+' gold.');
    }
    const active=membersOf(s).filter(m=>m.mode!=='left');
    const memberEvent=(who,mode,extra={})=>{
        const m=s.party?.members[who];
        if(mode==='left' && m) vestOnLeave(s,content,emit,contractReady);
        emit({t:'party.member',d:{...m,who,mode,at:available(s,who)?s.scene.at:m?.at,request:null,
            previous:m?.revision || 0,source:{actor:'pc',quote:source,turn:s.turn,at:s.scene.at},...extra}});
    };
    if(act==='disband' && !ref){
        for(const m of active) memberEvent(m.who,'left');
        return result(active.length?'The party has disbanded.':'No active companions.');
    }
    if (act==='tactic') {
        const [who,kind,target=null,...extra]=ref.split(/\s+/);
        const option=!extra.length && tacticOptions(s,who,content).find(o=>o.kind===kind && o.target===target);
        if (!option) return result('Select an available companion and tactical request.');
        const id=tacticRequest(revision,ref);
        const person=s.entities[who], member=s.party.members[who];
        const told=tacticText(s,content,kind,target);
        // .280 (FV2, ENT-306, Fable V3): within the tactical lead the companion accepted, an ordinary instruction holds at
        // once: no model call, no turn of his (his own action of this turn stays his); what the companion then does is
        // still their own turn in the initiative. A request outside such a lead stays the companion's own decision below
        if (tacticalLead(s,who)) {
            memberEvent(who,member.mode,{...tacticalChange(kind,target),source:{actor:'pc',decision:'lead',request:id,quote:source,at:s.scene.at,turn:s.turn}});
            return result(called(s,content,who)+' follows Alaric\'s lead: '+told);
        }
        // .280 (Fable V3): the decision is made knowing the fight as it stands (no new call: the same one)
        const enc=s.encounter, me=enc?.combatants[who];
        const situation=enc && me ? {hp:me.current.hp+'/'+me.fixed.max_hp,
            ...(target && enc.line?.x && Number.isFinite(enc.line.x[target]) && Number.isFinite(enc.line.x[who]) ? {band_to_target:lineBand(enc.line,who,target)} : target && enc.combatants[target]?.current?.band ? {band_to_target:enc.combatants[target].current.band} : {}),
            ...(kind==='protect' && target ? {target_struck_this_round:(enc.log || []).some(r=>r.round===enc.round && (r.strikes || []).some(k=>k.target===target))} : {})} : null;
        const messages=[{role:'system',content:'Decide for the named NPC alone whether to accept this specific tactical request. Return only {invitation,who,decision}, with decision accept or decline.'},
            {role:'user',content:JSON.stringify({invitation:id,who,name:person.name,request:{kind,target,person:target?s.entities[target]?.name:null},role:person.sheet?.class,
                traits:person.descriptors,place:s.places[s.scene.at]?.name,priority:member.priority,formation:member.formation,...(situation?{situation}:{})})}];
        const answer=await ask(messages); call=answer.call;
        const d=readDecision(answer);
        if (!d || d.invitation!==id || d.who!==who || !['accept','decline'].includes(d.decision) ||
            Object.keys(d).some(k=>!['invitation','who','decision'].includes(k))) return result('Tactical decision unavailable.');
        if (d.decision==='accept') memberEvent(who,member.mode,{...tacticalChange(kind,target),source:{actor:who,decision:'accept',request:id,quote:source,at:s.scene.at,turn:s.turn}});
        // .280 (Fable F15): the narrator's line in English from the tactic itself, never the German label of the choice
        const answerLine=called(s,content,who)+(d.decision==='accept'?' agreed to ':' declined to ')+told;
        return {...result(answerLine),...(s.encounter ? {combatRequest:answerLine} : {})};
    }
    if (act === 'help') return helpRequest(s,content,{ref,source,revision},ask,emit,events,result,(c)=>{call=c;});
    const a=s.party?.agreements[ref];
    const ids=act==='accept' && a ? [a.who] : Object.keys(s.entities).filter(id=>
        (available(s,id) || active.some(m=>m.who===id)) && (id===ref || normText(s.entities[id].name)===normText(ref)));
    if(ids.length!==1){
        // Mechanik-Naturtest PARTY-01 (M3-W-32057 #75-#82): inviting a creature he named (a wolf pup) answered "Select one
        // identified companion or current offer." five times without saying why; only people join his party
        const beast=!a && (s.scene.present || []).find(id=>id!=='pc' && s.entities[id] && s.entities[id].kind!=='npc' && s.entities[id].status!=='dead'
            && (id===ref || normText(s.entities[id].name || '')===normText(ref) || normText(anyLabel(s,content,id) || '')===normText(ref)));
        if(beast){const n=anyLabel(s,content,beast) || 'this creature'; return result(`${n[0].toUpperCase()}${n.slice(1)} is a creature, not a person: only people join the party. Nothing changed.`);}
        return result('Select one identified companion or current offer.');
    }
    const [who]=ids, person=s.entities[who], member=active.find(m=>m.who===who);
    const open=agreementsOf(s).filter(a=>a.who===who && a.phase==='open');
    if(act==='remove' && member){memberEvent(who,'left');return result(called(s,content,who)+' left the party.');}
    if(!available(s,who)) return result('The companion is not present.');
    if(act==='wait' || act==='follow'){
        if(!member) return result('This person is not in the party.');
        if(act==='wait' && (trueDungeonOf(s,s.scene.at) || s.scene.threats?.length))
            return result('Choose a safe place to wait.');
        if(member.mode!==act)memberEvent(who,act,{lastContact:null});
        return result(called(s,content,who)+(act==='wait'?' waits here.':' travels with you.'));
    }
    const equip=()=>{
        materialise(s,content,dice,emit,who);
        bindPartyEquipment(s,content,who,emit);
        if(events.length && dice.n!==before.rng.n)events.at(-1).rng_to=dice.n;
    };
    if(act==='accept'){
        if(a?.phase!=='open' || a.proposer!==who) return result('Select a current offer from this person.');
        const r=partyDecision(s,content,{act:'accept',who,agreement:a.id,quote:source},source,'pc',emit,contractReady,true);
        if(r.done) equip();
        return result(r.line);
    }
    if(act!=='invite' || member) return result('No available party action.');
    if(open.length) return result('An offer is already pending: '+open.map(a=>a.terms.text).join(' / '));
    // .281 Etappe 11 (C-3, ENT-146): the situation key is party.js invitationSituation (the person's own relevant change
    // of mind or concern); an identical invitation after a decline asks nobody. .281 Gegenreview 2 (S9): the key holds
    // only what is relevant to the invitation (no room or place, no level, no contract without them)
    const situation=invitationSituation(s,who,proposal);
    if(agreementsOf(s).some(a=>a.who===who && a.phase==='declined' && a.situation===situation))
        return result(called(s,content,who)+' has already declined this invitation.');
    // .279 (GPT-279-01): a share the engine cannot book in his own words of this invitation is talk, however the planner
    // named the step (invite or offer): told as such before any partner decision, nothing booked
    const odd=invitationShare(proposal?.quote ?? quote, source)?.odd;
    if(odd) return result(shareTalk(odd));
    let offered;
    if(proposal){
        const checked=partyDecision(s,content,{...proposal,act:'offer'},source,'pc',e=>{
            if(e.t==='party.agreement' && e.d.phase==='open') e={...e,d:{...e.d,standard:true}};
            emit(e);
        },contractReady);
        if(!checked.done) return result(checked.line);
        offered=agreementsOf(s).find(a=>a.who===who && a.phase==='open');
    }
    const id=offered?.id || 'party.'+who+'.'+hash32(revision+'|'+source);
    const quests=Object.values(s.quests).filter(q=>q.status==='active' && q.payout_gold>0).map(q=>({id:q.id,title:q.title,gold:q.payout_gold}));
    // .281 Etappe 11 (C-3, Fachplan C §4.9 step 3.1; ENT-98): the same one call knows what this person lived through with
    // him, how they regard him, their anchors, their own concern and how they answered his last invitation (theirs alone,
    // nothing of a third person); it may weigh either way and forces no answer. Terms, counter, pay, XP, gear unchanged
    const messages=[{role:'system',content:'Decide for the named NPC alone, using the supplied situation. Return one JSON object with invitation, who, decision (accept, decline or counter). Accept means exactly the supplied terms and ordinary party membership. For a counter only, add quest (one listed ID) and gold (positive fixed fee from that quest reward). Never promise equipment or act for another speaker. If the invitation depends on any condition outside the supplied terms, decline. The choice of whether to join is always yours. Past experience with him may weigh either way; it never forces an answer.'},
        {role:'user',content:JSON.stringify({invitation:id,who,name:person.name,traits:person.descriptors,occupation:truth(s,who,'occupation').map(f=>f.o),role:person.sheet?.class || person.role,temperament:person.sheet?.generated?.temperament,place:s.places[s.scene.at]?.name,terms:offered?.terms || standard,source,quests,...invitationContext(s,who,offered?.terms || standard)})}];
    const answer=await ask(messages);call=answer.call;
    const d=readDecision(answer);
    if(!d || d.invitation!==id || d.who!==who || !['accept','decline','counter'].includes(d.decision) ||
        Object.keys(d).some(k=>!['invitation','who','decision',...(d.decision==='counter'?['quest','gold']:[])].includes(k)))
        {events.length=0;return result('The partner’s decision could not be recorded. The invitation can be tried again.');}
    const counter=d.decision==='counter';
    const quest=counter && quests.find(q=>q.id===d.quest);
    if(counter && (!quest || !Number.isSafeInteger(d.gold) || d.gold<1 || d.gold>quest.gold))
        {events.length=0;return result('The proposed condition could not be booked.');}
    if(offered && d.decision==='accept'){
        const resultOfAnswer=partyDecision(s,content,{act:'accept',who,agreement:id,quote:offered.terms.text},
            offered.terms.text,who,emit,contractReady,true);
        if(!resultOfAnswer.done){events.length=0;return result(resultOfAnswer.line);}
        equip();
        return result(called(s,content,who)+' joined the party. '+offered.terms.text);
    }
    const terms=counter ? {combat:true,quest:quest.id,gold:d.gold,text:called(s,content,who)+' requests '+d.gold+' gold from '+quest.title+'.'} :
        offered?.terms || {combat:true,quest:null,text:standard};
    emit({t:'party.agreement',d:{id,who,phase:counter?'open':d.decision==='accept'?'accepted':'declined',
        standard:true,terms,situation,proposer:counter?who:'pc',source:{actor:'pc',quote:source,at:s.scene.at,turn:s.turn},
        answer:{actor:who,decision:d.decision},previous:offered?.revision || 0}});
    if(d.decision==='accept'){memberEvent(who,'follow',{agreement:id,standard:true,combat:true,priority:null,watch:false,formation:null});equip();}
    return result(counter?terms.text+' Offer open.':called(s,content,who)+(d.decision==='accept'?' joined the party.':' declined the invitation.'));
}

/**
 * User29 P06 (Fachplan §6 P06 item 7, §10 F4/F5; GPT-FP02): his request that a present person outside his party help him
 * in this one fight. They decide themselves, through the existing NPC decision call (party_decision), once per explicit
 * request (never once per round): accept, decline or a condition. Accepted, they come in with the next fight here (in a
 * fight: in their own Initiative from now); a condition is no help before it is met and books no price; declined, nothing.
 * In a fight the request is his Turn (combatRequest), as a tactical request to a companion is.
 */
async function helpRequest(s,content,{ref,source,revision},ask,emit,events,result,setCall) {
    const parts=ref.split(/\s*->\s*/);
    if(parts.length>2 || parts.length>1 && !parts[1])return result('Name one destination after →.');
    ref=parts[0];
    const ids=s.scene.present.filter(id=>id!=='pc' && s.entities[id] && (id===ref || normText(s.entities[id].name || '')===normText(ref) || normText(sceneHandle(s,content,id) || '')===normText(ref)));
    if (ids.length!==1) return result('Select one person here to ask for help.');
    const [who]=ids, person=s.entities[who];
    const refusal=helperRefusal(s,who);
    if (refusal) return result(called(s,content,who)+': '+refusal+'. Nothing changed.');
    const prior=s.helpers?.[who];
    if (prior?.phase==='accepted' && prior.at===s.scene.at) return result(called(s,content,who)+' already agreed to help in this fight.');
    const goal=rescueGoal(s,source,parts[1]);
    const request=goal && rescueRequest(s,content,who,goal);
    if((parts.length===2 || goal!==undefined) && !request)return result('Choose an accessible, known destination for a direct journey.');
    const id='help.'+who+'.'+hash32(revision+'|'+source);
    const situation={request:id,who,name:person.name,traits:person.descriptors,occupation:truth(s,who,'occupation').map(f=>f.o),role:person.sheet?.class || person.role,
        temperament:person.sheet?.generated?.temperament,place:s.places?.[s.scene.at]?.name,fight:s.encounter?'under way':'about to begin',
        foes:conflictFoes(s).map(f=>sceneHandle(s,content,f)),source,...invitationContext(s,who),
        ...(prior && prior.at===s.scene.at ? {earlier:{answer:prior.phase,...(prior.condition?{condition:prior.condition}:{})}} : {})};
    const propose=request?' The player also offers cover to escape to '+placeName(s,goal)+'. Add escape (boolean) to your answer. True only if you accept help and intend to leave on your own after one turn. No guaranteed arrival.':'';
    // The wounded courier has already offered her own destination.
    // Agreement with that exact offer needs no second decision provider.
    const offered=request && person.courier?.goalRef===goal && person.courier.at===s.scene.at && !s.rescues?.[who];
    let d;
    if(offered)d={request:id,who,decision:'accept',escape:true};
    else {
        const answer=await ask([{role:'system',content:HELP_DECISION+propose},{role:'user',content:JSON.stringify(situation)}]);
        setCall(answer.call);
        d=readDecision(answer);
    }
    const condition=d?.decision==='condition' && typeof d.condition==='string' ? d.condition.trim() : null;
    if (!d || d.request!==id || d.who!==who || !['accept','decline','condition'].includes(d.decision) || (d.decision==='condition' && (!condition || condition.length>120)) ||
        (request && d.escape!==undefined && (typeof d.escape!=='boolean' || d.escape && d.decision!=='accept')) ||
        Object.keys(d).some(k=>!['request','who','decision',...request?['escape']:[],...(d.decision==='condition'?['condition']:[])].includes(k))) {
        events.length=0; return result('Their decision could not be recorded. The request can be made again.');
    }
    const phase=d.decision==='accept'?'accepted':d.decision==='decline'?'declined':'conditional';
    emit({t:'helper.agreement',d:{who,phase,via:'agreement',request:id,at:s.scene.at,turn:s.turn,quote:source,...d.escape?{escapeTo:goal}:{},...(condition?{condition}:{})}});
    const name=called(s,content,who);
    const departure=d.escape && request ? rescueAgreement(s,content,request) : null;
    if(d.escape && !departure){events.length=0;return result('The agreed route is no longer available.');}
    if(departure)emit(departure);
    const line=departure ? rescueLine(s,departure.d,name)+' · no party share.':
        phase==='accepted' && request ? name+' agreed only to help in this fight. No journey agreed.':
        phase==='accepted' ? name+' agreed to fight at his side in this fight (help, no party: no share, no claim).'
        : phase==='declined' ? name+' declined to help.' : name+' will help only if: '+condition+' Not in the fight before that is met; nothing is booked.';
    return {...result(line),...(s.encounter ? {combatRequest:line} : {})};
}
