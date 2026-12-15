"""Feste Ausschnitte der Landesgeometrie plus lokale Motive und Auslegungen."""
from stadtblatt import *
G={}
def szene(id,k,name,sub,xyz,labels,groups,paths,marks,story,again):
    G[id]=dict(k=k,n=name,t=sub,xyz=xyz,labels=labels,groups=groups,paths=paths,marks=marks.strip().splitlines(),story=story,again=again)
szene('vale','vale','Alder Vale','Der Ritt zu den beiden Gräbern',(890,596,36),
 [(570,178,'Alder'),(330,275,'Pipwater'),(1104,610,'Alder'),(1236,831,'Kronstraße'),(921,299,'KING’S ORCHARDS')],
 'oak 370 160 185 103/oak 485 920 420 150/oak 129 535 182 128/oak 1209 191 235 185/hill 366 481 173 88/hill 1250 1002 256 73',
 '265,400 350,465 462,550/750,550 881,401 1042,369 1203,450/942,647 795,785 598,841',
 """
Alderwatch|town|Westglocke und Mühlen
Old Crown Catacombs|cairn|Unter der alten Kapelle
Bellwater Crypt|cave|Gewölbe flussabwärts
265 400|Stilt Mill|mill|Erlenpfähle im feuchten Grund
1042 369|The Low Press|farm|Fallobst der Krone
1203 450|Wolf Pear|root|Laubwölfe in den Birnbäumen
598 841|Vigil Field|tent|Knappenlager am Waldrand
795 785|Grey Cross|shrine|Pilger geben die Last weiter
""",
 'Zehn Kilometer westlich von Alderwatch wartet die alte Kapelle. Eine junge Ordensreiterin tauscht hier das Pferd gegen einen Packesel. Der alte Graue ist das einzige Tier, das mit einem Pilger auf dem Rücken ruhig bleibt, wenn im Birnenast ein Laubwolf aufsteht. Jemand hat gerade seine Satteldecke aus der Krypta im Osten gebracht.',
 'Am Grey Cross tauschen Pilger eine Last. Man könnte hier zum ersten Mal einen fremden Schild tragen und viel später den eigenen einer Knappin anvertrauen. Dazwischen liegt genug friedliches Land für eine Mosternte mit Freunden.')
szene('hills','cael','Spring Hills','Zwei Zugänge zum Licht',(646,504,31),
 [(245,692,'Glassmere'),(1323,148,'Blue Tarn'),(1048,563,'Twin Spill'),(614,341,'Passweg'),(932,416,'Bruchpfad')],
 'rock 364 231 233 137/rock 897 182 172 114/rock 1344 788 216 181/oak 897 891 185 184/fir 530 522 126 222/fir 1226 700 202 142',
 '688,643 548,493 470,324/998,209 1115,378 1246,482/688,953 861,840 988,746',
 """
Glassmere|town|Lichter am Ostufer
Glimmerdeep Grotto|cleft|Quellbecken am Höhlentor
Singing Seam|crystal|Singender Aufschluss
470 324|Fang Light|pit|Felsottern im Abraum
548 493|The Low Window|crystal|Blick in die Kristallader
1115 378|Moult Shelf|cave|Brut der Kristallkäfer
1246 482|Spill House|lodge|Blaue Mäntel am Pegel
988 746|False Moon|pool|Schleime in Spiegelpfützen
""",
 'Vom Low Window sieht man durch die Ader in die klare Quelle. Ein Mann klaubt tief unten Lichtflecken auf und steckt sie ein. Ein guter Platz für einen ersten Ausflug mit der Akademie, aber auch für eine Jagd auf den Schatten, den er dabei verloren hat.',
 'Ein Käferpanzer ist leicht zu verkaufen. Wer stattdessen eine Häutung am lebenden Kristall beobachtet, könnte später in Glassmere einen Spiegel erkennen, in dem noch ein Käfer wächst. Eine gemeinsame Nacht am Aufschluss kann aus einem Rivalen einen Lehrer machen.')
szene('fen','dusk','Long Fen','Der helle Rücken im Schilf',(1225,980,16),
 [(114,675,'Greywater'),(1249,433,'Moth Lake'),(1089,935,'Eelwater'),(524,469,'Binsenweg'),(750,694,'PALE BANKS')],
 'reed 735 477 247 375/reed 260 734 217 287/reed 1306 844 226 142/fir 934 60 286 136/oak 269 377 111 91',
 '542,1014 399,833 336,718 397,580/542,792 745,833 932,763/542,228 693,173 810,273',
 """
Reedcross|farm|Hausboote am Binsenweg
Snappers Reach|pool|Bisskerben an den Stämmen
399 833|Half Oar|hut|Unterschlupf der Flößer
336 718|Sunk Pens|ruin|Wasser in den Gehegen
397 580|White Clutch|shrine|Bewachte Schildkröteneier
745 833|Long Sleep|tent|Mückenfreies Nachtlager
932 763|Broken Stern|wreck|Zerbrochenes Jagdboot
693 173|Frog Seat|pool|Chor der Moorfrösche
810 273|Mud King|cave|Spuren eines alten Männchens
""",
 'Eine Schnappschildkröte hat sich mit einem Jagdboot verbissen und zieht es quer durchs Moor. Das Tier ist so alt, dass auf seinem Panzer ein Weidenbusch wächst. Zwischen den Zweigen hält sich die Mannschaft fest. Wer die helle Bank ansteuert, gerät mitten ins Gelege.',
 'Ein Flößer kann zeigen, wie man nachts am abreißenden Froschchor die Spur eines Schwimmers hört. Wenn der Alte Jahre später stirbt, wollen die Leute seinen schwimmenden Garten bewahren. Eine kleine wachsende Insel wäre ein gutes Zuhause für jemanden, der hiergeblieben ist.')
szene('stair','ash','Red Stair','Die lebenden Stufen des Emberback',(1425,690,15),
 [(1169,420,'Redwater'),(844,280,'Rote Treppe'),(1031,1015,'Kupferweg'),(489,454,'EMBERBACK')],
 'lava 239 294 255 216/lava 648 723 311 277/lava 1307 231 248 185/fir 105 831 163 202',
 '1410,895 1184,834 1055,715 765,700 464,554 337,380/1055,715 916,573 866,436/765,700 558,857 482,973',
 """
Stairfoot|stone|Dorf an der Handelsstraße
Red Stair|pit|Stufen aus rotem Sinter
1184 834|Downwind|tent|Schutz der Träger
1055 715|Skin of Fire|vent|Nester der Glutkäfer
464 554|Hollow Stepstone|cave|Hohl klingende Platten
337 380|Red Glass|crystal|Noch warmes Vulkanglas
916 573|Breathing Pit|cleft|Dampf aus dem Gestein
866 436|Three Tongs|kiln|Wandernde Meisterschmiede
558 857|Echo Cut|pit|Aufgegebener Schurf
""",
 'Die ersten Glutkäfer fliegen gegen den Wind, bis ihre Panzer auskühlen. Wer sie mit bloßem Blick verfolgt, entdeckt hinter der Dampfwolke eine ganz neue rote Stufe. Unter ihr liegt ein riesiger, noch weicher Abdruck. Die Meisterin formt aus der heißen Masse eine Glocke, die auf die Schritte des unbekannten Tiers antwortet.',
 'Auf der ersten Fahrt reichen Glasproben für eine Lehrstunde. Auf einer späteren könnte eine Gruppe den Steinriesen beim Aufstehen begleiten und versuchen, die wandernde Schmiede auf seinem Rücken zu halten. Der Kupferweg bleibt unabhängig vom Ausgang vorhanden.')
szene('doe','fang','Doe Mirror','Die Gärten unter den Reusen',(325,700,17),
 [(501,510,'Doe Mirror'),(1178,100,'Pale Root'),(1105,886,'Fellweg'),(1325,832,'Hainweg')],
 'oak 229 206 305 221/oak 1219 901 359 231/oak 1186 351 341 202/reed 800 615 302 325/reed 42 649 129 368',
 '1056,686 887,618 859,401 1077,273 1379,227/1056,686 807,850 772,981',
 """
Little Reed|pod|Pfahldorf am Fellweg
Otter Maze|cave|Gänge hinter den Reusen
887 618|Cat Step|root|Lauerplatz der Schilfkatzen
859 401|Fry Nets|pool|Schonwasser für Jungfische
1077 273|The Hollow Ear|tree|Horchnest am Zufluss
551 698|Glass Garden|bubble|Luftgarten tief im See
368 392|Drifting Bell|bubble|Glockenton unter Wasser
807 850|Tall Sleep|pod|Trockenes Nest für Gäste
""",
 'Ein Fischschwarm nimmt die Form eines offenen Mundes an. Unten zieht ein Kind an einer Glockenschnur. Wer am Ufer aufgewachsen ist, hat für solche Geschichten selten Zeit. Heute aber hört sogar die älteste Schilfkatze auf zu fressen. Vom Horchnest aus kann man der Antwort über das Wasser folgen.',
 'Manche Gäste wollen nur sehen, wie die Otter die Reusen öffnen. Andere könnten die blasenförmigen Gärten unter der Oberfläche erreichen und dort eine Atemtechnik lernen. Die beiden hellen Zeichen im See sind eine Idee für den Untergrund der Autorenkarte. Auf dem Wasser muss man davon nichts sehen.')
szene('harp','nord','Harp Lake','Zwischen Saite und Eisgrat',(873,198,13),
 [(417,216,'Saitenpfad'),(960,278,'Narwhal'),(603,556,'Harp Lake'),(1189,910,'RIMEWALL')],
 'snow 370 964 481 206/snow 1140 941 329 168/snow 1396 211 215 136/fir 193 419 201 104/fir 732 266 199 81',
 '594,173 507,314 358,472/828,992 718,842 879,732 1023,784 1257,824/74,797 244,820 427,909',
 """
Gutstring|farm|Sehnenmacher am Nordhang
The Ninth Note|cave|Eingang am Schneegrat
Blue Scar|cleft|Gletscherspalte im Westen
358 472|The Long Bow|hut|Hütte der Saitenprüfer
244 820|Cold Choir|shrine|Steine mit Kerben
718 842|Last Breath|tent|Windschatten im Schnee
879 732|White Down|pool|Federn am Eisrand
1257 824|High Cradle|crystal|Horst der Eisgreife
""",
 'Ein Sehnenmacher spielt mit dem Eis im Duett. Nach der dritten Antwort zerreißt die Saite. Über dem See schlägt ein Eisgreif mit nur einem Flügel. Der andere hängt als gewaltiger gefrorener Schatten am Rand der Spalte. Eine kleine Expedition könnte den Greif aus dem Eis singen oder das verstummte Instrument zum ersten Mal in den Berg tragen.',
 'Im Sommer ist derselbe See ein guter Ort für ruhige Arbeit an Saiten und Netzen. Ein zurückkehrender Greif könnte sich an eine bestimmte Melodie erinnern. Ob ein Boot übersetzt oder das Eis trägt, entscheidet die jeweilige Situation.')
szene('fork','sued','Fork Marsh','Vom Treibholz bis zur untersten Flut',(920,931,18),
 [(194,370,'Crownwash'),(744,617,'East Mouth'),(921,808,'Speicherweg'),(1003,301,'FORK MARSH')],
 'reed 410 856 226 225/reed 983 620 175 241/reed 1248 156 304 118/oak 1396 548 179 167',
 '444,478 452,305 368,185/444,478 463,733 598,880/1146,982 1075,692 1138,511 1330,346',
 """
Twin Sills|farm|Zwei Tore am Damm
Thirteenth Gate|cairn|Stufen in den East Fans
Shell Willow|root|Weiden auf Muschelsand
452 305|Pale Timber|ford|Treibholz mit Eis im Kern
368 185|Drift House|hut|Sammler an der Gabel
463 733|Mud Dance|pool|Spuren der Schlammgeister
598 880|Lost Keel|wreck|Spanten unter dem Gras
1075 692|Crab Wells|pit|Gräben der Bohrkrabben
1138 511|Flute Wall|ruin|Das Wasser pfeift im Damm
""",
 'Ein Junge hat begriffen, dass man mit Treibholz aus dem Norden die Löcher im Damm wie eine Flöte spielen kann. Die Schlammgeister tanzen auf den Klang. Im Süden schiebt sich eine ganze Reihe alter Schiffsrippen durch die Wiese. Eine davon trägt den Namen des Boots, mit dem seine Großmutter gerade unterwegs ist.',
 'Die Suche nach den anderen Spanten kann bis in den überfluteten Saal hinter Thirteenth Gate führen. Wer lieber im Freien bleibt, hilft vielleicht einer Crew, ihr erstes Boot zu bauen. Bei der Heimkehr erkennt man es am Lied der Dammflöte.')

def geometry(d):
    x,y,z=d['xyz'];k=d['k'];r,c,s,w=land(k)
    def proj(p):return round((p[0]-x)*z+750,3),round((p[1]-y)*z+550,3)
    box=raum.polygon([(x+i/z,y+j/z) for i,j in [(-750,-550),(750,-550),(750,550),(-750,550)]])
    assert box.Within(raum.LAND[k])
    marks=[];fixed=set()
    for row in d['marks']:
        name,art,desc=row.split('|')[-3:]
        if row.count('|')==2:
            p=proj(s[name][0]);fixed.add(name)
        else:p=tuple(map(int,row.split('|')[0].split()))
        marks.append((*p,art,name,desc))
    assert fixed=={n for n,(p,t) in s.items() if box.Intersects(point(p))},(fixed,s.keys())
    shapes=[(key,[proj(p) for p in lake.GetGeometryRef(0).GetPoints()]) for key,lake in raum.LAKES.items() if box.Intersects(lake)]
    rivers=[(key,[proj(p) for p in seg.GetPoints()]) for key,river in RIVERS.items() for seg in parts(river.Intersection(box),'LINESTRING')]
    routes=[(name,typ,[proj(q) for q in seg.GetPoints()]) for typ,name,chain in w for seg in parts(line(raum.positions(chain,s)).Intersection(box),'LINESTRING')]
    return marks,shapes,rivers,routes
def scene(id):
    d=G[id];k=d['k'];b=sheet(id,False,k);r=b.r;z=d['xyz'][2]
    marks,lakes,rivers,routes=geometry(d)
    a=bg(b,k)
    peaks={'rock':('#475268','#928a7c','#fbebac'),'hill':('#6f5636','#bb9159','#edd289'),'snow':('#405c76','#94baca','#f2f6ec'),'lava':('#352433','#96523c','#fca84e')}
    reed=oval(0,0,26,6,'#304d3f','none',1,fade(.44))+path('M-29 3h54M-18 8H4M11 8h19','none','#f8eab9',1.8)
    for h in range(10):
        x=r.randrange(-19,19);y=r.randrange(-25,-5)
        reed+=wire([(x,0),(x+r.randrange(-6,7),y)],'#374d29' if h%2 else '#8b762d',2)+oval(x,y,1.8,4,'#91522e')
    b.defs+=sym('reed',reed)
    for typ,colors in peaks.items():
        for i in range(7):
            t=umland.peak(r,False,i)
            for before,after in zip(('#634933','#bd8d5b','#f7d893'),colors):t=t.replace(before,after)
            b.defs+=sym(typ+str(i),t)
    features=[]
    for group in d['groups'].split('/'):
        typ,*dims=group.split();x,y,w,h=map(int,dims)
        a+=oval(x,y,w*1.6,h*1.6,'url(#shade)')
        count=int(w*h/(620 if typ in peaks else 250 if typ=='reed' else 120))
        for i in range(count):
            angle=r.uniform(0,tau);l=r.random()**.57
            X,Y=x+cos(angle)*w*l*1.24,y+sin(angle)*h*l*1.37
            if typ in peaks:
                art=typ+str(r.randrange(7));size=(1.34-l*.7)*(.66 if typ=='hill' else 1.25)
            elif typ=='reed':
                art='reed';size=r.uniform(.65,1.3)
                if i%7==0:a+=oval(X,Y,35,13,'#56827a','#e8d2a0',1.5,fade(.64))
            else:art=tree(r,k) if typ=='oak' else 'fir'+str(r.randrange(3));size=r.uniform(.45,1.31)
            features.append((Y,use(art,X,Y,size)))
    if k=='vale':
        for i in range(6):
            for j in range(7):
                x,y=851+j*52+i*7,180+i*38
                features.append((y,use('oak2' if r.random()<.25 else 'oak1',x,y,1.4)))
    if k=='sued':
        for x,y in [(239,667),(835,289),(960,914),(1305,807)]:
            for i in range(3):a+=tr(x,y,join(rect(-90+22*j,22*i,20,20,r.choice(['#f8e6bf','#a2c2a8','#d99c73']),INK,1) for j in range(9)),1,x%48-20)
    if k=='ash':
        for i in range(17):a+=path(f'M204 {410+i*24}q260 -198 493 -67t302 0','none','#ffb860',4,fade(.55))
    b.layer('Flur und Erhebungen',a+join(t for _,t in sorted(features)))
    a=''
    for name,L in lakes:
        for i,c in [(17,'#614531'),(13,'#ecd096'),(6,'#214050'),(0,'url(#water)')]:a+=poly(L,c,c,i)
        b.defs+='<clipPath id="w'+name+'">'+poly(L,'white')+'</clipPath>'
        a+=g(join(use('wake'+str(i%4),r.randrange(1500),r.randrange(1100),r.uniform(.6,1.3)) for i in range(990)),f'clip-path="url(#w{name})"')
    for name,L in rivers:
        w=29 if name in ('alder','crown','delta','greywater','slag') else 17
        for i,c in [(9,INK),(7,LIGHT),(2,'#345565'),(0,'#46888c')]:a+=wire(L,c,w+i)
        a+=wire(L,'#cfebe2',1.4,'stroke-dasharray="17 5 7 11"')
    b.layer('Seen und Flüsse der Landeskarte',a)
    a=''
    for n,t,L in routes:
        for c,h in [(INK,3),('#ffdf9a',0)]:a+=wire(L,c,(12 if t=='T' else 8)+h)
        a+=wire(L,'#84472b',1.8,'stroke-dasharray="8 6"')
    for item in d['paths'].split('/'):
        L=[tuple(map(int,q.split(','))) for q in item.split()]
        a+=wire(L,LIGHT,5,fade(.8))+wire(L,INK,2.4,'stroke-dasharray="5 6"')
    b.layer('Wege und örtliche Pfade',a)
    a=rose(1365,106) if k=='dusk' else rose(99,123)
    for X,Y,label in d['labels']:
        a+=text(X,Y,label,27 if label.isupper() else 23,LIGHT if label.isupper() else DARK,700,sp=2 if label.isupper() else .9,halo=INK if label.isupper() else LIGHT,hw=5,ital=not label.isupper())
    length=10 if z>=30 else 20
    dx=length*z/raum.GEOM['kmPerUnit']
    a+=rect(40,1022,dx+33,55,DARK,GOLD,1.5,'rx="7"')+rect(56,1054,dx,8,LIGHT)+rect(56+dx/2,1054,dx/2,8,GOLD)+sans(56+dx/2,1047,str(length)+' km',17)
    b.layer('Schrift und Entfernung',a)
    a='';e=[]
    for i,(x,y,t,n,desc) in enumerate(marks,1):
        col='m' if t in ('cairn','cave','cleft','crystal','bubble') else 'g' if t in ('town','farm','pod','stone') else 's' if t in ('lodge','hut','tent','mill') else 'w'
        if t in ('pod','root','tree','vent','stone'):art=symbol(t,False)
        elif t=='crystal':art=crystal()
        elif t=='wreck':art=tr(0,0,vessel(),1.25,69)+wire([(-28,17),(39,10)],LIGHT,3)
        elif t=='bubble':art=dot(0,0,65,'url(#glow)')+dot(0,0,34,'#1c798b',LIGHT,2)+tr(0,6,dome(),.49)+dot(19,-44,8,'none',LIGHT,2)+dot(8,-66,5,'none',LIGHT,2)
        else:art=umland.vignette(t)
        a+=tr(x,y,art,1.21)
        e.append((str(i),n,desc,col))
        a+=badge(x-49 if x>100 else x+49,y-40,i,col,17)+text(min(1372,max(x,113)),y+53,n,25 if i<=2 else 22,INK,700,sp=.4,halo='#fff0c8',hw=5)
    b.layer('Schauplätze und Legendenzeichen',a)
    finish(b,k,'Erkundung',e,d['n'],d['t'],'Relief',[f'Blick ins Gelände',f'Norden oben  ·  2 × {length//2} km','Helle Doppellinie mit dunkler Spur  ·  Landesweg        Feine Punkte  ·  Lokaler Pfad'],{'vale':('„Nimm den Grauen,','der kennt den Weg.“'),'nord':('„Hörst du den See','oder spielt hier jemand?“'),'fang':('„Hörst du die Glocke,','schau nach den Fischen.“'),'cael':('„Was du im Licht siehst,','sieht auch dich.“')}.get(k,('','')))
if __name__=='__main__':
    for id in sys.argv[1:] or G:scene(id)
