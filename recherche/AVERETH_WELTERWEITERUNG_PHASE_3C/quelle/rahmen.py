"""Nachschlagen und Zeichnen aus den Vorarbeiten. Keine Produktabhängigkeit."""
from pathlib import Path
import sys, json, math
ROOT3C=Path(__file__).resolve().parents[1]
sys.path.insert(0,str(ROOT3C.with_name('AVERETH_WELTERWEITERUNG_PHASE_3B')/'quelle'))
from stadtblatt import *
from bestand import SEE, STROM
from raum import LAND,LAKES,GEOM,polygon,positions,ogr
from collections import Counter,defaultdict
from hashlib import sha256
KM=GEOM['kmPerUnit']
def code(s):return s.lower().replace(' ','-').replace('’','')
def seed(s):return int(sha256(s.encode()).hexdigest()[:10],16)
def dump(file,data):
    (ROOT3C/file).write_text(json.dumps(data,ensure_ascii=False,indent=1)+'\n')
def read(file):return json.loads((ROOT3C/file).read_text())
def chunk(k):return read('gebiete/'+k+'.json')
def mid(p):return tuple(round(i,3) for i in coords(p.Centroid())[:2])
def save_svg(file,b,title):
    body='<svg xmlns="http://www.w3.org/2000/svg" xmlns:inkscape="http://www.inkscape.org/namespaces/inkscape" xmlns:xlink="http://www.w3.org/1999/xlink" width="3232" height="2112" viewBox="0 0 2020 1320" stroke-linecap="round" stroke-linejoin="round"><title>'+escape(title)+'</title><defs>'+b.defs+'</defs>\n'+'\n'.join(b.body)+'</svg>\n'
    ET.fromstring(body.encode())
    (ROOT3C/file).write_text(body)
