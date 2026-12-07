"""Assemble the documentation archive from read-only study outputs. Verify raw and stored bytes before publishing."""
import argparse,csv,hashlib,json,lzma,os,re,shutil,time
from pathlib import Path
p=argparse.ArgumentParser();p.add_argument('dest',type=Path);args=p.parse_args()
lab=Path(__file__).resolve().parent.parent;dest=args.dest;dest.mkdir(parents=True,exist_ok=True)
def js(p):return json.loads(Path(p).read_text())
def dump(p,v):p.write_text(json.dumps(v,ensure_ascii=False,indent=2)+'\n')
def rows(p):return [json.loads(v) for v in p.open() if v.strip()]
def comp(src,dest):
 dest.parent.mkdir(parents=True,exist_ok=True)
 with src.open('rb') as i,lzma.open(dest,'wb',preset=2) as o:shutil.copyfileobj(i,o)
def copy(src,dst):
 dst.parent.mkdir(parents=True,exist_ok=True);shutil.copyfile(src,dst)
def sha(f):
 with f.open('rb') as stream:return hashlib.file_digest(stream,'sha256').hexdigest()
def local(v,part):
 out=dest/part;out.mkdir(parents=True,exist_ok=True);return out
# Individual paid attempts and their original request, response and ordering belong with each actual campaign.
for run in sorted((lab/'originals').iterdir()):
 if not run.is_dir():continue
 dm=js(run/'manifest.json')
 cohort={'Vorlauf':'vorlauf','Hauptvergleich':'ausgang','Gegenprobe':'gegenprobe','Folgeprobe':'folgeprobe'}[dm['cohort']]
 out=dest/cohort/run.name
 shutil.copytree(run,out,dirs_exist_ok=True)
 for name,d in dm['files'].items():
  f=out/d['stored'];assert sha(f)==d['sha256_stored'],f
  with (lzma.open(f,'rb') if f.name.endswith('.xz') else f.open('rb')) as a:
   assert hashlib.file_digest(a,'sha256').hexdigest()==d['sha256_uncompressed'],f
# Three first-route preflights used the same request accounting ID as the later, independently stored direct attempt.
ledger=rows(lab/'meter/ledger.jsonl')
for f in sorted((lab/'logs').glob('*-setup01.log')):
 sid=f.stem;rid=sid.removesuffix('-setup01');out=dest/'vorlauf'/sid;out.mkdir(parents=True,exist_ok=True)
 match=next(row for row in ledger if row.get('run')==rid and row.get('role')=='preflight' and row.get('status')==429)
 a=match['attempt'];ls=[x for x in ledger if x.get('attempt')==a or x.get('releases')==a];outf=out/'wafer.jsonl.xz'
 with lzma.open(outf,'wt',preset=2) as archive:
  for line in (lab/'meter'/('bodies-'+rid+'.jsonl')).open():
   if json.loads(line).get('attempt')==a:archive.write(line)
 copy(f,out/'runner.log');copy(f.with_suffix('.exit'),out/'runner.exit')
 dump(out/'manifest.json',{'id':sid,'commit':js(lab/'originals'/rid/'manifest.json')['commit'],'seed':int(rid.split('-')[1]),'inputs':0,'calls':1,'billedUSD':0,'end':'HTTP 429 in Wafer fixed-route preflight; before ST/chat creation','accountedIn':rid,'attempt':a,'budget':ls,'sha256_exchange':sha(outf)})
for name in ['budget_guard.mjs','wafer-queue.mjs','run-one.sh','run-direct.sh','settle.mjs','A0-runner.patch','ui-observation.patch','instrument-ui.py','digest2.mjs','derive.mjs','measure.mjs','step-stats.py','check-campaign.mjs','archive-study.py','blind-prefix.py','freeze-prefix.py','read-blind.py','read-fold.py','summary.py','tabulate.py','visit-audit.py','stop-probe.py','trade-original.mjs','dungeon-original.mjs','payment-wording.mjs','host-ferry.mjs','billing-final.mjs','extract-pairs.mjs','paired-results.mjs','registration-probe.mjs','hunt-probe.mjs','search-results.py','opt-probe.py','integrity-report.py','replay-original.mjs','replay-set.py','visit-regression.py','process-run.sh','publish-data.py']:
 copy(lab/'harness'/name,dest/'werkzeuge'/name)
# Preserve the identical, actually used natural-play interface on all compared branches.
for name in ['run_live.mjs','driver.mjs','openrouter.mjs','players.mjs','blind_playability.mjs','guides/roadside_livelihood.json']:
 copy(lab/'A0/avereth-engine/tools/st_live/live'/name,dest/'werkzeuge/live'/name)
copy(lab/'publication/archiv-einstieg.md',dest/'README.md')
for f in ['route.json','budget.json']:
 copy(lab/'meter'/f,dest/'messung'/f)
for f in ['settle.log']:
 copy(lab/'logs'/f,dest/'messung'/f)
for d in ['blind-early','blind-main','blind-opt','blind-visit','results-blind-main','results-blind-opt','results-blind-visit','tables','bindung-gegenprobe','extraktorpaare','replays-gegenprobe','replays-B2','replays-B3','replays','replays-nachbefund']:
 root=lab/'analysis'/d
 if not root.is_dir():continue
 for f in root.rglob('*'):
  if not f.is_file() or f.name=='key.private.json' or f.suffix=='.tmp':continue
  out=dest/'auswertung'/d/f.relative_to(root)
  if f.suffix=='.jsonl' or f.stat().st_size>500000:comp(f,Path(str(out)+'.xz'))
  else:copy(f,out)
 if d=='blind-early':copy(root/'key.private.json',dest/'auswertung'/d/'key.revealed.json')
for f in (lab/'analysis').iterdir():
 if f.is_file() and f.suffix in ('.md','.json','.jsonl','.tsv','.sha256','.txt'):
  o=dest/'auswertung'/f.name
  if f.suffix=='.jsonl':comp(f,Path(str(o)+'.xz'))
  else:copy(f,o)
for f in (lab/'logs').glob('*.tap'):copy(f,dest/'technik'/f.name)
for f in sorted((lab/'logs').glob('st-*.log')):
 copy(f,dest/'technik'/f.name)
 for m in re.finditer(r'(\/tmp\/av-ab-07-smoke\/out\/[^ \n]+\/report\.json)',f.read_text()):
  root=Path(m[1]).parent
  out=dest/'technik'/f.stem;copy(root/'report.json',out/'report.json');copy(root/'report.md',out/'report.md')
  for md in js(root/'report.json')['runs']:
   for n in ['run.log','failure.json','failure.png','browser.log','guild_step.json','world_timings.json']:
    src=root/md['mode']/n
    if src.is_file():copy(src,out/md['mode']/n)
# Keep every paid fixed-context attempt and its admission/settlement evidence, including retry failures.
for key in ['X-B1','X-B2']:
 source=lab/'meter'/('bodies-'+key+'.jsonl')
 if source.exists():
  out=dest/'messung'/key
  comp(source,out/'provider-exchange.jsonl.xz')
  for name in ['ledger','transport']:
   f=lab/'meter'/(name+'.jsonl')
   with lzma.open(out/(name+'.jsonl.xz'),'wt',preset=2) as stream:
    for line in f.open():
     if json.loads(line).get('run')==key:stream.write(line)
# Run-wide check covers both plain artifacts and the full uncompressed data of every XZ file. Never store account keys or balances.
secret=os.environ.get('OPENROUTER_API_KEY','').encode()
pats=[re.compile(rb'sk-or-v1-[0-9a-fA-F]{30,}'),re.compile(rb'gh[pousr]_[A-Za-z0-9]{34,}'),re.compile(rb'github_pat_[A-Za-z0-9_]{40,}'),re.compile(rb'-----BEGIN (?:RSA |EC |OPENSSH )?PRIVATE KEY-----')]
manifest=[]
for f in sorted(dest.rglob('*')):
 if not f.is_file() or f.name=='MANIFEST.sha256':continue
 with (lzma.open(f,'rb') if f.suffix=='.xz' else f.open('rb')) as stream:
  carry=b''
  while chunk:=stream.read(2*1024*1024):
   data=carry+chunk
   if (secret and secret in data) or any(p.search(data) for p in pats):raise ValueError('credential literal: '+str(f))
   carry=data[-512:]
 manifest.append(sha(f)+'  '+f.relative_to(dest).as_posix())
(dest/'MANIFEST.sha256').write_text('\n'.join(manifest)+'\n');print(len(manifest),'public artifacts verified')
