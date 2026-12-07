"""Show exact non-identical event blocks, retained status and source prose for each replay difference."""
import collections, difflib, gzip, json, pathlib, subprocess, sys
raw=pathlib.Path(sys.argv[1]); repo=pathlib.Path(sys.argv[2]); output=pathlib.Path(sys.argv[3]); case_filter=set(sys.argv[4:]); records=json.loads(raw.read_text())['records']
b3=json.loads(subprocess.check_output(['git','-C',str(repo),'show','e4215721:avereth-engine/tests/replay/reference/accepted.json']))['cases']
def render(value): return json.dumps(value,ensure_ascii=False,sort_keys=True,separators=(',',':'))
def read_run(label):
 return json.loads(gzip.decompress((repo/'avereth-engine/tests/replay/corpus'/f'{label}.json.gz').read_bytes()))
cache={}; rows=[]
for row in records:
 d,b,a=row['difference'],row['before'],row['after']; id=d['id']; label,sep,i=id.partition('#');
 if case_filter and id not in case_filter:continue
 if not sep or not a or not b: print('STRUCTURE',d);sys.exit(1)
 if label not in cache:cache[label]=read_run(label)
 run=cache[label]; chat=run['chat']; i=int(i); changes=[]; be,ae=b.get('events',[]),a.get('events',[])
 for op,j,k,l,m in difflib.SequenceMatcher(None,[render(e) for e in be],[render(e) for e in ae],autojunk=False).get_opcodes():
  if op!='equal':changes.append({'old':be[j:k],'new':ae[l:m]})
 b3case=b3.get(id,{}); fields=[x for x in set(b)|set(a) if x!='events' and a.get(x)!=b.get(x)]
 events=sorted(set(e['t'] for c in changes for e in c['old']+c['new'])); state=row['detail']; print(id,state['class'],','.join(state.get('paths',[])),','.join(events),','.join(sorted(fields)), '==B3' if b3case.get('fingerprint')==row['fingerprint'] else '')
 rows.append({'id':id,'classification':state,'same_as_B3':b3case.get('fingerprint')==row['fingerprint'],'B3_reason':b3case.get('reason'),'fingerprint':row['fingerprint'],'player':(chat[i] if chat[i]['is_user'] else chat[i-1])['mes'],'prose':None if chat[i]['is_user'] else chat[i]['mes'],'changes':changes,'outputs':{f:[b.get(f),a.get(f)] for f in fields}})
output.write_text(json.dumps(rows,ensure_ascii=False,indent=1)+'\n')
