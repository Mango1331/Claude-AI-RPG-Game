import {readFileSync,writeFileSync} from 'node:fs';
import {gunzipSync} from 'node:zlib';
import {fold,applyEvent} from '../../../src/state.js';
import assert from 'node:assert/strict';

const base=process.argv[2];
assert.ok(base,'Übergib den Pfad zum main-Worktree');
const sources=['20261218-221805-315/original','20261218-221805-315/continuation-01','20261219-100943-320/originale'];
const out=[];
for(const file of sources){
    const blocks=JSON.parse(gunzipSync(readFileSync(base+'/testrun_10b/user-'+file+'/events.original.json.gz')));
    const s=fold([]),rows=[];
    for(const {i,events} of blocks){
        for(const e of events){
            const d=e.d;
            if(e.t==='time.advanced' && ['rest','sleep','wait'].includes(d.why)){
                const p=events.find(x=>x.t==='pulse.rolled')?.d;
                const rec=events.filter(x=>x.t==='resource.changed'&&x.d.id==='pc'&&x.d.why===d.why);
                const loc=s.places[s.scene.at];
                rows.push({i,turn:s.turn,day:1+Math.floor(s.clock.minute/1440),start:s.clock.minute%1440,
                  at:loc?.tags?.includes('guild_hall')?'guild':loc?.tags?.find(t=>t.startsWith('trade:'))||loc?.kind,
                  kind:d.why,minutes:d.minutes,
                  gain:Object.fromEntries(rec.map(({d:r})=>[r.resource,r.value-s.entities.pc.sheet[r.resource]])),
                  safety:p?.safety??null,window:p?.kind??(p?'closed':'none'),bookedHere:s.lodging?.at===s.scene.at&&s.lodging.until>=s.clock.minute});
            }
            applyEvent(s,e);
        }
    }
    out.push({file,rows});
}
const [a,b]=out;
let n=0;
while(n<a.rows.length&&JSON.stringify(a.rows[n])===JSON.stringify(b.rows[n]))n++;
b.sharedRestPrefix=n;
writeFileSync(new URL('originals.json',import.meta.url),JSON.stringify(out,null,2)+'\n');
for(const {file,rows,sharedRestPrefix} of out)console.log(file,rows.length,sharedRestPrefix,rows.slice(sharedRestPrefix||0).map(x=>[x.i,x.at,x.start,x.minutes,x.safety,x.kind].join('/')).join(' '));
