// Unseen boards, not prefiltered for listings, path length or availability of both solutions.
// The tested integration (loader, candidates, walk + assertions) is imported, not duplicated.
import assert from 'node:assert/strict';
import '../guild/loader.mjs';
const {play}=await import('../guild/paths.mjs');
const rows=[];
for(const [rank,level] of [['F',1],['E',17]]) for(let seed=101;seed<=165;seed++){
    const cfg={version:'split',seed,cls:'Warrior',level};
    const row={rank,seed}; rows.push(row);
    let at='local';
    try {
        const s=await play(cfg);
        row.local=s.status;
        if(!s.continuation)continue;
        assert.equal(s.net,15);
        const follow=mode=>play({...cfg,mode,after:true,prefix:s.continuation,level:s.after.level});
        at='clear';
        const f=await follow(at);
        row.follow=f.status;
        row.wait=f.wait;
        if(f.setupInputs!==undefined)row.waitActions=f.setupInputs;
        if(f.status!=='full')continue;
        row.pay=f.net;
        row.xp=f.xp;
        row.minutes=f.minutes;
        row.inputs=f.setupInputs+f.inputs;
        row.choice=f.options.full.length===2;
        assert.equal(f.cue.includes(' OR '),row.choice);
        assert.equal(f.cue.includes('one payment'),row.choice);
        row.explicitOrInGoal=/\bor\b/i.test(f.notice);
        if(!row.choice)continue;
        at='guide';
        const g=await follow(at);
        at='both';
        const b=await follow(at);
        assert.equal(g.feature,'active'); assert.equal(f.feature,'disabled'); assert.equal(b.feature,'disabled');
        assert.equal(g.status,'full'); assert.equal(b.status,'full');
        for(const x of [g,b])for(const field of ['xp','net','wait'])assert.equal(x[field],f[field]);
        row.guide=g.minutes;
        row.both=b.minutes;
    } catch(e) {
        row.issue={at,error:String(e.message).slice(0,200)};
        console.error(rank,seed,at,e.stack?.slice(0,450));
    }
}
const summary=['F','E'].map(rank=>{
    const rs=rows.filter(r=>r.rank===rank), supplied=rs.filter(r=>r.local==='full');
    const followed=supplied.filter(r=>r.follow==='full');
    return {rank,boards:rs.length,local:supplied.length,follow:followed.length,two:followed.filter(r=>r.choice).length,
        issues:rs.filter(r=>r.issue).length};
});
console.log(JSON.stringify({summary,rows},null,2));
