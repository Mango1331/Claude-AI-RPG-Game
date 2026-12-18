// Compare every printed record and final pin. Exclude loading and JSON serialization.
import {readFileSync} from 'node:fs';
import {pathToFileURL} from 'node:url';
import {resolve} from 'node:path';
import {createHash} from 'node:crypto';
import assert from 'node:assert/strict';

const sheet=id=>JSON.parse(readFileSync(new URL('../../src/ui/stage/world/plates/'+id+'.json',import.meta.url)));
const world=sheet('world'),blocks=world.filter(o=>o.realm).map(o=>sheet(o.id));
const results=[];
for(const path of [process.argv[2],'.']){
    const {indexSheets}=await import(pathToFileURL(resolve(path,'src/ui/stage/world/projection.js')));
    const ms=[];
    let index;
    for(let i=0;i<4;i++){
        const start=performance.now();
        index=indexSheets(world,blocks);
        ms.push(+(performance.now()-start).toFixed(2));
    }
    const hash=createHash('sha256').update(JSON.stringify(index.all)).digest('hex');
    results.push({ms,records:index.all.length,hash});
}
console.log(JSON.stringify(results));
assert.equal(results[0].hash,results[1].hash);
