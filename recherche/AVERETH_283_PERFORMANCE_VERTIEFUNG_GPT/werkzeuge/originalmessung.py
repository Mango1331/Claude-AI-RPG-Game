"""Liest nur archivierte Paare. Ausgabe enthält Zählwerte und keine Modellprosa."""
import collections
import datetime as dt
import gzip
import hashlib
import importlib.util
import itertools
import json
import os
from pathlib import Path
import statistics as stats
import sys

repo, out = map(Path, sys.argv[1:3])
run = repo / 'testrun_10b/user-20261202-141141-283'
parser = next((repo/'recherche').glob('AVERETH_277_FORSCHUNG_F*/werkzeuge/st_log_parse.py'))
spec = importlib.util.spec_from_file_location('stparse', parser)
mod = importlib.util.module_from_spec(spec)
sys.dont_write_bytecode = True
spec.loader.exec_module(mod)
readlines = lambda f: [json.loads(v) for v in f.read_text().splitlines() if v.strip()]
header, *chat = readlines(run/'originals/chat.jsonl')
export = json.loads((run/'originals/events.json').read_text())
assert all(chat[row['i']]['extra']['avereth']['events'] == row['events'] for row in export)
rawlog = gzip.decompress((run/'originals/st_log_01.txt.gz').read_bytes()).decode('utf-16')
dtms = lambda a,b: round((dt.datetime.fromisoformat(b)-dt.datetime.fromisoformat(a)).total_seconds()*1000)
pairs = []
for kind, line, val in mod.blocks(rawlog):
    assert '_parse_error' not in val
    if kind=='request':
        assert not pairs or 'resp' in pairs[-1]
        pairs.append(dict(req=val,line=line))
    else:
        assert 'resp' not in pairs[-1]
        pairs[-1].update(resp=val,resp_line=line)
def summary(xs):
    return dict(n=len(xs),min=min(xs),median=stats.median(xs),mean=round(stats.mean(xs),3),max=max(xs))
def midranks(xs):
    pairs=sorted(enumerate(xs), key=lambda x:x[1]); ranks=[0]*len(xs); pos=0
    for _,g in itertools.groupby(pairs,lambda t:t[1]):
        group=list(g)
        for i,_ in group:ranks[i]=pos+(len(group)+1)/2
        pos+=len(group)
    return ranks
def rho(xs,ys):
    return round(stats.correlation(midranks(xs),midranks(ys)),3)
def wire_text(q):
    # Vergleich von Rollen und UTF-8-Inhalten mit expliziten Rollengrenzen. Kein Provider-Chattemplate.
    return ''.join(chr(30)+m['role']+chr(31)+m['content'] for m in q['messages'])
def compact(v):
    return json.dumps(v,ensure_ascii=False,separators=(',',':'))
messages = [i for i,m in enumerate(chat) if not m.get('is_user') and 'narration' in m.get('extra',{}).get('avereth',{})]
counts=collections.Counter(); byrole=collections.defaultdict(list); nex=iter(messages); curr=None
rows=[]; tape={}; sys_texts=collections.defaultdict(set)
for index,c in enumerate(pairs):
    q,r=c['req'],c['resp']; head=q['messages'][0]['content']
    role='P' if 'command interpreter' in head[:160] else 'B' if 'official contracts' in head[:160] else {'extractor':'X','narrator':'N'}[mod.role_of(q)]
    if role=='N':curr=next(nex)
    u=r['usage']; msg=r['choices'][0]['message']; body=msg.get('content') or ''; reason=msg.get('reasoning') or msg.get('reasoning_content') or ''
    data=dict(i=index+1,role=role,message=curr if role in ['N','X'] else None,request_line=c['line'],response_line=c['resp_line'],
        prompt=u['prompt_tokens'],output=u['completion_tokens'],cached=u.get('prompt_tokens_details',{}).get('cached_tokens'),cached_flat=u.get('cached_tokens'),
        cap=q['max_tokens'],finish=r['choices'][0]['finish_reason'],stream=q.get('stream'),reasoning_effort=q.get('reasoning_effort'),clear_thinking=q.get('clear_thinking'),
        reason_chars=len(reason),content_chars=len(body),fingerprint=r.get('system_fingerprint'),usage_cost_present='cost' in u)
    text=wire_text(q);prior=byrole[role]; prefix=os.path.commonprefix([prior[-1],text]) if prior else ''
    data['bytes']=len(text.encode());data['prior_prefix_bytes']=len(prefix.encode()); data['input_digest']=hashlib.sha256(text.encode()).hexdigest()
    prior.append(text);sys_texts[role].add(hashlib.sha256(head.encode()).hexdigest())
    if role=='X':
        t=chat[curr]['extra']['avereth']['extraction']; n=counts[curr];calls=t.get('llm',[])
        data['ms']=calls[n]['ms'] if n<len(calls) else None
        if n<len(calls):assert (calls[n]['prompt'],calls[n]['completion'])==(data['prompt'],data['output'])
        counts[curr]+=1; tape.setdefault(curr,[]).append(body)
        v=json.loads(body); data['delta_types']=[d['type'] for d in v['deltas']]; data['qoc']='QUEST OUTCOME CHECK:' in q['messages'][1]['content']
        stripped=dict(v,deltas=[{k:x for k,x in d.items() if x is not None} for d in v['deltas']])
        data['minified_chars']=len(compact(v)); data['minified_without_delta_nulls']=len(compact(stripped))
    if role=='N':data['ms']=chat[curr]['extra']['avereth']['narration']['ms']
    rows.append(data)
turns=[]
for i in messages:
    m=chat[i];a=m['extra']['avereth'];prev=chat[i-1]['extra']['avereth'];x=a['extraction'].get('ms')
    prose=dtms(chat[i-1]['send_date'],m['gen_finished'])
    fol=dtms(m['gen_finished'],chat[i+1]['send_date']) if i+1<len(chat) else None
    turns.append(dict(m=i,prose=prose,narrator=a['narration']['ms'],plan=(prev.get('plan') or {}).get('ms',0),board=(prev.get('board') or {}).get('ms',0),
        x=x,total=None if x is None else prose+x,until_next_send_after_prose=fol,
        after_reconstructed_end=None if x is None or fol is None else fol-x,x_status=a['extraction']['status']))
closed=[t for t in turns if t['x'] is not None]
by={}
for role,values in byrole.items():
    sr=[r for r in rows if r['role']==role];pre=os.path.commonprefix(values)
    by[role]=dict(n=len(sr),prompt=sum(r['prompt'] for r in sr),output=sum(r['output'] for r in sr),system_versions=len(sys_texts[role]),
        common_prefix_bytes=len(pre.encode()),common_prefix_fraction=sum(len(pre.encode()) for r in sr)/sum(r['bytes'] for r in sr),
        consecutive_prefix_fraction=sum(r['prior_prefix_bytes'] for r in sr[1:])/sum(r['bytes'] for r in sr[1:]),
        prompt_range=summary([r['prompt'] for r in sr]),completion_range=summary([r['output'] for r in sr]),
        reason_share_chars=sum(r['reason_chars'] for r in sr)/sum(r['content_chars']+r['reason_chars'] for r in sr))
    timed=[r for r in sr if r.get('ms') is not None]
    if len(timed)>=3:
        by[role]['spearman_with_ms']={k:rho([r[k] for r in timed],[r['ms'] for r in timed]) for k in ['prompt','output','reason_chars','content_chars']}
        by[role]['timed_physical_n']=len(timed)
xrows=[r for r in rows if r['role']=='X']
scenarios=[]
for scale in (1,.75,.50,0):
    t=[r['prose']+scale*r['x'] for r in closed]
    scenarios.append(dict(x_factor=scale,mean_ms=stats.mean(t),median_ms=stats.median(t),over_60=sum(v>60000 for v in t)))
logexport=[i for i,l in enumerate(rawlog.splitlines(),1) if 'Chat exported as' in l]
outdata=dict(messages=len(chat),events=sum(len(r['events']) for r in export),event_records=len(export),physical=len(rows),chat_export_lines=logexport,
    roles=by,unique_wire_bodies=len({r['input_digest'] for r in rows}),rows=rows,turns=turns,
    measured=dict(prose_19=summary([t['prose'] for t in turns]),closed18_prose=summary([t['prose'] for t in closed]),closed18_x=summary([t['x'] for t in closed]),
        closed18_total=summary([t['total'] for t in closed]),closed18_x_share=sum(t['x'] for t in closed)/sum(t['total'] for t in closed),
        observed_next_send_after_estimate_ms=summary([t['after_reconstructed_end'] for t in closed]),
        over60_first_during_x=sum(t['prose']<=60000<t['total'] for t in closed),
        x_physical_chars=sum(r['content_chars'] for r in xrows),x_minified_chars=sum(r['minified_chars'] for r in xrows),
        x_without_delta_nulls=sum(r['minified_without_delta_nulls'] for r in xrows)),scenarios=scenarios)
out.write_text(json.dumps(outdata,ensure_ascii=False,indent=2)+'\n')
if len(sys.argv)>3:Path(sys.argv[3]).write_text(json.dumps(tape,ensure_ascii=False))  # lokales Zwischenprodukt
