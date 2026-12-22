"""One shared, fail-closed budget for the entire finalization study."""
import fcntl, os, re, sys, json, time, urllib.request, datetime
from pathlib import Path
from decimal import Decimal as D
def stamp():return datetime.datetime.now(datetime.timezone.utc).isoformat()
def atomic(f,text):
 t=f.with_suffix('.tmp')
 t.write_text(text)
 t.replace(f)
def save():atomic(dest,json.dumps(entry,ensure_ascii=False,indent=1))
if sys.flags.optimize or os.environ.get('PASS_PAID')!='yes':raise RuntimeError('disabled')
name,num,role=sys.argv[1:]
assert re.fullmatch('[a-z0-9-]+',name) and num.isdigit()
assert role in ('narrator','extract','plan','party_decision','comment','forge')
q=json.load(sys.stdin)
assert type(q['max_tokens'])==int and 0<q['max_tokens']<=8192
assert q['messages'][0]['role']=='system' and len(json.dumps(q,ensure_ascii=False).encode())<120000
assert set(q)<=set('messages max_tokens temperature top_p top_k min_p frequency_penalty presence_penalty repetition_penalty seed stop response_format reasoning reasoning_effort thinking'.split())
pool=['hyperbolic/zdr/bf16','pareto-inference/nvfp4','wafer/nvfp4','fireworks/spot','kt']
provider=dict(order=pool,only=pool,allow_fallbacks=True,max_price=dict(prompt=.08,completion=.25,request=0))
model='z-ai/glm-5.3-flash'
# Match the documented ST Custom endpoint profile. Never switch model on retry.
q.setdefault('reasoning_effort','low')
req={**q,'model':model,'provider':provider,'usage':{'include':True}}
root=Path(__file__).parent/'live'
dest=root/name/(num+'.json')
debit=dest.with_suffix('.charge')
reserve=D('.05')
with open(root/'lock','a')as lock:
 fcntl.flock(lock,fcntl.LOCK_EX)
 charges=list(root.glob('*/*.charge'))
 assert not dest.exists() and not debit.exists()
 assert not list(root.glob('*/*.pending'))
 total=sum((D(x.read_text())for x in charges),D(0))
 assert total+reserve<=D('1.00')
 pending=dest.with_suffix('.pending')
 atomic(pending,str(reserve))
entry=dict(reserved=str(reserve),spent_before=str(total),role=role,start=stamp(),request=req)
save()
start=time.monotonic()
try:
 with urllib.request.urlopen(urllib.request.Request('https://openrouter.ai/api/v1/chat/completions',data=json.dumps(req).encode(),headers={'Authorization':'Bearer '+os.environ['OPENROUTER_API_KEY'],'Content-Type':'application/json'}),timeout=109)as r:
  obj=json.load(r)
except urllib.error.HTTPError as err:
 entry.update(http=err.code,end=stamp(),error=err.read().decode()[:2000])
 save()
 raise
entry.update(end=stamp(),ms=round(1000*(time.monotonic()-start)))
for ch in obj.get('choices',[]):
 msg=ch.get('message',{})
 entry['reasoningChars']=len(msg.pop('reasoning',None)or '')
 msg.pop('reasoning_details',None)
entry['response']=obj
save()
m=obj['choices'][0];u=obj['usage'];charge=D(str(u['cost']))
assert obj['model']==model and obj['provider'] and obj['id'] and 0<=charge<=reserve and u['total_tokens']<=180000
with open(root/'lock','a')as lock:
 fcntl.flock(lock,fcntl.LOCK_EX)
 atomic(debit,str(charge))
 pending.unlink()
print(json.dumps(dict(text=m['message']['content']or '',finish=m['finish_reason'],input=u['prompt_tokens'],output=u['completion_tokens'],tokens=u['total_tokens'],cost=u['cost'])))
