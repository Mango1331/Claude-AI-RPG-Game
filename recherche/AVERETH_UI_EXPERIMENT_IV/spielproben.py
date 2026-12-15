"""Build the standalone film library and gallery from the published folder."""
import hashlib
from pathlib import Path
import sys
import zipfile

root = Path(__file__).resolve().parent
output = Path(sys.argv[1]).resolve()
files = ['index.html', 'filme.js', 'FILME.json', 'GALERIE.md', 'FIGUREN.md', 'BAUKASTEN.md', 'GESTEN.md', 'BEWEGUNG.md', 'REISE_UND_HANDEL.md']
for directory in ['pruefstand', 'bilder', 'gesten', 'filme']:
    files.extend(f.relative_to(root).as_posix() for f in (root/directory).rglob('*')
                 if f.is_file() and not f.name.startswith('.'))
with zipfile.ZipFile(output, 'w') as archive:
    for name in sorted(files):
        header = zipfile.ZipInfo(name, (2026, 12, 15, 0, 0, 0))
        header.external_attr = 0o100644 << 16
        store = name.endswith(('.mp4', '.webp', '.png', '.jpg', '.woff2'))
        archive.writestr(header, (root/name).read_bytes(),
                         compress_type=zipfile.ZIP_STORED if store else zipfile.ZIP_DEFLATED)
with zipfile.ZipFile(output) as archive:
    assert not archive.testzip()
    assert all(archive.read(k) == (root/k).read_bytes() for k in files)
print(len(files), output.stat().st_size, hashlib.sha256(output.read_bytes()).hexdigest())
