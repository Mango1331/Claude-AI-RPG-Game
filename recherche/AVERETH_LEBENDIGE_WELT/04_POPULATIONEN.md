# Acht Jagdgründe und vier Arten von Gefahr

**[Prüfstand herunterladen](Jagdgruende.html)** und die einzelne Datei im Browser öffnen. Gebiet, Tageszeit, bisher geschlossene Fenster und Art des Szenenbeispiels wechseln. Gold im oberen Diagramm bedeutet eine versuchsweise Umverteilung, unten die seltenste Besetzung. Die beiden Diagramme haben verschiedene Nenner. Weder die Feinde noch das Gefahrmodell dieser Studie wurden ins Spiel übernommen.

## Vom vorhandenen Tier zur regionalen Population

[3C-Entwurf](../AVERETH_WELTERWEITERUNG_PHASE_3C/01_ENTWURF.md) · [Kanon `5, `8](../../02_DESIGN_KANON.md) · [Register ENT-418](../../ideenregister/REGISTER.md#ent-418), [ENT-458](../../ideenregister/REGISTER.md#ent-458), [ENT-460](../../ideenregister/REGISTER.md#ent-460) · [Produktmodule](https://github.com/Mango1331/Claude-AI-RPG-Game/tree/c6940e92d779ca91fb9ed93b2af1813688634d8e/avereth-engine/src/v4)

**Was schon im Spiel steckt.** `population.js` ordnet einer Kreatur ihren tatsächlichen Lebensraum zu. Das kann das Umland der Siedlung sein, eine benannte Region oder Wildnis. Ein echter Dungeon gehört zur eigenen Wurzel. Auf offener Reichsstraße ist ein fehlendes Habitat zulässig. Zugehörigkeit zu einer Population beweist keine Anwesenheit. Die Identität lautet Gebiet plus normalisierte Art. Die Einträge enthalten Art, Anker und Levelspanne. Eine angezeigte Karte ist kein zusätzlicher Schlüssel.

Bei der Übernahme einer erzählten Kreatur kommen erst Artgleichheit, dann ein eindeutiger passender Artbegriff und zuletzt eine eindeutige Familie in Betracht. Diese letzte Hilfe gilt beim Übernehmen. Keine nachträgliche Jagdgutschrift allein für eine ähnlich klingende Bezeichnung. Ist die Zuordnung mehrdeutig, bleibt das Individuum ohne diese automatische Mitgliedschaft. `world.js` übernimmt einzelne Körper einer Gruppe. Ein ausdrücklich einzelnes außergewöhnliches erwachsenes Wesen mit eigenem Rang hat einen gesonderten Pfad. Es steht außerhalb der normalen Population. Für Jungtiere ist die tatsächlich erzählte Kennzeichnung wichtig.

[U30-01](../../testrun_10b/user-20261213-083903-288/REVIEW.md) zeigt den Grund für die Schutzregeln. Zwei junge und zwei erwachsene Wildschweine wurden historisch als vier Erwachsene der falschen Art und Stufe geführt. Eine neue Regionalvariante darf diesen alten Fall nicht über einen zusammengesetzten Namen wieder einführen. Im Test künftig Alter trennen, auch wenn ein einziger Satz den ganzen Verband beschreibt. Je Tier eigene Identität, Level und Ausgang. Die Formulierung „ein Rudel“ ist kein zusätzlicher Körper.

**Suche.** `quarry.js → findIndividual` bevorzugt bereits anwesende Tiere und findet entkommene Individuen wieder. Bei einem neuen passenden Fund bestimmt `huntGroupSize` die Zahl vor der Antwort aus Seed und Fund, unabhängig von Restbedarf und Spielerlevel. `content/monsters.json` sieht u. a. Wolf, Goblin und Wildschwein 1–4, Hirsch und Arthropode 1–3, Greifvogel 1–2 und ohne Eintrag wie beim Bären eins vor. Bei ideal gleichverteiltem r ergibt `1 + floor(4 r²)` ungefähr 50 / 20,7 / 15,9 / 13,4 Prozent für eins bis vier. Es gibt bereits Gruppenjagd. Das ist keine universelle Spawntabelle für freie Erzählungen.

**Stärke.** Für passende neue Jagdindividuen gibt es die natürliche Variation, normalerweise 10 %, bei gezielter Suche nach Stärkerem 35 %. Bei dieser Suche nehmen Erwachsene im Fenster den höheren von zwei Werten. Die bestehenden F-Fenster sind 1, 1–3, 4–7, 8–11, 12–14, E entsprechend 15, 15–17, 18–21, 22–25, 26–29. Aktuell belegte individuelle Vorgaben und Populationen haben Vorrang. „Groß“, „seltene Art“, „hohes individuelles Level“, „eigener außergewöhnlicher Rang“ und „Elite“ sind verschiedene Dinge. Kein Eliteprofil aus einem Adjektiv, keine zeitbasierte Nemesis.

## Was aus 392 Gebieten werden sollte

Alle 392 Gebiete haben zwei typische Tiere in einem Textfeld und eine mögliche fantastische Familie. Der Abgleich ergibt 15 Geländetypen, 29 verschiedene Familienbezeichnungen und 38 ruhige, 129 erhöhte, 158 gefährliche und 67 sehr gefährliche Gebiete. Diese Namen sind ein guter Ausgangspunkt für Beobachtungen. „Waldgeister“ bezeichnet noch keine bestimmte mechanische Art, „Borke“ noch keine Schadensresistenz.

**Empfohlenes Verfahren.**

- **Redaktion.** Pro Landschaft eine kurze Auswahl belegbarer Arten und sichtbarer Gewohnheiten. Teilgebiete ergänzen oder schließen aus. Ein warmer Sinterrand unterbricht einen kalten Höhenzug. Ein Waldtier im angrenzenden Gehölz ist plausibel, ein Eisgreif an der warmen Quelle braucht eine besondere belegte Ursache. Siedlungen und geschützte Unterkünfte erben keine Feindseligkeit ihres Umlandes.
- **Prüfung.** Je möglicher Art lokaler Name und kanonische Artkennung, geeigneter Körperanker, individuelles Fenster, übliche Gemeinschaft, Verhalten, passende Spuren, seltene Alternative und mögliche Ausschlussgründe. Kein belastbarer Körperplan vorhanden? Erst Geräusch oder Überlieferung zulassen, vor mechanischem Auftreten die Art fachlich prüfen. Ein `raptor` ist ein Test für Gruppengröße, kein Beleg für Flugkampf, und `spirit` gewährt keine freie Teleportation.
- **Bestand.** Nur an einem eindeutig bekannten tatsächlichen Habitat auflösen. Das Profil liefert eine Möglichkeit. Erst bei einer fachlich belegten Festlegung den bestehenden Populationspfad verwenden. Kein Booten von 392 × N Tierlisten, kein Tick für Reproduktion. Bereits gespeicherte Population niemals mit späteren Standardwerten überschreiben. Bei ungenauer Position dürfen regionale Spuren grob bleiben. Verschiedene Teilgebiete können dieselbe Population kennen. Erst bei nachgewiesen eigenständigem Habitat trennen.
- **Erfahrung.** Erneutes Aufsuchen zeigt eine begonnene Spur, das Tier mit der verletzten Pfote, einen verlassenen Bau oder den inzwischen belegten fremden Eingriff. Nur belegte Änderungen fortschreiben. Keine doppelten Tiere für geänderte Schreibweisen, kein Neuaufbau des Rudels nach jedem Blick. Übergriffe und Beute entstehen erst in ihrer eigenen Auflösung.
- **Seltenheit.** Außergewöhnliche Tiere zuerst unverwechselbar machen. Ein Wolf mit heller Kehle hält Abstand zu den Schlitten und wartet, bis Reste abfallen. Erkennbar an einer einzelnen asymmetrischen Fährte, später als dasselbe Tier auffindbar. Eine solche Spur darf auch zu einer friedlichen Geschichte führen. Wenn eine Variante Werte ändert, einmalig am tatsächlichen Individuum festlegen und lesbar signalisieren. Kein Seltenheitsbonus auf jede Ressource.

## Versuchsreihe · Derselbe Waldtyp, ein anderes Spiel

[Stichproben](labor/wildnis.csv) · [Versuchsparameter](labor/wildnis.mjs). Acht echte Gebiete, drei **vorgeschlagene** Besetzungen pro Gebiet, 10.000 Seeds je Kandidat. Die erste Spalte setzt die Autorenkarte voraus. Alle konkreten Verteilungen, zusätzlichen Arten und Level sind Laborannahmen. Die letzte Variante ist selten innerhalb einer bereits passenden feindlichen Kreaturenbegegnung. Ruhige Tiere und Reisende sind davon unabhängig. Die Häufigkeiten beschreiben weder Bevölkerungsanteile noch die Wahrscheinlichkeit eines Angriffs.

| Gebiet · übliche Gefahr | Beispiele im Versuch mit Level und Gewicht | mittlere Zahl | Anteil ≥3 |
|---|---|---:|---:|
| Plover Reach · 1 | Ährenschleim 1 (77 %), Wildschwein 1–3 (21 %), verirrter Keiler 4–7 (2 %) | 1,21 | 6,64 % |
| Timber Mile · 2 | Grauwolf 1–3 (63 %), Wildschwein 4–7 (32 %), Honigbär 8–11 (5 %) | 1,88 | 27,64 % |
| Silken Arch · 3 | Seidenspinne 4–7 (55 %), Waldkatze 8–11 (38 %), Rindenwandler 12–14 (7 %) | 1,35 | 9,89 % |
| Red Rind · 3 | Wolf 4–7 (48 %), plündernde Goblins 4–7 (47 %), alter Bär 12–14 (5 %) | 1,88 | 27,88 % |
| Night Root · 4 | Kronenkatze 8–11 (55 %), Waldgeist 12–14 (37 %), Nachtgeist 18–21 (8 %) | 1,00 | 0 % |
| The Cold Ribs · 4 | Gratwolf 8–11 (50 %), Eisgreif 15–17 (40 %), Firnbär 22–25 (10 %) | 1,59 | 14,96 % |
| Long Exhale · 4 | Glutkäfer 4–7 (68 %), Schlackenpanzer 12–14 (26 %), Dampfgeist 18–21 (6 %) | 1,49 | 12,39 % |
| Pincer Coast · 3 | Scherenläufer 4–7 (44 %), Riffjäger 8–11 (52 %), Gischtgeist 15–17 (4 %) | 1,42 | 8,17 % |

Die Gruppenfunktionen des Produkts wurden auf Versuchsschlüssel angewendet. 240.000 Aufrufe, anschließend gewichtete Mittel der Kandidaten. Keine 240.000 tatsächlich erzeugten Begegnungen. Gebiet und Stufenfenster werden gegen die Quellen geprüft. Im späteren Produkt gilt der reguläre Fundschlüssel. Zwei Arten können denselben Testanker nutzen. Der verirrte Keiler ist eine alternative besondere Begegnung, keine zweite gleichnamige Wildschweinpopulation im selben Habitat. Ein separater Einzelfund benötigt einen passenden Beleg. Keine Vermengung mit dem normalen Jagdcredit.

**Erkenntnis.** Die vergleichbaren Mischwälder Silken Arch und Red Rind liefern bei Gefahr 3 etwa 10 bzw. 28 Prozent größere Gruppen. Im Wald von Night Root ist Einsamkeit selbst das Signal. Eine einzelne Katze hält die Reste eines zerbrochenen Brustpanzers zwischen den Pfoten. Die Zahl der Gegner ist hier gering, der Preis eines Fehlers hoch. Long Exhale zeigt dagegen viele schwache Körper zwischen wenigen gefährlicheren. Für normalen Wald, gefährliches Gebirge und vulkanisches Gebiet lassen sich damit andere Strategien, andere Anlässe zur Rückkehr und verschiedene Absatzmöglichkeiten erproben, ohne feste Rangzonen einzurichten.

## Wie gefährlich wird es wirklich?

**Bestehendes Fenster.** Höchstens ein gemeinsames deterministisches PULSE-Fenster je geeignetem erzählendem Spielerzug. Maßgeblich ist die erste relevante Exposition, sonst die Szene. ROAD AHEAD gehört zum selben Fenster. Innen 3, Straße 5, Reise 10, Wildnis 15 Prozent als Basis, nur draußen abends +2 und nachts +5 Prozentpunkte. Pro tatsächlich geschlossenem Wurf +1 bis +10 im jeweiligen Bereich, Deckel 40 %. Im echten Dungeon eigene relative Serie mit Basis 15 % und den vorhandenen Kappen. Bei Gefahr dort nur ein tatsächlich freier, noch nicht angetroffener Minionplatz dieser Ebene und Instanz. Keine zweite Gruppe an einem bereits gebuchten Platz.

Erst die Art des Fensters entscheidet, was passieren kann. In der Wildnis tagsüber 25/10/30/15/20 Gewichte für Begegnung, Hindernis, Spur, Seltsames und Gefahr, nachts Gefahr 40. Auf Reise tagsüber Gefahr 25. Die letzte Art wird bei Alternativen ausgesetzt, frühere im jüngsten Verlauf abgeschwächt. Fehlender Populations- oder Gebietsstufenbeleg halbiert das Gefahrgewicht. Im Kampf, bei anstehendem Kampf, bestehender Bedrohung, reinen Systemabfragen, ungültigen oder wiederholten Eingaben, reinen Brettzügen, einschlägigen Suchkontakten und weiteren ausgeschlossenen Fällen ist die Rechnung nicht anwendbar. Das Fenster der Rast entscheidet vor der Buchung. Eine Unterbrechung verkürzt die Pause nach bestehenden Regeln und stoppt spätere Aktionen. Wache und Schutz behalten ihre eigene Wirkung. Kein neuer Wurf beim Betreten.

**Verdeckte Nebenwirkung.** Für eine freie, geeignete Wildnisszene bei Tag ohne Vorgeschichte und ohne bisherigen Beleg beträgt der Gefahranteil rechnerisch 15 % × 10/90 = **1,67 %**. Sobald eine Bevölkerung oder ein entsprechendes Gebietsniveau hinterlegt wird, steigt er auf 15 % × 20/100 = **3 %**. Das sind 80 % mehr Gefahrenfenster bei gleicher Öffnungschance. Nachts analog 20 % × 20/80 = 5 % gegenüber 20 % × 40/100 = 8 %. Das ist eine Folge von `pulse.js → kindOf`, kein empirisch gemessener Kampfzuwachs. Bei einem schon belegten Gebiet entfällt der Sprung. Deshalb die 392 redaktionellen Profile niemals pauschal als aktive Bestände eintragen.

| Variante | Was ändert sich? | Erwartung im standardisierten Tagfall |
|---|---|---|
| A · bevorzugt | Gefahr bleibt redaktionelle Plausibilitätsprüfung. Regionales Profil beeinflusst Zeichen und passende Besetzung innerhalb zulässiger Anlässe. | Bei gleicher Beleglage 3 % in allen vier Gebieten. Kein PULSE-Umbau. Seltener Ausreißer kann gefährlicher als häufiger Kleinkontakt sein. |
| B · nur zum Vergleich | Bei gleicher Gesamtsumme 10 oder 4 Gewichtspunkte von Gefahr zu Spur in Stufe 1/2, in Stufe 3/4 umgekehrt. | 1,5 / 2,4 / 3,6 / 4,5 %. Stufe 4 verdrängt bereits ein Drittel des ursprünglichen Spurgewichts am Tag. Später nur nach gesonderter Entscheidung. |
| C · verworfen | Stufe erhöht zugleich Rang, Gruppengröße, Aggression, Öffnung und Beute. | Mehr harte Halte, mehr Körper und mehr Erlös belohnen ständiges Farmen. Eine vierstufige Zahl erklärt nicht, welche Komponente tatsächlich gefährlich ist. |

**Lesart des Prüfstands.** Er verwendet `pulseWindow` und die unveränderten Wildnisgewichte für den gewählten Moment mit Beleg. B ist eine alternative Rechnung. Kein Verlauf von 100 aufeinanderfolgenden Zügen, keine Pausen, keine Wiederholungssperre im Zahlenvergleich. 100 gleichartige Ausgangszustände erlauben eine faire Gegenüberstellung. Nicht jedes offene Fenster ist Gefahr, nicht jede Gefahr ist ein Kampf, nicht jeder Kampf ist ein Sieg. Wenn etwa nur die Hälfte der passenden Gefahren auf Kreaturen entfiele und davon fünf Prozent auf den Honigbären, wären das unter A am Tag rechnerisch 0,075 % je geeignetem Zug. Eine extrem seltene Jagd nur an zufällige Angriffe zu hängen würde eine gezielte Expedition frustrierend machen. Besser über erkennbare Spuren, Anwohner und die bestehende aktive Suche auffindbar halten.

## Wer entscheidet über Begegnungen?

| Ansatz | Vorteil | Risiko und Urteil |
|---|---|---|
| Engine setzt jeden Vogel und jeden Waldgast | Wiederholbar, leicht zählbar | Viele belanglose Objekte und starre Szenen. Für Deko verwerfen. |
| Erzähler wählt alles innerhalb einer allgemeinen Gefahrenfarbe | Überraschende Antworten und wenig Vorarbeit | Art, Alter, Stärke und Zustand könnten erst nach der Antwort auseinanderfallen. Für Kampf und Nachweise ungeeignet. |
| Geteilte Zuständigkeit nach Konsequenz | Freie Atmosphäre und belastbare mechanische Fakten | Benötigt eine klare Übergabe. Bevorzugt mit den vorhandenen Entscheidungen und derselben Ereignisfolge. |

**Einmal entscheiden.** Bereits gebundene Individuen, reservierter Dungeonplatz, laufender Kampf und autorisierter Suchfund haben Vorrang. Kein Nachbesetzen aus einem zweiten Datensatz. Bei gewöhnlichem offenem Anlass liefert das Profil passende *Möglichkeiten*. Eine Spur kann vom Erzähler stammen, ein neues mechanisch relevantes Tier braucht die tatsächliche Übernahme in die Welt. Für einen schon vom System bestimmten Fund liefert die Engine Art, Anzahl, Identität, Alter soweit bekannt, Zustand und relevante sichtbare Merkmale. Bei einer neuen feindlichen Gruppe im offenen Gefahrfenster zunächst eng begrenzte, zum Terrain passende Besetzungen zulassen. Falls vorab eine konkrete Gruppe gewählt wird, bindet diese die Antwort. Eine zusätzliche Ermittlung, ob überhaupt etwas passiert, entfällt. Gewöhnliche Tiere können ausweichen oder warnen. Ein feindliches Fenster bleibt feindlich, auch wenn Alaric ohne Kampf entkommt.

**Am Ende des Zugs.** Engine bucht nur tatsächliche Ergebnisse. Der Extractor meldet beobachtete Personen, Tiere und lokale Veränderungen, referenziert bereits vorhandene Identitäten und vervielfältigt keine Gruppe. Quellen, Zeugen und Ungewissheit bleiben an Aussagen. Der gemeinsame Hinweisplatz für B/C hat weiter höchstens einen optionalen Hinweis. Ein Gebietsmotiv belegt ihn nur, wenn es wirklich ausgewählt wurde. Kein zusätzlicher Köder neben Gespräch, Spur und Auftrag. Die Gildenquest-Forschung bleibt eigenständig. Als gemeinsame Schnittstelle genügen die bestehenden Bezüge auf Habitat, Population, Lebensstadium, bereits gesichtete Individuen, Instanz und tatsächliches Ergebnis. Keine neuen Angebotstypen, Auszahlungen oder Abschlussregeln.

## Ein Ort, vier Rückkehren

**Timber Mile.** Die folgenden Zeilen sind Muster für knappe Eingaben an den englischsprachigen Narrator. Jeweils nur die zur Szene passende Zeile. Tatsächliche Namen und Zahlen stammen später aus dem jeweiligen Zustand. Die vier Szenen sind unabhängige Versuche.

1. **Alltag.** Ein Dachs schiebt Laub aus einem hohlen Stamm. Zwei Holzleute warten, bis der Eingang frei ist. Ein beiläufiger Blick genügt.
   > Timber Mile, old mixed woodland. A badger clears its den by the sled track. Ordinary activity, no threat.
2. **Offene Spur.** Während die Schlitten bergauf gezogen werden, taucht auf dem nassen Leder ein Abdruck auf. Er kann untersucht werden. Die Zahl der Tiere steht nicht fest.
   > TRACE only. A wolf print crosses the wet drag mark. No animal in sight. The road remains open.
3. **Gebuchte Suche.** Die Engine hat zwei erwachsene Wölfe gefunden. Einer frisst, der andere wartet am Rand. Die vom Spieler gesuchte Zahl allein hätte dafür nicht genügt.
   > Search result here. Two adult grey wolves at MEDIUM. One feeding, one watching. No attack resolved.
4. **Rückkehr nach Entkommen.** Der beschädigte Schlitten steht inzwischen ohne Kufen da. Nur der belegte Überlebende ist wieder anzutreffen. Ob die Holzleute davon wissen, hängt von ihren Zeugeninformationen ab.
   > The same surviving wolf is back, still wounded. Use its recorded condition. No fresh pack or second reward.

**Andere Anreize.** In Red Rind bieten Goblins als Händler brauchbare Beobachtungen über den Wildwechsel an. Der einzelne plündernde Verband braucht eine eigene Motivation. Die Spezies ist kein Feindflag. In Silken Arch löst die im Dämmerlicht zurückbleibende zweite Silhouette die Suche nach der abgeworfenen Rinde aus. Wer lernt, das Licht zu lesen, kann den Unterschied zwischen leerer Hülle und Tier erkennen. Beute erst nach tatsächlichem Fund. In Night Root hört ein vielgliedriger Lehrer mit dem ganzen Brustkorb den Atem des Wurzelgeflechts. Alaric kann den Rhythmus erlernen wollen. Eine anerkannte Fähigkeit entsteht ausschließlich über das vorhandene Lernen.

**Gebirge und Sinter.** An den Cold Ribs lässt ein Eisgreif ein mit Gletschereis verklebtes Expeditionsseil fallen. Wer es erkennt, hat eine ganz andere Frage als der Trophäenjäger. Überlagern sich zwei Schatten, kann der Spieler zuerst den Horst beobachten. Bei Long Exhale erkennen hitzeempfindliche Schuppen am Hals des Hüters das nächste Kältefenster. Zwischen den Dampfstößen kommen die Käfer aus den Ritzen. Statt allen Gegnern Feuerzauber zu schenken, unterscheidet der Entwurf die durch ihre Panzer geschützte Vorderreihe und die offen trocknenden Tiere. Ein Ortsdetail erzwingt keine neue Initiative- oder Wetterregel. An der Pincer Coast trägt ein Kormoran den Ring einer Tauchleine. Eine am Ort bereits bekannte Taucherin könnte ihn erkennen. Erst echtes Wissen macht daraus ein bekanntes Wrack.

**Progression ohne Stufenleiter auf der Landkarte.** F kann aus Abdrücken einen sicheren Abstand ableiten oder einen einzelnen Angreifer abwehren. E erkennt etwa, dass die gefährlichen Vögel zum Schutz des Horsts umkehren könnten. Die eigentliche Wahl ist Bergung oder Verfolgung. Für spätere D/C-Inhalte bietet sich das Abfangen eines angekündigten Durchbruchs am Grat an, für B/A das gleichzeitige Schützen einer Expedition und der Brutplätze eines gewaltigen Geistes. Als S-Bild denkbar wäre ein nach Jahrhunderten erwachendes Wesen, dessen Atem die Sinterterrassen des Dominion geformt hat. Ein Bund mit den Hütern könnte wichtiger sein als ein Sieg. [Forschung J, bestätigte Richtung](../AVERETH_FORSCHUNG_J_LANGZEITPROGRESSION_D_BIS_S.md#bestaetigte-nutzerentscheidungen-forschung-j) stützt lesbare Gegensignaturen und wirkungsspezifische Antworten. Keine D+-Werte oder Fähigkeiten hiermit freigegeben.

## Reproduktion

Aus diesem Ordner mit Node 24.22.1. `P` zeigt auf `avereth-engine` aus c6940e92. Es gibt keinen Server und keine Installation. Die HTML-Datei enthält nur die acht Beispiele und ihre Tabellen. In Chromium wurde der Inhalt als lokales Testdokument in den Speicher geladen. 8 Gebiete × 3 Phasen × 3 Zählerstände (0, 5, 10) × 3 Szenen ohne Skriptfehler, falsche Zuordnung oder horizontales Überlaufen bei 1366 × 900. Der direkte Aufruf per `file:` war in der Testumgebung gesperrt.

```sh
node labor/wildnis.mjs "$P" | diff -u labor/wildnis.csv -
node labor/wildnis.mjs "$P" html | diff -u Jagdgruende.html -
```
