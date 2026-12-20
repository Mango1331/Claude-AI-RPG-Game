import assert from 'node:assert/strict';
import {writeFileSync} from 'node:fs';
import {load} from '../../../sim/combat.mjs';
import {kit,battle,scenes,policies,openers,sorts,builds,armors} from './duel.mjs';

const c=await load();
const frost4={...c,gear:{...c.gear,ammunition:{...c.gear.ammunition,
    effects:c.gear.ammunition.effects.map(f=>f.id==='frost'?{...f,value:4}:f)}}};

// The first two bosses bottomed out for every policy in the pilot.
// Their reduced levels probe the margin, never a new difficulty rule.
const bossCases = (bear,plate) => ({
    ...scenes,cave:[10,'SHORT',['bear',bear,'boss']],tower:[18,'MEDIUM',['armored_beast',plate,'boss']]
});
function* series(part) {
    // Match pilot parameters before selecting the two new test levels.
    if(part==='pilot') for(const [scene,[,band]] of Object.entries(scenes))
        for(const opening of openers(band)) yield {scene,opening,sta:35,reserve:5};
    if(part==='thresholds') {
        for(const [foe,levels] of [['bear',[4,6,8,10]],['armored_beast',[10,12,14,16,18]]])
            for(const level of levels) {
                const scene=foe+level;
                scenes[scene]=[foe==='bear'?10:18,'SHORT',[foe,level,'boss']];
                for(const opening of openers('SHORT')) yield {scene,opening,sta:35,reserve:5};
            }
    }
    if(part==='main'||part==='reserve') {
        Object.assign(scenes,bossCases(6,14));
        const names=part==='main'?['hide','road','cave','pass','veil','reeds','tower','ford']:['ford','hide','veil'];
        for(const scene of names)
            for(const opening of openers(scenes[scene][1]))
                for(const sta of part==='main'?[36]:[35,36,100])
                    for(const reserve of part==='main'?[5]:[0,5])
                        yield {scene,opening,sta,reserve};
    }
}

function run(part,first,n,variants,plans) {
    const out=[];
    let starts=0;
    for(const test of series(part)) for(const build of Object.keys(builds)) for(const armor of armors)
        for(const variant of variants) {
            const enhanced=variant==='frost4';
            const fixture=kit(enhanced?frost4:c,{...test,build,armor,sort:enhanced?'frost':variant});
            for(const policy of plans) {
                const row={...test,build,armor,sort:variant,policy,first,n,wins:0,death:0,flight:0,escape:0,surrender:0,results:''};
                for(let seed=first;seed<first+n;seed++) {
                    const {outcome,...measures}=battle(fixture,seed,policy);
                    row.results+={win:'W',death:'D',escape:'E',flight:'F',surrender:'S'}[outcome];
                    row[outcome==='win'?'wins':outcome]++;
                    for(const [k,v] of Object.entries(measures)) row[k]=(row[k]||0)+v;
                    starts++;
                }
                assert.equal(n,row.wins+row.death+row.flight+row.escape+row.surrender);
                out.push(row);
            }
        }
    writeFileSync(new URL(part+'.csv',import.meta.url),
        [Object.keys(out[0]),...out.map(r=>Object.values(r))].map(r=>r.join(',')+'\n').join(''));
    console.log(part,starts);
}

if(process.argv.includes('--pilot')) {
    run('pilot',10,3,sorts,policies);
    run('thresholds',10,3,['plain','barbed','piercing'],['reload','draw']);
} else {
    run('main',7101,24,[...sorts,'frost4'],policies);
    run('reserve',8701,12,['plain','barbed'],['reload','draw','twin']);
}
