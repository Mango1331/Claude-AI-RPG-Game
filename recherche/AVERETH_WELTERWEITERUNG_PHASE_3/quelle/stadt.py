"""Ashbridge am Greywater. Freie Zeicheneinheiten, Nordrichtung oben."""
from werk import *
WEST=[(107,531),(166,336),(285,220),(428,148),(555,179),(643,345),(689,477),(690,596),(658,783),(575,912),(381,925),(236,835),(142,709),(107,531)]
EAST=[(810,507),(955,425),(1148,375),(1283,412),(1401,548),(1362,747),(1281,880),(1105,963),(925,902),(821,792),(810,584),(810,507)]
RIVER=[(420,-160),(540,0),(615,148),(662,251),(716,352),(750,540),(750,621),(731,785),(664,961),(621,1095),(574,1300)]
BECK=[(1650,26),(1456,171),(1308,268),(1100,310),(920,391),(750,540)]
ROADS=[
(33,[(-60,614),(107,531),(252,518),(402,563),(537,528),(665,540),(750,540),(847,540),(997,556),(1165,538),(1280,569),(1401,548),(1570,488)]),
(29,[(90,-180),(190,64),(285,220),(313,329),(393,422),(402,563),(419,684),(375,793),(236,835),(100,970),(-50,1215)]),
(29,[(997,556),(1058,642),(1132,728),(1201,784),(1281,880),(1467,1058),(1600,1255)]),
(20,[(1165,538),(1171,435),(1180,293),(1254,162),(1452,-115)]),
(21,[(166,336),(272,403),(393,422),(507,396),(592,348),(620,282),(798,88),(951,-159)]),
(18,[(273,230),(407,277),(525,255),(575,248)]),
(16,[(222,526),(272,403),(313,329),(407,277),(428,148)]),
(18,[(518,249),(507,396),(537,528),(548,663),(509,803),(575,912)]),
(16,[(143,708),(278,646),(402,563)]),
(18,[(166,336),(196,436),(222,526),(278,646),(302,738),(236,835)]),
(19,[(302,738),(419,684),(548,663),(639,704)]),
(15,[(374,793),(509,803),(612,840)]),
(14,[(393,422),(463,480),(537,528),(593,440),(646,429)]),
(15,[(1200,784),(1061,826),(948,752),(847,755),(759,749),(612,751),(548,663)]),
(17,[(955,425),(997,556),(948,752),(925,902)]),
(15,[(1058,642),(1165,538),(1256,458)]),
(17,[(1280,569),(1231,682),(1201,784),(1237,879)]),
(15,[(1061,826),(1105,963)]),
(14,[(1129,730),(1231,682),(1349,647)]),
(13,[(870,586),(1002,617),(940,665),(879,655),(847,755)]),
(13,[(851,788),(937,872),(1059,860),(1201,784)]),
(12,[(252,518),(310,554),(329,610),(349,718)]),
(14,[(419,684),(474,622),(585,614),(651,620)]),
(12,[(237,836),(282,813),(374,793),(395,903)])]
# Kleinere Plätze geben den Gassen Raum. Häuser sind Illustration.
PLAZA=[(403,555,78,60),(308,328,47,38),(1010,556,58,43),(548,668,45,38),(1198,782,48,38),(379,795,39,35)]
# Nummer, Name, Legendentext, Farbe, Mittelpunkt, Bautyp, Sichtbarkeit
PLACES=[
('1','Ash Bridge','Steinbogen & schwarzer Balken','h',750,540,'beam','start'),
('2','Crown Toll','Kronzoll am Brückenkopf','h',645,494,'toll','start'),
('3','Adventurers’ Guild','Halle & Buch von Mossback','g',965,493,'guild','start'),
('4','Bell Market','Brot, Vieh & Mittagsglocke','h',404,548,'market','start'),
('5','Copper Kettle','Schankraum & warme Betten','s',345,483,'inn','start'),
('6','Nine Names','Gedenkhain am Wachthof','g',393,225,'chapel','public'),
('7','White Ward','Siechenhaus & Kräuterhof','s',564,337,'ward','public'),
('8','Horn Exchange','Ankauf von Jagdgut','h',1094,488,'hall','public'),
('9','Flint & Bell','Schmiedehof am Osttor','h',1291,507,'forge','public'),
('10','Hide Yards','Gerberhöfe am Unterwasser','h',863,689,'vats','public'),
('11','Bone Pots','Leimsiederei & Trockenhöfe','h',908,824,'kiln','public'),
('12','Spindle Court','Waschhaus & Mietstuben','s',464,746,'homes','public'),
('13','Last Lamp','Herberge vor dem Abmarsch','s',1166,864,'inn','public'),
('14','The High Keep','Garnison & Feuerwache','g',471,301,'keep','public'),
('15','Hollow Pier','Verborgen im Brückenpfeiler','m',780,589,'hidden','secret'),
('16','Rush Stairs','Steg unter den Weiden','w',650,845,'jetty','public'),
('A','Moth & Needle','Ausgebesserte Mäntel','o',239,591,'organic','extra'),
('B','Slate Garden','Hinterhof der Lampenmacher','o',1096,764,'organic','extra'),
('C','Cinder Cellar','Lokaler Fund unter dem Hof','o',504,867,'organic','extra')]
GATES=[(107,531,'Iron Gate'),(285,220,'North Gate'),(236,835,'Dyers Gate'),(1401,548,'Quarry Gate'),(1281,880,'Kings Gate'),(1177,385,'Shepherds Gate')]
DIST=[(449,165,'BELL HEIGHTS'),(323,381,'HEARTH ROW'),(384,629,'OLD MARKET'),(382,836,'SPINDLE END'),(1117,594,'HUNTERS’ RISE'),(1186,812,'KINGSYARD'),(937,756,'LOW HIDES')]
def at(p,q,t):return (p[0]+(q[0]-p[0])*t,p[1]+(q[1]-p[1])*t)
def dist(P,Q):return hypot(P[0]-Q[0],P[1]-Q[1])
def seg(p,a,b):
    v=b[0]-a[0],b[1]-a[1]
    return dist(p,at(a,b,max(0,min(1,((p[0]-a[0])*v[0]+(p[1]-a[1])*v[1])/(v[0]**2+v[1]**2)))))
def near(p,L):return min(seg(p,a,b) for a,b in zip(L,L[1:]))
def inside(p,L):
    x,y=p
    return sum((b>y)!=(d>y) and x<(c-a)*(y-b)/(d-b)+a for (a,b),(c,d) in zip(L,L[1:]))%2
def river(p):return near(p,RIVER)<56 or near(p,BECK)<22
def lot(p):
    x,y=p
    if not any(inside(p,L) for L in (WEST,EAST)):return False
    if any(near(p,L)<23 for L in (WEST,EAST)):return False
    if any(((x-a)/w)**2+((y-b)/h)**2<1.38 for a,b,w,h in PLAZA):return False
    if any(dist(p,(a,b))<(51 if kind in ('guild','keep','ward') else 33) for _,_,_,_,a,b,kind,_ in PLACES[:14]):return False
    return True
def houses():
    # Straßenseitig zuerst bebauen, anschließend kleinere Höfe einfügen.
    r=Random(8822);a=[];lots=[]
    for w,L in ROADS:
        for i,j in zip(L,L[1:]):
            length=dist(i,j);ang=atan2(j[1]-i[1],j[0]-i[0])
            for side in (-1,1):
                off=side*(w*.5+16)
                for k in range(int(length/26)):
                    x,y=at(i,j,(k+.5)*26/length)
                    a.append((x-off*sin(ang),y+off*cos(ang),ang))
    for j in range(2600):a.append((r.randint(110,1400),r.randint(160,953),r.random()*.8-.4))
    for x,y,ang in a:
        p=(x,y);w=r.choice([20,22,25,27,30]);h=r.choice([15,17,20,22])
        if not lot(p) or any(dist(p,q[:2])<(w+q[2])*.51+1 for q in lots):continue
        if any(near(p,L)<z/2+10 for z,L in ROADS):continue
        lots.append((x,y,w,h,ang,r.choice([0,0,1,1,2,2,3,4,5]),r.randint(10,21)))
    return sorted(lots,key=lambda x:x[1])
def roof(x,y,w,h,ang,t,z,plan=False):
    # Grundriss und First werden getrennt projiziert. Sichtseiten stehen senkrecht.
    pala=[('#b04b2b','#e18a4d'),('#923920','#ce6133'),('#5c3a2a','#a46b3c'),('#45535d','#8495a0'),('#386763','#6e9990'),('#876139','#d8af58')]
    lo,hi=pala[t];v=1 if plan else .82
    def p(i,j,k=0):return (x+i*cos(ang)-j*sin(ang),y+v*(j*cos(ang)+i*sin(ang))-(0 if plan else k))
    if cos(ang)<0:ang+=pi
    b,c=w*.5,h*.5
    def box(d):return [p(i,j,d) for i,j in [(-b,-c),(b,-c),(b,c),(-b,c)]]
    floor=box(0);A,B,C,D=top=box(z)
    a=poly([(u+(4 if plan else z*.45),l+5) for u,l in floor],'#39281d','none',1,fade(.44))
    if not plan:
        a+=poly([A,B,C,floor[2],floor[3],D],'#dfb975',INK,1.3)
        J=0 if sin(ang)>0 else 1;K=3-J
        a+=poly([top[J],top[K],floor[K],floor[J]],'#936039',INK,1)
        for i in range(-int(b)+4,int(b),8):
            a+=wire([p(i,c,1),p(i,c,z)],'#754d2f',1.45)
            if i+4<b:a+=wire([p(i+3,c,4),p(i+3,c,z*.62)],'#392b22',2.4)
        a+=wire([p(-b,c,z*.7),p(b,c,z*.7)],'#80522d',1.2)
    U=p(-b+2,0,z+c*.86);V=p(b-2,0,z+c*.86)
    a+=poly(top,lo,INK,1.2)+poly([A,B,V,U],hi,INK,.8)+poly([U,V,C,D],lo,INK,1.1)
    if not plan:
        for i in [.33,.67]:a+=wire([at(U,D,i),at(V,C,i)],'#321f14',.75,fade(.45))
        a+=wire([U,V],'#efc485',1.3)
        if int(x)%4==0:a+=rect(V[0]-5,V[1]-6,4,8,'#b08155',INK,.9)
    return a
def tower(x,y,r,z,t=3,plan=False,flag=False):
    if plan:return dot(x+3,y+3,r+1,'#77482b')+dot(x,y,r,'#e1c98a',INK,1.8)+dot(x,y,r*.58,'#51676d',INK,1.1)
    Y=y-z
    a=oval(x+r*.6,y,r*1.6,.57*r,'#312719','none',1,fade(.4))+oval(x,y,r,r*.44,'#be9258',INK,1.3)
    a+=rect(x-r,Y,2*r,z,'#d7b87d')+rect(x+r*.28,Y,r*.72,z,'#996944')
    for s in (-1,1):a+=wire([(x+s*r,Y),(x+s*r,y)],INK,1.4)
    for i in range(3):a+=rect(x-r*.65+i*r*.57,Y+8,2,z*.22,INK)
    a+=oval(x,Y,r+2,r*.46,'#694829',INK,1.3)
    tip=Y-r*2.35
    a+=poly([(x-r-3,Y),(x,tip),(x+r+3,Y),(x+2,Y+r*.28)],'#395161' if t==3 else '#922e20',INK,1.5)
    a+=poly([(x-r-2,Y),(x,tip),(x,Y+r*.27)],'#78a6a6' if t==3 else '#cc6134',INK,.8)
    a+=dot(x,tip,2.4,GOLD,INK)
    if flag:a+=wire([(x,tip),(x,tip-19)],INK,1.5)+path(f'M{xy((x,tip-19))}q10 -4 23 2l-7 2 6 6q-8 -4 -22 0Z','#a7311d',INK,1)
    return a
def landmark(x,y,kind,plan):
    v=lambda a,b,w,h,t,z=22:roof(x+a,y+b,w,h,-.14,t,z,plan)
    def T(a,b,r=11,z=32,flag=False):return tower(x+a,y+b,r,z,3,plan,flag)
    if kind=='market':
        a=dot(x,y,17,'#e1c08d',INK,2)+dot(x,y,12,'#50858a',LIGHT,2)+dot(x,y,5,GOLD,INK)
        for i in range(10):
            u=x+cos(.628*i)*52;l=y+sin(.628*i)*32
            a+=tr(u,l,rect(-10,-5,20,13,'#fff0bb',INK,1)+join(rect(j,-5,3,12,'#a13e25' if i%2 else '#396773') for j in [-9,-3,3,9]),1,i*36+90)
        return a
    if kind=='guild':return v(0,0,66,34,4,36)+T(-29,4,11,45,True)+T(29,3)+v(1,12,22,24,4,24)+dot(x,y-15,7,GOLD,INK,2)+poly(star(x,y-15,6,2),INK)
    if kind=='chapel':return v(0,0,48,32,3,24)+T(0,-2,10,57)+join(rect(x+i,y+14,6,9,'#b8ab80',INK,1) for i in range(-32,33,8))
    if kind=='keep':return v(0,0,62,43,3,44)+T(6,-16,16,61,True)+T(-28,11,15,46)+T(27,8,14,39)
    if kind=='toll':return v(0,0,36,26,0)+T(16,6,9,26,True)
    if kind=='ward':return v(0,0,65,21,5)+v(0,16,22,28,5)+T(15,-3,8,29)
    if kind in ('kiln','forge'):
        a=v(0,0,52,32,2)
        for j in [-15,8]:
            a+=rect(x+j,y-(15 if plan else 44),10,16 if plan else 39,'#a55d3f',INK,1.3)+oval(x+j+5,y-(15 if plan else 44),6,3,INK,'#dab379',1.8)
            if not plan:
                for i in range(7):a+=oval(x+j+5+1.6*i*i,y-48-7*i,5+i*2,8+i,'#f9ebce','none',1,fade(.44-.05*i))
        return a
    if kind=='vats':return v(7,-14,44,19,1)+join(oval(x+i,y+j,7,5,'#733822','#dfaf63',2) for i in [-18,0,18] for j in [3,16])
    if kind=='homes':return v(-16,0,26,29,1)+v(15,0,26,30,1)+v(1,15,50,16,0)
    if kind in ('inn','hall'):return v(-8,-4,52,30,1,25)+v(15,8,27,27,0)+T(-23,6,8,24)
    return ''
def draw_wall(L,b):
    # Teilstücke an den Toren offen halten
    a='';t='';plan=b.plan
    for p,q in zip(L,L[1:]):
        if min(p[0],q[0])>=640 and max(p[0],q[0])<=860:continue
        P=(p[0],b.y(p[1]));Q=(q[0],b.y(q[1]))
        if not plan:
            a+=wire([(P[0]+7,P[1]+6),(Q[0]+7,Q[1]+6)],'#67442b',20,fade(.44))
        for d,c,w in ([(0,INK,17),(0,'#705a42',13),(0,'#c7af84',7)] if plan else [(0,INK,16),(0,'#79543a',13),(-9,INK,16),(-9,'#a78559',13),(-16,INK,15),(-16,'#e2cb98',11)]):
            a+=wire([(P[0],P[1]+d),(Q[0],Q[1]+d)],c,w)
        if not plan:
            a+=wire([(P[0],P[1]-16),(Q[0],Q[1]-16)],'#7e6043',7,'stroke-dasharray="4 7"')
        for i in range(ceil(dist(p,q)/122)):
            x,y=at(P,Q,i/ceil(dist(p,q)/122))
            if min(dist((x,y),(j,b.y(k))) for j,k,n in GATES)>29:t+=tower(x,y,12,27,3,plan)
    return a+t
def layout(b):
    r=b.r;plan=b.plan
    base=rect(0,0,1500,1100,'url(#paper)' if plan else 'url(#land)')
    for _ in range(130):
        base+=oval(r.randint(0,1500),r.randint(0,1100),r.randint(35,230),r.randint(30,75),'url(#fog)' if r.random()>.5 else 'url(#shade)','none',1,fade(.37))
    for x,y in [(15,353),(235,976),(311,1059),(1126,1037),(1341,100),(401,-27),(81,134),(1220,214),(518,1029),(1412,828)]:
        for i in range(4):
            c=r.choice(['#dba04b','#b0a144','#bc7134','#d8be6c','#83914b'])
            patch=rect(0,0,88,45,c,'#6c692e',2)+join(wire([(j,4),(j,41)],'#f9dc89',1.4,fade(.6)) for j in range(4,88,7))
            base+=tr(x+(i%2)*90,y+(i//2)*50,patch,1,-12)
    b.layer('Äcker und Auen',rect(0,0,1500,1100,'url(#paper)' if plan else 'url(#land)')+b.flat(base))
    wood=[]
    for cx,cy,u,v,count in [(119,42,180,158,160),(794,-30,230,200,210),(1358,221,134,93,76),(52,818,85,157,94),(529,1103,150,87,86),(894,1059,143,130,79),(1464,759,120,186,98),(740,260,78,88,27),(97,322,90,90,54),(1015,308,71,55,31),(359,175,59,80,30),(502,437,59,39,11),(320,725,45,68,16),(604,805,40,58,14),(1218,450,59,39,11),(974,849,63,38,10),(733,1175,400,80,180),(1200,-52,200,86,127),(358,-79,240,100,170)]:
        for _ in range(count):
            angle=r.random()*tau;d=r.random()**.5;x=cx+u*d*cos(angle);y=cy+v*d*sin(angle)
            if river((x,y)) or any(near((x,y),L)<z/2+5 for z,L in ROADS[:7]):continue
            wood.append((y,x,r.choice(['oak0','oak0','oak1','oak2','oak3','oak4','oak5','fir0','fir1']),r.uniform(.74,1.68)))
    bank='';water=''
    for L,z in [(BECK,33),(RIVER,92)]:
        for delta,c in [(17,'#716440'),(13,'#ecce8a'),(6,'#264344')]:bank+=wire(L,c,z+delta)
        water+=wire(L,'url(#water)',z)+wire(L,'#79bbad',z-8,fade(.33))+wire(L,'#204a5b',z*.63,fade(.36))
    for _ in range(960):
        x=r.randrange(1500);y=r.randrange(-100,1200)
        if near((x,y),RIVER)<30 or near((x,y),BECK)<7:water+=use('wake'+str(r.randrange(4)),x,y,r.uniform(.36,1.12))
    b.layer('Greywater und Crag Beck',b.flat(bank+water))
    a=poly(WEST,'#eddbad' if plan else '#c2a371')+poly(EAST,'#e9d3a6' if plan else '#c5a06c')
    if plan:
        for name,L,qs in [('west',WEST,[(0,0,700,322,'#9bafb4'),(0,322,700,154,'#a3b493'),(0,476,700,196,'#eaba84'),(0,672,700,340,'#e4cb98')]),('east',EAST,[(800,300,650,300,'#ce9278'),(800,600,204,400,'#94b9b1'),(1004,600,435,400,'#c7b7a4')])]:
            b.defs+='<clipPath id="'+name+'">'+poly(L,INK)+'</clipPath>'
            a+=g(join(rect(*j) for j in qs),f'clip-path="url(#{name})"')
    for w,L in ROADS:
        a+=wire(L,'#745838',w+3,fade(.68))
    for w,L in ROADS:
        a+=wire(L,'#fff5cf' if plan else '#e8ca90',w)
    for x,y,w,h in PLAZA:a+=oval(x,y,w,h,'#fae9c2' if plan else '#edd19c')
    if not plan:
        rw=Random(72)
        for w,L in ROADS:
            for P,Q in zip(L,L[1:]):
                ang=atan2(Q[1]-P[1],Q[0]-P[0])
                for _ in range(round(dist(P,Q)*.46)):
                    X,Y=at(P,Q,rw.random())
                    off=rw.uniform(-.45,.45)*w
                    a+=oval(X-off*sin(ang),Y+off*cos(ang),rw.uniform(.6,2.4),rw.uniform(.5,1.3),rw.choice(['#957040','#ffe9b2']),'none',1,fade(.63))
        for x,y,w,h in PLAZA:
            for rr in (w*.4,w*.7,w*.94):a+=oval(x,y,rr,rr*h/w,'none','#a88558',1.8,'stroke-dasharray="2 4" opacity=".6"')
        for x,y in [(317,335),(972,565),(550,669),(1201,784)]:
            a+=oval(x+3,y+4,15,12,'#ba975d')+oval(x,y,12,10,'#4c7475','#775638',3)+oval(x,y,8,7,'none','#c9ece8')
    b.layer('Baugrund, Gassen und Plätze',b.flat(a))
    if not plan:
        wood.extend([(y,x,'oak3',.96) for x,y in [(341,330),(470,677),(507,442),(1195,435),(608,823),(618,849),(132,636),(260,738),(276,544),(1115,635),(818,158),(1254,959),(914,940)]])
    b.layer('Gehölze',join(use('planTree' if plan else k,x,b.y(y),z) for y,x,k,z in sorted(wood)))
    a=''
    for x,y,a1,a2,w in [(750,540,658,841,32),(749,751,658,848,12),(640,254,601,690,17),(1180,293,1145,1215,16)]:
        rot=-40 if x==640 else -69 if x==1180 else 0
        z=a2-a1
        t=rect(-z/2,-w/2,z,w,'#eac58c' if w==32 else '#a67243',INK,2)
        for j in range(int(-z/2)+4,int(z/2),8):t+=wire([(j,-w/2),(j,w/2)],'#785438',1)
        if w==32:
            if not plan:
                for x1 in range(-90,76,36):t+=path(f'M{x1} 15h36v27h-4q-12 -34 -27 0h-5Z','#b99363',INK,1.5)
            t+=rect(-z/2,-18,z,6,'#eddaa0',INK,1)+rect(-z/2,13,z,6,'#eddaa0',INK,1)+rect(-28,12,54,9,'#221b19',INK,1)
        a+=tr(x,b.y(y),t,1,rot)
    for x,y in [(675,611),(683,645),(642,846),(641,862),(781,784),(780,816),(669,431)]:
        a+=tr(x,b.y(y),rect(-25,0,52,12,'#906844',INK,1)+join(wire([(j,0),(j,11)],'#d6a35c',1.5) for j in range(-23,25,5)))
    for x,y in [(705,602),(720,679),(758,801),(720,382),(691,851),(688,950),(609,123)]:
        a+=tr(x,b.y(y),path('M0 -23Q17 -4 5 21H-5Q-16 -7 0 -23Z','#84411e',INK,1.6)+wire([(-5,-6),(5,-6),(6,3),(-7,3)],'#d59c54',3)+poly([(0,2),(0,-19),(14,-6)],LIGHT,INK,.75),r.uniform(.74,1.1),r.randint(-21,21))
    b.layer('Brücken, Anleger und Kähne',a)
    builds=houses()
    b.layer('Wohnhäuser und Speicher',join(roof(x,b.y(y),w,h,an,t,z,plan) for x,y,w,h,an,t,z in builds))
    a=''
    for x,y in [(242,456),(580,484),(531,860),(1205,471),(1095,695),(893,623),(333,850),(490,358),(315,288)]:
        a+=wire([(x-26,b.y(y)-14),(x+34,b.y(y)-10)],INK,1)
        for i,col in enumerate((LIGHT,'#be4d2b','#528584','#975263',LIGHT)):
            a+=tr(x-21+i*10,b.y(y)-14+i,rect(-3,0,7,9,col,INK,.7),1,7)
    if not plan:b.layer('Wäscheleinen',a)
    b.layer('Stadtmauer',draw_wall(WEST,b)+draw_wall(EAST,b))
    a=''
    for i,(x,y,name) in enumerate(GATES):
        dx,dy=(0,22) if i in (0,3) else (20,-4) if i in (1,2,5) else (19,-15)
        a+=wire([(x-dx,b.y(y-dy)),(x+dx,b.y(y+dy))],'#513a2a',19)
        for j in (-1,1):a+=tower(x+dx*j,b.y(y+dy*j),15,37,0,plan,True)
    b.layer('Tore und öffentliche Bauten',a+join(landmark(x,b.y(y),kind,plan) for _,_,_,_,x,y,kind,tag in PLACES if tag!='extra'))
    if b.night:
        a=rect(0,0,1500,1100,'#071933','none',1,fade(.63))
        for x,y,w,h,an,t,z in builds:
            if r.random()<.54:continue
            a+=dot(x,b.y(y)-1,21,'url(#glow)')+dot(x,b.y(y)-1,1.7,'#fff9b7')
        for x,y in [(668,541),(725,541),(786,541),(833,541),(408,562),(958,508),(106,548),(1412,554),(310,446),(1140,860)]:
            a+=dot(x,b.y(y),50,'url(#glow)')+dot(x,b.y(y),3,'#fffedf')
        b.layer('Laternenlicht',a)
    return builds
def make(mode):
    b=Page('stadt_'+mode,'stadt',mode)
    layout(b)
    a=rose(99,129)
    # Der Ansichtswechsel verschiebt die Projektion, die Anker bleiben gleich.
    for x,y,t in [(614,67,'Greywater'),(1030,320,'Crag Beck'),(727,984,'Greywater')]:
        a+=tr(x,b.y(y),text(0,0,t,24,'#163945',700,halo='#fbf1c9',hw=4,ital=True),1,-16 if x>900 else 56 if y<100 else -62)
    for x,y,name in DIST:
        a+=text(x,b.y(y),name,19 if b.plan else 20,LIGHT,700,sp=2.3,halo='#2c251d',hw=5)
    for x,y,s in [(147,486,'REDHURDLE'),(168,947,'DYEWICK'),(212,113,'WAYWAIN'),(1378,367,'THORNFELL'),(1357,631,'QUARRY TRACK'),(1337,1009,'BLACKGATE')]:
        if not b.author and s=='THORNFELL':continue
        a+=text(x,b.y(y),s,17,'#203740',700,sp=1.6,halo='#fbecc0',hw=4.5)
    if b.plan:
        for x,y,t,ang in [(233,681,'Bakers’ Lane',-26),(1114,710,'Kingsway',46),(500,537,'Bridge Street',-13),(319,284,'North Rise',18),(540,700,'Spindle Way',105),(1206,534,'Quarry Row',10),(1061,386,'Beck Wall',-16)]:
            a+=tr(x,b.y(y),text(0,0,t,16,INK,700,sp=.7,halo='#ffedb9',hw=3.6,ital=True),1,ang)
    if b.plan:
        for i,(x,y,name) in enumerate(GATES):
            X,Y=[(93,585),(277,163),(214,900),(1389,495),(1264,936),(1240,351)][i]
            a+=text(X,Y,name,18,INK,700,sp=.4,halo='#ffedb9',hw=4,ital=True)
    b.layer('Viertel und Wegweiser',a)
    entries=[];a=''
    early=mode=='frueh'
    for n,name,detail,k,x,y,kind,tag in PLACES:
        if b.author and tag=='extra':continue
        if early and tag!='start':continue
        if mode=='spaet' and n in ('6','7','11','12','13','14','15','16'):continue
        orig=n
        if not b.author and tag!='extra':n=str(len(entries)+1)
        entries.append((n,name,detail,k))
        X,Y=x,b.y(y)-(0 if b.plan or orig in ('1','4','15','16','C','A','B') else 21)
        if n=='1':
            a+=wire([(X,Y-10),(X,Y-41)],INK,4)+wire([(X,Y-10),(X,Y-41)],LIGHT,2)
            Y-=47
        if n=='15':X+=9;Y+=16
        a+=badge(X,Y,n,k,16)
    b.layer('Bekannte Orte' if b.night else 'Redaktionelle Anker',a)
    sub,note,foot={'bild':('Die Stadt am schwarzen Balken','Vogelschau','Mauern und Höfe'),
      'plan':('Sieben Viertel an zwei Ufern','Stadtplan','Straßen und Dienste'),
      'frueh':('Ein Abend nach der Ankunft','Erste Auskunft','Fünf bekannte Ziele'),
      'spaet':('Heimkehr von der Jagd','Zweiter Besuch','A – C  ·  In dieser Kampagne')}[mode]
    b.edge(entries,'Ashbridge',sub,note,[foot,'Norden oben   ·   Lage schematisch','Ein Blick vom Fluss  ·  Der geschwärzte Balken sitzt in der Steinbrüstung.'])
    b.save('Ashbridge · '+note)
if __name__=='__main__':
    for m in sys.argv[1:] or ('bild','plan','frueh','spaet'):make(m)
