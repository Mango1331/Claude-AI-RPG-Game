"""Measure source footprint, model vocabulary and prompt changes on the pinned commits."""
from pathlib import Path
import subprocess,json,re,sys
repo,sha,out=sys.argv[1:]
def git(*a):return subprocess.check_output(['git','-C',repo,*a],text=True)
refs={'A0':'851f6278','A1':'b304f651','B3':'e4215721','K0':sha}
def numstat(a,b,d):
 rows=git('diff','--numstat',a,b,'--',d).splitlines()
 return {'changedFiles':len(rows),'added':sum(int(x.split()[0]) for x in rows if x.split()[0].isdigit()),'removed':sum(int(x.split()[1]) for x in rows if x.split()[1].isdigit())}
def files(ref):return git('ls-tree','-r','--name-only',ref,'avereth-engine/src').splitlines()
def text(ref,path):return git('show',ref+':avereth-engine/'+path)
def events(ref):
 s=text(ref,'src/state.js')
 return set(re.findall(r"case\s+['\"]([^'\"]+)['\"]\s*:",s))
base=refs['A0'];baseEvents=events(base);data={}
for arm,ref in refs.items():
 e=events(ref);changes=git('diff','--name-only',base,ref,'--','avereth-engine/content').splitlines()
 data[arm]={'sha':git('rev-parse',ref).strip(),'sourceVsA0':numstat(base,ref,'avereth-engine/src'),'testsVsA0':numstat(base,ref,'avereth-engine/tests'),'newSourceFilesVsA0':sorted(set(files(ref))-set(files(base))),'newSwitchCasesInState':sorted(e-baseEvents),'removedSwitchCasesInState':sorted(baseEvents-e),'changedModelOrWorldContent':changes,
 'contracts':{n:{'characters':len(text(ref,'content/'+n)),'gitBlob':git('rev-parse',ref+':avereth-engine/content/'+n).strip()} for n in ('commands.json','deltas.json')}}
Path(out).write_text(json.dumps(data,ensure_ascii=False,indent=2)+'\n')
