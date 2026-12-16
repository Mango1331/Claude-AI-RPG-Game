// Minimal reader for avereth-stage-2 recordings (II-B). Expands prompt segments.
import fs from 'node:fs'; import {gunzipSync} from 'node:zlib'; import {createHash} from 'node:crypto';
const hash=d=>createHash('sha256').update(JSON.stringify(d)).digest('hex');
export function read(file){
  const seen=new Map();
  const rows=gunzipSync(fs.readFileSync(file)).toString().trim().split('\n').map(l=>JSON.parse(l));
  for(const row of rows) for(const call of row.calls||[]) for(const m of call.request.messages){
    if(m.content?.segment){const t=seen.get(m.content.segment); if(!t) throw Error('missing seg'); m.content=t;}
    else if(typeof m.content==='string'&&m.content.length>1024){seen.set(hash(m.content),m.content);}
  }
  const [head,...steps]=rows; const end=steps.at(-1)?.type==='end'?steps.pop():null;
  return {head,steps,end};
}
