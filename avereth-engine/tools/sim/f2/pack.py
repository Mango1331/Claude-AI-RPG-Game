"""Generate and independently apply the product-only transfer patch. Uses git archive, never a worktree."""
from pathlib import Path
from tempfile import TemporaryDirectory
import hashlib,sys,subprocess,zipfile,os,stat
from export import A0,git,extract,json

def archive(target):
    target.mkdir()
    subprocess.run(['tar','-x','-C',target],input=git('archive',A0,'avereth-engine'),check=True)

def files(dst):
    return {p.relative_to(dst).as_posix():(hashlib.sha256(p.read_bytes()).hexdigest(),bool(p.stat().st_mode & stat.S_IXUSR)) for p in sorted(dst.rglob('*')) if p.is_file()}

def build(out,src,profile):
    out.mkdir(parents=True,exist_ok=False)
    ext=out/'active'
    with TemporaryDirectory() as tmp:
        tmp=Path(tmp)
        a,b=tmp/'baseline',tmp/'experimental'
        archive(a)
        extract(b,profile,src)
        delta=subprocess.run(['git','diff','--no-index','--binary','--no-renames','--no-color','--','baseline','experimental'],cwd=tmp,capture_output=True)
        if delta.returncode!=1: raise RuntimeError(delta.stderr)
        patch=out/'Frontier-II.patch'
        data=delta.stdout.replace(b'a/baseline/',b'a/').replace(b'b/experimental/',b'b/').replace(b'a/experimental/',b'a/')
        patch.write_bytes(data)
        archive(ext)
        for opts in [['--check'],[]]:
            subprocess.run(['git','apply','--whitespace=error',*opts,patch],cwd=ext,check=True)
        known=files(b)
        assert files(ext)==known, 'installation mismatch'
        before=files(a)
        changed={k for k in known if known[k]!=before.get(k)}
        assert before.keys()<=known.keys()
        assert not any('/tools/sim/' in k or '/results/' in k or '/lab_' in k for k in changed)
        print(len(changed),'files changed including active product tests')
        (out/'CHANGES.txt').write_text(''.join(f'{known[k][0]}  {k}\n' for k in sorted(changed)))
    # Full extension as specified in the installation guide, including original A0 documentation.
    with zipfile.ZipFile(out/'Frontier-II.zip','x',compression=zipfile.ZIP_DEFLATED) as z:
        for k,(_,exe) in known.items():
            n=zipfile.ZipInfo(k,date_time=(2026,12,18,0,0,0))
            n.external_attr=(0o100755 if exe else 0o100644)<<16
            z.writestr(n,(ext/k).read_bytes(),compress_type=zipfile.ZIP_DEFLATED,compresslevel=6)
    with zipfile.ZipFile(out/'Frontier-II.zip') as z:
        assert set(z.namelist())==set(known)
        assert all(hashlib.sha256(z.read(k)).hexdigest()==v[0] for k,v in known.items())
    (out/'BUILD.txt').write_text('A0 '+A0+'\nsource '+src+'\n')
    (out/'SHA256SUMS').write_text(''.join(hashlib.sha256(f.read_bytes()).hexdigest()+'  '+f.name+'\n' for f in sorted(out.iterdir()) if f.is_file()))

if __name__=='__main__':
    source=git('rev-parse',sys.argv[2] if len(sys.argv)>2 else 'HEAD').decode().strip()
    profile=json.loads(git('show',source+':avereth-engine/tools/sim/f2/final.json'))
    build(Path(sys.argv[1]).resolve(),source,profile)
