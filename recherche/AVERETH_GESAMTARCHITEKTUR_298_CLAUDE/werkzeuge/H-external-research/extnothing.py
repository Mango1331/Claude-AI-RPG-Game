import json, lzma, sys, collections
n=0; nothing=0; types=collections.Counter(); lines_per=[]
for f in sys.argv[1:]:
    with lzma.open(f,'rt',encoding='utf-8') as fh:
        for line in fh:
            try:o=json.loads(line)
            except: continue
            if o.get('role')!='extract' or o.get('repair'): continue
            try: content=o['response']['choices'][0]['message']['content'] or ''
            except Exception: continue
            n+=1; ts=[]
            for l in content.splitlines():
                l=l.strip()
                if not l.startswith('{'): continue
                try: ts.append(json.loads(l).get('type'))
                except Exception: ts.append('BROKEN')
            types.update(ts); lines_per.append(len(ts))
            if ts==['nothing'] or all(t in ('nothing','answer') for t in ts): nothing+=1
import statistics as st
print('extractions',n,'only nothing/answer',nothing,round(100*nothing/n,1),'% ; median lines',st.median(lines_per))
print(types.most_common(30))
