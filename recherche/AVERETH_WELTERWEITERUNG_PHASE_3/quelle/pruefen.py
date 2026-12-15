"""Abgleich der statischen Studien, inklusive der zehn im Lesepult enthaltenen SVGs."""
from werk import *
from stadt import PLACES,ROADS,GATES
from umland import places,anchors,reg,cells,grey,crag,route_list,known
from PIL import Image
import base64,gzip,json
from raum import point,line
def labels(path):
    doc=ET.parse(str(path)).getroot()
    ids=[e.get('id') for e in doc.iter() if e.get('id')]
    assert len(set(ids))==len(ids),path
    for e in doc.iter():
        href=e.get('{http://www.w3.org/1999/xlink}href')
        if href:
            assert href.startswith('data:image/png;base64,') or (href.startswith('#') and href[1:] in ids),href[:40]
    for ref in re.findall(r'url\(#([^)]+)\)',path.read_text()):assert ref in ids,ref
    return {e.text for e in doc.iter() if e.tag.endswith('}text')}
def png(p,size):
    with Image.open(p) as im:
        assert im.format=='PNG' and im.size==size,(p,im.size)
        im.verify()
    with Image.open(p) as im:im.load()
def street(name):
    return next((x,y) for _,n,_,_,x,y,*_ in PLACES if n==name)
def site(name):
    return next(q for _,n,_,_,q,*_ in places if n==name)

archive=json.loads((ROOT/'Kartentisch.html').read_text().split('const data=')[1].splitlines()[0])
assert len(archive)==10
for f0 in sorted((ROOT/'karten').glob('*.svg')):
    name=f0.stem
    assert gzip.decompress(base64.b64decode(archive[name]))==f0.read_bytes()
    words=labels(f0)
    png(f0.with_suffix('.png'),(3232,2112))
    png(ROOT/'vorschau'/(name+'.png'),(820,536))
    key,view=name.split('_')
    if key=='stadt':
        expected={'bild':'1 2 3 4 5 6 7 8 9 10 11 12 13 14 15 16','plan':'1 2 3 4 5 6 7 8 9 10 11 12 13 14 15 16',
                  'frueh':'1 2 3 4 5','spaet':'1 2 3 4 5 8 9 10 A B C'}[view].split()
        for i,n,*_ in PLACES:assert (n in words)==(i in expected),(name,n)
    if key=='riss':
        expected=['1','2','3','10']+(['4','5','8','9','11'] if view=='teil' else [])
        for i,n,*_ in PLACES:assert (n in words)==(i in expected),(name,n)
    if key=='umland':
        expected=[n for _,n,*_,tag in places if known(view,tag)]
        for _,n,*_ in places:assert (n in words)==(n in expected),(name,n)
        if view in ('frueh','spaet'):
            assert not {'Scarp Hold','Cairn Hollow','Broken Shrine','Howling Cleft'} & words
            for w,way in route_list(view):
                for _,n,_,_,p,_,tag in places:
                    if tag=='secret':assert line(way).Distance(point(p))>30,n
    print(name,len(expected),'Anker')
assert set(archive)=={p.stem for p in (ROOT/'karten').glob('*.svg')}
assert len(list((ROOT/'karten').glob('*.png')))==len(list((ROOT/'vorschau').glob('*.png')))==10
assert site('Ashbridge')==grey[grey.index(anchors['Ashbridge'])]==crag[-1]
assert street('Ash Bridge')==(750,540)
assert line(crag).Distance(point(site('Sheep Ford')))<1
for n,p in anchors.items():assert site(n)==p
for n in ('Cairn Hollow','Broken Shrine','Howling Cleft','Ashbridge','Scarp Hold','Mossback Warrens'):
    x,y=site(n)
    expected='Thornfell' if n in ('Cairn Hollow','Broken Shrine','Howling Cleft') else 'Ashbridge March'
    assert any(c.Contains(point((x/29+1156,y/29+820))) and r[3]==expected for r,c in zip(reg,cells)),n
for x,y,n in GATES:assert min(line(way).Distance(point((x,y))) for _,way in ROADS)<6,n
for f0 in ROOT.glob('*.md'):
    for v in re.findall(r'\]\(([^)#]+)',f0.read_text()):
        if not v.startswith('https://'):assert (ROOT/v).exists(),(f0,v)
print('OK · Zehn Kartenpaare SVG/PNG, Vorschauen, Wissensstände, HTML-Inhalt und Verweise')
