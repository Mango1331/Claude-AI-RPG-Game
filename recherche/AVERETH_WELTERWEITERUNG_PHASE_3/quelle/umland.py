"""Ashbridge March. Vergrößerung mit den Bezugspunkten der Ebene 2."""
from werk import *
from stadt import roof,tower,near
import numpy as np
from scipy.ndimage import gaussian_filter
import contourpy
def mapxy(p):return (p[0]-1156)*29,(p[1]-820)*29
def nearbox(p):return -110<p[0]<1610 and -100<p[1]<1200
reg,cells,sites,routes=load('dusk')
anchors={name:mapxy(sites[name][0]) for name in ('Ashbridge','Mossback Warrens','Howling Cleft','Scarp Hold')}
grey,crag=[[mapxy(p) for p in RIVERS[key].GetPoints() if nearbox(mapxy(p))] for key in ('greywater','heath')]
town,moss,cleft,hold=anchors.values()
places=[
('1','Ashbridge','Stadt & Steinbrücke','g',town,'town','first'),
('2','Whitewheel','Walkmühle am Greywater','s',(400,458),'mill','first'),
('3','Plover Farm','Weiden & offene Scheune','w',(224,606),'farm','first'),
('4','Burnt Orchards','Brandgärten im Süden','w',(584,987),'orchard','first'),
('5','Old Quarry','Aufgegebener Kalkbruch','h',(713,744),'pit','first'),
('6','Quarrymen’s Hut','Alte Hütte der Steinbrecher','s',(793,844),'hut','later'),
('7','Mossback Warrens','Mooshügel & Palisade','m',moss,'warren','later'),
('8','Scarp Hold','Vergessenes Spornfort','m',hold,'fort','secret'),
('9','Sheep Ford','Furt im Crag Beck','s',(925,526),'ford','later'),
('10','Broken Shrine','Gespaltener Opferstein','g',(896,246),'shrine','secret'),
('11','Howling Cleft','Schlucht an der warmen Quelle','m',cleft,'cleft','secret'),
('12','Cairn Hollow','Grab unter der Heide','m',(684,145),'cairn','secret'),
('13','Rookery','Jagdhaus am Buchenrain','s',(1049,557),'lodge','later'),
('14','Marl Watch','Leerer Turm am Eisenweg','g',(124,851),'ruin','first'),
('15','Blue Pitch','Pechöfen vor dem Forst','h',(1360,379),'kiln','secret'),
('16','Wicker Pool','Schilfbucht & Aalreusen','w',(412,1002),'pool','secret'),
('A','Thread Camp','Nachtlager einer Fährtenleserin','o',(941,633),'tent','extra'),
('B','Low Choir','Lokaler Dungeon im Kalk','o',(1140,887),'cave','extra')]
def known(mode,t):
    return t!='extra' if mode in ('bild','plan') else (t=='first' or mode=='spaet' and t in ('later','extra'))
# Verlauf zwischen den Richtungen des Landesblatts, ohne neue Reisebedingungen
ways=[
(11,[(-30,-146),(140,114),(155,194),(258,358),(284,469),(379,594),(430,681),town,(657,892),(790,930),(912,1043),(1053,1140)],'first'),
(10,[(-80,933),(146,897),(303,845),(394,843),town],'first'),
(9,[town,(443,892),(379,972),(308,1140)],'first'),
(6,[town,(615,771),(676,800),(775,789),(835,813)],'first'),
(5,[(835,813),(866,815),moss],'later'),
(5,[(835,813),(939,822),(1013,791),(1088,801),(1192,747),hold],'secret'),
(5,[town,(585,704),(643,665),(691,621),(760,530),(810,483),(894,436),(934,353),(1046,268),cleft],'secret'),
(4,[(379,594),(400,458),(375,295),(363,234)],'first'),
(4,[(284,469),(256,554),(224,606),(295,732),(303,845)],'first'),
(4,[(657,892),(643,959),(584,987)],'first'),
(4,[(775,789),(793,844)],'later'),
(4,[(810,483),(925,526),(1049,557)],'later'),
(4,[(1049,557),(1188,501),(1290,459),(1360,379)],'secret')]
def route_list(mode):
    ans=[(w,l) for w,l,t in ways if known(mode,t)]
    if mode=='spaet':ans.append((5,ways[6][1][:6]))
    elif mode=='frueh':ans.append((5,ways[6][1][:4]))
    return ans
def relief(b):
    # Schematische Höhenstufen für den Druck. Keine simulierten Höhenmeter.
    x=np.arange(-32,1536,5);y=np.arange(-32,1136,5);X,Y=np.meshgrid(x,y)
    rng=np.random.default_rng(11675);h=np.zeros_like(X,dtype=float)
    for cx,cy,r,w,height in [(110,204,182,214,3),(655,83,225,172,3),(1260,86,315,200,5),(1003,234,147,164,1.5),(1230,649,282,123,4.7),(1421,846,240,240,3.8),(794,768,165,94,2.2),(1082,980,274,115,2.1),(28,970,155,232,2)]:
        h+=height*np.exp(-((X-cx)/r)**2-((Y-cy)/w)**2)
    for size,weight in [(1.4,.51),(4,5),(12,23)]:
        h+=gaussian_filter(rng.normal(size=h.shape),size)*weight
    h+=1.2
    con=contourpy.contour_generator(x=x,y=y,z=h)
    a=rect(0,0,1500,1100,'url(#paper)' if b.plan else 'url(#land)')
    for j in range(1,17):
        level=j*.5
        col=['#9c7d4e','#efd286','#996e32','#eac37c','#945d37','#ead899'][min(5,j//3)]
        for segment in con.lines(level):
            if len(segment)<6:continue
            if b.plan:a+=wire(segment,'#9b6838',1 if j%3==0 else .7,fade(.52))
            else:a+=wire(segment,col,2,fade(.19))
        if not b.plan and j%2==0:
            loops=con.filled(level,12)
            for loop in loops[0]:a+=poly(loop,col,'none',1,fade(.105))
    b.layer('Höhenstudie',a)
def peak(r,plan,j):
    x=r.randint(-11,11);Y=-r.randint(54,83);a=''
    shadow='#aa8156' if plan else '#634933'
    face='#e8ca91' if plan else '#bd8d5b'
    tip='#ffedb9' if plan else '#f7d893'
    left=[(-60,0),(-38,-13),(-21,-37),(x,Y)]
    right=[(x,Y),(15,Y+19),(24,-34),(39,-26),(44,-17),(61,1)]
    a+=oval(3,0,82,17,'url(#shade)')
    a+=poly(left+right[1:]+[(33,-3),(22,1),(3,-6),(-16,1),(-31,-5)],face)
    a+=poly(left+[(x-5,Y+29),(-19,-18)],tip)
    a+=poly(right+[(27,-10),(21,-6),(11,-16),(1,-12),(6,-27),(x-4,Y+23)],shadow)
    a+=wire(left+right[1:]+[(77,4)],INK,1.5)
    a+=wire([(-41,-6),(-25,-13),(-7,Y+24),(x,Y),(x+3,Y+24),(19,-24),(13,-17),(28,-7)],INK,.9)
    for i in range(9):
        j0=i*3+r.randint(0,2);a+=wire([(x+5+j0,Y+18+j0*1.17),(x+18+j0,Y+39+j0)],INK,.9,fade(.71))
    for i in range(9):
        X=r.randint(-53,38);a+=wire([(X,4+r.randint(-5,5)),(X+12,6+r.randint(-6,4))],INK,.9,fade(.46))
    return a
def pine(plan):
    return path('M0 0v-31M-8 -5l8 -11 8 11M-7 -12l7 -12 7 12M-5 -19l5 -12 5 12','#bfac77','#604126',1.45)
def woodland(b):
    r=b.r;grass='';features=[];fields=''
    for i in range(10):b.defs+=sym('mount'+str(i),peak(r,b.plan,i))
    b.defs+=sym('needle',pine(True))
    b.defs+=sym('leaf',path('M0 0v-7q-14 3 -9 -7 -1 -11 7 -10 8 -6 9 4 9 11 -7 13M-4 -15l4 4 4 -7','#d6bd82','#684931',1.35))
    for x,y,w,h,n in [(35,362,157,256,222),(310,88,131,185,182),(556,201,187,190,420),(771,126,230,189,409),(1124,126,241,200,455),(1370,235,194,163,332),(1233,430,210,93,176),(945,560,125,133,156),(1323,1014,332,108,236),(600,494,99,131,85),(107,1021,245,80,150),(720,1013,106,65,58),(1458,826,122,98,68),(198,712,87,55,49)]:
        if not b.plan:grass+=oval(x,y,w*1.4,h*1.4,'url(#shade)')
        for j in range(n):
            angle=r.random()*tau;d=r.random()**.59
            X=x+cos(angle)*d*w;Y=y+sin(angle)*d*h
            typ=r.choice(('fir0','fir1','fir2','fir1','fir0','oak0','oak1') if y<440 else ('oak4','oak1','oak0','fir1','oak2','oak5'))
            scale=r.uniform(.41,.99)
            if not (0<X<1520 and -5<Y<1145):continue
            if b.plan:typ='needle' if typ.startswith('fir') else 'leaf'
            features.append((Y,X,typ,scale))
    for x,y,rng,count in [(118,238,153,19),(723,126,99,11),(1311,213,216,39),(1012,173,106,10),(1432,599,196,26),(1230,675,173,23),(1040,737,108,8),(819,735,101,7),(1193,968,216,17),(39,951,97,9)]:
        for i in range(count):
            X=x+r.uniform(-rng,rng);Y=y+r.uniform(-rng*.48,rng*.48)
            features.append((Y,X,'mount'+str(r.randrange(10)),r.uniform(.4,1.03)))
    for x,y,n in [(314,514,8),(276,638,9),(144,723,5),(331,748,9),(410,923,4),(583,908,7),(605,1043,8),(225,954,5),(820,995,9),(129,572,6),(586,655,5)]:
        for i in range(n):
            X=x+((i%3)-1)*39;Y=y+((i//3)-1)*26
            field=poly([(0,2),(34,0),(39,22),(1,25)],'#edd298' if b.plan else r.choice(['#deb64d','#ad7534','#87953d','#d39638','#8f9e48']),'#735835',1.4)
            field+=join(wire([(t,4),(t+5,21)],'#ab8251' if b.plan else '#f6d884',.94) for t in range(3,32,5))
            fields+=tr(X,Y,field,1,-17 if y<860 else 17)
    for j in range(1430):
        x=r.randrange(1500);y=r.randrange(1130)
        grass+=path(f'M{x} {y}l-3 -5m4 5l1 -7m1 6l4 -3','none','#685226',.97,fade(.41))
    b.layer('Feldfluren',grass+fields)
    b.layer('Wald und Fels',join(use(id,x,y,scale) for y,x,id,scale in sorted(features)))
def tracks(b):
    a=''
    for L,w in [(grey,18),(crag,10)]:
        for d,c in [(8,'#efd79a'),(4,'#1c424b'),(0,'#378798' if not b.plan else '#5d8e94'),(-6,'#a5cfbb')]:
            a+=wire(L,c,w+d)
        for p,q in zip(L,L[1:]):
            x,y=at0(p,q,.5);a+=use('wake0',x,y,.42 if w==18 else .25)
    b.layer('Greywater und Crag Beck',a)
    a=''
    for w,L in route_list(b.mode):a+=wire(L,'#522f20',w+3)+wire(L,'#f4dda3',w)
    for w,L in route_list(b.mode):
        if w<7:a+=wire(L,'#724827',2.2,'stroke-dasharray="6 6"')
        else:a+=wire(L,'#a24722',3.3)
    b.layer('Straßen und Pfade',a)
def at0(a,b,t):return (a[0]*(1-t)+b[0]*t,a[1]*(1-t)+b[1]*t)
def vignette(t):
    a=oval(0,7,52,15,'url(#shade)')
    def house(x,y,w=30,col=0):return roof(x,y,w,19,-.12,col,17)
    if t=='town':
        a+=house(-28,3)+house(19,5,44,4)+tower(-23,-2,10,35,3,False,True)+tower(11,5,10,33)+house(37,6,25)
        a+=path('M-54 -1h108v19H7Q0 0 -7 18H-54Z','#d4b272',INK,2)
        for i in [-47,-16,16,47]:a+=tower(i,18,8,21,0)
        return a
    if t in ('fort','ruin'):
        if t=='fort':
            a+=path('M-56 17L-34 -11H31L56 19 29 11 22 17 -8 12 -23 20Z','#89654b',INK,2)
            a+=house(7,-8,44,3)+path('M-28 -18H31V2H7Q0 -18 -7 2H-28Z','#9a825d',INK,2)
        for X in ([-27,24] if t=='fort' else [0]):
            a+=tr(X,-2,path('M-12 0V-35h5v6h6v-8h5v7h6v-5h4V0Z','#c7aa72',INK,2)+rect(3,-27,10,26,'#735639')+rect(-6,-23,4,9,INK))
        return a
    if t in ('farm','mill','lodge','hut','kiln'):
        if t!='hut':a+=house(-15,-4,30,2)+house(20,0)
        a+=house(0,7,36,1 if t!='lodge' else 4)
        if t=='mill':
            a+=dot(16,3,14,'#754e2f',INK,2)
            for i in range(8):a+=tr(16,3,wire([(0,0),(0,-12)],'#deb577',2),1,i*45)
        if t=='kiln':a+=rect(-10,-39,8,33,'#945735',INK,2)+path('M-6 -40q-18 -9 0 -12t0 -15','none',LIGHT,5)
        if t=='lodge':a+=tower(18,3,7,29,3,False,True)
        return a
    if t=='shrine':return a+path('M-19 4L-13 -30 -4 -28 0 -10 3 -32 14 -35 19 5Z','#bca572',INK,2)+path('M-17 -12Q4 1 17 -15L31 -9 19 -8 22 -4Z','#a73c26',INK,1)
    if t=='pit':
        for i in range(4):a+=path(f'M{-40+8*i} {4+i*3}l8 -{34-i*6} 43 -5 19 16 -9 8 -28 -6Z',['#f6dfb1','#b08957','#f2d297','#876446'][i],INK,1.3)
        return a
    if t=='tent':return a+poly([(-29,4),(-4,-23),(11,-23),(24,4)],'#a74c2c',INK,2)+poly([(-29,4),(-4,-23),(6,4)],'#f6c87a',INK,1)
    if t=='orchard':
        for i in [-23,0,23]:a+=tr(i,4,path('M0 0l-2 -15 -10 -10m11 10l9 -12m-9 12v-19','none','#492f21',4)+dot(8,-25,7,'#ad581d',INK,1.4))
        return a
    if t=='ford':return a+join(oval(-16+i*7,10-i*5,5,4,'#e6d3a9',INK,1.6) for i in range(6))
    if t=='pool':return a+oval(0,0,29,11,'#4e8d92',INK,2)+wire([(-14,4),(-24,-12),(-20,1),(-13,-17)],'#4c5a27',3.3)
    if t=='cleft':
        a+=path('M-42 9L-17 -37 -5 -29 1 -3 13 -41 44 6Z','#674633',INK,2)+path('M-40 9L-18 -36 -24 -2M10 -1L13 -40 23 -19','#c2a678',INK,1.4)+oval(1,6,16,6,'#68c4bc',INK,1.4)+path('M-2 0q-10 -10 0 -19t1 -19','none',LIGHT,3)
        return a
    a+=path('M-39 6Q-20 -44 19 -26L40 7Z','#657737' if t!='cave' else '#967355',INK,1.8)+path('M-14 7Q-12 -22 3 -18Q15 -15 15 7Z','#251c16','#daae66',2)
    if t=='warren':
        for i in [-32,-25,-18,18,25,32]:a+=tr(i,10,poly([(-3,0),(-3,-16),(0,-21),(3,-15),(3,0)],'#b2703b',INK,1.3))
    if t=='cairn':
        for i in [-22,-13,15,24]:a+=rect(i,-29,7,23,'#b3a17e',INK,1.6)
        a+=rect(-18,-35,39,9,'#b9a67c',INK,1.8)
    return a
def prints(x,y,k):
    dark='#70321c'
    if k=='hoof':t=path('M-2 10Q-18 5 -5 -14Z M2 10Q18 5 5 -14Z',dark)
    elif k=='bird':t=path('M0 13V-14M-12 -8L0 3 12 -8','none',dark,3)
    else:
        t=path('M-11 5Q0 -15 11 5Q16 14 0 11Q-16 14 -11 5',dark)
        for i in range(4):t+=oval(-13+i*8.6,-7 if i in (0,3) else -14,3,5,dark)
    return tr(x,y,dot(0,0,21,'#ecdca6',dark,1.3)+t,1,-17)
def annotation(b):
    labels=rose(99,121)
    for x,y,t,ang in [(148,381,'WAYWAIN',-1),(142,989,'REDHURDLE',-10),(325,937,'DYEWICK',0),(947,1070,'BLACKGATE',0),(367,295,'Greywater',68),(975,364,'Crag Beck',-26)]:
        riv=t[0].isupper() and not t.isupper()
        labels+=tr(x,y,text(0,0,t,24 if riv else 17,'#193d45',700,sp=1.2,halo='#fbf1c9',hw=4,ital=riv),1,ang)
    for x,y,t in [(932,70,'THORNFELL'),(294,691,'ASHBRIDGE MARCH'),(1266,835,'SCARP RIDGE')]:
        labels+=text(x,y,t,28,INK,700,sp=4,halo='#ffedbd',hw=5)
    for x,y,t,angle in [(481,305,'Black Fir',-18),(149,759,'Plover Fields',-13),(1147,470,'Rook Wood',-8),(688,577,'Hirtensteig',-43),(668,835,'Quarry Track',8),(932,968,'Königsstraße',32),(1248,1032,'Red Hazel',-4)]:
        if b.mode=='frueh' and x in [481,1147,728,1248]:continue
        labels+=tr(x,y,text(0,0,t,21,INK,700,sp=.7,halo='#f7e5b6',hw=4,ital=True),1,angle)
    labels+=rect(40,1031,270,45,DARK,GOLD,1.3,'rx="5"')+rect(55,1051,116,7,LIGHT)+rect(171,1051,116,7,GOLD)+sans(169,1047,'10 km',14,LIGHT,700)
    a='';entries=[];dots=''
    for n,name,detail,k,(x,y),typ,tag in places:
        if not known(b.mode,tag):continue
        entries.append((n,name,detail,k))
        if not b.author and tag!='extra':nlabel=str(len(entries))
        else:nlabel=n
        entries[-1]=(nlabel,name,detail,k)
        if not b.plan:a+=tr(x,y,vignette(typ),1.18 if typ=='town' else 1)
        if b.plan:
            dots+=badge(x,y,nlabel,k,16)
        else:
            dx,dy={'hut':(-35,6),'town':(-64,-39),'pit':(-28,-38),'fort':(-46,-36),'warren':(35,-32),'cleft':(-40,-31),'mill':(29,-35),'pool':(-33,-26)}.get(typ,(-29,-32))
            dots+=badge(x+dx,y+dy,nlabel,k)
        if n in ['1','2','3','4','5','7','8','9','11','12','13','A','B'] or b.plan:
            z=28 if n=='1' else 21
            labels+=text(x,y+(48 if n=='1' else 36),name,z,'#61213b' if k=='m' else INK,700,sp=.3,halo='#ffefc9',hw=4)
    if b.plan:
        for x,y,t,sort in [(534,148,'Luchs','paw'),(1183,116,'Wölfe','paw'),(1237,331,'Rotwild','hoof'),(1050,689,'Keiler','hoof'),(1151,946,'Felskrähen','bird'),(198,281,'Rehe','hoof'),(238,1037,'Reiher','bird')]:
            if y>1000:x,y=101,917
            a+=prints(x,y,sort)+text(x,y+43,t,19,'#77331c',700,halo='#f9ebc1',hw=4,ital=True)
    b.layer('Vignetten' if not b.plan else 'Fährten und Lebensräume',a)
    b.layer('Schrift und Maßstab',labels)
    b.layer('Ziele und Verzeichniszeichen',dots)
    return entries
def make(mode):
    b=Page('umland_'+mode,'umland',mode)
    relief(b);woodland(b);tracks(b)
    if b.night:
        b.layer('Tönung der Reiseausgabe',rect(0,0,1500,1100,'#e4ce95','none',1,fade(.21)))
    entries=annotation(b)
    title,sub,foot={'bild':('Wald und Stein','Vom Greywater zu den alten Brüchen','Orte der Mark'),
        'plan':('Fährtenblatt','Wechsel, Nester und Jagdgründe','Spuren der Wildnis'),
        'frueh':('Erste Auskunft','Die Wege vor den Toren','Sechs bekannte Ziele'),
        'spaet':('Nach der Jagd','Die Rückkehr zum Mooshügel','A und B in dieser Kampagne')}[mode]
    b.edge(entries,'Ashbridge · Umland',sub,title,[foot,'Norden oben   ·   2 × 5 km','Die Weglinien dienen der Orientierung. Der Maßstab beschreibt keine Reisedauer.'])
    b.save('Ashbridge · Umland · '+title)
if __name__=='__main__':
    for m in sys.argv[1:] or ('bild','plan','frueh','spaet'):make(m)
