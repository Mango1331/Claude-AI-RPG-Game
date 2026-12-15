"""Interne Prüfung der Autorenzeichnungen und Offline-Galerie."""
from wildnis import *
from PIL import Image
import base64,gzip,json
from urllib.parse import unquote
def png(p,size):
    with Image.open(p) as im:
        assert im.format=='PNG' and im.size==size,(p,im.size)
        im.verify()
    with Image.open(p) as im:im.load()
def check(f):
    svg=ET.parse(str(f)).getroot()
    ids=[e.get('id') for e in svg.iter() if e.get('id')]
    assert len(set(ids))==len(ids),f
    for e in svg.iter():
        href=e.get('{http://www.w3.org/1999/xlink}href')
        if href:assert href.startswith('data:image/png;base64,') or (href.startswith('#') and href[1:] in ids),href[:40]
    for ref in re.findall(r'url\(#([^)]+)\)',f.read_text()):assert ref in ids,ref
    return [e.text for e in svg.iter() if e.tag.endswith('}text')]
def verify():
    html=(BASE/'Kartentisch.html').read_text()
    archive=json.loads(html.split('const data=')[1].splitlines()[0])
    def unpack(key):return gzip.decompress(base64.b64decode(archive[key])).decode()
    paper=unpack('grain')
    assert paper==grain
    ids=set()
    for root in (BASE,ALT):
        for f0 in sorted((root/'karten').glob('*.svg')):
            name=f0.stem
            assert name not in ids
            ids.add(name)
            assert unpack(name).replace('__KORN__',paper)==f0.read_text()
            if root==ALT:continue
            words=check(f0)
            png(f0.with_suffix('.png'),(3232,2112))
            png(BASE/'vorschau'/(name+'.png'),(840,549))
            if name=='heimkehr':
                assert {'Rain House','Blue Last','Slate Garden','Hof der Färberin'}<=set(words)
                assert 'Hollow Pier' not in words
                continue
            if name=='feldbuch':
                assert {'Rehe','Felskrähen'}<=set(words)
                assert not {'Scarp Hold','Rotwild','Keiler','Wölfe','Luchs','Reiher','Broken Shrine','Howling Cleft'}&set(words)
                continue
            if name in G:
                d=G[name]
                marks,la,ri,ro=geometry(d)
                assert ri and ro
                assert {n for x,y,t,n,v in marks if any(inside((x,y),p) for _,p in la)}==({'Fry Nets','Glass Garden','Drifting Bell'} if name=='doe' else set())
            else:
                d=ORTE[name.removesuffix('_plan')]
                marks=d['marks']
                k=d['k'];n=d['n']
                assert land(k)[2][n][1] in 'CK' and region(k,n).upper() in ' '.join(words)
                if k in ('ash','fang'):assert all(a!='guild' for _,_,a,_,_ in marks)
            assert len(set(m[3] for m in marks))==len(marks)
            for i,(x,y,art,label,detail) in enumerate(marks,1):
                assert 0<x<1500 and 0<y<1100 and label in words and detail in words,(name,label)
                assert words.count(str(i))==2,(name,i)
                for q in marks[i:]:assert dist((x,y),q[:2])>54,(name,label,q)
    assert len(ids)==33 and set(archive)==ids|{'grain'}
    assert set(d['k'] for d in G.values())==set(d['k'] for d in ORTE.values())==set(BLATT)
    for md in BASE.glob('*.md'):
        for link in re.findall(r'\]\(([^ )]+)\)',md.read_text()):
            if link.startswith(('https:','#')):continue
            assert (md.parent/unquote(link.split('#')[0])).exists(),(md,link)
    print('23 neue Zeichnungen, 46 PNG, 33 eingebettete Originale, alle sieben Gebiete, Namen, Wissen und lokale Verweise OK')
if __name__=='__main__':verify()
