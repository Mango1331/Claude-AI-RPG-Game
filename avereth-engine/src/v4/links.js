// K5. Growth owns the proof, the player chooses a pair, and an encounter owns
// the single response opportunity. The narration and UI never grant a modifier.
import { protectiveEffect, renewProtection } from './protection.js';
import { skillOf } from '../content.js';
import { hash32 } from '../util.js';
import { canFight, visibleToPc } from '../party_line.js';
import { skillFightQualifies } from '../skills.js';
import { dangerKey, dangerRef, qualifiedHit } from './danger.js';

const profiles = { F:{fee:2,cap:6,pct:15}, E:{fee:3,cap:10,pct:15} };
const profileOf = skills => profiles[skills.every(k=>k.rank==='E')?'E':'F'];
const byId = (a,b)=>a.id<b.id?-1:a.id>b.id?1:0;
const keyOf = refs=>[...refs].sort(byId).map(r=>r.id+'@'+r.revision).join('+');
const ref = k=>({id:k.id, revision:hash32(JSON.stringify([k.rank,k.complexity,k.tags,k.aspects,k.attack,k.strikes,k.cost,
    k.range,k.ammo,k.activation,k.target,k.effects,k.base_skill,k.weapon_families,k.offhand,...(k.revision==null?[]:[k.revision])]))});
const disciplines = k=>[...k.tags].sort().join('+');

// Integrated extra-band movement belongs to the skill. No additional free step.
export function linkRole(k) {
    if (!k?.attack || (k.activation && k.activation!=='action') || k.basic || k.item || k.weapon_attack || !['F','E'].includes(k.rank) ||
        !(k.cost?.amount>0) || k.range?.area || (k.strikes ?? 1)!==1 || (k.attack.strikes ?? 1)!==1 ||
        k.effects?.some(e=>['area','reposition'].includes(e.kind))) return null;
    if (k.attack.uses==='ATK' && k.cost.resource==='sta' && k.tags?.some(t=>['Martial','Precision'].includes(t))) return 'weapon';
    if (k.attack.uses==='MATK' && k.cost.resource==='mp' && k.tags?.includes('Arcane')) return 'spell';
    return null;
}

// Only called for an evolution after defineSkill has validated the successor.
// A missing or unrelated history entry can never transfer an earned link.
export function linkSuccession(from,to) {
    if (!linkRole(from) || linkRole(from)!==linkRole(to) || disciplines(from)!==disciplines(to) ||
        to.origin?.kind!=='evolution' || to.base_skill!==(from.base_skill || (!from.dynamic ? from.id : undefined))) return null;
    return {from:ref(from),to:ref(to)};
}

function trace(sheet, original) {
    let current=original;
    for (const h of sheet.skill_history || []) {
        if (h.id!==current.id) continue;
        if (!h.link || h.link.from.id!==h.id || h.link.from.revision!==current.revision ||
            h.link.to.id!==h.evolved_to) return null;
        current=h.link.to;
    }
    return current;
}

function resolveEntry(state,content,entry) {
    const sheet=state.entities.pc.sheet;
    const refs=entry.definitionRefs.map(r=>entry.earned?trace(sheet,r):r);
    const skills=refs.map(r=>r && sheet.skills[r.id] && skillOf(content,r.id,state));
    if (skills.some((k,i)=>!linkRole(k) || ref(k).revision!==refs[i].revision) ||
        linkRole(skills[0])===linkRole(skills[1])) return null;
    return {skills,key:keyOf(refs),profile:profileOf(skills)};
}

function activePair(state,content) {
    const chosen=state.growth?.activeLink;
    const entry=chosen && state.growth.links?.[chosen.origin];
    const pair=entry?.earned && resolveEntry(state,content,entry);
    return pair && pair.key===chosen.key ? pair : null;
}

export function linkBook(state,content) {
    const active=state.growth?.activeLink;
    return Object.entries(state.growth?.links || {}).map(([origin,entry])=>{
        const current=resolveEntry(state,content,entry);
        const key=entry.earned && current?.key;
        const names=refs=>refs.map(r=>skillOf(content,r.id,state)?.name || r.id).join(' ↔ ');
        const name=current?names(current.skills):names(entry.definitionRefs);
        const last=entry.proofs.at(-1), p=current?.profile;
        const note=[entry.earned?'Earned':entry.proofs.length+'/'+entry.need+' distinct dangers',
            last && 'Last: '+last.actions.map(a=>(skillOf(content,a.skill,state)?.name || a.skill)+' ('+
                a.paid+' '+a.resource.toUpperCase()+', round '+a.round+')').join(' → '),
            current && current.key!==origin && 'From '+names(entry.definitionRefs)+
                (active?.key===key?'':' · confirm the new pair'),
            !current && 'Dormant · an incompatible or changed technique',
            p && 'Either direction. Hit the same enemy on your next turn. Use both actions and pay the next skill plus '+p.fee+
                ' of the first resource (STA or MP) for +'+p.pct+'% damage (up to '+p.cap+') or a '+p.cap+' HP barrier until your next turn.'
        ].filter(Boolean).join(' · ');
        return {name,note,origin,key,active:!!key && active?.key===key && active?.origin===origin};
    });
}

export function selectLink(state,content,key) {
    if (state.encounter || state.pending_combat?.length || state.mode!=='story' || state.entities.pc?.status==='dead')
        return {text:'Choose linked skills after combat.'};
    const option=linkBook(state,content).find(x=>x.key && x.key===key);
    if (!option && key!=='off') return {text:'No earned pair with these revisions. Check #skills.'};
    if (option?.active || !option && !state.growth?.activeLink) return {text:'The selection is unchanged.'};
    return {event:{t:'growth.linked',d:{choice:option?{origin:option.origin,key}:null}},
        text:option?'Linked '+option.name+'. '+option.note:'Link off. Both skills remain yours.'};
}

const present = (state,enc,target)=>canFight(enc,'pc',target) && visibleToPc(state,target) &&
    !['dead','expired'].includes(state.entities?.[target]?.status) && enc.combatants[target].current.hp>0 &&
    !enc.combatants[target].current.peace && !enc.combatants.pc.current.peace;

const sourceCredited=(entry,source)=>entry?.proofs.some(p=>dangerKey(p.sourceRef)===dangerKey(source));

// Call once per own turn, including an opening, after the entire legal phase.
// A secondary action within the phase never hides a qualifying primary blow.
export function noteLinkTurn({state,content,enc},records) {
    const pp=enc.pp;
    if (!pp) return;
    const previous=pp.linkHit, responding=!!enc.link;
    delete pp.linkHit;
    delete enc.link;
    const turn=(pp.linkTurn || 0)+1;
    if (pp.linkTurn) pp.linkTurn=turn;
    const r=records.find(x=>x.actor==='pc' && x.kind==='attack');
    if (!r || r.item || !r.cost?.amount || r.strikes?.length!==1 || !state.entities.pc.sheet.skills[r.skill]) return;
    const hit=r.strikes[0], k=skillOf(content,r.skill,state), role=linkRole(k);
    const foe=enc.combatants[hit.target], me=enc.combatants.pc;
    if (!role || !(hit.hp_after<hit.hp_before) || foe?.side!=='hostile' || foe.current.peace ||
        foe.current.surrendered || hit.target!==r.target || !visibleToPc(state,hit.target)) return;
    const source=dangerRef(state,enc,hit.target);
    pp.linkTurn=turn;
    const action={turn,round:r.round,skill:k.id,role,base:k.cost.amount,paid:r.cost.amount,resource:r.cost.resource};
    const now={definition:ref(k),action,target:hit.target,source};
    if (source && qualifiedHit(content,me,foe,k)) {
        if (previous && previous.target===hit.target && dangerKey(previous.source)===dangerKey(source) &&
            previous.action.role!==role && previous.action.skill!==k.id) {
            const refs=[previous.definition,now.definition].sort(byId), pairKey=keyOf(refs);
            const notes=(pp.linkNotes ||= {});
            // Keep one candidate per pair. A returning pack, including a candidate
            // from an older save, cannot take the slot of a new source.
            const kept=notes[pairKey], entry=state.growth?.links?.[pairKey];
            if (!kept || sourceCredited(entry,kept.sourceRef) && !sourceCredited(entry,source))
                notes[pairKey]={pairKey,definitionRefs:refs,fight:enc.id,sourceRef:source,targetRef:hit.target,
                    actions:[previous.action,action],direction:previous.action.role+'→'+role};
        }
        pp.linkHit=now;
    }
    if (responding || r.link || !present(state,enc,hit.target)) return;
    const pair=activePair(state,content);
    if (!pair?.skills.some(x=>x.id===k.id)) return;
    const next=pair.skills.find(x=>x.id!==k.id);
    enc.link={actor:'pc',target:hit.target,sourceAction:turn,sourceSkill:k.id,nextSkill:next.id,
        pairRevision:pair.key,dueOwnTurn:turn+1,window:hash32(JSON.stringify([enc.id,turn,pair.key,k.id,hit.target]))};
    r.linkReady={next:next.name,target:hit.target};
}

export function clearLostLink(state,enc,forced=false) {
    if (enc.link && (forced || !present(state,enc,enc.link.target))) delete enc.link;
    if (enc.pp?.linkHit && (forced || !present(state,enc,enc.pp.linkHit.target))) delete enc.pp.linkHit;
}

export function linkNotes(state,content,enc,combination) {
    const earned=new Set(linkBook(state,content).map(x=>x.key).filter(Boolean));
    const need=content.rules.growth.development.breakthrough_fights ?? 3;
    return Object.values(enc.pp?.linkNotes || {}).flatMap(note=>{
        const ids=note.definitionRefs.map(r=>r.id), pair=ids.join('+');
        const prior=state.growth?.links?.[note.pairKey];
        if (prior?.earned || earned.has(note.pairKey) || prior?.proofs.some(p=>p.fight===enc.id) ||
            sourceCredited(prior,note.sourceRef) || combination(state,content,pair) ||
            Object.values(state.growth?.evidence || {}).some(e=>e.kind==='combination' && e.pair===pair && e.fights.includes(enc.id)) ||
            !ids.every(id=>state.entities.pc.sheet.skills[id] && enc.pp.used?.[id] &&
                skillFightQualifies(state,content,enc,id)) ||
            keyOf(ids.map(id=>ref(skillOf(content,id,state))))!==note.pairKey) return [];
        return [{...note,need:prior?.need ?? need}];
    });
}

function renewalText(replaces) {
    return replaces?' · replaces '+replaces.rest+' barrier HP'+(replaces.longer?' for longer protection':''):'';
}

export function linkOptions(state,content,enc=state.encounter) {
    const w=enc?.link;
    if (!w || enc.current!=='pc' || enc.negotiation || w.actor!=='pc' || w.dueOwnTurn!==enc.pp?.linkTurn+1 ||
        !present(state,enc,w.target)) return [];
    const pair=activePair(state,content);
    if (!pair || pair.key!==w.pairRevision) return [];
    const source=pair.skills.find(k=>k.id===w.sourceSkill);
    const next=pair.skills.find(k=>k.id===w.nextSkill);
    if (!source || !next || source===next) return [];
    const {pct,cap,fee}=pair.profile;
    const {illegal,replaces}=renewProtection(enc,'pc','pc','ward',cap);
    // Keep the former provider private. A longer duration may replace a
    // stronger barrier, so announce the trade before charging either price.
    const renewal=illegal ? {illegal} : replaces ? {replaces:{rest:replaces.rest,longer:replaces.longer}} : {};
    return ['pierce','ward'].map(mode=>({
        ...(mode==='ward' ? renewal : {}),
        kind:'attack',target:w.target,skill:next.id,link:{mode,window:w.window},
        bonusCost:{resource:source.cost.resource,amount:fee},cap,pct,
        label:next.name+' · '+(mode==='pierce'?'Linked Pierce +'+pct+'% (max '+cap+')':'Linked Ward '+cap+' HP'+renewalText(replaces))+
            ' · +'+fee+' '+source.cost.resource.toUpperCase()+' · full turn'
    }));
}

export function checkLink({state,content,enc},actor,target,skill,extra) {
    const l=extra.link;
    if (actor!=='pc' || !l || !['pierce','ward'].includes(l.mode) || Object.keys(l).some(k=>!['mode','window'].includes(k)) ||
        extra.move || extra.autoNormalMove || extra.item || extra.burst || extra.field || extra.crowd || extra.opening)
        return {illegal:'A link requires a single attack and your entire turn.'};
    const candidate=linkOptions(state,content,enc).find(a=>a.link.mode===l.mode && a.target===target &&
        a.skill===skill && a.link.window===l.window);
    if (!candidate) return {illegal:'This link is no longer available. Review the current target and skills.'};
    if (candidate.illegal) return {illegal:candidate.illegal};
    const {bonusCost,cap,pct,replaces}=candidate;
    if (!(enc.combatants.pc.current[bonusCost.resource]>=bonusCost.amount))
        return {illegal:'A linked attack also costs '+bonusCost.amount+' '+bonusCost.resource.toUpperCase()+'.'};
    return {bonusCost,link:{mode:l.mode,cap,pct,...(replaces?{replaces}:{})}};
}

export function linkedWard(enc,skill,cap) {
    return protectiveEffect(enc,'pc','pc',skill,{kind:'barrier',value:cap,hp:cap,source:'pc',
        expires:'start_of_source_next_turn',name:'Linked Ward',round:enc.round},'ward');
}

// A narrow deterministic shortcut for the one bound target. Exact phrases only:
// a negation, a second action or a quoted spell is never a paid instruction.
export function linkText(state,content,text) {
    const m=/^(?:(?:I (?:use|choose) )?linked (pierce|ward)|(?:ich (?:nutze|wähle) )?verknüpften (durchschlag|schutz))[.!]?$/iu.exec(text.trim());
    if (!m) return null;
    const mode=/pierce|durchschlag/i.test(m[1] || m[2])?'pierce':'ward';
    const a=linkOptions(state,content).find(x=>x.link.mode===mode);
    if (!a) return {refuse:'No open link for that choice.'};
    if (a.illegal) return {refuse:a.illegal};
    const {kind,target,skill,link}=a;
    return {kind,target,skill,link,id:'link.'+link.window};
}

export function linkReceipt(r) {
    if (!r.link || !r.bonusCost) return '';
    const b=r.bonusCost;
    return ' · '+(r.link.mode==='ward'?'Linked Ward '+r.link.cap+' until your next turn'+renewalText(r.link.replaces):'Linked Pierce')+
        ' · '+b.resource.toUpperCase()+' '+b.before+'→'+b.after;
}
