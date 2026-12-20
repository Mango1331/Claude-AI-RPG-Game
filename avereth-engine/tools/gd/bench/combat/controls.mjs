import assert from 'node:assert/strict';
import {readFileSync,writeFileSync} from 'node:fs';
import {load,simulate,choose,fingerprint} from '../../../sim/combat.mjs';
import * as C from '../../../../src/combat.js';
import {build,builds,styles,start,play,pick,requireValid} from './harness.mjs';

const content = await load();
const config = JSON.parse(readFileSync(new URL('../../../sim/baseline.json',import.meta.url)));
const metadata = {source:fingerprint(),engine:'0f4fcb4c',node:process.version};
const timing = [];
for (const band of ['MEDIUM','ENGAGED']) {
    const scenario = config.scenarios.find(s=>s.id==='warrior-0-5-wolf-0-1-'+band);
    const pairs = [];
    for (let seed=100;seed<120;seed++) {
        const old = simulate(content,scenario,seed,{detail:true});
        const ctx = start(content,scenario,seed);
        // Keep the baseline tactic unchanged. Its legality probes get a dummy RNG.
        const corrected = requireValid(play(ctx,x=>choose(x,scenario.tactic),
            {resolve:(x,a)=>C.runCombat(x,a)}));
        assert.equal(corrected.outcome,'won');
        if (band==='ENGAGED') {
            assert.deepEqual(ctx.enc.log,old.records);
            assert.deepEqual(ctx.dice.log,old.dice);
        } else {
            assert.deepEqual(old.errors,['Already ENGAGED. No step is possible.']);
            assert.equal(old.complete,false);
        }
        pairs.push([seed,old.outcome,old.complete,old.errors,corrected.outcome,corrected.hp]);
    }
    timing.push({scenario,fields:['seed','old','complete','errors','new','newHp%'],pairs});
}

const test = () => start(content,timing[0].scenario,19);
assert.equal(play(test(),pick,{limit:0}).outcome,'cap');
assert.equal(play(test(),()=>[{kind:'move',dir:'closer',target:'foe0'}]).outcome,'error');
const exit = test();
assert.equal(play(exit,()=>[{kind:'flee'}]).outcome,'fled');

// The original SIM-02 verifier's Mage L10 / two boars / 4,000–4,019 anchor.
const mage = {};
for (const split of builds) {
    const sc = {id:'mage',pc:build('runebook',10,split),band:'SHORT',
        opponent:{anchor:'boar',level:10,count:2}};
    mage[split] = Array.from({length:20},(_,i)=>requireValid(play(start(content,sc,4000+i),
        x=>choose(x,'skill'), {resolve:(x,a)=>C.runCombat(x,a)})).outcome);
}
const rows = [];
for (const [rank,level] of Object.entries({F1:5,F2:10,E1:18,E2:26})) {
    const opponent = {anchor:'boar',level,count:2};
    for (const style of styles) for (const split of builds) {
        const pc = build(style,level,split);
        const sc = {id:'axis',pc,opponent,band:'SHORT'};
        for (const tactic of ['basic','press','protect']) {
            const pairs = [];
            for (let seed=6120;seed<6124;seed++) {
                const ctx = start(content,sc,seed);
                assert.equal(ctx.state.creation.style,pc.class+'.'+style);
                const r = requireValid(play(ctx,x=>pick(x,tactic)));
                pairs.push([seed,r.outcome,r.turns,r.actions,...['hp','sta','mp'].map(k=>+r[k].toFixed(2)),r.arrows]);
            }
            rows.push({rank,level,style,split,tactic,pairs});
        }
    }
}
const fields=['seed','outcome','turns','actions','hp%','sta%','mp%','arrows'];
writeFileSync(new URL('./controls.json',import.meta.url),JSON.stringify({metadata,timing,mage,fields,rows})+'\n');
console.log('Timing',timing.map(g=>[g.scenario.id,g.pairs.length]),'Mage',Object.entries(mage).map(([k,arr])=>[k,arr.filter(r=>r==='won').length]));
console.log('Independent axes',rows.length,'cells;',rows.flatMap(r=>r.pairs).length,'runs');
