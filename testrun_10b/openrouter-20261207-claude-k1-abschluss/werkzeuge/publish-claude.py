#!/usr/bin/env python3
"""Publish this lab's originals and analysis into the run folder of the repository (losslessly, hash-verified).
Same rules as the Codex study's package-study.py, for a folder that already exists (an interim publish overwrites its own
copies and keeps the folder's other files):
- kampagnen/<key>: originals/<key> as archived by process-run.sh, every stored and uncompressed hash checked against its manifest.json
- auswertung/: analysis/ without key.private.json (only after reveal: the group's key.revealed.json is the public key) and without technik*
- technik/k2, technik/k3: analysis/technik-k2, analysis/technik-k3 (the K1 checks stay in technik/ as published before)
- werkzeuge/: harness/ (scripts of this lab)
- messung/: budget, route, ledger, transport (and settle log when present)
Credential scan over every published file (as package-study.py) and MANIFEST.sha256 over the whole folder.
Usage: publish-claude.py <dest run folder> [--only-revealed-groups]"""
import gzip, hashlib, json, lzma, os, re, shutil, sys
from pathlib import Path
lab = Path(__file__).resolve().parents[1]
dest = Path(sys.argv[1]).resolve()
assert dest.is_dir() and (dest / 'README.md').exists(), dest
def digest(f): return hashlib.file_digest(f, 'sha256').hexdigest()
def copy(src, rel, compress=False):
    out = dest / rel; out.parent.mkdir(parents=True, exist_ok=True)
    if compress:
        out = Path(str(out) + '.xz')
        with src.open('rb') as i, lzma.open(out, 'wb', preset=6) as o: shutil.copyfileobj(i, o)
    else: shutil.copyfile(src, out)
def squeeze(p): return (p.suffix in ['.jsonl', '.log', '.tap'] or p.stat().st_size > 500000) and p.suffix not in ['.xz', '.gz', '.png']
n = 0
for source in sorted((lab / 'originals').iterdir()):
    m = json.loads((source / 'manifest.json').read_text())
    target = dest / 'kampagnen' / source.name
    if target.exists(): shutil.rmtree(target)
    shutil.copytree(source, target)
    for k, x in m['files'].items():
        f = target / x['stored']
        with f.open('rb') as s: assert digest(s) == x['sha256_stored'], f
        with (lzma.open(f, 'rb') if f.suffix == '.xz' else f.open('rb')) as s: assert digest(s) == x['sha256_uncompressed'], f
    n += 1
groups_open = [g.name for g in (lab / 'analysis').iterdir() if g.is_dir() and (g / 'key.private.json').exists() and not (g / 'key.revealed.json').exists()]
for p in sorted((lab / 'analysis').rglob('*')):
    rel = p.relative_to(lab / 'analysis')
    if not p.is_file() or p.is_symlink() or p.name == 'key.private.json' or '__pycache__' in p.parts or 'working-fold' in p.parts or p.suffix in ('.tmp', '.pyc'): continue
    if rel.parts[0] in groups_open: continue  # a group still blind is published only after its reveal
    if rel.parts[0].startswith('technik'):
        sub = {'technik': None, 'technik-k2': 'k2', 'technik-k3': 'k3'}[rel.parts[0]]
        if sub is None: continue  # the K1 checks were published with the first interim state
        copy(p, Path('technik') / sub / Path(*rel.parts[1:]), squeeze(p)); continue
    copy(p, Path('auswertung') / rel, squeeze(p))
for p in sorted((lab / 'harness').rglob('*')):
    if p.is_file() and '__pycache__' not in p.parts and p.suffix not in ('.pyc', '.tmp'): copy(p, Path('werkzeuge') / p.relative_to(lab / 'harness'))
for name in ['budget.json', 'route.json', 'experiment_start.json', 'ledger.jsonl', 'transport.jsonl', 'inflight.json']:
    p = lab / 'meter' / name
    if p.exists(): copy(p, Path('messung') / name, p.suffix == '.jsonl')
for name in ['settle.log', 'billing-final.json']:
    p = lab / 'logs' / name
    if p.exists(): copy(p, Path('messung') / name)
secret = os.environ.get('OPENROUTER_API_KEY', '').encode()
pats = [rb'sk-or-v1-[0-9a-fA-F]{30,}', rb'gh[pousr]_[A-Za-z0-9]{34,}', rb'github_pat_[A-Za-z0-9_]{40,}', rb'-----BEGIN (?:RSA |EC |OPENSSH )?PRIVATE KEY-----']
manifest = []
for f in sorted(dest.rglob('*')):
    if not f.is_file() or f.name == 'MANIFEST.sha256': continue
    with (lzma.open(f, 'rb') if f.suffix == '.xz' else gzip.open(f, 'rb') if f.suffix == '.gz' else f.open('rb')) as stream:
        tail = b''
        while chunk := stream.read(2 * 1024 * 1024):
            data = tail + chunk
            if (secret and secret in data) or any(re.search(p, data) for p in pats):
                if f.relative_to(dest).parts[0] == 'werkzeuge' and re.search(rb'pats?\s*=|patterns\s*=', data): pass  # the scanners' own patterns
                else: raise ValueError('credential literal in ' + str(f))
            tail = data[-512:]
    with f.open('rb') as stream: manifest.append(digest(stream) + '  ' + f.relative_to(dest).as_posix())
(dest / 'MANIFEST.sha256').write_text('\n'.join(manifest) + '\n')
print(n, 'campaigns,', len(manifest), 'files verified; blind groups held back:', groups_open)
