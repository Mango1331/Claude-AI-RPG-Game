import gzip, tarfile, zipfile, sys
from pathlib import Path
def chats(base):
    root = Path(base)
    for d in sorted(root.iterdir()):
        if not d.is_dir() or not (d.name.startswith('user-') or d.name.startswith('openrouter-')): continue
        for p in sorted(d.rglob('*')):
            if not p.is_file(): continue
            n = p.name
            try:
                if n.endswith('.jsonl'): yield d.name, str(p.relative_to(root)), p.read_bytes()
                elif n.endswith('.jsonl.gz'): yield d.name, str(p.relative_to(root)), gzip.decompress(p.read_bytes())
                elif n.endswith('.zip'):
                    with zipfile.ZipFile(p) as z:
                        for m in z.namelist():
                            if m.endswith('.jsonl'): yield d.name, f'{p.relative_to(root)}::{m}', z.read(m)
                elif n.endswith('.tar.gz'):
                    with tarfile.open(p) as t:
                        for m in t.getmembers():
                            if m.isfile() and m.name.endswith('.jsonl'): yield d.name, f'{p.relative_to(root)}::{m.name}', t.extractfile(m).read()
            except Exception as e: print('skip', p, e, file=sys.stderr)
