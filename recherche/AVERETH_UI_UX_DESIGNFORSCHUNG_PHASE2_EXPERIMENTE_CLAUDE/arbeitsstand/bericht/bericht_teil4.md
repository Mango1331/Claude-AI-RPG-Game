## 4. Visionen

### 4.1 Ausgangslage

Vision B, der Abenteurer-Rahmen, hat dich in Phase 1 am meisten angesprochen. Das GPT-Review schlägt vor, B als Rahmen zu nehmen, C als wechselnde Bühne, D als großen Atlas und A/E als Bücher. Ich bin auf zwei Wegen weitergegangen:

1. **Gebaut:** Die Spielfläche im Prototyp ist diese Kombination, bedienbar mit echten Engine-Daten. Über ⚙ Design lassen sich vier Gegenentwürfe umschalten: Erzählbühne mit Untertiteln, Modusbildschirme, Layout A+ und Erzählung als Buch (Bilder 23–26).
2. **Weitergedacht:** Vier Visionsentwürfe aus vier bewusst verschiedenen Richtungen, jeweils mit allen Modi, Übergängen, Datenquellen und ehrlichen Schwächen. Die Entwürfe hat ein Workflow erzeugt. Eine Jury mit drei Rollen hat sie danach vollständig gelesen und bewertet, eine Faktenprüfung ihre Zahlen nachgezählt.

**Ein Vorbehalt vorweg:** Alle vier Entwürfe greifen zur Theater- und Scherenschnitt-Metapher. Das ist kein unabhängiger Beleg, denn alle hatten dieselbe Recherche als Eingabe (Lotte Reiniger, Darkest Dungeon, Papiertheater). Die Metapher hat sich trotzdem als nützlich erwiesen, weil sie die Architektur erklärt: **Die Engine bucht, die Bühne spielt ab, der Erzähler spricht.** Ob Scherenschnitt auch der richtige *Stil* ist, bleibt deine Entscheidung (Kapitel 8).

### 4.2 Die vier Entwürfe

| | V1 „Proszenium“ | V2 „Bühnenstück“ | V3 „Theatrum“ | V4 „Schauplätze“ |
|---|---|---|---|---|
| **Richtung** | Hybrid: B-Rahmen + Wechselbühne | Erzählbühne im Visual-Novel-Stil | lebendes 2D-Diorama | eigener Vollbildschirm je Modus (JRPG/CRPG) |
| **Kernidee** | Fester Rahmen, Bühne wechselt das Bühnenbild, die **Lesespalte wandert nie** („Fixstern“) | Vollflächige Bühne, Erzählung als **Leseband**, nach Absätzen geblättert; Engine als **Souffleur** | Diorama mit Bühnenplätzen und Puppen; **„Nur was leuchtet, existiert“**; Theaterzettel als Listen-Zwilling | Je Situation ein Schauplatz mit Ritualübergängen; **die Ankunft ist das Freigabesignal** |
| **Wo lebt die Erzählung?** | immer in derselben Spalte unter der Bühne | im Leseband über der Rampe, 2–7 Seiten je Zug | Lesespalte unter der Bühne, Kino-Modus zuschaltbar | je Modus an einem anderen festen Platz |
| **Stärkste Idee** | Bühnenregie als reine Funktion mit Vorrang und Hysterese; Flügel klappen im Kampf zu Leisten | Souffleurkasten: gebuchte Ergebnisse steigen vor der Erzählung auf; Inspizientenpult als Phasenanzeige | Gazevorhang als Spoilerschutz; Bühnenarbeiter während des Weltabgleichs; Dungeon als Ameisenhaufen-Schnitt | **Kampfvignette**: Kämpfe, die im selben Zug enden, öffnen keinen Kampfbildschirm |
| **Größte Schwäche** | Bei 1180 px eng; Bühne hinkt der Prosa nach (User30: Median 17 s, 7–39 s) | 3–6 Blätterklicks je Zug summieren sich | Bühnenplätze werden als Raumwahrheit gelesen; hoher Asset-Bedarf | Die Erzählung wandert; Übergangsermüdung |

**V1 „Proszenium“** ist die Verfeinerung der GPT-Hypothese und widerspricht ihr an einer Stelle deutlich: „Bühne als Hauptbereich“ ist zu ungenau. Der Hauptbereich ist ein festes Paar aus Bühne (Bild, Lage, Ziel) und Lesespalte (Stimme). Je Modus ändert sich nur das Höhenverhältnis: Platz 34 %, Kampf 58 %, Reise 70 %. Der Ort der Erzählung ändert sich nie. Jede Fläche beantwortet genau eine Frage: Kopf *Wo und wann?*, links *Wer bin ich?*, Bühne *Was ist jetzt?*, Spalte *Was geschah?*, rechts *Worauf schaue ich?*, unten *Was kann ich tun?*, Bücher *Was weiß ich?*

**V2 „Bühnenstück“** rechnet ehrlich vor, wie sich LLM-Prosa in einer Textbox anfühlt. 300 Wörter wären in einem klassischen VN-Fenster 8–9 Klicks und als Untertitel etwa 22 Einblendungen; beides ist untauglich. Geblättert wird darum nach Absätzen: 4 Seiten bei 300 Wörtern, Mit eingeschaltetem Streaming füllte sich der Stapel schneller, als man liest; ohne Streaming, wie in deinem Profil, liegt ohnehin der ganze Text auf einmal vor. Das ist das beste Argument *für* einen Kino-Modus und zugleich das beste *gegen* ihn als Standard.

**V3 „Theatrum“** formuliert drei Bühnengesetze, die ich für jede Variante übernehmen würde:
1. **Nur was leuchtet, existiert.** Klickbar ist nur, was eine Engine-ID und eine Aktion hat. Die gemalte Kulisse reagiert nie auf die Maus.
2. **Bühnenplätze sind Rollen, keine Koordinaten.** Räumlich wahr sind nur die Bänder (als Tiefe) und im Partykampf die 7-Punkt-Linie.
3. **Die Bühne spielt nur ab, sie entscheidet nie.** Sie zeichnet sofort den Endzustand. Animation läuft nur bei der Erstwiedergabe und bucht nichts.

**V4 „Schauplätze“** hat die User30-Aufzeichnung ausgezählt und daraus die wichtigste Datenerkenntnis dieser Phase gewonnen. Die Faktenprüfung hat die Zahlen nachgezählt (Kapitel 4.3).
- **Ankünfte bucht der Weltabgleich.** Ein harter Ortswechsel mit Bildschirmwechsel würde während der ganzen Erzählung den alten Ort zeigen. Nachgezählt für User30 bis Nachricht 198: Alle 31 Ankünfte und alle 32 Reisezeiten stehen im Antwort-Record, auch bei Reisen über das HUD. Nur gekoppelte Wege („hingehen und kaufen“, `bookCoupledWay`) bucht die Engine schon im Spielerzug; das kam dort nicht vor.
- **10 von 13 Kämpfen in User30 begannen und endeten im selben Spielerzug** (nachgezählt). Drei liefen über mehrere Züge. Ein klassischer Kampfbildschirm wäre fast immer nur Ein- und Ausblenden ohne Entscheidung.
- **Daraus folgt die Kampfvignette:** Ein Kampf, der im selben Zug endet, läuft als Gefechtsfenster im aktuellen Ort. Die volle Kampfbühne kommt nur, wenn der Spieler entscheiden muss.

Mein Prototyp bestätigt das von der anderen Seite: Wählt man im Atlas ein anderes Ziel als damals, bleibt Alaric am alten Ort, bis ein Weltabgleich die Ankunft bucht.

### 4.3 Urteil der Jury und Faktenprüfung

@@JURY@@

### 4.4 Synthese: „Avereth-Proszenium“

Aus den vier Entwürfen, der Jury und dem gebauten Prototyp ergibt sich für mich eine Kombination. Sie ist **ein Vorschlag zum Ausprobieren, keine Festlegung**. Kapitel 8 listet, was du entscheiden müsstest.

**Grundgerüst (aus V1, getragen von B):**
- **Rahmen mit fünf Konstanten** (V4), in jedem Modus an derselben Stelle: Kopf mit Ort, Zeit und Zugphase; linker Flügel „Ich“ mit Werten, Party, Ziel und Wirkungen; Eingabe mit Aktionsleiste; Buchknöpfe; Anker zum letzten Zug.
- **Mitte: Bühne und Lesespalte als festes Paar.** Die Lesespalte ist der Fixstern: gleiche Position, gleiche Breite (60–75 Zeichen), gleicher Satz. Erprobt ist im Prototyp die Anordnung **Bühne links, Lesespalte rechts in voller Höhe** (X19). V1 hatte die Spalte unter der Bühne vorgesehen; diese Variante ist nicht gebaut. Die Bühne ändert ihre Größe nur an Zuggrenzen, nie unter dem lesenden Auge. Die Spalte lässt sich auf Handlungsmarke, Hauptbuchzeile und ersten Absatz einklappen („Überflieger“), weil „Erzählung aus“ im Prototyp überraschend gut trug. Technisch wäre die Spalte in ST der umgelegte `#chat`, damit Streaming, Swipe und Bearbeiten nativ bleiben.
- **Rechter Flügel „Fokus“** (V1 und V3 kombiniert): im Normalfall „Hier“ (Boden, Merkmale, nahe Wege), bei Auswahl ein Inspektor mit genau den Aktionen dieses Dings. Zugleich ist er der **Listen-Zwilling** der Bühne (V3): Alles, was die Bühne zeigt, steht hier als Text mit denselben Aktionen. Das sichert Tastaturbedienung, das Bewegungsprofil „Aus“ und den schnellen Überflieger.
- **Atmende Flügel** (V1): Nur wenn nach dem Zug im Kampf entschieden werden muss, klappen sie zu 64-px-Leisten zusammen. Auf Reisen nicht: Jeder Layoutsprung kostet Orientierung, und der Breitengewinn lohnt sich nur im Gefecht (beide Jury-Rollen).
- **Rückfallschalter:** „Rahmen aus“ führt zurück zu Layout A, „Bühne aus“ lässt nur Rahmen, Spalte und Listen stehen (V1, V4).

**Regie (aus V1 und V4):**
- Eine **Bühnenregie** als reine, getestete Funktion: Projektion + letzter Zug + Zugphase + Blickfokus → Modus. Vorrang: Erstellung > Kampf > Reise unterwegs > Rast > Handel > Dungeon > Gilde > Markt > Platz. Hysterese: Ein beendeter Kampf hält die Bühne bis zur nächsten Spieleraktion, ohne Pflichtklick: Jede Aktion löst sie (Kanon §10, kein erzwungenes Weiter). Erstellung und Kampf erzwingen ihre Bühne, alles andere darf der Spieler anheften.
- **Kampfvignette statt Pflicht-Kampfbildschirm** (V4): Ein Ein-Zug-Kampf spielt als Choreografie im aktuellen Ort ab. Die volle Kampfbühne mit Zielwahl öffnet nur, wenn der Kampf nach dem Zug noch läuft.
- **Schwellenzustand und Ankunft als Freigabe** (V4): Nach dem Aufbruch wird die alte Kulisse unscharf, ein Weg-Banner nennt das Ziel. Die Titelkarte des neuen Orts kommt mit dem Weltabgleich, also genau dann, wenn man wieder handeln kann. Titelkarte nur beim Erstbesuch, sonst ein Ortschip.
- **Übergänge in drei Stärken** (V4): Schnitt (Laden, Swipe, Revision), Blende (lokal, Wiederbesuch), Ritual (Weltwechsel, Kampf, Zeremonie). Kein Übergang bremst die Eingabe.

**Wahrheitsregeln (aus V3, im Prototyp erprobt):** die drei Bühnengesetze aus 4.2, dazu die Regeln, die der Prototyp schon einhält. Jede Fläche bekommt ein eigenes Spielersicht-Modell mit Whitelist. Die Rollen der Figuren kommen nach der strengen Regel aus `hint_slot.js`: nur öffentliche oder Alaric bekannte Berufe. Kreaturfiguren werden nur nach dem angezeigten Namen gewählt, nie nach Monsteranker, Körperbau oder Modell: Anker sind Werteschablonen, eine Silhouette danach könnte eine stärkere Variante verraten (X22). Verdeckte Gegner und Gegner in voller Deckung erscheinen nicht. Dazu kommt aus V3 das **Regiebuch** (cueSheet): eine reine Funktion mit Whitelist und Never-Liste, die für einen unbekannten Ereignistyp keinen Effekt erzeugt, plus ein Test auf Endzustandsgleichheit nach jeder Animation.

**Zwei Register** (alle vier Entwürfe): das **System** (Glas und Gold, exakt, privat, kanonisch in `rules_text.json` system.0) für Werte, Inventar, Aufstieg und Erstellung. **Alarics Notizbuch** (Leder und Tinte, subjektiv, mit Quellsiegeln) für Atlas, Chronik, Personen und Gerüchte. Der Stilwechsel sagt dem Spieler, wie verlässlich eine Angabe ist.

**Einzelne Ideen, die ich übernehmen würde:**

| Idee | aus | warum |
|---|---|---|
| Kreide und Siegel im Kontor: bindende Angebote gesiegelt, nicht bindende als Kreide („genannt – nicht kaufbar“) | V4 | macht FP-06 und den User30-Befund (Nachricht 197) ohne Erklärtext sichtbar |
| Gazevorhang bzw. Einstellung „Bühne sofort / mit der Erzählung“ (E10) | V3, V1 | schützt Spannung (Fallen, Wahrnehmung, PULSE-Halt), ohne den Text zu verzögern |
| „Tinte trocknet“ statt Platzhalter-Figuren während des Weltabgleichs | V1 | ehrlich gegenüber FP-03; neue Personen treten danach mit Neu-Glanz auf |
| Dungeon als Seitenschnitt, Dunkelheit hinter dem letzten bekannten Abschnitt | V1, V3 | entspricht exakt dem linearen Abschnittsmodell; verrät keine Länge |
| Rastplatz als Gedächtnisort: gemeinsame Momente glimmen als Funken | V1, V4 | Weltgedächtnis als Abendritual, ohne Modellaufruf. Ein Lagerfeuer nur bei belegtem Ortsmerkmal (ENT-388) |
| Reisezettel am Kartenknoten | V1, V4 | Atlas wird Reisetagebuch |
| Der Rahmen baut sich auf (nach der Erstellung, später der Party-Flügel beim ersten Begleiter) | V1 | Einführung durch Enthüllung statt Tutorial |
| Zeremonie wartet auf Stille (öffnet erst, wenn Erzählung fertig und Eingabe leer) | V1 | der größte Moment unterbricht nie das Lesen oder Tippen |
| Name ↔ Figur: Hover über einen Namen in der Prosa lässt die Figur aufleuchten und umgekehrt | V2, V3 | verbindet Erzählung und Bühne, ohne Text zu verändern. Nur bei eindeutiger Identität (siehe unten) |
| Rückblende-Bühne bzw. „Bühnenfotos“ in der Chronik aus dem damaligen Zustand | V2, V3 | Chronik ohne gespeicherte Bilder und ohne späteres Wissen |
| Kino-Modus (Absatzseiten) nur für Kampf und große Szenen, nie Standard | V2 | Atmosphäre, wo sie trägt; Lesekomfort im Alltag |
| Kostüm als Laufbahn: Klasse und angelegte Ausrüstung als Ebenen an Alarics Figur, nur aus gebuchter Klasse und `item.equipped`. Als Rangzeichen nur die Gildenplakette mit Kerben je Gildenrang; der Machtrang (F, E …) bleibt eine Systemanzeige und wird kein Abzeichen an der Figur (ENT-278) | V3 | „meine Figur lebt in der Welt“ – von beiden Jury-Rollen unter die besten Bausteine gewählt |
| Zeigen statt Tippen: Klick auf Figur, Namen oder Requisit setzt einen Zielchip mit ID im bestehenden Muster „(Target: …)“ | V2 | Freitext bleibt frei, das Ziel wird trotzdem eindeutig. Aus der Prosa nur bei eindeutiger Identität; sicherer ist der Klick auf Figur oder Liste |
| Revisionssprache: „Würfe bleiben, Erzählung und Weltabgleich neu“ (Swipe) gegen „Ab hier neu spielen“ | V2, V1 | macht die heute unsichtbare Swipe-Semantik lesbar |
| Billiger Effekt mit Wirkung: Besiegte klappen wie im Papiertheater um, Akt-Karte beim Tageswechsel | V2 | kaum Aufwand, viel Spielgefühl |
| Bühnenprobe-Werkzeug: alle Figuren, Posen und Rückfälle auf einer Seite, mit Bericht über fehlende Assets | V3 | macht den Asset-Stand prüfbar, bevor er im Spiel auffällt |

**Was ich verwerfen würde:**
- **Das Leseband als Standardform der Erzählung** (V2): Bei 3–6 Klicks je Zug wird es über einen Abend zur Klickarbeit. Mein Variantenvergleich (X19, Bild 23) bestätigt das.
- **Den wandernden Erzählplatz** (V4): Die Prosa an fünf Orten zerreißt das Lesen und den Rückblick.
- **Eine Kampfbühne für jeden Kampf** (V4 widerlegt sich hier selbst und hat das richtig erkannt).
- **Den Atlas als Dauer-Hauptfläche** (V1, GPT-Review §2): Die Engine kennt keine Koordinaten. Als Buch und Reisebühne trägt der Atlas, als Dauerfläche wäre er leer.
- **Bühnenplätze nach Beruf ohne Kennzeichnung** (V3): Ein Händler links vom Brunnen wird als Lage gelesen. Wenn überhaupt, dann mit festen Vorlagen und dem Stempel „Bühnenkonvention“.

### 4.5 Die neue Rolle der Erzählung

Die wichtigste Verschiebung dieser Phase betrifft nicht den Rahmen, sondern die Erzählung:

- **Die Erzählung ist die Stimme, nicht die Landkarte.** Was gebucht ist, zeigt die Bühne: Ort, Personen, Kampf, Preise, Zeit. Die Prosa trägt Stimmung, Deutung, Stimmen, Gerüche. Man muss sie meist nicht lesen, um zu wissen, was gilt. Man liest sie, weil sie das Spiel lebendig macht. **Ausnahme:** Gewöhnliche Suche, Jagd, Erkundung und Fährten gehören dem Erzähler (ENT-446, ENT-443). Ihr Ergebnis steht nur in der Prosa, die Zugkarte zeigt dafür keine Probe. Eine eingeklappte Spalte („Überflieger“) muss deshalb mindestens den ersten Absatz zeigen, und eine Ansicht nur mit Zugkarte verliert solche Funde.
- **Ein Zug ist ein Block.** Handlungsmarke → Puls bzw. Hauptbuchzeile (sobald gebucht) → Prosa → Folgeentscheidung. Die Ansicht ankert am Blockanfang, nicht am Textende. Die Handlungsmarke ist eine reine Anzeige aus `extra.avereth_action_input`. In `extra.display_text` darf die Ansicht nicht schreiben: Dieses Feld verwaltet die Runtime selbst, etwa für den Marker inaktiver Revisionen und die Panelanzeige (`runtime.js` 1021, 1216, 1243, 1685–1690). Ob HUD-Handlungen im Chat als Marke oder weiter als englischer Spielersatz erscheinen, ist Frage E17.
- **Die Bühne spielt die Wartezeit, die Prosa erzählt das Wie.** Bis die Erzählung erscheint, vergehen heute im Median rund 27 s, weil Streaming in deinem Profil aus ist (ENT-256). Diese Zeit füllt die Choreografie der Ergebnisse, die der Spielerzug schon gebucht hat: Treffer, Kauf, Rast, Aufbruch. Tote Wartezeit wird zum Spannungsbogen, ohne künstliche Verzögerung. Was erst der Weltabgleich bucht (Ankunft, Reisezeit, neue Personen und Angebote), zeigt die Bühne erst danach.
- **Die Erzählung wird zur Navigationsfläche.** Namen, Orte und Gegenstände aus Spielerwissen werden zu Stichwort-Links (ST-MessageFormatter). Ein Klick öffnet die Karte im Fokusflügel. Nach dem Weltabgleich werden neu gebuchte Namen zu Links. **Grenze:** Ein Name im Text ist noch keine Identität (ENT-333). Ein Link entsteht nur, wenn der Name im Spielerwissen genau einer ID gehört. Bei Namensvettern, mehreren gleichnamigen Gegnern oder Stücken gibt es keinen Link, und erst recht keinen Zielchip. Dann wählt der Spieler auf der Bühne oder in der Liste. Gebaut ist das noch nicht.
- **Die Erzählung bleibt eine einzige Quelle.** Spalte, Kino-Modus und Chronik sind Ansichten derselben ST-Nachricht. Swipe, Bearbeiten und Streaming bleiben nativ.
- **Ehrliche Grenze:** Die Bühne hinkt der Prosa bei neuen Personen und Angeboten hinterher, weil erst der Weltabgleich sie bucht. Das ist richtig so und muss als „Tinte trocknet“ sichtbar sein, nicht als Fehler wirken.

### 4.6 Die Spielsituationen im Einzelnen

| Situation | Bühne zeigt | Erzählung | Bedienung | heute möglich | später mit Mechanik |
|---|---|---|---|---|---|
| **Kampf** | Bandboden (Solo relativ zu Alaric; Party auf der echten 7-Punkt-Linie), Figuren mit HP-Balken, Zugleiste, Choreografie aus `enc.log` | Lesespalte; Kino-Modus optional; die Choreografie läuft zuerst | Figur anklicken = Ziel; Skillkarte = Reichweite leuchtet, Vorschau mit Kosten; Fläche = Getroffene vorab; Enter sendet; alles durch `validateActionSelection` | **ja, gebaut für den Solokampf** (Bilder 03–08). Die Partylinie liefert die Engine heute schon (`combatLine`, im Prototyp als `line` exportiert); gezeichnet ist sie im Prototyp noch nicht, es gibt keine Aufzeichnung mit Partykampf | Paarabstände im Solokampf (P03; laut ENT-307 erst nach Klärung der Bewegungsregeln), Ankündigung starker Angriffe (KAMPF-04). Absichtssymbole in jedem Zug sind verworfen (ENT-19) |
| **Erkundung (Ort)** | Ortsbild als Prospekt, Anwesende als Figuren, Hotspots (Brett, Tresen, Wege, Rast) | Lesespalte | Klick auf Hotspot = genau die Engine-Option; Figur = Personenkarte mit Aktionen | **ja, gebaut** (Bild 01) | feste Bühnenanker für Lore-Orte |
| **Erkundung (Dungeon)** | Seitenschnitt der Abschnitte, Dunkelheit dahinter, bekannte Gefahren und Riegel | Lesespalte; Raumchronik an den Kammern | Weiter-/Rückweg-Taste, „leise gehen“, Kammer anklicken | **ja** (Dungeonkarte gebaut, Bild 13; Seitenschnitt nicht) | Raumdaten (Ausgänge nach Seite, Größe, Licht) |
| **Handel** | Kontor: links Alarics Bündel nach IDs, rechts gesiegelte Angebote, daneben die Kreidetafel | Gesprächsstreifen; verbindlich ist nur, was gesiegelt ist | Mengenwahl je Position bis zur Restmenge; Summe aus `tradeDraft`; „Wo steht das?“ markiert den Textbeleg | **ja, gebaut** (Bilder 09, 10) | Warenkorb über mehrere Angebote (heute eine Auswahl je Nachricht, FP-06) |
| **Rast** | Kammer oder Rastplatz, Gefährten im Halbkreis, Zeitraffer. Feuer und Regen nur aus belegtem Ortsmerkmal bzw. Wetterfakt (ENT-388), Wache und Schutz nur, wenn gebucht (ENT-130, ENT-131) | keine bei ungestörter Rast; groß und mittig bei Unterbrechung | Dauerwahl über die Systemaktion `#rest`. Rast ist kein einheitlicher Zugtyp: Bleibt das PULSE-Fenster zu, ist `#rest` ein Systemfenster ohne Erzählung; öffnet es sich, wird daraus ein erzählter Zug (`native_actions.js` 148–161). Die Rastbühne braucht beide Wege | **ja, gebaut** (Bild 17, nur der Weg ohne Erzählung) | Wachplan als gebuchter Wert |
| **Reise** | Atlas als Buch zum Planen; während eines Reisezugs Schwellenzustand: alte Kulisse unscharf, Weg-Banner mit dem gewählten Ziel (aus `auth.gos`); Ankunft, Reisezeit und Tintenspur erst nach dem Weltabgleich | Reisezettel am Ziel | Ziel anklicken → Reisekarte → Aufbrechen; Zeit nur als „nah/Reise, Engine-Pauschale ohne Distanz“ | **ja, gebaut** (Bilder 11–12, 14) | gemalte Regionalkarte nur als Kulisse; Wege nach Wegstufe (ENT-199), keine festen Reisedauern (ENT-220), keine Entfernungsklassen (ENT-424, verworfen) |
| **Dialog** | Gegenüber als Halbfigur, Merkzettel aus Spielerwissen | Mittelspalte | Themenchips legen nur Entwürfe ✎ an | teilweise (Personenbuch gebaut) | Sprecherbelegung für wörtliche Rede |
| **Aufstieg** | Zeremonie in drei Stufen (Lauf am XP-Ring → System-Fenster → eigene Bühne für Rang/Klasse) | Bildunterschrift | Stepper mit Live-Vorschau (widerspricht ENT-40, siehe E6); Annehmen bestätigt; „Später“ immer möglich | **ja, gebaut** (Bilder 15, 16) | – |
| **Erstellung** | Erwachen als System-Sequenz: Klassenpodeste, Skillkarten, Charakterbogen | keine | Reiter-Stepper, jede Wahl bis zur Bestätigung folgenlos | **ja, gebaut** (Bild 28) | Namenswahl wäre eine Kanonänderung |

### 4.7 Und ein eigener Client?

Alle vier Entwürfe lassen sich so bauen, dass die teuren Teile in einen späteren eigenen Client wandern: Spielersicht-Modelle, Bühnenregie, Choreograf, Bühnenvorlagen und Bücher. Die Prototypen dieses Berichts sind bereits ein Beleg dafür: Sie laufen ohne ST, nur mit der Engine und dem Chat. **Ein eigener Client ist damit kein Umbau der Engine, sondern ein anderer Behälter für dieselben Teile.** Vorgezogen werden muss davon nichts. Was in ST gebaut wird, sollte nur sauber getrennt sein: Modell, Regie und Ansicht in eigenen Modulen, die ST-Brücke klein und abschaltbar.
