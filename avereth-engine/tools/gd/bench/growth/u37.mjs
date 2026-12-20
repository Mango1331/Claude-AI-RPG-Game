// Pass the GD-main continuation-01/events.original.json.gz as an argument.
// Only mechanical facts are exported, never the chat or the original save.
import assert from 'node:assert/strict';
import {readFileSync,writeFileSync} from 'node:fs';
import {gunzipSync} from 'node:zlib';
import {fold} from '../../../../src/state.js';
import {validateState} from '../../../../src/validate.js';
import {classWindow,standardWindow,studyWindow,outlook,practicePlan} from './path.mjs';
import {Run,content as c} from './lab.mjs';
const blocks=JSON.parse(gunzipSync(readFileSync(process.argv[2])));
const all=blocks.flatMap(b=>b.events||[]);
const start=all.findIndex(e=>e.t==='decision.opened'&&e.d.decision.kind==='class');
const before=fold(all.slice(0,start)),full=fold(all);
assert.deepEqual(validateState(before,c),[]);
assert.deepEqual(validateState(full,c),[]);
const events=blocks.filter(b=>b.i<=181).flatMap(b=>b.events||[]);
const s=fold(events);
assert.equal(s.scene.at,'loc.ashbridge.guild_hall');
assert.equal(s.entities.pc.sheet.evolution.direction,'precision');
assert.deepEqual(classWindow(s,c).events,[]);
const data={
    records:all.length,source:'U37 continuation-01, class decision at i169, lab branch from i181',
    xpMultiplier:s.meta.xp_multiplier,finalLevel:full.entities.pc.sheet.level,
    original:all[start].d.decision.options.map(x=>x.direction),
    baseline:standardWindow(before,c).offers.map(x=>x.id),
    alternative:classWindow(before,c).offers.map(x=>x.id),
    proof:outlook(before,c),heldClass:s.entities.pc.sheet.evolution.id,practice:[]
};
for(const sid of ['rogue.razor_cut','rogue.long_lunge']) {
    const run=Object.assign(Object.create(Run.prototype),{events:[...events],s:structuredClone(s)});
    const startPoint=run.sh.skills[sid];
    const plan=practicePlan(run.s,c,sid);
    const log=[];
    while(run.sh.skills[sid].prof<5) {
        const p=run.practice(sid);log.push([p.day,p.minutes,p.pp]);
        assert.equal(p.pp,18);
        if(run.sh.skills[sid].prof<5)run.recover(1380);
        assert.ok(log.length<6);
    }
    const normal=studyWindow(run.s,c,false),alt=studyWindow(run.s,c,true);
    const chosen=alt.offers.find(x=>run.sh.skills[sid]&&x.replaces);
    run.book(alt.events);
    run.replay();
    const learned=chosen?run.learn(chosen.decision):null;
    run.replay();
    assert.equal(run.sh.evolution.id,data.heldClass);
    assert.equal(log.length,plan.days);
    data.practice.push({sid,startPoint,plan,log,normal:normal.offers.map(x=>x.name),
        style:alt.offers.map(x=>x.name),suggestions:alt.suggestions,learned});
}
writeFileSync(new URL('u37.json',import.meta.url),JSON.stringify(data,null,2)+'\n');
console.log(data);
