import {writeFileSync} from 'node:fs';
import assert from 'node:assert/strict';
import {setup} from '../../sim/combat.mjs';
import {c} from '../bench/craft/game.mjs';
import {preview,attacks,foes,styles,build,label} from '../bench/combat/harness.mjs';
import {moveAction,distance,orderedPhase} from '../../../src/combat.js';

// Two selected NPC action slots with a real player phase between. No initiative,
// autonomous trigger or turn-tick simulation. Only tests geometrical feasibility.
const out=[];
for(const style of styles)for(const reply of ['press','giveGround','stay']){
    const ctx=setup(c,{id:'duel',pc:build(style,12,'balanced'),band:'MEDIUM',opponent:{anchor:'boar',type:'elite',level:11}},3);
    const {enc}=ctx,foe=foes(enc)[0],target=foe.id;
    const dist=()=>distance(enc,target,'pc');
    assert.equal(dist(),'MEDIUM');
    const prep=moveAction(ctx,target,'closer','pc');
    assert.equal(dist(),'SHORT');
    const step={kind:'move',dir:reply==='press'?'closer':'away',target};
    const options=attacks(ctx).map(p=>p.find(x=>x.kind==='attack')).filter(Boolean);
    const candidates=reply==='stay'?[...(style==='shield'?[[{kind:'skill',skill:'warrior.guard'}]]:[]),...options.map(a=>[a])]
        :[...options.flatMap(a=>[[step,a],[a,step]]),[step]];
    const selected=candidates.find(p=>preview(ctx,p));
    if(!selected){out.push({style,reply,action:null});continue;}
    const r=orderedPhase(ctx,selected);
    assert.ok(!r.illegal);
    const end=dist(),prior=enc.combatants.pc.current.hp;
    let response,hit=0;
    if(enc.combatants[target].current.hp<=0) response='dead';
    else if(end==='SHORT'){
        const x=orderedPhase(ctx,[{kind:'move',dir:'closer',target:'pc'},{kind:'attack',target:'pc',skill:null}],{actor:target});
        assert.ok(!x.illegal);
        assert.equal(x.records.at(-1).band,'ENGAGED');
        hit=x.records.at(-1).strikes.length;
        response='rush';
    }else if(end==='ENGAGED') response='jammed';
    else{
        const m=moveAction(ctx,target,'closer','pc');
        assert.ok(!m.illegal);
        response='short';
    }
    out.push({style,reply,action:label(selected),first:[prep.from,prep.to],end,response,final:dist(),strikes:hit,lost:prior-enc.combatants.pc.current.hp});
}
for(const style of styles){
    const rows=out.filter(x=>x.style===style&&x.action);
    assert.equal(rows.find(x=>x.reply==='press').end,'ENGAGED');
    assert.equal(rows.find(x=>x.reply==='giveGround').end,'MEDIUM');
}
assert.ok(out.some(x=>x.response==='rush'));
writeFileSync(new URL('rush.json',import.meta.url),JSON.stringify(out,null,2)+'\n');
console.table(out);
