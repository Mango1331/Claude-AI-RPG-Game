// Challenge the low-HP trade against magical enemies. One exploratory seed (9950)
// identified a resource difference. Hold that seed out of the follow-up.
import assert from 'node:assert/strict';
import {writeFileSync} from 'node:fs';
import {fingerprint} from '../../../sim/combat.mjs';
import {skillOf} from '../../../../src/content.js';
import {Run,content as c} from '../growth/lab.mjs';
import {classWindow,studyWindow} from '../growth/path.mjs';
const rows=[];
for(let seed=9951;seed<9967;seed++){
    const g=new Run('stone',seed);
    for(let i=0;i<4;i++){
        const f=g.strike(g.primary,'SHORT',12,{anchor:'boar'});
        assert.ok(f.won&&f.actions.every(x=>x===g.primary));g.recover();
    }
    assert.equal(g.sh.level,15);
    g.book(classWindow(g.s,c).events);g.native('#class choose class.e.arcane');
    let days=0;
    while(g.sh.skills[g.primary].prof<5) {
        assert.ok(++days<20);assert.ok(g.practice(g.primary).pp);g.recover(1380);
    }
    g.replay();
    const [regular,alternative]=[false,true].map(prefer=>{
        const h=g.fork(),win=studyWindow(h.s,c,prefer);
        h.book(win.events);
        const d=h.s.decisions.find(x=>x.replaces===h.primary);
        const skill=h.learn(d.id);h.replay();
        const profile=skillOf(c,skill,h.s);
        assert.equal(profile.rank,prefer?'F':'E');
        const result={skill,rank:profile.rank,before:[h.sh.level,h.sh.hp,h.sh.mp,h.s.rng.seed,h.s.rng.n]};
        for(const anchor of ['spirit','goblin_shaman']){
            const run=h.fork(),f=run.strike(skill,'SHORT',15,{anchor,type:'elite'});
            assert.ok(f.actions.every(x=>x===skill));run.replay();
            const hits=run.events.findLast(e=>e.t==='encounter.updated').d.encounter.log;
            assert.equal(c.anchors.get(anchor).damage_type,'magical');
            const mpUsed=hits.filter(r=>r.actor==='pc').reduce((n,r)=>n+(r.cost?.amount??0),0);
            result[anchor]={turns:f.actions.length,hp:f.hp,mpUsed,won:f.won};
        }
        return result;
    });
    assert.deepEqual(regular.before,alternative.before);
    rows.push({seed,days,regular,alternative});
}
const summary={};
for(const a of ['spirit','goblin_shaman']) {
    const n=f=>rows.filter(r=>f(r.regular[a],r.alternative[a])).length;
    summary[a]={rankWins:n(x=>x.won),altWins:n((x,y)=>y.won),moreHpRank:n((x,y)=>x.hp>y.hp),
        moreHpAlt:n((x,y)=>x.hp<y.hp),lessMpRank:n((x,y)=>x.mpUsed<y.mpUsed),
        lessMpAlt:n((x,y)=>x.mpUsed>y.mpUsed),fasterRank:n((x,y)=>x.turns<y.turns),fasterAlt:n((x,y)=>x.turns>y.turns)};
}
console.log(summary);
writeFileSync(new URL('mage.json',import.meta.url),JSON.stringify({source:fingerprint(),summary,rows},null,1)+'\n');
