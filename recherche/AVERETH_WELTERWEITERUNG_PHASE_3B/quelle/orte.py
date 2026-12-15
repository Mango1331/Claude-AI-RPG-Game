"""Handgezeichnete Blattskizzen in lokalen Zeichenkoordinaten, Norden oben.
Stadtboden, Mauerzüge, Gewässer mit Breite (0 = Fläche), Straßenzüge,
Schrift, Anker (x y Motiv | Name | Legende), Ortsgeschichte und Wiederkehr.
"""
ORTE={}
def pts(s):return [tuple(map(int,p.split(','))) for p in s.split()]
def eintrag(id,k,n,t,form,wall,water,ways,labels,sites,story,again):
    marks=[]
    for row in sites.strip().splitlines():
        p,name,detail=row.split('|');x,y,art=p.split()
        marks.append((int(x),int(y),art,name,detail))
    ORTE[id]=dict(k=k,n=n,t=t,ground=[pts(q) for q in form.split('/')],wall=[pts(q) for q in wall.split('/') if q],
        water=[(int(w),pts(path)) for w,path in water],ways=[pts(q) for q in ways.split('/')],
        labels=[(int(x),int(y),s) for x,y,s in [p.split(' ',2) for p in labels.split('/')]],marks=marks,story=story,again=again)
gl='464,210 790,133 1130,193 1345,367 1414,606 1291,845 1105,966 824,1004 531,930'
eintrag('glassmere','cael','Glassmere','Die Stadt der schwimmenden Lichter',
 gl+' 668,712 714,538 626,373',gl,
 [(0,'-60,-60 226,-60 443,183 542,281 683,429 728,540 695,651 602,799 494,974 351,1180 -60,1180'),(56,'1270,-50 1104,136 1062,268 960,354 891,461 718,532')],
 '770,-50 790,133 720,264 773,350 812,532 779,699 662,872 716,990 774,1150/1540,232 1345,367 1144,435 1010,541 812,532 670,563/1510,935 1291,845 1032,796 901,703 812,532/464,210 620,242 720,264 863,221 1053,240 1214,319 1345,367/580,370 773,350 885,313 1053,240/620,242 672,416 812,532/863,221 885,313 1010,541 1126,667 1201,724 1291,845/1144,435 1214,319/1414,606 1292,541 1144,435 1126,667 1032,796 953,897 824,1004/1292,541 1201,724 1374,675/629,715 779,699 901,703 1126,667/662,872 823,845 901,703/531,930 662,872 623,780/823,845 953,897 1105,966/773,350 690,426',
 '738 177 NORTH LENS/1147 395 HIGH BLUE/1180 600 PRISM ROW/874 765 CUTTERS’ BANK/694 948 LOW WICK/307 596 ~Glassmere/1018 128 ~Twin Spill/767 53 >Glimmerdeep/1373 939 >Roofmarket/849 1050 >Asterhall',
 """
625 302 dome|The Great Eye|Kuppel über dem Steilufer
1105 321 academy|Blue Academy|Hof der offenen Vorlesung
778 621 jewel|East Light|Schleiferhallen am See
625 756 pier|Lantern Steps|Boote für die Ertrunkenen
982 478 guild|Adventurers’ Guild|Anfragen aus den Hügeln
1032 611 market|Seven Colours|Kristallmarkt am Brunnen
1237 484 forge|Tin Star|Schmiede und feine Fassungen
1180 761 ward|Clear Jar|Apotheke und Augensalben
932 841 vats|Soft Blue|Sämischleder und Poliertuch
1274 665 dome|Double Shadow|Hof der arkanen Künste
791 277 inn|North Window|Herberge für Schürfer
743 898 homes|Reed Court|Zimmer am Schilfdach
979 231 tower|Split Gate|Wasserwache über dem Zulauf
""",
 'Nach Vollmond setzt jede Familie ein Licht für ihre Ertrunkenen aus. Ein Schürfer erkennt die Handschrift seiner noch lebenden Schwester in einem der gefalteten Boote. Wer mit ihm zur Glimmerdeep Grotto aufbricht, kann dort zuerst auf Felsottern treffen. Wer bleibt, kann im Great Eye lernen, wie sich Schrift über das Wasser spiegeln lässt.',
 'Im Reed Court teilen sich Lehrlinge ein dunkles Zimmer. Ein Tuch an der falschen Stelle macht es zur begehbaren Kamera. Jahre später könnte Alaric dort Linsen prüfen lassen, bei der jährlichen Schau einen eigenen Entwurf verteidigen oder selbst ein Licht zu Wasser lassen.')
al='155,547 223,323 456,189 777,165 1043,212 1253,388 1326,631 1160,873 863,956 511,900 266,765 155,547'
eintrag('alderwatch','vale','Alderwatch','Das letzte Läuten am Westtor',al,al,
 [(79,'539,-80 611,146 718,301 757,472 858,543 1021,600 1236,585 1580,526'),(38,'-80,55 225,185 418,352 577,396 757,472')],
 '-50,562 155,547 341,526 558,531 735,608 971,696 1160,873 1326,1150/-50,256 223,323 341,526 396,680 511,900 481,1140/456,189 491,332 558,531 551,704 511,900/777,165 836,332 924,412 1128,399 1253,388 1540,374/1043,212 924,412 971,696 863,956/266,765 396,680 551,704 735,608 814,457 836,332/551,704 712,840 863,956/735,608 712,840 971,696 1140,721 1326,631 1540,702/1140,721 1128,399/341,526 362,436 558,531/456,189 663,231 836,332/1043,212 1128,399/924,412 814,457 590,298 491,332',
 '349 622 WEST BELL/755 747 BARREL END/974 310 HIGH PRESS/546 267 ALDER RISE/1198 520 MILLRACE/610 88 ~Alder/294 188 ~Pipwater/154 472 >Old Crown/1424 323 >Obstgärten/1373 801 >Bellwater/1168 1043 >Crownheart/120 305 >Pippin',
 """
154 536 keep|Old Watch|Blick zur alten Kapelle
248 591 ward|Grey Lodge|Nachtbuch der Tempelwache
365 489 chapel|Dusk Bell|Graue Brüder am Westtor
521 615 market|Apple Ring|Mostproben am Brunnen
657 513 guild|Adventurers’ Guild|Aufträge am Mühlenarm
1060 537 wheel|The Seven Wheels|Sägewerk und Kornmühle
1197 675 vats|Black Peel|Erlenrinde und Leder
849 839 hall|Hoop House|Fassbinder und Schreiner
1132 324 toll|Crown Road Office|Briefe und Straßenberichte
657 269 ward|Foxglove|Apotheke am Oberwasser
384 806 forge|Red Nails|Werkhof für Beschläge
831 395 inn|Pip & Pint|Betten über dem Mostkeller
954 501 homes|Sparrow Yard|Mietstuben der Säger
1300 410 tower|Orchard Gate|Tor zu den Krongärten
""",
 'Die Westglocke läutet und eine ganze Reihe leerer Wagen rollt aus der Stadt. Die Fuhrleute holen Nachzügler von der alten Kapelle. Abenteuerlustige können sich der Suche anschließen, die Old Crown Catacombs erkunden oder dem jungen Fassbinder helfen, der jedes Jahr vergeblich mit einem bestimmten Namen an der Grey Lodge wartet.',
 'An der Werkbank neben den sieben Rädern hört man am Klang, wann ein Fass dicht ist. Ein Lehrling könnte denselben Trick bei einer hohlen Wand in der Bellwater Crypt versuchen. Später zimmert die Werkstatt vielleicht den Tisch für eine Wohnung über dem Sägeplatz. Die Grauen schließen in der Dämmerung das Westtor und erfragen bei Spätankünften das Anliegen. Das bleibt erzählter Brauch.')
