"""Publish original records losslessly, including failed attempts. Verify all stored and plain hashes."""
import gzip, hashlib, json, lzma, os, re, shutil, sys
from pathlib import Path
lab=Path(__file__).resolve().parents[1]; study=lab.parent
dest=Path(sys.argv[1]).resolve();dest.mkdir(parents=True,exist_ok=False)
def digest(f):return hashlib.file_digest(f,'sha256').hexdigest()
def copy(src,path,compress=False):
 out=dest/path;out.parent.mkdir(parents=True,exist_ok=True)
 if compress:
  out=Path(str(out)+'.xz')
  with src.open('rb') as i,lzma.open(out,'wb',preset=2) as o:shutil.copyfileobj(i,o)
 else:shutil.copyfile(src,out)
js=lambda f:json.loads(f.read_text())
for source in (lab/'originals').iterdir():
 m=js(source/'manifest.json')
 shutil.copytree(source,dest/'kampagnen'/source.name)
 for k,x in m['files'].items():
  f=dest/'kampagnen'/source.name/x['stored']
  with f.open('rb') as stream:assert digest(stream)==x['sha256_stored'],f
  with (lzma.open(f,'rb') if f.suffix=='.xz' else f.open('rb')) as stream:assert digest(stream)==x['sha256_uncompressed'],f
for grp,target in [(lab/'analysis','auswertung'),(study/'evidence','technik'),(lab/'harness','werkzeuge')]:
 for p in sorted(grp.rglob('*')):
  if not p.is_file() or p.is_symlink() or p.name=='key.private.json' or any(n in ('__pycache__','working-fold','node_modules','.git') for n in p.parts):continue
  if p.suffix in ('.tmp','.pyc'):continue
  rel=p.relative_to(grp)
  copy(p,Path(target)/rel,(p.suffix in ['.jsonl','.log','.tap'] or p.stat().st_size>500000) and p.suffix not in ['.xz','.gz','.png'])
for name in ['budget.json','route.json','ledger.jsonl','transport.jsonl','inflight.json']:
 p=lab/'meter'/name
 if p.exists():copy(p,Path('messung')/name,p.suffix=='.jsonl')
copy(lab/'logs/settle.log','messung/settle.log')
for name in ['run_live.mjs','driver.mjs','openrouter.mjs','players.mjs','blind_playability.mjs','guides/roadside_livelihood.json']:
 copy(lab/'A0/avereth-engine/tools/st_live/live'/name,Path('werkzeuge/live')/name)
copy(study/'report/archiv.md','README.md')
# Point editorial links at their actual losslessly compressed artifacts.
for p in (dest/'technik').rglob('*.md'):
    def archive_link(m):
        target=m[1]
        if target.startswith(('https://','http://','/','#')):return m[0]
        part,sep,frag=target.partition('#')
        f=p.parent/part
        return ']('+part+'.xz'+sep+frag+')' if not f.exists() and Path(str(f)+'.xz').is_file() else m[0]
    p.write_text(re.sub(r'\]\(([^)]+)\)',archive_link,p.read_text()))
manifest=[]
secret=os.environ.get('OPENROUTER_API_KEY','').encode()
pats=[rb'sk-or-v1-[0-9a-fA-F]{30,}',rb'gh[pousr]_[A-Za-z0-9]{34,}',rb'github_pat_[A-Za-z0-9_]{40,}',rb'-----BEGIN (?:RSA |EC |OPENSSH )?PRIVATE KEY-----']
for f in sorted(dest.rglob('*')):
 if not f.is_file():continue
 with (lzma.open(f,'rb') if f.suffix=='.xz' else gzip.open(f,'rb') if f.suffix=='.gz' else f.open('rb')) as stream:
  tail=b''
  while chunk:=stream.read(2*1024*1024):
   data=tail+chunk
   if (secret and secret in data) or any(re.search(p,data) for p in pats):raise ValueError('credential literal in '+str(f))
   tail=data[-512:]
 with f.open('rb') as stream:manifest.append(digest(stream)+'  '+f.relative_to(dest).as_posix())
(dest/'MANIFEST.sha256').write_text('\n'.join(manifest)+'\n')
print(len(manifest),'public artifacts verified')
