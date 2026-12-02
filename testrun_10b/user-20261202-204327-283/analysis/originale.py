"""Aufruf: python originale.py <Pfad zum main-Checkout>. Liest nur die archivierten vier Quellen."""
import collections
import datetime as dt
import gzip
import json
from pathlib import Path
import runpy
import statistics as stat
import sys
root=Path(sys.argv[1])
run=Path(__file__).resolve().parents[1]
def read(name): return (run/'originals'/name).read_bytes()
header,*chat=[json.loads(line) for line in read('chat.jsonl').splitlines() if line]
events=json.loads(read('events.json'))
def rec(i): return chat[i].get('extra',{}).get('avereth',{})
assert {r['i']:r['events'] for r in events}=={i:rec(i)['events'] for i in range(len(chat)) if rec(i).get('events')}
assert len({r['i'] for r in events})==len(events)
parser=runpy.run_path(str(next((root/'recherche').glob('AVERETH_277_FORSCHUNG_F*/werkzeuge/st_log_parse.py'))))
text=gzip.decompress(read('st_log_01.txt.gz')).decode('utf-16')
blocks=list(parser['blocks'](text))
assert len(blocks)%2==0
calls=[]; answers={}; narratives=[i for i in range(len(chat)) if rec(i).get('narration')];latest=None
for j in range(0,len(blocks),2):
    k,l,q=blocks[j];k2,l2,res=blocks[j+1]
    assert (k,k2)==('request','response') and '_parse_error' not in q and '_parse_error' not in res
    first=q['messages'][0]['content']
    role='plan' if 'command interpreter' in first[:140] else 'board' if 'official contracts' in first[:140] else parser['role_of'](q)
    if role=='narrator': latest=narratives[sum(r['role']=='narrator' for r in calls)]
    u=res['usage'];t=res['choices'][0]
    if role=='extractor':answers.setdefault(latest,[]).append(t['message']['content'])
    calls.append(dict(role=role,input=u['prompt_tokens'],output=u['completion_tokens'],cached=u['prompt_tokens_details']['cached_tokens'],model=res.get('model'),stream=q.get('stream'),finish=t['finish_reason'],request_line=l,response_line=l2,narrator_message=latest if role in ['narrator','extractor'] else None,repair=role in ['plan','board','extractor'] and len(q['messages'])>2))
times=[]
for i in narratives:
    a=rec(i); x=a['extraction']
    assert x['status']=='applied'
    wall=round(1000*(dt.datetime.fromisoformat(chat[i]['gen_finished'])-dt.datetime.fromisoformat(chat[i-1]['send_date'])).total_seconds())
    times.append(dict(message=i,prose_ms=wall,x_ms=x['ms'],proxy_ms=wall+x['ms']))
def summary(v):return dict(n=len(v),mean=round(stat.mean(v)),median=stat.median(v),min=min(v),max=max(v))
data=dict(messages=len(chat),inputs=sum(bool(m['is_user']) for m in chat),hud_inputs=sum(bool(m.get('is_user') and rec(i).get('action_input')) for i,m in enumerate(chat)),events=sum(len(r['events']) for r in events),event_records=len(events),save_revision=header['chat_metadata']['avereth_save_revision'],roles=dict(collections.Counter(r['role'] for r in calls)),calls=calls,times=times,time_summary={k:summary([r[k] for r in times]) for k in ('prose_ms','x_ms','proxy_ms')},over60=sum(r['proxy_ms']>60000 for r in times),other_swipes=sum(max(0,len(m.get('swipes',[]))-1) for m in chat))
print(json.dumps(data,ensure_ascii=False,indent=2))

if len(sys.argv)>2:
    Path(sys.argv[2]).write_text(json.dumps(answers))
