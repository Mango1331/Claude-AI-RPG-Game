"""Recreate an active, isolated product from A0. Only writes into a new directory."""
from pathlib import Path
import gzip,json,re,subprocess,sys
A0='10653b2d6259a4f5f8efd0e5dc161f60a11a3115'
LAB='9762b0ab85832183b5e9858ae88ba5c685b2045e'
ROOT=Path(__file__).resolve().parents[4]
def git(*args):
    return subprocess.check_output(['git',*args],cwd=ROOT)
def extract(target,rules,rev='HEAD'):
    target.mkdir(parents=True,exist_ok=False)
    subprocess.run(['tar','-x','-C',target],input=git('archive',A0,'avereth-engine'),check=True)
    names=git('diff','--name-only',LAB,rev,'--','avereth-engine/src','avereth-engine/content').decode().splitlines()
    # Road individuals also use the land passed from the encounter by world.js.
    for path in sorted(set(names+['avereth-engine/src/v4/world.js'])):
        dst=target/path
        data=git('show',rev+':'+path).decode()
        if dst.name=='combat.js':
            data=re.sub(r'^// LAB ONLY BEGIN\n.*?^// LAB ONLY END\n','',data,flags=re.M|re.S)
        elif dst.name=='engine.js':
            data=data.replace('content.rules.lab_rules?.signature_level?.[sheet.template] ?? ','')
        elif dst.name=='npcgen.js':
            data=re.sub(r' \+ \(quad\?\.(hp|atk) \|\| 0\) \* gq \* gq','',data)
            data=re.sub(r'^    const quad = .*\n','',data,flags=re.M)
            data=re.sub(r'/\*\* Balancing II lab rule .*?\*/','/** Local windows take precedence over the land on the open road. */',data,flags=re.S)
            data=data.replace(' || content.rules?.lab_rules?.road_human_levels?.[land]','')
        elif dst.name=='passives.js':
            data=data.replace("import { costPct } from './lab_combat.js';\n",'').replace(' - costPct(content, skill)','')
        elif dst.name=='items.js':
            data=data.replace('content.rules?.lab_rules?.potion_pct','null').replace(' as its unit. Preserve the historical',' as its unit.')
        data=re.sub(r'^    // Balancing II.*\n','',data,flags=re.M)
        dst.write_text(data)
    for f in (target/'avereth-engine/src').rglob('*.js'):
        if re.search(r'lab_rules|lab_combat|LAB ONLY|labMods|\bquad\?\.',f.read_text()):
            raise ValueError(f'control residue in {f}')
    dst=target/'avereth-engine/content/rules.json'
    obj=json.loads(dst.read_text())
    assert 'fe' not in obj and rules['combat'] and rules['board'] and rules['passives']['priority']
    # Preserve the A0 formatting outside the new key.
    dst.write_text(dst.read_text().rstrip()[:-1].rstrip()+',\n  "fe": '+json.dumps(rules,indent=2,ensure_ascii=False).replace('\n','\n  ')+'\n}\n')
    assert json.loads(dst.read_text())=={**obj,'fe':rules}

    # Fixture expectations and gallery examples live here only as transfer files.
    # The experimental checkout must continue to run the historical controls.
    transfer='avereth-engine/tools/sim/f2/product/'
    additions=git('ls-tree','-r','--name-only',rev,'--',transfer).decode().splitlines()
    for entry in additions:
        data=git('show',rev+':'+entry)
        if entry.endswith('.patch.gz'):
            data=gzip.decompress(data)
            subprocess.run(['git','apply','--whitespace=error','-'],cwd=target/'avereth-engine',input=data,check=True)
        elif entry.endswith('/frontier_ii.test.js'):
            (target/'avereth-engine/tests/unit/frontier_ii.test.js').write_bytes(data)
            manifest=target/'avereth-engine/tests/suite.json'
            old=manifest.read_text()
            line='        "tests/unit/content.test.js",'
            assert old.count(line)==1
            manifest.write_text(old.replace(line,line+'\n        "tests/unit/frontier_ii.test.js",'))
    assert (target/'avereth-engine/tests/unit/frontier_ii.test.js').exists()
    manifest=target/'avereth-engine/manifest.json'
    manifest.write_text(manifest.read_text().replace('"display_name": "Avereth Engine"', '"display_name": "Avereth Engine · Frontier II (F/E-Test)"'))
    print('A0',A0,'source',git('rev-parse',rev).decode().strip(),'active',dst)
if __name__=='__main__':
    extract(Path(sys.argv[1]).resolve(),json.loads(Path(sys.argv[2]).read_text()),*sys.argv[3:])
