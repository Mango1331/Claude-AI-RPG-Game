# Planner-/Extractor-Latenz vs. Prompt-/Completion-Tokens in persönlichen Läufen (.283-.290)
import json, statistics, glob
B='/home/user/Claude-AI-RPG-Game/testrun_10b/'
runs=[B+'user-20261202-204327-283/originals/chat.jsonl',B+'user-20261203-033638-284/originals/chat.jsonl',B+'user-20261207-020724-286/originals/chat.jsonl',
B+'user-20261212-025145-287/originals/chat_02.jsonl',B+'user-20261212-092111-287/originals/chat.jsonl',B+'user-20261212-092111-287/originals/chat_02.jsonl',
B+'user-20261213-083903-288/originals/chat.jsonl',B+'user-20261214-180151-290/Avereth Engine Test v4 - 2026-12-14@18h01m51s270ms.jsonl',
B+'user-20261215-024428-290/Avereth Engine Test v4 - 2026-12-15@02h44m28s303ms.jsonl']
def corr(a,b):
    ma,mb=statistics.mean(a),statistics.mean(b)
    sa=sum((x-ma)**2 for x in a)**.5; sb=sum((y-mb)**2 for y in b)**.5
    return sum((x-ma)*(y-mb) for x,y in zip(a,b))/(sa*sb)
for role in ('plan','extract'):
    P=[];C=[];M=[];R=[]
    for p in runs:
        for l in list(open(p,encoding='utf-8',errors='replace'))[1:]:
            m=json.loads(l); r=(m.get('extra') or {}).get('avereth') or {}
            src=(r.get('plan') or {}).get('llm') if role=='plan' else (r.get('extraction') or {}).get('llm')
            for c in src or []:
                if c.get('purpose')!=role: continue
                if all(isinstance(c.get(k),(int,float)) for k in ('prompt','completion','ms')):
                    P.append(c['prompt']);C.append(c['completion']);M.append(c['ms']); R.append(c.get('reasoning') or 0)
    print(role,'n',len(M),'ms med',statistics.median(M),'prompt med',statistics.median(P),'compl med',statistics.median(C),'r(prompt,ms)=%.2f r(compl,ms)=%.2f'%(corr(P,M),corr(C,M)))
    # ms per completion token for planner
    print('   ms/compl-token median %.0f'%statistics.median([m/max(c,1) for m,c in zip(M,C)]), 'min ms',min(M),'p10',sorted(M)[len(M)//10])
