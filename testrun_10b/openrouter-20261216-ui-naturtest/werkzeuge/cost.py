import json,statistics,collections,sys
def stats(v):
 v=sorted(v)
 return {'n':len(v),'sum':round(sum(v),9),'median':statistics.median(v),'p95':v[(95*len(v)-1)//100],'max':max(v)} if v else None
def usage(rows):
 u=[c['usage'] for c in rows]
 return dict(calls=len(u),usd=round(sum(c['cost'] for c in u),9),input=sum(c['prompt_tokens'] for c in u),output=sum(c['completion_tokens'] for c in u),cache=sum(c['prompt_tokens_details']['cached_tokens'] for c in u),reasoning=sum(c['completion_tokens_details']['reasoning_tokens'] for c in u),ms=stats([c['ms'] for c in rows]),context=stats([c['prompt_tokens'] for c in u]))
def group(rows):
 return {k:usage([c for c in rows if c['role']==k]) for k in sorted(set(c['role'] for c in rows))}
ledger=[json.loads(line) for line in open('account.jsonl')]
rows=[]
for a,b in zip(ledger[::2],ledger[1::2]):
 if b.get("held"): continue
 assert a['id']==b['id'] and b['usd']==b['usage']['cost'] and a['reserve']>=b['usd'] and b['servedBy']=='Wafer'
 rows.append(dict(b,role=a['role']))
assert len(rows)==len(set(c['generation'] for c in rows))
res={'limit_usd':5,'dispatch_limit_usd':4.95,'reserve_usd':.2,'open':ledger[-1] if len(ledger)%2 else None,'route':'wafer/us','model':'z-ai/glm-5.3-flash','reasoning':'low','fallback':False,'paid_player_calls':0,'physical':usage(rows),'roles':group(rows),'campaigns':{}}
for n in sys.argv[1:]:
 a=json.load(open(n+'.report.json'));inputs=json.load(open(n+'.inputs.json'))
 subset=[r for r in rows if r['id'].split('/')[0]==a['campaign']]
 per=lambda start,end:[c for t in inputs[start:end] for c in t['phys']]
 blocks=[]
 for start in range(0,len(inputs),20):
  segment=inputs[start:start+20];gens={c['generation'] for c in per(start,start+20)}
  blocks.append(dict(first=start+1,last=start+len(segment),roles=group([r for r in subset if r['generation'] in gens]),wait_ms=stats([t['ms']-t['operatorMs'] for t in segment])))
 res['campaigns'][n]=dict(uuid=a['campaign'],complete=a['complete'],decisions=a['steps'],inputs=a['inputs'],text=a['text'],physical=usage(subset),roles=group(subset),elapsed_ms=a['elapsedMs'],operator_ms=a['byRole']['player']['ms'],local_input_ms=stats([t['ms']-t['operatorMs'] for t in inputs if not t['phys']]),model_input_ms=stats([t['ms']-t['operatorMs'] for t in inputs if t['phys']]),blocks=blocks)
 samples=json.load(open(n+'.latency.json'))
 gens={c['generation'] for c in per(0,None)}
 item=res['campaigns'][n]
 item['confirmed_trace']=usage([r for r in subset if r['generation'] in gens])
 item['outside_trace']=usage([r for r in subset if r['generation'] not in gens])
 item['sends']=sum(r['id'].startswith(a['campaign']+'/') for r in ledger[::2])
 for start,block in enumerate(blocks):
  col=[s for s in samples if block['first']<=s['stage']+1<=block['last']]
  block['navigation_ms']=stats([s['remaining'] for s in col if s['kind']=='navigation'])
  block['runner_remainder_ms']=stats([s['remaining'] for s in col if s['kind']!='navigation'])
 item['steps_without_operator_ms']=stats([s['ms']-s['operator'] for s in samples])
 item['navigation_ms']=stats([s['remaining'] for s in samples if s['kind']=='navigation'])
 item['input_with_setup_ms']=stats([sum(s['ms']-s['operator'] for s in samples if s['stage']==i) for i in range(len(inputs))])
 item['runner_remainder_ms']=stats([s['remaining'] for s in samples if s['kind']!='navigation'])
 assert len(gens)==item['confirmed_trace']['calls']
res.update(sends=len(ledger[::2]),key_observed=json.loads(open('balance.log').readlines()[-1]),held=[r for r in ledger if r.get('held')],rates_usd_million=dict(prompt=.042,cached=.041,output=.184))
res['upper_usd']=round(res['physical']['usd']+(res['sends']-len(rows))*.2,9)
receipts=[json.load(open('billing/'+r['generation']+'.json')) for r in rows]
for r,g in zip(rows,receipts):
 assert r['generation']==g['id'] and g['total_cost']==r['usd'] and g['provider_name']=='Wafer'
json.dump(receipts,open('generationen.json','w'),indent=1)
assert sum(x['sends'] for x in res['campaigns'].values())==res['sends']
res['observed_usd']=res['key_observed']['delta']
res['unattributed_usd']=res['key_observed']['unassigned']
res['note']='Known token totals and provider timings exclude one unresolved narrator request at Linn 78. Its cost is only estimated by key delta. upper_usd includes the hold instead of the estimate. Setup includes preparation since last saved input. All ms from recording exclude subsequent offline replays.'
res['pilot_included_in_ivo']=usage(rows[:13])
assert all(r['id'].startswith(res['campaigns']['ivo']['uuid']+'/') and int(r['id'].split('/')[1])<=42 for r in rows[:13])
print(json.dumps(res,indent=2))
