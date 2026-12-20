import test from 'node:test';
import assert from 'node:assert/strict';
import {setup} from '../../tools/sim/combat.mjs';
import {loadProductContent} from '../helpers.js';
import {initEncounter,runCombat} from '../../src/combat.js';

const c=await loadProductContent();
function opening(anchor,band,hidden=true) {
    const x=setup(c,{id:'opening',pc:{level:16,class:'rogue',skills:['rogue.twin_fang','rogue.evasive_step']},
        band,opponent:{anchor,level:14}},8201);
    x.state.scene.concealed=hidden?['foe0']:[];
    x.enc=initEncounter(x.state,c,x.dice,{actor:'foe0',target:'pc'},[{id:'foe0',side:'hostile'}],'opening',{c:true});
    const {records}=runCombat(x,null);
    return records.filter(r=>r.actor==='foe0'&&r.round===0);
}
for (const [anchor,band,steps] of [['goblin_shaman','SHORT',0],['goblin_shaman','MEDIUM',0],['wolf','SHORT',1]]) {
    test('Opening from concealment · '+anchor+' '+band,()=>{
        const records=opening(anchor,band);
        assert.equal(records.length,1);
        const [attack]=records;
        assert.equal(attack.kind,'attack');
        assert.equal(attack.strikes.length,1);
        assert.ok(attack.strikes[0].crit?.ambush);
        assert.equal(attack.move?1:0,steps);
    });
}
test('An open trigger still waits for initiative',()=>assert.deepEqual(opening('goblin_shaman','SHORT',false),[]));
