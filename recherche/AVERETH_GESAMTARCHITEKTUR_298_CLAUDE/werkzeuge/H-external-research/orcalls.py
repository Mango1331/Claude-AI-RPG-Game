import json, lzma, sys, glob, statistics as st, collections
files=sys.argv[1:]
agg=collections.defaultdict(list)
for f in files:
    for c in json.load(lzma.open(f,'rt',encoding='utf-8')):
        if c.get('error') or not isinstance(c.get('prompt_tokens'),int): continue
        r=c['role']+('_repair' if c.get('repair') else '')
        agg[r].append(c)
def med(xs): xs=[x for x in xs if isinstance(x,(int,float))]; return round(st.median(xs)) if xs else '-'
print(f"{'role':14}{'n':>5}{'prompt':>8}{'cached':>8}{'cache%':>7}{'compl':>7}{'reas':>6}{'ms_med':>8}{'ms_p90':>8}{'stream':>7}")
for r,cs in sorted(agg.items(), key=lambda x:-len(x[1])):
    tp=sum(c['prompt_tokens'] for c in cs); tc=sum(c.get('cached_tokens') or 0 for c in cs)
    ms=sorted(c['ms'] for c in cs); p90=ms[int(0.9*(len(ms)-1))]
    print(f"{r:14}{len(cs):5}{med([c['prompt_tokens'] for c in cs]):>8}{med([c.get('cached_tokens') for c in cs]):>8}{100*tc/tp:7.1f}{med([c['completion_tokens'] for c in cs]):>7}{med([c.get('reasoning_tokens') for c in cs]):>6}{med(ms):>8}{p90:>8}{str(sum(1 for c in cs if c.get('stream'))):>7}")
