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

ch='133,434 219,267 475,187 528,92 1012,92 1192,166 1371,395 1373,765 1066,980 384,989 126,789 133,434'
eintrag('crownheart','vale','Crownheart','Die Stufen der Bittsteller',ch,ch,
 [(105,'1109,-80 1000,123 940,274 825,482 762,584 803,748 770,945 805,1200'),(71,'266,-60 441,165 532,282 597,451 762,584')],
 '-50,222 219,267 367,375 592,364 744,363 905,370 1100,361 1309,307 1560,135/737,-40 744,363 722,464 631,619 543,795 559,1140/133,434 367,375 327,581 318,708 244,881/367,375 464,471 525,555 631,619 940,620 1149,596 1372,586/831,92 854,230 744,363 658,251 644,92/399,281 658,251 854,230 1053,247 1192,166/126,789 318,708 543,795 726,845/218,267 240,562 327,581 525,555 446,379/318,708 525,555/384,989 440,865 543,795/1053,247 1100,361 1149,596 1102,812 1066,980 1005,1180/905,370 986,495 1149,596 1300,813 1540,971/1371,395 1266,476 1149,596/940,620 912,789 1102,812 1300,813/986,495 940,620 868,925 1066,980/1100,361 1266,476 1372,586',
 '746 142 THE CROWN/308 455 OLD HOUSES/503 703 BELLMOUTH/1113 513 HIGH ALMS/1003 894 RAFT YARD/461 236 ~Alder/999 136 ~Crownwash/138 211 >Alderwatch/883 52 >Charterford/1395 195 >Rookfair/1408 986 >Raft End/561 1064 >Maltrow',
 """
737 268 palace|The Crown Court|Hof über der Flussgabel
717 434 hall|Petition Steps|Vorlesung am Restday
513 616 temple|Three Bells|Tempel über dem Stromhafen
746 733 pier|First Quay|Gewichte beider Flüsse
387 782 market|Salt Yard|Salz aus den Downs
278 373 keep|The Nine Courts|Höfe der alten Häuser
992 552 guild|Great Guild Hall|Schlichter und Gastmeister
1165 443 temple|White Houses|Hospize der Heilerorden
1088 687 forge|Royal Mint|Prägung unter Aufsicht
967 310 hall|House of Measures|Gewichte und Pegelbriefe
351 560 chapel|First Vigil|Gelübde der Ritter
423 909 arena|Red Lists|Festplatz der Lanzenreiter
1206 727 homes|Wren Ward|Gästestuben der Heiler
936 854 inn|Two Silts|Flößer und Boten
""",
 'Zwei nasse Stiefel an einer Schnur hängen vor dem Hof. Wer an den Stufen vorliest, steht auf den Sohlen des Bittstellers. Ausgerechnet am Restday erscheinen Stiefel in den Farben eines verschollenen Ritterhauses. Eine Knappin sucht jemanden, der sie in dessen Farben in die Red Lists begleitet. Ein Heiler erkennt die alte Reparatur eines seiner Patienten.',
 'Die Hospize nehmen jemanden, der einmal getragen wurde, vielleicht als Träger wieder auf. Die kurzen Wege zwischen Turnier, Flusshafen und Bittstufen lassen eine Laufbahn als Ordensritter genauso gut zu wie das Leben eines Flößers, der vor Gericht die Strömung erklären kann. Der Hafen liegt am Binnenfluss.')
def ring(x,y,r,h,m=12,phi=0):
    from math import pi,cos,sin
    return ' '.join(f'{round(x+r*cos(2*pi*i/m+phi))},{round(y+h*sin(2*pi*i/m+phi))}' for i in range(m+1))
ah=ring(891,555,522,457,12)
eintrag('asterhall','cael','Asterhall','Eine Stadt als Sternenuhr',ah+' 325,770 82,628 128,353 359,216 529,204','',
 [(94,'98,-40 221,171 323,314 426,551 337,746 138,875 -50,953')],
 '-40,545 891,555 1490,557/865,-30 891,555 886,1160/'+ah+'/'+ring(891,555,329,292)+'/'+ring(891,555,166,135)+'/437,329 891,555 1343,784 1560,943/437,784 891,555 1343,329/630,159 891,555 1152,951/630,951 891,555 1152,159/127,353 189,546 325,770 480,877/187,236 437,329 529,203 630,159/189,546 558,704/347,770 565,551',
 '240 456 WEST FOLIO/869 215 SKY COURT/1239 446 QUARTZ RING/913 798 INK WALK/570 652 OLD SPELLS/363 468 ~Mereflow/833 55 >Glassmere/100 647 >Loomhaven/1374 910 >Sealpost/997 1057 >Südmarkt',
 """
892 552 academy|Star Hall|Kolleg unter dem Sterndach
875 679 hall|The First Door|Erste Schriften am Tor
1065 359 dome|Council of Seals|Rat der Siegel
613 485 temple|Great Archives|Rollen und Lesegärten
1221 591 jewel|Skill-Stone Exchange|Prüftische für Steine
1120 747 guild|Adventurers’ Guild|Suche nach Lehrstücken
674 795 dome|Two Houses|Alte Magierfamilien
770 301 jewel|Noon Needle|Öffentliche Eichung
421 362 inn|Loose Leaf|Diskussionen bei Nacht
218 595 homes|Paper Fold|Kammern der Kopisten
1043 900 market|Ink Garden|Farben und Raritäten
1292 352 ward|Quiet Room|Erholung nach Zaubern
526 614 hall|Weights Court|Gewichte der Sternwarten
""",
 'Ein Monat öffentlicher Widerspruch erwartet jede erste Schrift am Tor des Kollegs. Eine Kopistin hängt einen leeren Bogen aus. Jeden Mittag steht für einen Atemzug eine vollständige Sternkarte darauf. Heute hat ein Stern die Scheibe verlassen und sitzt als winziger glühender Käfer auf ihrer Schulter. Sie sucht einen Reisegefährten, der ihn bis in die Nacht wach hält.',
 'Wer hier als bezahlter Begleiter beginnt, kann später mit einer eigenen Beobachtung wiederkommen. Vielleicht lernen zwei Konkurrenten, wie man einem fremden Skill-Stone eine trügerische Färbung ansieht. Am Ink Walk können sie eine Kammer teilen und trotzdem jeden Abend über die Deutung streiten.')
bgate='162,339 319,154 856,154 946,218 1267,218 1351,296 1351,845 1189,934 795,934 690,878 262,878 162,751 162,339'
eintrag('blackgate','dusk','Blackgate','Die Stadt hinter dem eisernen Tor',bgate,bgate+'/1059,218 1060,843 1351,845/262,878 262,722 650,722 653,878',
 [(67,'1540,475 1217,520 923,525 745,558 591,657 479,846 212,1180')],
 '-20,191 162,339 761,336 1060,336 1351,336 1533,214/141,1174 262,878 408,661 578,448 761,336 761,154/162,751 408,661 758,675 1060,671 1351,675/319,154 361,339 408,661/162,507 385,507 578,448 568,154/761,336 758,675 795,934/946,218 929,335 931,675 932,930/761,441 1060,441 1351,442/1060,336 1060,671 1060,843/1212,218 1212,845/758,675 638,816 1060,843/430,878 408,661',
 '436 241 WEST DRUM/569 606 OATH FIELD/1179 630 THE BAR/881 798 LONG BARRACKS/396 814 HIDE ROW/973 565 ~Black Beck/174 250 >Ashbridge/1367 171 >Cairnwall/196 1025 >Spearbeck',
 """
1331 353 gate|Black Gate|Schwarzeisen am Ostwall
1164 323 keep|War Council|Fenster nach Osten
1156 782 tower|East Watch|Blick zu den Höhenfeuern
970 399 forge|The Armouries|Ausgabe und Rücknahme
832 273 hall|Contract Court|Vertragsgericht am Platz
569 388 guild|Adventurers’ Guild|Die zweite Garnison
363 568 arena|The Measure|Vorführung der Jagdhunde
541 802 vats|Hard Hides|Nasse Häute und Salz
658 704 market|Last Share|Teilung der Jagdbeute
855 642 ward|Clean Hands|Versorgung der Verwundeten
314 315 inn|Returned Coin|Zimmer über dem Zahlhaus
1012 743 homes|Quiet Square|Höfe der Versehrten
513 286 chapel|Lost Company|Namen vermisster Trupps
""",
 'Das schwarze Osttor schließt nur, wenn die Feuer im Osten brennen. Im Westen würfelt derweil die halbe Stadt um die Ehre, einen ausgedienten Jagdhund zu übernehmen. Einer sucht sich seine Leute selbst aus. Er legt ihnen ein Bündel mit dem Abzeichen einer verschwundenen Kompanie vor die Füße und trabt zum Tor.',
 'Aus einer Suchfahrt kann eine dauerhafte Partnerschaft mit den Hundeführern werden. Später geht es vielleicht darum, einen riesigen Rudelführer aus dem Tal zu locken oder als Zeuge am Vertragsgericht zu verhindern, dass eine verletzte Gefährtin ihren Beuteanteil verliert. Die Stadt muss ohne schützenden S-Rang auskommen.')

cal='228,351 502,143 683,174 1015,124 1231,292 1344,482 1154,633 1001,605 1024,802 842,980 549,927 222,747 178,550'
eintrag('cinder','ash','Cinder Throne','Der offene Ring',cal,'',
 [(66,'786,-30 775,267 748,481 799,594 1028,730 1244,839 1511,1075')],
 '-40,300 232,365 519,518 756,570 994,522 1244,382 1560,125/280,1160 389,828 519,518 493,281 671,236 860,203 1083,301 1244,382 1242,536 1022,623 874,781 635,840 389,828/994,522 935,382 730,344 584,424 519,518 592,670 826,682 994,522/1244,382 1540,883/232,365 298,552 389,828/493,281 232,365/635,840 592,670 298,552',
 '485 231 HIGH LANDING/1039 439 THE DEEP FACE/733 769 SMALL HEAT/351 611 GUEST RING/1162 819 ~Oathwater/157 271 >Deep Grate/1386 217 >Black Mirror/332 1023 >Kilnvoice/1362 864 >Wheelport',
 """
998 308 throne|The Cut Throne|Ratshalle im Kraterhang
337 400 oath|Guest Stone|Eid auf warmem Stein
545 333 stone|Wide Sky|Rastgrat der Drachen
577 591 vent|Low Tables|Kobolde handeln im Warmen
694 742 stone|Under Scales|Nischen für kleine Gäste
926 621 vent|Singing Vents|Meister der heißen Luft
370 766 stone|The Stone Molt|Kalte Häutungsplätze
849 446 oath|Keepers’ Ledge|Hüter der Schwüre
1175 527 stone|Cinder Roost|Schwarzsegler im Hang
617 870 vent|Cradle Stone|Gelege und Wärmepaten
414 487 vent|Soft Metal|Glühproben der Former
803 866 stone|The Open Lip|Freier Grund der Bittsteller
""",
 'Ein Gast legt die Hand auf warmen Stein. Eine ganze Drachenklaue würde die kleinen Zuhörer darunter begraben. Deshalb nimmt ein Kobold den Schwur durch die Sohle einer dünnen Basaltplatte ab. Wer hier Luftführung lernt, kann mit einem Hauch die Haut einer geschmolzenen Kugel abheben. Heute ist eine solche Kugel über den Ratshang davongestiegen, samt dem schlafenden Schwarzsegler darin.',
 'Kleine Körper handeln unter den Wärmetischen, große ruhen über dem Abzug. Nicht jeder Drache will seine Körperwärme einem fremden Gelege leihen. Eine wiederkehrende Gruppe könnte sich um einen kalten Stein kümmern und später von einem ausgewachsenen Pflegling zum ersten Flug eingeladen werden. Die freie Lücke im Südosten gibt auch Fremden eine Stimme.')
def groves(centres):
    return '/'.join(ring(x,y,w,h,9,x/100) for x,y,w,h in centres)
th=groves([(306,404,168,174),(720,304,193,166),(724,700,239,158),(1086,840,171,111),(1227,403,183,181),(298,848,164,92)])
eintrag('thornheart','fang','Thornheart','Wo Äste einander tragen',th,'',
 [(90,'1540,-20 1308,123 1120,308 980,582 790,591 632,575 434,561 259,480 -60,233')],
 '75,-60 306,404 720,304 1227,403 1560,345/-50,1010 298,848 724,700 1086,840 1227,403/306,404 298,848/306,404 724,700 720,304 1086,840/1227,403 724,700',
 '274 352 WIND EAR/722 198 THORN CROWN/1246 304 SUN BOWER/760 838 LOW VOICES/1050 966 THE ROOST/510 615 ~Mossbraid/232 96 >Palm Sign/1379 378 >Suncourt/170 1015 >Peltwater',
 """
748 371 crown|Thorn Crown|Verflochtene Ratssitze
571 266 tree|Empty Bowl|Der versorgte leere Platz
333 448 tree|Wind Ear|Ankunft der Geistboten
258 284 pod|Hollow Drums|Hören durch Rinde
650 740 tree|Moss Tongue|Wortführer der Uferlinien
917 740 root|Night Larder|Futter bei Mondaufgang
1150 445 tree|Sun Bower|Lehre der Blattwandler
1290 501 pod|The Soft Claw|Heilnester in der Sonne
1026 874 tree|High Sleep|Gastast für Schläfer
300 870 root|The Last Thorn|Dorn als Friedenszeichen
391 805 pod|Long Roots|Rast der schweren Linien
784 773 root|Drinking Step|Ufer für viele Körper
""",
 'Die Schweren sprechen in den Boden, die Flieger schlagen den Takt in hohle Zweige. Erst wenn die Stimmen im verflochtenen Wuchs zugleich ankommen, ist ein Ratsspruch zu hören. Heute antwortet der gedeckte leere Platz mit einer Stimme aus der Zukunft. Die eine Linie möchte ihr folgen. Die andere hält sie für die Lockstimme eines hungrigen Waldwesens.',
 'Ein Gast darf beim Aufbruch einen geschnittenen Dorn als Friedenszeichen mitnehmen. Wer zurückkommt, erkennt die Gastgeber am Rhythmus, auch wenn sie inzwischen auf anderen Ästen schlafen. Vielleicht lässt sich bei ihnen lernen, einen Geistboten auf einem Blatt zu tragen. Manche wollen die Kunst nur gegen einen Gefallen weitergeben. Andere würden sie gerade deshalb öffentlich zeigen.')

eintrag('rookfair','vale','Rookfair','Was der Boden verrät',
 '245,440 363,324 1202,315 1290,526 1134,610 428,580/366,693 938,665 1076,825 774,908 414,861','',[],
 '-50,883 386,642 768,511 1188,480 1550,236/972,-30 937,351 768,511 725,749 754,1140/386,642 302,450 372,365 937,351 1188,365 1188,480 1099,615 386,642/386,642 424,803 725,749 954,763 1099,615',
 '451 484 LONG FAIR/1041 454 EAST PENS/632 896 WINTER ROW/192 885 >Crownheart/1325 257 >Oath Stair/838 129 >Red Sieve',
 """
594 424 arena|The Warm Ring|Hufprobe auf warmem Stein
1073 533 tent|Red Awnings|Gäste vom Oath Stair
878 409 market|The Rook Stand|Pferde und Handschlag
607 812 inn|Winter Tables|Küche der Dauergäste
328 499 ward|Foal Ward|Pflege der ausgesetzten Tiere
895 706 forge|Hoof Fire|Eisen und Wechselbeschlag
441 743 homes|Empty Saddles|Alte Reiter und ihre Schüler
""",
 'Nach drei Markttagen verschwindet eine ganze Zeltstadt. Ein Pferd bleibt mitten im Ring stehen. Sobald jemand aufsitzt, ist für Ross und Reiter wieder Hochbetrieb. Wem gehört das Tier auf der anderen Seite der Messe?',
 'Im Winter bleiben die Altmeister. Eine davon bringt selbst einem Reiter mit nur einer freien Hand bei, wie er und sein Pferd im Dunkeln zueinander finden.')
eintrag('palm','ash','Open Palm','Fünf Tische für einen Handschlag',
 groves([(438,370,142,123),(764,250,134,115),(1117,336,158,123),(821,620,358,146),(645,900,165,83)]),'',[],
 '-50,773 373,670 734,633 1197,581 1590,400/846,-30 764,250 734,633 645,900 598,1140/119,180 438,370 734,633 1117,336 1224,89/236,1021 373,670 438,370/1117,336 1197,581 1306,942',
 '412 293 COLD TABLE/761 161 HIGH TABLE/1105 417 GLASS TABLE/927 727 LOW TABLE/644 986 SUPPER TABLE/150 662 >Oath Stair/1382 496 >Deep Grate/985 98 >Second Bowl/463 1045 >Charpine',
 """
456 382 oath|Cold Table|Platten für fremde Sohlen
775 284 stone|High Table|Tausch unter Flügeln
1135 339 vent|Glass Table|Hitzeleser und Glasformer
828 624 stone|Low Table|Maße für kleine Körper
631 906 vent|Last Supper|Kochstein auf Wanderschaft
1084 639 vent|Mixed Hearth|Wärme gegen Geschichten
496 659 stone|The Unclaimed|Freie Terrasse im Winter
""",
 'Fünf Terrassen für Gäste verschiedener Größe. Auf der kältesten landen täglich fertige Glasvögel, die als glühende Tropfen vom höchsten Tisch gestartet sind. Der heutige trägt innen eine zusammengefaltete Landkarte. Ein Käufer bietet eine Jahresration für das Öffnen, ein anderer denselben Preis für den unversehrten Vogel.',
 'Wer mit einem Former übt, erkennt an der Farbe einer Glasprobe, wann sie ein Geräusch einfängt. Beim nächsten Wintermarkt könnte eine vertraute Stimme aus der eigenen ersten Probe sprechen.')
eintrag('cord','fang','Cordmarket','Ein Markt, der schwingen darf',
 groves([(248,601,125,155),(477,324,121,99),(755,675,222,128),(1094,280,159,147),(1286,785,121,98),(357,898,120,82)]),'',[],
 '-30,957 357,898 755,675 1094,280 1520,96/248,601 477,324 1094,280 1286,785 755,675 248,601/248,601 357,898/477,324 755,675/1094,280 1003,-30',
 '459 436 GREEN LOOM/965 214 THE KNOTS/775 802 SUN COIL/169 1010 >Suncourt/1226 111 >Pine Saddle/902 60 >Blue Taste',
 """
277 646 tree|The Long Pull|Platz der Seilpfleger
478 332 root|Green Loom|Fasern für den Tausch
770 650 crown|Sun Coil|Körbe mit Sonnenbohnen
1046 338 tree|The Knots|Boten und Kletterlehrer
1205 268 pod|Shed Skin|Spuren der Wipfelschlangen
1299 804 root|Soft Landing|Flechtenpolster im Windwurf
380 905 tree|Wild Gate|Offener Wildwechsel
595 649 pod|The Hammocks|Schlafplätze über dem Pfad
""",
 'Jeder trägt beim Handeln ein Stück des Markts. Wenn schwere Körbe über die Seile laufen, müssen die Kletterer den Takt wechseln. Ein unerwarteter Gegenzug könnte eine Wipfelschlange verraten. Oder eine ganze Gruppe kleinerer Wesen, die auf der Unterseite mitbietet.',
 'Die Seilpfleger lehren Lasten am Klang zu unterscheiden. Im Mastenwald einer fernen Stadt wäre das Gehör nützlich. Hier wird es persönlich, wenn der Takt einer vermissten Freundin zurückkehrt.')
eintrag('wick','nord','Wick Sound','Harz aus der langen Nacht',
 '152,438 478,261 826,283 1036,477 1279,545 1342,708 889,740 654,547 308,655/520,760 823,803 822,943 474,904','',[],
 '-60,368 238,456 521,362 752,416 941,559 1231,656/754,416 734,635 682,856 597,1150/238,456 344,575 616,471 752,416/344,575 517,871 682,856/734,635 941,559 1034,674 1231,656/521,362 616,471 734,635',
 '413 367 WIND SIDE/940 494 WARM SIDE/656 924 SOUTH HEARTH/193 311 >Skyhook/815 1054 >Candle Copse',
 """
361 522 inn|Snow Coat|Geteilte Ofenbank
592 384 hall|The Wick Hall|Harz in gewickelter Wolle
838 537 tower|Long Twilight|Wetterläufer und Läutwerk
1012 608 kiln|The Dark Pans|Lichtproben in der Nacht
1227 661 homes|Fox Row|Fenster am warmen Hang
638 835 tent|Rope Camp|Expeditionen nach Süden
727 476 ward|Soft Paw|Pflege der Schneefüchse
""",
 'Am warmen Hang der Candle Bight gibt es in tiefster Nacht Licht ganz ohne Docht. Heute leuchtet eine Reihe winziger Pfotenabdrücke bis zum Ofen der Herberge. Jemand muss den neugierigen Fuchs finden, bevor er ins warme Stroh schlüpft.',
 'Ein Wanderer kann hier ein nachtleuchtendes Reparaturharz erstehen. Ein Wintergast lernt, wie man es bei Tag geruchlich prüft. Das könnte auf dem Eis eines Tages wertvoller sein als eine weitere Lampe.')
eintrag('fleece','sued','Fleeceport','Vor dem letzten Wagen zur See',
 '224,387 450,169 1029,251 1341,517 1152,618 421,578 175,606/468,604 885,658 846,876 556,791','',[],
 '297,-30 413,293 682,404 751,603 728,867 947,1180/-40,624 382,493 682,404 1044,432 1279,535 1480,775/224,387 413,293 932,303 1044,432 941,612 751,603 382,493 224,387/520,406 604,678 728,867/932,303 1279,535',
 '435 235 RAIN YARD/1022 550 DRY ROW/605 752 CART END/393 111 >White Smoke/1054 1048 >zur Küste',
 """
361 424 vats|Rain Yard|Regenwäsche der Wolle
737 344 market|Bale Turn|Prüfung der Ballenmarken
962 390 hall|Wind Shed|Speicher unter Segeltuch
1191 509 inn|The White Sail|Anteile an Bergungsfahrten
583 539 tent|Land Crews|Fracht und freie Plätze
784 748 toll|Last Wagon|Übergabe an die Küstenfahrer
1156 782 vats|Salt Roses|Kleine Verdunstungsbecken
354 869 homes|White Flakes|Hütten der Salzleser
""",
 'Die Stadt verdient ihr Geld auf See, doch die Wolle beginnt ihre letzte Etappe auf dem Wagen. Eine Ballenmarke nennt eine längst überflutete Weide. Im White Sail sucht eine Schafhirtin Leute für einen Tauchgang nach der silbernen Herdenleite. Sie glaubt, dass ein einziger Glockenschlag die Herde vom Meeresboden holen wird.',
 'Auf einem Bergungszug kann man sein Glück mit versunkenem Gut versuchen. Wer ein zweites Mal kommt, hat vielleicht bereits Freunde unter den Fuhrleuten. Deren Geschichten ändern den Wert eines Fundes. Ein schlichtes Stück Holz könnte Teil des letzten Boots einer Familie sein.')
for id,line1,line2 in [
 ('rookfair','„Noch ein Schritt. Jetzt hör','auf den linken Huf.“'),
 ('palm','„Schönes Glas. Wessen','Stimme hast du gekauft?“'),
 ('cord','„Die Bohnen steigen.','Lehn dich zurück.“'),
 ('wick','„Schnee auf dem Dach,','ein Sommer unter der Bank.“'),
 ('fleece','„Die See beginnt hier','mit dem ersten Regen.“')]:
    ORTE[id]['quote']=line1,line2
