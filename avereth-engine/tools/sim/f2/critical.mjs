// Synthetic 2×2 source isolation. No shop purchase or played acquisition rate is implied.
// The control retains the same base weapon. setup consumes no campaign dice.
import { createAdventurer } from '../core/adventurer.mjs';
import { SPEC_KEYS, specOf } from '../core/character.mjs';
import { SITUATION_KEYS, situationOf } from '../tactics/situation.mjs';
import { fight } from '../tactics/fight.mjs';
import { trialEffects } from '../adventure/telemetry.mjs';
import { gearOfferProfile, gearOfferName } from '../../../src/v4/items.js';
import { mintGear } from '../../../src/gear.js';
import { previewOnCopy } from '../../../src/v4/commands.js';
import { engineEvidence, passiveDrafts, offerPassives, acceptPassive, declinePassive } from '../../../src/v4/passive_growth.js';

// The test pins the fixture to the Rare from an actual Frontier insight definition.
export const thread = {
  key:'f2_critical', quality:'rare', scope:'combat', why:'Synthetic trial of Cut the Thread',
  effects:[{kind:'crit_pp',value:8},{kind:'crit_power',value:25}],
};

function setup(a, {cls, weaponFx, passive}) {
  const {c,rank}=a, before=a.s.rng.n;
  const book=events=>a.journal.book(events,{module:'critical',cause:'fixture'});
  const base=cls==='warrior' ? (c.rules.fe.economy.maul?'maul':'sword') : 'dagger';
  const pattern=weaponFx ? (cls==='warrior'?'fe_hammer':'fe_needle') : null;
  const quality=base==='dagger' && rank==='F' ? 'fine':'superior';
  const plain=gearOfferProfile(c,{base,rank,quality});
  // mintGear without an explicit pattern could randomly add another effect.
  const profile=pattern ? mintGear(c,a.s,plain,{kind:'stock',key:'f2_critical',base,label:'Synthetic setup',pattern}) : plain;
  const name=(pattern ? profile.effects[0].name+' · ' : '') + gearOfferName(profile);
  const object={id:'obj.f2_critical',holder:{entity:'pc'},name,kind:'item',profile,qty:1,use:'equipment'};
  book([{t:'object.created',d:{object}}]);
  const swap=previewOnCopy(structuredClone(a.s),c,{type:'equip',object:object.id});
  if (swap.status!=='resolved') throw Error('Cannot equip '+name+': '+swap.line);
  book(swap.events);
  const w=a.pc.equipment.weapon;
  if (w.object!==object.id || w.atk!==plain.atk || (w.profile?.effects?.[0]?.id ?? null)!==pattern)
    throw Error('Equipped weapon does not match the requested arm');

  const source=engineEvidence(a.s,c,thread);
  if (source.errors?.length) throw Error(source.errors.join(', '));
  book(source.events);
  const key='engine:'+thread.key;
  const draft=passiveDrafts(a.s,c).find(x=>x.key==='passive:'+key);
  if (!draft) throw Error('Cut the Thread did not produce a draft');
  const batch=offerPassives(a.s,c,[draft],{[draft.key]:{name:'Cut the Thread'}});
  book(batch.events);
  const [offer]=batch.offers;
  if (!offer) throw Error('Cut the Thread not offered');
  const answer=(passive?acceptPassive:declinePassive)(a.s,c,offer.decision);
  if (answer.refuse) throw Error(answer.refuse);
  book(answer.events);
  const evidence=a.s.growth.evidence[key];
  if (evidence.status!==(passive?'accepted':'declined') ||
      Object.values(a.pc.passives||{}).some(p=>p.name===offer.name)!==passive)
    throw Error('Passive decision did not take effect');
  if (a.s.rng.n!==before) throw Error('Critical setup changed the campaign stream');
  return {weapon_base:base,weapon_family:w.family,weapon_quality:quality,weapon_atk:w.atk,weapon_pattern:pattern,
    passive_evidence:key,passive_offer:offer.decision,passive_status:evidence.status};
}

function measure(records,enc) {
  const hits=[];
  let multi_actions=0;
  for (const [action,r] of records.entries()) {
    if (r.actor!=='pc' || !r.strikes?.length) continue;
    if (new Set(r.strikes.map(x=>x.target)).size<r.strikes.length) multi_actions++;
    for (const s of r.strikes) hits.push({
      action,skill:r.skill,round:r.round,opening:!!r.opening,target:s.target,
      roll:s.crit_roll??null,chance:s.crit?.chance??s.crit_chance??null,
      kind:s.crit?.kind??(s.crit?.ambush?'ambush':null),mult:s.crit?.multiplier??1,
      defense:s.defense??null,final:s.final??0,miss:!!s.miss,
    });
  }
  const count=kind=>hits.filter(x=>x.kind===kind).length;
  return {hits,rolls:hits.filter(x=>x.roll!=null).length,regular:count('regular'),ambush:count('ambush'),
    ambush_double:count('ambush_double'),multi_actions,first_attack:hits[0]?.skill??null,
    initiative_order:enc.order,pc_init:enc.combatants.pc.fixed.init,
    foe_init:Object.values(enc.combatants).filter(f=>f.side==='hostile').map(f=>f.fixed.init)};
}

export const criticalTask = {
  keys:[...SPEC_KEYS,...SITUATION_KEYS,'trace','path','passive','weaponFx'],
  check(cs) {
    if (typeof cs.passive!=='boolean'||typeof cs.weaponFx!=='boolean') throw Error('Specify passive and weaponFx as booleans');
    if (cs.path && cs.path!=='play') throw Error('Critical trial requires the play path');
    if (cs.gear && cs.gear!=='starter') throw Error('Critical trial owns the weapon setup');
  },
  run(cs,{c,seed,profile}) {
    if (!c.rules.fe?.combat || !c.rules.fe.economy?.market || !c.rules.fe.passives)
      throw Error('Critical trial requires Frontier combat, workshop and passives');
    const a=createAdventurer(c,specOf(cs),{seed,profile});
    const {rank}=a, arm=setup(a,cs);
    a.loadouts=new WeakMap();
    const n=a.journal.raw.length;
    const r=fight(a,situationOf(cs),{path:'play',trace:cs.trace||'none',keepRecords:true});
    const enc=a.journal.raw.slice(n).find(e=>e.t==='encounter.started')?.d.encounter;
    if (!enc) throw Error('No recorded encounter');
    const used=k=>Math.max(0,r.before[k]-r.after[k]);
    return {
      cls:cs.cls,level:r.pc_level,rank,path:r.path,info:r.info,behaviour:r.behaviour,status_detail:'synthetic',
      foe:r.foes.map(x=>x.anchor||x.npc).join('+'),count:r.foes.length,band:r.start_band,opening:r.opening,
      outcome:r.outcome,rounds:r.rounds,minutes:r.minutes,first_actor:r.first_actor,foes_before_pc:r.foes_before_pc,
      hp_used:used('hp'),mp_used:used('mp'),sta_used:used('sta'),potions:r.items_used,
      decisions:r.decisions,rejections:r.rejections,fallbacks:r.fallbacks,strikes:r.strikes,acts:r.executed,
      fe:trialEffects(a,n,r.records),critical:{...arm,...measure(r.records,enc)},...(r.trace?{trace:r.trace}:{}),
    };
  },
};
