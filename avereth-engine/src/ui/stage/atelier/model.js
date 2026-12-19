import {gearFeature} from '../../../gear.js';
import {compareEffects,fittedSheet} from '../../../gear_view.js';
import {pointPreview} from '../../../commands.js';
import {statusModel} from '../../model/status.js';
import {inventoryModel} from '../../model/panes.js';
import {growthModel} from '../../model/growth.js';
import {armorLine,itemOf,deriveCharacter,weaponAttackOf,sheetNeed} from '../../../derived.js';
import {effectsNow} from '../../../proficiency_display.js';
import {rulesetOf,skillOf} from '../../../content.js';
import {promotionPp} from '../../../skills.js';
import {effectiveStats,passiveSlots,passiveTotals,skillCostAmount,passiveEffects,passiveWhen} from '../../../passives.js';
import {profileOf,rankRefusal} from '../../../v4/items.js';
import {previewOutfit} from '../../../v4/native_actions.js';
import {quiverCapacity,quiverOfPiece,quiverText,quiverView} from '../../../v4/ammo.js';
import {portrait} from '../portraits.js';
import {motionOf} from '../combat-recipes.js';
import {history,chapters} from './history.js';

// U38-02 (.321): the quiver is a slot of the outfit (fitting room, preview, confirm, unequip), the same plan as the others
export const slots=['weapon','armor','offhand','clothing','quiver'];
const describe=p=>({...p,description:passiveEffects(p),when:passiveWhen(p)});
const quiverPiece=(p,c)=>p?.kind==='gear'&&p.slot==='quiver'&&Array.isArray(p.effects)?p:quiverOfPiece(c,p);
const gear=(p,sh,c)=>{
    const q=(p.profile||p).slot==='quiver'?quiverPiece(p.profile||p,c):null;
    return {feature:q?quiverText(c,q):[armorLine(p,sh,c),gearFeature(p.profile||p)].filter(Boolean).join(' · '),mark:(p.profile||p).effects?.[0]?.name,slot:p.slot||p.profile?.slot,rank:p.rank,quality:p.quality||p.profile?.quality,family:p.family,
        atk:p.atk,matk:p.matk,def:p.def,mdef:p.mdef,...(q?{capacity:quiverCapacity(c,q)}:{})};
};

export function atelierModel(api) {
    const {state:s,content:c,chat,look}=api;
    const sh=s.entities.pc.sheet;
    const pc=statusModel(s,c);
    const growth=growthModel(s,c);
    const bag=inventoryModel(s,c);
    const log=history(api);
    const portraitOf=world=>portrait(world,chat,{kind:'pc',id:'pc',look},c);
    const cost=passiveTotals(sh,c).cost;
    const effective=effectiveStats(sh,c),ruleset=rulesetOf(s);
    const skills=Object.entries(sh.skills||{}).flatMap(([key,t])=>{
        const skill=skillOf(c,key,s);
        if(!skill)return [];
        const previous=log.previous.get(key);
        const history=log.progress.get(key)||[];
        return [{...skill,id:key,tags:skill.tags||[],origin:s.growth?.done?.some(g=>g.skill===key && g.key?.startsWith('mat:'))?'manual':skill.origin?.kind,was:previous?.name,
            prof:t.prof,pp:t.pp,need:promotionPp(c,skill,s),paid:skillCostAmount(c,skill,t.prof,cost,true),
            history,motion:motionOf(skill),effectsNow:effectsNow(c,skill,effective,t.prof,ruleset),
            // MV-09: learned, but not usable with the weapon in hand now (the fight's own rule)
            needs:sheetNeed(skill,sh,c)}];
    });
    const passives=Object.values(sh.passives||{}).map(describe);
    const worn=bag.worn.map(w=>{
        const ref=sh.equipment[w.slot],piece=itemOf(ref,c);
        const id=typeof ref==='string'?'item.'+ref:ref.object||ref.id;
        const without = {...sh,equipment:{...sh.equipment,[w.slot]:null}};
        return {...gear(piece,sh,c),notes:compareEffects(s,c,without,sh),slot:w.slot,name:w.name,anchor:log.identity(id),off:w.unequip};
    });
    // MV-14 (.317): what he wears now, the measure of a better piece (a hint only, nothing is put on for him)
    const nowValues=deriveCharacter(sh,c),measures=['atk','matk','def','mdef'];
    const pack=bag.groups.flatMap(g=>g.items.map(a=>{
        const obj=s.objects[a.id],src=obj?.source;
        const p=obj && profileOf(c,obj) || c.items.get(a.id.replace(/^item\./,''));
        const category=a.use==='equipment'?'Equipment':/trophy/i.test(a.name)?'Trophies':
            obj?.kind==='resource'?'Material':a.quest||obj?.kind==='document'?'Documents':
            p?.kind==='skill_source'?'Learn':['food','consumable'].includes(a.use)?'Consumables':'Other';
        const source=({special_reward:'Special loot',loot:'Combat loot',bought:'Purchased',guild:'Guild'})[src?.how] || null;
        const piece=category==='Equipment' && p?.slot && slots.includes(p.slot)?gear(p,sh,c):null;
        const reason=piece && rankRefusal(c,sh.level,{...p,kind:'gear',title:a.name});
        // Sorting needs only the stat projection. Only a selected piece invokes
        // the transaction validator, never one full world clone per inventory row.
        const on=piece && a.equippable && !reason;
        const score=on?deriveCharacter(fittedSheet(sh,p),c):null;
        const gain=score?measures.filter(k=>score[k]>nowValues[k]).map(k=>k.toUpperCase()+' +'+(score[k]-nowValues[k])):[];
        const upgrade=gain.length && !measures.some(k=>score[k]<nowValues[k]) ? gain.join(' · ') : null;
        return {...a,anchor:log.identity(a.id),category,group:g.label,source,turn:src?.turn,
            rank:p?.rank??obj?.rank,...piece,reason,on,score,upgrade};
    }));
    const byAnchor=new Map(pack.map(x=>[x.anchor,x]));
    function project(changes){
        const items=Object.fromEntries(worn.map(x=>[x.slot,x]));
        const pairs=Object.entries(changes).map(([slot,anchor])=>{
            const x=anchor===null?null:byAnchor.get(anchor);
            if(anchor!==null && (!x?.on || x.slot!==slot))throw new Error('Stock changed');
            items[slot]=x;
            return [slot,x?.id??null];
        });
        const result=pairs.length?previewOutfit(s,c,pairs):{ok:true,state:s};
        if(!result.ok)throw new Error(result.reason);
        const sheet=result.state.entities.pc.sheet;
        return {items,sheet,requirements:Object.fromEntries(skills.map(k=>[k.id,sheetNeed(k,sheet,c)])),
            notes:compareEffects(s,c,sh,sheet,{bindings:false}),weaponSkill:weaponAttackOf(sheet,c,ruleset)?.skill,command:result.command,figure:portraitOf(result.state),
            quiver:changes.quiver!==undefined?quiverView(result.state,c):bag.quiver,
            values:deriveCharacter(sheet,c),effective:effectiveStats(sheet,c)};
    }
    const current=project({});
    return {pc,avatar:current.figure,weaponSkill:current.weaponSkill,thin:sh,ruleset,pack,worn,values:current.values,effective:current.effective,
        passives,skills,project,attributes:growth.stats,offers:growth.offers,calm:growth.calm && !bag.foes,
        quiver:bag.quiver,quiverCalm:bag.calm && !bag.foes,quiverWhy:!bag.calm?'Not during a fight':bag.foes?'Not while foes are at hand':null,
        training:growth.learning.skills.filter(x=>!x.why).map(x=>x.id),slots:passiveSlots(c),turn:s.turn,
        campaign:api.profile+'.'+log.seed,label:'Avereth',book:chapters(log,[...pack,...worn])};
}

// Re-evaluate the exact assignment at the confirming click.
export function allocation(api,plan) {
    const preview=pointPreview(api.state,api.content,plan);
    return {...preview,submit:()=>!api.blocked && !!preview.command && api.command(preview.command)};
}
