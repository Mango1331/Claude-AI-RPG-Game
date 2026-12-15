import test from 'node:test';
import assert from 'node:assert/strict';
import {loadProductContent} from '../helpers.js';
import {duel} from '../../tools/stage_gallery/duels.mjs';
import {combatView} from '../../src/ui/model/combat_view.js';
import {peopleModel} from '../../src/ui/model/people.js';
import {awarenessOf} from '../../src/ui/model/visibility.js';
import {perception} from '../../src/ui/stage/awareness.js';
import {combatResult} from '../../src/ui/stage/combat-timeline.js';

const c=await loadProductContent();
test('Awareness | known scene and targets agree before and during combat. Concealed actors never qualify',()=>{
    for(const fight of [true,false]){
        const {api}=duel(c,'mage.arcane_wave'),s=api.receipt.before;
        if(!fight)s.encounter=null;
        s.scene.concealed=['mon.b'];
        const cases={aware:'Hat Alaric bemerkt',suspicious:'Misstrauisch',unaware:'Ahnungslos',unknown:'Unbekannt'};
        for(const value of [...Object.keys(cases),null,'<svg onload=bad>','constructor']){
            s.scene.awareness={'mon.b':'unaware'};
            if(value)s.scene.awareness['mon.a']=value;
            const copy=structuredClone(s);
            const people=peopleModel(s,c),figures=combatView(s,1,c).figures;
            const expected=Object.hasOwn(cases,value)?value:'unknown';
            for(const list of [people,figures]){
                assert.ok(!list.some(f=>f.id==='mon.b'));
                assert.equal(list.find(f=>f.id==='mon.a').awareness,expected);
            }
            assert.equal(awarenessOf(s,'mon.b'),'unknown');
            assert.equal(figures.find(f=>f.id==='pc').awareness,undefined);
            assert.ok(perception(expected).includes(cases[expected]));
            assert.doesNotMatch(perception(value),/onload|Hinterhalt|%/);
            assert.deepEqual(s,copy);
        }
    }
});

test('Hinterhalt belongs exclusively to a booked ambush strike',()=>{
    const {api,record}=duel(c,'rogue.razor_cut');
    api.state.scene.awareness['mon.a']='unaware';
    const hit=()=>combatResult(api).timeline.find(e=>e.kind==='hit');
    assert.doesNotMatch(hit().text,/Hinterhalt/);
    record.strikes[0].crit={ambush:true};
    assert.match(hit().text,/Hinterhalt/);
    assert.equal(hit().damage,record.strikes[0].final);
});
