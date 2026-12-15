"""Abgleich der Quellen, Archivdaten, Bildpaare und relativen Verweise."""
from fluren import *
from ortsbuch import locations
from PIL import Image
import base64,gzip,re
def run():
    verify()
    file=(ROOT3C/'Kartentisch.html').read_text()
    def data(name):return json.loads(file.split('const '+name+'=')[1].splitlines()[0])
    archive,books,groups,areas,towns=map(data,('data','books','groups','zones','towns'))
    def unpack(key):return gzip.decompress(base64.b64decode(archive[key])).decode()
    paper=unpack('grain')
    assert set(books)=={n for group in groups.values() for n in group}
    assert sorted(k for k in archive if k!='grain')==sorted({a[0] for book in books.values() for a in book})
    paths=[f for root in (BASE,ALT,ROOT3C) for f in (root/'karten').glob('*.svg')]
    assert len(paths)==len(archive)-1==134
    assert towns==read('orte/orte.json')==json.loads(json.dumps(locations()))
    assert len(towns)==107 and sum(len(v['anker']) for v in towns.values())==578
    for name,d in towns.items():
        key=d['karte']
        assert key==books[name][0][0]
        assert any(name in p['bezug'] for p in areas['wild-'+d['land']].values())
        index={a[0] for a in d['anker'] if a[3]!='bei'}
        assert all(a[0] in index for a in d['anker'])
        if d['form']=='A':continue
        txt=unpack(key)
        for _,sign,detail,*_ in d['anker']:
            assert '>'+escape(sign)+'</text>' in txt,(key,sign)
            assert '>'+escape(detail)+'</text>' in txt,(key,detail)
        for w in d['wege']:assert '>'+escape(w['ziel'])+'</text>' in txt
    for f in paths:
        key=f.stem
        svg=unpack(key).replace('__KORN__',paper)
        assert f.read_text()==svg,f
        tree=ET.fromstring(svg.encode())
        if f.parent.parent!=ROOT3C:continue
        ids=[t.get('id') for t in tree.iter() if t.get('id')]
        assert len(set(ids))==len(ids),key
        refs=set(re.findall(r'(?:url\(#|href="#)([^")]+)',svg))
        assert not refs-set(ids),(key,refs-set(ids))
        big=key.startswith('wild-')
        for loc,size in ([('karten/'+key+'.png',(3232,2112)),('vorschau/'+key+'.png',(840,549))] if big else [('vorschau/'+key+'.jpg',(1280,836))]):
            with Image.open(ROOT3C/loc) as im:
                assert im.size==size,(key,im.size)
                im.verify()
        if not big:continue
        pts={p['zeichen']:p for row in chunk(key[5:]) for p in row['teile']}
        for prop in ['data-zone','data-mark']:
            assert sorted(p.get(prop) for p in tree.iter() if p.get(prop))==sorted(pts)
        assert areas[key].keys()==pts.keys()
        for code,p in pts.items():
            for attr,val in areas[key][code].items():
                if attr not in ('block','fauna'):assert p[attr]==val
    for f in ROOT3C.rglob('*.md'):
        for link in re.findall(r'\]\(([^ )]+)\)',f.read_text()):
            if link.startswith('https:'):continue
            assert (f.parent/link.split('#')[0]).exists(),(f,link)
    print('134 SVGs einschließlich Altbestand, Bücher, Referenzen, Vorschaubilder und interne Links geprüft.')
if __name__=='__main__':run()
