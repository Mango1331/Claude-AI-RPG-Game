"""Gegenproben zum Umfang der Vorbereitung. Die Zeichnungen verwenden dieselben Fluss- und Torpunkte."""
from stadt import *
def make(mode):
    light=mode=='kern'
    b=Page('riss_'+mode,'stadt','plan')
    sea='#69abb3';chalk='#f2d89a';deep='#102738'
    b.defs+=grad('chart',[('#1b4549',1),('#102737',1),('#183640',1)],True)
    base=rect(0,0,1500,1100,'url(#chart)')
    for x in range(0,1500,50):
        base+=wire([(x,0),(x,1100)],sea,.6,fade(.18))
        for y in range(0,1100,50):
            if x==0:base+=wire([(0,y),(1500,y)],sea,.6,fade(.18))
            if x%200==0 and y%200==0:base+=wire([(x-4,y),(x+4,y)],sea,1.3)+wire([(x,y-4),(x,y+4)],sea,1.3)
    b.layer('Linienspiegel',base)
    a=''
    for L,w in [(BECK,30),(RIVER,89)]:
        for i,k in [(36,.1),(20,.2),(8,.7),(0,1)]:
            a+=wire(L,deep if not i else sea,w+i,fade(k))
        for p,q in zip(L,L[1:]):
            for i in range(7):
                x,y=at(p,q,i/7)
                a+=use('wake'+str(i%4),x+b.r.uniform(-w*.26,w*.26),y,.7 if w>40 else .32)
    b.layer('Flussarme',a)
    a=''
    for L in [WEST,EAST]:
        a+=poly(L,'#204352',sea,4)
        a+=wire(L,chalk,2.1,'stroke-dasharray="2 6"')
        for x,y in L[:-1]:a+=dot(x,y,8,deep,chalk,2)
    if not light:
        for x,y,w,h,ang,t,z in houses():
            a+=tr(x,y,rect(-w/2,-h/2,w,h,'#4e7777',sea,.65),1,degrees(ang))
        for x,y,w,h in PLAZA:a+=oval(x,y,w,h,'#816c4a',chalk,1.5)
    for i,(w,L) in enumerate(ROADS):
        if i>(3 if light else 14):continue
        a+=wire(L,deep,w*.59+4)+wire(L,GOLD if w>24 else sea,w*.59)
        if w>24:a+=wire(L,deep,w*.25)
    for x,y,_ in GATES:
        a+=poly(star(x,y,19,10),deep,chalk,2)
    b.layer('Grundfigur',a)
    a=rect(662,524,179,32,INK,chalk,2.6)+join(wire([(x,524),(x,556)],chalk,2) for x in range(674,837,13))+rect(722,550,56,9,'#17120e',chalk,1.2)
    # Freihand-Vignette der Brücke als Merkbild
    art=path('M-150 6Q0 -30 150 6V45H134Q103 -10 74 40H45Q0 -32 -45 40H-74Q-104 -10 -134 45H-150Z',deep,chalk,2.2)
    for i in [-1,1]:
        X=i*130
        art+=tr(X,5,rect(-13,-42,26,38,deep,chalk,2)+poly([(-20,-42),(0,-84),(20,-42)],deep,chalk,2)+wire([(0,-85),(0,-102),(17,-97),(0,-91)],GOLD,2)+rect(-3,-34,6,14,chalk))
    for j in range(5):art+=path(f'M-168 {57+j*7}q14 5 28 0'+('t28 0'*11),'none',sea,1.5)
    art+=wire([(-147,0),(-48,-14),(48,-14),(147,0)],chalk,3)+rect(-52,-16,104,10,'#0c1618',GOLD,1.5)
    a+=tr(1056,128,art,.95)+text(1050,239,'Der geschwärzte Balken',24,chalk,ital=True)
    b.layer('Brückensignet',a)
    selected=[0,1,2,9] if light else [0,1,2,9,3,4,7,8,10]
    labels=rose(99,129)+tr(720,267,text(0,0,'Greywater',24,sea,ital=True),1,68)+tr(1080,357,text(0,0,'Crag Beck',22,sea,ital=True),1,-16)
    entries=[]
    for i,j in enumerate(selected):
        n,name,detail,k,x,y,*_=PLACES[j]
        entries.append((str(i+1),name,detail,k))
        X,Y,align={0:(750,626,'middle'),1:(615,481,'end'),2:(946,446,'middle'),9:(853,650,'start'),3:(410,612,'middle'),4:(310,453,'middle'),7:(1073,454,'start'),8:(1273,546,'middle'),10:(957,830,'start')}[j]
        labels+=badge(x,y,i+1,k,19)
        labels+=text(X,Y,name,25,LIGHT,700,align,.4,deep,5)
    for x,y,t in [(152,480,'EISENWEG'),(270,115,'NACH WAYWAIN'),(1373,619,'ZUM BRUCH'),(1301,968,'NACH BLACKGATE'),(159,918,'FÄRBERWEG')]:
        labels+=text(x,y,t,17,sea,700,sp=1.7,halo=deep,hw=3)
    if not light:
        for x,y,t in DIST:
            if x==936:continue
            if x==1117:y=619
            if x==384:y=697
            labels+=text(x,y,t,19,GOLD,700,sp=2,halo=deep,hw=4)
    else:
        for x,y,t in [(444,340,'Wohnhöfe'),(510,791,'Handwerk'),(1222,671,'Wagenhöfe')]:
            labels+=text(x,y,t,37,sea,ital=True)
    b.layer('Feste Bezugspunkte',labels)
    b.edge(entries,'Ashbridge · Werkstatt','Vergleich der redaktionellen Tiefe','Vier Anker' if light else 'Neun Anker',['Vorbereitung  /  kein Spielstand','Lagebild mit offenen Details','Bauformen, Flächen und Wegskizzen außerhalb der Anker dienen hier nur als Illustration.'])
    b.save('Ashbridge · '+mode)
if __name__=='__main__':
    for m in sys.argv[1:] or ('kern','teil'):make(m)
