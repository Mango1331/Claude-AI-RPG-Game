import {cargoReceivers} from './v4/field_cargo.js';
import {secureChoice} from './v4/monster_patterns.js';
import {wildChoices} from './v4/wild_search.js';
import { canExplore } from './v4/atlas_access.js';
import { weaponChange } from './combat.js';
import {trailAt} from './v4/trails.js';
import { huntSearchChoice } from './v4/quarry.js';
import { fieldChoices } from './v4/field_action.js';
import { hasPartner } from './combat_roles.js';
import { compactCampaign } from './v4/campaign_start.js';
import { lineBand, projectedStep,projectMove,visibleToPc } from './party_line.js';
import {negotiators,checkTerms,counterConsentError,identifiesRecipient,literalQuote,offeredTerms} from './v4/surrender.js';
// Host-owned typed choices. These are inputs to the existing Engine, never events or model authority.
import { hash32, clone, BANDS } from './util.js';
import { sprintCost, actionsOf, deriveCharacter, sheetNeed, sheetSprintCost } from './derived.js';
import { rulesetOf, skillOf, itemEffectOf } from './content.js';
import { protectionFamily } from './v4/protection.js';
import { protectionTargets, reachOnly, attackAction, skillAction, itemAction, orderedPhase, combatSlot, initEncounter, joinHelper, addCombatant, alive, sprintAction, moveAction, chaseOdds, refillQuiver } from './combat.js';
import { knownHandle, knownRole, visibleHere } from './ui/model/visibility.js';
import { linkOptions } from './v4/links.js';
import { interceptors, attackTargetHere, tacticalHere, sideOf, sceneStep, sceneSprint, aimedSide, quarryOf } from './v4/scene_handles.js';
import { tradeObject, heldUnits } from './v4/trade.js';
import { statusOf } from './knowledge.js';
import { restoreOf, restoreEffect, restoreText, useOf, profileOf, namedSource } from './v4/items.js';
import { stoneActivation } from './v4/growth.js';
import { returnStone } from './v4/living.js';
import { groupJoiners, waitingCompany } from './v4/group_combat.js';
import { joinableHelpers } from './v4/fight_help.js';
import { materialise,caughtBy,burstOf } from './engine.js';
import { Dice } from './rng.js';
import { applyEvent } from './state.js';
import { isGroupCreature } from './delta.js';
import { tradeDraft, tradeCommands, boundTradeCommand } from './trade_input.js';
import { previewQuestAcceptance, previewCommand } from './v4/commands.js';
import { hallOf, membership } from './v4/domain.js';
import { contractReady, contractSettlement, deskStaff, DESK_ROLE, feeOf } from './v4/guild.js';
import { isV2 } from './v4/contract_terms.js';
import { travelChoice, travelCommands, stealthOf } from './v4/travel_options.js';
import { placeName } from './v4/domain.js';

const canonical = x => JSON.stringify(x,(_k,v)=>v && typeof v==='object' && !Array.isArray(v)
    ? Object.fromEntries(Object.keys(v).sort().map(k=>[k,v[k]])) : v);
export const actionInputHash = input => input ? hash32(canonical(input)) : null;
// Derived views and timing diagnostics cannot authorize a different action. Keep the
// complete gameplay payload, input binding, extraction outcome and swipe identity.
const callProof = call => {
    if (!call || typeof call !== 'object') return call;
    const {ms, prompt, cached, completion, reasoning, ...kept} = call;
    return kept;
};
function revisionRecord(record) {
    if (!record) return record;
    const {panel, hud, reply_view, perf, narration, ...proof} = record;
    if (narration?.empty) proof.narration = {empty:true};
    for (const key of ['extraction', 'plan', 'interp', 'board', 'forge']) {
        const value = proof[key];
        if (!value || typeof value !== 'object' || Array.isArray(value)) continue;
        const {ms, llm, ...rest} = value;
        proof[key] = rest;
    }
    // G4 (.305 counter-review): a local combat round's and a party call's timing and token counts are diagnostics of the
    // run, not of the play. Its round, beats, grants, minutes and voice, and a commentary's words, stay in the stamp.
    if (proof.combat_local && typeof proof.combat_local === 'object') {
        const {ms, end_ms, comment, ...local} = proof.combat_local;
        if (comment && typeof comment === 'object') { const {ms: _ms, call, ...said} = comment; local.comment = said; }
        proof.combat_local = local;
    }
    if (proof.party_call) proof.party_call = callProof(proof.party_call);
    if (Array.isArray(proof.party_calls)) proof.party_calls = proof.party_calls.map(callProof);
    if (Array.isArray(proof.events)) proof.events = proof.events.map(event => {
        if (!['cmd.interpreted', 'extract.applied', 'extract.failed'].includes(event?.t) || event.d?.ms === undefined) return event;
        const {ms, ...data} = event.d;
        return {...event, d: data};
    });
    return proof;
}
export function actionPrefix(chat, end = chat.length) {
    const compact = compactCampaign(chat);
    return hash32(canonical(chat.slice(0, end).filter(m => !m.avereth_inactive && !m.avereth_unplayed).map(m => ({
        user: !!m.is_user, system: !!m.is_system, text: m.mes, swipe: m.swipe_id ?? 0,
        record: compact ? revisionRecord(m.extra?.avereth) : m.extra?.avereth,
        ...(compact && m.extra?.avereth_action_input ? {input: m.extra.avereth_action_input} : {}),
    }))));
}
export const actionInputOf = msg => msg?.extra?.avereth_action_input || null;
const refusal = reason => ({ok:false,reason});
/** User29 P01: on the party line with foes on both sides a step without a target needs his choice of side. */
const SIDE_CHOICE = 'Choose a target to the left or right.';
export const sideChoice = (state,dir) => !!state?.encounter?.line && /^Choose which side/.test(projectedStep(state.encounter,'pc',dir,null,{state}).illegal || '');
const sideRefusal = (illegal) => refusal(/^(?:Sprint: )?Choose which side/.test(illegal || '') ? SIDE_CHOICE : illegal);
/**
 * User29 P01/P04 (Fachplan §5.2, GPT-FP01): what his step or sprint changes, by the very functions that book it – before a
 * fight sceneStep / sceneSprint, in one moveAction / sprintAction on a copy of the fight. A view of the world as it stands
 * now, no promise for after the others' turns. Returns [{id, from, to}] or null (no legal step).
 */
export function stepPreview(state,content,kind,dir,target=null,direction) {
    if(!state.encounter) {
        if(kind==='sprint') { const r=sceneSprint(state,{dir,target}); return r.none ? null : r.moved; }
        return sceneStep(state,{move:dir,moveTarget:target});
    }
    const enc=clone(state.encounter),ctx={enc,content,state,c:true};
    const bandsOf=e=>Object.fromEntries(Object.values(e.combatants).filter(c=>c.id!=='pc' && visibleToPc(state,c.id) && alive(c)).map(c=>[c.id,e.line ? lineBand(e.line,'pc',c.id) : c.current.band]));
    const before=bandsOf(enc);
    const r=kind==='sprint' ? sprintAction(ctx,'pc',dir,target,{direction}) : moveAction(ctx,'pc',dir,target,{direction});
    if(r?.illegal) return null;
    const after=bandsOf(enc);
    return Object.keys(before).filter(id=>before[id]!==after[id]).map(id=>({id,from:before[id],to:after[id]}));
}
function previewEncounter(state,content,target,act={}) {
    // A known person's delayed profile uses the existing resolver on a private copy. No authoritative
    // event/RNG counter changes, no initiative roll or combat simulation. Names never create an entity.
    const at=clone(state),dice=new Dice(state.rng.seed,state.rng.n);
    if(!attackTargetHere(state,target) || isGroupCreature(content,state.entities[target])) return null;
    const area=!!skillOf(content,act.skill,state)?.effects?.some(e=>e.kind==='area');
    const burst=act.item ? burstOf(state,content,act) : [];
    const others=caughtBy(state,content,{...act,target,burst});
    const leads=[...new Set([target,...others])];
    const exclude=Object.keys(at.encounter?.combatants || {});
    const fresh=leads.filter(id=>!exclude.includes(id));
    const attacked=waitingCompany(at,target) ? [...fresh,target] : fresh;
    const group=groupJoiners(at,content,attacked,{c:true,pcAttacks:!!fresh.length,attacked,exclude});
    const ids=[...new Set([...leads,...group.now])];
    const helpers=joinableHelpers(at,at.encounter?exclude:ids);
    for(const id of [...ids,...helpers.map(h=>h.id)])if(!at.entities[id].profile && !at.entities[id].sheet)materialise(at,content,dice,e=>applyEvent(at,e),id);
    const side=id=>area && leads.includes(id) ? aimedSide(at,id,target) : 'hostile';
    if(at.encounter) {
        for(const h of helpers)joinHelper(at.encounter,at,content,h,{c:true});
        for(const id of ids)if(!at.encounter.combatants[id])addCombatant(at.encounter,at,content,id,side(id),null,{c:true});
        return at.encounter;
    }
    return initEncounter(at,content,null,{actor:'pc',target},ids.map(id=>({id,side:side(id)})),'preview',{c:true,preview:true,helpers});
}
const way=s=>s.direction ? {direction:s.direction} : {};
const quietStep=s=>s.stealth===true ? {manner:{kind:'stealth',scope:'action'}} : {};
export function lowerActionSelection(selection,state,content) {
    const s=selection;
    if(s.kind==='surrender')return {route:'v3',intent:{kind:s.kind,target:s.target,terms:s.terms,...s.group===true?{group:true}:{}}};
    if(s.kind==='negotiation_answer')return {route:'v3',intent:{kind:s.kind,accept:s.accept}};
    if (['move','sprint'].includes(s.kind) && interceptors(state,{...s,...quietStep(s)}).length)
        return {route:'v3',intent:{kind:s.kind,dir:s.dir,target:s.target ?? null}};
    if(s.kind==='secure')return {route:'v3',intent:{kind:'secure',anchorRef:s.anchorRef,intentId:s.intentId}};
    if(s.kind==='switch_weapon')return {route:'v3',intent:{kind:s.kind,object:s.object}};
    // .318: a refill of the quiver from his reserve, a minor action of a fight
    if(s.kind==='refill')return {route:'v3',intent:{kind:'refill',...(s.ammo?{ammo:s.ammo}:{})}};
    if(s.kind==='hold' || s.kind==='sidestep' || s.kind==='flee')return {route:'v3',intent:{kind:s.kind,...s.kind==='flee' && s.together?{together:true}:{}}};
    if(s.kind==='quest.accept')return {route:'v4',commands:[{seq:1,type:'quest.accept',quest:s.quest}]};
    // User29 P02 (GPT-FP01): a selection that carries move_target names his step's aim itself, null too (on purpose
    // none: the P01 rule); an older one without the field keeps the step toward the one he attacks
    // .318: ammo, the sort of arrow he chooses for this shot (it stays his choice for the next)
    if (s.kind==='attack' && s.link) {
        const act={kind:'attack',skill:s.skill,target:s.target,link:s.link,...(s.ammo?{ammo:s.ammo}:{})};
        return {route:'v3',intent:{...act,target_how:'hud',phase:[act]}};
    }
    if(s.kind==='attack')return {route:'v3',intent:{kind:'attack',...way(s),skill:s.skill,target:s.target,target_how:'hud',move:s.approach?'closer':null,move_target:s.approach?(Object.hasOwn(s,'move_target')?s.move_target:s.target):null,...(s.ammo?{ammo:s.ammo}:{})}};
    if(s.kind==='skill')return {route:'v3',intent:{kind:'skill',...way(s),skill:s.skill,target:s.target || null,dir:s.dir || 'away'}};
    // MV-12: a quiet step of the scene (no fight runs or begins) is moveStep's own stealth manner, rolled there
    if(s.kind==='move')return state?.encounter ? {route:'v3',intent:{kind:'move',...way(s),dir:s.dir,target:s.target}} : {route:'v4',commands:[{seq:1,type:'move',dir:s.dir,target:s.target ?? null,...quietStep(s)}]};
    // User29 P04: before a fight (none runs or begins) a sprint is the scene's two steps (src/v4/commands.js moveStep)
    if(s.kind==='sprint')return !state?.encounter && !state?.pending_combat?.length ? {route:'v4',commands:[{seq:1,type:'move',dir:s.dir,target:s.target ?? null,sprint:true}]}
        : {route:'v3',intent:{kind:'sprint',...way(s),dir:s.dir,target:s.target ?? null}};
    const o=tradeObject(state,content,s.object),fx=o && itemEffectOf(content,o);
    if(fx?.attack)return {route:'v3',intent:{kind:'attack',skill:fx.id,item:o.id,target:s.target,target_how:'hud',move:null,move_target:null}};
    if(state.encounter && restoreOf(content,o))return {route:'v3',intent:{kind:'item',item:o.id}};
    return {route:'v4',commands:[{seq:1,type:'use',object:o.id,qty:1}]};
}
// An open attack commits the player's first regular turn. A faster foe can
// act on either side of it. Ambush spends only the opening action, so even
// faster foes get at most one turn before the next choice. Ties stay open.
function firstUp(state,enc) {
    const pc=enc?.combatants?.pc;
    if(state.encounter || !pc)return {};
    const foes=Object.values(enc.combatants).filter(c=>c.side==='hostile' && alive(c) && visibleToPc(state,c.id));
    const ahead=foes.filter(c=>c.fixed.init>=pc.fixed.init).map(c=>c.id);
    const count=enc.ambush?ahead.length:foes.length;
    return {...(!enc.ambush && ahead.length?{ahead}:{}),...(count>1?{responders:count}:{})};
}
// The legal path is the ordinary step checked by reachOnly, even for an extra-band skill.
function approachPreview(partial) {
    return {approach_only:true,attack_not_made:partial.illegal,move:partial.move,costs:[]};
}
function validatePhase(selection,state,content,projection) {
    if (!selection.id || typeof selection.id !== 'string' || Object.keys(selection).some(k => !['id','kind','steps'].includes(k)) ||
        !Array.isArray(selection.steps) || selection.steps.length !== 2 ||
        selection.steps.some(s => !s || !['attack','skill','move','use','sidestep','flee','surrender','switch_weapon','refill','secure'].includes(s.kind) || s.approach))
        return refusal('Invalid combination');
    const target = selection.steps.find(a => a.kind === 'attack' || a.kind === 'use' && a.target)?.target;
    const steps=selection.steps.map(s=>s.kind==='use' && (!content.rules?.fe?.belt || s.target) ? {kind:'attack',target:s.target,item:s.object,skill:itemEffectOf(content,tradeObject(state,content,s.object))?.id} : s);
    const enc = target ? previewEncounter(state,content,target,{...steps.find(s=>s?.kind==='attack'),phase:steps}) : state.encounter;
    if (projection) projection.enc=enc;
    // N10 B / N5 B (HUD matrix, ENT-421/426): before a fight his step closer and then an attack on one unaware of him is
    // the concealed approach, as in free text (src/v4/planner.js mapPlan): one opening action, the step inside the strike
    // (Ambush rules unchanged); with the attack still out of reach after the step, the step is the scene's and the attack
    // is not made (src/engine.js approachBeforeFight). The selection stays what he chose; only its lowering is the
    // concealed approach. Any other combination of an ambush still asks for the attack alone.
    const [first,second] = selection.steps;
    if (!state.encounter && first.kind==='move' && first.dir==='closer' && second.kind==='attack' && (first.target==null || first.target===second.target)
        && state.scene?.awareness?.[second.target]==='unaware') {
        // User29 P02: the step's own aim goes with it (a step without one stays without one, never the attack's foe)
        const single = {id:selection.id,kind:'attack',skill:second.skill,target:second.target,approach:true,...(first.target==null?{move_target:null}:{}),...(second.band!==undefined?{band:second.band}:{}),...(second.aim!==undefined?{aim:second.aim}:{}),...(second.ammo!==undefined?{ammo:second.ammo}:{})};
        const checked = validateActionSelection(single,state,content,{projection});
        const resource = skillOf(content,second.skill,state)?.cost?.resource;
        if (checked.ok) return {...checked,preview:{...checked.preview,costs:checked.preview.cost && resource?[{amount:checked.preview.cost,resource}]:[]}};
        const partial=enc && reachOnly({enc,state,content,c:true},second,first);
        if(!partial || partial.refuse) return partial?.refuse ? refusal(partial.refuse) : checked;
        return {ok:true,mapped:lowerActionSelection(single,state,content),preview:approachPreview(partial)};
    }
    if (!state.encounter && enc?.ambush) return refusal('Ambush allows one opening action. Choose the attack alone.');
    if (!enc || !state.encounter && !target) return refusal('Combos require a regular combat turn or an open first strike');
    const projected = {...state, encounter:enc};
    const phase = [];
    let at = projected;
    for (const step of selection.steps) {
        if (step.kind==='switch_weapon' && !state.encounter) return refusal('Requires combat');
        const checked = validateActionSelection(step, at, content, {ordered:true});
        if (step.kind==='switch_weapon' && checked.ok) at=weaponChange(at,content,step.object).state;
        if (!checked.ok) return checked;
        if (checked.mapped.route !== 'v3') return refusal('This is not a combat action');
        phase.push(checked.mapped.intent);
    }
    const checked = orderedPhase({enc,content,state:projected,c:true},phase,{preview:true,projection});
    // N5 B (Mechanikrunde, ENT-421): his step closer first and then an attack still out of reach after it: the step is
    // made and the attack is not, as in free text; before a fight src/engine.js approachBeforeFight, in a fight his
    // Turn's step (src/combat.js, N10 B HUD matrix: the HUD no longer refuses what free text books); nothing else is
    if(checked.illegal) {
        const partial=phase[1]?.kind==='attack' && reachOnly({enc,content,state:projected,c:true},phase[1],phase[0]);
        if(!partial || partial.refuse) return refusal(partial?.refuse || checked.illegal);
        return {ok:true,mapped:{route:'v3',intent:{...phase[1],phase}},preview:approachPreview(partial)};
    }
    const lead = phase.find(a => a.kind === 'attack') || phase.find(a => combatSlot(a,content,state) === 'major') || phase[0];
    const attack = checked.records.find(r => r.kind === 'attack');
    const restore = checked.records.find(r => r.kind === 'item')?.restore;
    // .280 (Fable F17, FV4, ENT-308): a band he chose is his choice and is kept (no silent turn to another band); a foe he
    // chose stays his target when it moves before his own turn (the attack is checked again there and must be legal)
    const aimed=selection.steps.findIndex(step=>step.kind==='attack' && step.band);
    if(aimed>=0) {
        if(selection.steps[aimed].band!==attack?.area_band) return refusal('The selected range has changed. Select again.');
        if(selection.steps[aimed].aim!=='target') phase[aimed].expected_band=attack.area_band;
    }
    const protection=checked.records.find(r=>r.protection)?.protection;
    return {ok:true,mapped:{route:'v3',intent:{...lead,phase}},preview:{...(protection?{protection}:{}),targets:attack?.targets.filter(id=>visibleToPc(state,id)), band:attack?.area_band??attack?.band, area_band:attack?.area_band, paths:checked.records.flatMap((r,i)=>{
        const m=r.move||r;
        return Number.isFinite(m.from)?[{from:m.from,to:m.to,...m.via!=null?{via:m.via}:{},when:i>checked.records.indexOf(attack) && attack?'after':'before'}]:[];
    }), ...(restore ? {restore} : {}), costs:checked.records.filter(r=>r.cost).map(r=>r.cost),...firstUp(state,enc)}};
}

/**
 * UI masterplan §5.3: the table of the typed selections added since E1. Each type names its fields, its check (made on
 * choosing and again before it is executed), its lowering to the existing engine commands, the fields the planner binds
 * in a mixed turn, and whether the host keeps its details (host-guided: the planner only places it in its plan, the host
 * puts its own checked command back). The older combat, trade and contract types stay in their proven code below.
 */
// The clerk must be both authorized by the world and recognizable to the player.
// A private occupation or a hidden person cannot enable a desk shortcut.
export function registrationClerks(state, content) {
    if (!hallOf(state, state.scene.at) || membership(state)) return [];
    return deskStaff(state).filter(id => visibleHere(state, id)
        && [knownRole(state, id), knownHandle(state, content, id)].some(label => DESK_ROLE.test(label)));
}

export function registrationCommand({ clerk, fee }) {
    // Handel Stufe 3 (cmd-2.0): der Betrag steht in gold; hudClerk macht die Zahlung zur Registrierung am Schalter
    return { seq: 1, type: 'pay', for: 'Guild registration', to: clerk, hudClerk: clerk, gold: fee,
        quote: 'I pay the clerk ' + fee + ' gold for Guild registration and give my name.' };
}

export const SELECTION_TYPES = {
    'guild.register': {
        fields: ['clerk', 'fee'],
        check(s, state, content) {
            const why = storyBlocked(state) || (membership(state) && 'You are already registered.')
                || (s.fee !== feeOf(content) && 'The fee has changed.')
                || (!registrationClerks(state, content).includes(s.clerk) && 'No guild clerk in sight.')
                || (state.entities.pc.sheet.gold < s.fee && 'Not enough gold to register.');
            if (why) return refusal(why);
            const command = registrationCommand(s);
            const r = previewCommand(state, content, command);
            if (r.status !== 'resolved' || !r.events.some(e => e.t === 'guild.registered')
                || !r.events.some(e => e.t === 'coin.changed' && e.d.id === 'pc' && e.d.delta === -s.fee))
                return refusal('Registration is unavailable right now.');
            return { ok: true, mapped: { route: 'v4', commands: [command] }, preview: { fee: s.fee } };
        },
        bound(s) { return [registrationCommand(s)]; },
    },
    go: {
        fields: ['move', 'to', 'gate', 'enter', 'stealth', 'label'],
        hostGuided: true,
        check(s, state, content) {
            if (!['go', 'continue'].includes(s.move) || ['gate', 'enter', 'stealth'].some(k => s[k] !== undefined && typeof s[k] !== 'boolean')
                || (s.label !== undefined && typeof s.label !== 'string')) return refusal('Invalid travel selection');
            const o = travelChoice(state, content, { kind: s.move, to: s.to ?? null, gate: !!s.gate, enter: !!s.enter });
            if (!o) return refusal('This destination is no longer available from here.');
            return { ok: true, mapped: { route: 'v4', commands: travelCommands(o, { stealth: !!s.stealth, quote: travelQuote(state, o) }) }, preview: { label: o.label, stealth: s.stealth ? stealthOf(o) : null } };
        },
        // the planner binds a travel step by its kind and destination only; gate, entry and stealth are the host's
        bound(s) { return s.move === 'continue' ? [{ seq: 1, type: 'journey.continue' }] : [{ seq: 1, type: 'go', to: s.to }]; },
        // Fachplan Reise/Ort/Szene §7.1 (E3): the go's optional planner fields (cmd-1.11) may stand in the bound step too; the
        // host puts its own command back, its relation set by the HUD (travel_options.js)
        ignored: ['within', 'manner', 'gateFirst', 'relation', 'mark', 'after', 'guide', 'alone'],
    },
    // E6 (UI masterplan §6.6, action catalog §3.1): the Guild's board and contracts as typed turns. The same fields as the
    // planner commands; lowered to them; the handler decides as for any planned command (a check here is only the
    // early, readable refusal of what it would refuse)
    'guild.promote': {
        fields:['rank'],
        check(s,state,content) {
            const why=storyBlocked(state);
            if(why || !s.rank || membership(state)?.rank!==s.rank) return refusal(why || 'Guild rank changed.');
            const commands=this.bound(s);
            const test=previewCommand(state,content,commands[0]);
            if(test.status!=='resolved' || !test.events.some(e=>e.t==='guild.promoted')) return refusal(test.reason || 'Promotion unavailable.');
            return {ok:true,mapped:{route:'v4',commands},preview:{}};
        },
        bound(){ return [{seq:1,type:'guild.promote'}]; },
    },
    'wild.search': {
        fields:['at','key','label'],
        check(s,state,content) {
            if (s.at!==state.scene.at || !wildChoices(state,content).some(o=>o.key===s.key && o.label===s.label))
                return refusal('The signs have changed. Check the area again.');
            return {ok:true,mapped:{route:'v4',commands:this.bound(s)},preview:{}};
        },
        bound(s) {
            return [{seq:1,type:'activity',kind:'search',wildRef:s.key,what:s.label,quote:s.label}];
        },
    },
    'area.explore': {
        fields:['at','tracks','trailRef','label'],
        check(s,state,content) {
            if (s.trailRef!==undefined) {
                const t=trailAt(state,s.at);
                if (!s.tracks || !t?.active || t.id!==s.trailRef || t.label!==s.label) return refusal('Trail changed.');
            }
            if(typeof s.tracks!=='boolean' || !canExplore(state,content,s.at)) return refusal('Explore this area on arrival.');
            return {ok:true,mapped:{route:'v4',commands:this.bound(s)},preview:{}};
        },
        bound(s) {
            if(s.trailRef) return [{seq:1,type:'activity',kind:'search',what:s.label,trailRef:s.trailRef,quote:s.label}];
            const what=s.tracks?'wildlife tracks':'local landmarks';
            return [{seq:1,type:'activity',kind:'search',what,quote:'I search for '+what}];
        },
    },
    'hunt.search': {
        fields:['quest','species'],
        check(s,state,content) {
            const choice=huntSearchChoice(state,content,state.quests[s.quest]);
            if (!choice || choice.species!==s.species) return refusal('That hunt is unavailable here.');
            return {ok:true,mapped:{route:'v4',commands:this.bound(choice)},preview:{}};
        },
        bound(s){return [{seq:1,type:'activity',kind:'search',what:s.species,quote:'I search for '+s.species}];},
    },
    'field.clear': {
        fields: ['target'],
        check(s, state, content) {
            const work = fieldChoices(state).find(o => o.act === 'clear' && o.id === s.target);
            const why = storyBlocked(state);
            if (why || !work || tacticalHere(state,{friendly:false}).length) return refusal(why || 'Field work unavailable or unsafe.');
            return {ok:true, mapped:{route:'v4',commands:this.bound(s)},preview:{label:work.label}};
        },
        bound(s) { return [{seq:1,type:'field',act:'clear',target:s.target}]; },
    },
    'board.read': {
        fields: ['rank'],
        check(s, state, content) {
            if (s.rank != null && !content.rules.guild.ranks.includes(s.rank)) return refusal('Unknown rank');
            const why = storyBlocked(state) || (!hallOf(state, state.scene.at) && 'Visit a guild hall to see the board.');
            if (why) return refusal(why);
            return { ok: true, mapped: { route: 'v4', commands: [{ seq: 1, type: 'board.read', rank: s.rank ?? null }] }, preview: { label: 'Read guild board' } };
        },
        bound(s) { return [{ seq: 1, type: 'board.read', rank: s.rank ?? null }]; },
    },
    'quest.turn_in': {
        // MV-03 (.317): partial — his explicit choice to settle a reached partial tier (the handler's typed field, cmd-1.10),
        // a button of its own in the contract sheet; never read from words and never the default of a turn-in
        fields: ['quest', 'partial'],
        check(s, state, content) {
            const q = state.quests?.[s.quest];
            const why = storyBlocked(state) || ((!q || q.kind !== 'guild_contract' || q.status !== 'active') && 'This quest is no longer active.')
                || (!hallOf(state, state.scene.at) && 'Turn in quests at a guild hall.')
                || (s.partial != null && s.partial !== true && 'Unknown partial choice.')
                || (s.partial === true && (!isV2(q) || !q.tiers?.partial) && 'This contract has no partial tier.');
            if (why) return refusal(why);
            const partial = s.partial === true;
            // .281 Gegenreview 2 (Fachplan D §8.3 N3, ENT-120 O4-C; one gate with the desk and the planner path): a contract
            // v2 by what the desk settles at this turn-in (contractSettlement): its full goal, or its reached partial tier
            // where the full goal can no longer be met (the authorized hand-over of the tier, T1)
            if (q.paths && state.scene.at !== q.source.board) return { ok:false, reason:'Return to the issuing hall.' };
            const ready = isV2(q) ? contractSettlement(state, content, q, { partial }) : contractReady(state, content, q, { c: true });
            if (!ready.ok) return refusal(`Not ready to turn in ${ready.reason || 'result pending'}.`);
            // a partial settlement only where the full goal is not met: with the full goal met the desk pays it in full
            if (partial && ready.result !== 'partial') return refusal('The full goal is met: the desk settles it in full.');
            // the desk itself on a private copy: what it pays and books (nothing changes)
            const r = previewCommand(state, content, { type: 'quest.turn_in', quest: q.id, ...(partial ? { partial: true } : {}) });
            if (r.status !== 'resolved') return refusal(r.reason || 'The guild cannot accept this yet.');
            const paid = r.events.filter((e) => e.t === 'coin.changed' && e.d.id === 'pc').reduce((n, e) => n + (e.d.delta || 0), 0);
            // Only the share this settlement would actually book for the player.
            const xp = r.events.filter(e => e.t === 'xp.changed' && e.d.id === 'pc' && e.d.quest === q.id)
                .reduce((n, e) => n + e.d.amount, 0);
            return { ok: true, mapped: { route: 'v4', commands: [{ seq: 1, type: 'quest.turn_in', quest: q.id, ...(partial ? { partial: true } : {}) }] }, preview: { label: q.title, pay: isV2(q) ? ready.amounts.pay_gold ?? 0 : q.payout_gold, net: paid, xp, ...(partial ? { partial: ready.tier } : {}) } };
        },
        bound(s) { return [{ seq: 1, type: 'quest.turn_in', quest: s.quest, ...(s.partial === true ? { partial: true } : {}) }]; },
    },
    'quest.abandon': {
        fields: ['quest'],
        confirm: true,
        check(s, state, content) {
            const q = state.quests?.[s.quest];
            const why = storyBlocked(state) || ((!q || q.status !== 'active') && 'This quest is no longer active.');
            if (why) return refusal(why);
            const desk = !!hallOf(state, state.scene.at);
            const slip = Object.values(state.objects || {}).some((o) => (o.for_quests || []).includes(q.id) && o.holder?.entity === 'pc' && o.kind === 'document');
            return { ok: true, mapped: { route: 'v4', commands: [{ seq: 1, type: 'quest.abandon', quest: q.id }] },
                preview: { label: q.title, guild: q.kind === 'guild_contract', desk, slip } };
        },
        bound(s) { return [{ seq: 1, type: 'quest.abandon', quest: s.quest }]; },
    },
    // E7 (action catalog §3.2, F2): handing something over is a turn with its story (a person is involved), confirmed in
    // the pane (D3: it is his at once). The handler books it as for a planned give: present recipient, no consent check
    // of the NPC (existing behaviour, unchanged; masterplan §5.7 M9)
    give: {
        fields: ['object', 'qty', 'to'],
        confirm: true,
        check(s, state, content) {
            const why = storyBlocked(state);
            if (why) return refusal(why);
            const o = tradeObject(state, content, s.object);
            if (!o || o.holder?.entity !== 'pc' || !heldUnits(state, o.id)) return refusal('You are not carrying that.');
            if (s.qty != null && (!Number.isInteger(s.qty) || s.qty < 1 || s.qty > heldUnits(state, o.id))) return refusal('Invalid quantity');
            const to = state.entities?.[s.to];
            if (typeof s.to !== 'string' || s.to === 'pc' || to?.kind !== 'npc' || statusOf(state, s.to) === 'dead' || !(state.scene.present || []).includes(s.to))
                return refusal('That person is not here.');
            if (o.fieldCargo && !cargoReceivers(state,o).includes(s.to))
                return refusal('Only the clerk on duty at the Alderwatch Guild hall can receive this case.');
            return { ok: true, mapped: { route: 'v4', commands: [{ seq: 1, type: 'give', object: o.id, to: s.to, ...(s.qty ? { qty: s.qty } : {}) }] },
                preview: { label: `${o.name} to ${knownHandle(state, content, s.to)}`, qty: s.qty ?? null } };
        },
        bound(s) { return [{ seq: 1, type: 'give', object: s.object, to: s.to, qty: s.qty ?? null }]; },
    },
    // E8 (action catalog §3.6): his answer to a development the engine offers (a Passive, a Skill or its evolution, the E
    // class choice: one of its options as `offer`); final, confirmed in the pane; checked by the handler on a copy
    'development.accept': {
        fields: ['offer', 'replace'],
        confirm: true,
        check(s, state, content) { return growthCheck(state, content, { type: 'development.accept', offer: s.offer, replace: s.replace ?? null }); },
        bound(s) { return [{ seq: 1, type: 'development.accept', offer: s.offer, replace: s.replace ?? null }]; },
    },
    'development.decline': {
        fields: ['offer'],
        confirm: true,
        check(s, state, content) { return growthCheck(state, content, { type: 'development.decline', offer: s.offer }); },
        bound(s) { return [{ seq: 1, type: 'development.decline', offer: s.offer }]; },
    },
    // E8 (action catalog §3.7): studying a manual he holds, practising a Skill he knows, training a stat, a teacher who
    // committed to teach him: the planner's activity with its duration; a turn with its story (never a system action:
    // only the turn path grants what learning earns, runtime.js withGrowth)
    study: {
        // review of .275: host-guided, so the planner of the mixed mode cannot add a teacher, a material, a rank, tags or
        // aspects (they only stood in its command); the host puts its checked command back, keeping seq and needs
        hostGuided: true,
        fields: ['learn', 'material', 'minutes', 'until'],
        check(s, state, content) { return learnCheck(state, content, s, { kind: 'study', material: s.material ?? null, teacher: null }); },
        bound(s) { return [{ seq: 1, type: 'activity', kind: 'study', learn: s.learn ?? null, material: s.material ?? null, minutes: s.minutes ?? null, until: s.until ?? null }]; },
        // .281 (cmd-1.10): the camp's watch and shelter stand in the planner's activity too, never in a study
        ignored: ['what', 'learn_rank', 'teacher', 'tags', 'aspects', 'watch', 'shelter'],
    },
    train: {
        // review of .275: host-guided, so the planner of the mixed mode cannot add a teacher, a material, a rank, tags or
        // aspects (they only stood in its command); the host puts its checked command back, keeping seq and needs
        hostGuided: true,
        fields: ['learn', 'teacher', 'minutes', 'until'],
        check(s, state, content) { return learnCheck(state, content, s, { kind: 'train', material: null, teacher: s.teacher ?? null }); },
        bound(s) { return [{ seq: 1, type: 'activity', kind: 'train', learn: s.learn ?? null, teacher: s.teacher ?? null, minutes: s.minutes ?? null, until: s.until ?? null }]; },
        ignored: ['what', 'learn_rank', 'material', 'tags', 'aspects', 'watch', 'shelter'],
    },
};
/** E8: the handler's answer on a private copy; its refusal is shown as the engine words it (development lines). */
function growthCheck(state, content, command) {
    const why = storyBlocked(state);
    if (why) return refusal(why);
    if (typeof command.offer !== 'string' || (command.replace != null && typeof command.replace !== 'string')) return refusal('Invalid selection');
    const r = previewCommand(state, content, command);
    if (r.status !== 'resolved') return refusal(`Unavailable ${String(r.line || r.reason || '').replace(/^[A-Z][A-Z ,'—-]+—\s*/, '').slice(0, 220)}`);
    return { ok: true, mapped: { route: 'v4', commands: [{ seq: 1, ...command }] }, preview: { line: r.line } };
}
const LEARN_UNTIL = ['noon', 'evening', 'end_of_day', 'night', 'dawn', 'morning'];
function learnCheck(state, content, s, { kind, material, teacher }) {
    const why = storyBlocked(state);
    if (why) return refusal(why);
    const timed = (Number.isInteger(s.minutes) && s.minutes >= 1 && s.minutes <= 1440 ? 1 : 0) + (LEARN_UNTIL.includes(s.until) ? 1 : 0);
    if (timed !== 1 || (s.minutes != null && !Number.isInteger(s.minutes)) || (s.until != null && !LEARN_UNTIL.includes(s.until))) return refusal('Select a duration.');
    // .276 (review B8): an end of the day already past would run to the same hour tomorrow (a day in one turn): the
    // typed learning takes an end only while it lies ahead today ("Bis zum Abend" before 18:00), checked again on sending
    const end = s.until != null ? content.rules.time.until[s.until] : null;
    if (Number.isInteger(end) && end <= state.clock.minute % 1440) return refusal(s.until === 'evening' ? 'It is past 18:00. Choose a duration.' : 'That time has passed. Choose a duration.');
    if (s.learn != null && typeof s.learn !== 'string') return refusal('Invalid selection');
    const command = { type: 'activity', kind, what: null, minutes: s.minutes ?? null, until: s.until ?? null, learn: s.learn ?? null, learn_rank: null, teacher, tags: null, aspects: null, material };
    const r = previewCommand(state, content, command);
    if (r.status !== 'resolved') return refusal(`Unavailable ${String(r.line || r.reason || '').replace(/^[A-Z][A-Z ,'—-]+—\s*/, '').slice(0, 220)}`);
    return { ok: true, mapped: { route: 'v4', commands: [{ seq: 1, ...command }] }, preview: { line: r.line } };
}
/** A story command of the table is refused in a fight or a beginning one (planner.js: story commands wait), at creation. */
function storyBlocked(state) {
    if (state.encounter || state.pending_combat?.length) return 'Unavailable during combat.';
    return null;
}
export const hostGuided = kind => kind?.startsWith?.('trade.') || !!SELECTION_TYPES[kind]?.hostGuided;
/** The command quote of a travel choice: plain words of the step (the German label is only the button's). */
function travelQuote(state, o) {
    if (o.kind === 'continue') return 'I continue the journey';
    if (o.group==='far' && o.to?.new) return 'I '+o.say;
    if (o.to && typeof o.to === 'object') return o.to.new === 'down' ? 'I go down' : 'I go on';
    const name = placeName(state, o.to);
    if (o.enter) return `I enter ${name}`;
    if (o.gate) return `I go to the gate of ${name}`;
    return o.group === 'out' ? `I leave the dungeon and go on to ${name}` : `I go to ${name}`;
}

export function validateActionSelection(selection,state,content,{ordered = false, projection} = {}) {
    if (selection?.kind === 'phase') return validatePhase(selection,state,content,projection);
    const typed = SELECTION_TYPES[selection?.kind];
    if (typed) {
        if (Object.keys(selection).some(k => !['id','kind',...typed.fields].includes(k))) return refusal('Unknown action fields');
        if (typeof selection.id !== 'string' || !selection.id) return refusal('Missing selection ID');
        if (state.mode === 'creation' || state.entities.pc?.status === 'dead') return refusal('HUD actions unavailable right now');
        return typed.check(selection, state, content);
    }
    const s=selection, fields={secure:['anchorRef','intentId'],surrender:['target','terms','group'],negotiation_answer:['accept'],hold:[],sidestep:[],switch_weapon:['object'],refill:['ammo'],flee:['together'],attack:['skill','target','approach','band','aim','move_target','direction','ammo','link'],skill:['skill','target','dir','direction'],move:['dir','target','direction','stealth'],sprint:['dir','target','direction'],use:['object','target'],'quest.accept':['quest']};
    if (s?.kind === 'trade.accept' || s?.kind === 'trade.ask') {
        if (typeof s.id !== 'string' || !s.id) return refusal('Missing selection ID');
        const {id, ...choice} = s;
        const draft = tradeDraft(state, content, choice);
        if (!draft.ok) return draft;
        if (canonical(choice) !== canonical(draft.selection)) return refusal('Item, price or location changed.');
        const commands = tradeCommands(choice).map(c => boundTradeCommand(choice, c, draft.label));
        return {ok:true, mapped:{route:'v4',commands}, preview:{label:draft.label}};
    }
    if(!s || !Object.hasOwn(fields,s.kind) || Object.keys(s).some(k=>!['id','kind',...fields[s.kind]].includes(k)))return refusal('Unknown action fields');
    if(typeof s.id!=='string' || !s.id)return refusal('Missing selection ID');
    if(state.mode==='creation' || state.entities.pc?.status==='dead')return refusal('HUD actions unavailable right now');
    if (s.link!==undefined && (!s.link || !state.encounter || ordered || s.approach || s.direction || s.band || s.aim))
        return refusal('A linked attack requires both actions against the linked target.');
    if(s.kind==='negotiation_answer'){
        const offer=state.encounter?.negotiation, stage=offer?.stage;
        if (s.accept && stage==='counter') {
            const error=checkTerms(state,content,offer.reply.terms,{credit:offer.released});
            if (error) return refusal('The requested payment is unavailable. End negotiations.');
        }
        return typeof s.accept==='boolean' && (stage==='counter' || stage==='offered' && !s.accept)
            ? {ok:true,mapped:lowerActionSelection(s,state,content),preview:{}} : refusal('No matching open offer.');
    }
    if ((s.group != null || s.together != null) && (!hasPartner(state.encounter) || (s.group ?? s.together)!==true))
        return refusal('Requires an active combat group.');
    if(state.encounter?.negotiation)return refusal('Respond to the current negotiation or cancel it first.');
    if(s.kind==='surrender'){
        const people=negotiators(state);
        const why=checkTerms(state,content,s.terms);
        if (state.encounter?.negotiation || state.encounter?.current!=='pc' || !people.length || (s.target!==null && !people.some(c=>c.id===s.target)) || why || (!s.target && s.terms.some(l=>l.mode==='give')))
            return refusal(why || 'No eligible negotiator.');
        return {ok:true,mapped:lowerActionSelection(s,state,content),preview:{}};
    }
    if(s.kind==='secure') {
        const act=secureChoice(state);
        if (!act || act.intentId!==s.intentId || act.anchorRef!==s.anchorRef) return refusal('No such grab is pending at this wagon.');
        const mapped=lowerActionSelection(s,state,content);
        if (ordered) return {ok:true,mapped,preview:{}};
        const check=orderedPhase({state,enc:state.encounter,content,c:true},[act],{preview:true});
        if (check.illegal) return refusal(check.illegal);
        return {ok:true,mapped,preview:{legal:true,label:check.records[0].why,objectiveDelta:check.records[0].objectiveDelta}};
    }
    if(s.kind==='switch_weapon'){
        const check=weaponChange(state,content,s.object);
        if(check.illegal)return refusal(check.illegal);
        return {ok:true,mapped:lowerActionSelection(s,state,content),preview:{legal:true,label:check.name}};
    }
    if(s.ammo!==undefined && (typeof s.ammo!=='string' || !s.ammo))return refusal('Invalid arrow');
    if(s.kind==='refill'){
        if(!state.encounter?.combatants?.pc)return refusal('Requires combat');
        // CP318-01 (.319): beside a shot the whole phase decides in its order (orderedPhase): room made by the shot before
        // it, arrows refilled before the shot after it
        if(ordered){
            const pc=state.encounter.combatants.pc.current;
            if(pc.reserve===undefined)return refusal('His quiver cannot be refilled in this fight.');
            if(s.ammo && !(pc.reserve[s.ammo]>0))return refusal(`No ${pc.arrows?.[s.ammo]?.name || 'such arrows'} left in his reserve.`);
            return {ok:true,mapped:lowerActionSelection(s,state,content),preview:{legal:true}};
        }
        const check=refillQuiver({enc:clone(state.encounter),content,state},{ammo:s.ammo});
        if(check.illegal)return refusal(check.illegal);
        return {ok:true,mapped:lowerActionSelection(s,state,content),preview:{legal:true,label:`Refill ${check.refill.n} ${check.refill.name}`}};
    }
    if(s.direction!==undefined && (!state.encounter?.line || !['left','right'].includes(s.direction) || s.kind==='attack' && !s.approach))return refusal('Invalid direction');
    if(s.approach!==undefined && typeof s.approach!=='boolean')return refusal('Invalid approach');
    if(s.kind==='quest.accept') {
        const q=state.quests[s.quest];
        // Nutzertest N5 BOARD-03 (N4-M-42009 #40: "Annehmen" on the board card of the day before for the contract he had turned in
        // and been paid for; the refusal gave no reason): the refusal says why where the engine knows it
        const because=state.encounter || state.pending_combat?.length ? ' (unavailable during combat)'
            : q?.kind!=='guild_contract' ? '' : q.status==='completed' ? ' (already turned in and paid)'
            : q.status==='active' ? ' (already accepted, see Quests)' : q.status==='failed' ? ' (failed)'
            // N6-R-42008 #59: the notice of a board of an earlier day (status expired), five clicks without a reason
            : q.status==='expired' ? ' (notice expired, check the guild board for new quests)' : '';
        if(state.encounter || state.pending_combat?.length || !q || q.kind!=='guild_contract' || q.status!=='listed')return refusal(`This contract is no longer available here${because}`);
        // Use the authoritative handler on a private copy: membership, branch, current board and duplicate hunts.
        const result=previewQuestAcceptance(state,content,s.quest);
        // Nutzertest N5 BOARD-02 (N4-R-42008 #32: "Annehmen" on the board of the day before, five times "the listing expired" and
        // no way named, the run ended at the look limit): the refusal names where today's notices are
        const why=result.reason==='the listing expired' ? "the listing expired: the Guild renews its board every day; today's notices are on the board in the Guild hall (he reads it there, in his own words)" : result.reason;
        return result.status==='resolved'?{ok:true,mapped:lowerActionSelection(s,state,content),preview:{legal:true}}:refusal(why || 'Contract unavailable');
    }
    const known=actionsOf(state.entities.pc.sheet,content,rulesetOf(state),state);
    let enc=state.encounter, object;
    if(['attack','skill'].includes(s.kind)) {
        const skill=skillOf(content,s.skill,state);
        if(!known[s.skill] || !skill)return refusal('Skill unavailable');
        if(!!skill.attack !== (s.kind==='attack'))return refusal('Wrong skill type');
        if(s.kind==='skill' && !enc)return refusal('This skill requires combat');
    }
    const itemAttack=s.kind==='use' && itemEffectOf(content,tradeObject(state,content,s.object))?.attack;
    // User29 P01: a step closer or back needs no target; one he names must be here (the P01 rule moves among the rest)
    if(s.kind==='attack' || (s.kind==='move' && s.target!=null) || itemAttack) {
        if(typeof s.target!=='string' || !attackTargetHere(state,s.target))return refusal('Target absent or inactive');
        if(s.kind!=='move')enc=previewEncounter(state,content,s.target,lowerActionSelection(s,state,content).intent);
        if(!enc && s.kind!=='move')return refusal('Use chat to interact with this target first');
        if(enc?.combatants[s.target] && !alive(enc.combatants[s.target]))return refusal('Target can no longer fight');
    }
    if (projection) projection.enc=enc;
    if (['hold','sidestep','flee'].includes(s.kind) && !state.encounter) return refusal('Requires combat');
    // User29 P04: before a fight a sprint needs a foe here (sceneSprint); a fight that begins keeps the fight's sprint
    if (s.kind==='sprint' && !state.encounter && state.pending_combat?.length) return refusal('Resolve the encounter in chat first');
    if (s.kind==='sprint' && !state.encounter) {
        if (!['closer','away'].includes(s.dir)) return refusal('Invalid movement direction');
        const r=sceneSprint(state,{dir:s.dir,target:s.target ?? null});
        if (r.none) return refusal(r.none.startsWith('no tactical target') ? 'No tactical target. Running is narrated only.' : `Cannot sprint ${r.none}.`);
        const cost=sheetSprintCost(state.entities.pc.sheet,content);
        if (cost && (state.entities.pc.sheet.sta ?? 0)<cost && !interceptors(state,s).length) return refusal(`A sprint needs ${cost} STA in this armor.`);
    }
    // .282 K9 (S2): both steps of a sprint are checked on the fight as it stands; nothing is moved
    else if (s.kind==='sprint') {
        if (!['closer','away'].includes(s.dir)) return refusal('Invalid movement direction');
        if (s.target!=null && !state.encounter.combatants[s.target]) return refusal('Target absent or inactive');
        const check=sprintAction({enc:clone(state.encounter),state,content,c:true},'pc',s.dir,s.target ?? null,{validateOnly:true,...way(s)});
        if (check.illegal) return sideRefusal(check.illegal);
    }
    if(s.kind==='move') {
        if(s.stealth!==undefined && (s.stealth!==true || state.encounter || state.pending_combat?.length))
            return refusal('Sneaking is a step outside a fight.');
        if(state.encounter?.line && !ordered) {
            const step=projectMove(state.encounter,'pc',s.dir,s.target ?? null,{state,...way(s)});
            if(step.illegal) return sideRefusal(step.illegal);
        }
        if(!['closer','away'].includes(s.dir))return refusal('Invalid movement direction');
        // N5 B (Mechanikrunde, ENT-421): before a fight his step is the scene's step (src/v4/commands.js moveStep), one band
        // nearer to the one he names (from MEDIUM where it has no band) or back from those here; never a fight of its own
        if(!state.encounter && !ordered && !sceneStep(state,{move:s.dir,moveTarget:s.target ?? null}).length) return refusal('This step would not change your distance from anyone');
    }
    if(s.kind==='skill' && s.dir && !['closer','away'].includes(s.dir))return refusal('Invalid direction');
    if(s.kind==='skill' && s.target && !protectionFamily(skillOf(content,s.skill,state)) && !attackTargetHere(state,s.target))return refusal('Skill target absent or inactive');
    let preview={legal:true};
    if(s.kind==='use') {
        object=tradeObject(state,content,s.object);
        if(!object || object.holder?.entity!=='pc' || object.qty===0)return refusal('You are not carrying that item');
        if(object.fieldCargo)return refusal('This is a sealed shipment.');
        if(!enc && (state.pending_combat || []).length)return refusal('Resolve the encounter in chat first');
        if(s.target && !itemAttack)return refusal('No attack target for this use');
        const back=returnStone(state,content,object),stone=stoneActivation(state,content,object);
        if(back?.refuse || stone?.refuse)return refusal(back?.refuse || stone.refuse);
        if(!back && !stone && ['stone','passive_stone'].includes(namedSource(content,object)))return refusal('No valid learning source');
        const restore=restoreOf(content,object);
        if(restore && !enc) {
            const sh=state.entities.pc.sheet,d=deriveCharacter(sh,content);
            const r=restoreEffect(content,restore,{level:sh.level,current:{hp:sh.hp,mp:sh.mp,sta:sh.sta},max:{hp:d.maxHp,mp:d.maxMp,sta:d.maxSta}});
            if(r.refused)return refusal(r.refused);
            preview.restore=r;
        }
        if(enc && !restore && !itemAttack)return refusal('You cannot use this during combat');
        if(!restore && !itemAttack && !back && !stone && !['tool','equipment','food','consumable'].includes(useOf(content,object)) && profileOf(content,object)?.kind!=='skill_source')
            return refusal('Describe how to use this in chat');
    }
    const mapped=lowerActionSelection(s,state,content);
    if(enc && mapped.route==='v3' && !ordered) {
        // Virtual inventory objects are resolved through the same catalog resolver used by .200.
        const at=object && !state.objects[object.id] ? {...state,objects:{...state.objects,[object.id]:object}} : state;
        const ctx={enc,content,state:at,c:true};
        if(mapped.intent.kind==='attack')preview=attackAction(ctx,'pc',s.target,mapped.intent.skill,{...mapped.intent,moveTarget:mapped.intent.move_target,validateOnly:true});
        if(preview.bonusCost) preview.costs=[{resource:skillOf(content,s.skill,state).cost.resource,amount:preview.cost},preview.bonusCost];
        if(mapped.intent.kind==='skill')preview=skillAction(ctx,'pc',s.skill,{validateOnly:true,dir:s.dir,target:s.target,...way(s)});
        if(mapped.intent.kind==='item')preview=itemAction(ctx,'pc',mapped.intent,{validateOnly:true});
    }
    // User29 P02 (GPT-FP01): his step's own aim, apart from the foe he attacks; null is a step on purpose without one
    if(Object.hasOwn(s,'move_target')) {
        if(!s.approach)return refusal('Select a movement target when approaching');
        if(s.move_target!==null && (typeof s.move_target!=='string' || !attackTargetHere(state,s.move_target)))return refusal('Movement target absent or inactive');
        if(s.move_target===null && !s.direction && sideChoice(state,'closer'))return refusal(SIDE_CHOICE);
    }
    if(s.aim!==undefined && !['target','band'].includes(s.aim))return refusal('Invalid target type');
    if(s.band!==undefined) {
        const sk=skillOf(content,s.skill,state);
        if(!sk?.effects?.some(e=>e.kind==='area' && e.shape==='target_band') || !BANDS.includes(s.band) || !ordered && !preview.illegal && preview.area_band!==s.band)return refusal('Range changed. Select again');
        // .281 (GPT-280-05, ENT-308): a band he chose binds his single attack too, not only one in a combination
        // (validatePhase); a foe he chose (aim 'target') stays his target and is checked again on his turn
        if(!ordered && s.kind==='attack' && s.aim!=='target')mapped.intent.expected_band=s.band;
    }
    // User29 P01/P04: the bands his step or sprint changes, by the functions that book it (stepPreview)
    if(!ordered && (s.kind==='move' || s.kind==='sprint') && !preview.illegal) {
        const path=enc?.line && projectMove(enc,'pc',s.dir,s.target,{state,sprint:s.kind==='sprint',...way(s)});
        // MV-10: toward a fleeing foe the step is the chase with its one escape roll; its odds, never the roll
        const chase=s.dir==='closer' && s.target && chaseOdds(enc,s.target);
        preview={...preview,...path && !path.illegal?{move:path}:{},steps:stepPreview(state,content,s.kind,s.dir,s.target ?? null,s.direction) || [],...(chase?{chase}:{})};
    }
    if(preview.targets) preview.targets=preview.targets.filter(id=>visibleToPc(state,id));
    if(preview.range && s.approach) {
        const partial=reachOnly({enc,state,content,c:true},mapped.intent,{kind:'move',dir:'closer',target:mapped.intent.move_target,...way(s)});
        if(partial?.refuse) return refusal(partial.refuse);
        if(partial) return {ok:true,mapped,preview:approachPreview(partial)};
    }
    if(preview.illegal) return {...refusal(preview.illegal),...(preview.range?{range:preview.range}:{})};
    return {ok:true,mapped,preview:mapped.intent?.kind==='attack' ? {...preview,...firstUp(state,enc)} : preview};
}
export function actionLabel(state,content,id) {
    // A conflict may be rendered with only the already public battle roster.
    // Never use a roster label to bypass masking in a full world projection.
    if(!visibleToPc(state,id))return 'Unknown';
    if(!state.entities)return state.encounter?.combatants?.[id]?.label || 'Unknown';
    return knownHandle(state,content,id);
}
/** .281 (ENT-345, R7): the hint before a Return Stone is used where someone is with him (living.js returnStone behind). */
export const stoneAloneText = (state,content,behind) => `takes only Alaric to the gate. ${behind.map(id=>actionLabel(state,content,id)).join(', ')} ${behind.length>1?'stay':'stays'} back`;
export function availableActions(state,content,draw=null) {
    if(!state?.entities?.pc?.sheet || state.mode==='creation')return {actions:[],targets:[],tactical:false};
    const ids=[...new Set([...tacticalHere(state),...Object.keys(state.encounter?.combatants || {})])];
    const targets=ids.filter(id=>id!=='pc' && attackTargetHere(state,id)).map(id=>({id,label:actionLabel(state,content,id),band:state.encounter?.combatants?.[id]?.current?.band || state.scene.positions?.[id]?.band,hostile:sideOf(state,id)==='hostile',
        // GPT-U31-01: wild quarry shown as no foe (threat false) is no foe, but an area may be aimed at it on purpose
        ...(quarryOf(state,id)?{quarry:true}:{}),
        // E6 (.317): one that surrendered may still be attacked on purpose, but is never chosen for him
        ...(state.encounter?.combatants?.[id]?.current?.surrendered?{surrendered:true}:{})}));
    const tactical=!!state.encounter || !!state.pending_combat?.length || targets.some(t=>t.hostile),actions=[];
    const negotiation=state.encounter?.negotiation;
    if (negotiation) {
        if (negotiation.stage==='counter') actions.push({key:'negotiation:accept',kind:'negotiation_answer',accept:true,label:'Accept counteroffer'});
        actions.push({key:'negotiation:refuse',kind:'negotiation_answer',accept:false,label:'End negotiations'});
        return {actions,targets:[],tactical};
    }
    if (hasPartner(state.encounter) && state.encounter.current==='pc' && negotiators(state).length)
        actions.push({key:'surrender:group',kind:'surrender',group:true,label:'Ask for mercy for the party'});
    if (state.encounter?.current==='pc' && negotiators(state).length) actions.push({key:'surrender',kind:'surrender',label:'Surrender'});
    if (!draw) for (const a of linkOptions(state,content)) {
        const t=targets.find(t=>t.id===a.target);
        if (!t || attackAction({enc:state.encounter,content,state,c:true},'pc',a.target,a.skill,
            {validateOnly:true,link:a.link}).illegal) continue;
        actions.push({...a,key:'link:'+a.link.mode+':'+a.link.window,label:a.label+' → '+t.label});
        t.linked=true;
    }
    // A selected draw changes only the proposed attack list. Targets, inventory and the encounter stay live.
    const sheet=(draw && weaponChange(state,content,draw).state?.entities.pc.sheet) || state.entities.pc.sheet;
    for(const id of Object.keys(actionsOf(sheet,content,rulesetOf(state),state))) {
        const skill=skillOf(content,id,state);
        // MV-09: a technique bound to another weapon is learned, but not offered until that weapon is in hand
        if(sheetNeed(skill,sheet,content))continue;
        if(skill.attack || state.encounter || tactical && combatSlot({kind:'skill',skill:id},content,state)==='minor')actions.push({key:`skill:${id}`,label:skill.name,kind:skill.attack?'attack':'skill',skill:id,needsTarget:!!skill.attack,area:skill.effects?.some(e=>e.kind==='area' && e.shape==='target_band'),
            // User29 P02: any area attack (Cleave's foes ENGAGED with him too): his step closer with it has its own aim
            ...(skill.effects?.some(e=>e.kind==='area')?{anyArea:true}:{})});
        const enc=state.encounter;
        if(!enc?.line || !protectionFamily(skill))continue;
        // A Ward can follow a normal step. Offer only destinations with an
        // actual path. Never add that step to a draft without a second choice.
        const recipients=new Set(protectionTargets(state,enc,'pc',id,enc.line,content));
        const immediate=new Set(recipients);
        if(combatSlot({kind:'skill',skill:id},content,state)==='major') {
            for(const to of [enc.line.x.pc-1,enc.line.x.pc+1]) {
                const line={...enc.line,x:{...enc.line.x,pc:to}};
                for(const target of protectionTargets(state,enc,'pc',id,line,content)) {
                    const step=projectMove(enc,'pc','closer',target,{state});
                    if(target!=='pc' && step.to===to)recipients.add(target);
                }
            }
        }
        for(const who of recipients) if(who!=='pc')actions.push({
            key:'protect:'+id+':'+who,kind:'skill',skill:id,protect:who,
            label:skill.name+' → '+actionLabel(state,content,who)+(immediate.has(who)?'':' · step first')
        });
    }
    if (tactical) actions.push({key:'sidestep',kind:'sidestep',label:'Dodge (−25% ranged damage until your next turn)'});
    if (hasPartner(state.encounter)) actions.push({key:'flee:group',kind:'flee',together:true,label:'Retreat together'});
    if (state.encounter) actions.push({key:'hold',kind:'hold',label:'Hold position · wait a turn'});
    if (state.encounter) actions.push({key:'flee',kind:'flee',label:'Flee (full turn)'});
    // User29 P01: a step closer or back with or without a target (without one: the visible foes, in a fight all living
    // foes, on the line the one side they stand on); only with foes on both sides of the line is a target his to choose
    // G2 (.305 counter-review; tavi-b S98–113, bero-c2 S80–102): before a fight every target an attack here may open it
    // against may also be approached – an animal the story marked as no threat (Außenstehend) had the attacks and no step,
    // and a melee strike from MEDIUM was a dead end. The step is the scene's own (sceneStep), the rules unchanged.
    const approach=tactical || targets.length>0;
    // MV-19 (.317): with everyone already ENGAGED a step or sprint closer changes nothing and only spends the turn –
    // it is not offered (a line fight keeps its own positions; a foe that fled is no longer ENGAGED)
    const others=state.encounter && !state.encounter.line ? Object.values(state.encounter.combatants || {}).filter(c=>c.id!=='pc' && alive(c) && !c.current?.escaped) : [];
    const pressed=others.length>0 && others.every(c=>c.current?.band==='ENGAGED');
    const dirs=pressed?['away']:['closer','away'];
    if(approach) for(const dir of dirs)actions.push({key:`move:${dir}`,kind:'move',dir,label:dir==='closer'?'Move closer':'Step back',needsTarget:sideChoice(state,dir),optionalTarget:true});
    // .282 K9 (S2): a sprint, two bands as the whole turn (no attack, no flight); User29 P04: before a fight too, with a
    // visible foe here (sceneSprint), never while a fight begins
    const sceneRun=!state.encounter && !state.pending_combat?.length && !sceneSprint(state,{dir:'away'}).none?.startsWith('no tactical target');
    const pc=state.encounter?.combatants?.pc;
    // GV-09: the armor's sprint price before a fight too (the scene's sprint books it as the fight's does)
    const burden=pc?sprintCost(pc.fixed.armor_class,pc.fixed.stats?.STR):sheetSprintCost(state.entities.pc.sheet,content);
    if(state.encounter || sceneRun) for(const dir of dirs)actions.push({key:`sprint:${dir}`,kind:'sprint',dir,label:state.encounter?(dir==='closer'?'Sprint closer (full turn, two bands)':'Sprint away (full turn, two bands)')+(burden?' · '+burden+' STA':''):(dir==='closer'?'Sprint closer (full action, two bands, breaks stealth)':'Sprint away (full action, two bands)')+(burden?' · '+burden+' STA':''),needsTarget:sideChoice(state,dir),optionalTarget:true});
    const refs=[...Object.keys(state.objects || {}),...Object.keys(state.entities.pc.sheet.inventory || {}).map(id=>`item.${id}`)],seen=new Set();
    for(const ref of refs){
        const o=tradeObject(state,content,ref);
        if(!o || o.holder?.entity!=='pc' || o.qty===0 || seen.has(o.id))continue;
        seen.add(o.id);
        if(state.encounter && (content.items.get(o.template)?.slot || profileOf(content,o)?.slot)==='weapon')
            actions.push({key:'switch:'+o.id,kind:'switch_weapon',object:o.id,label:'Draw '+o.name+' · minor'});
        const attack=itemEffectOf(content,o)?.attack,restore=restoreOf(content,o);
        // Generic USE accepts narrative tools/resources too; it is not an actionable item menu.
        if(!attack && !restore && (state.encounter || !returnStone(state,content,o) && !stoneActivation(state,content,o)))continue;
        // .281 (ENT-345, R7): before he uses it, the option says that a Return Stone carries only him
        const behind=!state.encounter && returnStone(state,content,o)?.behind || [];
        const hint=behind.length?stoneAloneText(state,content,behind):restore && '+'+restoreText(state,content,restore);
        actions.push({key:`use:${o.id}`,kind:'use',object:o.id,label:hint?`${o.name} (${hint})`:o.name,needsTarget:!!attack});
    }
    const secure=secureChoice(state);
    if (secure) actions.push({...secure,key:'secure:'+secure.intentId,label:'Secure the rope · major'});
    // .318: a refill of his quiver from his reserve, a minor action, while there is room and a spare arrow
    // CP318-01 (.319): one per sort in his reserve, offered also with a full quiver while a shot can make room (a side
    // action beside it); the check of the whole turn says what the refill moves
    const quiver=state.encounter?.combatants?.pc?.current;
    if(quiver?.reserve!==undefined){
        const loaded=Object.values(quiver.ammo || {}).reduce((n,x)=>n+x,0),room=loaded<(quiver.quiver_cap || 0);
        const shoots=room || Object.keys(state.encounter.combatants.pc.fixed?.actions || {}).some(id=>skillOf(content,id,state)?.ammo);
        for(const [key,n] of Object.entries(quiver.reserve).filter(([,n])=>n>0)){
            if(!shoots)break;
            const name=quiver.arrows?.[key]?.name || key;
            actions.push({key:`refill:${key}`,kind:'refill',ammo:key,label:`Refill quiver · ${name} (${n} in pouch) · minor`});
        }
    }
    return {actions,targets,tactical,approach};
}

/** Band choice is only a view of the existing target-band attack, never a new AoE rule. GPT-U31-01 (User31 M184: two
 * boars he hunted, MEDIUM, "Kein erreichbares Angriffsband"): the bands of his foes, and the bands of wild quarry he may
 * aim at on purpose; the band of a foe first, so a band with both stays aimed at the foe (the .148 rule then spares the
 * quarry beside it, as before). */
export function actionBands(selection,state,content,compose=s=>s) {
    const a=availableActions(state,content),out=[];
    for(const t of [...a.targets.filter(t=>t.hostile),...a.targets.filter(t=>!t.hostile && t.quarry)]) {
        const {band:discard,...candidate}=selection;
        const planned=compose({...candidate,target:t.id});
        if(!planned) continue;
        const check=validateActionSelection(planned,state,content);
        const band=check.preview?.area_band;
        if(check.ok && band && !out.some(x=>x.band===band && x.targets.length===check.preview.targets.length && x.targets.every(id=>check.preview.targets.includes(id))))out.push({band,target:t.id,targets:check.preview.targets});
    }
    return out.sort((a,b)=>BANDS.indexOf(a.band)-BANDS.indexOf(b.band));
}

/** Accept one unambiguous misplaced binding, without inventing any part of the player's plan. */
export function normalizeHudBinding(value) {
    const nested=value?.commands?.filter(c=>c && Object.hasOwn(c,'hud_binding')) || [];
    // Mechanik-Naturtest BOARD-01 (M3-M-32059-T1 #81): the plan repair kept the root binding and repeated it inside the
    // bound command. A copy equal to the root binding adds nothing and is dropped; a different one stays refused
    if(Object.hasOwn(value || {},'hud_binding') && nested.length===1 && Array.isArray(value.hud_binding?.seqs)
        && value.hud_binding.seqs.includes(nested[0].seq) && canonical(nested[0].hud_binding)===canonical(value.hud_binding)) {
        const copy=clone(value);for(const c of copy.commands)delete c.hud_binding;
        return {value:copy,normalized:true};
    }
    if(Object.hasOwn(value || {},'hud_binding') || nested.length!==1)return {value,normalized:false};
    const binding=nested[0].hud_binding;
    if(!binding || !Array.isArray(binding.seqs) || !binding.seqs.includes(nested[0].seq))return {value,normalized:false};
    const copy=clone(value);copy.hud_binding=copy.commands.find(c=>Object.hasOwn(c,'hud_binding')).hud_binding;
    for(const c of copy.commands)delete c.hud_binding;
    return {value:copy,normalized:true};
}

export function hudCommands(selection) {
    const s=selection;
    if (s.kind === 'phase') return s.steps.flatMap(hudCommands).map((c,i)=>({...c,seq:i+1}));
    if (s.kind==='surrender') return [{seq:1,type:s.kind,target:s.target,terms:s.terms}];
    if (s.kind==='negotiation_answer') return [{seq:1,type:s.kind,accept:s.accept}];
    if (s.kind === 'switch_weapon') return [{seq:1,type:'equip',slot:'weapon',object:s.object}];
    if (s.kind === 'hold') return [{seq:1,type:'activity',kind:'wait'}];
    if (s.kind === 'sidestep' || s.kind === 'flee' || s.kind==='secure') return [{seq:1,type:s.kind}];
    if (s.kind === 'trade.ask' || s.kind === 'trade.accept') return tradeCommands(s);
    if (SELECTION_TYPES[s.kind]) return SELECTION_TYPES[s.kind].bound(s);
    const main=s.kind==='quest.accept'?{type:'quest.accept',quest:s.quest}:s.kind==='use'?{type:'use',object:s.object,qty:1,...(s.target?{target:s.target}:{})}:s.kind==='move'?{type:'move',dir:s.dir,target:s.target,...quietStep(s)}:s.kind==='sprint'?{type:'move',dir:s.dir,target:s.target ?? null,sprint:true}:{type:'use_skill',skill:s.skill,target:s.target || null};
    if(main.type==='move')Object.assign(main,way(s));
    if(s.kind==='attack' && s.band && s.aim!=='target') main.expected_band=s.band;
    return s.approach?[{seq:1,type:'move',dir:'closer',...way(s),target:Object.hasOwn(s,'move_target')?s.move_target:s.target},{seq:2,...main}]:[{seq:1,...main}];
}
const ordinaryStep=c=>c.sprint==null || c.sprint===false;
/** HUD-05: the seqs of the one run of plan commands that is exactly the selection's steps in order (no condition, no
 * other field), when the planner's binding names only part of that run; else null. */
function fullBinding(expected,commands,seqs,ignored) {
    if(expected.length<2 || !seqs.length || seqs.length>=expected.length)return null;
    const sorted=[...commands].sort((a,b)=>a.seq-b.seq);
    const same=(c,e)=>{
        const {seq,...fields}=e;
        if(c.needs!=null || c.targets?.length || c.item || c.area)return false;
        if(Object.keys(c).some(k=>!['seq','quote',...ignored,...Object.keys(fields)].includes(k) && !(k==='sprint' && c.type==='move' && ordinaryStep(c))))return false;
        return Object.entries(fields).every(([k,v])=>canonical(c[k]??null)===canonical(v??null));
    };
    const runs=[];
    for(let i=0;i+expected.length<=sorted.length;i++)if(expected.every((e,j)=>same(sorted[i+j],e)))runs.push(sorted.slice(i,i+expected.length).map(c=>c.seq));
    return runs.length===1 && seqs.every(q=>runs[0].includes(q)) ? runs[0] : null;
}
// Nutzertest D6 (ENT-433, Variante C): a real contradiction between the chosen HUD action and the words typed with it
// is not decided by the engine. The player is told, in plain German, which action was chosen, what in his text
// contradicts it and how to correct it simply; the internal reason stays in the record (code). Roleplay words beside
// the action (speech, manner, flavour) are no contradiction, and planner noise that changes nothing (a field left
// empty, a person named for a surrender the selection leaves open) does not block either.
const KIND_TEXT={secure:'Secure the rope',switch_weapon:'Draw',attack:'Attack',skill:'Skill',use_skill:'Skill',sidestep:'Dodge',flee:'Flee',move:'Move',sprint:'Sprint',
    use:'Use item',surrender:'Surrender',negotiation_answer:'Respond to offer','quest.accept':'Accept contract',
    'quest.turn_in':'Turn in contract','quest.abandon':'Abandon contract','board.read':'Read notice',go:'Travel','journey.continue':'Continue journey',
    trade:'Trade',pay:'Payment',give:'Hand over',drop:'Unequip',take:'Take','offer.accept':'Accept offer',
    'guild.register':'Guild registration',activity:'Activity',attempt:'Attempt','development.accept':'Accept upgrade',
    'development.decline':'Decline upgrade'};
const COMBAT_TYPES=new Set(['secure','attack','use_skill','skill','sidestep','flee','move','sprint']);
const humanId=id=>String(id ?? '').replace(/^[a-z]+\./,'').replace(/[_.]+/g,' ').replace(/\b[a-z]/g,c=>c.toUpperCase()).trim();
function hudNames(view) {
    const st=view?.state, ct=view?.content;
    const safe=(f,id)=>{try{return f() || humanId(id);}catch{return humanId(id);}};
    return {
        who:id=>id==null ? null : safe(()=>st && actionLabel(st,ct,id),id),
        skill:id=>id==null ? null : safe(()=>st && ct && skillOf(ct,id,st)?.name,id),
        thing:id=>id==null ? null : safe(()=>st?.objects?.[id]?.name,id),
        quest:id=>id==null ? null : safe(()=>st?.quests?.[id]?.title,id),
        place:id=>id==null ? null : safe(()=>st && typeof id==='string' && placeName(st,id),id),
    };
}
const termsText=terms=>!terms?.length ? 'nothing in return' : terms.map(t=>t.quote ? `„${String(t.quote).slice(0,60)}“` : `${t.qty ?? ''} ${humanId(t.object)}`.trim()).join(', ');
/** One planned (or selected) step in the player's words: kind, skill or thing, target or destination. */
function stepText(c,names) {
    const kind=c.type || c.kind;
    const what=c.skill ? names.skill(c.skill) : c.object ? names.thing(c.object) : c.quest ? `„${names.quest(c.quest)}“` : null;
    const to=c.target ? names.who(c.target) : typeof c.to==='string' ? names.place(c.to) : null;
    const dir=c.dir==='closer' ? 'closer' : c.dir==='away' ? 'back' : null;
    // a skill is named by its own name ("Heavy Slash → Wolf A"), every other step by its kind first
    const head=c.skill && ['use_skill','skill','attack'].includes(kind) ? null : KIND_TEXT[kind] || kind;
    return [head, what, dir, to ? `→ ${to}` : null, kind==='surrender' ? termsText(c.terms) : null].filter(Boolean).join(' ');
}
const saidText=(c,names)=>c ? `${typeof c.quote==='string' && c.quote.trim() ? `„${c.quote.trim().slice(0,140)}“ – ` : ''}planned as ${stepText(c,names)}` : null;
/** The explained refusal of a HUD input: what was chosen, what contradicts it, how to correct it. */
export function hudConflict(input,{code,why,said=null,fix=[],view=null,real=true}) {
    const chosen=input?.label ? `„${input.label}“` : input?.selection ? stepText(input.selection,hudNames(view)) : 'a HUD action';
    const ways=[...fix,
        'to use only your text, resend it without a selection',
        'to use only the selection, choose “Roleplay only” or revise your message'];
    const reason=[
        real ? 'Action skipped. Your message conflicts with your selection.'
            : 'Action skipped. Your selection could not be matched to your message.',
        `Selected ${chosen}.`,
        said ? `Your message ${said}.` : null,
        `${real ? 'Conflict' : 'Problem'}: ${why}.`,
        `How to fix it ${ways.map((w,i)=>i ? w : w[0].toUpperCase()+w.slice(1)).join(' or ')}.`,
    ].filter(Boolean).join('\n');
    return {ok:false,reason,code};
}
const emptyValue=v=>v==null || (Array.isArray(v) && !v.length);
const FIELD_TEXT={target:'Target',skill:'Skill',object:'Item',quest:'Contract',dir:'Direction',to:'Destination',terms:'In return',offer:'Offer',
    learn:'Learning goal',teacher:'Teacher',material:'Material',minutes:'Duration',until:'End',rank:'Rank',qty:'Quantity',kind:'Activity type',replace:'Ersatz',move:'Travel mode'};
function fieldValue(k,v,names) {
    if(v==null)return 'nothing';
    if(k==='target')return names.who(v);
    if(k==='skill')return names.skill(v);
    if(k==='object')return names.thing(v);
    if(k==='quest')return `„${names.quest(v)}“`;
    if(k==='to')return typeof v==='string' ? names.place(v) : 'another location';
    if(k==='terms')return termsText(v);
    if(k==='dir')return v==='closer' ? 'closer' : v==='away' ? 'back' : String(v);
    return typeof v==='object' ? JSON.stringify(v).slice(0,60) : String(v);
}
/** The HUD hint for doing both: the chosen Minor beside a typed attack is chosen in the HUD as its Nebenaktion. */
function bothHint(selection,extra,names) {
    const minorKinds=['sidestep','move','sprint'];
    const attackTypes=['attack','use_skill','skill'];
    if(minorKinds.includes(selection.kind) && attackTypes.includes(extra?.type || extra?.kind))
        return `for both, select ${stepText(extra,names)} as your action and “${KIND_TEXT[selection.kind]}” as the secondary action, then send your message`;
    if(['attack','skill'].includes(selection.kind) && minorKinds.includes(extra?.type || extra?.kind))
        return `for both, keep your selection and add “${KIND_TEXT[extra.type || extra.kind]}” as a secondary action, then send`;
    return null;
}
export function reconcileHudPlan(input,commands,binding,view=null) {
    const names=hudNames(view);
    const unsure=(code,why,extra={})=>hudConflict(input,{code,why,view,real:false,...extra});
    const real=(code,why,extra={})=>hudConflict(input,{code,why,view,...extra});
    if(!Array.isArray(commands) || commands.some(c=>!c || typeof c!=='object' || !Number.isInteger(c.seq) || c.seq<1)
        || new Set(commands.map(c=>c.seq)).size!==commands.length)return unsure('Incomplete action match','your message could not be fully interpreted',{fix:['resend your message']});
    if (binding?.decision === 'conflict' && binding.id === input.selection.id && Array.isArray(binding.seqs) && !binding.seqs.length &&
        input.selection.kind === 'attack' && !input.selection.approach && commands.length === 1) {
        const c = commands[0], words = String(input.text || '').trim().replace(/^\*|\*$/g,'').trim();
        const after = /^after (?:the|my) (?:spell|attack|shot|strike)\s*,?\s*i (?:jump|step|move|hop) (?:back|backward|backwards)(?: to (?:create|make) (?:some )?(?:space|distance))?[.!]?$/i;
        const before = /^before (?:the|my) (?:spell|attack|shot|strike)\s*,?\s*i (?:jump|step|move|hop) (?:back|backward|backwards)[.!]?$/i;
        if (c.type==='move' && c.dir==='away' && c.target==null && c.needs==null && c.quote?.trim()===input.text.trim() &&
            Object.keys(c).every(k=>['seq','type','dir','target','quote'].includes(k) || (k==='sprint' && c.sprint==null)) && (after.test(words) || before.test(words))) { // .282: plan-c0.4 may echo sprint: null
            const minor={kind:'move',id:input.selection.id+'-move',dir:'away',target:null};
            return {ok:true,bound:[],commands,phase:{kind:'phase',id:input.selection.id,steps:after.test(words)?[input.selection,minor]:[minor,input.selection]}};
        }
    }
    // D6: the planner's own judgement that his words contradict the selection, said as such
    if(binding?.id===input.selection.id && binding.decision==='conflict') {
        const own=commands.filter(c=>c.type!=='other');
        // Nutzertest N5 HUD-18 (N3-W-42004 #17/#18: "Näher gehen → Heavy Slash → Wild Boar F" chosen, "*i close in on the nearest
        // yearling and swing heavy at its flank*" typed; the planner saw the other target, but its commands only asked back
        // (#17) or repeated the selection's own steps (#18), and "Dein Text: geplant als clarify" / "… → Wild Boar F" hid the
        // contradiction): then "Dein Text" shows his own words
        const expected=hudCommands(input.selection);
        const same=(c,f)=>!!c && !!f && c.type===f.type && Object.entries(f).every(([k,v])=>k==='seq' || canonical(c[k]??null)===canonical(v??null));
        const mirrors=own.length===expected.length && expected.every((f,i)=>same(own[i],f));
        // Nutzertest N5 HUD-19 (N4-M-42009 #71: "Näher gehen → Arcane Bolt → Wild Boar A", "*i step closer and loose the bolt at
        // the big one*"; the plan's step closer was the selection's own, its bolt went at Wild Boar B): "Dein Text" shows the
        // first step of his plan that differs from the selection's step in its place, not the first step of all
        const differs=own.find((c,i)=>c.type!=='clarify' && !same(c,expected[i]));
        const other=own.find(c=>c.type!=='clarify') && !mirrors ? differs || own[0] : null;
        return real('Selection and text conflict','your message describes another action, a different target or a refusal',
            {said:other ? saidText(other,names) : input.text ? `„${String(input.text).trim().slice(0,140)}“` : null,fix:[bothHint(input.selection,other,names)].filter(Boolean)});
    }
    if(binding?.id!==input.selection.id || binding.decision!=='use' || !Array.isArray(binding.seqs))
        return unsure('Selection and message do not match','your message could not be matched to your selection',{fix:['resend your message']});
    const expected=hudCommands(input.selection);
    // D6 (M3-W-32063 #150: "I start the fight, aim at it, move closer and strike" with the chosen approach and attack, the
    // plan empty but bound to both steps): words that only restate the selection plan no step of their own; the selection
    // alone is the turn, as without text. Nothing beyond the selection's own steps is added
    if(!commands.length && binding.seqs.length && binding.seqs.every((q,i)=>q===expected[i]?.seq) && binding.seqs.length===expected.length)
        return {ok:true,bound:expected.map(c=>c.seq),commands:clone(expected),filled:true};
    // Mechanik-Naturtest HUD-05 (M3-W-32041 t33/t34): a selection of several steps (step closer, then the attack) that the
    // plan carries exactly, once and in order, but binds only in part ("seqs":[2] or [1]) is that selection: the binding
    // takes the plan's steps. Nothing is added to the plan; any other mismatch is refused below as before
    const seqs=fullBinding(expected,commands,binding.seqs,SELECTION_TYPES[input.selection.kind]?.ignored || []) || binding.seqs;
    const bound=commands.filter(c=>seqs.includes(c.seq));
    if(bound.length!==expected.length || seqs.length!==expected.length || new Set(seqs).size!==expected.length) {
        const extra=commands.find(c=>!bound.includes(c) && c.type!=='other');
        return unsure('Missing or duplicate selection',`the plan matched ${bound.length ? 'only part of the' : 'none of the'} selected action in your message`,
            {said:extra ? saidText(extra,names) : null,fix:[bothHint(input.selection,extra,names),'resend your message'].filter(Boolean)});
    }
    // a host-guided type of the table: fields the host sets itself may stand in the planner's command, never decide
    const ignored=SELECTION_TYPES[input.selection.kind]?.ignored || [];
    const steps=input.selection.kind==='phase' ? input.selection.steps : [input.selection];
    for(let i=0;i<expected.length;i++) {
        const {seq,...fields}=expected[i],c=bound[i];
        for(const k of ['expected_band','direction']) if(fields[k]!==undefined && c[k]===undefined)c[k]=fields[k];
        // Nutzertest N3 (HUD-15, N2-R-42002 #35/#36: "Näher gehen → Tusker Boar A" chosen, "*i keep low and sneak closer
        // along the bank, downwind of it*" typed, refused twice as "Reise statt Bewegung"): outside a fight the planner's
        // stealth rule writes a quiet approach as go to a spot of this scene with the manner; bound to the chosen step closer
        // it is that step, done quietly (the move's own stealth, commands.js moveStep). Any other way stays another action
        const quiet=(x)=>!x.manner || (x.manner.kind==='stealth' && x.manner.scope==='action');
        if(fields.type==='move' && !view?.state?.encounter && c.type==='go' && c.to && typeof c.to==='object' && !Array.isArray(c.to)
            && Object.keys(c.to).length===1 && typeof c.to.scene==='string' && quiet(c)
            && Object.keys(c).every(k=>['seq','type','to','manner','quote','needs'].includes(k) || emptyValue(c[k]))) {
            for(const k of Object.keys(c))if(!['seq','quote','needs','manner'].includes(k))delete c[k];
            Object.assign(c,{type:'move',dir:fields.dir,target:fields.target ?? null});
        }
        // D6: another kind of action than the chosen one (Ausweichen chosen, an attack typed: M3-W-32063 #17)
        if(c.type!==fields.type)
            return real('Unexpected selection fields',`your message describes a different action (${stepText(c,names)} instead of ${stepText(steps[i] || expected[i],names)})`,
                {said:saidText(c,names),fix:[bothHint(input.selection,c,names)].filter(Boolean)});
        // .282 K9 (plan-c0.4): a move's sprint null (or absent) is the ordinary step; HUD-05: so is sprint false. D6: any
        // other field the planner names empty (null, []) changes nothing of the selection and is no reason to refuse
        // (HUD-15: the quiet manner of a chosen step closer outside a fight is how he takes it, nothing beside it)
        const unknown=Object.keys(c).filter(k=>!['seq','quote','needs',...ignored,...Object.keys(fields)].includes(k) && !(k==='sprint' && c.type==='move' && ordinaryStep(c)) && !emptyValue(c[k])
            && !(k==='manner' && c.type==='move' && fields.type==='move' && !view?.state?.encounter && quiet(c)));
        if(unknown.length)return real('Unexpected selection fields',`your message adds something to your selection (${unknown.map(k=>FIELD_TEXT[k] || k).join(', ')}: ${unknown.map(k=>fieldValue(k,c[k],names)).join(', ')})`,
            {said:saidText(c,names)});
        if(c.needs!=null && (!Number.isInteger(c.needs) || c.needs>=c.seq || !commands.some(p=>p.seq===c.needs)))return unsure('Invalid condition','the selection depends on a condition missing from your message',{fix:['resend your message']});
        // Mechanik-Naturtest HUD-06 (M3-R-32049 t11): in a chosen combat phase the host runs the selection's own steps, so a
        // field the plan leaves empty (skill null for "strike at the wolf") changes nothing; a different value still does.
        // D6 (M4-G-31015-T1 #15: "Enough — you win. I surrender." with "Kapitulieren", the planner naming the band's leader):
        // a surrender the selection leaves open to all is run as selected (plannedNegotiation takes the selection's step);
        // a person the planner adds to it changes nothing as long as no hand-over needs a recipient
        // Nutzertest N3 (HUD-16, N2-R-42002 #28: "Basic Attack → Tusker Boar B" chosen, "*i strike now at the throat of the
        // lame one*" typed, the plan's skill null: refused "Fähigkeit: ausgewählt Basic Attack, dein Text nichts"): a field
        // the plan leaves empty contradicts nothing; the selection gives it, as in a chosen phase (HUD-06). A different
        // value still does. The bound command itself takes the value (outside a phase the plan's command runs: it runs the
        // chosen skill, never a plain attack in its place)
        // Nutzertest N7 HUD-20 (N6-R-42008 #27: "Zurückweichen" chosen, "*i step back a few paces, giving her the den*" typed,
        // the plan's step back named the vixen, the one other being there; refused "Ziel: ausgewählt nichts, dein Text Red Fox
        // Vixen A", while the same choice without words stepped back from her): a step without a target of the selection
        // whose plan names the only one it can be from is the selection's step
        if(fields.type==='move' && fields.target==null && c.type==='move' && c.dir===fields.dir && c.target!=null) {
            const st=view?.state, others=(st?.scene?.present || []).filter(id=>id!=='pc' && !st?.party?.members?.[id]);
            if(others.length===1 && others[0]===c.target)c.target=null;
        }
        const open=Object.entries(fields).filter(([k,v])=>c[k]==null && v!=null && input.selection.kind!=='phase'
            && !(fields.type==='surrender' && k==='target')).map(([k])=>k);
        for(const k of open)c[k]=clone(fields[k]);
        const differs=Object.entries(fields).filter(([k,v])=>canonical(c[k]??null)!==canonical(v??null) && !(input.selection.kind==='phase' && c[k]==null)
            && !(fields.type==='surrender' && k==='target' && v==null && !(c.terms || []).some(t=>t.mode==='give')));
        if(differs.length)
            return real('Target, skill or item changed during planning',differs.map(([k,v])=>`${FIELD_TEXT[k] || k}, selected ${fieldValue(k,v,names)}, your message ${fieldValue(k,c[k]??null,names)}`).join('; '),
                {said:saidText(c,names),fix:fields.type==='surrender' && differs.some(([k])=>k==='terms') ? ['to include this in your offer, select it under “Offer” and resend'] : []});
        if(c.targets?.length || c.item || c.area)
            return real('Target, skill or item changed during planning',`your message mentions ${c.item ? `an extra item (${names.thing(c.item)})` : c.area ? 'an area instead of the selected target' : 'multiple targets instead of one'}`,
                {said:saidText(c,names)});
    }
    // One trade per structured input. Extra speech and travel can accompany a price enquiry;
    // an extra economic command would grant authority independent of the displayed choice.
    const trade=input.selection.kind.startsWith('trade.') && commands.find(c => !bound.includes(c)
        && ['trade','pay','give','drop','take','offer.accept','guild.register'].includes(c.type));
    if (trade)
        return real('Discuss additional trades separately.','your message describes another deal. Only one trade is allowed per turn',
            {said:saidText(trade,names),fix:['send the selected trade first, then the other separately']});
    const twice=commands.find(c=>!bound.includes(c) && expected.some(e=>c.type===e.type && (c.skill===e.skill && c.skill || c.object===e.object && c.object || c.type==='move'
        // UI-1 (UI-R1): a second GO to the chosen destination or a second continuation duplicates the travel choice
        || (c.type==='go' && canonical(c.to??null)===canonical(e.to??null)) || c.type==='journey.continue'
        // E6: the same contract or the board a second time
        || ['quest.turn_in','quest.abandon','board.read'].includes(c.type)
        // E8 (review of .275): the same answer to the same offer, or the chosen learning restated: it names a goal, manual or
        // teacher, and only the chosen ones. Another goal stays an extra action, and further time that names none learns
        // nothing. An opposite answer is no duplicate but a contradiction: the planner's decision "conflict" (UI-R1)
        || c.offer===e.offer && c.offer
        || (c.type==='activity' && c.kind===e.kind && ['learn','material','teacher'].some(k=>c[k]!=null)
            && ['learn','material','teacher'].every(k=>c[k]==null || c[k]===e[k])))));
    if(twice)
        return real('Duplicate action','your message repeats the selected action as a separate step',
            {said:saidText(twice,names),fix:['specify the action only once in the HUD or in chat']});
    // UI-1 (planner.js stealth rule): a quiet movement is one travel leg; the host adds its manner only after binding,
    // so it checks the rule itself here
    if (input.selection.kind==='go' && input.selection.stealth && commands.filter(c=>['go','journey.continue'].includes(c.type)).length>1)
        return real('Stealth travel allows one leg per turn. Send the next leg separately.','your message adds another leg to a stealth journey',
            {fix:['send the next leg separately']});
    if (input.selection.link && commands.some(c=>!bound.includes(c) || c.needs!=null))
        return real('A linked attack needs both actions.','your message adds another action to this link',
            {fix:['send the extra action next turn']});
    if (input.selection.kind === 'phase' && commands.some(c=>!bound.includes(c) || c.needs!=null)) {
        const extra=commands.find(c=>!bound.includes(c));
        return real('Separate the extra action from the combat sequence','your message adds a third action to your turn',
            {said:extra ? saidText(extra,names) : null,fix:['send the extra action next turn']});
    }
    if (input.selection.kind === 'attack' && !input.selection.approach && bound.length === 1 && commands.length === 2) {
        const c = commands.find(x=>x!==bound[0]);
        if (c.type === 'move' && c.needs==null && bound[0].needs==null && typeof c.quote==='string' && c.quote.trim() && input.text.includes(c.quote) && ['closer','away'].includes(c.dir)) {
            const move={id:input.selection.id+'-move',kind:'move',...way(c),dir:c.dir,target:c.target ?? null};
            return {ok:true,bound:[bound[0].seq],commands,phase:{id:input.selection.id,kind:'phase',steps:c.seq<bound[0].seq?[move,input.selection]:[input.selection,move]}};
        }
    }
    // D6 (M4-E-31008 #17: "Ausweichen" chosen, "Heavy Slash at Goblin Lookout A" typed beside it): in a fight another combat
    // action beside the chosen one is not added by the engine; the player is shown how to choose both in the HUD
    const fight=!!view?.state?.encounter || ['attack','skill','sidestep','flee','sprint'].includes(input.selection.kind);
    const combat=fight && commands.find(c=>!bound.includes(c) && COMBAT_TYPES.has(c.type));
    if (combat && !['surrender','negotiation_answer'].includes(input.selection.kind))
        return real('Additional combat action',`your message adds a combat action (${stepText(combat,names)}) that needs a separate turn`,
            {said:saidText(combat,names),fix:[bothHint(input.selection,combat,names)].filter(Boolean)});
    return {ok:true,bound:bound.map(c=>c.seq),commands:clone(commands)};
}

// Nutzertest P3 SURR-01 (P3-W-43001 #22/#24: „Coin amount is not established.“, „An offer or condition cannot release
// property.“ in English, without a way out, at 3 HP): the reason of a refused surrender in his language, with the easy fix
const OFFER_HUD='or select it under “Offer” and resend';
const TERMS_SAID={
    'Invalid or unavailable amount, item or handover.':`Surrender cancelled. Offer only gold or items you have, ${OFFER_HUD}.`,
    'Each material term needs its own literal evidence.':`Surrender cancelled. Name each item and amount, ${OFFER_HUD}.`,
    'An offer or condition cannot release property.':`Surrender cancelled. Make an explicit offer (“I offer…”), ${OFFER_HUD}.`,
    'Coin amount is not established.':`Surrender cancelled. State the amount in gold (“65 gold” or “all my gold”), ${OFFER_HUD}.`,
    'Item or quantity is not established by the quoted words.':`Surrender cancelled. Include the item name and quantity, ${OFFER_HUD}.`,
    'The explicit coin release is missing from this offer.':`Surrender cancelled. Your gold offer was missing from the plan. Send again, ${OFFER_HUD}.`,
};

// A typed and a spoken step share the very same phase validator. Never execute the legal
// half of an unhandled negotiation (especially an otherwise legal HUD retreat).
export function plannedNegotiation(commands,input,hud,state,content,text) {
    const isNegotiation=c=>['surrender','negotiation_answer'].includes(c.type);
    if (!commands.some(isNegotiation)) return null;
    const steps=[];
    const selected=input?.selection.kind==='phase'?input.selection.steps:[input?.selection];
    for (const planned of [...commands].sort((a,b)=>a.seq-b.seq)) {
        // Nutzertest P3 SURR-01: his words as they stand in the message (asterisks aside), and offering words make an offer
        const c={...planned,quote:literalQuote(text,planned.quote)};
        if (c.type==='surrender' && Array.isArray(c.terms))
            c.terms=offeredTerms(c.terms.map(t=>t && typeof t==='object' ? {...t,quote:literalQuote(text,t.quote)} : t),text);
        const id='plan-'+c.seq;
        const bound=hud?.bound?.indexOf(c.seq) ?? -1;
        if (bound>=0) {
            const step=selected[bound];
            const error=step.kind==='negotiation_answer' && step.accept && counterConsentError(state,content,text,{selected:true});
            if (error) return refusal(error);
            steps.push(step);
            continue;
        }
        if (c.needs!=null || typeof c.quote!=='string' || !text.includes(c.quote))
            return refusal('Clarify combat actions and prerequisites.');
        const start=text.indexOf(c.quote);
        if (/\b(?:do not|don’t|don't|never|won't|refuse to)\s*$/i.test(text.slice(0,start)) ||
            /\b(?:do not|don’t|don't|never|won't|refuse to)\s+(?:give|surrender|yield|accept|step|move|agree)\b/i.test(c.quote))
            return refusal('The negated action was skipped.');
        if (c.type==='surrender') {
            const error=checkTerms(state,content,c.terms,{text});
            if (error) return refusal(TERMS_SAID[error] || error);
            if (c.terms.some(t=>t.mode==='give') && !identifiesRecipient(state,c.target,text))
                return refusal('Name the recipient of the handover.');
            steps.push({id,kind:c.type,target:c.target ?? null,terms:c.terms,...hasPartner(state.encounter) && /\b(?:we|all of us|our party|both of us|together)\b/i.test(c.quote)?{group:true}:{}});
        } else if (c.type==='negotiation_answer') {
            const error=c.accept && counterConsentError(state,content,text);
            if (error) return refusal(error);
            steps.push({id,kind:c.type,accept:c.accept});
        } else if (c.type==='move' || c.type==='sidestep') {
            steps.push(c.type==='sidestep'?{id,kind:c.type}:{id,kind:c.type,dir:c.dir,target:c.target});
        } else if (c.type==='use_skill' && combatSlot({kind:'skill',skill:c.skill},content,state)==='minor') {
            steps.push({id,kind:'skill',skill:c.skill,dir:c.dir || 'away',target:c.target || null});
        } else return refusal('Surrender only allows a compatible secondary action.');
    }
    return validateActionSelection(steps.length===1?steps[0]:{id:'negotiation',kind:'phase',steps},state,content);
}
