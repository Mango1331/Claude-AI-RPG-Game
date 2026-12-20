// node tools/kampflabor/run.mjs <raw directory> <first seed> <count> [workers]
import assert from 'node:assert/strict';
import {Worker,isMainThread,workerData} from 'node:worker_threads';
import {writeFileSync,mkdirSync} from 'node:fs';
import {join} from 'node:path';
import {createHash} from 'node:crypto';
import {load,fingerprint} from '../sim/combat.mjs';
import {matrix,fixture} from './profiles.mjs';
import {plans,fight} from './fights.mjs';

const cells=[...matrix()];
if (isMainThread) {
    const [out,seed,n,w='3']=process.argv.slice(2);
    const start=Number(seed),count=Number(n),workers=Number(w);
    assert.ok(out && [start,count,workers].every(Number.isInteger) && start>=0 &&
        count>=1 && start+count<=2**32 && workers>=1 && workers<=12);
    mkdirSync(out,{recursive:true});
    await Promise.all(Array.from({length:workers},(_,i)=>new Promise((resolve,reject)=>{
        const job=new Worker(new URL(import.meta.url),{workerData:{i,workers,start,count,out}});
        job.on('error',reject);
        job.on('exit',code=>code===0?resolve():reject(Error('worker '+code)));
    })));
    const perSeed=plans.gd5.length+2*(plans.tell.length+plans.bind.length);
    const meta={node:process.version,source:fingerprint(),plans,start,count,cells:cells.length,fights:cells.length*count*perSeed};
    writeFileSync(join(out,'run.json'),JSON.stringify(meta,null,2)+'\n');
    console.log(meta);
} else {
    const {i,workers,start,count,out}=workerData;
    const c=await load();
    for(let k=i;k<cells.length;k+=workers) {
        const cell=cells[k],make=fixture(c,cell),initial=JSON.stringify(make(start).state);
        const rows=[];
        for (let seed=start;seed<start+count;seed++) {
            for (const [mode,strategies] of Object.entries(plans))
                for (const first of mode==='gd5'?['-']:['sweep','spring'])
                    for (const policy of strategies) {
                        try {
                            rows.push({seed,mode,first,policy,...fight(make(seed),mode,policy,first)});
                        } catch (e) {
                            console.error({cell,seed,mode,first,policy});
                            throw e;
                        }
                    }
        }
        assert.equal(JSON.stringify(make(start).state),initial,'shared state mutated');
        const sha256=createHash('sha256').update(JSON.stringify(rows)).digest('hex');
        writeFileSync(join(out,k+'.json'),JSON.stringify({cell,rows,sha256})+'\n');
        if ((k+1)%45===0) console.log('cell',k+1);
    }
}
