import {load} from '../../sim/combat.mjs';
import {combatTargets,distance,orderedPhase} from '../../../src/combat.js';
import {plan} from './vergleich.mjs';
import {make,heroes} from './ufer.mjs';
import {turn,outcome} from './feld.mjs';
import assert from 'node:assert/strict';

const combos=process.argv[2]==='combine';
function decide(ctx,policy) {
    const {enc}=ctx, f=enc.field;
    if (combos) {
        const base=plan(ctx,policy);
        if (!f.steal) return base;
        // Already holding the boss? Keep the scheduled action, including Guard, if it stays in contact.
        if (distance(enc,'pc',f.caller)==='ENGAGED') {
            const seq=base.phase||[base];
            const holds=seq.every(a=>!a.move && !['move','sprint'].includes(a.kind)
                && a.skill!=='rogue.evasive_step' && (a.skill!=='rogue.long_lunge'||a.target===f.caller));
            if (holds) return base;
        }
    } else if (policy!=='deny') return plan(ctx,policy);
    if (!f.steal) return plan(ctx,'routine');
    const target=f.steal.actor;
    const usual=plan(ctx,combos?policy:'routine');
    // Keep an attack if possible. Two steps cost the shot. Use only a real, legal sprint.
    const attack=(usual.phase||[usual]).find(a=>a.kind==='attack');
    if (attack) {
        const {skill}=attack, action={kind:'attack',target,skill};
        if (distance(enc,'pc',target)==='ENGAGED') return action;
        const phase=[{kind:'move',dir:'closer',target},action];
        if(distance(enc,'pc',target)==='SHORT' && !orderedPhase(ctx,phase,{preview:true}).illegal)
            return {phase};
    }
    const sprint={kind:'sprint',dir:'closer',target};
    if (distance(enc,'pc',target)==='MEDIUM' && !orderedPhase(ctx,[sprint],{preview:true}).illegal) return sprint;
    return usual;
}
const c=await load(),rows=[];
for(const site of ['furt','turm']) for(const hero in heroes) for (const quality of ['common','fine']){
    const create=make(c,site,hero,quality);
    for(const mode of ['load','theft']) for(const policy of ['routine','hunter','cross','spare','deny']){
        if(policy==='deny' && mode==='load') continue;
        if(combos && (mode==='load'||policy==='deny')) continue;
        const row={site,hero,quality,mode,policy,n:32,win:0,delivery:0,warning:0,stolen:0,heal:0,sprint:0,round:0,hp:0,sta:0,mp:0,results:''};
        for(let seed=64200;seed<64232;seed++){
            const ctx=create(seed,mode),{enc}=ctx;
            turn(ctx,null);
            while(!outcome(enc)){
                assert.ok(enc.round<60 && combatTargets(enc).length);
                turn(ctx,decide(ctx,policy));
            }
            const win=outcome(enc)==='win',saved=win&&enc.field.stock>0;
            assert.ok(win||outcome(enc)==='death');
            row.win+=+win; row.delivery+=+saved;
            row.warning+=+!!enc.field.warned;
            const theft=enc.log.filter(r=>r.stolen);
            assert.ok(theft.length<=1);
            row.stolen+=theft.length;row.heal+=theft[0]?.heal||0;
            row.sprint+=enc.log.filter(r=>r.actor==='pc'&&r.kind==='sprint').length;
            row.round+=enc.log.at(-1).round;row.hp+=enc.combatants.pc.current.hp;
            for(const r of enc.log) if(r.actor==='pc'&&r.cost) row[r.cost.resource]+=r.cost.amount;
            row.results+=saved?'S':win?'W':'D';
        }
        rows.push(row);
    }
}
console.log(Object.keys(rows[0]).join(','));
for(const row of rows) console.log(Object.values(row).join(','));
