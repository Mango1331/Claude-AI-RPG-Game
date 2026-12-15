"""Illustrative Stadtviertel. Koordinaten beziehen sich nur auf die Zeichnungen."""
from math import dist

# In Ashbridge orientieren sich die beiden Ufer an Greywater, Hauptweg und Mauer.
# Punkte im alten Bildraum vor Verkürzung der Vogelschau.
BRUECKE=[
 ('Bell Heights',[(165,335),(285,220),(428,148),(555,179),(643,345),(665,392),(510,396),(394,421),(270,370)]),
 ('Hearth Row',[(107,531),(165,335),(270,370),(394,421),(510,396),(665,392),(689,477),(690,539),(538,528),(403,516),(250,506)]),
 ('Marktviertel',[(107,531),(250,506),(403,516),(538,528),(690,539),(760,539),(760,609),(690,609),(671,713),(548,663),(419,684),(302,738),(142,709)]),
 ('Spindle End',[(142,709),(302,738),(419,684),(548,663),(671,713),(681,855),(575,912),(381,925),(236,835)]),
 ('Hunters’ Rise',[(810,507),(955,425),(1148,375),(1283,412),(1401,548),(1368,695),(1231,682),(1132,728),(1058,642),(940,665),(879,655),(810,604)]),
 ('Kingsyard',[(1058,642),(1132,728),(1231,682),(1368,695),(1362,747),(1281,880),(1105,963),(925,902),(948,752)]),
 ('Low Hides',[(810,604),(879,655),(940,665),(1058,642),(948,752),(925,902),(821,792)])]
# Namen der neuen Bildbereiche. Pro Form zwei oder drei, je nach Siedlung.
BAU={
 'vale':('Glockenhof','Wagenanger','Zunftring'),
 'cael':('Lichthof','Schleifergasse','Lesekreis'),
 'dusk':('Wachhof','Trägerzeile','Sammelring'),
 'ash':('Warmstufen','Kühlschatten','Feuerrund'),
 'fang':('Tragkrone','Windsteg','Wurzelkreis'),
 'nord':('Feuerhof','Leeseite','Winterring'),
 'sued':('Tuchhof','Schattenzeile','Lagerring')}
def zellen(d,marks,labels):
    """Halbebenen bis zur Mittelsenkrechten benachbarter Viertelzentren."""
    if d['name']=='Ashbridge':
        return [(n,[(x,round(550+(y-550)*.82,2)) for x,y in ring]) for n,ring in BRUECKE]
    if d['art']=='Dorf':return []
    if not labels:
        # Weit entfernte Baugruppen als Kerne, der erste enthält das Wahrzeichen.
        cluster=[marks[0]]
        for _ in range(2 if d['form']=='P' else 1):
            cluster.append(max(marks,key=lambda x:min(dist(x,p) for p in cluster)))
        labels=list(zip(BAU[d['land']],cluster))
    xs,ys=zip(*(marks+[p for n,p in labels]))
    x,X=max(22,min(xs)-168),min(1478,max(xs)+168)
    y,Y=max(22,min(ys)-165),min(1078,max(ys)+165)
    res=[]
    for name,p in labels:
        ring=[(x+90,y),(X-90,y),(X,y+85),(X,Y-85),(X-90,Y),(x+90,Y),(x,Y-85),(x,y+85)]
        for _,q in labels:
            if p==q:continue
            def signed(v):
                return sum((2*v[i]-p[i]-q[i])*(q[i]-p[i]) for i in [0,1])
            new=[]
            for a,b in zip(ring,ring[1:]+ring[:1]):
                s,t=signed(a),signed(b)
                if s<=0:new.append(a)
                if (s<=0)!=(t<=0):
                    new.append(tuple(round(i+s*(j-i)/(s-t),3) for i,j in zip(a,b)))
            ring=new
        res.append((name,ring))
    return res
