# Sieben Reisen durch Avereth

[Zum Bericht](README.md) · [Originalhinweise der ersten Fassung](STICHPROBE.md)

Für die persönliche Sichtung habe ich die ausgewählten Situationen auf Deutsch ausgestaltet. Der Spielcode liefert Ort, Familie, Variante, gegebenenfalls Gruppe und Halt. Dialoge, kleine Gesten und Sinneseindrücke sind hier meine Lesart. Die Beispiele stammen aus getrennten Versuchen. Die Kennung unter jedem Eintrag nennt **Startminute · Seed** aus `tools/pulse_catalog.mjs --json`. Ein Halt lässt die Reaktion offen. Bei einer Begegnung im Vorbeigehen geht die gebuchte Reise weiter.

<a name="handlung"></a>

## Sieben neue Handlungsmöglichkeiten

Diese Beispiele gehören zum [Korrekturstand `75747b714`](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/75747b71492bfbd195a2fca62bbd13ec470df666). Die englischen Hinweise stehen in der Ausgabe von `node tools/pulse_catalog.mjs`, teils bei den einzelnen Ländern. Hilfe, Handel und Streit bleiben freiwillig. Die Engine schreibt weder einen Auftrag noch eine Belohnung fest.

### Ein Stiefel voller Kies

In Crownheart schneidet eine Abenteurerin den Stiefel ihres Gefährten der Länge nach auf. Feiner Kies fällt heraus. Sie hinkt selbst. „Darf ich mal deinen Arm haben?“ Mit dem Kinn deutet sie auf ein Stück Papier, das unter ihrer Tasche hervorragt. „Oder halt mir wenigstens die Karte auf. Bevor noch jemand unter der Treppe durchgeht.“

*Crownheart · 1380 · 93 · `returners`.* Beim Verbinden helfen oder sich die Einsturzstelle zeigen lassen.

### Die Last muss runter

„Schneid den Riemen durch!“ Der Fuhrmann steht am Kopf seiner Ochsen. Eine Steinplatte zieht den Wagen langsam zur Seite. Aus dem Graben kommt eine zweite Stimme. „Warte. Wenn ich hier einen Hebel ansetze, kriegen wir sie wieder hoch.“

*Redhurdle → Blackgate · +50 min · 540 · 1 · `breakdown`.* Die Straße bleibt frei. Im selben Zeitfenster kippt in Caelreth eine Kiste mit Linsen, in Valedorn rutscht der Wagen einer Imkerin vom Wagenheber.

### Wer schaut nach hinten?

In Tithe End schiebt eine Jägerin die Klinge unter den letzten Riemen des gebrochenen Schleppgestells. Ihr Gefährte legt beide Hände unter das erlegte Tier. Dann zieht er sie wieder weg. „Wenn wir beide heben, wer behält dann die Spur im Auge?“

*Tithe End · 1380 · 93 · `haul`.* Die Spur prüfen, Wache halten oder die beiden weiterziehen lassen.

### Ein Ruf zu viel

Zwei Läufer werfen ihre Rucksäcke ins Feld. Einer ringt nach Luft. „Das jagt uns immer noch.“ Die andere schüttelt den Kopf. „Hast du nicht gehört, wie er zwischendurch Luft holen musste? Das war ein Horn.“

*Tithe End · 1180 · 53 · `flight`.* Beide getrennt befragen oder selbst lauschen. Ihre Warnung belegt keinen Verfolger.

### Das lose Ende

In White Tracks zieht ein weißer Hirsch die Schlinge mit jedem Sprung enger. Der Knoten sitzt dicht am Fell. Drei Schritte abseits federt ein dünner Ast im selben Takt. Dort läuft die Leine frei.

*White Tracks · 540 · 61 · `snare`.* Die Leine lässt sich aus Abstand untersuchen. In Icefeather gerät beim selben Seed ein Eisgreif in die Schlinge.

### Zwei Wagen, ein Spielzeug

Eine Wache hält eine kleine hölzerne Gans hoch. Zwei Kutscher erkennen sie sofort. Jeder zeigt auf einen anderen Wagen. Das Kind neben der Wache greift nach der Gans und dreht sie auf den Bauch.

*Crownheart · 540 · 22 · `relief`.* Das Kind zu Wort kommen lassen oder mit den Fahrern klären, was sie wirklich wiedererkannt haben.

### Der zweite Ausgang

Beide Gruppen haben denselben Führer für den Abstieg angeheuert. Beide Hauptleute breiten ihre Karten aus. Der Führer bittet um einen Zeugen. „Ich hab euch beiden denselben Preis genannt. Jetzt zeigt mir doch bitte, wo ihr glaubt, dass ich euch wieder raushole.“

*Crownheart · 1180 · 29 · `rivals`.* Die Karten vergleichen, vermitteln oder sich aus dem Streit heraushalten. Die Karten erschließen keinen Dungeon.

---

Die folgenden zwanzig Beispiele gehören zum ersten Experimentstand `911d3f874`. Ihre Seeds beziehen sich auf die [damalige Stichprobe](STICHPROBE.md).

## Valedorn Crown

### Das Wachs trägt zwei Namen

Auf der Straße nach Matwick hält ein Händler zwei honiggelbe Plättchen ins Licht. Das eine trägt einen Korb, das andere eine Krone. An den Rändern sieht man noch, wo sie vor dem Siegeln zusammenhingen. „Derselbe Schwarm“, ruft er den Vorüberziehenden nach. „Zwei Imker. Wem würdet ihr glauben?“

*Auf dem Weg von Alderwatch, nach 50 Minuten · 540 · 1 · exchange · weiter.* Ein Grund, sich den Händler zu merken. Es wechselt weder eine Probe noch eine Münze den Besitzer.

### Das Loch in der Hecke

In Tithe End steht die erste Vogelscheuche mit dem Rücken zur Saat. Die zweite auch. Im Abendwind rieselt Spreu aus den Taschen ihrer Röcke. Verlängert man die Richtung der ausgestreckten Ärmel, treffen sie sich alle in derselben Lücke der Hecke.

*Tithe End · 1180 · 8 · landmark · friedlich.* Die Lücke lässt sich untersuchen. Sie ist kein automatisch entdeckter Geheimgang.

### Drei Schilfschleime

Matwick ist fast erreicht. Der braune Belag auf dem einzigen festen Streifen zwischen den nassen Rinnen löst sich in drei Teilen vom Boden. Ein Schilfhalm streicht über den Rand des ersten. Der Halm knickt ein und verschwindet bis zur Spitze.

*Alderwatch → Matwick, nach 172 von 175 Minuten · 540 · 2 · encroach · Halt.* Drei Minuten bleiben auf derselben Route. Die Ankunft wartet auf eine neue Entscheidung.

## Caelreth

### Der teuerste Stock der Stadt

„Ein Mast? Der hat nie ein Segel getragen.“ In Asterhall rollt ein Holzkäufer eine Stange mit dem Stiefel zur Seite. Unter dem Schmutz kommt die Rille eines Taues zum Vorschein. Die Frau von der Fähre rückt ihm auf der Bank ein Stück Platz frei. „Dann hast du ja ein Jahr Zeit, mir das zu erklären.“

*Asterhall · 1380 · 69 · claim · neutral.* Ein lokaler Streit um Fährdienst. Man kann zuhören, widersprechen oder weitergehen.

### Der zweite Schatten

Auf der Schiefertafel bei Cloudfall stehen zwei Messungen desselben Schattens zur selben Stunde. Der Unterschied beträgt genau eine Handbreit. Beide Male hat der Schreiber beim letzten Buchstaben den Griffel zu tief angesetzt.

*Cloudfall · 1180 · 8 · remnant · friedlich.* Ein Irrtum, ein fremder Maßstab oder ein Rätsel für später.

### Die Witterung wechselt

Zwei Spiegelhinden äsen in einer Linie. Die hintere hebt den Kopf. Ohne einen Laut geht die vordere rückwärts, bis die andere die Führung hat. Nun läuft die kleine Reihe auf der eigenen Fährte zurück.

*Cloudfall · 1380 · 93 · migration · friedlich.* Beobachten oder Abstand halten. Die erste Sichtung beginnt keine Jagd.

## Duskreach

### Zoll auf vier Beinen

Der Mann am Schlagbaum zählt die Felle. Der Schäfer zählt die Schafe. Sie kommen auf genau dieselbe Zahl, was die Sache in Blackgate beträchtlich erschwert. „Und wenn ich sie auf dem Rückweg geschoren habe“, fragt der Schäfer, „bekomme ich dann einen Teil zurück?“

*Blackgate · 1380 · 69 · claim · neutral.* Es geht um die Rechnung des Schäfers. Der Spieler schuldet keinen Zoll.

### Die dritte Verbeugung

Bei Sinking Stars erhebt sich eine kleine Gestalt aus dem Schlamm. Sie streicht sich mit zwei Fingern über die Stirn, beugt sich zweimal und verharrt vor der dritten Verbeugung. Dann sinkt sie wieder ein. Eine Handbreit weiter beginnt der Schlammgeist von vorn.

*Sinking Stars · 1180 · 53 · mimic · neutral.* Der Geist geht einem eigenen Ritual nach. Er wartet auf keine Antwort.

## Ashen Scale Dominion

### Ein unversorgter Gast zu viel

In Cinder Throne stehen zwei Gastgeber mit dampfenden Schüsseln vor derselben Tür. Der Ältere zählt die Mahlzeiten an den Krallen ab. Die Jüngere hält ihm eine Scherbe mit einer Kerbe mehr unter die Nase. Hinter der Tür erkundigt sich der Gast vorsichtig, ob er schon essen dürfe.

*Cinder Throne · 540 · 7 · claim · neutral.* Gastrecht aus Sicht der Gastgeber. Ein Schlichtungsversuch ist freiwillig.

### Die dünne Haut des Tons

Eine Reihe junger Kobolde sitzt über warmen Tonplättchen. Wer zu tief drückt, bricht die feine Kruste. Einem gelingt der makellose Abdruck gleich beim ersten Versuch. Er schiebt das Plättchen wortlos zu seinem zitternden Nachbarn hinüber.

*Cinder Throne · 1180 · 86 · custom · friedlich.* Der Brauch gehört den Bewohnern. Niemand legt für den Spieler einen Eid ab.

### Versteigerung am Wegrand

„Ein Platz noch an der nächsten Tafel!“ Der Koch schlägt mit dem Schöpflöffel gegen die Pfanne. Aus der Reisegesellschaft kommt das Gebot einer Geschichte, die noch keiner kennt. Der Koch wartet, bis das Lachen verebbt. „Und wer bürgt dafür?“

*Second Bowl → Black Mirror, nach 50 Minuten · 540 · 1 · exchange · weiter.* Eine Gelegenheit zum späteren Gespräch, keine Reservierung.

## Verdant Fang Court

### Die Federn haben keine Wurzeln

Die Dachdeckerin dreht eine Feder zwischen den Fingern. „Wo die herkommen, brauche ich keinen Ortsnamen. Zeig mir die, an der noch der alte Flaum hängt.“ Der Verkäufer lässt den Sack langsam wieder zu Boden gleiten.

*Thornheart · 540 · 7 · claim · neutral.* Was die Bewohner beweisen wollen, ergibt sich aus dem Schutz der Brutplätze.

### Wer klopft da?

Auf dem Weg nach Peltwater folgt jedem Schritt ein zweites, hölzernes Klopfen. An einem Stamm sitzen alte Druckstellen in der Borke. Eine davon glänzt noch.

*Thornheart → Peltwater, nach 3 Minuten · 540 · 4 · sign · weiter.* Ein Hinweis auf einen Astgeist. Das Ereignis stellt keinen Gegner auf den Weg.

### Die unterbrochene Jagd

Ein Salzklumpen bricht unter einer schweren Tatze. Der Bär lässt von seiner Beute ab. Jetzt zieht sich die Spur quer über den Weg, direkt auf die Reisenden zu.

*Thornheart → Peltwater, nach 56 Minuten · 540 · 10 · hunt · Halt.* Ein einzelner Brine Bear. Ausweichen oder Gegenwehr bleiben offen.

## Rimewall Wilds

### Eis als Stimmgabel

Die Sehnenmacher von Sounding spannen eine neue Schnur zwischen zwei Händen. Zu hoch, meint der erste. Zu tief, meint die zweite. Vom Fjord kommt ein einziger langer Knall. Jetzt stimmen beide wortlos nach.

*Sounding · 1180 · 86 · custom · friedlich.* Eine Werkstatt voller Ortswissen.

### Dieselbe Art, zwei Abende

In Milk Teeth folgt ein flacher Wulst unter dem Schnee dem Weg der Reisenden. Am weißen Stein kehrt er um. Jenseits des Steins bleibt die Schneedecke glatt.

*Milk Teeth · 1180 · 53 · standoff · neutral.* Ein Frostwurm hält seine Grenze.

In einer zweiten Probe schnellt ein Frostwurm aus der verdeckten Windung vor. Die nächste Windung beginnt sich bereits zusammenzuziehen.

*Milk Teeth · 1180 · 83 · spring · feindliche Szene.* Es bleibt ein Augenblick für Abstand oder Gegenwehr. Die Proben behaupten keine Identität desselben Tiers.

## Saltgrass Downs

### Wem gehört der Schatten?

Auf dem Markt von Highfair ist ein Schatten um drei Fuß gewandert. Diesmal lag es am Mann mit der Zeltstange. Zwei Familien halten je ein Ende des Sonnensegels fest und bestehen darauf, die andere möge sich aus ihrem Los erheben.

*Highfair · 540 · 7 · claim · neutral.* Ein knapper Platz im Schatten kann mehr bedeuten als der Preis des Tuchs.

### Der letzte Pfiff

In den Weighfields kommt aus der Ferne ein Pfiff. Wo der Ton abbricht, steht auf der feuchten Oberfläche eines Steins ein kleiner Fächer aus Salzkristallen.

*The Weighfields · 540 · 7 · memory · neutral.* Eine reine Beobachtung.

### Der falsche Hilferuf

Auf der Straße nach Shellbank bricht der Ruf mitten in der zweiten Silbe ab. Ein einzelner Wegelagerer kommt aus der Deckung. Die offene Seite der Straße liegt noch frei.

*Highfair → Shellbank, nach 115 Minuten · 540 · 10 · decoy · Halt.* Ein Bluff, ein Rückzug oder ein Kampf sind denkbar. Es gibt keinen gebuchten Überfallsertrag und keine automatische Reaktion.
