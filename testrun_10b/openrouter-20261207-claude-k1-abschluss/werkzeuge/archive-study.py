from pathlib import Path
import argparse, datetime, hashlib, json, lzma, os, re, shutil, subprocess
p=argparse.ArgumentParser()
p.add_argument('run');p.add_argument('--dest',default='originals')
opt=p.parse_args()
root=Path(__file__).resolve().parent.parent;key=opt.run;arm=key.split('-')[0]
run_dir,=list((root/'runs'/key).glob('20*/run.json'));run_dir=run_dir.parent
dst=root/opt.dest/key;dst.mkdir(parents=True,exist_ok=True)
def write_json(p,v): p.write_text(json.dumps(v,ensure_ascii=False,indent=2)+'\n')
def sha(p):
 with p.open('rb') as f:return hashlib.file_digest(f,'sha256').hexdigest()
def git(*args):return subprocess.check_output(['git','-C',str(root/arm),*args],text=True).strip()
def rows(p):return [json.loads(x) for x in p.read_text().splitlines() if x.strip()]
patterns=[re.compile(rb'sk-or-v1-[0-9a-fA-F]{30,}'),re.compile(rb'gh[pousr]_[A-Za-z0-9]{34,}'),re.compile(rb'github_pat_[A-Za-z0-9_]{40,}'),re.compile(rb'-----BEGIN (?:RSA |EC |OPENSSH )?PRIVATE KEY-----')]
secret=os.environ.get('OPENROUTER_API_KEY','').encode()
def check(b,n):
 if (secret and secret in b) or any(p.search(b) for p in patterns):raise ValueError('credential-like literal in '+n)
files={}
def save(name,src,compressed,subset=None):
    target=dst/(name+('.xz' if compressed else ''));target.parent.mkdir(parents=True,exist_ok=True)
    fullhash=hashlib.sha256();size=0
    with src.open('rb') as inp, (lzma.open(str(target)+'.tmp','wb',preset=2) if compressed else open(str(target)+'.tmp','wb')) as out:
        if subset is not None:
            chunks=(line for line in inp if subset(json.loads(line)))
        else:
            chunks=iter(lambda:inp.read(2*1024*1024),b'')
        carry=b''
        for b in chunks:
            check(carry+b,name);carry=b[-512:];fullhash.update(b);size+=len(b);out.write(b)
    os.replace(str(target)+'.tmp',target)
    files[name]={'stored':str(target.relative_to(dst)),'bytes':size,'sha256_uncompressed':fullhash.hexdigest(),'sha256_stored':sha(target)}
for f in sorted(run_dir.rglob('*')):
    if not f.is_file():continue
    name=str(f.relative_to(run_dir));save(name,f, f.name not in ('report.md','run.json','metrics.json') and f.suffix!='.png')
save('provider-exchange.jsonl',root/'meter'/('bodies-'+key+'.jsonl'),True)
save('budget-ledger.jsonl',root/'meter/ledger.jsonl',True,lambda r:r.get('run')==key)
if (root/'meter/transport.jsonl').exists():save('transport.jsonl',root/'meter/transport.jsonl',True,lambda r:r.get('run')==key)
for end in ('log','exit'):
    f=root/'logs'/(key+'.'+end)
    if f.exists():save('runner.'+end,f,False)
run=json.loads((run_dir/'run.json').read_text());imp=json.loads((run_dir/'import.json').read_text());metrics=json.loads((run_dir/'metrics.json').read_text())
st=Path(imp['st']['dir'])
src=root/arm/'avereth-engine'
runnerfiles=['run_live.mjs','driver.mjs','openrouter.mjs','players.mjs','blind_playability.mjs','guides/roadside_livelihood.json']
manifest={'key':key,'variant':arm,'cohort':'Hauptvergleich','runId':run['runId'],'commit':git('rev-parse','HEAD'),
 'productTree':git('rev-parse','HEAD:avereth-engine/src'),'worldContentTree':git('rev-parse','HEAD:avereth-engine/content'),
 'runtime':run['build'],'seed':run['seed'],'persona':run['persona'],'campaignStart':run['setup'].get('pairedStart'),
 'model':'z-ai/glm-5.3-flash','providerOrder':['wafer/us'],'allowFallbacks':False,'reasoningEffort':'low','stream':False,'readPauseMs':2000,
 'maxInputs':80,'maxMinutes':150,'shareUSD':.36,'hardCapUSD':3,'hardReserveUSD':.03,'newTurnReserveUSD':.028,
 'ST':imp['st']['version'],'ST_commit':subprocess.check_output(['git','-C',str(st),'rev-parse','HEAD'],text=True).strip(),
 'hashes':{'card':sha(st/'data/default-user/characters/Avereth V4.png'),'lore':imp['world'].get('sha256'),'preset':sha(src/'presets/Avereth Narrator V4.json'),
    'harness':{n:sha(src/'tools/st_live/live'/n) for n in runnerfiles}},
 'inputs':metrics['inputs'],'end':run['end'],'billedUSD':metrics['billed'],'openReservationUSD':metrics['stillReserved'],'files':files}
content_rows = git('ls-tree','-r','HEAD','--','avereth-engine/content').splitlines()
contract_paths = {'avereth-engine/content/commands.json','avereth-engine/content/deltas.json'}
manifest['worldDataDigest'] = hashlib.sha256(('\n'.join(r for r in content_rows if r.split('\t')[-1] not in contract_paths)+'\n').encode()).hexdigest()
manifest['contentContracts'] = {r.split('\t')[-1]:r.split()[2] for r in content_rows if r.split('\t')[-1] in contract_paths}
write_json(dst/'manifest.json',manifest)
