"""Forschungsatlas aus den Originalen I–IIIC. Kein Zugriff auf Engine oder Spielstand."""
from pathlib import Path
import sys, gzip, base64, json
HERE=Path(__file__).resolve().parent
OUT=HERE.parent
WORLD=OUT.parent/'AVERETH_WELTERWEITERUNG_PHASE_1'
sys.path.insert(0,str(OUT.parent/'AVERETH_WELTERWEITERUNG_PHASE_3C'/'quelle'))
from werkhof import projection
from rahmen import *
from wildnis import G
from fluren import verify
from teilung import locate
import zeichnen as z
from viertel import zellen
from raum import line
atlas={};sheets={};names={};parts_by_land=defaultdict(list)
previous=read('orte/orte.json')
def xy2(p):return [round(float(x),3) for x in p[:2]]
def outline(shape):
    x,X,y,Y=shape.GetEnvelope()
    return dict(d=z.boundary(shape),box=[round(v,3) for v in (x,y,X-x,Y-y)])
def node(id,name,kind,parent,pt=None,**args):
    assert id not in atlas,id
    atlas[id]=dict(n=name,t=kind,up=parent,**args)
    if pt is not None:atlas[id]['p']=xy2(pt)
    return id
def ziptext(txt):
    return base64.b64encode(gzip.compress(txt.encode(),compresslevel=7,mtime=0)).decode()
def pack(id,text):
    assert id not in sheets
    sheets[id]=ziptext(text.replace(grain,'__GRAIN__'))
def cityart(d):
    root=ALT if d['name']=='Ashbridge' else BASE if d['form']=='A' else ROOT3C
    f=root/'karten'/(d['karte']+'.svg')
    raw=f.read_text()
    assert grain in raw
    # Vor dem erneuten Serialisieren die gemeinsame Papiertextur herauslösen.
    doc=ET.fromstring(raw.replace(grain,'<g id="gemeinsamesKorn"/>').encode())
    raw=raw[:raw.index('</defs>')+7]
    doc0=ET.fromstring((raw+'</svg>').encode())
    for e in doc:
        label=e.get('{http://www.inkscape.org/namespaces/inkscape}label')
        if not label or label in ('Träger','Papierkorn'):continue
        if label in ('Anlaufstellen','Quartiere und Richtungen','Viertel und Wegweiser'):break
        assert e[0].get('transform').startswith('translate(34,143)')
        doc0.append(e[0][0])
    # Rahmen und Autorenlegende werden durch den Atlas ersetzt.
    art=''.join(ET.tostring(t,encoding='unicode') for t in doc0 if not t.tag.endswith('defs'))
    return '<defs>'+raw.split('<defs>')[1]+art+z.rect(0,0,1500,1100,'url(#grain)','opacity=".39"')
def continent():
    node('world','Avereth','world',None,box=[0,0,1800,1250])
    for f,s in [('Avereth','geo'),('Grenzstudie','pol')]:
        raw=(WORLD/(f+'.svg')).read_text()
        # Übernehmen der gezeichneten Legende und der indigenen Beschriftung.
        doc=ET.fromstring(raw.encode())
        for a in doc.xpath('//*[local-name()="text"]'):
            if a.text=='Rimewall':a.text='Rimewall Wilds'
        raw=ET.tostring(doc,encoding='unicode')
        pack('world-'+s,raw[raw.index('>')+1:raw.rindex('</svg>')])
def landart(k):
    for pol,suffix in [(False,'geo'),(True,'pol')]:
        b=z.Sheet(k,pol)
        base,ground,labels=b.land_art()
        paths,streams=b.network()
        # Einheitliches Meer auch an breiten Fensterrändern.
        base=re.sub('^<rect [^>]+/>',z.rect(-8000,-8000,16000,16000,'url(#tief)'),base)
        # Kartenraum bleibt in Kontinentkoordinaten, auch bei lokalen Ausschnitten.
        sea=f'<g transform="scale({1/b.s}) translate({-b.dx} {-b.dy})">'+base+'</g>'
        pack(k+'-'+suffix,'<defs>'+b.defs+'</defs><g id="sea">'+sea+'</g><g id="ground">'+ground+'</g><g id="rivers">'+paths+'</g>'+z.draw(b.focus,'none','#402f21',1.25)+z.draw(b.focus,'none','#f8e9be',.58)+z.rect(0,0,1800,1250,'url(#grain)','opacity=".3"'))
    atlas[k]['waters']=[[n,*xy2(p)] for p,n,t in streams]
def country(k):
    r,c,sites,roads=land(k)
    _,name,sub,color,rules=BLATT[k]
    node(k,name,'realm','world',(1115,854) if k=='dusk' else locate(LAND[k]),sub=sub,color=color,**outline(LAND[k]))
    landart(k)
    for row,cell,lam in zip(chunk(k),c,r):
        pt,bio,no,n,beasts,custom=lam
        rid=f"{k}-{row['nr']:02}"
        node(rid,n,'scene',k,locate(cell),bio=bio,sub=custom.split('.')[0]+'.',rule=rules[no-1],**outline(cell))
        for p in row['teile']:
            key=k+'-'+p['zeichen'];shape=polygon(p['ring'])
            node(key,p['name'],'wild',rid,p['schild'],sub=p['habitat'],bio=p['typ'],risk=p['gefahr'],life=p['tiere'],water=p['fluesse']+list(p['seen']),roads=p['wege'],**outline(shape))
            parts_by_land[k].append((key,shape))
    for n,(pos,t) in sites.items():
        if t in 'KCV' or t=='G':continue
        near(k,n,t,pos,'',source='II')
    # Die Weglinie ist nur der verabredete Teil der bestehenden Königsstraße.
    if k=='dusk':
        chain=next(ch for typ,road,ch in roads if road=='Königsstraße')
        pts=positions(chain,sites)[chain.index('Ashbridge'):chain.index('Blackgate')+1]
        atlas[k]['escort']=[xy2(p) for p in pts]
        for part,g0 in parts_by_land[k]:
            if sum(a.Length() for a in parts(line(pts).Intersection(g0),'LINESTRING'))>.01:
                atlas[part]['via']=True
                atlas[atlas[part]['up']]['via']=True
def match(k,pos):
    q=point(pos)
    key,shape=min(parts_by_land[k],key=lambda item:item[1].Distance(q))
    assert shape.Distance(q)<1e-6,(k,pos,key,shape.Distance(q))
    return key
def near(k,n,t,pos,desc,**other):
    name=k+'.'+code(n)
    up=match(k,pos)
    node(name,n,t,up,pos,sub=desc,**other)
    return name
def places():
    for g0 in G.values():
        u,v,m=g0['xyz']
        for mark in g0['marks']:
            a=mark.split('|')
            if len(a)==3:
                n,sym,desc=a
                key=g0['k']+'.'+code(n)
                if key in atlas:atlas[key]['sub']=desc
            else:
                p,n,sym,desc=a
                x,y=map(float,p.split())
                near(g0['k'],n,'site',(u+(x-750)/m,v+(y-550)/m),desc,sym=sym,source='IIIB')
    for num,name,desc,col,(x,y),sym,who in umland.places:
        if name in umland.anchors:continue
        near('dusk',name,'site',(1156+x/29,820+y/29),desc,sym=sym,source='III',visibility=who)
def town(n,d):
    k=d['land'];id='town.'+d['karte']
    typ='village' if d['art']=='Dorf' else 'city'
    pos=d['lage']
    node(id,n,typ,k,pos,sub=d['umfeld'],art=d['art'],landscape=match(k,pos),form=d['form'])
    pack(id,cityart(d))
    labels=[]
    if n=='Ashbridge':
        points={ix:(x,round(550+(y-550)*.82,2)) for ix,nm,detail,_,x,y,art,status in stadt.PLACES}
    elif d['form']=='A':
        orig=ORTE[d['karte']]
        labels=[(nm.title().replace('’S','’s'),(x,y)) for x,y,nm in orig['labels'] if nm[0] not in '~>']
        points={str(i):row[:2] for i,row in enumerate(orig['marks'],1)}
    else:points={str(i):p for i,p in enumerate(projection(d)[1],1)}
    districts=[]
    for i,(name,ring) in enumerate(zellen(d,list(points.values()),labels)):
        shape=polygon(ring);assert shape.IsValid()
        key=id+'.'+str(i)
        node(key,name,'ward',id,locate(shape),sub='Old Market' if name=='Marktviertel' else '',**outline(shape))
        districts.append((key,shape))
    def ward(p):
        if not districts:return id
        q=point(p)
        key,g0=min(districts,key=lambda pair:pair[1].Distance(q))
        assert g0.Distance(q)<.001,(n,p,key,g0.Distance(q))
        return key
    for ix,name,desc,sym,tag in d['anker']:
        p=points[ix];ref=id+'.at'+ix
        if sym=='bei':ref+='.'+code(name)
        node(ref,name,'service',ward(p),p,sub=desc,sym=sym,tag=tag)
    if n=='Ashbridge':
        market=id+'.2'
        # Adressen aus dem Musterstand. Der Stand ist am Markt verortet.
        node('stand','Schmiede · Flint & Bell','guest',market,points['4'],sub='Marktstand am Bell Market. Die feste Schmiede liegt weiterhin am Osttor in Hunters’ Rise.',sym='forge')
        for ix,nm,detail,_,x,y,art,status in stadt.PLACES:
            if status=='extra':
                p=points[ix]
                node('memory.'+ix,nm,'guest',ward(p),p,sub=detail,sym='store' if ix=='A' else 'tree' if ix=='B' else 'cave')
def build():
    verify()
    continent()
    for k in BLATT:country(k)
    places()
    for n,d in previous.items():town(n,d)
    print(Counter(a['t'] for a in atlas.values()),len(sheets),'Zeichnungen')
    empty=[a for a in atlas if atlas[a]['t']=='ward' and not any(x['up']==a for x in atlas.values())]
    print('Viertel ohne festen Dienst',empty)
    return atlas,sheets
def markup():
    def js(obj):return json.dumps(obj,ensure_ascii=False,separators=(',',':')).replace('</','<\\/')
    return 'const db='+js(atlas)+'\nconst library='+js(sheets)+'\nconst korn='+js(ziptext(grain))+'\n'
def check():
    for t,count in dict(city=42,village=65,ward=132,scene=98,wild=392,service=578,D=33,realm=7).items():
        assert sum(o['t']==t for o in atlas.values())==count
    for key,o in atlas.items():
        assert key=='world' or o['up'] in atlas,key
        if o['t']=='ward':assert any(a['up']==key for a in atlas.values())
        if o['t']=='service':assert atlas[o['up']]['t'] in ('village','ward')
    assert len(sheets)==123
    assert atlas['stand']['up']==atlas['memory.A']['up']=='town.stadt_bild.2'
    assert atlas['dusk.mossback-warrens']['up']=='dusk-04d'
    assert atlas['dusk']['escort']==[atlas['town.stadt_bild']['p'],atlas['town.blackgate']['p']]
    for key,blob in sheets.items():
        svg=gzip.decompress(base64.b64decode(blob)).decode().replace('__GRAIN__',grain)
        root=ET.fromstring(('<svg xmlns="http://www.w3.org/2000/svg" xmlns:inkscape="http://www.inkscape.org/namespaces/inkscape" xmlns:xlink="http://www.w3.org/1999/xlink">'+svg+'</svg>').encode())
        ids=[t.get('id') for t in root.iter() if t.get('id')]
        assert len(ids)==len(set(ids)),key
        refs=set(re.findall(r'(?:url\(#|href="#)([^")]+)',svg))
        assert not refs-set(ids),(key,refs-set(ids))
    print('Flächen, Eltern, Dienste und Bildverweise geprüft.')
if __name__=='__main__':
    build()
    check()
    if sys.argv[1:]:Path(sys.argv[1]).write_text(markup())
