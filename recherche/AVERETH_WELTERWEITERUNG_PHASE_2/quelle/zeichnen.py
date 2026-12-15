"""Offline-Zeichnung der Autorenblätter. Keine Laufzeit- oder Spieldaten."""
import re, sys, random, html
from functools import lru_cache
from PIL import ImageFont
from raum import (ROOT,GEOM,DOC,SRC,LAND,LAKES,RIVERS,load,positions,point,parts,
                  coords,xy,distance,ogr,ET,math)
from bestand import BLATT,SEE,STROM,PASS,INSEL

INK='#182b32';GOLD='#e5c27d';MILK='#fff0c8';DARK='#0b2330';OCHRE='#875027'
POL=['#edc374','#81bea3','#e79876','#94b6d2']
TONES=dict(hill='#dec388',wood='#acc476',pine='#86ac76',fen='#a4bb8e',plain='#eed38d',
           lava='#d99360',snow='#d1dfd7',heath='#c9bb8a',sand='#eec991',cliff='#c6b591')
STYLE='font-family="Liberation Serif, Times New Roman, serif"'
def fmt(x):return str(round(x,2))
def pt(p):return ','.join(fmt(x) for x in p[:2])
def draw(d,fill='none',s='none',w=1,extra=''):
    return f'<path d="{d}" fill="{fill}" stroke="{s}" stroke-width="{fmt(w)}" {extra}/>'
def patha(a):return 'M'+' '.join(map(pt,a))
def boundary(g):return ''.join(patha(r.GetPoints())+'Z' for piece in parts(g) for r in piece)
def rect(x,y,w,h,fill,attr=''):return f'<rect x="{x}" y="{y}" width="{w}" height="{h}" fill="{fill}" {attr}/>'
def circle(x,y,r,fill,s='none',w=1):return f'<circle cx="{x}" cy="{y}" r="{r}" fill="{fill}" stroke="{s}" stroke-width="{w}"/>'
def use(id,x,y,scale=1,attr=''):
    return f'<use xlink:href="#{id}" transform="translate({pt((x,y))}) scale({fmt(scale)})" {attr}/>'
def label(x,y,t,z,c=MILK,w=400,sp=0,st='middle',halo='none',sw=0,style='normal',extra=''):
    return f'<text x="{fmt(x)}" y="{fmt(y)}" font-size="{z}" fill="{c}" font-weight="{w}" letter-spacing="{sp}" text-anchor="{st}" stroke="{halo}" stroke-width="{sw}" style="paint-order:stroke fill" font-style="{style}" {extra}>{html.escape(t)}</text>'
def star(r,m,n=4):
    return patha([(math.sin(a*math.pi/n)*(m if a%2 else r),math.cos(a*math.pi/n)*(m if a%2 else r)) for a in range(2*n)])+'Z'
def layer(id,name,content,attr=''):
    return f'<g id="{id}" inkscape:groupmode="layer" inkscape:label="{name}" {attr}>\n'+content+'\n</g>\n'
def symbol(id,content):return f'<g id="{id}">{content}</g>'
def definition():
    a='''<linearGradient id="tief" x1="0" x2=".8" y1="0" y2="1"><stop stop-color="#347886"/><stop offset="1" stop-color="#10354b"/></linearGradient>
    <linearGradient id="brass" x1="0" x2="0" y1="0" y2="1"><stop stop-color="#fff5c4"/><stop offset="1" stop-color="#d89641"/></linearGradient>
    <radialGradient id="shade"><stop stop-color="#392715" stop-opacity=".53"/><stop offset="1" stop-color="#5a3311" stop-opacity="0"/></radialGradient>
    <radialGradient id="green"><stop stop-color="#174930" stop-opacity=".72"/><stop offset="1" stop-color="#285631" stop-opacity="0"/></radialGradient>
    <radialGradient id="bog"><stop stop-color="#377668" stop-opacity=".73"/><stop offset="1" stop-color="#377668" stop-opacity="0"/></radialGradient>'''
    for e in DOC.getroot()[2]:
        if e.get('id','').startswith(('pine','leaf','fen','grain','hill','brown','slate','snow','fire','lake')):
            a+=ET.tostring(e,encoding='unicode')
    a+=symbol('north',circle(0,0,29,'none',GOLD)+circle(0,0,25,'none',GOLD)+draw(star(37,6),MILK,GOLD)+draw('M0 -36L6 0H0V36L-6 0H0',OCHRE)+label(0,-42,'N',19,GOLD,700))
    a+=symbol('city',draw('M-12 -11H-8V-7H-5V-12H-1V-7H3V-11H8V-7H11V10H-12Z','#782f21',MILK,3)+draw('M-3 10V3Q0 -2 3 3V10Z',MILK))
    a+=symbol('village',circle(0,0,7,'#fff2ba','#502c1d',3)+circle(0,0,2.1,'#763826'))
    a+=symbol('throne',circle(0,0,21,INK,MILK,3)+circle(0,0,17,'#7b2c26',GOLD,1.8)+draw('M-12 -7L-6 -2 0 -11 6 -2 12 -7 8 4H-8Z M-8 7H8V9H-8Z',MILK))
    a+=symbol('seat',draw('M0 -24L24 0 0 24 -24 0Z',INK,MILK,3)+draw('M0 -18L18 0 0 18 -18 0Z','#165247',GOLD,2)+draw(star(15,4),MILK))
    a+=symbol('vault',draw('M-12 9V-1A12 12 0 0 1 12 -1V9Z','#461f40',MILK,3)+draw('M-6 8V-1A6 6 0 0 1 6 -1V8','none','#f8b278',2.2)+draw('M-7 11H7M-10 15H10','none','#49172c',2.5))
    a+=symbol('ruin',draw('M-11 9H12M-8 6V-7H-4V5M2 5V-2H6V6M-11 -10H-2L2 -7 10 -11','none',MILK,7)+draw('M-11 9H12M-8 6V-7H-4V5M2 5V-2H6V6M-11 -10H-2L2 -7 10 -11','none','#64372b',3))
    a+=symbol('gate',draw('M0 -14L14 0 0 14 -14 0Z','#1b4754',MILK,2.7)+draw('M-7 0H7M-1 -5L5 0 -1 5','none',GOLD,2.4))
    return a
ICON=dict(K='throne',C='city',V='village',R='ruin',D='vault',G='gate')
@lru_cache(None)
def width(text,size,bold,italic,spacing):
    suffix=('Bold' if bold else '')+('Italic' if italic else '') or 'Regular'
    f=ImageFont.truetype('/usr/share/fonts/truetype/liberation/LiberationSerif-'+suffix+'.ttf',int(size))
    return f.getlength(text)+len(text)*spacing
def box(x,y,w,h):return x-w/2,y-h/2,x+w/2,y+h/2
def overlap(a,b):
    return a[0]<b[2] and a[2]>b[0] and a[1]<b[3] and a[3]>b[1]
def safe(a,x,y,w,h):return a[0]>=x and a[1]>=y and a[2]<=w and a[3]<=h

class Sheet:
    def __init__(self,k,political):
        self.k=k;self.pol=political
        self.id,self.title,self.sub,self.accent,self.rule=BLATT[k]
        self.reg,self.cells,self.sites,self.routes=load(k)
        self.land=LAND[k];x,X,y,Y=self.land.GetEnvelope()
        for rock in SRC['rocks'].get('d').split('Z'):
            if not rock:continue
            pts=xy(rock)
            if min(INSEL,key=lambda u:distance(pts[0],u))[3]!=k:continue
            for i,j in pts:x,X,y,Y=min(x,i),max(X,i),min(y,j),max(Y,j)
        self.s={'ash':3.3,'vale':3.6,'dusk':3.75,'cael':3.55,'fang':3.5,'sued':3.8,'nord':3.25}[k]
        self.mw=int((X-x)*self.s)+280
        self.mh=max(int((Y-y)*self.s)+252,1550,len(self.reg)*67+680)
        self.w=self.mw+498;self.h=self.mh+194
        self.dx=self.mw/2+29-(X+x)*self.s/2
        self.dy=self.mh/2+160-(Y+y)*self.s/2
        self.transform=f'translate({self.dx},{self.dy}) scale({self.s})'
        self.bounds=(53,180,self.mw+8,self.h-60)
        self.focus=boundary(self.land)
        self.defs=definition()+f'<clipPath id="window">{rect(29,154,self.mw,self.mh,"white")}</clipPath><clipPath id="land">{draw(self.focus,"white")}</clipPath>'
        self.block=[];self.results=[];self.notes=[];self.rng=random.Random(222+list(BLATT).index(k))
        self.own='seat' if k in ('fang','ash') else 'throne'
    def xy(self,p):return p[0]*self.s+self.dx,p[1]*self.s+self.dy
    def inrange(self,p):
        x,y=self.xy(p);return -60<x<self.mw+120 and 90<y<self.h+50
    def group(self,content,attr=''):return f'<g transform="{self.transform}" {attr}>'+content+'</g>'
    def land_art(self):
        rand=self.rng
        s=self.s
        # Faint graticule and soundings behind the local plate.
        base=rect(0,0,self.w,self.h,'url(#tief)')
        for i in range(-self.h,self.w,125):
            for d in [-1,1]:
                base+=draw(f'M{i} 0l{d*self.h} {self.h}','none','#efe6ae',.8,'opacity=".12"')
        for j in range(1600):
            x=rand.randint(0,self.mw);y=rand.randint(140,self.h)
            base+=draw(f'M{x} {y}q5 3 12 -2q6 4 14 0','none','#e3ffff',1,'opacity=".17"')
        ctx='';geo='';lines='';art='';labels=[]
        for k,shape in LAND.items():
            if k==self.k:continue
            if not any(self.inrange(p) for p in shape.GetGeometryRef(0).GetPoints()):continue
            ctx+=draw(boundary(shape),'#486668','#99ac99',.7)
        # Named offshore groups, never political territories.
        groups={}
        for rock in SRC['rocks'].get('d').split('Z'):
            if not rock:continue
            pts=xy(rock)
            if not self.inrange(pts[0]):continue
            owner=min(INSEL,key=lambda u:distance(pts[0],u))
            ctx+=draw(patha(pts)+"Z",'#cfbf80' if owner[3]==self.k else '#5d8179','#c9dfcb',.6)
            if owner[3]==self.k:groups[owner[2]]=owner[:2]
        for name,p in groups.items():
            if self.inrange(p):labels.append((p,name,'B'))
        ctx+=draw(self.focus,'#e1c384','#8fd6cb',7)+draw(self.focus,'none','#15343a',4)
        for i,(p,bio,n,name,habitat,custom) in enumerate(self.reg):
            area=self.cells[i];d=boundary(area)
            colour=POL[n-1] if self.pol else TONES[bio]
            geo+=draw(d,colour,colour,.38,f'id="{self.k}-{i+1:02d}" data-name="{html.escape(name)}" data-space="{n}"')
            lines+=draw(d,'none','#5e3d2c',.48,'stroke-dasharray="2.3 1.6" opacity=".69"')
            labels.append((p,name,'A'))
        if self.pol:
            for i in range(1,5):
                group=[c for c,r in zip(self.cells,self.reg) if r[2]==i]
                merged=group[0].Clone()
                for c in group[1:]:merged=merged.Union(c)
                lines+=draw(boundary(merged),'none','#ffedb9',1.8)+draw(boundary(merged),'none','#713e29',.84)
        # Freely placed hachures and named woods, wetlands and escarpments.
        def grove(p,typ,r,amount):
            nonlocal art
            x,y=p
            tint='green' if typ in ('wood','pine') else 'bog' if typ=='fen' else 'shade'
            art+=f'<ellipse cx="{x}" cy="{y}" rx="{r*1.65}" ry="{r}" fill="url(#{tint})" opacity=".77"/>'
            points=[]
            for _ in range(amount):
                a=rand.random()*math.tau;t=rand.random()**.5
                i=x+math.cos(a)*r*t;j=y+math.sin(a)*r*t*.62
                if typ in ['wood','pine']:sym=rand.choice(['pine1','pine0','leaf0'] if typ=='pine' else ['leaf0','leaf0','leaf2','pine1']);size=rand.uniform(.32,.68)
                elif typ in ['snow','lava','cliff']:sym=({'lava':'fire','cliff':'slate','snow':'snow'}[typ])+str(rand.randint(0,4));size=rand.uniform(.3,.71)
                else:sym='fen' if typ=='fen' else 'hill';size=rand.uniform(.34,.75)
                points.append((j,i,sym,size))
            for j,i,sym,size in sorted(points):art+=use(sym,i,j,size)
        for p,bio,*_ in self.reg:
            for _ in range(3):
                center=(p[0]+rand.uniform(-36,36),p[1]+rand.uniform(-32,32))
                grove(center,bio,rand.randrange(15,32),22 if bio in ('pine','wood') else 6)
        for n,(p,t) in self.sites.items():
            if t=='F':grove(p,'pine' if self.k in ('nord','dusk') else 'wood',27,51)
            if t=='H':
                biome=next(r[1] for c,r in zip(self.cells,self.reg) if c.Intersects(point(p)))
                grove(p,biome,22,10)
        for key in ['lowland','woods','relief']:
            for mark in SRC[key]:
                nums=re.findall(r'-?[\d.]+',mark.get('transform',''))
                if len(nums)<3 or not mark.tag.endswith('use'):continue
                x,y,z=map(float,nums[:3])
                if not self.inrange((x,y)):continue
                ident=mark.get('{http://www.w3.org/1999/xlink}href')[1:]
                art+=use(ident,x,y,z*(.84 if key=='relief' else .75))
        geo+='<g clip-path="url(#land)" opacity="'+('.17' if self.pol else '.92')+'">'+art+'</g>'+lines
        return base+self.group(ctx),geo,labels

    def network(self):
        labels=[];water='';roads=''
        for id,way in RIVERS.items():
            cut=way.Intersection(self.land)
            if not any(g.Length()>=.01 for g in parts(cut,'LINESTRING')):continue
            w=GEOM['rivers'][id][0]*.44+.4
            d=patha(way.GetPoints())
            water+=draw(d,'none','#145676',w+.42)+draw(d,'none','#429dab',w*.61)
            if cut.Length()>12:
                p=max(list(cut) if cut.GetGeometryName()=='MULTILINESTRING' else [cut],key=lambda q:q.Length())
                labels.append((coords(p.Value(.51*p.Length())),STROM[id],'W'))
        for id,g in LAKES.items():
            if not self.land.Intersects(g):continue
            water+=draw(boundary(g),'url(#lake)','#e7eec5',1.25)+draw(boundary(g),'none','#0d5367',.75)
            labels.append((coords(g.PointOnSurface()),SEE[id],'L'))
        # Paths listed by name, draw through fixed bends and real border vertices.
        for typ,name,chain in self.routes:
            d=patha(positions(chain,self.sites))
            road=typ=='T'
            roads+=draw(d,'none','#fff1c0',3.3 if road else 2,'opacity=".94"')
            roads+=draw(d,'none','#903419' if road else '#5c3622',1.7 if road else 1.15,
                        f'data-name="{html.escape(name)}"'+('' if road else ' stroke-dasharray="3 2"'))
        return '<g clip-path="url(#land)">'+water+'</g>'+roads,labels
    def mark(self,n,t,p):
        if t not in ICON:return ''
        x,y=self.xy(p)
        w={'K':24,'C':16,'D':15,'R':13,'V':9,'G':15}[t]
        self.block.append(box(x,y,w*2+5,w*2+5))
        return use(self.own if t=='K' else ICON[t],x,y,1,f'data-name="{html.escape(n)}"')
    def lettering(self,p,n,typ):
        z,colour,r,ital,bold,sp={
          'K':(36,'#591e18',27,0,1,.6),'C':(29,'#341d17',17,0,1,.25),
          'V':(23,'#311f16',12,0,1,.2),'G':(23,'#193d4a',19,0,1,.25),
          'D':(24,'#491a42',18,0,1,0),'R':(23,'#6b3021',16,1,1,0),
          'F':(23,'#113a27',0,1,1,.45),'H':(23,'#43341c',0,1,1,.5),
          'A':(28,'#302817',0,0,1,2.1),'B':(22,'#1b3d4b',0,1,1,1.1),
          'L':(22,'#083d5a',0,1,1,.25),'W':(21,'#064263',0,1,1,.2)
        }[typ]
        if typ=='A':
            i=[a[3] for a in self.reg].index(n)
            n=n.upper()
        x,y=self.xy(p)
        for shrink in [0,2,4]:
            size=z-shrink
            w=width(n,size,bold,ital,sp)+14+(39 if typ=='A' else 0)
            h=size+10
            if r:
                trials=[(0,-r-h/2),(0,r+h/2),(w/2+r,0),(-w/2-r,0)]
                trials+=[(dx*w*.43,dy*(r+h/2)) for dx in (1,-1) for dy in (-1,1)]
            else:trials=[(0,0)]
            for step in range(1,21):
                for i0 in range(12):
                    angle=i0*math.pi/6
                    off=step*9
                    trials.append(((off+(w*.5+r if r else 0))*math.cos(angle),(off+(h*.5+r if r else 0))*math.sin(angle)))
            for dx,dy in trials:
                X=x+dx;Y=y+dy
                a=box(X,Y,w,h)
                if not safe(a,*self.bounds) or any(overlap(a,b) for b in self.block):continue
                if typ=='A' and not self.cells[i].Contains(point(((X-self.dx)/self.s,(Y-self.dy)/self.s))):continue
                self.block.append(a)
                out=''
                if r:
                    ex=min(max(a[0]+4,x),a[2]-4);ey=min(max(a[1]+4,y),a[3]-4)
                    if distance((ex,ey),(x,y))>r+11:
                        link=patha([(x,y),(ex,ey)])
                        self.notes.append(draw(link,'none',MILK,4)+draw(link,'none',colour,1.65))
                if typ=='A':
                    cx=a[0]+20
                    out+=circle(cx,Y-1,16,INK,GOLD,2)+label(cx,Y+5,str(i+1),19,MILK,700)
                    X+=19
                if typ=='G':
                    neighbor=next(k for k in PASS[n][:2] if k!=self.k)
                    self.results.append((n,BLATT[neighbor][1]))
                if abs(dx)>135 or abs(dy)>85:print('Prüfen',self.k,n,round(dx),round(dy))
                return out+label(X,Y+size*.3,n,size,colour,700,sp,'middle',MILK,5.1 if typ in 'ACK' else 4.1,'italic' if ital else 'normal')
        raise ValueError((self.k,typ,n))
    def frame(self):
        w,h=self.w,self.h;cx=w-237;xx=cx-196
        body=rect(9,9,w-18,h-18,'none',f'stroke="{GOLD}" stroke-width="2"')+rect(18,18,w-36,h-36,'none',f'stroke="{GOLD}"')
        body+=rect(27,152,self.mw+4,self.mh+4,'none',f'stroke="{GOLD}" stroke-width="4"')
        for x,y,a in [(29,154,0),(self.mw+29,154,90),(self.mw+29,h-40,180),(29,h-40,270)]:
            art=draw('M0 94V0H94Q20 14 0 94Z',DARK,GOLD,2)+draw('M10 58V10H58Q24 16 10 58Z',GOLD)
            body+=f'<g transform="translate({x} {y}) rotate({a})">{art}</g>'
        num=list(BLATT).index(self.k)+1
        body+=use('north',102,91,1.08)+label(183,62,'AVERETH    /    ATLAS   II',23,GOLD,400,4,'start')
        body+=label(180,123,self.title,58,'url(#brass)',700,1.9,'start')
        body+=label(self.mw-6,66,self.sub,28,MILK,400,.5,'end',style='italic')
        unit=50*self.s/GEOM['kmPerUnit']
        body+=label(self.mw-22-2*unit,116,'100 km',23,GOLD,400,.5,'end')
        body+=rect(self.mw-6-2*unit,104,unit,10,GOLD)+rect(self.mw-6-unit,104,unit,10,MILK)
        body+=label(cx,64,f'AUTORENKARTE    ·    0{num}',21,GOLD,400,3.8)
        body+=label(cx,113,'Politische Ansicht' if self.pol else 'Geografische Ansicht',34,MILK,700)
        def rule(y):
            return draw(f'M{xx} {y}h172m48 0h172','none',GOLD,1.3)+f'<g transform="translate({cx} {y})">'+draw(star(14,4),GOLD)+'</g>'
        body+=rule(154)
        # locator in the exact outline of the accepted continent
        mini=''
        for k,g in LAND.items():
            simple=g.SimplifyPreserveTopology(3)
            mini+=draw(boundary(simple),'#f7cd73' if k==self.k else '#496c70',INK,5)
        body+=f'<g transform="translate({cx-198} 169) scale(.22)">{mini}</g>'
        body+=rule(445)
        step=(h-455-392)/len(self.reg)
        for i,(p,bio,n,name,habitat,custom) in enumerate(self.reg):
            cy=round(462+step*(i+.48))
            body+=circle(xx+18,cy,17,POL[n-1] if self.pol else TONES[bio],MILK,1.1)+label(xx+18,cy+6,str(i+1),20,INK,700)
            body+=label(xx+53,cy-3,name,26,MILK,700,.25,'start')
            body+=label(xx+53,cy+22,self.rule[n-1] if self.pol else habitat,21,'#b7d7cc',400,.1,'start')
        body+=rule(h-373)
        alt='Einflussräume' if self.pol else 'Lebensräume'
        body+=label(cx,h-328,'FARBEN   ·   '+alt.upper(),20,GOLD,700,2)
        for i,(sym,txt) in enumerate([(self.own,'Sitz'),('city','Stadt'),('village','Dorf'),('gate','Übergang'),('vault','Dungeon'),('ruin','Ruine'),('T','Handelsweg'),('W','Pfad')]):
            if self.pol and i in (4,5):continue
            x=xx+17+(i%2)*210;y=h-276+int(i/2)*50
            if i==0 and self.k in ('sued','nord'):txt='Kein Sitz';sym=None
            if sym in ('W','T'):
                body+=draw(f'M{x-16} {y}h32','none',MILK,6)+draw(f'M{x-16} {y}h32','none','#973823',3,'stroke-dasharray="6 4"' if sym=='W' else '')
            elif sym:body+=use(sym,x,y,.81)
            else:body+=draw(f'M{x-9} {y}h18','none',GOLD,2)
            body+=label(x+32,y+7,txt,23,MILK,400,.15,'start')
        if self.pol:
            body+=label(cx,h-167,'Ortsdetails im Geografieblatt',22,GOLD,400,.2,style='italic')
        body+=rule(h-82)+label(cx,h-40,'NORDEN OBEN    ·    ENTWURF',17,GOLD,400,2)
        return body
    def render(self):
        base,land,names=self.land_art()
        network,water=self.network()
        points=[(p,n,k) for n,(p,k) in self.sites.items() if not self.pol or k not in 'RDHF']
        if self.pol:water=[r for r in water if r[-1]=='L' or r[1] in ('Greywater','Crownwash','Alder','Mereflow','Oathwater','Mossbraid')]
        icons=''.join(self.mark(n,t,p) for p,n,t in points)
        order='KCGVDALRFHWB'
        words='\n'.join(self.lettering(*row) for row in sorted(names+points+water,key=lambda x:order.index(x[2])))
        title=self.title+(' · Politische Ansicht' if self.pol else ' · Geografische Ansicht')
        body=layer('ground','Meer und Nachbarn',rect(0,0,self.w,self.h,DARK)+f'<g clip-path="url(#window)">{base}</g>')
        body+=layer('regions','Landschaften und Relief',self.group(land))
        body+=layer('papier','Papier',rect(0,0,self.w,self.h,'url(#grain)','opacity=".53"'))
        body+=layer('streams','Gewässer und Wege',self.group(network+draw(self.focus,'none',INK,2.4)+draw(self.focus,'none',GOLD,1.1)))
        body+=layer('markers','Orte',''.join(self.notes)+icons)
        body+=layer('lettering','Beschriftung',words)
        body+=layer('key','Kartenrand und Register',self.frame())
        svg=f'<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" xmlns:inkscape="http://www.inkscape.org/namespaces/inkscape" width="{self.w}" height="{self.h}" viewBox="0 0 {self.w} {self.h}" {STYLE} stroke-linejoin="round" stroke-linecap="round"><title>{title}</title><defs>\n{self.defs}</defs>\n{body}</svg>\n'
        ET.fromstring(svg.encode())
        dest=ROOT/'karten'/(self.k+('_politik' if self.pol else '_geo')+'.svg')
        dest.write_text(svg)
        print(dest.name, self.w,self.h,len(self.reg),len(points),'Orts- und Geländebeschriftungen')
if __name__=='__main__':
    for code in sys.argv[1:] or BLATT:
        for pol in (False,True):Sheet(code,pol).render()
