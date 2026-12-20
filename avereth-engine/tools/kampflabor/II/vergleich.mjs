import {writeFileSync} from 'node:fs';
import {resolve} from 'node:path';
import {fileURLToPath} from 'node:url';
import {strict as assert} from 'node:assert';
import {load} from '../../sim/combat.mjs';
import {choose,options} from '../fights.mjs';
import {orderedPhase,combatTargets} from '../../../src/combat.js';
import {canFight} from '../../../src/party_line.js';
import {make,heroes,sites} from './ufer.mjs';
import {turn,outcome,variants,crosses} from './feld.mjs';

const pilotPolicies=['routine','kite','hunter','cross','read','wait'];
export const policies=[...pilotPolicies,'spare','rush'];
// Same power and fallback as the first laboratory. Visible references only.
function defend(ctx, power, minor) {
    if (power.kind!=='attack' || power.move || !minor) return power;
    const phase=[power,{kind:'skill',skill:minor.id,dir:'away',target:power.target}];
    return orderedPhase(ctx,phase,{preview:true}).illegal ? power : {phase};
}
export function plan(ctx,policy) {
    if (['kite','routine'].includes(policy)) return choose(ctx,policy);
    const {enc}=ctx, f=enc.field, {x}=enc.line;
    if (policy==='hunter') {
        const {power,minor}=options(ctx,f.hunter);
        return defend(ctx,power,minor);
    }
    const {power,minor}=options(ctx);
    if (policy==='read' && (f.mark || enc.signal)) {
        const id=f.mark?.hunter || enc.signal.id;
        // Move away from the contact OR out of the committed caster's MEDIUM reach.
        // Stepping away from the hunter towards a mage can still be worthwhile.
        if (power.kind==='attack' && !power.move) {
            for (const target of [f.caller,id]) {
                if (!canFight(enc,'pc',target)) continue;
                const phase=[power,{kind:'move',dir:'away',target}];
                const attempt=orderedPhase(ctx,phase,{preview:true});
                if (attempt.illegal) continue;
                const end=attempt.records.at(-1).move?.to ?? attempt.records.at(-1).to;
                if (Number.isFinite(end) && (f.mark && Math.abs(end-x[f.caller])>2 || Math.abs(end-x[id])>Math.abs(x.pc-x[id])))
                    return {phase};
            }
        }
        return defend(ctx,power,minor);
    }
    if (policy==='spare') {
        // Preserve the last two doses. A shot in each direction can break both before the next turn.
        if (f.stock!==1 && f.stock!==2) return choose(ctx,'routine');
        policy='cross';
    }
    const route=policy==='rush' ? {...f,stock:-1} : f;
    if (['cross','rush'].includes(policy) && canFight(enc,'pc',f.caller) && crosses(route,x.pc,x[f.caller])) {
        const step={kind:'move',dir:'closer',target:f.caller};
        if (power.kind==='attack' && !power.move) {
            const phase=[step,power];
            if (!orderedPhase(ctx,phase,{preview:true}).illegal) return {phase};
        }
        if (power.move && power.target===f.caller) return power;
        return step;
    }
    if (['cross','rush'].includes(policy)) return defend(ctx,power,minor?.effects.some(e=>e.kind==='reposition')?null:minor);
    if (policy==='wait') return defend(ctx,power,minor);
    return choose(ctx,'routine');
}

export function simulate(ctx,policy,trace=null,first=null) {
    const {enc}=ctx;
    let moves=0, opening='';
    function play(act) {
        const call=enc.field.mark?'Zange':enc.signal?'Hieb':null;
        const records=turn(ctx,act);
        if (trace) trace.push({call,act,records:records.map(r=>[r.actor,r.skill_name||r.kind,r.factor??null,
            ...(r.strikes||[]).map(s=>[s.target,s.hp_before,s.hp_after,s.obstacle??null])]),
            x:{...enc.line.x},remaining:enc.field.stock});
    }
    play(null);
    while (!outcome(enc)) {
        assert.ok(++moves<=60);
        assert.equal(enc.current,'pc');
        assert.ok(combatTargets(enc).length);
        const act=(moves===1&&first) || plan(ctx,policy);
        if (moves===1) opening=JSON.stringify(act);
        play(act);
    }
    const pc=enc.combatants.pc.current, own=enc.log.filter(r=>r.actor==='pc');
    const cost=k=>own.reduce((n,r)=>n+(r.cost?.resource===k?r.cost.amount:0),0);
    const blocks=rows=>rows.flatMap(r=>r.strikes||[]).filter(s=>s.obstacle!=null).length;
    const cast=enc.log.find(r=>r.trap);
    const end=outcome(enc), win=+(end==='win');
    return {opening,end,win,death:+(end==='death'),flight:+(end==='flight'),escape:+(end==='escape'),surrender:+(end==='surrender'),
        delivered:win*+(enc.field.stock>0),stock:Math.max(0,enc.field.stock)*win,
        hp:pc.hp,round:enc.log.at(-1).round,sta:cost('sta'),mp:cost('mp'),arrows:own.reduce((n,r)=>n+(r.ammo?.used||0),0),
        blocks:blocks(enc.log),self:blocks(own),call:+!!enc.field.called,high:+(cast?.factor===1.4),
        weak:+(cast?.factor===0.7),miss:+(cast?.factor===0),sweep:+!!enc.calls?.length};
}
export async function collect(start,n,file,strategies=policies) {
    const c=await load(),rows=[];
    for (const site in sites) for (const hero in heroes) for (const quality of ['common','fine']) {
        const create=make(c,site,hero,quality);
        for (const mode in variants) {
            const group=strategies.map(policy=>({site,hero,quality,mode,policy,n}));
            for (let seed=start;seed<start+n;seed++) {
                let base;
                for (const row of group) {
                    const r=simulate(create(seed,mode),row.policy);
                    base ??= r;
                    const values={...r,gain:+(r.win>base.win),loss:+(r.win<base.win),saved:+(r.delivered>base.delivered),
                        lost:+(r.delivered<base.delivered),other:+(r.opening!==base.opening)};
                    for (const [k,v] of Object.entries(values)) if(typeof v==='number') row[k]=(row[k]||0)+v;
                }
            }
            rows.push(...group);
        }
    }
    writeFileSync(file,[Object.keys(rows[0]),...rows.map(Object.values)].map(r=>r.join(',')+'\n').join(''));
    console.log(start,n,rows.length*n);
}
if (resolve(process.argv[1]||'')===fileURLToPath(import.meta.url)) {
    const pilot=process.argv[2]==='pilot';
    await collect(pilot?1101:8101,pilot?2:16,pilot?'pilot.csv':'ufer.csv',pilot?pilotPolicies:policies);
}
