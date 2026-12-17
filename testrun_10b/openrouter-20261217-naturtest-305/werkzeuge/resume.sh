#!/bin/bash
# usage: resume.sh BASE_CFG PREV_NAME NEW_NAME SANDBOX_N  (checks the ledger before releasing the old .pending)
set -eu
cd /home/user/run305
base=$1; prev=$2; new=$3; sb=$4
python3 - "$base" "$prev" "$new" <<'PY'
import json,sys,os
base,prev,new=sys.argv[1:]
rows=[json.loads(l) for l in open('account.jsonl')]
done={r['id'] for r in rows if 'usd' in r}
openr=[r['id'] for r in rows if 'reserve' in r and r['id'] not in done]
pend=f'rec/{prev}.gz.pending'
if os.path.exists(pend):
    p=json.load(open(pend))
    if 'restoring' in p: sys.exit('prefix replay did not finish: '+pend)
    cid=p.get('pending',{}).get('id','').split('/')[0]
    mine=[i for i in openr if i.startswith(cid)] if cid else openr
    if mine: sys.exit('open reservations: '+str(mine))
    os.rename(pend,f'technisch/{prev}.gz.pending.resolved')
c=json.load(open(f'cfg/{base}.json')); c.pop('brief',None); c['prefix']=f'/home/user/run305/rec/{prev}.gz'
json.dump(c,open(f'cfg/{new}.json','w'),indent=1)
PY
nohup ./run.sh resume $new $new "$sb" >/dev/null 2>&1 &
