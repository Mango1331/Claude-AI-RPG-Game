"""Lokale Betrachtungskopie. Eingebettete Grafiken ohne Netz- oder Spielzugriff."""
from pathlib import Path
import gzip,base64,json
p=Path(__file__).parent
files=sorted((p.parent/'karten').glob('*.svg'))
assert len(files)==10
data={f.stem:base64.b64encode(gzip.compress(f.read_bytes(),mtime=0)).decode() for f in files}
(p.parent/'Kartentisch.html').write_text((p/'pult.html').read_text().replace('__ARCHIV__',json.dumps(data)))
