"""Natürliche Extractor-Ablehnungen der Delta-Typen offer, bid, coin.gift, object.*, learn in testrun_10b (Builds ab .222),
über alle Läufe hinweg nach Antworttext entdoppelt (die OpenRouter-Serien teilen gemeinsame Anfänge).
Aufruf: python3 -I ablehnungen.py <repo-wurzel> [typ ...]   (Typen zeigen die Einzelfälle)
"""
import sys, os, json, gzip, re, collections
root=os.path.join(sys.argv[1],'testrun_10b')
def builds(v):
    m = re.search(r'\.(\d{3})$', v or ''); return int(m.group(1)) if m else None
def load(path):
    op = gzip.open if path.endswith('.gz') else open
    with op(path,'rt',encoding='utf-8') as f: lines=f.read().splitlines()
    out=[]
    for l in lines[1:]:
        try: out.append(json.loads(l))
        except Exception: pass
    return out
TYPES={'offer','bid','coin.gift','object.move','object.mark','object.new','learn'}
seen=set(); tot=collections.Counter(); rejt=collections.Counter(); cases=[]
for d in sorted(os.listdir(root)):
    p=os.path.join(root,d)
    if not os.path.isdir(p) or d=='archiv': continue
    cands=[os.path.join(p,'originals','chat.jsonl'),os.path.join(p,'chat.jsonl.gz'),os.path.join(p,'chat.jsonl'),os.path.join(p,'fortsetzung_2','originals','chat_M49_M78.jsonl')]
    for f in [c for c in cands if os.path.exists(c)]:
        chat=load(f)
        for i,m in enumerate(chat):
            r=(m.get('extra') or {}).get('avereth') or {}
            x=r.get('extraction')
            if m.get('is_user') or not isinstance(x,dict): continue
            b=builds(r.get('build'))
            if b is None or b<222: continue
            key=(m.get('mes') or '')[:300]
            if key in seen: continue
            seen.add(key)
            raw=x.get('raw') if isinstance(x.get('raw'),dict) else {}
            dl=[q for q in (raw.get('deltas') or []) if isinstance(q,dict)]
            for q in dl:
                if q.get('type') in TYPES: tot[q['type']]+=1
            for j in r.get('rejected') or []:
                if j.get('type') in TYPES:
                    rejt[(j['type'],j.get('rule'))]+=1
                    src=next((q for q in dl if q.get('seq')==j.get('seq') and q.get('type')==j.get('type')),None)
                    cases.append((d,b,i,j,src,m.get('mes') or ''))
print('unique replies',len(seen)); print(dict(tot))
for k,v in sorted(rejt.items()): print(v,k)
want=sys.argv[2:]
for d,b,i,j,src,mes in cases:
    if j['type'] in want:
        print('\n==',d,b,'msg',i,j['type'],j.get('rule'),'|',(j.get('why') or '')[:200])
        print('   delta:',json.dumps(src,ensure_ascii=False)[:900])
