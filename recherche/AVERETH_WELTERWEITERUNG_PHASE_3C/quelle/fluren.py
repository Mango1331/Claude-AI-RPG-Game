"""Autorenvorschläge zu Milieu und durchschnittlicher Gefahr. Keine Begegnungsregeln."""
from teilung import *
# Zwei gewöhnliche Begleiter des Habitats und zwei mögliche fantastische Familien.
H={
'a':('Ackerflur und Stoppeln','Rebhühner, Wachteln','Feldhasen, Lerchen','Kornwichtel','Ährenschleime'),
'e':('Hecken, lichte Haine und Weiden','Rotfüchse, Hasen','Rehe, Elstern','Heckenkobolde','Dornläufer'),
'u':('Windige Kuppen und Grasrücken','Wiesenpieper, Feldmäuse','Wiesel, Falken','Windgeister','Kammgreife'),
'w':('Mischwald mit altem Unterholz','Waldkäuze, Dachse','Hirschkühe, Baummarder','Rindenwandler','Waldgeister'),
'p':('Dunkle Nadelwälder und Windbruch','Schneehasen, Eulen','Eichhörnchen, Habichte','Harzschleime','Nadelluchse'),
'r':('Felsbänder, Schutt und Spalten','Felsenkrähen, Eidechsen','Falken, Steingeißen','Geröllwächter','Felsottern'),
'h':('Firn, Hochweiden und Eisabbrüche','Schneehühner, Hermeline','Alpendohlen, Schneehasen','Frostwürmer','Eisgreife'),
'b':('Flussauen und Kiesbänke','Biber, Eisvögel','Wasseramseln, Otter','Kieslinge','Flussschleime'),
'm':('Ried, Torf und flache Tümpel','Rohrdommeln, Kröten','Libellen, Sumpfohreulen','Moorlichter','Schlammgeister'),
'l':('Binnensee und flache Ufer','Barsche, Haubentaucher','Kleinfische, Reiher','Wasserschatten','Schilfschleime'),
'o':('Offenes Tiefwasser im Binnensee','Seeforellen, Tauchenten','Saiblinge, Blässhühner','Spiegelaale','Tiefenlichter'),
'c':('Steilküste und Brandung','Möwen, Kormorane','Tölpel, Klippenkrebse','Klippenrochen','Gischtgeister'),
'i':('Eisbuchten und kalte Küsten','Robben, Eisenten','Lummen, Sturmvögel','Eisrochen','Frostschatten'),
's':('Salzsand und flache Küsten','Strandläufer, Krabben','Möwen, Plattfische','Glasquallen','Riffnattern'),
'v':('Warmer Sinter und Dampfrisse','Mauereidechsen, Käfer','Fledermäuse, Motten','Schlackengeister','Glutkäfer')}
D=['','ruhig','erhöht','gefährlich','sehr gefährlich']
COLOR4=['','#25665e','#966c16','#af4728','#6a264a']
def prepare(k,ed):
    rows=split(k);r,c,s,w=land(k)
    for i,(row,region2) in enumerate(zip(rows,r),1):
        parent=row['landschaft'];marks=ed[parent]
        assert len(row['teile'])==len(marks),parent
        row.update(nr=i,leitfauna=region2[4])
        for j,(patch,item) in enumerate(zip(row['teile'],marks)):
            short,name=item.split(' ',1);hab,risk=short[0],int(short[1])
            biome,*beasts=H[hab];h=seed(name)
            assert hab!='b' or patch['fluesse'],name
            assert hab not in 'ol' or patch['seen'],name
            patch.update(zeichen=f'{i:02}'+chr(97+j),name=name,typ=hab,habitat=biome,
                gefahr=risk,eindruck=D[risk],tiere=beasts[h%2],familie=beasts[2+(h//3)%2])
    return rows
def write(k,rows):
    dump('gebiete/'+k+'.json',rows)
    doc=['# '+BLATT[k][1]+' · Landschaftsbuch',
         'Die Angabe Nord, Ost usw. bezeichnet die Lage des Schwerpunkts innerhalb der Landschaft. Angegeben sind gerundete Fläche und Ausdehnung West–Ost × Nord–Süd, einschließlich Binnengewässern. Zahlen und Buchstaben gelten nur in diesem Blatt. Tiere und Kreaturen sind Beispiele. Die übliche Gefahr ist eine Einschätzung für die Redaktion.']
    for row in rows:
        lines=['| Zeichen | Teilgebiet und Lage | km² · km × km | Lebensraum | Tiere · mögliche Familie | Übliche Gefahr | Bezug zur Landeskarte |','|---|---|---|---|---|---|---|']
        doc.append(f"## {row['nr']:02} · {row['landschaft']}")
        doc.append('In der Landschaft sind '+row['leitfauna']+' prägend. '+('Ein Teil der inneren Grenzen folgt dem Verlauf von '+', '.join(row['grenzwasser'])+'.' if row['grenzwasser'] else 'Die inneren Übergänge sind Geländeentwürfe.'))
        for p in row['teile']:
            ref=', '.join(p['bezug']+p['fluesse']+list(p['seen'])+p['wege']) or '–'
            lines.append('| {zeichen} | **{name}** · {lage} | {km2} · {breite} × {hoehe} | {habitat} | {tiere} · {familie} | {eindruck} | '.format(**p)+ref+' |')
        doc.append('\n'.join(lines))
    (ROOT3C/'beschreibungen'/(k+'.md')).write_text('\n\n'.join(doc)+'\n')
def verify():
    allnames=set();risk=Counter();count=Counter();borders=0
    mass=list(LAND.values())[0].Clone()
    for a in list(LAND.values())[1:]:mass=mass.Union(a)
    for k in BLATT:
        r,c,s,w=land(k)
        assert len(c)==len(chunk(k))
        refs=set()
        for row,cell,source in zip(chunk(k),c,r):
            assert source[3]==row['landschaft']
            shapes=[];count[len(row['teile'])]+=1
            if row['grenzwasser']:borders+=1
            for p in row['teile']:
                shape=polygon(p['ring']);n=p['name']
                assert n not in allnames and n not in s,n
                allnames.add(n);risk[p['gefahr']]+=1
                assert shape.IsValid() and shape.GetGeometryName()=='POLYGON' and shape.GetArea()>0
                assert shape.Contains(point(p['schild']))
                if p['typ'] in 'cis':assert shape.Distance(mass.Boundary())<1e-6,n
                assert all(shape.Distance(point(s[a][0]))<1e-6 for a in p['bezug'])
                refs.update(p['bezug']);shapes.append(shape)
            total=shapes[0].Clone()
            for g0 in shapes[1:]:total=total.Union(g0)
            assert total.SymDifference(cell).GetArea()<.00001
            assert abs(sum(a.GetArea() for a in shapes)-total.GetArea())<.00001
        assert refs=={n for n,(p,t) in s.items() if t!='G'},(k,refs.symmetric_difference(s.keys()))
    print(len(allnames),'Fluren',dict(sorted(count.items())),dict(sorted(risk.items())),borders,'mit Flussnaht')
if __name__=='__main__':
    ed={row.split('|')[0]:row.split('|')[1:] for row in (ROOT3C/'quelle/fluren.txt').read_text().splitlines() if row and row[0]!='#'}
    assert len(ed)==98
    for k in BLATT:write(k,prepare(k,ed))
    verify()
