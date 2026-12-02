#!/usr/bin/env python3
"""Offline User23 metrics. No provider calls; reads the preserved archives."""
import collections, gzip, importlib.util, json, pathlib, statistics, sys, datetime
sys.dont_write_bytecode = True
run = pathlib.Path(sys.argv[1]).resolve()
repo = pathlib.Path(sys.argv[2]).resolve()
chat = [json.loads(x) for x in (run/'originals/chat.jsonl').read_text().splitlines() if x.strip()][1:]
events = json.loads((run/'originals/events.json').read_text())
assert all(x['events'] == chat[x['i']]['extra']['avereth']['events'] for x in events)
rows=[]
for i,m in enumerate(chat):
    a=m.get('extra',{}).get('avereth',{})
    if m.get('is_user') or 'narration' not in a: continue
    prev=chat[i-1].get('extra',{}).get('avereth',{})
    p=prev.get('plan',{}).get('ms',0); b=prev.get('board',{}).get('ms',0)
    n=a.get('narration',{}).get('ms',0); x=a.get('extraction',{}).get('ms',0)
    dt=lambda s: datetime.datetime.fromisoformat(s.replace('Z','+00:00'))
    wall=(dt(m['gen_finished'])-dt(chat[i-1]['send_date'])).total_seconds()*1000+x
    rows.append(dict(message=i,plan_ms=p,board_ms=b,narrator_ms=n,extractor_ms=x,serial_sum_ms=p+b+n+x,input_to_finished_plus_extraction_ms=round(wall),difference_ms=round(wall-p-b-n-x)))
v=[x['serial_sum_ms'] for x in rows]
timing=dict(method='Sum archived plan.ms + board.ms + narration.ms + extraction.ms; excludes player pauses and creation/instant commands. Not first-token time. Cross-checked against input timestamp to gen_finished plus extraction.ms.',rows=rows,summary=dict(count=len(v),mean_ms=statistics.mean(v),median_ms=statistics.median(v),max_ms=max(v),over60s=sum(x>60000 for x in v),over180s=sum(x>180000 for x in v)))
parser_file=repo/'recherche/AVERETH_277_FORSCHUNG_F_LANGZEITSTABILITAET_UND_LLM_ARCHITEKTUR/werkzeuge/st_log_parse.py'
spec=importlib.util.spec_from_file_location('stparse',parser_file);mod=importlib.util.module_from_spec(spec);spec.loader.exec_module(mod)
calls=[]
for kind,line,value in mod.blocks(gzip.decompress((run/'originals/st_log_01.txt.gz').read_bytes()).decode('utf-16')):
    assert '_parse_error' not in value
    if kind=='request': calls.append(dict(line=line,req=value,resp=None))
    else:
        for c in reversed(calls):
            if c['resp'] is None: c['resp']=value;break
summary={}
for role in ['narrator','extractor','planner','board']:
    selected=[]
    for c in calls:
        h=str(c['req'].get('messages',[{}])[0].get('content',''))
        r='planner' if 'command interpreter' in h[:160] else 'board' if 'official contracts' in h[:160] else mod.role_of(c['req'])
        if r==role:selected.append(c)
    assert selected and all(c['resp'] for c in selected)
    counts=[c['resp']['usage'] for c in selected]
    summary[role]=dict(calls=len(selected),prompt_min=min(x['prompt_tokens'] for x in counts),prompt_max=max(x['prompt_tokens'] for x in counts),prompt_mean=statistics.mean(x['prompt_tokens'] for x in counts),completion_min=min(x['completion_tokens'] for x in counts),completion_max=max(x['completion_tokens'] for x in counts),max_tokens=sorted({x['req'].get('max_tokens') for x in selected}),stream=sorted({x['req'].get('stream') for x in selected}))
out=run/'analysis'
(out/'timings.json').write_text(json.dumps(timing,indent=2)+'\n')
(out/'request-summary.json').write_text(json.dumps(summary,indent=2)+'\n')
print(json.dumps(dict(messages=len(chat),user_inputs=sum(bool(x.get('is_user')) for x in chat),records=len(events),events=sum(len(x['events']) for x in events),requests=len(calls),timing=timing['summary'])))
