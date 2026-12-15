"""Gemeinsame Kartengeometrie. Aus dem Ordner quelle mit /usr/bin/python3 ausführen."""
from pathlib import Path
from osgeo import ogr
import re, json, subprocess, math
from lxml import etree as ET
import numpy as np
from scipy.spatial import Voronoi
from bestand import BLATT, PASS, INSEL, STROM, SEE

ROOT=Path(__file__).resolve().parents[1]
PHASE1=ROOT.parent/'AVERETH_WELTERWEITERUNG_PHASE_1'
GEOM=json.loads(subprocess.check_output(['node','--input-type=module','-e',
    "import * as welt from './quelle/geografie.mjs'; console.log(JSON.stringify(welt))"],cwd=PHASE1))
DOC=ET.parse(str(PHASE1/'Avereth.svg'))
SRC={p.get('id'):p for p in DOC.iter() if p.get('id')}
assert set(GEOM['rivers'])==set(STROM) and set(GEOM['lakes'])==set(SEE)
assert set(GEOM['areas'])==set(q[0] for q in BLATT.values())
def xy(s):return [tuple(map(float,p.split(','))) for p in s.strip('MZ ').split()]
def line(pts,typ=ogr.wkbLineString):
    g=ogr.Geometry(typ)
    for x,y in pts:g.AddPoint_2D(x,y)
    return g
def polygon(pts):
    g=ogr.Geometry(ogr.wkbPolygon)
    ring=line(pts,ogr.wkbLinearRing);ring.CloseRings();g.AddGeometry(ring)
    return g
def point(p):return line([p],ogr.wkbPoint)
def coords(g):return g.GetX(),g.GetY()
def parts(g,kind='POLYGON'):
    if g.GetGeometryName()==kind and not g.IsEmpty(): yield g
    elif g.GetGeometryName().startswith(('MULTI','GEOMETRY')):
        for sub in g:yield from parts(sub,kind)
LAND={k:polygon(xy(SRC[b[0]].get('d'))) for k,b in BLATT.items()}
LAKES={k:polygon(xy(SRC['lake-'+k].get('d'))) for k in SEE}
RIVERS={k:line(xy(SRC['river-'+k][1].get('d'))) for k in STROM}
def distance(p,q):return math.hypot(p[0]-q[0],p[1]-q[1])
def passes():
    for name,(a,b,x,y) in PASS.items():
        # Gleicher Punkt auf dem fein gezeichneten Grenzpfad beider Nachbarn
        joint=LAND[a].Boundary().Intersection(LAND[b].Boundary())
        vertex=min([v[:2] for s in parts(joint,'LINESTRING') for v in s.GetPoints()],key=lambda v:distance(v,(x,y)))
        assert distance(vertex,(x,y))<10
        yield name,vertex
GATES=dict(passes())
# Zusätzliche Leitpunkte für lang gezogene Landschaften, u.a. Quellhügel und die schmale Heide nordöstlich von Ashbridge.
FINGER={'Glassmere Lakelands':[(642,521)],'Thornfell':[(1196,813)],'Spring Hills':[(646,505)],'Ashbridge March':[(1202,849)]}

def district_cells(country,regions):
    # Geteilte Kanten werden nur einmal gewellt. Alle Flächen werden am identischen Küstenpfad geschnitten.
    seeds=[(i,p) for i,(p,_,_,n,*_) in enumerate(regions) for p in [p]+FINGER.get(n,[])]
    vor=Voronoi([p for i,p in seeds]+[(-3000,0),(5000,0),(0,6000),(0,-5000)])
    grouped={};edges={}
    def border(a,b):
        if a>b:return border(b,a)[::-1]
        if (a,b) not in edges:
            p,q=vor.vertices[[a,b]];diff=q-p;length=np.linalg.norm(diff)
            normal=np.array([-diff[1],diff[0]])/length
            def bulge(t):
                x,y=p+diff*t
                return min(1,length*t/20,length*(1-t)/20,max(0,y/50))*(2.6*math.sin(.141*x+.11*y)+1.55*math.sin(.31*y-.38*x)+.7*math.sin(1.13*x+1.23*y))
            edges[a,b]=[p+t*diff+bulge(t)*normal for t in np.linspace(0,1,2+int(min(length,1500)/2.3))]
        return edges[a,b]
    for j,(i,p) in enumerate(seeds):
        loop=vor.regions[vor.point_region[j]];assert -1 not in loop
        pts=[pt for n,b in enumerate(loop) for pt in border(loop[n-1],b)[:-1]]
        cell=polygon(pts)
        assert cell.IsValid(),regions[i]
        shape=country.Intersection(cell)
        grouped[i]=grouped[i].Union(shape) if i in grouped else shape
    cells=[grouped[i] for i in range(len(regions))]
    # Am gezackten Festlandrand kann ein Einschnitt einen kleinen Rest der
    # Nachbarlandschaft abtrennen. Solche Stücke der längsten Landnaht zuordnen.
    cores=[];fragments=[]
    for i,cell in enumerate(cells):
        for piece in parts(cell):
            if piece.Contains(point(regions[i][0])):
                cores.append(piece.Clone())
            else:
                fragments.append(piece.Clone())
        assert len(cores)==i+1
    while fragments:
        def seam(i,j):
            edge=cores[i].Boundary().Intersection(fragments[j].Boundary())
            return sum(segment.Length() for segment in parts(edge,'LINESTRING'))
        length,i,j=max((seam(i,j),i,j) for i in range(len(cores)) for j in range(len(fragments)))
        assert length>0
        cores[i]=cores[i].Union(fragments.pop(j))
    cells=cores
    assert all(c.IsValid() and c.GetGeometryName()=='POLYGON' for c in cells)
    total=cells[0].Clone()
    for c in cells[1:]:total=total.Union(c)
    assert total.SymDifference(country).GetArea()<.001
    assert abs(sum(c.GetArea() for c in cells)-country.GetArea())<.001
    for i,c in enumerate(cells):assert c.Contains(point(regions[i][0])),regions[i]
    return cells

def load(key):
    country=LAND[key];reg=[];sites={};routes=[]
    mode=0
    for row in (ROOT/'quelle'/(key+'.txt')).read_text().splitlines():
        if not row or row.startswith('#'):continue
        if row.startswith('@'):mode+=1;continue
        front,*rest=row.split('|')
        if mode==2:
            routes.append((front[0],front[2:],rest));continue
        x,y,kind,*more=front.split();p=float(x),float(y)
        if mode==0:
            assert len(rest)==3
            reg.append((p,kind,int(more[0]),*rest))
        else:
            assert rest[0] not in sites and kind in 'KCVDRHF'
            sites[rest[0]]=(p,kind)
    for n,(a,b,x,y) in PASS.items():
        if key in (a,b):sites[n]=(GATES[n],'G')
    for n,(p,kind) in sites.items():
        if kind!='G':
            assert country.Contains(point(p)),(key,n,p,'Grenze')
            assert not any(a.Contains(point(p)) for a in LAKES.values()),(key,n,p,'See')
    for id,(x,y,n,realm,k) in GEOM['seats'].items():
        if BLATT[key][0]==realm:assert sites[n]==((x,y),'K')
    for tag,n,chain in routes:
        for step in chain:
            if ',' not in step:assert step in sites,(key,n,step)
    unlinked=[n for n,(p,k) in sites.items() if k in 'KCVG' and not any(n in chain for _,_,chain in routes)]
    assert not unlinked,unlinked
    return reg,district_cells(country,reg),sites,routes

def positions(chain,sites):
    return [sites[n][0] if n in sites else tuple(map(float,n.split(','))) for n in chain]

def check(key):
    reg,cells,sites,routes=load(key)
    print(key,len(reg),'Landschaften',len(sites),'Punkte',len(routes),'Verbindungen',round(sum(g.GetArea() for g in cells)*GEOM['kmPerUnit']**2),'km²')
    for t,n,chain in routes:
        way=line(positions(chain,sites))
        if way.Difference(LAND[key]).Length()>.01:print('Außen',n,round(way.Difference(LAND[key]).Length(),1))
        for name,lake in LAKES.items():
            if sum(g.Length() for g in parts(way.Intersection(lake),'LINESTRING'))>.01:print('See',n,name,round(way.Intersection(lake).Length(),1))
    for n,(p,k) in sites.items():
        if k in 'DK' or n in ('Glassmere','Ashbridge','Alderwatch'):
            print(n,next(reg[i][3] for i,c in enumerate(cells) if c.Intersects(point(p))))
if __name__=='__main__':
    import sys
    for k in sys.argv[1:] or BLATT:check(k)
