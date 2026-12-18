// Paired component test. Not a complete turn, a legal build recommendation or a price quote.
import assert from 'node:assert/strict';
import {loadProductContent, scriptedDice} from '../../tests/helpers.js';
import {shopChat} from '../../tests/v4/counter_fixture.js';
import {foldChat} from '../../src/host.js';
import {characterCombatant, damagePreview, attackAction} from '../../src/combat.js';
import {classDrafts} from '../../src/v4/class_growth.js';
import {mintGear} from '../../src/gear.js';
import {gearOfferProfile, wornPiece} from '../../src/v4/items.js';

const c=await loadProductContent(), s=foldChat(shopChat(c)).state;
s.entities.pc.sheet.level=16;
s.career={style:{Arcane:19,offense:19},stats:{},feats:{one:{kind:'giant',context:'fixture'}}};
const arcane=classDrafts(s,c).find(x=>x.def.direction==='arcane').def;
const base=gearOfferProfile(c,{base:'staff',quality:'exceptional',rank:'F'});
const piece=mintGear(c,s,base,{kind:'fixture',key:'fixed',base:'staff',
    unique:{id:'probe',origin:'fixture',effect:'ember_v1'}});
const target=characterCombatant(s,'pc',c,'hostile');
target.id='foe';
target.current.band='ENGAGED';
target.current.hp=target.fixed.max_hp;
const rows=[];
for (const skill of ['mage.flame_lance','mage.basic_attack']) {
    const contrasts=[];
    for (const trait of [false,true]) for (const ember of [false,true]) {
        const state=structuredClone(s), sh=state.entities.pc.sheet;
        const p=structuredClone(piece);
        // Impossible control piece for causal isolation. Do not compare two different staff grades.
        if (!ember) p.effects=[];
        sh.equipment.weapon=wornPiece(p,{id:p.piece_id,name:p.title});
        if (trait) sh.evolution=arcane;
        const pc=characterCombatant(state,'pc',c,'pc');
        const enc={id:'enc.probe',round:1,combatants:{pc,foe:structuredClone(target)}};
        const before=structuredClone(enc);
        const preview=damagePreview(enc,c,'foe',state).find(x=>x.skill===skill);
        assert.deepEqual(enc,before);
        const r=attackAction({state,content:c,dice:scriptedDice({variance:[1]}),enc},'pc','foe',skill);
        assert.ok(!r.illegal,r.illegal);
        const hit=r.strikes[0];
        assert.ok(preview.min<=hit.final && hit.final<=preview.max);
        contrasts.push(r.raw);
        rows.push({schema:'avereth.lesson-probe/1',product:'5beeb9e77a235e91e4f35de2025a620cbb541d66',
            cell:skill,trial:'variance=1',variant:{trait:trait?arcane.id:null,gearEffect:ember?'ember_v1':null},
            origin:'synthetic-component',actionId:'one',actor:'pc',target:'foe',skill,
            previewPreBarrier:[preview.min,preview.max],raw:r.raw,final:hit.final,absorbed:hit.absorbed,
            hpLoss:hit.hp_before-hit.hp_after,mpSpent:before.combatants.pc.current.mp-pc.current.mp,
            goldDelta:null,minutes:null,verdict:null});
    }
    const [a,b,d,e]=contrasts;
    assert.equal(b-a,skill==='mage.flame_lance'?2:0);
    assert.equal(e-d,0);
}
assert.equal(rows.length,8);
for (const row of rows) console.log(JSON.stringify(row));
