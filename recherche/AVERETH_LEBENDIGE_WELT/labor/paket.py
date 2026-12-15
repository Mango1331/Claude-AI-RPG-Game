"""Build the ST package from a clean product checkout and the .294 character envelope."""
from pathlib import Path
import hashlib,json,subprocess,sys,zipfile
d=Path(__file__).resolve().parents[1]
src=Path(sys.argv[1]).resolve()
def git(*args):
 return subprocess.check_output(['git','-C',str(src),*args],text=True).strip()
assert not git('status','--porcelain')
sha=git('rev-parse','HEAD')
read=lambda rel:(src/rel).read_bytes()
version=json.loads(read('manifest.json'))['version']
assert json.loads(read('package.json'))['version']==version and version in read('src/util.js').decode()
num=version.split('.')[-1]
base=d.parent/'AVERETH_FEINSCHLIFF_I'/'Avereth-294-ST.zip'
with zipfile.ZipFile(base) as old:
 names=[n.removeprefix('avereth-engine/') for n in old.namelist() if n.startswith('avereth-engine/')]
 card=json.loads(old.read('Import/Avereth V4.json'))
 oldpreset=json.loads(old.read('Import/Avereth Narrator V4.json'))
assert not set(names)-set(git('ls-files').splitlines())
files={'avereth-engine/'+f:read(f) for f in git('ls-files').splitlines() if f in names or f.startswith(('src/','content/','presets/','lorebook/','regex/','schemas/','tools/atlas/')) or f=='docs/LOREBOOK.md'}
title='Avereth World Lore v0.15'
files['Import/'+title+'.json']=read('lorebook/Avereth_World_Lore_v0.15.json')
assert len(json.loads(files['Import/'+title+'.json'])['entries'])==75
text=read('content/narrator/Avereth_Narrator_Contract_v4.txt').decode()
assert 'Contract revision: '+version in text
card['data'].update(description=text,character_version=version,creator_notes='Lebendige Welt · '+version)
card['description']=text
assert card['data']['extensions']['world']==title
files['Import/Avereth V4.json']=(json.dumps(card,indent=2,ensure_ascii=False)+'\n').encode()
files['Import/Avereth Narrator V4.json']=read('presets/Avereth Narrator V4.json')
preset=json.loads(files['Import/Avereth Narrator V4.json'])
assert {k for k in set(preset)|set(oldpreset) if preset.get(k)!=oldpreset.get(k)}=={'prompts'}
assert preset['temperature']==0.9 and preset['openai_max_context']==131072 and preset['openai_max_tokens']==4096
files['START-HIER.md']=(f'# Avereth · Lebendige Welt {version}\n\n[Produktstand {sha[:8]}](https://github.com/Mango1331/Claude-AI-RPG-Game/tree/{sha}/avereth-engine)\n\n'+(d/'INSTALLATION.md').read_text()).encode()
checksum=lambda b:hashlib.sha256(b).hexdigest()
files['SHA256SUMS.txt']=''.join(checksum(b)+'  '+f+'\n' for f,b in sorted(files.items())).encode()
z=d/f'Avereth-{num}-ST.zip'
with zipfile.ZipFile(z,'w',zipfile.ZIP_DEFLATED,compresslevel=8) as a:
 for f,b in sorted(files.items()):a.writestr(f,b)
with zipfile.ZipFile(z) as a:
 assert not a.testzip() and len(a.namelist())==len(files)
 for f,b in files.items():assert a.read(f)==b,f
 print(sha,z.name,len(files),z.stat().st_size,checksum(z.read_bytes()))
