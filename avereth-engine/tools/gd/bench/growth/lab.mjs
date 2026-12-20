// Fixed fixtures for gameplay research. All XP after the stated entry level,
// PP, mastery, class, skills, kill credit, arrows and loot come from engine events.
import assert from 'node:assert/strict';
import {load} from '../../../sim/combat.mjs';
import {startCampaign,openCommitted,playerTurn} from '../../../../src/engine.js';
import {fold,applyEvent} from '../../../../src/state.js';
import {selectClass,selectSkills} from '../../../../src/creation.js';
import {assignStat,awardXp} from '../../../../src/progression.js';
import {scaleCreature} from '../../../../src/npcgen.js';
import {Dice} from '../../../../src/rng.js';
import {attackAction,activeHostiles} from '../../../../src/combat.js';
import {nativeAction} from '../../../../src/v4/native_actions.js';
import {combatClock} from '../../../../src/v4/combat_director.js';
import {recoveryEvents} from '../../../../src/v4/commands.js';
import {itemProfile} from '../../../../src/v4/items.js';
import {finalizeGrowth} from '../../../../src/v4/growth.js';
import {developmentFeats} from '../../../../src/v4/feats.js';
import {view,pick,requireValid,result} from '../combat/harness.mjs';
import {validateState} from '../../../../src/validate.js';

export const content=await load();
const copy=x=>JSON.parse(JSON.stringify(x));
export const styles={
    quick:['warrior',['warrior.quick_slash','warrior.wake_cut'],{AGI:2,STR:1,VIT:2},'mobility'],
    iron:['warrior',['warrior.heavy_slash','warrior.guard'],{STR:3,VIT:2},'offense'],
    thrust:['rogue',['rogue.piercing_thrust','rogue.long_lunge'],{AGI:2,PER:1,VIT:2},'precision'],
    lunge:['rogue',['rogue.long_lunge','rogue.piercing_thrust'],{AGI:2,PER:1,VIT:2},'mobility'],
    sword:['rogue',['rogue.long_lunge','rogue.piercing_thrust'],{STR:3,VIT:2},'offense'],
    bow:['rogue',['rogue.reedline_shot','ranger.power_shot'],{AGI:1,PER:2,VIT:2},'precision'],
    bolt:['mage',['mage.arcane_bolt','mage.flame_lance'],{INT:3,VIT:2},'arcane'],
    stone:['mage',['mage.thunderstone','mage.forked_ember'],{INT:2,WIL:1,VIT:2},'arcane'],
    blend:['warrior',['warrior.quick_slash','warrior.wake_cut'],{INT:2,STR:1,VIT:2},'hybrid'],
    knight:['mage',['mage.arcane_bolt','mage.flame_lance'],{INT:2,STR:1,VIT:2},'hybrid'],
};

export class Run {
    constructor(style,seed,entry=13) {
        this.style=style;
        const [cls,skills,allocation,target]=styles[style];
        this.target=target;
        this.primary=skills[0]; this.allocation=allocation;
        this.events=startCampaign(content,{seed}); this.s=fold(this.events);
        this.book(selectClass(this.s,content,cls).events);
        this.book(selectSkills(this.s,content,skills).events);
        this.book(awardXp(this.sh,entry*(entry-1)/2*content.rules.progression.xp_to_next_per_level,content,'GD3 entry fixture'));
        this.points(); this.hall();
        if (style==='sword'||style==='knight') {
            this.book([{t:'item.changed',d:{id:'pc',item:'starter_longsword_r2',qty:1,why:'GD3 fixture'}}]);
            this.native('#equip item.starter_longsword_r2');
            assert.equal(this.sh.equipment.weapon,'starter_longsword_r2');
            if (style==='sword') this.primary='weapon.strike';
        }
        if (style==='blend') {
            const id='obj.stone',name='F-Rank Skill Stone';
            const profile=itemProfile(content,{name,teaches:{source:'stone',fn:'bolt',tags:['Arcane']}});
            this.book([{t:'object.created',d:{object:{id,name,kind:'item',profile,qty:1,holder:{entity:'pc'}}}}]);
            const lesson=finalizeGrowth(this.s,content,{},[{key:'stone:'+id,object:id}]);
            assert.equal(lesson.learned.length,1,JSON.stringify(lesson.failed));
            this.book(lesson.events);
            assert.ok(this.s.objects[id].holder.consumed);
            this.primary=lesson.learned[0].skill;
        }
        this.recover();
    }
    get sh() {return this.s.entities.pc.sheet;}
    emit(e) {applyEvent(this.s,e);this.events.push(e);}
    book(events) {for (const e of events) this.emit(e);}
    fork() {
        const run=Object.assign(Object.create(Run.prototype),this);
        run.s=structuredClone(this.s); run.events=[...this.events];
        return run;
    }
    replay() {
        const loaded=fold(copy(this.events));
        assert.deepEqual(copy(loaded),copy(this.s));
        this.s=loaded;
        assert.deepEqual(validateState(this.s,content),[]);
    }
    // Controlled E2 transfer, never counted as earned XP.
    jump(level) {
        const diff=level*(level-1)-this.sh.level*(this.sh.level-1);
        this.book(awardXp(this.sh,diff/2*content.rules.progression.xp_to_next_per_level-this.sh.xp,content,'GD3 E2 transfer fixture'));
        this.points(); this.recover();
    }
    points() {
        const n=this.sh.free_points;
        if (n===0) return;
        const entries=Object.entries(this.allocation);
        for (const [k,v] of entries) {
            const count=k==='VIT'?this.sh.free_points:Math.floor(n*v/5);
            if (count) this.book(assignStat(this.sh,k,count,content).events);
        }
        assert.equal(this.sh.free_points,0);
    }
    hall() {
        const at=this.s.scene.location+'.guild_hall';
        assert.ok(this.s.places[at]); this.emit({t:'scene.moved',d:{at,reset_present:true,place:'Guild hall'}});
    }
    native(text) {
        const ans=nativeAction(this.s,content,text,this.s.turn+1) || playerTurn(this.s,content,text,{c:true});
        assert.ok(ans, text);
        this.book(ans.events);
        return ans;
    }
    recover(minutes=600) {
        const recovered=recoveryEvents(this.s,content,minutes,'rest');
        this.book([{t:'time.advanced',d:{minutes,why:'rest'}},...recovered.events]);
    }
    practice(sid) {
        const start=this.s.clock.minute;
        const pass=this.native('#practice '+sid+' 60');
        const pp=pass.events.filter(e=>e.t==='skill.progress').reduce((n,e)=>n+e.d.gained,0);
        const minutes=this.s.clock.minute-start;
        return {day:Math.floor(start/1440)+1,minutes,pp,command:pass.command?.panels?.[0]};
    }
    learn(ref) {
        const r=this.native('#skills accept '+ref);
        const accepted=r.events.find(e=>e.t==='skill.evolved'||e.t==='skill.learned');
        assert.ok(accepted,JSON.stringify(r.command));
        this.book(developmentFeats(this.s,content,r.events));
        return accepted.d.to||accepted.d.skill;
    }
    strike(sid,band,level,{anchor='wolf',type='normal',count=1,c=content,protect=false}={}) {
        const s=this.s, start=this.events.length;
        assert.notEqual(s.entities.pc.status,'dead');
        const initial=this.sh.level;
        const at=s.scene.location+'.umland';
        this.emit({t:'turn.begun',d:{turn:s.turn+1,input:'Controlled encounter'}});
        this.emit({t:'scene.moved',d:{at,place:'Training ground',reset_present:true}});
        const a=c.anchors.get(anchor), ids=[];
        for (let j=0;j<count;j++) {
            const id='creature.gd'+s.turn+'_'+j; ids.push(id);
            const entity={id,kind:'creature',anchor,name:a.name,species:a.name,status:'alive',
                location:s.scene.location,profile:scaleCreature(a,level,type,c)};
            this.book([{t:'entity.created',d:{entity}},{t:'scene.entered',d:{id,band}},
                {t:'scene.awareness',d:{id,level:'aware'}},{t:'combat.pending',d:{by:id}}]);
        }
        const dice=Dice.from(s);
        const entered=openCommitted(s,c,dice,e=>this.emit(dice.n!==s.rng.n?{...e,rng_to:dice.n}:e),{c:true});
        assert.ok(entered?.kind==='started');
        let last=entered;
        const actions=[];
        while (s.encounter) {
            if (actions.length>40) throw Error('cap on '+sid);
            assert.equal(s.encounter.current,'pc');
            const ctx=view({state:s,content:c,enc:s.encounter,c:true});
            const target=activeHostiles(ctx.enc)[0].id;
            let act;
            if (sid && ctx.enc.combatants.pc.fixed.actions[sid]) {
                for (const move of [null,'closer']) {
                    const trial=attackAction(ctx,'pc',target,sid,{validateOnly:true,move});
                    if (trial.illegal) continue;
                    act={kind:'attack',skill:sid,target,...move?{move}:{}};
                    break;
                }
            }
            if (!act) {
                const phase=pick(ctx,'press');
                act={...phase.at(-1),phase};
            } else if (protect && !act.move && ctx.enc.combatants.pc.fixed.actions['warrior.guard']) {
                const phase=pick(ctx,'protect');
                if (phase.some(a=>a.skill===sid)) act={...act,phase};
            }
            const out=playerTurn(s,c,act.skill||act.kind,{c:true,intent:act});
            assert.equal(out.outcome?.kind,'combat',JSON.stringify([act,out.outcome?.kind,out.command?.panels]));
            assert.ok(!out.outcome.illegal&&!out.outcome.records.some(r=>r.illegal),JSON.stringify([act,out.outcome.illegal]));
            last=out.outcome; this.book(out.events); actions.push(act.skill||act.kind);
        }
        assert.ok(last.ended);
        this.emit(combatClock(last));
        const records=this.events.slice(start);
        const enc=records.findLast(e=>e.d?.encounter?.combatants).d.encounter;
        const r=requireValid(result(enc));
        const pp=records.filter(e=>e.t==='skill.progress').map(e=>[e.d.skill,e.d.gained]);
        const data={level:initial,anchor,target:level,band,type,actions,round:r.round,won:r.outcome==='won',outcome:r.outcome,
            hp:+r.hp.toFixed(2),mp:this.sh.mp,sta:this.sh.sta,arrows:r.arrows,xp:last.ended.xp_awarded,
            pp,marks:records.find(e=>e.t==='growth.noted')?.d?.marks||{},
            loot:records.filter(e=>e.t==='object.created').length};
        if (r.outcome!=='dead') {this.points();this.hall();}
        return data;
    }
}
export function approach(style,index,run) {
    if(style==='blend'&&index%2===0) return 'warrior.quick_slash';
    if(style==='knight'&&index%2===0) return 'weapon.strike';
    return run.primary;
}
export function rangeFor(sid) {
    return sid==='mage.arcane_bolt'||sid==='rogue.reedline_shot'||sid.startsWith('dyn.')?'MEDIUM':'SHORT';
}
