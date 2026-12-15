import {pointPreview} from '../../../commands.js';
import {statusModel} from '../../model/status.js';
import {inventoryModel} from '../../model/panes.js';
import {growthModel} from '../../model/growth.js';
import {itemOf,deriveCharacter,weaponAttackOf} from '../../../derived.js';
import {effectsNow} from '../../../proficiency_display.js';
import {rulesetOf,skillOf} from '../../../content.js';
import {promotionPp} from '../../../skills.js';
import {effectiveStats,passiveSlots,passiveTotals,skillCostAmount,passiveEffects,passiveWhen} from '../../../passives.js';
import {profileOf,rankRefusal} from '../../../v4/items.js';
import {previewOutfit} from '../../../v4/native_actions.js';
import {portrait} from '../portraits.js';
import {motionOf} from '../combat-recipes.js';
import {history,chapters} from './history.js';

export const slots=['weapon','armor','offhand','clothing'];
const describe=p=>({...p,description:passiveEffects(p),when:passiveWhen(p)});
const gear=p=>({slot:p.slot,rank:p.rank,quality:p.quality||p.profile?.quality,family:p.family,
    atk:p.atk,matk:p.matk,def:p.def,mdef:p.mdef});

export function atelierModel(api) {
    const {state:s,content:c,chat,look}=api;
    const sh=s.entities.pc.sheet;
    const pc=statusModel(s,c);
    pc.guild=s.guild?.membership?.rank??pc.guild;
    const growth=growthModel(s,c);
    const bag=inventoryModel(s,c);
    const log=history(api);
    const portraitOf=world=>portrait(world,chat,{kind:'pc',id:'pc',look},c);
    const cost=passiveTotals(sh,c).cost;
    const effective=effectiveStats(sh,c),ruleset=rulesetOf(s);
    const skills=Object.entries(sh.skills||{}).flatMap(([key,t])=>{
        const skill=skillOf(c,key,s);
        if(!skill)return [];
        const previous=sh.skill_history?.find(x=>x.evolved_to===key);
        const history=log.progress.flatMap(({t,d,n})=>{
            if(t==='skill.learned' && d.skill===key)return [{n,title:d.why||'Erlernt'}];
            if(t==='skill.evolved' && d.to===key)return [{n,title:d.from_name+' → '+skill.name}];
            if(t==='skill.progress' && (d.skill===key||d.skill===previous?.id) && d.to)
                return [{n,title:(d.skill===key?'':previous.name+' · ')+'P'+d.to.prof+' · '+d.to.pp+' PP'}];
            return [];
        });
        return [{...skill,id:key,tags:skill.tags||[],origin:skill.origin?.kind,was:previous?.name,
            prof:t.prof,pp:t.pp,need:promotionPp(c,skill,s),paid:skillCostAmount(c,skill,t.prof,cost,true),
            history,motion:motionOf(skill),effectsNow:effectsNow(c,skill,effective,t.prof,ruleset)}];
    });
    const passives=Object.values(sh.passives||{}).map(describe);
    const worn=bag.worn.map(w=>{
        const ref=sh.equipment[w.slot],piece=itemOf(ref,c);
        const id=typeof ref==='string'?'item.'+ref:ref.object||ref.id;
        return {...gear(piece),slot:w.slot,name:w.name,anchor:log.identity(id),off:w.unequip};
    });
    const pack=bag.groups.flatMap(g=>g.items.map(a=>{
        const obj=s.objects[a.id],src=obj?.source;
        const p=obj && profileOf(c,obj) || c.items.get(a.id.replace(/^item\./,''));
        const category=a.use==='equipment'?'Ausrüstung':/trophy/i.test(a.name)?'Trophäen':
            obj?.kind==='resource'?'Material':a.quest||obj?.kind==='document'?'Dokumente':
            p?.kind==='skill_source'?'Lernen':['food','consumable'].includes(a.use)?'Verbrauch':'Sonstiges';
        const source=({special_reward:'Sonderbeute',loot:'Kampfbeute',bought:'Gekauft',guild:'Gilde'})[src?.how] || null;
        const piece=category==='Ausrüstung' && p?.slot && slots.includes(p.slot)?gear(p):null;
        const reason=piece && rankRefusal(c,sh.level,{...p,kind:'gear',title:a.name});
        // Sorting needs only the stat projection. Only a selected piece invokes
        // the transaction validator, never one full world clone per inventory row.
        const on=piece && a.equippable && !reason;
        return {...a,anchor:log.identity(a.id),category,group:g.label,source,turn:src?.turn,
            rank:p?.rank??obj?.rank,...piece,reason,on,
            score:on?deriveCharacter({...sh,equipment:{...sh.equipment,[piece.slot]:p}},c):null};
    }));
    const byAnchor=new Map(pack.map(x=>[x.anchor,x]));
    function project(changes){
        const items=Object.fromEntries(worn.map(x=>[x.slot,x]));
        const pairs=Object.entries(changes).map(([slot,anchor])=>{
            const x=anchor===null?null:byAnchor.get(anchor);
            if(anchor!==null && (!x?.on || x.slot!==slot))throw new Error('Bestand geändert');
            items[slot]=x;
            return [slot,x?.id??null];
        });
        const result=pairs.length?previewOutfit(s,c,pairs):{ok:true,state:s};
        if(!result.ok)throw new Error(result.reason);
        const sheet=result.state.entities.pc.sheet;
        return {items,sheet,weaponSkill:weaponAttackOf(sheet,c,ruleset)?.skill,command:result.command,figure:portraitOf(result.state),
            values:deriveCharacter(sheet,c),effective:effectiveStats(sheet,c)};
    }
    const current=project({});
    return {pc,avatar:current.figure,weaponSkill:current.weaponSkill,thin:sh,ruleset,pack,worn,values:current.values,effective:current.effective,
        passives,skills,project,attributes:growth.stats,offers:growth.offers,calm:growth.calm && !bag.foes,
        training:growth.learning.skills.map(x=>x.id),slots:passiveSlots(c),turn:s.turn,
        campaign:api.profile+'.'+log.seed,label:'Avereth',book:chapters(log,[...pack,...worn])};
}

// Re-evaluate the exact assignment at the confirming click.
export function allocation(api,plan) {
    const preview=pointPreview(api.state,api.content,plan);
    return {...preview,submit:()=>!api.blocked && !!preview.command && api.command(preview.command)};
}
