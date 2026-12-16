import json, lzma, sys
import itertools
X=[];Y=[];O=[];YO=[]
for f in sys.argv[1:]:
    with lzma.open(f,'rt',encoding='utf-8') as fh:
        for line in fh:
            try:o=json.loads(line)
            except: continue
            r=o.get('response')
            if not isinstance(r,dict): continue
            u=r.get('usage') or {}
            cd=u.get('cost_details') or {}
            if 'upstream_inference_prompt_cost' not in cd: continue
            c=(u.get('prompt_tokens_details') or {}).get('cached_tokens') or 0
            X.append((u['prompt_tokens']-c, c)); Y.append(cd['upstream_inference_prompt_cost'])
            O.append(u['completion_tokens']); YO.append(cd.get('upstream_inference_completions_cost') or 0)
# least squares 2 vars no intercept
s11=sum(a*a for a,b in X); s22=sum(b*b for a,b in X); s12=sum(a*b for a,b in X)
t1=sum(a*y for (a,b),y in zip(X,Y)); t2=sum(b*y for (a,b),y in zip(X,Y))
det=s11*s22-s12*s12
p_unc=(t1*s22-t2*s12)/det; p_c=(s11*t2-s12*t1)/det
p_out=sum(o*y for o,y in zip(O,YO))/sum(o*o for o in O)
print('n',len(X),'USD per 1M uncached input',round(p_unc*1e6,4),'cached input',round(p_c*1e6,4),'output',round(p_out*1e6,4))
