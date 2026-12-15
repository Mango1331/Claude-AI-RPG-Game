"""Ashbridge · statische Autorenzeichnungen und fiktive Wissensproben, ohne Spielanbindung."""
from pathlib import Path
from math import *
from random import Random
from html import escape
from lxml import etree as ET
import sys, re
ROOT=Path(__file__).resolve().parents[1]
P2=ROOT.parent/'AVERETH_WELTERWEITERUNG_PHASE_2'
sys.path.insert(0,str(P2/'quelle'))
from raum import SRC,RIVERS,load,point,line,parts,coords
DOC=ET.parse(str(P2/'karten/dusk_geo.svg'))
grain=ET.tostring(DOC.xpath('//*[@id="grain"]')[0],encoding='unicode')
DARK='#132832';GOLD='#e4bc73';LIGHT='#fff0c8';INK='#3d2920'
def f(n):return str(round(n,1))
def join(a):return ''.join(a)
def xy(p):return f(p[0])+','+f(p[1])
def path(d,c='none',s='none',w=1,a=''):
    return f'<path d="{d}" fill="{c}" stroke="{s}" stroke-width="{f(w)}" {a}/>'
def wire(P,s,w,a=''):return path('M'+' '.join(map(xy,P)),'none',s,w,a)
def poly(P,c,s='none',w=1,a=''):return path('M'+' '.join(map(xy,P))+'Z',c,s,w,a)
def oval(x,y,r,b,c,s='none',w=1,a=''):
    return f'<ellipse cx="{f(x)}" cy="{f(y)}" rx="{f(r)}" ry="{f(b)}" fill="{c}" stroke="{s}" stroke-width="{w}" {a}/>'
def dot(x,y,r,c,s='none',w=1,a=''):return oval(x,y,r,r,c,s,w,a)
def rect(x,y,w,h,c,s='none',b=1,a=''):return f'<rect x="{f(x)}" y="{f(y)}" width="{f(w)}" height="{f(h)}" fill="{c}" stroke="{s}" stroke-width="{b}" {a}/>'
def g(t,a):return '<g '+a+'>'+t+'</g>'
def tr(x,y,t,k=1,angle=0):return g(t,f'transform="translate({xy((x,y))}) rotate({f(angle)}) scale({round(k,3)})"')
def fade(o):return f'opacity="{o}"'
def text(x,y,t,z,c=LIGHT,b=400,at='middle',sp=0,halo='none',hw=0,face='Liberation Serif',ital=False):
    return f'<text x="{f(x)}" y="{f(y)}" font-size="{z}" fill="{c}" font-weight="{b}" text-anchor="{at}" font-family="{face}" font-style="{"italic" if ital else "normal"}" letter-spacing="{sp}" stroke="{halo}" stroke-width="{hw}" style="paint-order:stroke fill">{escape(str(t))}</text>'
def sans(x,y,t,z,c=LIGHT,b=700,at='middle',sp=1):return text(x,y,t,z,c,b,at,sp,face='Liberation Sans')
def use(id,x,y,k=1,a=0):return f'<use xlink:href="#{id}" transform="translate({xy((x,y))}) rotate({a}) scale({round(k,3)})"/>'
def sym(id,content):return g(content,f'id="{id}"')
def grad(n,colors,circular=False):
    kind='radialGradient' if circular else 'linearGradient'
    att='' if circular else 'x1="0" x2=".35" y1="0" y2="1"'
    return f'<{kind} id="{n}" {att}>'+join(f'<stop offset="{i/(len(colors)-1)}" stop-color="{v[0]}" stop-opacity="{v[1]}"/>' for i,v in enumerate(colors))+f'</{kind}>'
def star(x,y,r,s,n=4):
    return [(x+sin(i*pi/n)*(s if i%2 else r),y-cos(i*pi/n)*(s if i%2 else r)) for i in range(2*n)]
def rose(x,y):
    t=dot(0,0,45,DARK,GOLD,2)+dot(0,0,38,'none','#a8854f',1)
    for i in range(32):
        a=i*pi/16
        t+=wire([(cos(a)*42,sin(a)*42),(cos(a)*36,sin(a)*36)],GOLD,1)
    for i in range(8):
        h=34 if i%2 else 55
        t+=tr(0,0,poly([(0,0),(-7,-8),(0,-h)],LIGHT,GOLD,.7)+poly([(0,0),(7,-8),(0,-h)],'#bc8242',GOLD,.7),1,i*45)
    return tr(x,y,t+dot(0,0,5,'#8b311c',GOLD)+text(0,-59,'N',20,DARK,700,halo=LIGHT,hw=3))
def badge(x,y,n,kind,r=15):
    col={'h':'#924423','s':'#205b62','w':'#56672a','m':'#703557','o':'#352966','g':'#354768'}[kind]
    t=dot(1,2,r+1.6,'#31221a','none',1,fade(.46))+dot(0,0,r+1,col,LIGHT,2)+dot(0,0,r-2,'none',GOLD,.8)
    return tr(x,y,t+text(0,6,n,18,LIGHT,700))
def icon_defs():
    r=Random(81);S=''
    for i,(shade,mid,tip) in enumerate([('#213e37','#3f6744','#79904c'),('#3e4a29','#83933e','#c5bd55'),('#623a22','#ba5e26','#eea841'),('#283e34','#57734a','#a7aa56'),('#21392c','#45603b','#8b932f'),('#373a2a','#88602c','#cd8d33')]):
        a=oval(4,1,13,5,'#403520','none',1,fade(.29))+path('M0 0v-19','none','#483023',3)
        a+=oval(0,-15,10,10,shade,INK,1)
        for j in range(7):
            x=cos(j*.898)*8;y=sin(j*.898)*6-16
            a+=dot(x,y,6,mid if y<-14 else shade,shade,.9)
        for j in range(9):
            x=r.randint(-11,5);y=r.randint(-25,-15)
            a+=dot(x,y,r.randint(2,5),tip if j%2 else mid)
        S+=sym('oak'+str(i),a)
    for i,(shadow,mid,high) in enumerate([('#142f30','#305144','#537260'),('#293831','#506138','#87954c'),('#223735','#355649','#67866b')]):
        a=oval(4,1,10,4,INK,'none',1,fade(.25))+wire([(0,0),(0,-29)],INK,2.4)
        for j in range(4):
            w=12-2*j;y=-5-7*j
            a+=poly([(-w,y),(0,y-18),(w,y),(3,y-2),(1,y+2),(-5,y-2)],shadow,'#1f362a',.6)+poly([(-w,y),(0,y-18),(2,y-2),(-3,y-5)],mid)+poly([(-w,y),(-1,y-17),(-5,y-6)],high)
        S+=sym('fir'+str(i),a)
    a=oval(3,3,7,9,'#292611','none',1,fade(.24))+dot(0,0,8,'#525632','#483c25',1)+dot(-2,-2,6,'#8b984d')+dot(-4,-3,3,'#c6c16c')
    S+=sym('planTree',a)
    for i in range(4):
        t=''
        for j in range(6):
            x=r.uniform(-18,18);y=r.uniform(-8,8)
            t+=path(f'M{xy((x,y))}q5 -3 10 0t12 0','none','#def2cc',r.choice([.6,.9,1.3]))
        S+=sym('wake'+str(i),g(t,fade(.53)))
    return S
class Page:
    def __init__(self,name,kind,mode):
        self.name=name;self.city=kind=='stadt'
        self.mode=mode;self.author=mode in ['bild','plan']
        self.night=mode in ['frueh','spaet']
        self.plan=mode=='plan'
        self.tilt=.82 if self.city and not self.plan else 1
        self.r=Random(331 if self.city else 811)
        self.body=[];self.layers=0
        self.defs=grain+icon_defs()+grad('frame',[(DARK,1),('#102329',1),('#203c3c',1)])+grad('land',[('#c6bc79',1),('#acaa64',1),('#d6b373',1)])+grad('paper',[('#efe0b3',1),('#e6c88b',1),('#d4af72',1)])+grad('water',[('#244d58',1),('#397c82',1),('#356b79',1)])+grad('glow',[('#fff1a3',.93),('#ffb749',.38),('#ff922d',0)],True)+grad('shade',[('#142b28',.6),('#26201a',0)],True)+grad('fog',[('#fff4bf',.7),('#fff2c4',0)],True)
        self.defs+='<clipPath id="crop">'+rect(0,0,1500,1100,'white')+'</clipPath>'
        self.layer('Träger',rect(0,0,2020,1320,'url(#frame)'),False)
    def layer(self,name,t,crop=True):
        self.layers+=1
        if crop:t=tr(34,143,g(t,'clip-path="url(#crop)"'))
        self.body.append(g(t,f'inkscape:groupmode="layer" inkscape:label="{escape(name)}" id="feld{self.layers}"'))
    def y(self,y):return 550+(y-550)*self.tilt
    def flat(self,t):return g(t,f'transform="translate(0 {f(self.y(0))}) scale(1 {self.tilt})"')
    def edge(self,entries,headline,sub,note,foot):
        H=1320;cx=1774
        a=rect(9,9,2002,1302,'none',GOLD,2)+rect(17,17,1986,1286,'none','#988666')
        a+=rect(31,140,1506,1106,'none',GOLD,3)+rect(38,147,1492,1092,'none',INK,2)
        for x,y,n in [(34,143,0),(1534,143,90),(1534,1243,180),(34,1243,270)]:
            a+=tr(x,y,path('M0 80V0H80Q22 12 0 80',DARK,GOLD,2)+poly([(7,7),(7,48),(17,17),(48,7)],GOLD)+dot(12,12,4,DARK),1,n)
        a+=sans(58,55,'AVERETH   /   DUSKREACH     •     ATLAS  III',17,GOLD,700,'start',3.3)
        a+=text(54,118,headline,65,LIGHT,700,'start',.5)+text(1516,106,sub,31,GOLD,400,'end',ital=True)
        a+=sans(cx,59,'AUTORENBLATT' if self.author else 'WISSENSPROBE',17,GOLD,700,'middle',3.8)
        a+=text(cx,110,note,34,LIGHT,700)
        def rule(y):
            return path(f'M1574 {y}h176m48 0h176','none',GOLD,1.2)+poly(star(cx,y,14,4),GOLD)
        a+=rule(142)+rule(1134)
        step=min(97,960/len(entries))
        for i,(key,name,detail,kind) in enumerate(entries):
            y=170+step*(i+.48)
            a+=badge(1598,y-5,key,kind,17)+text(1630,y-7,name,25,LIGHT,700,'start')+text(1630,y+18,detail,20,'#b7d3c7',400,'start')
        if len(entries)<=8:
            y=200+step*len(entries)
            quote=['„Leg die Hand auf das Holz,','wenn du heimkommst.“'] if self.city else ['„Halt dich an die weißen Steine,','bis die Straße grün wird.“']
            a+=rule(y)+text(cx,y+63,quote[0],25,GOLD,ital=True)+text(cx,y+99,quote[1],25,GOLD,ital=True)
            if len(entries)<7:
                t=dot(0,0,88,'none',GOLD,1)+dot(0,0,81,'none',GOLD,1.5,'stroke-dasharray="1 5"')
                for i in range(-2,3):
                    t+=tr(0,0,poly(star(i*18,-42+abs(i)*5,6,2),GOLD))
                t+=path('M-65 -13H65V15H54Q36 -14 18 15H12Q0 -13 -12 15H-18Q-36 -14 -54 15H-65Z',GOLD)
                for i in range(3):t+=path(f'M-50 {25+i*10}q8 6 16 0t16 0t16 0t16 0t16 0t16 0','none',GOLD,2.1)
                a+=tr(cx,y+235,t,.82)
        a+=text(1774,1184,foot[0],23,GOLD,700)+text(1774,1217,foot[1],20,LIGHT,ital=True)
        a+=sans(52,1285,'ASCHBRÜCKENMARK     /     '+('STADT' if self.city else 'UMLAND'),16,GOLD,700,'start',2.4)
        a+=text(1512,1285,foot[2],21,LIGHT,400,'end',ital=True)
        a+=sans(1774,1285,'STUDIE     ·     '+self.name.upper().replace('_','   /   '),14,'#bfcebc',700,'middle',1.7)
        self.layer('Rahmen und Legende',a,False)
        self.layer('Papierkorn',rect(0,0,2020,H,'url(#grain)','none',1,fade(.51)),False)
    def save(self,title):
        doc='<svg xmlns="http://www.w3.org/2000/svg" xmlns:inkscape="http://www.inkscape.org/namespaces/inkscape" xmlns:xlink="http://www.w3.org/1999/xlink" width="3232" height="2112" viewBox="0 0 2020 1320" stroke-linecap="round" stroke-linejoin="round"><title>'+title+'</title><defs>'+self.defs+'</defs>\n'+'\n'.join(self.body)+'</svg>\n'
        ET.fromstring(doc.encode())
        (ROOT/'karten'/(self.name+'.svg')).write_text(doc)
        print(self.name,len(doc))
