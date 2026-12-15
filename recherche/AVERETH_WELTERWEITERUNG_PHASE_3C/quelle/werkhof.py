"""Drei Straßenformen, sieben Bauweisen. Die Bildpunkte sind schematisch."""
from ortsbuch import *
from orte import pts
from fluren import H
import zeichnen as z
NAMES={
'vale':('Anger am Kronweg','Zwei Höfe im Kronland','Die Marktglocke','„Die Wege zählen wir','nach den Glocken.“'),
'cael':('Die lange Werkbank','Zwei Lichthöfe','Der Messkreis','„Stell die Bank so,','dass das Licht sie findet.“'),
'dusk':('Auf trockenem Grund','Jägerhof und Wagenhof','Der Sammelplatz','„Wer heimkehrt,','geht auf der Sonnenseite.“'),
'ash':('Am warmen Band','Schatten und Wärme','Die offenen Stufen','„Wir teilen das Feuer','auch mit den Kleinen.“'),
'fang':('Der lange Laufast','Zwischen zwei Kronen','Im Kreis der Äste','„Der Ast hier schwingt','für zwei.“'),
'nord':('Im Windschatten','Gemeinsame Giebel','Der Kreis der Feuer','„Rück ein Stück.','Die Bank bleibt warm.“'),
'sued':('Über dem Gras','Lager und Wohnhof','Unter freiem Himmel','„Der Wind trocknet','heute für uns alle.“')}
FORMS={
'L':('325,599 508,579 734,536 946,536 1190,470/508,579 440,396 691,358 734,536/734,536 799,741 1009,722 946,536/325,599 369,784 577,753 508,579/946,536 924,374 1120,333 1190,470',
[(716,464),(515,689),(1018,468),(918,660),(502,460),(1100,596),(375,532),(675,725)]),
'H':('272,583 506,524 754,552 1004,551 1218,451/272,583 317,365 556,293 754,552 643,809 388,799 272,583/754,552 896,284 1144,280 1218,451 1174,741 938,809 754,552/506,524 556,293/506,524 388,799/1004,551 896,284/1004,551 938,809',
[(639,495),(1084,661),(440,454),(605,690),(1015,405),(825,448),(386,693),(886,663)]),
'P':('309,582 421,354 753,237 1092,338 1214,538 1067,775 782,851 475,806 309,582/309,582 573,547 767,448 954,550 783,698 573,547/421,354 573,547/753,237 767,448/1092,338 954,550 1214,538/1067,775 954,550/782,851 783,698 475,806',
[(753,576),(536,423),(1052,612),(579,713),(903,369),(410,592),(900,748),(651,374)])}
def cropwoods(r,biome,k,x,y):
    if k=='nord' or biome in ('pine','snow'):return 'fir'+str(r.choice((0,2)))
    if k=='fang':return 'oak'+str(r.choice([0,1,3,4]))
    return tree(r,k)
def projection(d):
    k=d['land'];small=d['art']=='Dorf';rand=Random(seed(d['name']));form=d['form'];plain,slots=FORMS[form]
    v=rand.choice([-1,1]);angle=radians(rand.uniform(-17,17))
    if form=='L':angle=radians(d['wege'][0]['winkel']%180)
    if angle>pi/2:angle-=pi
    w=(.74 if small else 1.08)*rand.uniform(.92,1.04)
    if abs(sin(angle))>.7:w*=.85
    h=(.69 if small else 1.04)*rand.uniform(.92,1.07)
    def xy0(p):
        x,y=(p[0]-750)*v*w,(p[1]-550)*h
        return round(750+x*cos(angle)-y*sin(angle)),round(550+x*sin(angle)+y*cos(angle))
    if d['name']=='Letterhaven':xy0=lambda p:p
    local=[[xy0(p) for p in pts(s)] for s in plain.split('/')]
    marks=[xy0(p) for p in slots[:len(d['anker'])]]
    if d['name']=='Letterhaven':
        # Dieselben zwei Höfe, mit durchlaufenden Uferwegen und einer einzigen Brücke.
        local[0][2:3]=[(649,549),(823,550)]
        local[1][3:4]=[(622,349),(649,549)]
        local[2][0]=(823,550)
        local[2][-1:]=[(859,708),(823,550)]
        marks[0]=(557,421)
        marks[1]=(926,645)
        marks[5]=(821,406)
    ways=[];off=[];connect=[]
    for i,link in enumerate(d['wege']):
        a=radians(link['winkel']);dx,dy=cos(a),sin(a)
        R=min(757/max(abs(dx),.001),555/max(abs(dy),.001))
        tip=(750+R*dx,550+R*dy)
        joint=min([p for L in local for p in L],key=lambda p:dist(p,tip))
        mid1,mid2=at(joint,tip,.28),at(joint,tip,.68)
        path=[joint,(mid1[0]+22*dy,mid1[1]-22*dx),(mid2[0]-19*dy,mid2[1]+19*dx),tip]
        ways.append(path);connect.append(joint)
        for t in [.84,.69,.52,.38]:
            x,y=at(path[2],tip,t) if t==.84 else at(joint,tip,t)
            pos=(max(100,min(1400,x)),max(56,min(1045,y)))
            if all(dist(pos,q)>136 for q in off+[(98,110)]) and all(dist(pos,p)>101 for p in marks):break
        off.append(pos)
    return local,marks,ways,off,connect
def farms(r,k,bio,small):
    a=''
    for i in range(50):
        x=r.randrange(1500);y=r.randrange(1100)
        if hypot(x-750,(y-550)*1.25) < (440 if small else 558):continue
        if k=='sued' and bio in ('fen','sand'):
            t=join(rect(j*31-63,l*30-45,29,28,r.choice(['#f2dfbc','#78a9a0','#b56e5b']),INK,1) for j in range(4) for l in range(3))
        else:
            t=rect(-59,-39,118,78,r.choice(['#bd8538','#79914e','#cb9f52','#ad7340']),INK,1.2)
            t+=join(rect(j,-37,2,75,'#efd487') for j in range(-56,57,7))
        a+=tr(x,y,t,r.uniform(.65,1.25),r.randrange(-28,29))
    return a
def make_town(d):
    small=d['art']=='Dorf';k=d['land'];bio=d['biom'];id=d['karte']
    b=sheet(id,False,k);b.city=True;r=Random(seed(id))
    local,marks,roads,off,gates=projection(d)
    climate=COLOR[k][0]
    if bio=='snow':climate='9eb1c8 d4e6e1 a7a995'
    if bio=='fen':climate='6c8861 909461 c3b072'
    if bio=='sand':climate='a8a165 d9bc70 ffdea5'
    b.defs=re.sub('<linearGradient id="land".*?</linearGradient>',grad('land',[('#'+c,1) for c in climate.split()]),b.defs)
    b.defs+=sym('marsh',oval(0,0,29,8,'#385a40','none',1,fade(.44))+path('M-25 0h46M-16 5h46','none','#f8eab9',1.8)+path('M-13 0l-6 -15 10 14 2 -25 6 22 11 -16 -3 20 10 -7 -2 7','#7f8535','#4f5c29',1.6))
    L=local+roads
    river=[(646,-70),(652,190),(679,338),(735,550),(766,670),(755,897),(810,1190)] if id=='letterhaven' else []
    def wet(p,dx=0):return river and near(p,river)<43+dx
    def busy(p,dst):return any(near(p,ll)<dst for ll in L)
    def close(p,q):return any(dist(p,o)<q for o in marks)
    def inside0(p):return any(near(p,ll)<(90 if small else 132) for ll in local)
    a=rect(0,0,1500,1100,'url(#land)')
    for _ in range(182):
        a+=oval(r.randint(0,1500),r.randint(0,1100),r.randint(50,201),r.randint(29,89),r.choice(['url(#shade)','url(#fog)']),'none',1,fade(.32))
    if bio in ('plain','heath','sand') or k=='sued' or k=='vale' and bio=='wood':a+=farms(r,k,bio,small)
    if k=='ash':
        for i in range(10):a+=oval(731,521,260+65*i,190+54*i,'none','#4a242c',3,fade(.34))
    if bio=='fen':
        for i in range(42):
            x,y=r.randrange(1500),r.randrange(1100)
            if inside0((x,y)) or busy((x,y),84):continue
            a+=oval(x,y,r.randrange(27,121),r.randrange(11,29),'#508286','#e4c487',2)+use('wake0',x,y)
    for _ in range(480):
        x,y=r.randrange(1500),r.randrange(1100)
        a+=path(f'M{x} {y}l-4 -5 5 4 3 -8 2 8 6 -4','#594f2e' if _%3 else LIGHT,'none',1,fade(.25))
    for ll in local:
        a+=wire(ll,{'ash':'#b26e50','fang':'#7e8643','nord':'#d0cfc2'}.get(k,'#e1bc81'),(94 if small else 144),fade(.51))
    b.layer('Geländefarbe und Bebauung',a)
    a=''
    if river:
        for c,h in [(INK,99),(LIGHT,96),('#346782',91),('#468e9d',81)]:a+=wire(river,c,h)
        for p,q in zip(river,river[1:]):
            for i in range(10):a+=use('wake'+str(i%4),*at(p,q,r.random()))
        a+=tr(700,400,vessel(),.86,-14)
    b.layer('Sandlark' if river else 'Geländereserve',a)
    groves=[]
    for j in range(7):
        mountain=umland.peak(r,False,j)
        if k=='ash':mountain=mountain.replace('#634933','#372737').replace('#bd8d5b','#984b40').replace('#f7d893','#feb766')
        if bio=='snow' or k=='nord':mountain=mountain.replace('#634933','#415467').replace('#bd8d5b','#98a9b5').replace('#f7d893','#e1ece9')
        b.defs+=sym('mount'+str(j),mountain)
    if bio in ('hill','cliff','lava','snow') or k=='ash':
        for j in range(205 if bio=='hill' else 350):
            x,y=r.randrange(1500),r.randrange(1100);p=x,y
            if inside0(p) or busy(p,55) or wet(p,65):continue
            groves.append((y,use('mount'+str(j%7),x,y,r.uniform(.43,.88 if bio=='hill' else 1.49))))
    for j in range(84 if bio in ('wood','pine','fen') or k=='fang' else 35):
        cx,cy=r.randint(0,1500),r.randint(0,1100)
        for _ in range(26):
            x,y=r.gauss(cx,75),r.gauss(cy,53);p=x,y
            if wet(p,7) or busy(p,25) or close(p,48) or (inside0(p) and r.random()<.93):continue
            icon='marsh' if bio=='fen' and r.random()<.67 else cropwoods(r,bio,k,x,y)
            size=r.uniform(.62,1.47)*(1.6 if k=='fang' else .58 if k=='ash' else 1)
            groves.append((y,use(icon,x,y,size)))
    b.layer('Wald, Schilf und Hang',join(s for y,s in sorted(groves)))
    road=''
    for j,ll in enumerate(L):
        h=23 if j==0 or j>=len(local) and d['wege'][j-len(local)]['art']=='T' else 14
        for c,w in [(INK,h+5),('#be955c',h+2),('#e6c997',h)]:
            road+=wire(ll,c,w)
        if k in ('fang','ash','nord') or bio=='fen':road+=wire(ll,INK,h-4,'stroke-dasharray="1.5 6" opacity=".58"')
        if river:
            for sec in parts(line(ll).Intersection(line(river).Buffer(55)),'LINESTRING'):
                road+=wire(sec.GetPoints(),INK,h+6)+wire(sec.GetPoints(),'#bb8856',h+2)+wire(sec.GetPoints(),INK,h,'stroke-dasharray="1 6"')
    for p in marks:
        if k!='fang':road+=oval(*p,66,34,'#ebd099' if k!='ash' else '#955a42',INK,1.4)
    b.layer('Anschlüsse und Bauhöfe',road)
    houses=[];former=[];flavor=list(map(int,COLOR[k][3].split()))
    for j in range(12):
        if k=='ash':sign=basalt() if j%3 else kiln()
        elif k=='fang':sign=nest() if j%4 else symbol('root',False)
        elif k=='sued' and j%4==0:sign=symbol('tent',False)
        elif k=='cael' and j%5==1:sign=tr(0,0,dome(),.64)
        else:
            height=r.randint(13,25)
            sign=roof(0,0,r.randint(32,44),r.randint(22,31),r.uniform(-.24,.24),r.choice(flavor),height)
            if k=='nord':sign+=path('M-20 -17q9 7 22 2t15 -4','none','#e1e9da',3)
        b.defs+=sym('home'+str(j),sign)
    for j,ll in enumerate(local):
        for P,Q in zip(ll,ll[1:]):
            size=dist(P,Q);ang=atan2(Q[1]-P[1],Q[0]-P[0])
            for side in (-1,1):
                for i in range(ceil(size/32)):
                    x,y=at(P,Q,(i+.5)/ceil(size/32))
                    step=side*r.uniform(37,53)
                    p=x-step*sin(ang),y+step*cos(ang)
                    if wet(p,20) or busy(p,31) or close(p,87 if k=='fang' else 70):continue
                    if any(dist(p,q)<(69 if k in ('fang','ash') else 44) for q in former):continue
                    if small and r.random()<.29:continue
                    former.append(p);s=r.uniform(.8,1.24)
                    houses.append((p[1],use('home'+str(r.randrange(12)),*p,s*(.72 if k=='fang' else .9 if k=='ash' else 1))))
    entrances=''
    if not small and k in ('dusk','vale','cael'):
        for i,(x,y) in enumerate(gates):
            if close((x,y),100) or wet((x,y),55):continue
            a=radians(d['wege'][i]['winkel'])
            for j in [-1,1]:
                entrances+=tower(x+j*29*sin(a),y-j*29*cos(a),14,38,3,False,True)
    b.layer('Wohnbauten und Einfahrten',join(s for _,s in sorted(houses))+entrances)
    boxes=[(x-31,y+16,23,23) for x,y in marks]+[(96,105,66,66)]
    def named(x,y,name,size,fg,stroke,offsets):
        for size0 in (size,size-2,size-4):
            w=z.width(name,size0,True,False,.5)/2+8
            for dy in offsets:
                for dx in (0,-24,24,-47,47):
                    a=max(w+4,min(1496-w,x+dx));c=y+dy-size0*.33
                    if not 19<c<1080:continue
                    if any(abs(a-t)<w+u and abs(c-v)<size0*.57+h+3 for t,v,u,h in boxes):continue
                    boxes.append((a,c,w,size0*.57))
                    return text(a,y+dy,name,size0,fg,700,sp=.5,halo=stroke,hw=5)
        raise ValueError((id,name))
    art='';numbers='';e=[];labels=''
    for i,(p,stop) in enumerate(zip(marks,d['anker'])):
        num,name,detail,m,tag=stop;x,y=p
        icon=symbol(m,False);assert icon
        art+=tr(x,y,icon,1.25 if i==0 else .96)
        e.append((num,name,detail,kind(m)))
        numbers+=badge(x-31,y+16,num,kind(m),18)
        labels+=named(x,y,name,23 if i else 27,LIGHT,DARK,[60,79,-62,95,-88])
    b.layer('Feste Anker',art)
    b.layer('Anlaufstellen',labels+numbers)
    labels=tr(96,105,rose(0,0),.9)
    for i,((x,y),link) in enumerate(zip(off,d['wege'])):
        labels+=named(x,y,link['ziel'],20,DARK,LIGHT,[0,-29,29,-55,55])
    if river:labels+=named(678,117,'Sandlark',23,DARK,LIGHT,[0,43])
    b.layer('Fernrichtungen',labels)
    # Eigenes Verzeichnis ersetzt das Vergleichszitat der alten Karten.
    title=d['name'];idx='LHP'.index(d['form'])
    b.edge(e,title,NAMES[k][idx],'Wegweiser',['Dorf' if small else 'Stadt','Norden oben   ·   Lage schematisch','Die Namen am Blattrand zeigen die Fernrichtung. Die Wege sind keine Pflichtstationen.'])
    panel=b.body[-2]
    panel=panel.replace('DUSKREACH',BLATT[k][1].upper()).replace('ASCHBRÜCKENMARK     /     STADT',d['landschaft'].upper()+'     /     '+d['art'].upper())
    panel=panel.replace('„Leg die Hand auf das Holz,',NAMES[k][3]).replace('wenn du heimkommst.“',NAMES[k][4])
    if len(e)<7:
        pos=panel.index('<g transform="translate(1774,',panel.index(NAMES[k][4]))
        end=panel.index('<text x="1774" y="1184"',pos)
        y=200+97*len(e)+162
        col=sans(1774,y,'FERNRICHTUNGEN',16,GOLD,700,'middle',2)
        for j,link in enumerate(d['wege']):
            col+=text(1774,y+38+j*42,link['weg']+'  ·  '+link['ziel'],21,LIGHT)
        if y+len(d['wege'])*42>1116:col=''
        panel=panel[:pos]+col+panel[end:]
    b.body[-2]=panel
    save_svg('karten/'+id+'.svg',b,title+' · '+d['landschaft'])
if __name__=='__main__':
    for d in read('orte/orte.json').values():
        if d['form']!='A' and (not sys.argv[1:] or d['karte'] in sys.argv):make_town(d)
