"""Create the optional local picture and sound archive. Needs Python 3, Git and Node 22+."""
from pathlib import Path
from tempfile import TemporaryDirectory
import hashlib
import io
import json
import re
import subprocess
import sys
import wave
import xml.etree.ElementTree as ET
import zipfile

rev = 'b27ca6c688d962d7d7fad643cbfb4ee66149d534'
repo, output = sys.argv[1:]
stage = 'avereth-engine/src/ui/stage/'
def git(*args):
    return subprocess.check_output(['git', '-C', repo, *args])

with zipfile.ZipFile(io.BytesIO(git('archive', '--format=zip', rev, stage))) as z:
    data = {n[len(stage):]: z.read(n) for n in z.namelist() if n.startswith(stage) and not n.endswith('/')}
files = {'KULISSEN_III.md':git('show', rev+':avereth-engine/docs/KULISSEN_III.md')}
gallery = ['''<!doctype html><html lang="de"><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>Avereth · Bild und Ton</title><style>
*{box-sizing:border-box}body{max-width:1450px;margin:auto;padding:3vw;background:#0a1a1f;color:#ede2c9;font:17px/1.6 system-ui}a,h2{color:#eab972}h1,h2{font-family:Georgia,serif;font-weight:400}h1{font-size:clamp(2rem,4vw,4rem);margin:.4em 0}main{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(320px,100%),1fr));gap:15px}figure{padding:10px;margin:0;background:#11262f}img{width:100%;display:block}figcaption{padding:6px}audio{width:100%}p{max-width:74ch}#rollen img{height:238px;object-fit:contain}header{color:#d9b469;letter-spacing:.25em;font-size:13px}</style>
<header>AVERETH • SPIELBÜHNE III</header><h1>Bild und Ton</h1>
<p>Diese Sammlung ist zum Ansehen und Anhören gedacht. Die Erweiterung enthält bereits alle Motive und die gesamte Klangbank. Für ST genügt das Installationspaket. Ein Klick öffnet das Original.</p>
<p><a href="#landschaft">34 Kulissen</a>　 <a href="#rollen">18 Kreaturen</a>　 <a href="#tafel">16 Figuren und Tiere</a>　 <a href="#klang">46 Klänge</a></p>
<h2 id="landschaft">Orte und Tageszeiten</h2><main>''']

def illustration(path, contents):
    files[path] = contents
    name = Path(path).stem
    gallery.append(f'<figure><a href="{path}"><img loading="lazy" src="{path}" alt="{name}"></a><figcaption>{name}</figcaption></figure>')

places = sorted(k for k in data if k.startswith('scenery/') and k.endswith('.webp'))
assert len(places)==34
for k in places:
    illustration(k, data[k])
gallery.append('''</main><h2>Bewohner der Tiefen</h2>
<p>Ruheposen der beweglichen Figuren mit beispielhaften Requisiten. Die Bühne richtet sich nach den tatsächlich bekannten Waffen. Die großen Gegner sind Palisade Chief, Moss Shaman, Glimmer Queen, Gallery Warden und Ossuary Lord.</p><main id="rollen">''')
with TemporaryDirectory() as tmp:
    for key in data:
        if re.fullmatch(r'(?:cast-[a-z]+|rig-form)\.js',key):
            Path(tmp,key).write_bytes(data[key])
    Path(tmp,'package.json').write_text('{"type":"module"}')
    shapes = json.loads(subprocess.check_output(['node','--input-type=module','-e',"""
        import {castMini} from './cast-art.js';
        import {castType} from './cast-types.js';
        const props={scout:'spear',chief:'axe',goblin:'dagger',warband:'sword',brute:'club',warden:'sword'};
        const kinds=[7,21,...Array.from({length:16},(_,i)=>48+i)].map(castType);
        console.log(JSON.stringify(Object.fromEntries(kinds.map(t=>[t,castMini(t,props[t])]))));
        """],cwd=tmp))
    assert len(shapes)==18
    for name, svg in shapes.items():
        svg = svg.replace('<svg ', '<svg xmlns="http://www.w3.org/2000/svg" ').replace('0 0 160 200','-50 -40 260 250')
        svg = svg.replace('width="100%" height="100%"','width="520" height="500"')
        ET.fromstring(svg)
        assert not any(bad in svg for bad in ['undefined','NaN','<script'])
        illustration('rollen/'+name+'.svg',svg.encode())

gallery.append('''</main><h2 id="tafel">Markt und Wildnis</h2>
<p>Die erste Tafel zeigt Händlerin, Apotheker und Apothekerin, Schmiedin, Wirt, zwei Gildenmitarbeiter und eine Reisende. Die zweite zeigt Panther, Fuchs, Hase, Ziege, Rabe, Eule, Krokodil und Schildkröte.</p><main>''')
for key in ['cast-village.webp','cast-wildlife.webp']:
    illustration('tafeln/'+key,data[key])
gallery.append('''</main><h2 id="klang">Effektbank</h2><p>Unveränderte Einzeltöne in Mono mit 32 kHz und 16 Bit. Zum Vergleich die Lautstärke zuerst niedrig einstellen. Im Spiel mischt die Bühne diese Stimmen leiser bei.</p><main>''')
sounds = re.findall(r'    (\w+): \[([.\d]+), ([.\d]+)\]',data['sfx-bank.js'].decode())
assert len(sounds)==46
with wave.open(io.BytesIO(data['sfx.wav']),'rb') as src:
    merged = bytearray()
    for name,start,length in sounds:
        assert src.tell()==round(float(start)*src.getframerate())
        pcm = src.readframes(round(float(length)*src.getframerate()))
        merged.extend(pcm)
        buf=io.BytesIO()
        with wave.open(buf,'wb') as out:
            out.setparams(src.getparams())
            out.writeframes(pcm)
        path='ton/'+name+'.wav'
        files[path]=buf.getvalue()
        gallery.append(f'<figure><a href="{path}">{name}</a><audio controls preload="none" src="{path}"></audio></figure>')
    src.rewind()
    assert merged==src.readframes(src.getnframes())
gallery.append('''</main><h2>Herkunft</h2><p>Stand b27ca6c6. Kulissen und Tafeln wurden mit OpenAI ImageGen für Avereth erstellt. Die Vektormotive stammen aus den Figurenmodulen der Bühne. Die Klänge sind eigene Synthesen ohne Fremdaufnahmen. Die Zuordnung der Orte steht in KULISSEN_III.md. Persönliche ST-Medien verbleiben bei dir.</p></html>''')
files['index.html']='\n'.join(gallery).encode()
files['SHA256SUMS.txt']=''.join(hashlib.sha256(files[k]).hexdigest()+'  '+k+'\n' for k in sorted(files)).encode()
with zipfile.ZipFile(output,'w') as bundle:
    for name in sorted(files):
        entry=zipfile.ZipInfo(name,(2026,12,15,0,0,0))
        entry.external_attr=0o100644 << 16
        bundle.writestr(entry,files[name],compress_type=zipfile.ZIP_DEFLATED,compresslevel=8)
with zipfile.ZipFile(output) as bundle:
    assert not bundle.testzip()
print(len(files),Path(output).stat().st_size,hashlib.sha256(Path(output).read_bytes()).hexdigest())
