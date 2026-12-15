"""Teilung der unveränderten OGR-Polygone von Ebene 2. Koordinaten in Kontinenteinheiten."""
from rahmen import *
def stuecke(g,bio,name):
    extra=.38 if bio in ('cliff','lava','snow','fen') else -.25 if bio in ('plain','sand') else 0
    # Zwei Ufer am großen See, die Flussgabel im Süden und beide Seiten der Brückenmark.
    if name in ('Glassmere Lakelands','Ashbridge March','Fork Marsh'):return 4
    return max(2,min(6,round(3.95*(g.GetArea()/10500)**.58+extra)))
def snip(g,n,rand):
    if n==1:return [g],[]
    N=g.GetArea();cx,cy=coords(g.Centroid())[:2];L=sqrt(N)
    x,X,y,Y=g.GetEnvelope()
    best=None
    def trial(edge,how,boost):
        nonlocal best
        ax,ay=edge[0];bx,by=edge[-1]
        l=hypot(ax-bx,ay-by)
        if l<L*.31:return
        dx,dy=(bx-ax)/l,(by-ay)/l
        # Chord endpoints are well outside the target or on its boundary.
        A=ax-3*L*dx,ay-3*L*dy;B=bx+3*L*dx,by+3*L*dy
        mask=polygon([A,*edge,B,(B[0]-4*L*dy,B[1]+4*L*dx),(A[0]-4*L*dy,A[1]+4*L*dx)])
        if not mask.IsSimple() or not mask.IsValid():return
        a=g.Intersection(mask)
        if a.GetGeometryName()!='POLYGON' or a.IsEmpty() or a.GetGeometryCount()!=1:return
        frac=a.GetArea()/N
        count=round(frac*n)
        if count<=0 or count>=n or not (.62<frac*n/count<1.38 and .62<(1-frac)*n/(n-count)<1.38):return
        b=g.Difference(mask)
        if b.GetGeometryName()!='POLYGON' or b.IsEmpty() or b.GetGeometryCount()!=1:return
        if not a.IsValid() or not b.IsValid():return
        score=abs(frac-count/n)*4+(.5-min(count,n-count)/n)*.36-boost
        score+=(a.Boundary().Length()+b.Boundary().Length()-g.Boundary().Length())/L*.24
        score+=sum(max(0,p.Boundary().Length()/sqrt(p.GetArea())-5.8)*.16 for p in (a,b))
        if best is None or score<best[0]:best=(score,a,b,count,how)
    for name,g0 in RIVERS.items():
        if not g.Intersects(g0):continue
        for arm in parts(g0.Intersection(g),'LINESTRING'):
            if arm.Length()<L*.44:continue
            pp=arm.GetPoints()
            if len(pp)<3:continue
            trial(pp,STROM[name],.53*min(1,arm.Length()/L))
    for j in range(24):
        ang=j*pi/24+rand.uniform(-.041,.041);dx,dy=cos(ang),sin(ang)
        vertices=g.GetGeometryRef(0).GetPoints()
        values=[(i-cx)*dy-(v-cy)*dx for i,v in vertices]
        shift=(min(values)+max(values))*.29+L*((n//2/n)-.5)*(1 if j%2 else -1)
        phase=rand.random()*tau;h=rand.uniform(.018,.056)
        edge=[]
        for i in range(-29,30):
            t=i/14
            m=shift+L*h*(sin(10*t+phase)+.39*sin(23*t+phase)+.18*sin(48*t+phase)+rand.uniform(-.13,.13))
            edge.append((cx+dx*t*L+dy*m,cy+dy*t*L-dx*m))
        trial(edge,None,0)
    if not best:raise ValueError((n,g.GetEnvelope()))
    _,a,b,c,who=best
    aa,u=snip(a,c,rand);bb,v=snip(b,n-c,rand)
    return aa+bb,u+v+([who] if who else [])
def locate(p):
    x,X,y,Y=p.GetEnvelope()
    candidates=[coords(p.PointOnSurface())[:2]]
    for i in range(16):
        for j in range(16):
            q=(x+(i+.5)*(X-x)/16,y+(j+.5)*(Y-y)/16)
            if p.Contains(point(q)):candidates.append(q)
    edge=p.Boundary()
    return max(candidates,key=lambda q:edge.Distance(point(q)))
def split(k):
    r,c,s,w=land(k);rows=[]
    for (_,t,_,name,*_),region2 in zip(r,c):
        polys,fluesse=snip(region2,stuecke(region2,t,name),Random(seed(name)))
        polys.sort(key=lambda g:(mid(g)[1],mid(g)[0]))
        patches=[]
        for i,p in enumerate(polys):
            x,X,y,Y=p.GetEnvelope();u,v=mid(p);a,b=mid(region2)
            ref=[]
            for n,(pos,typ) in s.items():
                if typ!='G' and region2.Intersects(point(pos)) and p.Distance(point(pos))<1e-7:ref.append(n)
            lakes={SEE[n]:round(sum(v.GetArea() for v in parts(g.Intersection(p)))/p.GetArea()*100) for n,g in LAKES.items() if g.Intersects(p)}
            streams=[STROM[n] for n,g in RIVERS.items() if sum(v.Length() for v in parts(g.Intersection(p),'LINESTRING'))>4]
            paths=[n for typ,n,ch in w if sum(v.Length() for v in parts(line(positions(ch,s)).Intersection(p),'LINESTRING'))>1]
            ray=round(atan2(v-b,u-a)/(pi/4))%8
            patch=dict(lage=['Ost','Südost','Süd','Südwest','West','Nordwest','Nord','Nordost'][ray],
                       km2=round(p.GetArea()*KM*KM),breite=round((X-x)*KM),hoehe=round((Y-y)*KM),
                       zentrum=mid(p),schild=tuple(round(q,3) for q in locate(p)),bezug=ref,
                       seen={n:share for n,share in lakes.items() if share},fluesse=streams,wege=paths,
                       ring=p.GetGeometryRef(0).GetPoints())
            patches.append(patch)
        rows.append(dict(landschaft=name,grenzwasser=sorted(set(fluesse)),teile=patches))
    return rows
