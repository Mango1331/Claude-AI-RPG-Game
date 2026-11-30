# Avereth .275 – unabhängiger fachlicher und technischer Gegenreview des UI-Masterplans

**Stand:** 30.11.2026 · **Prüfer:** Claude Fable 5.2 (Verfasser des UI-Masterplans; Leitung und Runde 1), abgeschlossen mit Claude Opus 5.5 nach Erschöpfung des Fable-Kontingents (Runde 2; zur Unabhängigkeit siehe §2) · **Auftrag:** unabhängiger Gesamtreview der Umsetzung E0–E10 gegen Masterplan, Fachplan E1, Aktionskatalog, Entscheidungen D1–D11, F1–F12, GPR1–GPR5 und Kanon, ohne Produktänderung.

| Referenz | Commit |
|---|---|
| Basisprodukt .270 | `5ae062b9` |
| Abgenommener Produktcommit .275 | `d853050e` |
| Kopf von `experiment/211-openrouter-helper-single-runner` | `588de253` (Produkt identisch mit `d853050e`) |
| Dokumentationsstand `main` bei Auftrag | `5ee46161` |

Belege, Proben, Rohergebnisse und Bilder liegen in [`gegenreview_275/`](gegenreview_275/README.md); die vollständige Soll-Ist-Matrix in [`gegenreview_275/SOLL_IST_MATRIX.md`](gegenreview_275/SOLL_IST_MATRIX.md).

## 0. Ergebnis in Kürze

**Empfehlung: NO-GO für den persönlichen Spieltest mit .275, bis ein kleiner Korrekturstand die acht R2-Befunde B1–B8 behebt; danach GO mit Beobachtungsvorbehalten.** Einen Freigabeblocker R1 gibt es nicht.

**Was trägt:**
- **Kern unverändert und belastbar.** Alle 157 archivierten Kampagnen falten auf .270 und .275 identisch. Freitext-Prompts sind für 4 183 archivierte Züge bytegleich, bis auf die beabsichtigten D9-Zeilen eines Fallenzugs (User20, Nachricht 49) und die `#help`-Liste. Kein Münz- oder Gegenstandsfluss außerhalb von Ereignissen.
- **Projektion korrekt.** Sie ist an 2 829 Präfixen bis 843 Nachrichten gleich dem vollen Fold, auch nach 23 Arten von Revisionen; eine veraltete Projektion kann nichts Falsches buchen.
- **Reise stimmig.** Klick und `#go` buchen bei der Reise in 1 495 von 1 495 Vergleichen dasselbe, geplanter Freitext ebenso bis auf das gewollte hostseitige Torfeld der „Zum Tor“-Karten. Der gemischte Modus kann eine Wahl nicht umbiegen.
- **Geheimnisse gewahrt.** In 8 681 differenziellen Vergleichen und auf 3 447 Kartenständen verrät die neue Oberfläche nichts Verborgenes. Das Escaping hält: 9 924 HTML-Stücke mit feindseligen Namen, keine Einschleusung.
- **Abnahme reproduzierbar.** 3806/3806 Tests, beide Replays, die sechs Etappen-Smokes und der Hostvertrag neu gelaufen. Die Korrekturen des eigenen Reviews des Implementierers sind echt, kein Test wurde geschönt.

**Was vor dem Spieltest behoben werden sollte (R2):**

| ID | Befund | Wirkung |
|---|---|---|
| B1 | D9: Eine ausgewichene Falle wird nicht gebucht, wenn die bestätigte Ankunft hinter dem Dungeon abseits der Pfadknoten liegt (Stadt statt Halle; Plan „zum Tor + zur Halle + Abgabe“ mit einer Ankunft). | Erzählte Falle bleibt verborgen und scharf; die Nachmeldung wird abgelehnt. |
| B2 | „Aufheben“ nimmt sofort, was neben einer anwesenden Person liegt, die kein Händler ist. | Fremdes Gut ohne Reaktion der Person, ohne Erzählung. |
| B3 | Die Zugkarte schweigt zu abgelehnter Ankunft, Abgabe und Kauf (etwa jeder sechzehnte Zug). | Die Karte beantwortet „bin ich angekommen, ist abgegeben?“ nicht. |
| B4 | Die neueste Zugkarte liegt nach jedem Zug unterhalb des sichtbaren Chats. | Die wichtigste neue Rückmeldung wird übersehen. |
| B5 | Pfeiltasten auf der Tab-Zeile lösen zugleich SillyTaverns Swipe aus. | Bezahlte Neugenerierung der letzten Antwort je Tastendruck; der Smoke meldet trotzdem „kein Aufruf“. |
| B6 | Ein Doppelklick bestätigt die Rückfrage („Aufgeben…“ 12 von 12). | Auftrag ohne Absicht aufgegeben. |
| B7 | Ein Doppelklick auf einen Tab trifft ein Element im aufgehenden Panel. | Begleiter entlassen oder unbemerkter Reiseentwurf (in .270 ähnlich, aber jetzt Hauptnavigation). |
| B8 | „Bis zum Abend“ (Lernen) bucht ab 18 Uhr bis zum nächsten Abend. | 18–24 Spielstunden in einem Zug, ohne PULSE. |

**Gesamturteil:** Avereth ist mit der neuen Oberfläche ein besser spielbares RPG geworden, ohne freie Narration, Spielerhoheit im Kern oder Zustandsintegrität einzuschränken. Die Mängel liegen in drei Bereichen und sind ohne Umbau zu beheben:
- die Rückmeldung der Zugkarte (B3, B4);
- Zeiger- und Tastaturereignisse im Host (B5–B7);
- drei Randregeln der Engine (B1, B2, B8).

Dazu kommen 14 R3-Punkte zur Beobachtung, 22 R4-Punkte und eine Reihe widerlegter Verdachtsfälle (§4).

## 1. Geprüfter Stand und eigene Basisprüfung

| Referenz | Commit | Eigene Prüfung |
|---|---|---|
| Basisprodukt .270 | `5ae062b9` | als Vergleichsstand ausgecheckt |
| Abgenommener Produktcommit .275 | `d853050e` | geprüfter Endstand |
| Branch-Kopf des Entwicklungsbranches | `588de253` | Remote-HEAD bestätigt; gegenüber `d853050e` nur zwei Testdateien geändert (`tests/ui/e10_people.test.js`, `tests/ui/projection.test.js`), Produktcode identisch |
| Dokumentationsstand `main` bei Auftragsbeginn | `5ee46161` | Remote-HEAD bestätigt; während der Prüfung kam `42add104` (UI-Ideenvorrat des Nutzers) hinzu und ist übernommen |

**Nachgewiesen durch eigene Läufe (30.11.2026):**

- Versionsangaben stimmen überein (Manifest, `package.json`, Vertragsrevision `4.3.0-c.6.6.275`).
- Die fünf archivierten Etappen-Diffs unter `recherche/abnahme_271/` bis `abnahme_275/` sind bytegleich mit den Git-Diffs der genannten Commits.
- Node-Suite: 3806/3806 auf `d853050e` und auf `588de253`.
- Historischer Replay: 2235 Fälle, 0 nicht akzeptiert. Moderner Replay: 298 Fälle, 0 geändert.
- Eigener Hostlauf des Hub-Smokes (`hub272`) auf SillyTavern 1.19.1 in einer frisch gebauten isolierten Sandbox: 48/48, keine Seitenfehler.
- Umfang der Änderung .270 → .275 im Produkt: 75 Dateien, +6807/−168 Zeilen, davon rund 3 500 Zeilen Produktcode. Neue UI-Tests: 13 Dateien mit 104 Testfällen (`tests/ui/`); kein `skip`, `todo` oder `only`.

## 2. Vorgehen, Unabhängigkeit und Grenzen

**Arbeitsweise.** Ich habe den Produktcode und die Tests selbst gelesen und die Hauptbefunde mit eigenen Proben nachgestellt. Die Breite der Prüfung kam aus parallelen Review-Agenten mit einem gemeinsamen Briefing (`BRIEFING.md`, `BRIEFING_R2.md` im Belegarchiv). Je Prüfdimension gab es einen Finder. Er musste jede Vermutung durch einen Lauf beweisen oder widerlegen und Datei und Zeile angeben. Jeder Befund ab R3 ging an einen Gegenprüfer, der ihn widerlegen sollte. Die Dimensionen:

| Bereich | Dimensionen |
|---|---|
| Spielmechanik | D9/GPR1/GPR2 und R3; getippte Reisewahl, `#go`, gemischter Modus, Stealth, Tor; getippte erzählte Aktionen E6–E8; Systemaktionen mit Zeit, PULSE und Wachstum; Besitz, Mengen, Handel und Zustimmung; Abgabe, Zahlung und Reiseunterbrechung; freie kreative Aktionen und Wechselspiel der drei Eingabewege |
| Projektion und Speicherung | Projektion gegen den autoritativen Fold, Revisionen, fehlerhafte Präfixe, Speicher und Laufzeit; Vorwärts- und Rückwärtskompatibilität von Kampagnen und Prompts |
| Spielerwissen | differenzielle Geheimhaltungsprüfung der Orts-, Karten- und Hintergrundflächen sowie der Zugkarte, des Systempanels, der Personen-, Party- und Charakterflächen |
| Bedienung und Gestaltung | unabhängige Hostläufe in einer isolierten SillyTavern-1.19.1-Sandbox (fünf Fenstergrößen, acht Szenarien, 910 vermessene Zustände, 1 014 Bildschirmfotos, Interaktionsproben); Escaping, Sendewege, Fehlerisolation und CSS |
| Abnahme | Soll-Ist-Matrix in drei Teilen mit Skeptikerprüfung; Prüfung der 59 Punkte der eigenen adversarialen Reviews des Implementierers, der geänderten Tests und Werkzeuge und der Smokes |

**Endkontrolle vor der Veröffentlichung:** Zwei weitere Agenten prüften den fertigen Bericht. Der eine öffnete alle 84 Datei:Zeile-Angaben im Produktcode; alle stimmen. Der andere glich Zahlen und Verweise mit den Rohergebnissen ab; seine 15 Hinweise (vor allem zu knapp gefasste Zahlen) sind nach eigener Nachprüfung eingearbeitet (`ergebnisse/endkontrolle.json`).

**Prüfmethoden mit eigener Beweiskraft:**
- Differenzielle Geheimhaltungsprüfung: alle sichtbaren Ausgaben vor und nach einer Änderung allein des verborgenen Zustands vergleichen (8 681 Vergleiche bei den Ortsflächen, 3 447 Zustände bei den Karten).
- Archivläufe über bis zu 192 archivierte Chats, darunter der 843-Nachrichten-Chat.
- Dieselben Züge auf .270 und .275 in getrennten Prozessen.
- Mutationsproben: Produktverhalten absichtlich brechen und zählen, ob ein Test rot wird.
- Browserläufe im unveränderten Produkt.

**Unabhängigkeit, offen dargelegt.** Runde 1 (die Dimensionen oben bis auf die in Runde 2 genannten, die Hostansichten, die Matrixteile E0–E5 und E1) und die eigenen Proben des Leitprüfers liefen mit Claude Fable 5.2. Am 30.11.2026 gegen 10 Uhr UTC war dessen Kontingent erschöpft. Runde 2 schloss den Review mit **Claude Opus 5.5** ab: Matrix E6–E10, Skeptiker, die Dimensionen getippte Aktionen, Systemaktionen mit Zeit und PULSE, kreatives Spiel, Abnahmeprüfung und Seitenintegration sowie die Gegenprüfungen. **Opus 5.5 ist das Modell, das E0–E10 implementiert hat.** Es arbeitete in einer anderen Sitzung ohne den Kontext des Implementierers, kann aber dieselben blinden Flecken haben. Gegenmaßnahmen:
- Die Agenten der Runde 2 erhielten diesen Hinweis ausdrücklich und mussten Befunde durch Läufe belegen.
- Sieben der acht R2-Befunde (B1–B7) stammen aus Runde 1; B8 wurde in Runde 2 gefunden und unabhängig gegengeprüft. Alle Nachweise sind deterministische Läufe, keine Urteile.
- Wo eine Einstufung nur aus Runde 2 stammt, ist das im Befund vermerkt.

**Arbeitsgrenzen eingehalten:**
- keine Produktänderung, kein Commit auf dem Entwicklungsbranch, kein neuer Remote-Branch;
- keine Providerrequests (nur Mockprovider in der Sandbox);
- keine Installation im persönlichen SillyTavern-Profil, keine Kanonänderung, keine E11-Arbeit.

Die experimentellen Korrekturen in diesem Bericht liefen nur in Scratch-Kopien und sind als Diff archiviert.

**Grenzen der Prüfung:**
- Kein echtes Modell: Narration und Extraktion kamen aus archivierten oder geskripteten Antworten. Die Wirkung der neuen Haltzeilen auf einen echten Narrator bleibt offen (bekannter Punkt R3a).
- Der Browserbefund stützt sich auf Chromium, Maus- und Tastaturereignisse über Playwright; Touch, Bildschirmleser und Zoom sind nicht geprüft.
- Die Hostläufe nutzten die mitgelieferten Testkampagnen, keine echte persönliche Kampagne.
- Die vollständige Hostabnahme aller 32 Modi wurde wie beauftragt nicht wiederholt; die sechs Etappen-Smokes und der Hostvertrag liefen einmal unabhängig nach.

## 3. Soll-Ist-Matrix

Die vollständige Matrix mit Beleg je Zeile steht im Anhang [`gegenreview_275/SOLL_IST_MATRIX.md`](gegenreview_275/SOLL_IST_MATRIX.md). Sie ist aus drei Matrixteilen, den Korrekturen der Skeptiker und drei Angleichungen des Leitprüfers an Tabelle 3.1 (D1, D3, F6) erzeugt: 430 Anforderungen, davon 285 vollständig, 32 sinnvolle Abweichung, 96 teilweise, 8 fehlerhaft, 4 nicht umgesetzt, 5 zurückgestellt.

**Bindung und Status.** „Verbindlich“ sind die Entscheidungen D/F/GPR, Kanonregeln und ausdrückliche Abnahmekriterien; „Vorschlag“ sind Planvorschläge wie Dateiaufteilung, Zwischencommits und einzelne Bausteinformen. Bei Vorschlägen ist eine Abweichung kein Fehler. Die meisten „nicht umgesetzt“-Zeilen sind geplante Zwischencommits oder Katalogvorschläge (Suchentwurf, Verkaufsverweis, Registrierungsentwurf). Die acht „fehlerhaft“-Zeilen gehören zu B1, B2, B3, B5 und C1. Der Status sagt, ob eine Planregel erfüllt ist; die Einstufung R1–R4 in Abschnitt 4 bewertet die Wirkung im Spiel.

### 3.1 Entscheidungen D1–D11, F1–F12, GPR1–GPR5

| Entscheidung | Status | Begründung (Befunde in Abschnitt 4) |
|---|---|---|
| D1 Layout A | teilweise | Statusleiste, Tab-Reihe und genau ein Panel sind umgesetzt. „Eine Tab-Reihe“ hält am Standard-Desktop nicht: Bei 1180 px Fensterbreite ist die Chatspalte 590 px breit, und die Tabs brechen in jedem Szenario auf zwei Zeilen um. Nur das Panel ist auf 46 % begrenzt, der gesamte Aktionsbereich nicht. |
| D2 Designsystem Bronze/Gold | vollständig | Tokens und Bausteine durchgängig. Ausnahme ohne Spielwirkung: Hover-, Fokus- und Auswahlzustände von Knöpfen in Nachrichten folgen noch den Regeln von .161 (N14). |
| D3 sofort, Entwurf oder Bestätigung | teilweise | Die drei Sendearten sind sauber getrennt, keine Pauschalbestätigung. Ein Doppelklick bestätigt die zweite Stufe (B6). „Später“ bei der Klassenwahl fragt nach, obwohl nichts endgültig ist (N5). |
| D4 `#go` für alle zulässigen bekannten Ziele | vollständig (Planlücke) | Gemeinsame Zielmenge für Klick, `#go` und Planung; Klick und `#go` in 1 495 von 1 495 Vergleichen gleich. Nach Planwortlaut erfüllt. Die Planlücke: Bekannte Räume sind vom Tor aus kein Ziel mehr, .270 nahm den zuletzt verlassenen Raum an (N1, Entscheidung nötig). |
| D5 Zugkarte nur bei Änderung oder wichtigem Hinweis | teilweise | Abgelehnte Ankunft, Abgabe und Zahlung fehlen (B3); während des Weltabgleichs falsches „Reise unterbrochen“ (C1); die neueste Karte liegt unterhalb des sichtbaren Bereichs (B4). |
| D6 Hintergründe mit manuellem Vorrang | teilweise | Automatik, Tageszeit und Sperre wirken. Eine Handwahl mit `.jpeg`, `.gif` oder `.avif` wird nie gezeigt (C10). |
| D7/D8 erstes Paket mit R1 und R3 in einem Build | vollständig | .271 enthielt Reise-UI, „Kampf beginnen“ und R3a–c. |
| D9 ausgewichene Falle hält nicht an | teilweise | Der Weg geht weiter, andere Haltgründe bleiben. Die Buchung fehlt bei Ankünften abseits der Pfadknoten (B1). Der Halt hält nur gegen die erste gemeldete Ankunft (C6a, wie .270). `journey.continue` würfelt keine Falle (C6c). |
| D10 kombinierter Rückweg | vollständig | Die Wegprüfung bleibt maßgeblich, die Optionen verraten keine verborgene Gefahr. Rückweg in einen anderen Dungeon ohne „Eintreten“ (N3). |
| D11 ein Stealth-Schalter | vollständig | Geltungsbereich je Option nach Tabelle. Mit Fallenhalt erhält der Narrator eine widersprüchliche Schleichzeile (C6d). |
| F1 `dungeon_leg` ohne PULSE | vollständig | Unverändert; im Spieltest beobachten. |
| F2 Systemaktionen der reinen Verwaltung | teilweise | Richtige Aktionen, gleiche Handlerbuchung, kein Modellaufruf. „Freie Bodenobjekte“ schließt Dinge neben Personen nicht aus (B2). Neben einem wachsamen Gegner laufen auch `#use`, `#unequip`, `#drop` als stille Panels (C4). Jede Systemaktion zählt als Zug, mit Nebenwirkungen (C5). |
| F3 Kampfsteuerung bleibt in der Kampfnachricht | vollständig | Keine zweite Kampffläche; Reise, Aufträge, Handel und Rast im Kampf gesperrt. |
| F4 HUDs eingeklappt, ältere gedämpft | sinnvolle Abweichung | „Stand ·“ statt eigener Zeitangabe, weil gespeichertes Markup nicht umgeschrieben wird. |
| F5 neue erzählte Aktionen als `hud_roleplay` | vollständig | Standard und Wahl des gemischten Modus wie entschieden. Merkmalentwürfe landen ungeplant in einer wartenden Auswahl (C7). |
| F6 Zugkarte Klartext und Zahlen | teilweise | Zahlen stimmen mit dem Zustand überein (1 617 Züge geprüft), Würfe nur in Details. Klartext für Ablehnungen fehlt (siehe D5). |
| F7 Hintergründe nach vollständigem Vorschlag | vollständig | Tageszeit, Gewerbe des Ortes, kampagnenbezogene IDs. Handwahl siehe D6. |
| F8 schematische Dungeonkarte nur mit Bekanntem | teilweise | Keine verborgenen Daten (8 681 differenzielle Vergleiche). Anmerkungen zu liegenden Gegenständen und zum Ebenenstand fehlen (N13). Bei 1180 px ist der eigene Raum abgeschnitten (C13). |
| F9 Personenkarten nur mit Spielerwissen | teilweise | Kein verborgenes Datum auf 5 859 Karten. Im Kampf zeigt die Karte die Distanz von vor dem Kampf (C2). |
| F10 E11 nicht Teil des Auftrags | zurückgestellt | Wie beauftragt. |
| F11 Desktop und schmale Fenster ab 760 px | sinnvolle Abweichung | Containerabfragen auf die Breite des Aktionsbereichs statt Fensterbreite; richtig, weil die Chatspalte halb so breit ist wie das Fenster. Platzbedarf am Standard-Desktop hoch (C11). |
| F12 SillyTavern 1.19.1 als Testbasis | vollständig | E0 mit beiden Versionen; persönliches Profil unberührt. |
| GPR1 Fallen entlang tatsächlich gegangener Wege | teilweise | Reihenfolge, einmaliger Wurf je Zug, nichts hinter dem Halt: korrekt. Buchung nur über die Pfadknoten der würfelnden Etappe (B1). |
| GPR2 mechanischer Halt | teilweise | Spätere Befehle werden vor der Erzählung vollständig abgelehnt. Auf der Antwortseite hält der Halt nur gegen die erste Ankunft (C6a). |
| GPR3 Zielmenge und Darstellung | vollständig | Vier Ziele als Darstellungsgrenze, „Mehr“ erreichbar, verborgene Gefahren ohne Einfluss. Eine verborgene Dungeon-Einstufung würde sich zeigen; im Archiv nie entstanden (N11). |
| GPR4 revisionssichere Projektion | vollständig | Stärker als gefordert (Stempel jeder Nachricht). Gleich dem vollen Fold auf allen geprüften Präfixen und nach 23 Arten von Revisionen. Die Tests schützen das kaum (N17). |
| GPR5 Systemaktionen mit allen Nebenwirkungen | teilweise | Ressourcen, Inventar, Zeit, Fortschritt, Speichern und Revision stimmen. NPC-Autonomie fehlt bei `#take` neben Personen (B2) und bei Systemaktionen neben Gegnern (C4). „Ausrüsten“ ohne Vorprüfung (N7). Nebenwirkungen des Zugzählers: Zahlkarte, Liste der Toten, Pausenblock (C5). |

### 3.2 Etappen E0–E10

| Etappe | Ergebnis | Wesentliche Abweichungen |
|---|---|---|
| E0 Werkzeuge und Hostbasis | vollständig | Logs der beiden ST-Versionen nicht archiviert (geringfügig, nur in der Matrix). |
| E1 Reise-UI, D9, R1, R3 | weitgehend | B1; C6 (Halt gegen eine zweite Ankunft, Minuten nach dem Halt, `journey.continue`, Schleichzeile); C3 („Kampf beginnen“ mit Begleiter ohne Ziel); N1, N3 (Reiseziele). Vier Matrixfälle ohne UI-1-Test, vier Testtitel versprechen mehr, als der Test prüft (N17). |
| E2 Designsystem und Projektion | weitgehend | Projektion korrekt; Importgrenze als Verbotsliste statt Erlaubnisliste; Prüfmodus nicht in den Smokes; Messung nicht am längsten Chat (N17, N19). |
| E3 Aktionsbereich | teilweise | B5 (Pfeiltasten), B7 (Doppelklick auf Tab); zwei Tab-Zeilen und Platzbedarf (C11). |
| E4 Zugkarte | teilweise | B3, B4; C1 (Zwischenstand „Reise unterbrochen“, Formulierung „Ankunft steht noch aus“, fehlende Karte nach Edit und Regenerate). |
| E5 Hintergründe | weitgehend | Handwahl `.jpeg` (C10). |
| E6 Aufträge, Brett, Rast | weitgehend | B6 (Aufgeben per Doppelklick); Abgeben zeigt den Bruttobetrag, obwohl der Anteil des Begleiters sofort weitergeht (C9); Doppelregel im gemischten Modus zu weit (N6). |
| E7 Inventar, Boden, Systemaktionen | teilweise | B2; Systemaktionen neben Gegnern (C4); Monsterbeute mit Speisewort als Nahrung (N8). |
| E8 Entwicklung, Lernen, Zahlkarte | teilweise | „Bis zum Abend“ ab 18 Uhr bucht 18–24 Stunden (B8); „Später“ als bestätigter Erzählzug und Lernziel als Roh-ID (N5). |
| E9 Dungeonkarte | weitgehend | Anmerkungen fehlen (N13); Darstellung bei 1180 px abgeschnitten (C13). |
| E10 Personen und Party | teilweise | C2; C3 („Angreifen…“ ohne Ziel, „Einladen“ bei Feinden); N10 (unbenannte Personen als „null“). |
| E11 Charaktererstellung | zurückgestellt | Nicht beauftragt. |

## 4. Befunde

Einstufung nach Auftrag:
- **R1** Freigabeblocker;
- **R2** allgemeine relevante Regression oder Verletzung einer verbindlichen Regel mit allgemeiner Wirkung, möglichst vor dem persönlichen Spieltest beheben (ob eine Regression gegenüber .270 vorliegt, steht jeweils dabei);
- **R3** im Spieltest beobachten;
- **R4** späterer Komfort-, Architektur- oder Testpunkt.

Jeder Befund nennt Stelle, verletzte Entscheidung, Nachweis, Wirkung, Korrekturrichtung und Gegenprobe. Zeilenangaben beziehen sich auf `avereth-engine/` im Produktcommit `d853050e`.

### 4.1 R1 – Freigabeblocker

Keiner. Kein Befund beschädigt den Zustand dauerhaft oder bricht eine Regel im gewöhnlichen Spiel so, dass eine Kampagne unbrauchbar würde. Die Projektion kann nichts Falsches buchen, und alte Kampagnen laufen unverändert weiter.

### 4.2 R2 – vor dem persönlichen Spieltest beheben

#### B1 – D9: Eine ausgewichene Falle wird nur gebucht, wenn die bestätigte Ankunft ein Knoten genau des Pfads der würfelnden GO-Etappe ist

(Dreifach unabhängig gefunden: eigene Probe des Leitprüfers, Finder „d9-traps“ F1 und Matrixprüfer E1; vom Skeptiker der Runde 2 erneut nachgestellt.)

- **Stelle:** `src/v4/world.js:3352–3364` (`passedOn`): Aufbruchsort und Ankunftsort müssen beide Elemente von `k.path` sein. `src/v4/features.js:175–176`: Das Konditional trägt nur den Pfad der einen Etappe, die gewürfelt hat. `src/v4/commands.js:881–883`: Eine spätere Etappe würfelt dieselbe Falle nicht erneut (richtig nach GPR1), übernimmt sie aber auch nicht in ihren Pfad.
- **Verletzt:** D9/GPR1 in der Fassung des Kanons §7 („die Folgen einer Falle werden erst mit einer bestätigten Ankunft auf **oder hinter** ihrem Raum gebucht“) und Fachplan E1 §4.4 („sobald die Antwort eine Ankunft bestätigt, deren bekannter Weg vom Aufbruchsort den Fallenraum enthält“). Gegenüber .270 ein neuer Widerspruch zwischen Zustand und Erzählung: Dort stand Alaric nie hinter einer ungebuchten Falle.
- **Nachweis (eigene Läufe auf `d853050e`, User20 M49/M50, Wurf d100 10 bei 60 % = ausgewichen):**

  | Plan | Bestätigte Ankunft | Falle `feat.1` danach |
  |---|---|---|
  | ein GO zur Halle | Halle, Dungeontor oder Teil 1 | gebucht (entdeckt, unschädlich, Probe im Record) |
  | ein GO zur Halle | **Alderwatch** (Stadt vor der Halle) | **verborgen und aktiv, keine Probe** |
  | ein GO zur Halle | **Platz der Stadt** (`loc.alderwatch.verge`) oder **Straße** (`realm.valedorn_crown`) | **verborgen und aktiv** |
  | **GO zum Tor + GO zur Halle + Abgabe** | **eine Ankunft in der Halle** | **verborgen und aktiv; Auftrag abgeschlossen, 90 cp gebucht** |
  | ein GO zur Halle | Teil 3 (vor dem Fallenraum) | verborgen und aktiv – richtig |

  Die Stadt, ein Platz der Stadt und die Straße sind nach dem Bewegungsnachweis (`allowedArrival`, `src/v4/movement.js:270`) zulässige Ankünfte dieses Schritts. Die vierte Zeile ist die natürlichste Zerlegung des Planners („hinaus“ + „zur Halle“) mit der natürlichsten Extractor-Meldung. Der Finder hat zusätzlich zwei reale archivierte Züge (persönliches Spiel 04.11.2026, Batch 03.11.2026) mit einer gesetzten Falle nachgespielt: beide buchen nicht. Skripte: `proben/lead/evidence/L1_probe_arrivals.test.js`, `L1_probe_arrivals_offpath.test.js`, `L1_probe_two_legs.test.js`.
- **Wirkung im Spiel:** Der Narrator erhält „he avoids it, unharmed; the walk goes on“ und erzählt die umgangene Falle. Die Engine führt sie weiter als unentdeckt; die Zugkarte zeigt kein „Falle ausgewichen“, die Karte keinen Vermerk, die Nachmeldung des Extractors wird als `elsewhere` abgelehnt. Beim nächsten Gang durch den Raum wird neu gewürfelt, und die bekannte Falle kann Alaric treffen (bei User20 mit 40 %). Verborgene Fallen sind insgesamt selten (1 von 83 archivierten Chats enthält eine); liegt aber eine auf dem Rückweg, ist der Fehlfall nicht exotisch (2 von 16 archivierten Dungeonausgängen hätten nicht gebucht). Kein Zustandsverlust, keine Auszahlungsfolge.
- **Testlücke:** Geprüft sind die Ankunft am Ziel (Fall 13) und das Ende vor dem Fallenraum (Fall 32). Die Mutation „immer buchen“ wird erkannt (2 Tests rot). Eine bestätigte Ankunft hinter dem Raum außerhalb der Pfadknoten und der Zwei-Etappen-Plan fehlen.
- **Korrekturrichtung:** Passage nach dem bestätigten Laufweg entscheiden, nicht nach Zugehörigkeit zum Pfad einer Etappe: Bei jeder bestätigten Ankunft alle erfolgreich gewürfelten Fallen-Konditionale des Zuges buchen, deren Raum auf dem bekannten Weg vom bisherigen Standort zum Ankunftsort liegt (`wayBetween(from, id)`, Index > 0). Das ist die Regel des Fachplans. Experimentell in einer Scratch-Kopie belegt (`proben/lead/evidence/L1_experiment_wayrule.diff`, drei Zeilen): alle Varianten der Tabelle buchen richtig, „Ende vor dem Fallenraum“ bucht weiterhin nichts, alle 104 UI-Tests bleiben grün.
- **Gegenprobe für die Korrektur:** die drei Probe-Dateien als feste Tests (Stadt, Platz, Straße, Zwei-Etappen-Plan: genau eine Probe im Record, Falle entdeckt); dazu das Ziel „Stadt“ mit Ankunft in deren Halle; als Wächter Fall 32 und ein Weg **in** einen Dungeon mit Ankunft vor dem Fallenraum.

#### B2 – F2/GPR5: „Aufheben“ (`#take`) nimmt sofort, was neben einer anwesenden Person liegt, die kein Händler ist

(Finder Handel/Zustimmung; vom Leitprüfer und vom Matrixprüfer E6–E10 nachgestellt.)

- **Stelle:** `src/v4/native_actions.js:27–33` (`takeBlocked`: gesperrt nur bei Besitzer/Behälter, Gegnern in Reichweite oder einem anwesenden Händler nach Wortliste), `:63–71` (`#take`); Anzeige `src/ui/model/panes.js:76–77`, Knopf `src/ui/view/hub.js:147–150`, Auslöser `src/action_composer.js:281`.
- **Verletzt:** F2 („freie Bodenobjekte“; nicht „andere Handlungen mit relevanter Weltreaktion“) und GPR5 (je Systemaktion NPC-Autonomie prüfen; „gleiche Handlerbuchung ist nicht automatisch ein gleicher Spielzug“). Die M3-Abnahme sagt, das Eigentum eines Hüters bleibe Spielzug oder Freitext. Der Kanontext §9 wurde in .275 genau auf die umgesetzten Bedingungen (Händler, Gegner) verengt; sein Wortlaut ist erfüllt, die Entscheidung dahinter nicht.
- **Nachweis (eigener Lauf, unveränderter archivierter Stand `s01_stadt` nach Nachricht 98):** An den Aalreusen ist der „Weir Fisherman Working The Eel-Weirs“ anwesend, kein Kampf. Die Pane zeigt „intact weir basket“ mit `take: true`. `#take obj.t94.intact_weir_basket` → `[SYSTEM // TAKE] TAKES — intact weir basket along.`, Besitzer jetzt `pc`, 0 Minuten, 0 Modellaufrufe, Ereignisse nur `object.moved`. Auf .270 gab es dafür nur den Entwurf „Take…“, also einen erzählten Zug. Der Finder zeigt dasselbe am Gildentresen (Messstein neben dem Schreiber), in einer Küche (Brühe und Brot der Gastgeber) und für eine Ladenware, wenn der Händler einen Zug lang nicht in der Szenenliste steht (Skill Stone, dessen Gegenstück 220 cp kostete). Skript: `proben/lead/evidence/B_probe_take_beside_person.test.js`.
- **Wirkung im Spiel:** Ein Klick überträgt fremdes Gut; die Person kann nicht reagieren, der Narrator erfährt nichts, die Welt bucht keine Folge. Im Archiv wurde „Aufheben“ in 49 Ständen angeboten, in 12 davon (7 von 91 Kampagnen) für ein fremdes Ding bei anwesender Person; in den 18 jüngsten Kampagnen kam der Fall nicht vor. Kein Münzfluss, keine Zustandsbeschädigung.
- **Korrekturrichtung:** `takeBlocked` hält auch zurück, was Alaric nicht selbst abgelegt hat, sobald eine lebende Person, die kein Begleiter ist, in der Szene steht oder an diesem Ort wohnt; mit eigenem Grund in Pane und Systempanel („Jemand ist hier: im eigenen Text nehmen“). Handler und Freitext bleiben unverändert.
- **Gegenprobe:** die drei archivierten Stände (Reusen, Gildentresen, Küche): kein Knopf, `#take` abgelehnt ohne Zug; User20-Schwert im leeren Katakombenraum und ein selbst abgelegter Gegenstand neben einer Person: weiterhin sofort.

#### B3 – E4: Die Zugkarte verschweigt abgelehnte Ankünfte, Abgaben, Käufe und Wege

(Von zwei Findern unabhängig gefunden: Geheimhaltung der Karten sowie Abgabe, Zahlung und Reise; vom Leitprüfer nachgestellt. Der Skeptiker stuft die zugehörige Planzeile §6.5 als „fehlerhaft“ ein.)

- **Stelle:** `src/ui/model/turn_changes.js:57–64` (nicht erreichtes Ziel nur für ein GO mit bekannter Ziel-ID), `:129–139` (abgelehnte Schritte nur bei den drei Haltgründen und bei Systemaktionen), `:145–152` (Zeile 149 fragt nach Meldungstypen `pay/buy/transaction/coin`, die es in V4 nicht gibt); `src/ui/view/turncard.js:13` (Details allein ergeben keine Karte).
- **Verletzt:** Masterplan §6.5 („Reiseunterbrechung und nicht erreichtes Ziel … gegen die Ablehnungen der Antwort“; „abgelehnte Zahlung, Kauf, Abgabe, Ankunft im Klartext“), D5 („oder wichtige Hinweise“), Etappenblatt E4 Punkt 8. Keine Regression: Die englische Systemzeile steht wie in .270 über der Antwort.
- **Nachweis (eigener Lauf, 237 Zugpaare der Fixtures):** 12 Züge mit abgelehntem Spielschritt oder abgelehnter Ankunft; die Karte nennt es in 5, schweigt in 7, in 2 erscheint keine Karte. Beispiele: User20 51→52 („*i turn in the contract slip …*“, abgelehnt: `not at a Guild hall`): keine Karte. `s07_kampf` 61→62 (Weg hinab versiegelt): Karte zeigt nur Ort, Zeit, MP. `s01_stadt` 73→74 (erzählte Ankunft im Zimmer abgelehnt): Karte zeigt nur Zeit und Münzen. Der Finder zählt im Archiv 58 abgelehnte Ankünfte, davon 53 ohne Hinweis; der Chip „Zahlung nicht gebucht“ erscheint in 0 von 1 617 Zügen. Skript: `proben/lead/evidence/B_probe_card_refusals.test.js`.
- **Wirkung im Spiel:** Etwa jeder sechzehnte Zug (im Archiv 99 von 1 617 Zügen, in 92 davon ohne Warnhinweis). Die Karte „Was hat sich geändert?“ beantwortet gerade die Fragen nicht, für die sie geplant war („bin ich angekommen?“, „ist abgegeben?“); wer nur die Karte liest, hält den Schritt für geschehen. Kein Zustand ist falsch.
- **Korrekturrichtung:** Chip aus der abgelehnten Ankunft der Antwort unabhängig von einem GO mit Ziel-ID („Nicht angekommen: bleibt in …“); abgelehnte spielrelevante Schritte des Planner-Pfads über eine feste deutsche Grundtabelle wie bei Systemaktionen, nie mit den Worten des Handlers; Zeile 149 reparieren oder entfernen; eine solche Ablehnung erzeugt eine Karte.
- **Gegenprobe:** die drei genannten Züge als Modelltests; Archivzählung „abgelehnt ohne Hinweis“ = 0.

#### B4 – Die Zugkarte der neuesten Antwort liegt nach jedem Zug unterhalb des sichtbaren Chats

(In Runde 1 im Browser beobachtet, in Runde 2 unabhängig im Browser nachgestellt; das Abnahmebild des Implementierers zeigt dasselbe.)

- **Stelle:** `index.js:1056–1067` (Karte 100 ms nach den Render-Ereignissen eingefügt, ohne nachzuscrollen); `src/ui/view/turncard.js:35–60`.
- **Verletzt:** Zweck von E4 und D5: Die Karte soll nach dem Zug zeigen, was sich geändert hat. Die Smokes prüfen nur, dass sie existiert.
- **Nachweis (Browser):** Bei geschlossenen Panels war von der neuesten Karte nach dem Zug sichtbar:
  - 1180×900: 14 von 64 px bei einem erzählten `#go`, 0 von 43 px bei `#unequip` und bei `#rest`;
  - 1000×800 und 1600×900: jeweils 0 px.
  
  Ablauf: SillyTavern scrollt beim Eintreffen der Antwort nach unten, die Karte kommt rund 140 ms später dazu, danach scrollt nichts mehr. Das Abnahmefoto des Implementierers zeigt dasselbe (`recherche/abnahme_273/shots/ops273_turnin_card_1180.jpg`: nur die Oberkante von „WAS HAT SICH GEÄNDERT?“ über dem Aktionsbereich).
- **Gegenprüfung (Runde 2):** 9 von 9 Zügen (erzähltes `#go`, `#unequip`, `#rest`, je dreimal) enden mit 0–15 px sichtbarer Karte.
- **Wirkung im Spiel:** Nach jedem Zug muss der Spieler 50–70 px scrollen, um Ort, Zeit, XP oder Münzen zu sehen, oder er übersieht die Karte. Kein Zustandsfehler.
- **Korrekturrichtung:** Stand der Chat vor dem Einfügen oder Ändern der neuesten Karte am Ende, danach wieder ans Ende scrollen (auch nach dem Weltabgleich).
- **Gegenprobe:** neun Züge verschiedener Art: Karte vollständig sichtbar; hatte der Spieler hochgescrollt, bleibt die Position.

#### B5 – Tastatur: Die Pfeiltasten der Tab-Zeile lösen zugleich das Swipe-Kürzel von SillyTavern aus

(In Runde 1 im Browser beobachtet, in Runde 2 unabhängig im Browser nachgestellt.)

- **Stelle:** `src/ui/view/hub.js:284–292`. Der Tastaturhandler der Tab-Zeile ruft für die Pfeiltasten `preventDefault()`, aber nicht `stopPropagation()` (zwei Zeilen tiefer bei Escape schon, mit dem Kommentar zum Dokumenthandler von SillyTavern). SillyTavern 1.19.1 swipt bei Pfeil links und rechts, sobald kein Eingabefeld den Fokus hat und das Eingabefeld leer ist (`public/scripts/RossAscends-mods.js:959–969, 1107–1135`); ein Knopf oder eine Auswahlliste zählt dabei nicht als Eingabefeld.
- **Verletzt:** Leitregel des Plans, dass Öffnen, Lesen, Wählen und Schließen nichts am Spiel ändern und keinen Aufruf auslösen (Masterplan §4 Regel 4, §6.3 „Tastatur: … keine globalen Tastenkürzel, die ST belegen“), und die Spielerhoheit über die letzte Antwort.
- **Nachweis (Browser, Mockprovider):**
  - Mit der Tastatur zur Tab-Zeile, **ein** Druck auf Pfeil-rechts: Der Fokus geht auf „Aufträge“, und zugleich startet eine Generierung. Der Mock bekam einen Narrator- und zwei Extraktoraufrufe; die letzte Antwort wurde durch einen neuen Swipe ersetzt, und der Weltstand folgte ihm (Ort, Uhrzeit, Ereignisse).
  - Dasselbe in der Halle und im Kampf und mit einer fokussierten Auswahlliste des Aktionsbereichs (Rastdauer).
  - Pfeil links swipt zurück (ohne Aufruf, Stand wie vorher).
  - Bildschirmfoto: `bilder/hv03_pfeiltaste_swipe.jpg` (Fokusring auf „Aufträge“, Status „Erzählung läuft“, Stop-Knopf).
  - Der abgenommene Smoke `hub272` tut genau das selbst (`tools/st_live/hub272_smoke.mjs:77–81`): Nach seinem Pfeil-rechts folgen im Mock-Log ein Narrator- und ein Extraktoraufruf, während die Prüfung `hub272_openReadCloseNoCall` die Zahl der Aufrufe sofort vergleicht und „true“ meldet. Mit dem eigenen Hostlauf des Leitprüfers (48/48) im Ergebnis `result.json` nachgelesen.
- **Gegenprüfung (Runde 2, eigener Browserlauf):** 5 von 5 Pfeiltastendrücken auf der Tab-Zeile lösten eine Neugenerierung aus (Stadt, Halle, Kampf). Dasselbe gilt für einen Mausklick auf einen Tab mit anschließender Pfeiltaste und für beide Auswahllisten. Die Variante mit der Auswahlliste gab es schon in .270; die Tab-Zeile mit ausdrücklicher Pfeilbedienung ist neu. Der unveränderte Smoke `hub272` meldete erneut 48/48 und „kein Aufruf“, obwohl sein eigenes Protokoll die Aufrufe des ausgelösten Swipes enthält.
- **Wirkung im Spiel:** Wer die Tab-Zeile mit der Tastatur bedient, wie der Plan es vorsieht, oder nach einem Klick auf einen Tab eine Pfeiltaste drückt, lässt die letzte Antwort neu erzählen. Mit echtem Anbieter kostet das einen Narrator- und ein bis zwei Extraktoraufrufe je Tastendruck, und die neue Fassung kann eine andere Welt buchen. Rückgängig nur durch Zurückswipen. Mit dem Fokus im leeren Eingabefeld swipt SillyTavern auch ohne Avereth; neu ist die Tab-Zeile, die ausdrücklich zur Pfeilbedienung einlädt.
- **Korrekturrichtung:** In der Tab-Zeile und in den Auswahllisten des Aktionsbereichs die selbst behandelten Tasten nicht weiterreichen (wie bei Escape); im Smoke vor der Prüfung „kein Aufruf“ warten, bis nichts mehr läuft.
- **Gegenprobe:** Pfeiltasten auf der Tab-Zeile und in jeder Auswahlliste des Aktionsbereichs: kein Generierungsstart, kein Aufruf, Swipe-Zähler unverändert.

#### B6 – Doppelklick bestätigt die Rückfrage, die ihn schützen soll

(In Runde 1 im Browser beobachtet, in Runde 2 unabhängig im Browser nachgestellt.)

- **Stelle:** `src/ui/view/hub.js:106–109` (Zeile „Wirklich aufgeben?“), `:168–169` (Auftragsstück fallen lassen), `:197, 201–206` (Annehmen/Ablehnen/Später), Klickhandler `:345–347, 353–354, 380–387`. Die Bestätigungszeile ersetzt den Knopf an derselben Stelle; ein zweiter Klick ohne Wartezeit trifft „Ja, …“.
- **Verletzt:** D3 (eine zweite Stufe für den Verlust von Besitz oder Geld und für endgültige Charakterentscheidungen). Die Bestätigung ist bei Doppelklick wirkungslos.
- **Nachweis (Browser):**
  - „Aufgeben…“: Ein Doppelklick gab den Auftrag in 7 von 8 Läufen auf (Markt und Gildenhalle, vier Fenstergrößen). Das ist ein erzählter Zug; in der Halle war ein abgabebereiter Auftrag über 180 cp danach weg.
  - „Fallen lassen“ eines Auftragsstücks: 1 von 4.
  - „Später“ bei der Klassenwahl: 4 von 4.
  - Nicht betroffen in diesen Ständen: „Wählen…“, „Geben…“, „Verteilen…“ (der zweite Klick traf dort den Fragetext).
  - Mit der Tastatur sicher: Der Fokus geht auf „Abbrechen“.
  - Bildschirmfoto der Lage: `bilder/hv01_rueckfrage_unter_dem_zeiger.jpg`.
- **Gegenprüfung (Runde 2, eigener Browserlauf bei 1180×900):** „Aufgeben…“ im Markt 12 von 12 (auch mit unterschiedlich gerolltem Panel); „Fallen lassen“ des Auftragsscheins 6 von 6. Nach einem einzelnen Klick liegt „Ja, aufgeben“ unter dem Zeiger. „Später“ ließ sich bei dieser Größe nicht reproduzieren (hängt von der Rollposition ab und ist ohnehin kein endgültiger Schritt). Keine Regression im engeren Sinn: .270 hatte keine zweiten Stufen.
- **Wirkung im Spiel:** Wer gewohnheitsmäßig doppelt klickt, gibt beim ersten Versuch einen Auftrag auf. „Aufgeben…“ steht in derselben Karte wie „Abgeben“. Der Verlust ist echt (keine Auszahlung).
- **Korrekturrichtung:** Eine Bestätigungszeile nimmt in den ersten Hundertstelsekunden nach dem Zeichnen keinen Zeigerklick an (oder ignoriert Klicks mit `event.detail > 1`), und/oder „Abbrechen“ steht dort, wo der öffnende Knopf war.
- **Gegenprobe:** dieselben Doppelklicks: 0 Sendungen; ein langsamer zweiter Klick auf „Ja, …“ bestätigt weiterhin.

#### B7 – Doppelklick auf einen Tab löst eine Aktion im geöffneten Panel aus

(In Runde 1 im Browser beobachtet, in Runde 2 unabhängig im Browser nachgestellt.)

- **Stelle:** `src/ui/view/hub.js:236` (Reihenfolge Statusleiste, Tabs, Grundzeile, Panels: Der Aktionsbereich hängt über dem Eingabefeld und wächst beim Öffnen nach oben, die Tab-Zeile springt um bis zu 365 px), `:280–283` (Tabklick); `src/ui_party.js:39–49` (Party-Knöpfe senden sofort); `src/action_composer.js:142–153` (eine Reisekarte macht sofort einen Entwurf).
- **Verletzt:** Masterplan §4 Regel 4 und §6.4 (Öffnen und Wählen ändern nichts am Spiel), D3.
- **Nachweis (Browser):**
  - Party-Szenario bei 1180×900: Ein Doppelklick auf „Party“ sendete `#party remove npc.npcwiry_adventurer`; das Systempanel meldete „Dann Weaver left the party.“, mit drei feindlichen Banditen in der Szene. Bildschirmfoto: `bilder/hv02_doppelklick_party.jpg`.
  - Statische Vermessung von 231 Panelöffnungen: Die alte Tab-Position lag in 229 Fällen im geöffneten Panel, in 30 Fällen auf einem Bedienelement. Davon entfielen 21 auf „Wege & Ziele“ (21 von 28 Öffnungen dieses Tabs; eine Reisekarte oder „Mehr“), 6 auf „Party“ (6 von 28 Öffnungen; immer „Entfernen · …“), 2 auf „Handel“ (gesperrter Bestätigungsknopf) und 1 auf „Aufträge“.
  - Ein Doppelklick auf „Wege & Ziele“ hinterließ in 6 von 7 Fällen einen Reiseentwurf. Ein danach getippter Satz wurde als „Auswahl + Rollenspiel“ gesendet: Alaric reiste, die getippte Frage wurde nicht geplant.
- **Gegenprüfung (Runde 2):** Party-Entfernen 5 von 6, Reiseentwurf 6 von 6. **Keine Regression:** In .270 lösten die übereinander gestapelten Abschnitte desselben Bereichs dasselbe und mehr aus („Bekannte Wege“ sendete `#go` sofort, 16 von 16; „Rasten“ buchte `#rest`, 16 von 16; „Party“ löste die Party auf, 6 von 8). Die Einstufung R2 beruht auf der Regel des Plans für den neuen Aktionsbereich (Öffnen löst nichts aus) und darauf, dass die Tabs jetzt die Hauptnavigation sind.
- **Wirkung im Spiel:** Ein Begleiter verlässt die Party (eine erneute Einladung ist dessen Entscheidung), oder ein unbemerkter Reiseentwurf wird mit der nächsten Nachricht ausgeführt.
- **Korrekturrichtung:** Die Tab-Zeile bleibt beim Öffnen stehen (Panel oberhalb der Tabs oder Tabs direkt über der Eingabe), oder Panelelemente nehmen kurz nach dem Öffnen keinen Zeigerklick an. „Entfernen“ und „Party auflösen“ fragen nach (D3: Verlust einer Bindung).
- **Gegenprobe:** 56 Doppelklicks auf alle Tabs in allen Szenarien: keine Sendung, kein Entwurf.

#### B8 – E8: „Bis zum Abend“ bucht ab 18 Uhr bis zum nächsten Abend (18–24 Spielstunden in einem Zug)

(Gefunden in Runde 2, unabhängig gegengeprüft und vom Skeptiker der Matrix E6–E10 ein drittes Mal nachgestellt.)

- **Stelle:** `src/ui/model/growth.js:17, 19` (`LEARN_DURATIONS` mit `until:evening`); `src/ui/view/hub.js:215, 389–394` (Dauerauswahl im Charakter-Panel); `src/action_composer.js:231–243, 291` (der Entwurf zeigt nur „Lernen: X (Bis zum Abend)“, die von `learnCheck` berechneten Minuten werden nicht angezeigt). Die Engine-Regel „bis zum Abend = nächstes 18:00“ ist alt und unverändert; neu ist der Eintrag im Panel, der zu jeder Uhrzeit angeboten wird.
- **Verletzt:** Aktionskatalog §3.7 (Dauerwahl „wie bei der Rast“; das Rast-Panel nennt das Ende: „Bis Tagesanbruch (06:00)“) und die Klartextregel der Panels. Die Statusleiste sagt bis 18:59 „Tag“.
- **Nachweis (Läufe auf echten archivierten Abendständen, getippter gleich geplanter Zug):**
  - Studium mit dem Handbuch in der Gildenhalle um 18:15: 1 425 Minuten (bis Tag 2, 18:00); im Original lernte der Spieler dort 30 Minuten.
  - Derselbe Stand um 18:45: 1 395 Minuten.
  - Training in Ashbridge um 19:15: 1 365 Minuten; im Gasthaus um 21:30: 1 230 Minuten.
  - In einem Dungeon um 18:55: 1 385 Minuten.
  
  In allen Fällen kein PULSE-Wurf (Lernzüge öffnen nie ein Fenster). Gebucht wird der Lernfortschritt zweier Tageskappen; das kann eine Technik mit einem Klick abschließen. Zwischen 0 und 6 Uhr stimmt die Beschriftung wörtlich (heute 18:00, also 12–18 Stunden), nennt die Spanne aber ebenfalls nicht. Der Skeptiker E6–E10 erhielt für Training im Dungeon: 13:05 → 295 Minuten, 18:00 → 1 440 Minuten (Statusleiste „Tag“), 19:30 → 1 350, 23:00 → 1 140, 05:00 → 780, jeweils ohne Modellaufruf und ohne PULSE. Proben: `proben/r2-typed-actions-verify/`, `proben/r2-soll-e6-e10-skeptic/probes/s1_evening.mjs`.
- **Wirkung im Spiel:** Wer am Abend in Gasthaus oder Halle „noch bis zum Abend“ üben will, verliert einen Spieltag in einem Zug. Der Narrator erhält „Narrate it at that length“; Welt- und Dungeonzyklus laufen weiter; Zahlkarten, Tagesbrett und NPC-Abläufe springen einen Tag. Im Dungeon gibt es in der ganzen Spanne kein PULSE-Ereignis. Rückgängig nur durch Löschen der Nachricht. Deterministisch, nicht modellabhängig.
- **Korrekturrichtung:** „Bis zum Abend“ nur anbieten, solange 18 Uhr heute noch bevorsteht, und das Ende nennen („Bis zum Abend (18:00, 4 h 55 min)“); oder die Vorschau-Minuten im Entwurf zeigen. Optional lehnt `learnCheck` eine Spanne über Mitternacht für die getippte Auswahl ab.
- **Gegenprobe:** dieselben fünf Stände: ab 18:00 kein Eintrag „Bis zum Abend“ (oder Entwurf mit sichtbarer Spanne); um 13:05 unverändert 295 Minuten.

### 4.3 R3 – im persönlichen Spieltest beobachten (oder bei Gelegenheit mitbeheben)

Jeder Eintrag ist durch einen Lauf belegt und gegengeprüft. „wie .270“ heißt: gleiches Verhalten im Basisstand, keine Regression.

| ID | Befund | Stelle | Wirkung im Spiel | Korrekturrichtung |
|---|---|---|---|---|
| C1 | **Zugkarte: falsche oder fehlende Zeilen** (mit B3 im selben Modell zu beheben). (a) Solange die Antwort strömt oder ihr Weltabgleich läuft, steht bei jeder Reise „Reise unterbrochen: <Ziel> nicht erreicht“; nach dem Abgleich kippt sie auf „Ort: <Ziel>“. Im Browser bei 3 von 3 Reisen, rund 4 s mit Mock, mit echtem Extraktor im Median 7–24 s. Das Senden ist während des Abgleichs gesperrt. (b) „… – die Ankunft steht noch aus“ neben dem gerade erreichten Ort (1,9–3,6 % der Züge). (c) „nicht erreicht (jetzt in <Teil des Ziels>)“, wenn Alaric per Freitext in einem Schritt einen Dungeon betritt oder in einem Teil des Zielorts ankommt (im persönlichen Spiel ein üblicher Stil; etwa 3 archivierte Fälle). (d) Wird eine frühere Spielernachricht bearbeitet und mit Regenerate neu gespielt, fehlt die Karte des neuen Zuges, wenn der alte Zweig eine spätere Spielernachricht enthält; das Kriterium E4 „Karte folgt Swipe, Edit, Regenerate“ ist dort verletzt. | `src/ui/model/turn_changes.js:26, 55–64, 129–131`; `src/ui/view/turncard.js:26` | Die Karte widerspricht für Sekunden oder dauerhaft der Erzählung und dem Systempanel. Kein Zustandsfehler. | Vor dem gebuchten Abgleich nichts aus dem Fehlen einer Buchung schließen; „steht noch aus“ nach bestätigter Ankunft als „war erst nach der Ankunft möglich, erneut senden“ formulieren; Ankunft innerhalb des Ziels als erreicht werten (wie `intents.js`); in `turnPairs` inaktive Nachrichten überspringen. |
| C2 | **Personenkarten im Kampf** zeigen die Distanz von vor dem Kampf (46 von 54 Gegnerkarten der Fixtures, 116 von 178 im Archiv; immer zu weit). Gegen F9 („wie HUD“). | `src/ui/model/people.js:36`, `panes.js:71` | Widerspricht der Kampfsteuerung direkt darüber. Dort steht die richtige Distanz, und die Karte bietet im Kampf keine Aktion. | Zuerst die Kampfdistanz lesen, wie `hud.js:178` und `availableActions`. |
| C3 | **Personenkarten bieten Aktionen ohne Wirkung oder ohne Lagewissen.** „Angreifen…“ bei Personen ohne Kampfprofil (902 von 2 446 Angeboten, 37 %) führt zu einer Statuszeile ohne Auswahl. „Einladen“ steht auf Karten feindlicher Personen (49 Karten in 22 Ständen); das Hilfsmodell erfährt die Feindschaft nicht, bei Zusage wird ein Feind per Systemaktion Begleiter (Regel wie .270). „Kampf beginnen“ erscheint mit Begleiter, obwohl jedes Ziel abgelehnt wird (30 von 46 Ständen mit Begleiter; wie .270). | `src/ui/model/people.js:44`, `src/action_composer.js:301–303, 333`; `src/v4/party_actions.js:50–58, 164` | Versuch und Irrtum; im seltenen Fall ein angeworbener Feind ohne Erzählung. | „Angreifen…“ nur für Ziele aus `availableActions().targets`; kein „Einladen“ bei Feindseligen (wie bei „Geben…“) oder die Lage in die Entscheidungsanfrage; „Kampf beginnen“ nur mit gültigem Ziel. |
| C4 | **Systemaktionen neben wachsamen Gegnern** laufen als stille Panels: `#use`, `#unequip`, `#drop` neu; `#equip` und `#rest` wie .270. Nur `#take` prüft Gegner. Betrifft 5,4 % der Entscheidungspunkte (51 von 106 Chats); im Archiv hat dort nie jemand verwaltet. Eine Rast neben einem gehaltenen Gegner wird nie unterbrochen; das gilt auch für die Freitext-Rast. | `src/v4/native_actions.js:27–46, 93–98` | Heilen und Umrüsten vor einem noch nicht begonnenen Kampf ohne Reaktion des Gegners und ohne Erzählung. | Eine Gegnerprüfung für alle Systemaktionen (die von `takeBlocked`) mit Grund in den Panels. |
| C5 | **Systemaktionen zählen als Spielzug.** Jede, auch eine abgelehnte, beginnt einen Zug. Folgen: (a) Das Extraktorfenster „RECENT DEAD“ (drei Züge) schrumpft je Klick; nach drei Klicks kennt der nächste Weltabgleich die Toten des Kampfes außerhalb von Dungeons nicht mehr (Schutz aus Patch 8.1; modellabhängig). (b) Eine offene Zahlkarte verfällt still (R4: entspricht ihrer Regel „selber Zug, selber Ort“). (c) Ein PULSE-Pausenblock und die Wiederholungsregel enden (R4). Wie .270 für `#equip` und `#rest`; E7 fügt die typischen Handgriffe nach dem Kampf hinzu. | `src/v4/native_actions.js:93–94` → `src/v4/turn.js:76`; `src/v4/catalog.js:421–423` | Je nach Modell ein verschwendeter oder fehlgeschlagener Weltabgleich, im ungünstigen Fall eine Leiche als neue Kreatur gelesen. | Grundsatzentscheidung nötig: Verwaltung ohne Zeit zählt nicht als Zug für zuglaufende Regeln, oder diese Regeln zählen nur Züge mit Antwort. |
| C6 | **D9-Randfälle** (Narrator oder Planner nötig, der von den Haltzeilen abweicht): (a) Der feste Halt einer Falle hält nur gegen die erste gemeldete Ankunft; eine zweite Ankunft oder der Zielraum in anderen Worten trägt Alaric weiter, ohne Auszahlung (wie .270). (b) Reiseminuten, die nach der gekappten Ankunft gemeldet werden, werden voll gebucht (1,8 % der Reiseberichte; .275 behob nur die Reihenfolge davor). (c) Ein frei getipptes „ich gehe weiter“ als `journey.continue` aus einem Dungeon würfelt keine verborgene Falle und stellt keine Rückfrage zu zurückgelassenen Kreaturen. Der Handler ist unverändert; die D9-Regel kam mit .271 nur in den GO-Handler. (d) Mit „Leise ankommen“ erhält der Narrator am Fallenhalt neben „the walk ends in part 2“ die alte Zeile „Travel normally until the actual established destination is reached“. | `src/v4/world.js:1275, 1358–1363, 2901–2906`; `src/v4/commands.js:593–598, 620–668` | Selten (verborgene Fallen sind selten). Die Haltzeilen sind mit echtem Modell noch nie geprüft (bekannter Punkt R3a). | Den Halt für die ganze Antwort festhalten; Minuten nach der gekappten Ankunft als `past_stop`; `journey.continue` aus dem Dungeon über den GO-Weg; Schleichzeile am Halt anpassen. |
| C7 | **Merkmalentwürfe landen ungeplant in einer wartenden Auswahl.** „Untersuchen…“ und „Versuchen…“ schreiben ihre Handlung in die Eingabe, auch wenn eine getippte Auswahl wartet. Im Standardmodus „Text ist nur Rollenspiel“ wird die Untersuchung dann nie geplant und der Versuch nie gewürfelt. „Ansprechen…“ lehnt in dieser Lage ab. Das gilt in beiden Reihenfolgen: erst Auswahl, dann Entwurf und umgekehrt. | `src/ui/view/hub.js:151–155`; `src/ui_actions.js:6–16` | Die Erzählung kann ein überwundenes Hindernis zeigen, das die Engine weiter aktiv führt. | Dieselbe Sperre wie bei „Ansprechen…“, oder den Entwurf sichtbar auf „Auch Handlungen im Text berücksichtigen“ stellen. |
| C8 | **Systemaktion nach einer abgelehnten Ankunft** nimmt dem nächsten Planner die Korrektur „PREVIOUS ARRIVAL … was not reached“, während er die alte Antwort weiter als RECENT liest. Der Code ist gleich .270; dort lösten das `#status`, `#equip`, `#rest` und `#party` aus. .275 macht Essen, Ablegen und Aufheben zu Ein-Klick-Systemaktionen. | `src/v4/runtime.js:388–392` | Modellabhängig: falscher Ausgangsort im nächsten Plan möglich. | Bei der Ankunftskorrektur Systemzeilen und Befehlsnachrichten überspringen, wie RECENT es schon tut. |
| C9 | **Abgeben zeigt den Bruttobetrag.** „Abgeben (330 cp)“, obwohl der Anteil des Begleiters (165 cp) sofort weitergegeben wird; die Vorschau berechnet den Nettobetrag, zeigt ihn aber nicht. | `src/action_input.js` (Vorschau `pay/net`), `src/ui/view/hub.js:102` | Falsche Erwartung beim Geld. | Nettobetrag und Anteil im Knopf oder in der Zeile nennen. |
| C10 | **Handgewählte Hintergründe mit `.jpeg`, `.gif`, `.avif`** werden nie gezeigt, obwohl die Liste sie anbietet. | `src/ui/model/background.js:14, 38, 73–79`; `index.js:911–917` | Der manuelle Vorrang (D6) versagt still. | Die gewählte Datei unter ihrem genauen Namen zeigen oder nur unterstützte Dateien anbieten und `jpeg` aufnehmen. |
| C11 | **Platz und Tab-Zeile am Standard-Desktop.** Bei 1180 px Fensterbreite (Chatspalte 590 px) zwei Tab-Zeilen in 8 von 8 Szenarien. Geschlossen nimmt der Aktionsbereich 191–306 px ein (21–34 %), mit offenem Panel und Entwurf bleiben 31–316 px Chat. Nur das Panel ist auf 46 % begrenzt. | `style.css:434, 445, 461–473`; `src/ui/view/hub.js:236` | Wenig Platz für die Erzählung, besonders mit Begleitern oder Gegnern (der Block „Kampf beginnen“ ist offen). | Tabs früher verdichten (Symbole mit Zahlen) oder seitlich rollen; Panel bei gewähltem Entwurf schließen; „Kampf beginnen“ bei offenem Panel einklappen. |
| C12 | **Bedienung bei schnellem Klicken und Lesbarkeit.** Ein Klick direkt nach einem Panel wird mit einer kleinen Statuszeile verschluckt. Das Panel zeichnet erst 0,4–0,9 s nach dem Systempanel neu, sodass ein zweiter Klick die nächste Zeile treffen kann. Systemaktionen erscheinen im Chat als 31-px-Überschrift mit Rohbefehl und interner ID (teils schon .270). Sofortaktion, Entwurf und Rückfrage sehen gleich aus. Sekundärtext 8,5–11,2 px, kleine Knöpfe 19–22 px hoch. | `src/ui/view/hub.js:428`; `src/action_composer.js:218–225`; `style.css` | Versuch und Irrtum, gelegentlich ein Klick auf die falsche Zeile; der Chat füllt sich mit Befehlsköpfen. | Zeile sofort als „läuft“ markieren; ruhiger Anzeigetext für Systemaktionen; ein sichtbares Zeichen je Aktionsart; Mindestgrößen. |
| C13 | **Dungeonkarte am Standard-Desktop.** Die Zeichnung ist 702 px breit in 553 px Fläche; der eigene Raum ist abgeschnitten, alle Namen sind auf „part N of leve…“ gekürzt, nichts weist auf das seitliche Rollen hin. | `src/ui/view/dungeon_map_svg.js:30`; `style.css:330` | Die Karte zeigt nicht, wo er ist und wohin der nächste Weg führt; „Als Liste“ und „Wege & Ziele“ helfen. | Zum eigenen Knoten rollen; Namen nach Muster kürzen. |
| C14 | **Sperre nach Slash-Befehlen.** Nach jedem in die Eingabe getippten SillyTavern-Befehl, etwa `/cut` (den die Sperrmeldung der Engine selbst nahelegt), und nach einem Senden ohne Verbindung bleibt der Composer auf „läuft“. Jede Hub-Aktion und „Aktion senden“ melden dann „Erzählung läuft.“, auch über Chatwechsel, bis zum nächsten erzählten Zug. Der Mechanismus besteht seit .270; alle neuen Aktionen von E1–E8 erben ihn. | `src/action_composer.js:550–553, 588` | Irreführend (der Spieler wartet); Freitext oder Neuladen löst die Sperre. | Den Zustand erst mit `GENERATION_AFTER_COMMANDS` setzen, das ein Slash-Befehl nie erreicht, oder an SillyTaverns eigener Markierung `body.dataset.generating` ausrichten. |

### 4.4 R4 – spätere Komfort-, Architektur- oder Testpunkte

| ID | Befund | Beleg (Kurz) |
|---|---|---|
| N1 | **Planlücke Reiseziele:** Bekannte Räume eines Dungeons sind vom Tor aus kein `#go`- oder Klickziel mehr; .270 nahm den zuletzt verlassenen Raum an (4 von 1 463 alten Zielen). Innen sind nur benachbarte bekannte Räume Ziele. Folgt dem Planwortlaut; Freitext erreicht beides in einem Zug. **Entscheidung nötig.** | `src/v4/travel_options.js:125, 153–167, 187–193`; Läufe auf .270 und .275 |
| N2 | **Planlücke PULSE-Wiederholung:** Dieselbe Reisekarte mit leerem Textfeld in zwei aufeinanderfolgenden Zügen gilt als „repeat“ (kein Wurf), weil ihr Text gleich bleibt (Kanonregel). Der zweite Abschnitt einer Reise ist nicht betroffen (Beschriftung „Weiter nach …“). | `src/v4/pulse.js:129`; Läufe auf beiden Ständen |
| N3 | „Hinaus und weiter“ in einen **anderen** echten Dungeon endet ohne „Eintreten“ in dessen erstem Teil (Fachplan §3.5); Gebühr und Mitgliedsregeln greifen weiter; kein archivierter Fall. | `src/v4/travel_options.js:182` |
| N4 | **K1-Rest weiter als dokumentiert:** Vor der Enthüllung unterscheiden `drop`, `intent.set`, ein zweites GO und `guild.promote` einen misslungenen von einem gelungenen verborgenen Wurf (nicht nur der Kauf mit Preisgrenze). Neu seit .271, Folge von D9 + GPR2. Abnahmebericht §3 K1 und §9 berichtigen. | `src/ui/model/turn_changes.js:129–136`; `src/v4/commands.js:2182` |
| N5 | „Später“ bei der Klassenwahl ist ein bestätigter Erzählzug mit PULSE-Wurf, der nichts ändert, gesendet als „Ablehnen: dec.class.e“. Ein Lernziel für ein gewöhnliches Passiv heißt in der Liste „learn.2“. | `src/ui/view/hub.js:198–202`; `src/ui/model/growth.js:38` |
| N6 | Doppelregel des gemischten Modus prüft nur den Typ: Abgabe von Auftrag A plus Text mit Auftrag B lehnt den ganzen Zug ab (in 2 513 archivierten Zügen nie vorgekommen). | `src/action_input.js:457–468` |
| N7 | „Ausrüsten“ ohne Vorprüfung: Ausrüstung über seinem Rang wird angeboten, die Ablehnung kostet einen Zug. Ebenso steht „Studieren“ für ein Handbuch über seinem Rang offen (abgelehnt ohne Zug). Gegen die Leitregel „bekannte Sperren mit Grund“. Mehrere Systembefehle in einer Nachricht werden mit „Finish the current encounter“ abgelehnt, auch ohne Kampf. | `src/action_composer.js:273`; `src/ui/model/panes.js:111` |
| N8 | „Benutzen“ isst Monsterbeute mit Speisewort im Namen („Eel-weir Snake Skin“) und verdorbene Speise; das Panel verspricht eine Erzählung, die nicht folgt. | `src/v4/native_actions.js:80–82`; `src/v4/items.js:48–59` |
| N9 | Zugkarte bei Ausrüsten/Ablegen doppelt (z. B. „− Stab“ neben „Ausgerüstet (weapon): Stab“; 20 von 48 Ausrüstungszügen). | `src/ui/model/turn_changes.js:88–95` |
| N10 | „null …“ in Party-Systemzeilen für unbenannte Personen. Bewusste E2-Grenze des Plans (Replaygleichheit); eine reine Anzeigeabbildung ist möglich. | `src/v4/party_actions.js:125–187` |
| N11 | Eine verborgene Dungeon-Einstufung würde als „Zum Tor“/„Dungeon“ erscheinen (GPR3); der Extractor hat in 1 886 archivierten Antworten nie eine solche Meldung erzeugt. | `src/v4/travel_options.js:106, 127–138` |
| N12 | Ältere Anzeigen zeigen eine verborgene Sperre: HUD-Zeile „Exits“ und `#map` nennen sie (wie .270); die neuen Flächen nicht. | `src/hud.js:165`; `src/v4/dungeon.js:258–265` |
| N13 | Dungeonkarte ohne die F8-Anmerkungen zu liegenden Gegenständen und zum Ebenenstand; nach einer Dungeon-Erneuerung zeigt sie gleichzeitig einen offenen Weg hinab und ein gesperrtes „Hinab“. | `src/ui/model/dungeon_map.js`; `src/v4/sections.js:123–125` |
| N14 | Gestaltung: In Nachrichten gewinnen die Knopfzustände von .161 gegen das Designsystem. Die Begründung einer gesperrten Reisekarte steht mit 2,34:1 Kontrast in der gedämpften Karte. Geöffnete „Details“ und Aufklapper schließen sich beim Neuzeichnen. Helles Theme: `<small>`-Texte verschwinden. Deutsch-englische Mischung. Gekürzte Ortszeile. | `style.css:187–196, 313, 238`; `src/ui/view/turncard.js:53–57` |
| N15 | Zahlkarte: gesperrter „Bezahlen…“-Knopf ohne sichtbaren Grund; eine bezahlte Karte an einen Begleiter erreicht dessen Börse nicht (wie .270). | `src/ui/view/hub.js:51`; `src/v4/native_pay.js:44–48` |
| N16 | Löscht man eine Systemaktion in der Mitte, kann eine spätere auf einen anderen Gegenstand wirken (der Startstab verschwindet ohne Faltfehler; wie .270 mit geplanten Zügen). Eine Systemaktion zwischen zwei Rasten beendet den Pausenblock. Die eigene erzählte Notiz am Stand eines Händlers heißt „kaufen“. | `src/host.js:96–145`; `src/v4/pulse.js:438` |
| N17 | **Testlücken (Produkt korrekt):** Die Projektionstests lassen 15 von 24 eingebauten Fehlern durch. Die Geheimhaltungstests der Orte und der Karte lassen 8 Lecks durch. Reise: 7 Brüche bleiben grün. Fehlt: D9 abseits der Pfadknoten, alter Fallen-Record, Partnerreihenfolge des Handels, Abwehr bei bevorstehendem Angriff, weitere `journey.continue`, `needs` beim Umschreiben, `#use`/`#drop` ohne PULSE. Die Importgrenze ist eine Verbotsliste. Der Prüfmodus der Projektion läuft nicht in den Smokes. | Mutationsproben der Runden 1 und 2 |
| N18 | **Hostprüfungen ohne Trennschärfe:** `travel271` R1 (niemand am Tor), `bg272` Ereignisbasis, `ops273` `giveStackQtyOne`, `growth274` Kartenklicks ohne Vorbedingung, Swipe-Prüfungen ohne Swipe-Feststellung, `hub272` „kein Aufruf“ (falsch grün). | Lesen der Smokes und Läufe |
| N19 | **Laufzeit bei sehr langen Chats:** Bei 843 Nachrichten kostet ein weiterer Zug 26–43 ms Oberflächenarbeit statt der geplanten 4–6 ms. Mit offener Party-Pane kostet Tippen während einer strömenden Antwort rund 0,1 s je Taste. Unkritisch gegenüber Modellwartezeiten; gemessen hatte die Abnahme nur bis 127 Nachrichten. | `src/ui/projection.js:66–81`; `src/ui_party.js:27, 96` |
| N20 | `#assign` bucht für einen toten Helden (wie .270; der Aktionsbereich bietet es nicht an). | `src/commands.js:475–497` |
| N21 | **Host bei aktiver Erweiterung (vorbestehend seit .270):** Nach einem Kampagnenzug bricht der Composer in derselben Seitensitzung jede Nachricht in alten Chats ohne Engine-Records still ab. Eine von diesem Build abgelehnte alte Kampagne verliert ihren Hinweis „UNSUPPORTED CAMPAIGN“. Gruppenchats brechen jede Nachricht mit einer Fehlermeldung ab. Neue Kampagnen starten normal (die gegenteilige Erstmeldung wurde in der Gegenprüfung widerlegt: SillyTavern meldet die Begrüßung beim Öffnen). Den Spieltest berührt das nicht. | `src/action_composer.js:22, 550–553, 579–581`; `index.js:396–404` |
| N22 | **Keine Fehlerisolation zwischen Anzeige und Zug (Architektur):** Die Anzeigemodelle des Aktionsbereichs laufen ungeschützt im Generate-Interceptor. Wirft eines, bricht jede Nachricht nach der Buchung ihres Zugs (PULSE, Zeit) vor der Erzählung ab. In zwei Scans über rund 2 100 archivierte Stände trat das nie auf. Die Kopplung besteht seit .270; .275 legt deutlich mehr Anzeige-Code hinein. Billig zu verhindern. | `index.js:459, 519, 526, 795–796`; `src/action_composer.js:314–322` |

### 4.5 Widerlegt oder beabsichtigt (geprüfte Verdachtsfälle)

| Verdacht | Ergebnis und Beleg |
|---|---|
| Die drei Eingabewege der Reise buchen Verschiedenes | Widerlegt: `#go` und getippte Wahl buchen in 1 495 von 1 495 Vergleichen dieselben Ereignisse (132 echte Stände, 4 533 Züge). Geplanter Freitext mit demselben Befehl ist in 1 427 von 1 519 Vergleichen gleich; die 92 Unterschiede sind gewollt: Nur die „Zum Tor“-Karten tragen das hostseitige Torfeld, das der Planner-Vertrag nicht kennt. |
| Der Planner kann im gemischten Modus eine gewählte Reise ändern, fallen lassen oder umbinden | Widerlegt: anderes Ziel, fehlende Bindung, Konflikt, anderer Befehlstyp, zweites GO zum selben Ziel: abgelehnt, 0 Ereignisse; Planner-Felder werden vom Host überschrieben. |
| Ein getippter Weg zahlt eine Torgebühr oder tritt ohne Schritt des Spielers ein | Widerlegt: Gebühr bleibt offen, Münzen unverändert, „Zum Tor“ endet am Tor (Ausnahme N3: Rückweg in einen anderen Dungeon, ohne Gebühr oder Regelbruch). |
| Veraltete, doppelte oder handgemachte Auswahl wird ausgeführt | Widerlegt: Stempel vor `#status`/`#rest`, nach Edit, Swipe oder `/hide` führt zur Ablehnung „Die Welt hat sich seit der Auswahl geändert“ ohne Ereignis und ohne Aufruf; manipulierte Felder abgelehnt. |
| Verborgene Fallen, Wege, Begegnungen oder Sperren beeinflussen sichtbare Ausgaben | Widerlegt: 8 681 differenzielle Vergleiche (780 echte Stände) der Reiseoptionen, Karte, Hintergründe, Boden und Statusleiste: identisch (Ausnahme N11, nie erreicht). |
| Zugkarte, Systempanel oder Personenkarten verraten verborgene Würfe, Namen oder Werte | Widerlegt: 3 447 Zustände und 1 617 Zugkarten durchsucht und verborgene Daten gezielt verändert; 990 benannte Karten, kein Name vor seiner Erzählung; 44 Proben auf Karte und Panel gleich; kein PULSE-Wurf auf einer Karte. |
| Eine ausgewichene Falle wird ohne Durchgang gebucht; Würfe sind nicht deterministisch | Widerlegt: Buchung nie ohne Start vor und Ankunft auf oder hinter dem Raum; gleiche Würfe bei Swipe und Neuzustellung; ein .270-Record mit altem Halt läuft korrekt weiter. |
| Die neue Regel `elsewhere` lehnt berechtigte Merkmalsmeldungen ab | Widerlegt bis auf die im Fachplan akzeptierte Engstelle (Regel 3). |
| Die Projektion liefert veraltete Stände | Widerlegt: gleich dem vollen Fold an 2 829 Präfixen von 17 Chats (bis 843 Nachrichten), nach 23 Revisionsarten und 5 708 Zufallszugriffen; fehlerhafte Präfixe werden nie fortgesetzt; kein Produktcode ändert ein Ereignis an Ort und Stelle (alle Schreibstellen gelesen, tiefgefrorene Records). |
| Alte Kampagnen oder Prompts ändern sich | Widerlegt: 157 Kampagnen falten auf .270 und .275 identisch; 4 183 Spielerzüge und 3 400 Antworten mit bytegleichen Prompts bis auf die beabsichtigten D9-Zeilen (User20, Nachricht 49) und die `#help`-Liste; auf .275 fortgesetzte Chats falten auf .270 gleich; 302 gespeicherte Auswahlen gültig. |
| Handel, Geben, Zahlkarte, Einladung oder Anspruchszahlung buchen falsch oder ohne Zustimmung | Widerlegt: 17 Handelsauswahlen gleich auf .270 und .275; Mengen beim Geben korrekt; Zahlkarte genau einmal; Einladung bleibt Entscheidung der Person; Münz- und Gegenstandsbuch in 16 Abläufen ausgeglichen. |
| Getippte E6–E8-Aktionen buchen anders als geplant | Widerlegt: 1 297 Auswahlen; Vorschau gleich Ausführung in allen Fällen; getippt gleich geplant; kein Planneraufruf im Standardmodus. |
| Systemaktionen brauchen die Wachstumsverarbeitung | Widerlegt: Fällige Angebote erscheinen beim nächsten erzählten Zug unverändert; kein Fortschritt geht verloren. |
| `#rest bis Tagesanbruch/Morgen` weicht von der geplanten Rast ab | Widerlegt: 480 Vergleiche (Uhrzeiten um Mitternacht und Tagesanbruch, Dungeon, Reise, Party) gleich. |
| Feindselige Namen schleusen Markup ein | Widerlegt: 9 924 erzeugte HTML-Stücke mit feindseligen Namen, 0 eingeschleuste Elemente; die Engine bucht Namen unverändert, das Ausgabe-Escaping trägt und hält. |
| Speicherkonflikt bei schnellen Systemaktionen | Im Browser nicht reproduziert: dreimal 9 Aktionen mit 0, 150 und 600 ms Abstand, jede genau einmal gebucht, keine Speichersperre, nach Neuladen derselbe Stand. |
| Geheime Tätigkeit auf der Personenkarte (offener Punkt T6) | Wie .270-HUD; V4 setzt keine geheime Markierung auf Tätigkeiten. |
| Zweite Lernsitzung unter anderem Namen (offener Punkt) | Wie dokumentiert (doppelte Zeit und doppelter Fortschritt in der Tageskappe), stärker nur zusammen mit B8. |

## 5. Kritische Prüfung der technischen Abnahme

**Was stimmt (eigene Läufe):**
- Node-Suite 3806/3806 auf beiden Commits.
- Beide Replay-Korpora ohne Abweichung.
- Die sechs Etappen-Smokes und der Hostvertrag einmal unabhängig in einer frisch gebauten Sandbox: `travel271` 53/53, `hub272` 48/48, `bg272` 50/50, `ops273` 75/75, `growth274` 51/51, `people275` 48/48, `host_contract` 46/46, jeweils ohne Seitenfehler.
- Die archivierten Etappen-Diffs entsprechen den Commits.
- Die Ergebnisse der Abnahme sind also reproduzierbar. Die Frage ist, was sie belegen.

**Was die Tests nicht belegen (Mutationsproben: Produktverhalten absichtlich gebrochen, gezählt, ob ein Test rot wird):**

| Bereich | Ergebnis |
|---|---|
| Projektion | 15 von 24 eingebauten Fehlern bleiben grün. Darunter ein nie neu berechneter Revisionsstempel: Er würde jede getippte Aktion mit „Die Welt hat sich seit der Auswahl geändert“ ablehnen. |
| Geheimhaltung der Orte und der Karte | 8 absichtliche Lecks bleiben grün (verborgene Sperre auf dem Weg neben ihm, verborgene Wege, nie gesehene Kreaturen als Kartengefahr, widerlegte Berichte als Ziel, Begegnungszahlen auf der Karte). |
| Reise | 7 Brüche der Zielquelle und der Bindung bleiben grün; Fall 7 (`journey.continue`) und R1 („Kampf beginnen“) haben keinen Node-Test. |
| D9 | Die Lücke B1 (Ankunft hinter dem Raum außerhalb der Pfadknoten) ist nicht getestet; das Gegenstück „immer buchen“ wird erkannt. Der Zweig für alte .270-Fallen-Records hat keinen Test. |
| Zugkarte | Der Hinweis „Zahlung nicht gebucht“ kann nie erscheinen (er fragt Meldungstypen ab, die V4 nicht kennt); seine Entfernung lässt alle Tests grün. Eine Konstante als Distanz auf Personenkarten lässt alle Tests grün. |
| Importgrenze | Der Test ist eine Verbotsliste mit 21 Namen statt der geplanten Erlaubnisliste; ein Import von `setRec` bliebe grün. |
| Smokes | `hub272` meldet „kein Aufruf“, obwohl im selben Lauf seine Pfeiltaste eine Generierung auslöst (B5). Die Smokes prüfen überwiegend, dass Elemente da sind, nicht wo und wann: Lage der Zugkarte, Zahl der Tab-Zeilen und Doppelklicks prüft keiner. |

**Abweichungen vom Prüfplan des Masterplans:**
- Die Laufzeit wurde an 15, 53 und 127 Nachrichten gemessen statt am längsten archivierten Chat (843 Nachrichten). Dort kostet ein weiterer Zug 26–43 ms statt der erwarteten 4–6 ms; das ist unkritisch, war aber nicht gemessen.
- Der Prüfmodus der Projektion läuft nicht in den Smokes.
- Der Bilderlauf fester Szenen in drei Breiten fehlt.
- E2 bis E5 kamen als ein Produktcommit ohne die geplanten Zwischenstände.
- Die M2-Abnahme nennt „eine Reiterzeile“; ihr eigenes Bild bei 1180 px zeigt zwei.

**Eigene adversariale Reviews des Implementierers:** Die geprüften Korrekturen sind vorhanden und wirken:
- A1 Mengen beim Geben;
- P1, P2 und K12 Projektion;
- die Sperre beim toten Helden.

Zwei sind zu eng:
- A3/K2: Sofort-Nehmen nur bei Händlern und Gegnern gesperrt (B2).
- K1: Ein misslungener verborgener Wurf bleibt für mehr Schrittarten unterscheidbar als in §9 dokumentiert (N4).

**Korrekturen des eigenen Reviews, einzeln nachgeprüft:** Für jede in Node prüfbare Korrektur wurde die Produktdatei des Stands vor der Korrektur in eine Scratch-Kopie getauscht oder die benannte Mutation gesetzt. In allen Fällen wurde genau der benannte Test an einer echten Zusicherung rot, nie durch einen Importfehler: A2, A3, A4, A5/K3, A6, G1, G2, G4, H1, H6, K1, K2, K4, K11, K12, P1, P2. Die nur im Host prüfbaren Korrekturen (H2–H5, H7–H11, K5–K10) sind im Code vorhanden. Ihre neuen Hostprüfungen können fehlschlagen, und die gemeldeten Rotzahlen vor der Korrektur passen Prüfung für Prüfung.

**Ablehnungen des Implementierers:** Sie sind in der Sache richtig:
- „Angreifen…“ bei bevorstehendem Angriff;
- Gegenteilsantworten im gemischten Modus;
- die geheime Tätigkeit auf der Karte (T6);
- A7: Ein auftragsgebundenes Heilmittel kam in 604 archivierten Chatdateien nie vor.

Die Lücke „zweite Lernsitzung unter anderem Namen“ ist wie dokumentiert. Zusammen mit „Bis zum Abend“ wird sie größer (Befund B8).

**Teständerungen:** Kein Test aus .270 wurde geändert oder gelöscht.
- Die elf geänderten älteren Werkzeuge sind Anpassungen an die neue Oberfläche und an eigene Ports.
- Die beiden Kontrastprüfungen ersetzen feste Farbwerte durch WCAG-Schwellen. Das ist durch D2 begründet und keine Lockerung.
- `normalizeEvent` in Fall 45 lässt nur Laufzeit- und Versionsdiagnosen weg.
- Die Summen stimmen: 3806 = 3702 ältere Tests + 104 UI-Tests; jeder Zwischenstand reproduziert seine gemeldete Zahl. Die 32 Hostmodi sind die 33 Einträge der Modusliste ohne `ui161`, das in `standard` und `failsoft` mitläuft.

**Hostprüfungen, die nicht fehlschlagen können oder die Stände nicht unterscheiden:**
- `travel271`, R1 (Fall 23): Am Tor ist niemand anwesend, also zeichnet weder .270 noch .275 den Kampfbereich. Die Prüfung wäre auf .270 ebenso grün.
- `bg272` „kein Ereignis“: Die Vergleichsbasis wird nach dem erneuten Laden desselben Chats genommen.
- `ops273` `giveStackQtyOne` (als Beleg für A1 genannt): liest nur den Vorgabewert des Mengenfelds.
- Die drei Kartenklick-Prüfungen von `growth274`: stehen ohne Vorbedingung in einem `if`.
- Die Swipe-Prüfungen: stellen den Swipe nie fest.
- `hub272` „kein Aufruf“: misst vor dem Eintreffen der Aufrufe (B5).

**Entschiedene Regeln ohne Test:** Drei bleiben bei Entfernung grün:
- die native Ablehnung bei bevorstehendem Angriff (`pending_combat`);
- die Ablehnung einer weiteren `journey.continue` im gemischten Modus;
- das Erhalten von `needs` beim Host-Umschreiben.

**Gesamturteil zur Abnahme:** Die gemeldeten Zahlen stimmen, die Korrekturen sind echt, und nichts wurde durch Testanpassung geschönt. Die Abnahme prüft aber überwiegend, dass etwas da ist, und deckt bestimmte Fehlerklassen nicht ab:
- die Wirkung von Pointer- und Tastaturereignissen im Host (B5–B7);
- die sichtbare Lage der Zugkarte (B4);
- die Zwischenstände während des Weltabgleichs (C1);
- Ankünfte abseits der Pfadknoten (B1);
- Dinge neben anwesenden Personen (B2).

Genau dort liegen die meisten R2-Befunde dieses Reviews.

## 6. Ist Avereth mit der neuen Oberfläche ein besser spielbares RPG geworden?

**Freie Narration: unverändert.** Planner-, Narrator- und Extraktor-Prompts sind für 4 183 archivierte Spielerzüge und 3 400 Antworten bytegleich mit .270, bis auf die beabsichtigten D9-Zeilen eines Fallenzugs und die `#help`-Liste. Freitext erreicht weiterhin jede Handlung, auch dort, wo die Oberfläche bewusst nichts anbietet (Hindernisse, Handel mit Bedingungen, Lernen bei Lehrern, Angriffe auf Personen ohne Kampfprofil). Die Oberfläche ergänzt den Freitext, sie ersetzt ihn nicht.

**Zustandsintegrität: belastbar, mit zwei Lücken rund um den Fallenhalt.**
- Alle 157 archivierten Kampagnen falten auf .270 und .275 identisch.
- Eine auf .275 fortgesetzte Kampagne faltet auf .270 zum selben Zustand.
- Die Projektion ist an jedem geprüften Präfix gleich dem vollen Fold.
- Kein Münz- oder Gegenstandsfluss außerhalb von Ereignissen.
- Nichts wird hinter einem feststehenden Halt vor der Erzählung gebucht.
- Die zwei Lücken: B1 (ausgewichene Falle bleibt nach bestimmten Ankünften verborgen und scharf) und C6a, die zweite Ankunft hinter einem Halt (wie .270).

**Spielerhoheit: im Kern gewahrt, an der Oberfläche verwundbar.**
- Der gemischte Modus kann eine gewählte Reise nicht umbinden.
- Kein Klick erzeugt Zustimmung eines NPC, kein Tor und keine Gebühr wird ohne den Schritt des Spielers passiert.
- Getippter Text geht bei Systemaktionen nicht verloren.

Drei neue Wege lassen aber etwas geschehen, das der Spieler nicht wollte: die Pfeiltasten der Tab-Zeile (B5), der Doppelklick auf eine Rückfrage (B6) und der Doppelklick auf einen Tab (B7). Dazu kommt das Aufheben fremder Dinge neben anwesenden Personen ohne deren Reaktion (B2), als R3 auch Verwaltung neben wachsamen Gegnern (C4). Das betrifft die NPC-Autonomie und die Spielwelt, nicht den Willen des Spielers.

**Spielbarkeit: deutlicher Gewinn, mit einer Schwachstelle in der Rückmeldung.**
- *Gewinn:* Reisen ist klar und schnell. Benannte Ziele, „Hinaus und weiter“, `#go` für alle zulässigen Ziele, keine Abbrüche mehr an einer ausgewichenen Falle. Verwaltung ohne Erzählzug spart Zeit und Modellkosten: Ausrüsten, Essen, Aufheben, Attributpunkte. Statusleiste, Aufträge, Inventar, Personen, Charakter und Karte machen Spielwissen erreichbar, ohne Geheimnisse zu verraten.
- *Schwachstelle:* Die Zugkarte „Was hat sich geändert?“ ist im jetzigen Stand nicht verlässlich:
  - sie liegt nach dem Zug unterhalb des sichtbaren Bereichs (B4);
  - sie sagt während des Weltabgleichs bei fast jeder Reise „Reise unterbrochen“ (C1);
  - sie schweigt zu abgelehnten Ankünften, Abgaben und Käufen (B3);
  - sie meldet „Ankunft steht noch aus“ neben dem erreichten Ort (C1).
- *Platz:* Am Standard-Desktop nimmt der Aktionsbereich geschlossen 21–34 % der Höhe ein, mit offenem Panel und Entwurf bis zu 87 %. Bei 1180 px Fensterbreite brechen die Tabs auf zwei Zeilen um (C11).

**Gesamturteil:** Avereth ist mit .275 spielbarer geworden, ohne freie Narration oder Zustandsintegrität zu beschädigen. Erreicht ist der Gewinn aber erst, wenn drei Gruppen behoben sind:
- die Zugkarte (B3, C1, B4);
- die unbeabsichtigten Auslöser (B5–B7);
- das Aufheben neben anwesenden Personen (B2).

Die übrigen R2-Befunde (B1, B8) sind eng umrissen und klein zu korrigieren.

## 7. Trägt mein ursprüngliches Bedienkonzept? Selbstkritik des Planverfassers

**Was getragen hat:**

- **Eine Wahrheit, eine Sendetür.** Statusleiste, Panels, Zugkarte, Karte und Hintergrund lesen alle eine gemeinsame Projektion. Jede Aktion endet in der einen Sendeprüfung des Composers, und der Zugpfad faltet und prüft selbst. Diese Trennung hat jede Prüfung bestanden: Eine absichtlich veraltete Projektion kann nichts Falsches buchen, und alte Kampagnen falten auf .270 und .275 identisch. Der Implementierer hat meine Gültigkeitsregel verbessert: einen Stempel je Nachricht bei jedem Lesen statt Kopfprobe plus Ereignisliste. Das ist stärker als GPR4 verlangt.
- **Gemeinsame Zielquelle für Klick, `#go` und Freitext.** Klick und `#go` buchen in 1 495 von 1 495 Vergleichen dasselbe, der geplante Freitext ebenso bis auf das gewollte hostseitige Torfeld der „Zum Tor“-Karten. Der gemischte Modus kann eine gewählte Reise weder umbinden noch fallen lassen. Tor und Gebühr bleiben Entscheidungen des Spielers.
- **Freitext bleibt unberührt.** Planner-, Narrator- und Extraktor-Prompts sind für 4 183 archivierte Züge bytegleich, bis auf die beabsichtigten D9-Zeilen eines Fallenzugs und die `#help`-Liste. Die neue Oberfläche schränkt freie Narration nicht ein.
- **Nur Spielerwissen.** Die differenziellen Prüfungen über das Archiv fanden in den neuen Flächen kein Leck. Was dort durchsickert, ist entweder älter (HUD-Zeile „Exits“, `#map`) oder ein seltener Sonderfall.

**Wo mein Plan falsch oder zu ungenau war:**

1. **Fensterbreite statt Spaltenbreite.** Ich habe Umbrüche an Fensterbreiten festgemacht (ab 1 100 px volle Zeilen). SillyTavern gibt der Chatspalte am Desktop die halbe Fensterbreite. Der Implementierer hat richtig auf Containerabfragen umgestellt. Am häufigsten Desktopformat bricht die Tab-Zeile trotzdem in zwei Zeilen um, und der Aktionsbereich nimmt geschlossen 21–34 % der Höhe ein.
2. **Zeigergeometrie nicht bedacht.** Ich habe Bestätigungen „in der Auswahlzeile an derselben Stelle“ und einen über dem Eingabefeld wachsenden Aktionsbereich geplant, aber keinen Schutz gegen den zweiten Klick eines Doppelklicks. B6 und B7 folgen direkt aus diesem Entwurf.
3. **Globale Tastenkürzel von SillyTavern unterschätzt.** Ich habe „keine globalen Tastenkürzel, die ST belegen“ vorgegeben und zugleich eine Tab-Reihe mit Pfeiltasten. Dass SillyTavern Pfeiltasten auf Dokumentebene als Swipe deutet, sobald kein Textfeld den Fokus hat, stand nicht im Plan (B5).
4. **„Freie Bodenobjekte“ ist kein Zustandsbegriff.** In der Entscheidungsvorlage zu F2 habe ich „freie Bodenobjekte aufnehmen“ als Systemaktion vorgeschlagen. Die Engine führt aber keine Obhut über Bodenobjekte; „frei“ lässt sich nur aus Abwesenheit von Händlern und Gegnern raten (B2). Der Plan hätte eine Obhutsangabe oder eine engere Regel nennen müssen.
5. **Zugkarte ohne Regel für den Zwischenstand.** Meine Quellentabelle (§6.5) nennt die Ablehnungen der Antwort und den Abgleichsstand, sagt aber nicht ausdrücklich: Vor dem gebuchten Abgleich wird nichts aus dem Fehlen einer Buchung geschlossen. Die Umsetzung schließt aus diesem Fehlen auf „nicht erreicht“ (C1) und meldet Ablehnungen nur in Teilfällen (B3).
6. **Kosten der fortgesetzten Faltung überschätzt.** Bei 843 Nachrichten kostet ein fortgesetzter Schritt etwa 0,6 eines vollen Folds, weil der ganze Zustand mehrfach kopiert wird. Der Gewinn liegt im Revisionsstempel je Stand, nicht in der Faltung.
7. **Ein `propose()` für alles** hat die drei Sendearten nicht überlebt. Es gibt vier Einstiegsfunktionen mit fast gleicher Prüfkette; die eine Sendetür, die das Spiel schützt, ist geblieben.
8. **Reiseziele aus dem Plan selbst:** Meine Zielliste nennt am Tor nur „Eintreten“. Dass damit bekannte Räume kein `#go`-Ziel mehr sind, die .270 vom Tor aus annahm, habe ich nicht bedacht (N1).

**Wo die Umsetzung dem Plan nicht folgt, der Plan aber recht hatte:**
- Die D9-Buchungsregel (Fachplan E1 §4.4: „bekannter Weg vom Aufbruchsort enthält den Fallenraum“) wurde enger umgesetzt (B1).
- Personenkarten sollten im Kampf zeigen, was das HUD zeigt (C2).
- Die Abnahme sollte am längsten Archivchat messen und in drei Breiten fotografieren.

**Gesamturteil zum Konzept:** Die Architektur trägt. Die Fehler dieser Runde liegen in drei Bereichen: in der Ereignis- und Zeigerphysik des Hosts, in der Zugkarte und in drei Randregeln der Engine (B1, B2, B8). Sie lassen sich ohne Umbau beheben.

## 8. Empfehlung

**NO-GO für den persönlichen Spieltest mit dem Stand .275, bis ein kleiner Korrekturstand die R2-Befunde B1–B8 behebt. Danach GO mit Beobachtungsvorbehalten (Abschnitt 8.2).**

Begründung:
- Es gibt **keinen Freigabeblocker R1**. Engine, Speicherung und Projektion sind belastbar, die freie Narration ist unverändert.
- Die R2-Befunde betreffen aber jeden Spielabend:
  - Eine Pfeiltaste erzeugt eine bezahlte Neugenerierung (B5).
  - Ein Doppelklick gibt einen Auftrag auf oder entlässt einen Begleiter (B6, B7).
  - Die Zugkarte, das wichtigste neue Rückmeldeelement, ist unsichtbar oder schweigt (B3, B4).
  - Ein Klick nimmt fremdes Gut ohne Reaktion (B2).
  - Eine Lerndauer kostet einen Spieltag (B8).
- Ein Spieltest in diesem Stand würde vor allem diese bekannten Fehler wiederfinden, mit echten Kosten, statt das neue Spielgefühl zu prüfen.
- Alle Korrekturen sind klein und lokal. Für B1 und B2 liegen konkrete Richtungen vor; B1 ist in einer Scratch-Kopie mit drei Zeilen erprobt, alle UI-Tests bleiben grün. Kein Umbau ist nötig.

**Wer vor der Korrektur spielen will** (ausdrücklich nicht empfohlen):
- nur mit der Maus und ohne Doppelklick;
- keine Pfeiltasten, solange der Fokus nicht im Eingabefeld ist;
- die Zugkarte nach jedem Zug durch Scrollen prüfen;
- „Bis zum Abend“ nach 18 Uhr meiden;
- „Aufheben“ nur bei leeren Orten nutzen;
- nach `/cut` oder einem anderen Slash-Befehl einen Freitextzug senden, damit die Aktionen wieder frei werden (C14).

### 8.1 Korrekturreihenfolge für einen Stand .276

1. **Ereignisphysik des Hosts:**
   - Pfeil- und Auswahltasten des Aktionsbereichs nicht weiterreichen; im Smoke vor der Prüfung „kein Aufruf“ abwarten (B5).
   - Bestätigungszeilen gegen den zweiten Klick schützen; die Tab-Zeile beim Öffnen nicht verschieben oder Panelklicks kurz sperren; „Entfernen“ und „Party auflösen“ nachfragen (B6, B7).
2. **Zugkarte** in einem Durchgang:
   - nach dem Einfügen ans Ende scrollen, wenn der Chat dort stand (B4);
   - abgelehnte Ankunft und spielrelevante Ablehnungen im Klartext (B3);
   - vor dem gebuchten Abgleich nichts aus fehlenden Buchungen schließen; Formulierung „steht noch aus“; Ankunft innerhalb des Ziels; `turnPairs` mit inaktiven Nachrichten (C1).
3. **Engine-Randregeln:**
   - D9-Buchung nach dem bestätigten Laufweg (B1);
   - Aufheben neben anwesenden Personen sperren (B2), dabei dieselbe Gegnerprüfung für alle Systemaktionen (C4);
   - „Bis zum Abend“ nur mit sichtbarer Spanne und nur vor 18 Uhr (B8).
4. **Host-Lebenszyklus (empfohlen, nicht Bedingung):** die Sperre nach Slash-Befehlen (C14), die Fehlerisolation der Anzeigemodelle (N22) und die Zugbindung des Composers je Chat (N21).
5. **Gezielte Nachprüfung** mit den archivierten Proben dieses Reviews als feste Tests. Dazu ein Hostlauf mit Doppelklick, Pfeiltasten, Lage der Zugkarte und Chatwechsel; keine vollständige Hostabnahme.

Für die R3-Punkte C2, C3, C9 und C10 lohnt sich die Mitnahme, weil sie im selben Code liegen.

### 8.2 Im persönlichen Spieltest beobachten (nach der Korrektur)

- **F1:** kombinierter Rückweg ohne PULSE-Fenster auf dem Dungeonabschnitt.
- **Narrator an einem Fallenhalt** (R3a, C6): hält er sich an „the walk ends in …“, auch mit „Leise ankommen“?
- **Platz und Lesbarkeit** am eigenen Bildschirm und mit der eigenen Chatbreite (C11, C12, C13); ob die Schrift im Aktionsbereich reicht.
- **Ob Sofortaktionen überraschen** („Fallen lassen“, „Einladen“, „Gildenbrett lesen“; C12).
- **Ob Verwaltung per Klick im Dungeon spürbar risikoärmer wird** als per Freitext (C4, Architekturfrage 5).
- **Systemaktionen nach einem Kampf** und der nächste Weltabgleich (C5).
- **Ob die Merkmalentwürfe mit einer wartenden Reisewahl stören** (C7).
- **Der Siegel-Hinweis am Ende einer Ebene** kommt vor der Erzählung des Siegels (beabsichtigt nach Plan, aber zu beobachten).
- **Englische Engine-Zeilen** neben der deutschen Oberfläche: stört die Mischung?

## 9. Zukünftige Untersuchungen aus Sicht der Architekturplanung (kein Auftrag)

Die folgenden Punkte sind keine Befunde gegen .275. Sie fassen zusammen, wo die Prüfung strukturelle Ursachen hinter mehreren Einzelbefunden gezeigt hat.

1. **Bestätigter Laufweg als ein Wert.** Wo Alaric in einem Zug nachweislich war, wird an mehreren Stellen einzeln berechnet: zulässige Ankunft, Halt, Zeit jenseits des Halts, Fallenbuchung, zurückgelassene Kreaturen, Reisebeginn eines Auftrags. B1 und C6 (zweite Ankunft, Minuten nach der gekappten Ankunft, `journey.continue` ohne Fallenprüfung) sind dieselbe Lücke an vier Stellen. Forschungsfrage: ein einmal je bestätigter Ankunft abgeleiteter Laufweg, den alle Folgebuchungen lesen.
2. **Die Zugkarte liest Autorisierung statt Ergebnis.** B3 und C1 haben eine Ursache: Das Modell leitet Aussagen aus dem ab, was der Spielerzug vor der Erzählung festgelegt hat, und aus dem Fehlen einer Buchung. Tragfähiger ist eine Karte, die nur gebuchte Ereignisse und ausdrücklich abgelehnte Schritte der gebuchten Antwort erzählt und bis dahin nur den Abgleichsstand zeigt.
3. **Typisierte Befehle ohne erzeugte Zitate.** Die getippte Reisewahl erzeugt einen englischen Satz, den der GO-Handler mit Wortmustern liest (allein reisen, Tor, Gilde). Ein Ortsname kann so die Buchung ändern. Typisierte Befehle sollten ihre Absicht als Felder tragen; Wortmuster gehören nur zum Freitextpfad.
4. **Besitz und Obhut von Bodenobjekten als Zustand.** „Frei“ wird heute aus Abwesenheit von Händlern (Wortliste) und Gegnern geschlossen. Eine Obhutsangabe am Objekt oder am Ort (wem gehört, was hier liegt) würde B2 an der Wurzel lösen und auch Diebstahl, Fundsachen und Lager erzählerisch tragfähig machen.
5. **Systemaktionen und die Zeit- und PULSE-Ökonomie.** Systemaktionen kosten keine Zeit und ziehen kein PULSE; derselbe Schritt im Freitext ist ein Spielzug. Das ist so entschieden (F2). Zu beobachten bleibt, ob Heilen und Aufsammeln im Dungeon dadurch spürbar risikoärmer werden. Falls ja: eine kleine, sichtbare Zeitbuchung statt einer PULSE-Änderung.
6. **Ein Aktionsverzeichnis statt vieler Einstiege.** Das im Plan vorgesehene einheitliche `propose()` gibt es nicht; vier Einstiegsfunktionen prüfen fast dasselbe mit unterschiedlichen Sperrtexten, Bestätigungen sind je Knopf geschrieben. Für weitere Flächen (UI-I1 bis UI-I8) lohnt ein Verzeichnis je Aktion (Art: sofort, Entwurf, Spielzug; Bestätigung; Sperrgründe), aus dem Knöpfe, Prüfungen, sichtbare Sperrgründe und Tests entstehen.
7. **Breite der Chatspalte statt Fensterbreite.** Mein Plan hat Fensterbreiten festgelegt; SillyTavern gibt der Chatspalte am Desktop etwa die halbe Fensterbreite. Die Umsetzung hat das richtig auf die Breite des Aktionsbereichs umgestellt, die Tab-Zeile bricht aber im häufigen Bereich von 1 000 bis 1 500 px Fensterbreite um. Offene Gestaltungsfrage: Symbole früher, horizontales Rollen oder ein „Mehr“-Tab.
8. **Projektion: Kosten bei langen Chats und Schutz durch Tests.** Die Projektion ist korrekt; ihr Nutzen gegenüber einem vollen Fold ist bei sehr langen Chats kleiner als geplant, weil je Fortsetzung der ganze Zustand kopiert wird. Für Flächen, die viele alte Stände lesen (Journal, NPC-Verzeichnis, Weltkarte), braucht es mitlaufende Verzeichnisse statt wiederholter Folds. Die Tests schützen wesentliche Eigenschaften noch nicht.
9. **Abnahme lebt von Proben, die verborgenen Zustand verändern.** Die wirksamste Prüfung dieser Runde war der Vergleich aller sichtbaren Ausgaben vor und nach einer Änderung nur des verborgenen Zustands über das ganze Archiv. Als fester Bestandteil der Abnahme ersetzt sie die schwache Importliste.
10. **Narration am Fallenhalt mit echtem Modell.** Weiterhin offen und nur mit einer kleinen, gesondert freigegebenen Modellserie zu klären.

## Anhang: Belege und Reproduktion

Alle Belege liegen in [`gegenreview_275/`](gegenreview_275/README.md). Pfadangaben `proben/…` und `bilder/…` in diesem Bericht beziehen sich auf diesen Ordner.

| Inhalt | Ort |
|---|---|
| Gemeinsames Briefing aller Prüfagenten (Regeln, Bezugsstände, Einstufung) | `gegenreview_275/BRIEFING.md`, `BRIEFING_R2.md` |
| Strukturierte Ergebnisse jedes Finders, Gegenprüfers, Matrixprüfers und Skeptikers (Englisch, mit Datei:Zeile, Befehlen und Ausgaben) | `gegenreview_275/ergebnisse/*.json` |
| Vollständige Soll-Ist-Matrix mit Beleg je Zeile | `gegenreview_275/SOLL_IST_MATRIX.md` |
| Probeskripte und kleine Ausgaben je Agent | `gegenreview_275/proben/<agent>/` |
| Eigene Proben und das experimentelle Diff des Leitprüfers | `gegenreview_275/proben/lead/evidence/` |
| Hostmessungen (Tabellen je Szenario und Fenstergröße) und Browser-Harness | `gegenreview_275/proben/host-views/tables.md`, `proben/host-views/harness/`, `proben/r2-host-verify/harness/` |
| Ausgewählte Bildschirmfotos | `gegenreview_275/bilder/` |

**Reproduktion einer Node-Probe:** Die Proben laufen gegen eine Kopie von `avereth-engine` aus dem Produktcommit `d853050e`. Eigene Testdateien des Leitprüfers kommen nach `tests/ui/` der Kopie und laufen mit `node --test tests/ui/<datei>.test.js`. Agentenskripte nennen ihr Arbeitsverzeichnis im Kopf; `R/` in den Ergebnisdateien ist das Arbeitsverzeichnis dieses Reviews, `R/agents/<agent>/` entspricht `gegenreview_275/proben/<agent>/`.

**Nicht archiviert:** die Kopien des Produkts (je 57 MB), Kopien von Produktdateien, die Agenten für Mutationsproben gesichert hatten, und Rohausgaben über 100 KB (z. B. die Prompt-Vergleiche über 640 MB Text, die Hostmessungen in `measures.json` mit 9 MB und die vollständigen Smoke-Ergebnisse). Sie lassen sich mit den archivierten Skripten erneut erzeugen; die Auswertungen stehen in `ergebnisse/*.json`.

**Arbeitsgrenzen:** keine Produktänderung, kein Commit auf dem Entwicklungsbranch, kein neuer Remote-Branch, keine Providerrequests (nur Mockprovider in einer isolierten Sandbox), keine Installation im persönlichen SillyTavern-Profil, keine Kanonänderung, keine E11-Arbeit.
