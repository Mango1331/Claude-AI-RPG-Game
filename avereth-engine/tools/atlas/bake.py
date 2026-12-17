"""One-time product assets. Argument: documentation checkout at f3719fc5."""
from pathlib import Path
import sys, json, os, re, gzip, base64, random, subprocess, tempfile
from concurrent.futures import ThreadPoolExecutor
ROOT=Path(__file__).resolve().parents[2]
sys.path.insert(0,str(Path(sys.argv[1]).resolve()/'recherche/AVERETH_ATLAS/quelle'))
import binden as b
from rahmen import land, BLATT, grain, parts, point, Random, seed
from raum import positions
from PIL import Image
from io import BytesIO

out=ROOT/'src/ui/stage/world/plates'
out.mkdir(parents=True,exist_ok=True)
db,sheets=b.build()
b.check()
def write(name,obj):
    (out/(name+'.json')).write_text(json.dumps(obj,ensure_ascii=False,separators=(',',':'))+'\n')
def key(k):
    if k=='world':return k
    return key(db[k]['up']) if db[k]['up']!='world' else k
def record(i):
    o=db[i]
    return dict(id=i,**{k:v for k,v in o.items() if k not in ('escort','via','life','risk','visibility','source')})
# Only the authored stock. No demonstration stands, rumours, campaigns or quests.
stock={i:record(i) for i,a in db.items() if a['t']!='guest' and a.get('visibility')!='extra'}
# The Guild is known before any report about the nearby dungeon.
stock['town.stadt_bild.at3']['sub']='Gildenhalle und Auftragsbuch'
# Cinder's shared vertex was rounded in opposite directions by the two polygons.
cinder=stock['town.cinder.1']
cinder['d']=cinder['d'].replace('719.11,449.24','719.11,449.25')
# The two bridges on the Ashbridge plate connect banks with no shared edge.
# One end suffices. The viewer checks both ends, never the travel graph.
stock['town.stadt_bild.2']['across']='town.stadt_bild.4'
stock['town.stadt_bild.3']['across']='town.stadt_bild.6'
assert len([i for i in stock.values() if i['t']=='service'])==578
for realm in BLATT:
    stock[realm]['realm']=BLATT[realm][0]
    _,_,sites,ways=land(realm)
    block=[v for i,v in stock.items() if i!=realm and key(i)==realm]
    routes=[]
    for typ,n,ch in ways:
        routes.append(dict(name=n,points=b.positions(ch,sites),stops=[s if s in sites else None for s in ch]))
    write(realm,dict(items=block,roads=routes))
write('world',[o for o in stock.values() if o['t'] in ('realm','world')])

def terrain(i):
    a=stock[i];bio=a['bio'];x,y,w,h=a['box']
    icon=dict(a='hill',e='leaf0',u='hill',w='leaf2',p='pine1',r='slate0',h='snow1',b='leaf0',m='fen',l='fen',c='slate0',i='snow0',s='hill',v='fire0').get(bio)
    if not icon:return ''
    r=Random(seed(i));points=[]
    for _ in range(20):
        u,v=x+r.random()*w,y+r.random()*h
        for j in range(10 if bio in 'ewpb' else 4):
            px=u+(r.random()-.5)*w/6;py=v+(r.random()-.5)*h/6
            m=r.uniform(.09,.27)*min(1,max(w,h)/80)
            points.append((py,f'<use xlink:href="#{icon}" transform="translate({px} {py}) scale({m})"/>'))
    return f'<clipPath id="crop{i}"><path d="{a["d"]}"/></clipPath><g clip-path="url(#crop{i})" opacity=".8">'+''.join(s for _,s in sorted(points))+'</g>'
def raw(k):return gzip.decompress(base64.b64decode(sheets[k])).decode().replace('__GRAIN__',grain)
def draw(i):
    root=i.split('-')[0]
    local=i in stock and stock[i]['t']=='scene'
    if local:
        a=stock[i];box=a['box'];size=1570
        geo=raw(root+'-geo')
        geo=geo[:geo.index('<g id="sea"')]+geo[geo.index('<g id="ground"'):]
        geo=geo.replace('<g id="rivers">',''.join(terrain(k) for k,v in stock.items() if v['up']==i)+'<g id="rivers">')
        geo=re.sub('stroke-width="([0-9.]+)"',lambda m:'stroke-width="'+str(float(m[1])*.34)+'"',geo)
        svg=f'<clipPath id="focusclip"><path d="{a["d"]}"/></clipPath><g clip-path="url(#focusclip)">'+geo+'</g>'
    else:
        svg=raw(i)
        if root=='world':box=[0,0,1800,1250];size=2560
        elif i.startswith('town.'):box=[0,0,1500,1100];size=1680
        else:
            x,y,w,h=stock[root]['box'];box=[x-w*.1,y-h*.1,1.2*w,1.2*h];size=2170
    w,h=box[-2:]
    data='<svg xmlns="http://www.w3.org/2000/svg" xmlns:inkscape="http://www.inkscape.org/namespaces/inkscape" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="'+' '.join(map(str,box))+'" width="'+str(round(size*w/max(w,h)))+'" height="'+str(round(size*h/max(w,h)))+'" stroke-linecap="round" stroke-linejoin="round">'+svg+'</svg>'
    run=subprocess.run(['inkscape','--pipe','--export-type=png','--export-filename=-'],input=data.encode(),capture_output=True,check=True)
    im=Image.open(BytesIO(run.stdout))
    assert im.getbbox()
    im.save(out/(i+'.webp'),quality=80,method=4)
    print(i,im.size,flush=True)
jobs=[*sheets,*(i for i,v in stock.items() if v["t"]=="scene")]
jobs.sort(key=lambda i:i not in ("world-geo","dusk-geo","town.stadt_bild","dusk-04"))
with ThreadPoolExecutor(max_workers=3) as pool:
    list(pool.map(draw,sys.argv[2:] or jobs))
