# GD3 B · Die zweite Furche

**Die seltene Fährte lohnt sich als Ortsentscheidung.** Wer in Pale Wicks nach drei Keilern noch einmal jagt, muss nicht unbedingt auf einen vierten aus sein. Vielleicht will er den einen, der so tief in die weiße Rinde fährt. Vielleicht braucht er nur zwei Häute. Die zweite Entscheidung darf am Abend noch offen sein.

Ein reizvoller Widerspruch aus dem Versuch. Auf L12 mit Dolchen stirbt der Jäger bei der **gewöhnlichen** Wiederholung in drei von sieben Fällen. Er überlebt in allen sieben die besondere Jagd. Im Schilf von The Outer Shell überlebt derselbe Stil alle acht normalen Wiederholungen und **keine einzige** besondere. Eine Anzeige „schwerer, mehr XP“ wäre in beiden Revieren irreführend.

[Versuch und Daten](https://github.com/Mango1331/Claude-AI-RPG-Game/tree/0b46e7692b32d31e4a0471a9af5b671144223655/avereth-engine/tools/gd/bench/hunt) · [Unabhängige Prüfung und neue Seeds](GD4_GEGENPROBE_B.md) · [Weltbefund](GD1_WELT.md) · [MON-07](../../ideenregister/REGISTER.md#mon-07)

## Drei Fassungen

1. **Nur feste Bestände.** Ein einzelnes Tier aus dem oberen Ende des örtlichen Fensters. Der etablierte Körperplan muss Einzeltiere erlauben. Der Hinweis erscheint vor der nächsten Jagd erst nach einem eigenen belegten Abschuss dort. Auf den fünf ausgewählten Routen bleiben damit beide F-Orte und der erste E-Ort leer. Die festen E-Bestände widerlegen die alte These, dass alle festen Populationen auf niedrigem Level enden. Sie füllen die Lücke in F2 und E1 nicht.
2. **Bezeugtes Vorkommen.** Auch ein regionaler Eintrag zählt, wenn das erwachsene Tier dieser Population wirklich angetroffen, besiegt und geplündert wurde. Der aktuelle Todesfakt muss vom selben Engine-Kampf stammen wie die Beutebuchung. Ein Kartenname, eine Regionalvorlage, eine aktive Gildenjagd oder eine beliebige Erzählung reichen dafür nicht. Der Spieler sieht die lokale Spur beim Wiederaufnehmen der Jagd. Ihr Text ist abgeleitet. Es gibt keinen neuen Quest- oder Tagebucheintrag.
3. **Feste Beute und gebundene Auswahl.** V2 übernahm den gewöhnlichen Schlüssel für Beute. Der enthält die Begegnungs-ID und damit die Zugnummer. Ausgerechnet eine verwundete, später wiedergefundene Bestie konnte andere Beute geben. V3 bindet die beiden Ziehungen für Material und Sonderfund an Kampagne und Tier. Der Beleg bleibt am tatsächlichen Kampf. Die Auswahl verlangt ein bestätigtes Ja zur exakten Tier-ID und einen eigenen Wortlaut. Falsche ID, fehlendes Ziel, die Zeichenkette `"false"` und widersprüchliche Wahlen bleiben wirkungslos. Das ist eine Laboraktion, kein eingebauter HUD-Knopf.

**Rahmen.** `trail.mjs` prüft Besucherwissen, ruhige Szene, Atlasadresse, lokale Population, Art, Alter, Todesnachweis und Konkurrenz. Nur fünf beispielhafte Körperpläne tragen einen Hinweis. Eine lebende Gruppe hat Vorrang. Gewöhnlich weitersuchen bleibt möglich, auch wenn dieses Einzeltier schon einmal entkommen ist. Ein am Ort laufender passender Jagdvertrag blockiert das Angebot. Das Labor prüft keinen generellen Ausschluss späterer Vertragserfüllung über Art oder Trophäe. Kein Kopfgeld im Versuch. Die seltene Jagd gehört weder zu einem Brett noch zu einem unsichtbaren Auftrag.

Pro Population ein hypothetisches Achtel der Kampagnen über `hash32` und die festen Angaben Seed, Atlas-ID und Art. Weder Reisezeit noch PC-Stufe, Ortsanzeige oder Suchversuch ändern diese Auswahl. Die Figur erfährt weder Seed noch Schwelle. Der Atlas wird nicht vorab für den Spieler gescannt. Sichtbare Furchen erfordern keine zusätzliche PER-Probe. Ein verborgenes Ziel, ein zusätzlicher PULSE-Wurf, ein höherer Rang und garantierte Sonderbeute gehören nicht zum Versuchsarm. Einmal besiegt, bleibt der Eintrag verbraucht. Auf der sicheren Straßenseite oder ohne Besuch ist kein Zeichen sichtbar.

Die Quote ist ein **Versuchswert**. Der Hash sagt nichts darüber, wie oft Spieler den Ort finden, den Nachweis führen oder zurückkehren. Bei 1.024 Kampagnen je Ortsregel ergeben sich 130, 121, 127, 140 und 128 mögliche Treffer. Nur 506/1.024 Seeds treffen überhaupt an mindestens einem dieser fünf Orte. Wer nur einen Ort bespielt, kann den ganzen Versuch verpassen. Eine überall angezeigte leere Rubrik oder ein Jagdpass wären dafür zu teuer.

## Von der Karte zum zweiten Kampf

Die kontrollierte Stichprobe nimmt pro Ort die ersten acht positiven Seeds aus 1–1.024 vor jeder Kampfentscheidung. Vier Stile je Seed, dieselben Starterpaare und ausgewogenen Punkte wie in [A](GD3_KAMPF.md). Auf E wird vorher eine vorhandene E-Klasse angenommen. Keine neuen Punkte zwischen den beiden Kämpfen verteilt. Die Bänder beschreiben den Einstieg. Beim Schilftier beginnt der zweite Kampf auf L28 und kann bis L30 führen. Daraus folgt keine D-Balance.

- `game.mjs` beginnt mit `startCampaign`, Klassen- und Skillwahl. Einstiegs-XP und Statverteilung sind gesetzte Prüfpunkte. Das Programm benutzt `chartedTrip`, Reisezeit, Regeneration und Ankunft. Die Reise ist ungestört. Nach der Ankunft liest es das örtliche Artenfenster.
- Die gezielte Suche läuft durch `resolveCommands`. Sie muss an diesem Ort als Jagd ohne Fund eines anderen Objekts, Gildenlösung oder PER-Wurf verbucht sein. **Kontrollierte Antwort** ist hier ein Kontakt. Bei fehlender Zeitbuchung im Suchschritt setzt die Probe zehn Minuten an. In A0 garantiert eine freie Suche keinen Gegner. Der Kontrollarm benutzt die bestehende Materialisierung `findIndividual` für einen solchen Kontakt, einschließlich natürlicher Gruppen, stärkerer Exemplare und Wiederkehr. Die stärkere Suche nimmt den günstigen von zwei anderen Ziehungswerten. Sie garantiert gegenüber der Kontrollsuche keine Mindeststeigerung.
- Die Bestie erhält den normalen `elite`-Baukasten am oberen Rand ihres Fensters. Die Probe unterstellt nach gewähltem Kontakt eine feindliche Eröffnung auf MEDIUM. `openCommitted` spielt bis zum echten Stopp. `playerTurn` verarbeitet die jeweils legale Entscheidung und den vollständigen Abschluss einschließlich Pfeilen, HP, STA, MP, XP, PP und Beute. Der Versuchsarm mit A hat nur bei Bär und Keiler eine Absicht. `protect` bleibt die Politik für alle anderen Schritte.
- Nach dem Erstkampf wird der Ereignisstrom neu geladen. Von diesem Punkt gehen **sofort folgen** sowie nach einer zehnstündigen, ungestörten Rast **gewöhnlich**, **stärker** und **Einzeltier** ab. Die letzten beiden Reviere mit passenden Absichten sind Pale Wicks und Bleak Halo. Dort kommen nach Rast zwei A-Politiken hinzu. Die angegebene Rast ist eine Laborbedingung, draußen kann sie scheitern. Die Kontrolle benutzt dieselbe Erholung. Alle Endzustände sind terminal, neu gefaltet und validiert, einschließlich Geldkette. Für jeden berechtigten Start wiederholt ein erneutes Laden den Elitearm. 160 Erstkämpfe, 636 direkte Folgearme, 126 zusätzliche A-Arme und 159 Wiederholungen.
- Gezählt werden erklärte Aktionen im Kampfschritt und separat Eingaben. Eine kombinierte Kampfphase ist eine Eingabe. Reise, Suche und Rast zählen je einmal. Das Zeichen selbst kostet keine zusätzliche Bestätigung neben der Wahl der Suche. Keine Messung von Mausklicks, Animation oder Lesezeit.

## Ergebnisse der zweiten Jagd

Siege je **erreichter** Wahl. Ein Dolchspieler stirbt schon beim ersten Rudel in F2. Er bleibt im Zugang 159/160 sichtbar. „Jetzt“ ist der Elitearm ohne Rast. Bei „Normal“, „Stärker“ und „Elite“ liegt dieselbe Rast vor. PP und Rest-HP sind Mittel über die jeweiligen Versuche einschließlich Niederlagen. Die zweite Tabelle gruppiert dieselben Messungen neu.

Ort | Start | Tier und Fenster | n | Jetzt | Normal | Stärker | Elite | PP normal → Elite | HP % Elite
---|---:|---|---:|---:|---:|---:|---:|---:|---:
Clovermeet | F1 L5 | Honey Fox 1–3 | 32 | 32 | 32 | 32 | 32 | 19,41 → 21,75 | 93,62
Pale Wicks | F2 L12 | Peat Boar 8–11 | 31 | 28 | 28 | 27 | 31 | 21,68 → 25,74 | 69,10
Crownless Horns | E1 L18 | Frost Worm 15–17 | 32 | 32 | 32 | 32 | 32 | 11,16 → 21,28 | 91,80
Bleak Halo | E2 L26 | White Bear 22–25 | 32 | 8 | 32 | 32 | 24 | 10,69 → 21,00 | 18,85
The Outer Shell | E2 L27 | Reed Bulwark 26–29 | 32 | 0 | 32 | 30 | 8 | 25,50 → 7,31 | 6,05

Stil | n | Jetzt | Normal | Stärker | Elite | Sonderfund bei Elite | Elitezüge | HP % Elite
---|---:|---:|---:|---:|---:|---:|---:|---:
Schild | 40 | 23 | 40 | 40 | 32 | 8 | 5,35 | 54,90
Dolch | 39 | 22 | 36 | 34 | 23 | 7 | 4,51 | 42,57
Bogen | 40 | 30 | 40 | 40 | 38 | 8 | 4,97 | 71,78
Stab | 40 | 25 | 40 | 39 | 34 | 8 | 3,80 | 53,63
Gesamt | 159 | 100 | 156 | 153 | 127 | 31 | 4,66 | 55,80

**Was die Wahl verändert.** In 32 Paaren siegt nur die normale Seite, in drei nur die Elitejagd. Bei diesen drei Dolchläufen (Seeds 25, 37, 39) stehen drei gewöhnliche Keiler gegen ein einzelnes Tier. Seed 25 endet beim Rudel tödlich, beim Einzelgegner mit 47,8 % HP, 1.055 XP und 18 PP. Bei 78/159 Paaren liegen die End-HP mindestens 20 Prozentpunkte auseinander. Das ist die Wirkung der **Zielwahl**, keine zusätzliche Entscheidungsdichte einzelner Kampfzüge.

Mit Rast kippen 27 Elitekämpfe ins Überleben und keiner in die Gegenrichtung. Vor dem Fuchs und dem Wurm bringt das lange Warten keinen einzigen zusätzlichen Sieg. Vom schwachen Feind auszugehen und diese Siege über mehr HP des Gegners künstlich zu verlängern würde genau den verdienten Fortschritt entwerten.

**Preis der Jagd.** Normal → Elite nach Rast je erreichter Wahl im Mittel 5,35 → 6,66 Eingaben, 0,82 → 1,25 Pfeile über alle Stile, 1.648 → 1.425 XP, 17,66 → 19,38 PP und 33,34 → 26,53 G zusätzlicher Ressourcenrichtwert im Inventar. Dieser Wert zählt Ressourcen einschließlich einschlägiger Trophäen, keine Händlerzusage und keinen Verkaufswert von Skillsteinen oder fertigen Waffen. Siege sind keine identischen Einnahmen. Bei 18/124 beidseitigen Siegen zahlt auch der siegreiche Elitearm weniger XP. Die 31 Siege mit besonderer Ausbeute unter 127 sind wegen gemeinsamem Revier und Seed der Stile **keine** 127 unabhängigen Beuteziehungen.

**A × B.** 63/63 ausgeruhte Bären- und Keilerduelle erreichen die Absicht. Die Sicherheitsstrategie gewinnt 54, der Konterversuch 55, beide können auf die normale Phase zurückfallen. Nur 48 tatsächliche Konter. Kein Paar trennt 20 HP-Prozentpunkte. Im E2-Bärenversuch verliert die sichere Strategie sogar einen Sieg gegenüber der regulären Elitejagd ohne A. Das Signal alleine macht diese freie Jagd nicht taktisch tief. Im direkten [Gegnerversuch](GD3_KAMPF.md) sind die Situationen mit echtem Gegenspiel einzeln zu sehen.

## Ein Nachmittag, drei Abzweigungen

Die folgende spielbare Folge aus `chain.mjs` ist **ein** absichtlich gewählter Übergangsfall. Schild, L13, Seed 2, Anfangsbudget 445 G. Ein eigener Start, getrennt von der L12-Matrix. Die Wegbeschreibung verdichtet echte Buchungen, kein Chatprotokoll.

**Im Moor.** 160 Minuten von Alderwatch. Drei L9-Keiler, einer stark. Ein Schritt nach vorn, sechsmal Heavy Slash mit Guard, am Ende reicht es nur noch für Heavy Slash. 60,4 % HP, drei STA, 1.875 XP und 18 PP. Ich bin L14. Die Furchen in der weißen Rinde bleiben auch nach zehn Stunden Rast sichtbar.

**Weiterjagen.** Ein gewöhnlicher L8-Keiler bringt 505 XP und null PP. Ich bleibe L14. Die einsame Spur ist auch nach der Rückreise noch da. Folge ich ihr gleich nach der Rast, kommt stattdessen der L11-Keiler mit 215 HP. Er senkt den Kopf. Mein Schlag mit Guard hält mich außerhalb der gefährlichen Ansturmdistanz. Die versuchte Konterpolitik findet hier keine andere Antwort. Nach vier Eingaben im Kampf bleiben 83,3 % HP. 1.055 XP und 18 PP bringen mich auf L15 mit 230 übrigen XP.

**Klassenwahl.** A0 bietet Defense und Offense an. D bietet Offense und Endurance an. Ich wähle Offense, die hier auf beiden Wegen vorhanden ist. Das Beispiel zeigt zugleich einen Verlust von D. Ein Spieler mit häufigem Guard kann die Verteidigungsrichtung vermissen. Die Richtung lässt sich nicht aus einem einzelnen Jagdtag für alle künftigen Kämpfe ableiten.

**Beim Händler.** Die Rückreise dauert 160 Minuten. Fünf Minuten weiter bei Pear Weight stehen die tatsächlichen Händler der Stadt bereit. Vier Häute und fünf Hauer verkaufen bringt 34 G, zusammen 479 G. Die Bestände tragen durch Stapelung weiterhin die erste Begegnungs-ID. Eine exklusive Herkunft „Elitehauer“ ist daraus nicht belegbar. Auf dem anderen Weg lasse ich einen Hauer für Rampart verarbeiten. Er bringt 3 G Anrechnung bei 2 G ausführbarem Verkaufsangebot. Das Schwert kostet mich 297 G. Nach 24 Stunden, Abholen, Anlegen und Verkauf des Rests bleiben 180 G.

**Wieder draußen.** 165 Minuten ins Moor, nach gleicher Rast erneut suchen. In beiden Elitezweigen ein L8-Keiler, in drei Kampfeingaben erledigt, 94,2 % HP übrig. Bis hierher 26 Eingaben mit Verkauf, 30 mit getrennter Anfertigung. Ich habe nahezu 300 G und einen Tag für einen Effekt ausgegeben, der in diesem einfachen Folgekampf keinen Zug spart. Beim gewöhnlichen Pfad variieren nach anderen Zugnummern sogar die Gruppengrößen von drei zu eins. Nur der [Werkstattversuch](GD3_WERKSTATT.md) hält auch den Folgegegner kontrolliert fest.

## Rückkehr und Missbrauch

- Auf den acht Keiler-Seeds je ein Schildheld. Einmal direkt siegen, einmal erst verletzen, fliehen, nach Alderwatch reisen, einen Tag ruhen und zurückkehren. Seed 2 behält 94 von 215 Tier-HP, die Flucht gibt null XP. Erst der endgültige Sieg bringt 1.055 XP. Die geladene Rückkehr endet wieder gleich. Andere gewöhnliche Beute bleibt zugänglich.
- [V2](https://github.com/Mango1331/Claude-AI-RPG-Game/tree/523947cb2b2b2e307f3ba9425a7bce6534b672c6/avereth-engine/tools/gd/bench/hunt) veränderte in fünf von acht Paaren Menge, Fund oder Profil. In V3 null von acht. Beispiel Seed 14 zeigt in V3 beide Male dieselbe feine F-Keule. `stable.mjs` ersetzt nur im isolierten Node-Prozess die beiden Schlüssel des markierten Tiers. Keine Änderung an A0. Die Ermittlung gewöhnlicher Rudel und Beute bleibt von der Zugnummer abhängig.
- Testfälle für ignorierte Option gegen unverändertes `findIndividual`, abweichende oder doppelte Atlasadresse, Umbenennung, fehlenden Besuch, laufenden Kampfauftrag, falschen Tötungsbeleg, offenen Jagdvertrag, revidierte Ereignisfolge vor der ersten Jagd, veraltete Auswahl, Doppeltötung und Rückkehr. Entscheidungsbindung und Wiederholung prüfen **die Laborgrenze**. Der Aufrufer muss Suche, Ortszustand und Kontakterlaubnis weiterhin zusammen prüfen. Das Verhalten eines echten Textplaners oder eines Swipes im Client wurde nicht gemessen.

**Empfehlung.** Zuerst eine sichtbare und vertagbare Spur in einem belegten F-Revier sowie einen ausdrücklich gefährlichen E-Fall als Vergleich. Vor dem Aufbruch „einzeln“, „außergewöhnlich stark“, Körperhinweis und „später möglich“ zeigen. Keine automatische Fortsetzung, keine XP-Zusage, keine Schaltfläche für unentdeckte Bewohner. Die breite Ausrollung über alle Anker ablehnen. Für D/C nur Arten mit eigenem Einzelverhalten, gesicherter örtlicher Identität, tatsächlich vorhandenem Material und belegter Gegenoption. Auf diesen Stufen sind weder Chancen noch Erträge ermittelt.

### Nachspielen

Im Engine-Ordner auf dem [Experimentbranch](https://github.com/Mango1331/Claude-AI-RPG-Game/tree/experiment/avereth-game-design-codex/avereth-engine/tools/gd/bench/hunt) mit Node 24.22.1. Die Dateien stehen neben dem Code. `rows.jsonl` enthält alle Wege mit Gruppen, Aktionen, Ressourcen, Eingaben und Sonderfunden. `summary.json` gruppiert, `chain.json` enthält die sechs Kombinationen der Übergangsprobe. `v2.json` und `v3.json` zeigen die Rückkehrpaare.

```sh
node tools/gd/bench/hunt/run.mjs
node tools/gd/bench/hunt/chain.mjs
node tools/gd/bench/hunt/revisit.mjs --v2
node tools/gd/bench/hunt/revisit.mjs
```
