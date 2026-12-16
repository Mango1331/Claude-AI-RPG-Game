import json, glob, lzma, collections, re
root='/home/user/Claude-AI-RPG-Game/testrun_10b'
files=sorted(glob.glob(root+'/openrouter-2026121*/**/chat.jsonl.xz', recursive=True))
TR={'buy','sell','offer.accept','pay'}
diffs=collections.Counter(); n=0; parsefail=0; typechange=collections.Counter(); samples=[]
def cmds(raw):
    try:
        t=raw.strip()
        t=re.sub(r'^```(?:json)?\s*|\s*```$','',t)
        j=json.loads(t)
        return j.get('commands') if isinstance(j,dict) else None
    except Exception: return None
for fn in files:
    try: rows=[json.loads(l) for l in lzma.open(fn,'rt',encoding='utf-8') if l.strip()]
    except Exception: continue
    seen=set()
    for m in rows:
        a=(m.get('extra') or {}).get('avereth')
        if not isinstance(a,dict) or not m.get('is_user'): continue
        if a.get('input_hash') in seen: continue
        seen.add(a.get('input_hash'))
        plan=a.get('plan') or {}
        if not plan.get('repaired'): continue
        final=[c.get('type') for c in ((a.get('interp') or {}).get('commands') or [])]
        if not any(c in TR for c in final): continue
        raw=plan.get('raw') or []
        if len(raw)<2: continue
        n+=1
        c0,c1=cmds(raw[0]),cmds(raw[-1])
        if c0 is None: parsefail+=1; continue
        t0=[c.get('type') for c in c0]; t1=[c.get('type') for c in (c1 or [])]
        if t0!=t1: typechange[(tuple(t0),tuple(t1))]+=1
        for a0,a1 in zip(c0,c1 or []):
            for k in set(a0)|set(a1):
                if a0.get(k)!=a1.get(k) and k not in ('quote',): diffs[(a1.get('type'),k)]+=1
        if len(samples)<4: samples.append((m.get('mes','')[:160], raw[0][:400], raw[-1][:400]))
print('reparierte Handelszüge',n,'erste Antwort nicht parsebar',parsefail)
print('geänderte Felder',diffs.most_common(15))
print('Typwechsel',typechange.most_common(8))
for s in samples: print('---\nSPIELER:',s[0],'\nERST:',s[1],'\nREP:',s[2])
