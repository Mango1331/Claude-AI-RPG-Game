"""Fiktives Leben am Greywater. Unabhängig vom Autorenblatt und vom Produkt."""
from basis import *
HEIM=[
('D','Rain House','Unser Haus in Spindle End','o',319,875,'homes'),
('E','Blue Last','Meine Werkstatt am Wasser','o',900,635,'hall'),
('F','Hof der Färberin','Lehrstunden bei Nera','o',304,704,'ward')]
def stadtblatt():
    b=Page('heimkehr','stadt','heimkehr')
    stadt.layout(b)
    b.layer('In dieser Geschichte',join(landmark(x,b.y(y),kind,False) for _,_,_,_,x,y,kind in HEIM))
    a=rose(99,129)+join(text(x,b.y(y),name,20,LIGHT,700,sp=2,halo=INK,hw=5) for x,y,name in stadt.DIST)
    for x,y,name,ang in [(616,140,'Greywater',54),(1102,310,'Crag Beck',-21),(686,925,'Greywater',-62)]:
        a+=tr(x,b.y(y),text(0,0,name,24,DARK,700,halo=LIGHT,hw=5,ital=True),1,ang)
    b.layer('Viertel und Ufer',a)
    a='';e=[]
    for n,name,detail,k,x,y,kind,*_ in stadt.PLACES+HEIM:
        if n in ('6','7','11','12','13','14','15','16'):continue
        if n=='B':detail='Treffpunkt unserer Gruppe'
        if n.isnumeric():n=str(len(e)+1)
        e.append((n,name,detail,k))
        a+=badge(x,b.y(y)-(44 if n=='1' else 0 if n in '4ABC' else 21),n,k,16)
    b.layer('Vertraute Orte · Auswahl',a)
    b.edge(e,'Ashbridge','Ein Schlüssel für das Westufer','Nach Jahren',['A – F  ·  Nur hier erzählt','Bekannter Ausschnitt  ·  Tag','Vom Waschhof zum eigenen Haus   ·   Ein mögliches Leben am Greywater'])
    b.save('Ashbridge · Heimkehr nach Jahren')
def wissen():
    b=Page('feldbuch','umland','spaet')
    b.night=False;b.plan=True
    umland.relief(b);umland.woodland(b);umland.tracks(b)
    b.plan=False
    e=umland.annotation(b)
    a=''
    for x,y,n,k in [(198,281,'Rehe','hoof'),(1151,946,'Felskrähen','bird')]:
        a+=umland.prints(x,y,k)+text(x,y+43,n,22,'#77331c',700,halo=LIGHT,hw=5,ital=True)
    b.layer('Eigene Beobachtungen',a)
    b.edge(e,'Ashbridge · Umland','Zwei Beobachtungen im Feldbuch','Fährtenblatt',['A und B  ·  Lokale Funde','Norden oben   ·   2 × 5 km','Ein Trittsiegel im Klee, drei Rufe am Kalk. Kein Hinweis auf den heutigen Standort.'])
    b.save('Ashbridge · Fährten aus eigener Kenntnis')
if __name__=='__main__':stadtblatt();wissen()
