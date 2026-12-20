// Re-run selected raw rows via playerTurn (persistCombat, real ammo, XP, loot and PP).
// The fixture starts just before initiative. No narration, ST, or invented campaign history.
import assert from 'node:assert/strict';
import {readFileSync,writeFileSync} from 'node:fs';
import {load,setup} from '../../../sim/combat.mjs';
import {applyEvent} from '../../../../src/state.js';
import {playerTurn} from '../../../../src/engine.js';
import {lootEvents} from '../../../../src/v4/loot.js';
import {label,pick,result} from './harness.mjs';
import {options} from './choices.mjs';
import {signal,arm,disarm} from './signature.mjs';

const content=await load();
const {cells,arms}=JSON.parse(readFileSync(new URL('./pairs.json',import.meta.url)));
const save=x=>JSON.parse(JSON.stringify(x));
const foldFrom = (s,events)=>{
    const reloaded = save(s);
    for(const ev of save(events)) applyEvent(reloaded,ev);
    return save(reloaded);
};

function mirror(cell,row,policy) {
    const variant=arms[policy], expected=row.out[policy];
    const ctx = setup(content,cell.sc,row.seed);
    ctx.state.scene.present.push('foe0');
    ctx.state.rng.seed=row.seed;
    ctx.enc.trigger_done=true;
    const start=save(ctx.state);
    const events=[{t:'encounter.started',d:{encounter:ctx.enc},rng_to:ctx.dice.n}];
    let state=foldFrom(start,events);
    const first = playerTurn(state,content,'',{intent:{kind:'none'},c:true});
    events.push(...first.events);
    state = first.state;
    const turns=[];
    let count=0, end, stop, checkpoint;
    const replay = (initial)=>{
        let s=save(initial);
        const block=[],log=[];
        while(s.encounter && s.turn<50) {
            assert.equal(s.encounter.current,'pc');
            const x={enc:s.encounter,state:s,content,c:true};
            const cue=signal(x); // also identifies the paired reference stop
            if (cue && !checkpoint) {
                checkpoint=save(s);
                assert.deepEqual(foldFrom(start,events.concat(block)),checkpoint);
            }
            const phase=cue ? Object.values(options(x)).find(p=>label(p)===expected[7]) : pick(x,'protect');
            assert.ok(phase);
            const before=[x.enc.combatants.pc.current.hp,x.enc.combatants.foe0.current.hp];
            const action = phase.find(a=>a.kind==='attack') || phase[0];
            const ticket=arm(x,phase,variant);
            const turn=playerTurn(s,content,label(phase),{intent:{...action,phase},c:true});
            assert.equal(turn.outcome.kind,'combat');
            assert.ok(!turn.outcome.illegal,turn.outcome.illegal);
            const update=turn.events.find(e=>e.t==='encounter.updated');
            // Persist only the resolved records, never temporary ATK or a queued benefit.
            disarm({enc:update.d.encounter},ticket);
            if(turn.state.encounter) disarm({enc:turn.state.encounter},ticket);
            block.push(...turn.events);
            const enc=update.d.encounter;
            log.push(...turn.outcome.records);
            if(initial===first.state) {
                const hp=[enc.combatants.pc.current.hp,enc.combatants.foe0.current.hp];
                const note={round:x.enc.round,before,phase:label(phase),declared:phase.length,hp};
                if(cue) {
                    count++;
                    stop={index:block.length-turn.events.length,choice:label(phase),text:ticket?.text || null};
                    note.gap=ticket?.gap ?? null;
                    note.counter=!!ticket?.counter;
                }
                turns.push(note);
            }
            s=turn.state;
            if(!s.encounter) end=enc;
        }
        assert.equal(s.encounter,null);
        assert.deepEqual(foldFrom(initial,block),save(s));
        return {block,s,log};
    };
    const {block,s,log}=replay(first.state);
    assert.equal(count,1);
    const reload=replay(checkpoint);
    assert.deepEqual(save(reload.block),save(block.slice(stop.index)));
    assert.deepEqual(save(reload.s),save(s));
    assert.deepEqual(foldFrom(start,events.concat(block)),save(s));
    // engine.js keeps only 20 records on the encounter. Count the entire turn stream.
    const r=result({...end,log}), close=block.filter(e=>e.t==='encounter.ended');
    assert.equal(close.length,1);
    assert.deepEqual([r.outcome,+r.hp.toFixed(3),+r.sta.toFixed(3),+r.mp.toFixed(3),r.arrows,turns.length,r.actions,stop.choice,turns.reduce((n,t)=>n+t.declared,0)],expected);
    assert.equal(lootEvents(s,content,end).events.length,0);
    const summary=close[0].d.summary;
    const pc=s.entities.pc.sheet;
    assert.equal(s.entities.pc.status==='dead',r.outcome==='dead');
    assert.equal(s.entities.foe0.status==='dead',r.outcome==='won');
    assert.equal(summary.xp_awarded>0,r.outcome==='won');
    if(cell.style==='bow') assert.equal(pc.inventory.standard_arrow,20-r.arrows);
    return {seed:row.seed,style:cell.style,policy,stop,turns,summary,level:pc.level,
        inventory:pc.inventory,loot:Object.values(s.objects).map(o=>[o.id,o.qty]),
        career:block.filter(e=>e.t==='career.recorded').map(e=>e.d),
        reloadedEvents:reload.block.length};
}

const examples=[];
for (const seed of [12101,13300,13413,14706,14800,14912,15103,15106,15607,15903]) {
    const cell=cells.find(c=>c.pairs.some(r=>r.seed===seed));
    const row=cell.pairs.find(r=>r.seed===seed);
    for (const policy of ['A','V1','V2_safe','V2_counter','V2_look']) examples.push(mirror(cell,row,policy));
}
writeFileSync(new URL('./mirror.json',import.meta.url),JSON.stringify(examples).replaceAll('},{"seed":','},\n{"seed":')+'\n');
console.log(examples.length,'playerTurn mirrors incl. mid-combat reload, continuation replay, full refold');
