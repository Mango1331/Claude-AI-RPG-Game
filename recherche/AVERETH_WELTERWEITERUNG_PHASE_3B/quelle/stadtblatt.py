"""Setzt Blattskizzen in editierbare Ebenen um. Keine Laufzeitdaten."""
from motive import *
from orte import ORTE
from functools import lru_cache
from bestand import BLATT
@lru_cache(None)
def land(k):return load(k)
def region(k,n):
    r,c,s,w=land(k)
    return next(row[3] for row,cell in zip(r,c) if cell.Intersects(point(s[n][0])))
COLOR={
'vale':('c4bf76 b3b866 dbb66d','45706b 3f9090 325767','1 2 4 5','0 0 1 1 2 4'),
'cael':('757e87 9aaf87 e4d99f','132b53 21769b 54babe','0 3 4','3 3 4 4 4 5'),
'dusk':('96926a 858064 cbaa75','1d3946 355b61 284756','fir0 fir2 4','2 3 3 3 2 0'),
'ash':('473541 8b5343 cf8d4e','20414b 468586 69ae9a','5 fir1','0 1 2'),
'fang':('233c3c 315743 9e9b4e','143349 23858c 387672','0 1 3 4 4','4 2'),
'nord':('8496a1 e4e4cc a6c6d1','263755 537793 9edee3','fir0 fir2','2 2 0 3'),
'sued':('a5a971 e0bd76 f1d399','205769 42938b 56bbb0','1 5 3','0 5 5 1 4')}
def sheet(id,plan,k):
    b=Page(id,'umland','plan' if plan else 'bild')
    b.r=Random(sum(ord(j)*i for i,j in enumerate(id.split('_')[0])))
    for label,colors in zip(('land','water'),COLOR[k][:2]):
        b.defs=re.sub('<linearGradient id="'+label+'".*?</linearGradient>',grad(label,[('#'+c,1) for c in colors.split()]),b.defs)
    return b
def finish(b,k,reg,e,name,sub,note,foot,quote=('„Wer hier wartet,','hat schon eine Geschichte.“')):
    b.edge(e,name,sub,note,foot)
    b.body[-2]=(b.body[-2].replace('DUSKREACH',BLATT[k][1].upper()).replace('ASCHBRÜCKENMARK',reg.upper())
                .replace('„Leg die Hand auf das Holz,',quote[0]).replace('wenn du heimkommst.“',quote[1])
                .replace('„Halt dich an die weißen Steine,',quote[0]).replace('bis die Straße grün wird.“',quote[1]))
    b.save(name+' · '+note)
def tree(r,k):return r.choice(COLOR[k][2].split()).rjust(4,'#').replace('###','oak')
def bg(b,k):
    r=b.r
    a=rect(0,0,1500,1100,'url(#paper)' if b.plan else 'url(#land)')
    for _ in range(270):
        a+=oval(r.randint(0,1500),r.randint(0,1100),r.randint(47,230),r.randint(16,87),r.choice(['url(#shade)','url(#fog)']),'none',1,fade(.29))
    for _ in range(1700):
        x,y=r.randint(0,1500),r.randint(0,1100)
        a+=path(f'M{x} {y}l-4 -5 5 4 3 -8 2 8 6 -4','#594f2e' if _%3 else LIGHT,'none',1,fade(.28))
    return a
def make(id,plan=False):
    data=ORTE[id];k=data['k'];n=data['n'];reg=region(k,n)
    b=sheet(id+('_plan' if plan else ''),plan,k);b.city=True;r=b.r
    walls,ground,water,ways,marks=map(data.get,('wall','ground','water','ways','marks'))
    def closed(P):return P+[P[0]]
    def wet(p,d=0):return any((not w and inside(p,closed(L))) or near(p,L)<w*.5+d for w,L in water)
    def built(p):return any(inside(p,closed(L)) for L in ground)
    def street(p,d):return any(near(p,L)<d for L in ways)
    def clear(p,d):return all(dist(p,(x,y))>d+(62 if art in ('throne','crown','palace','temple','academy','arena') else 24) for x,y,art,*_ in marks)
    def wall(p,d):return any(near(p,L)<d for L in walls)
    a=bg(b,k)
    if k=='vale':
        for x,y in [(153,915),(356,1035),(1403,947),(937,1056),(1418,155),(445,72),(1112,64),(70,710)]:
            if wet((x,y),50) or built((x,y)):continue
            for i,c in enumerate(['#c79240','#868540','#b96532']):
                a+=tr(x,y,rect(i*53-80,-54,51,108,c,INK,1)+join(rect(j+i*53-80,-52,2,104,GOLD) for j in range(4,51,6)),1,.018*x)
    if k=='ash':
        for i in range(8):
            b.defs+=sym('crag'+str(i),umland.peak(r,False,i).replace('#634933','#362638').replace('#bd8d5b','#75483f').replace('#f7d893','#ea9054'))
        for i in range(11):
            a+=oval(735,530,401+40*i,272+32*i,'none','#372330',5,fade(.38))
        for y,x in sorted((r.randrange(1100),r.randrange(1500)) for i in range(650)):
            if not (built((x,y)) or street((x,y),45) or wet((x,y),26)):a+=use('crag'+str(x%8),x,y,r.uniform(.5,1.58))
    if k=='sued':
        for x0,y0,an in [(344,886,-12),(1166,769,14),(740,1007,5)]:
            a+=tr(x0,y0,join(rect(i*51-103,j*40-78,48,38,r.choice(['#80b7ae','#f3e5b7','#d78c75','#9ecab7']),INK,1.3) for i in range(5) for j in range(4)),1,an)
    for L in ground:
        a+=poly(L,('#f4e3ba' if plan else {'ash':'#ad6a48','fang':'#818040','nord':'#b8bbae','cael':'#cabe9d'}.get(k,'#cea770')),'#473820',1.5,fade(.8))
    b.layer('Hang, Flur und Baugrund',a)
    a=''
    if k=='fang':
        for w,L in water:
            for j in range(3):
                new=[L[0]]
                for P,Q in zip(L,L[1:]):new.extend([at(P,Q,.2),at(P,Q,.8)])
                L[:]=new+[L[-1]]
    for extra,c in [(14,'#5e4930'),(10,'#edd399'),(4,'#224659'),(0,'url(#water)')]:
        for w,L in water:a+=wire(L,c,w+extra) if w else poly(L,c,c,extra)
    for _ in range(4200):
        p=r.randrange(1500),r.randrange(1100)
        if wet(p,-10):a+=use('wake'+str(_%4),*p,r.uniform(.5,1))
    if id=='glassmere':
        for _ in range(19):
            x,y=r.randrange(49,606),r.randrange(250,1083)
            if wet((x,y),-40):a+=tr(x,y,vessel(),r.uniform(.45,.99),r.randint(-65,75))
    b.layer('Ufer und Strömung',a)
    a='';wood=[]
    for j in range({'fang':165,'sued':21}.get(k,80)):
        cx,cy=r.randint(0,1500),r.randint(0,1100)
        for i in range(36):
            x,y=r.gauss(cx,53),r.gauss(cy,48);p=x,y
            if k=='sued' and y>666:continue
            if (built(p) and (k!='fang' or r.random()<.54)) or wet(p,9) or street(p,24) or wall(p,13) or not clear(p,17):continue
            t=tree(r,k);s=r.uniform(.48,1.31)*(1.8 if k=='fang' else .65 if k=='ash' else 1)
            wood.append((y,x,s,t))
    if id=='alderwatch':
        for i in range(5):
            for j in range(12):wood.append((250+j*21,1340+i*32+4*j,.78,'oak1'))
    a+=join(use('planTree' if plan else t,x,y,s) for y,x,s,t in sorted(wood) if not street((x,y),18) and not wet((x,y),9))
    b.layer('Baumgruppen und Haine',a)
    a=''
    flood=raum.ogr.Geometry(raum.ogr.wkbGeometryCollection)
    for w,L in water:flood.AddGeometry(line(L).Buffer(w*.5+7) if w else raum.polygon(L))
    for j,L in enumerate(ways):
        w=24 if j<2 else 13
        for c,h in [(INK,5),('#9a6840',3),('#ffefbd' if plan else '#e9c68a',0)]:
            a+=wire(L,c,w+h)
        for arm in parts(line(L).Intersection(flood),'LINESTRING'):
            for col,h,att in [(INK,3,''),('#c58e50',0,''),('#724024',-1,'stroke-dasharray="1.7 5"')]:
                a+=wire(arm.GetPoints(),col,w+h,att)
        if k in ('fang','ash','nord'):a+=wire(L,INK,w-4,'stroke-dasharray="1.6 6" opacity=".71"')
    for x,y,m,*_ in marks:
        if m not in ('pier','wheel','root','tree','pod','crown','stone'):
            a+=oval(x,y,75 if m in ('market','arena','throne') else 46,42 if m=='market' else 28,'#edcd93' if k!='ash' else '#794537',INK,1,fade(.93))
    b.layer('Straßen und Stege',a)
    a=''
    cuts=raum.ogr.Geometry(raum.ogr.wkbMultiLineString)
    for L in ways:cuts.AddGeometry(line(L))
    for outline in walls:
        sections=line(outline).Difference(cuts.Buffer(19)).Difference(flood)
        for part in parts(sections,'LINESTRING'):
            L=part.GetPoints()
            if part.Length()<19:continue
            for i,c,w in [(4,'#443738',21),(-5,'#957365',19),(-14,INK,19),(-14,'#e6cfa1',14)]:
                a+=wire([(x,y+i*(not plan)) for x,y in L],c,w)
            a+=wire([(x,y-14*(not plan)) for x,y in L],'#70534a',8,'stroke-dasharray="4 6"')
            for p,q in zip(L,L[1:]):
                count=ceil(dist(p,q)/114)
                for i in range(count):
                    x,y=at(p,q,i/count)
                    if not wet((x,y),8):a+=tower(x,y,14,39,3,plan,i==0)
    b.layer('Mauern',a)
    lots=[];palette=list(map(int,COLOR[k][3].split()))
    for j,L in enumerate(ways):
        for P,Q in zip(L,L[1:]):
            angle=atan2(Q[1]-P[1],Q[0]-P[0]);length=dist(P,Q)
            for v in [-1,1]:
                h=15
                while h<length:
                    w=r.randint(22,42);depth=r.randint(15,26);d=(r.uniform(30,40) if j<2 else r.uniform(25,34))*v
                    X,Y=at(P,Q,h/length);x=X-d*sin(angle);y=Y+d*cos(angle)
                    p=x,y;h+=w+r.uniform(2,12)
                    if not built(p) or wet(p,20) or wall(p,22) or street(p,22) or not clear(p,31) or any(dist(p,(l[1],l[0]))<(58 if k in ('ash','fang') else 31) for l in lots):continue
                    lots.append((y,x,w,depth,angle,r.choice(palette),r.randint(11,24)))
    for i in range(1660):
        p=x,y=r.randrange(1500),r.randrange(1100)
        if built(p) and not (wet(p,14) or wall(p,17) or street(p,21) or not clear(p,32) or any(dist(p,(l[1],l[0]))<(64 if k in ('ash','fang') else 32) for l in lots)):
            lots.append((y,x,r.randrange(19,31),r.randrange(15,21),r.uniform(-.45,.45),r.choice(palette),r.randrange(11,20)))
    shapes=[]
    for i,(y,x,w,h,ang,c,z) in enumerate(sorted(lots)):
        if k=='ash':art=tr(x,y,basalt() if i%4 else kiln(),r.uniform(.55,.92))
        elif k=='fang':art=tr(x,y,nest() if i%3 else symbol('root',False),r.uniform(.52,.91))
        elif k=='cael' and i%8==4:art=tr(x,y,dome(plan),.43)
        elif id=='rookfair' and i%3:art=tr(x,y,symbol('tent',False),.56)
        elif i%9==6:art=use('planTree' if plan else tree(r,k),x,y,r.uniform(.7,1.32))
        else:art=roof(x,y,w,h,ang,c,z,plan)
        shapes.append((y,art))
    b.layer('Wohn- und Arbeitsformen',join(s for _,s in shapes))
    a='';e=[];pins=''
    for i,(x,y,m,name,detail) in enumerate(marks,1):
        art=symbol(m,plan);assert art,m
        a+=tr(x,y,art,1,180 if m=='pier' and id=='crownheart' else 0)
        e.append((str(i),name,detail,kind(m)))
        pins+=badge(x+(-36 if not plan else 0),y+(10 if not plan else 0),str(i),kind(m),17)
    if k=='ash':
        for x,y,z in ([(475,181,1),(569,202,.49),(390,134,.61),(1072,887,.45)] if id=='cinder' else [(1183,355,.5)]):
            a+=tr(x,y,path('M0 0Q-32 -52 -94 -41Q-63 -20 -74 -7Q-44 -16 -47 5Q-36 -1 -26 18L-3 9Q-19 33 11 50Q-12 21 6 13L37 19Q30 2 50 6Q42 -8 78 -5Q60 -30 105 -37Q42 -46 9 -3L5 -25 0 -29Z','#312130',GOLD,1)+path('M-6 2Q-22 -26 -73 -34L-25 -5 -44 -9Z M12 2L79 -31 36 -19Z','#b96334'),z,-19)
    b.layer('Charakterbauten',a)
    a=rose(102,131)
    for x,y,s in data['labels']:
        if s[0] in '~>':a+=text(x,y,s[1:],22 if s[0]=='~' else 19,DARK,700,sp=1.4,halo=LIGHT,hw=4,ital=s[0]=='~')
        else:a+=text(x,y,s,22,LIGHT,700,sp=2.1,halo=DARK,hw=5)
    b.layer('Quartiere und Richtungen',a)
    b.layer('Orientierung',pins)
    note='Grundriss' if plan else {'ash':'Feuerterrassen','fang':'Wipfelschau'}.get(k,'Vogelschau')
    foot=['Orte und Dienste' if plan else 'Ein Leben in '+n,'Norden oben   ·   Lage schematisch',{'ash':'Die Höhenstaffelung deutet verschiedene Körpergrößen und Wärmeplätze an.','fang':'Laufäste, Wurzeln und Flugplätze überlagern sich in der Höhe.'}.get(k,'Straßen und Höfe verbinden die Viertel. Am Rand sind Fernrichtungen angedeutet.')]
    finish(b,k,reg,e,n,data['t'],note,foot,data.get('quote',('','')))
if __name__=='__main__':
    for id in sys.argv[1:] or ORTE:
        make(id)
        if id in ('alderwatch','glassmere'):make(id,True)
