"""Abgleich der gezeichneten Blätter und Ausgabe der redaktionellen Verzeichnisse."""
from collections import Counter
from PIL import Image
from raum import (ROOT, BLATT, INSEL, PASS, GATES, GEOM, LAND, LAKES, RIVERS, STROM,
                  SEE, SRC, ET, load, positions, parts, point, line, xy, distance)
from zeichnen import Sheet

LANDTYP=dict(plain='Offenland',pine='Nadelwald',wood='Mischwald',hill='Hügelland',heath='Heide',
             snow='Hochgebirge',cliff='Steilhang',fen='Feuchtland',lava='Vulkanland',sand='Sandküste')
TYP=dict(K='Sitz',C='Stadt',V='Dorf',D='Dungeon',R='Ruine',F='Wald',H='Flur',G='Übergang')
PLAN={'Alderwatch':'Alder Vale','Old Crown Catacombs':'Alder Vale','Bellwater Crypt':'Alder Vale',
      'Ashbridge':'Ashbridge March','Mossback Warrens':'Ashbridge March','Scarp Hold':'Ashbridge March',
      'Howling Cleft':'Thornfell','Glassmere':'Glassmere Lakelands','Glimmerdeep Grotto':'Spring Hills',
      'Singing Seam':'Spring Hills'}
START={'Alderwatch':('Old Crown Catacombs','Crownheart'),'Ashbridge':('Mossback Warrens','Blackgate'),
       'Glassmere':('Glimmerdeep Grotto','Asterhall')}

def nachbar(key,name):
    return next(k for k in PASS[name][:2] if k!=key)

def laenge(g):
    return sum(s.Length() for s in parts(g,'LINESTRING'))

def pruefe_wege(key,sites,routes):
    net={n:set() for n in sites}
    for _,name,chain in routes:
        way=line(positions(chain,sites))
        assert laenge(way.Difference(LAND[key]))<.001,name
        assert all(laenge(way.Intersection(lake))<.001 for lake in LAKES.values()),name
        stops=[x for x in chain if x in sites]
        for a,b in zip(stops,stops[1:]):
            net[a].add(b)
            net[b].add(a)
    for n in START.keys() & sites.keys():assert set(START[n])<=net[n],n
    required={n for n,(_,t) in sites.items() if t in 'KCVG'}
    seen=set()
    todo=[next(iter(required))]
    while todo:
        n=todo.pop()
        if n not in seen:
            seen.add(n)
            todo.extend(net[n])
    assert not required-seen,required-seen

def pruefe_karten(key,reg,sites):
    paths=[]
    for mode in ('geo','politik'):
        p=ROOT/'karten'/(key+'_'+mode)
        svg=ET.parse(str(p.with_suffix('.svg'))).getroot()
        ids=[e.get('id') for e in svg.iter() if e.get('id')]
        assert len(set(ids))==len(ids)
        for e in svg.iter():
            ref=e.get('{http://www.w3.org/1999/xlink}href')
            if ref:assert ref.startswith('data:image/png;base64,') or (ref[0]=='#' and ref[1:] in ids),ref[:60]
        paths.append([(e.get('data-name'),e.get('d')) for e in svg.iter() if e.get('data-space')])
        assert [x[0] for x in paths[-1]]==[r[3] for r in reg]
        labels={e.text for e in svg.iter() if e.tag.endswith('}text')}
        for n,(_,t) in sites.items():
            assert (n in labels)==(mode=='geo' or t not in 'RDHF'),(key,n,mode)
        for x,y,n,k in INSEL:
            if k==key:assert n in labels,(key,n)
        with Image.open(p.with_suffix('.png')) as im:
            assert im.size==(int(svg.get('width')),int(svg.get('height')))
            im.verify()
    assert paths[0]==paths[1]

def schreiben(key):
    _,title,sub,_,groups=BLATT[key]
    reg,cells,sites,routes=load(key)
    pruefe_wege(key,sites,routes)
    pruefe_karten(key,reg,sites)
    folder=ROOT/'blaetter'
    folder.mkdir(exist_ok=True)
    text=[f'# {title} · {sub}', '',
          f'[Zum Kartenverzeichnis](../README.md) · [Geografie](../karten/{key}_geo.png) · [Politik](../karten/{key}_politik.png) · [Quelldaten](../quelle/{key}.txt)','',
          (ROOT/'quelle'/'profile'/f'{key}.md').read_text().strip(),'',
          '## Landschaften und Orte','','Die Nummern entsprechen beiden Kartenrändern. Die zweite Spalte nennt Gelände, vorherrschenden Einfluss und mögliche Fauna oder Wesen. Die Liste enthält auch verborgene Ziele der Autorenkarte.','','| Nr. | Landschaft | Feste Namen auf Ebene 2 | Lebensgrundlage und Konfliktidee |','|---|---|---|---|']
    assigned={}
    for i,(p,bio,n,name,habitat,custom) in enumerate(reg):
        marks=[]
        for t,kind in TYP.items():
            names=[]
            for a,(q,typ) in sites.items():
                if t!=typ or t=='G' or not cells[i].Intersects(point(q)):continue
                assert a not in assigned
                if a in PLAN:assert name==PLAN[a],a
                assigned[a]=name
                names.append(a)
            if names:marks.append(' · '.join(kind+' '+a for a in names))
        text.append(f'| {i+1:02} | **{name}**<br>{LANDTYP[bio]} · {groups[n-1]}<br>{habitat} | '+('<br>'.join(marks) or 'Offene Wildnis')+' | '+custom+' |')
    assert set(assigned)==set(sites)-set(PASS)
    text+=['','## Gewässer und Küste','']
    for typ,items in [('Fließgewässer',[STROM[i] for i,g in RIVERS.items() if laenge(g.Intersection(LAND[key]))>.01]),
                      ('Seen',[SEE[i] for i,g in LAKES.items() if g.Intersects(LAND[key])]),
                      ('Vorgelagerte Gruppen',[n for x,y,n,k in INSEL if k==key])]:
        if items:text+=['- **'+typ+'** · '+', '.join(items)]
    text+=['','## Verbindungen','','Summen der gezeichneten Abschnitte in gerundeten Planungskilometern. Ein Weg kann mehrere Orte verbinden. Das legt weder Etappen noch Reisezeit fest.','','| Weg | Verlauf | ca. km |','|---|---|---:|']
    for typ,name,chain in routes:
        trace=' → '.join(n for n in chain if n in sites)
        km=round(line(positions(chain,sites)).Length()*GEOM['kmPerUnit'])
        text.append('| '+name+(' · Handel' if typ=='T' else ' · Pfad')+f' | {trace} | {km} |')
    text+=['','## Übergänge','']
    for name in PASS.keys():
        if name not in sites:continue
        other=nachbar(key,name)
        text+=['- **'+name+'** nach ['+BLATT[other][1]+']('+other+'.md) über '+', '.join(n for _,n,w in routes if name in w)]
    (folder/(key+'.md')).write_text('\n'.join(text)+'\n')

def gesamt():
    counts=Counter()
    gates=Counter()
    allnames=set()
    for key in BLATT:
        reg,cells,sites,routes=load(key)
        pruefe_wege(key,sites,routes)
        pruefe_karten(key,reg,sites)
        names=[s for s in sites if s not in PASS]+[r[3] for r in reg]
        assert len(set(names))==len(names) and not allnames.intersection(names)
        allnames.update(names)
        gates.update(n for n in sites if n in PASS)
        counts.update(t for _,t in sites.values() if t!='G')
        counts['Landschaften']+=len(reg)
        counts['Wege']+=len(routes)
        print(key,len(reg),Counter(t for _,t in sites.values()))
    assert gates==Counter({n:2 for n in GATES})
    assert set(PLAN)<=allnames
    print(counts,len(gates),'Übergänge')
    rocks=[xy(r) for r in SRC['rocks'].get('d').split('Z') if r]
    sheets={k:Sheet(k,False) for k in BLATT}
    for rock in rocks:
        k=min(INSEL,key=lambda u:distance(rock[0],u))[3]
        sheet=sheets[k]
        for p in rock:
            x,y=sheet.xy(p)
            assert 29<x<sheet.mw+29 and 154<y<sheet.h-40
    print(len(rocks),'Inselkonturen',len(INSEL),'Gruppen')

if __name__=='__main__':
    import sys
    gesamt()
    if '--schreiben' in sys.argv:
        for key in BLATT:schreiben(key)
