"""Avereth .282 natural playtest series: single shared physical ledger and budget lock.
Local adaptation of recherche/openrouter_party_222/gate.py (docs ref d5707a88).
Changes: key injected by the session's egress proxy (no key in this process), current Wafer/US prices
verified 2026-12-02, role names from tools/st_live/live/calls.mjs, player/probe roles, turn counter,
non-streaming. No completion retry after ambiguous delivery. Unknown cost locks the whole series."""
import asyncio,fcntl,gzip,json,os,time
from decimal import Decimal as D
from pathlib import Path
from email.utils import parsedate_to_datetime
from aiohttp import web
import httpx
root=Path(os.environ.get('GATE_ROOT','/home/user/or282/ledger'))
base='https://openrouter.ai/api/v1'
model='z-ai/glm-5.3-flash'
provider='wafer/us'
HARD=D('2.00');OPERATIVE=D('1.95')
route=next(e for e in json.loads(Path('/home/user/or282/endpoints_20261202.json').read_text())['data']['endpoints'] if e['tag']==provider)
# confirmed current endpoint prices (USD/token) = max_price sent to OpenRouter
maxp={'prompt':D('0.000000042'),'completion':D('0.000000184')}
# reservation prices: conservatively above the confirmed prices; cache reads never cheaper than counted
resp={'prompt':D('0.000000045'),'completion':D('0.00000019')}
assert route['status']==0 and all(D(route['pricing'][k])<=v for k,v in maxp.items())
assert set(route['pricing'])<={'discount','prompt','completion','input_cache_read','web_search'} and D(route['pricing']['input_cache_read'])<=maxp['prompt']
lock=(root/'lock').open('a');fcntl.flock(lock,fcntl.LOCK_EX|fcntl.LOCK_NB)
serial=asyncio.Lock()
ledger=root/'physical.jsonl'
def record(e):
 e['at']=int(time.time()*1000)
 with ledger.open('a') as f:f.write(json.dumps(e,ensure_ascii=False)+'\n');f.flush();os.fsync(f.fileno())
def balance():
 events=[json.loads(l) for l in ledger.open()] if ledger.exists() else []
 starts=[e['id'] for e in events if e['kind']=='start'];ends=[dict(e) for e in events if e['kind']=='end']
 settled={e['id']:e['cost'] for e in events if e['kind']=='settle'}  # explicit manual reconciliation of an unknown completion
 for e in ends:
  if e['cost'] is None and e['id'] in settled:e['cost']=settled[e['id']]
 if starts!=[e['id'] for e in ends] or any(e['cost'] is None for e in ends):raise RuntimeError('unsettled physical request')
 return len(starts),sum((D(str(e['cost'])) for e in ends),D(0))
def text(c):return c if isinstance(c,str) else ''
def role(data):
 msgs=data['messages'];s=text(msgs[0].get('content')) if msgs[0].get('role')=='system' else ''
 rep=any(m.get('role')=='assistant' for m in msgs)
 if any('Reply with the single word OK' in text(m.get('content')) for m in msgs):return 'probe'
 if s.startswith(('Name new fantasy Skills','Name new fantasy Passives','Name new fantasy evolved Classes')):return 'forge_repair' if rep else 'forge'
 if s.startswith('You are a test player') or s.startswith('You are a human test player'):return 'player'
 r=None
 if s.startswith('You are the intent planner'):r='plan'
 elif s.startswith('You are the command interpreter'):r='plan' if 'Actions with skills, in fights and on things' in s else 'interpret'
 elif s.startswith('You read one reply'):r='extract'
 elif s.startswith("You write the official contracts on an Adventurers' Guild board"):r='board'
 if r:return r+('_repair' if rep else '')
 if any(text(m.get('content')).startswith('[AVERETH ENGINE') for m in msgs):return 'narrator'
 return 'other'
state={'turn':int(os.environ.get('GATE_TURN0','0'))}
async def models(req):return web.json_response({'object':'list','data':[{'id':model,'object':'model','name':'GLM 5.3 Flash (via budget gate)'}]})
async def chat(req):
 data=await req.json()
 async with serial:
  gate=json.loads((root/'gate.json').read_text())
  if not gate.get('arm') or data.get('model')!=model or data.get('n',1)!=1:raise web.HTTPConflict(text='gate closed or wrong model')
  if data.get('stream'):raise web.HTTPBadRequest(text='streaming not expected in this series')
  if any(k in data for k in ('tools','plugins','web_search_options','modalities','audio','images')) or any(not isinstance(m.get('content'),str) for m in data['messages']):raise web.HTTPBadRequest(text='text only')
  maximum=data.get('max_tokens')
  if not isinstance(maximum,int) or not 0<maximum<=16384:raise web.HTTPBadRequest(text='max_tokens')
  # Full provider context as input plus entire requested output (reasoning included), even if caches were cold.
  reserve=D(route['context_length'])*resp['prompt']+D(maximum)*resp['completion']
  r0=role(data)
  if r0=='player':state['turn']+=1
  data.pop('clear_thinking',None);data.pop('reasoning_effort',None);data.pop('provider',None)
  data['provider']={'order':[provider],'only':[provider],'allow_fallbacks':False,'max_price':{'prompt':float(maxp['prompt']*1000000),'completion':float(maxp['completion']*1000000),'request':0,'image':0}}
  data['reasoning']={'effort':'low'}
  data['usage']={'include':True}
  async with httpx.AsyncClient(timeout=httpx.Timeout(600,connect=30),follow_redirects=False) as client:
   for attempt in range(4):
    try:n,spent=balance()
    except RuntimeError:raise web.HTTPConflict(text='Cost reconciliation required')
    if spent+reserve>OPERATIVE:
     record(dict(kind='refused',arm=gate['arm'],spentUSD=str(spent),reserveUSD=str(reserve),why='operative budget 1.95 incl. reservation'))
     raise web.HTTPConflict(text='Series budget reserve reached')
    tag={'arm':gate['arm'],'turn':state['turn'],'id':n+1,'role':r0}
    record(dict(kind='start',**tag,reserveUSD=str(reserve),spentBeforeUSD=str(spent),body=data,attempt=attempt))
    start=time.monotonic()
    try:r=await client.post(base+'/chat/completions',json=data,headers={'Authorization':'Bearer proxy-injected','X-Title':'avereth-282-playtest'})
    except httpx.HTTPError as ex:
     record(dict(kind='end',**tag,ok=False,cost=None,why=type(ex).__name__,elapsedMs=round((time.monotonic()-start)*1000)));raise web.HTTPBadGateway(text='Remote status unknown')
    raw=r.content
    name=f"{gate['arm']}/raw-{n+1:05d}.json.gz";(root/gate['arm']).mkdir(exist_ok=True);(root/name).write_bytes(gzip.compress(raw,mtime=0))
    try:frames=[r.json()]
    except Exception:frames=[{}]
    usage=frames[0].get('usage') or {};cost=usage.get('cost')
    gid=frames[0].get('id') or ''
    prov=frames[0].get('provider')
    if gid and cost is None:
     for wait in [2,5,10,20]:
      await asyncio.sleep(wait);q=await client.get(base+'/generation',params={'id':gid},headers={'Authorization':'Bearer proxy-injected'})
      if q.is_success:
       cost=q.json()['data'].get('total_cost')
       if cost is not None:break
    retry=not gid and r.status_code in (429,503) and cost is None
    if retry or (not gid and 400<=r.status_code<500 and r.status_code!=408 and cost is None and frames[0].get('error')):cost=0  # explicit pre-generation refusal
    record(dict(kind='end',**tag,ok=r.is_success and cost is not None,cost=cost,usage=usage,provider=prov,model=frames[0].get('model'),status=r.status_code,generationId=gid,elapsedMs=round((time.monotonic()-start)*1000),rawFile=name,retryAfter=r.headers.get('retry-after'),error=frames[0].get('error')))
    if retry and attempt<3:
     v=r.headers.get('retry-after') or '0'
     try:delay=float(v)
     except ValueError:delay=parsedate_to_datetime(v).timestamp()-time.time()
     await asyncio.sleep(max(delay,10*2**attempt));continue
    if cost is None:raise web.HTTPBadGateway(text='Cost unknown')
    if r.is_success and prov and prov.lower()!='wafer':
     (root/'gate.json').write_text(json.dumps({'arm':None,'closed':'unexpected provider '+str(prov)}))
    return web.Response(status=r.status_code,body=raw,content_type='application/json')
app=web.Application(client_max_size=32*1024**2)
for p in ('/v1','/api/v1'):app.router.add_get(p+'/models',models);app.router.add_post(p+'/chat/completions',chat)
web.run_app(app,host='127.0.0.1',port=18551,access_log=None)
