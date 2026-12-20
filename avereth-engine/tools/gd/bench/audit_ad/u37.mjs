// Inputs: main/testrun_10b/user-20261218-221805-315/continuation-01/events.original.json.gz
// Read-only checkpoint. Persist only mechanics, not the original campaign.
import {readFileSync,writeFileSync} from 'node:fs';
import {gunzipSync} from 'node:zlib';
import assert from 'node:assert/strict';
import {fold} from '../../../../src/state.js';
import {Run,content as c} from '../growth/lab.mjs';
import {studyWindow} from '../growth/path.mjs';
const a=JSON.parse(gunzipSync(readFileSync(process.argv[2])));
const events=a.filter(b=>b.i<=181).flatMap(b=>b.events||[]);
const base=Object.assign(Object.create(Run.prototype),{events,s:fold(events)});
const ids=['rogue.razor_cut','rogue.long_lunge'];
const initial=ids.map(id=>({...base.sh.skills[id]}));
assert.equal(base.sh.evolution.direction,'precision');
assert.deepEqual(initial,[{prof:3,pp:44},{prof:3,pp:26}]);
const results=[];
for(const prefer of [false,true])for(const sequence of [ids,ids.toReversed()]) {
    const g=base.fork(), practiced=[], offered=[];
    for(let d=0;d<5;d++){
        let minutes=0;
        for(const id of sequence)if(g.sh.skills[id].prof<5) {
            const x=g.practice(id);minutes+=x.minutes;
            assert.equal(x.pp,18); assert.equal(x.minutes,60);
            if(d===0)assert.equal(g.fork().practice(id).pp,0);
            practiced.push({id,day:x.day,pp:x.pp,prof:g.sh.skills[id].prof});
            const offer=studyWindow(g.s,c,prefer);
            assert.equal(offer.suggestions.length,0);
            g.book(offer.events);
            for(const o of offer.offers)offered.push([x.day,o.name]);
        }
        if(d<4)g.recover(1440-minutes);
    }
    assert.equal(g.s.clock.minute-base.s.clock.minute,5820);
    assert.deepEqual(offered,[[7,'Ascendant Razor Cut'],[8,'Ascendant Long Lunge']]);
    // Wait with both decisions open. Verify both orders of acceptance.
    const ds=g.s.decisions.filter(d=>d.kind==='skill');
    g.replay();
    assert.equal(ds.length,2);
    for(const order of [ds,ds.toReversed()]){
        const end=g.fork();
        for(const d of order){
            const successor=end.learn(d.id);
            assert.ok(!end.sh.skills[d.replaces]);
            assert.deepEqual(end.sh.skills[successor],{prof:5,pp:0});
        }
        assert.equal(end.sh.evolution.direction,'precision');
        assert.equal(end.sh.xp,base.sh.xp);
        assert.equal(studyWindow(end.s,c,prefer).offers.length,0);
        end.replay();
    }
    results.push({prefer,sequence,practiced,offered});
}
const idle=base.fork();
for (const m of [1440,1440,1440,1440,60])idle.recover(m);
assert.deepEqual(ids.map(id=>idle.sh.skills[id]),initial);
assert.equal(studyWindow(idle.s,c,true).offers.length,0);
idle.replay();
const result={source:'U37 continuation-01 through i181',initial,elapsed:5820,practice:540,idle:5280,results};
writeFileSync(new URL('u37.json',import.meta.url),JSON.stringify(result,null,1)+'\n');
console.log(results.length,'combined training schedules, two orders of acceptance each, equal-time rest control');
