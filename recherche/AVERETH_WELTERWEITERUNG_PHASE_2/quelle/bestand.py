"""Festes redaktionelles Material für die sieben Autorenkarten. Koordinaten wie Ebene 1."""
# Kürzel, Kontinentfläche, Titel, Untertitel, Akzent, politische Bezugsräume im Uhrzeigersinn der Legende
BLATT = {
 'vale': ('realm.valedorn_crown','Valedorn Crown','Die beiden Fluten','#913731', ['Kronvogtei','Tempelgüter','Häuser der Höhen','Stromstädte']),
 'cael': ('realm.caelreth','Caelreth','Die spiegelnden Ufer','#305677',['Quellgemeinden','Akademiebesitz','Rat der Siegel','Waldverträge']),
 'dusk': ('realm.duskreach','Duskreach','Die trockenen Rücken','#725072',['Mark der Brücken','Bund der Jagdhäuser','Ostforts','Gastrecht der Moore']),
 'ash': ('realm.ashen_scale_dominion','Ashen Scale Dominion','Die Länder des Quelleneids','#984323',['Alter Ring','Schwefeleide','Glastäler','Marktfrieden']),
 'fang': ('realm.verdant_fang_court','Verdant Fang Court','Das Gedächtnis der Bäume','#175541',['Hain der Stimmen','Klippenlinien','Quellhüter','Dämmerpakte']),
 'nord': ('margin.north','Rimewall Wilds','Die wandernde Schneegrenze','#395776',['Fjordnachbarn','Sommerweiden','Eisfreie Buchten','Ohne Dauervertretung']),
 'sued': ('margin.south','Saltgrass Downs','Die Mündungen ohne Krone','#885127',['Weidegenossen','Freie Speicher','Deichgemeinschaften','Salzgärten'])
}

# Reale Grenzpunkte der beiden gegenüberliegenden Flächen. Kein eigener Zielort.
PASS = {
 'Pine Saddle':('fang','cael',475,484),
 'White Bark':('fang','cael',449,649),
 'Slate Gate':('cael','vale',738,525),
 'Weavers Gap':('cael','vale',737,731),
 'Oath Stair':('vale','ash',1150,531),
 'Drovers Rest':('vale','dusk',1078,753),
 'Lantern Ridge':('vale','dusk',1045,868),
 'Blue Cinder':('dusk','ash',1348,777),
 'North Weir':('dusk','ash',1230,673),
 'High Antler':('nord','fang',457,322),
 'Glass Pass':('nord','cael',615,327),
 'Snowbell':('nord','vale',885,279),
 'Hissing Gate':('nord','ash',1179,327),
 'Wool Steps':('cael','sued',632,877),
 'Low Sill':('vale','sued',906,868),
 'Sedge Gate':('dusk','sued',1005,980),
}
# Laufnamen, auch für kleinere Zuflüsse, Index wie geografie.mjs aus Phase 1
STROM=dict(crown='Crownwash',alder='Alder',orchard='Pipwater',spring='Dawn Run',gold='Vell',reed='Harrier',
 pool='Swan Cut',delta='East Mouth',old='Barrow Beck',glass='Lenswater',hills='Blue Rill',rise='Twin Spill',
 mirrorIn='Firrun',mirrorOut='Cloudstep',southmere='Mereflow',slate='Ink River',swift='Loomwater',
 moss='Mossbraid',pine='Hartwater',birch='Pale Root',wood='Otter Run',skerry='Rookfall',frost='Narwhal',
 ice='Whaleback',melt='Summermilk',greywater='Greywater',heath='Crag Beck',gate='Black Beck',bog='Peat Run',
 fenOut='Eelwater',fire='Sulphur Lace',cinder='Oathwater',glassOut='Shardfall',slag='Redwater',
 brine='Brinewash',tide='Sandlark')
SEE=dict(glassmere='Glassmere',mirror='Fir Mirror',tarn='Blue Tarn',north='Harp Lake',sound='Reedmere',
 basalt='Black Lens',fen='Moth Lake',grove='Doe Mirror')
# Benannte Küstengruppen. Zusammengehörigkeit ist geografisch, keine Annexion.
INSEL = [
 (223,359,'Rook Skerries','fang'),(130,754,'Pelt Isles','fang'),(302,879,'Sleeping Cubs','fang'),
 (524,210,'Nail Reefs','nord'),(650,120,'Whale Teeth','nord'),(1243,211,'Drift Bells','nord'),
 (1578,326,'Ochre Shards','ash'),(1650,537,'Boiling Keys','ash'),(1580,846,'The Last Embers','ash'),
 (1348,1128,'Beacon Skerries','dusk'),(1055,1116,'Oyster Banks','sued'),(571,1102,'Fleece Isles','sued'),
 (485,965,'Needle Keys','cael')
]
