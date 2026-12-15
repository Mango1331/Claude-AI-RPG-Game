# D5 · Zuverlässigkeitskern: vier Prüffragen, ein Bühnengesetz, ein Zahltisch

*Forschungsentwurf zur Neugestaltung von Gildenbrett und Gildenaufträgen, Ansatz D5 („Zuverlässigkeit zuerst“). Stand 15.12.2026. Grundlage ist der Produktstand A0 `2d6d393d` (Build .292, `board-5.9`), nur gelesen, und die Recherchenotizen R1–R8 im selben Ordner. Es gibt keine Produktänderung und keine Modellaufrufe. Codeverweise beziehen sich auf den A0-Checkout; die Zeilen stammen aus den Notizen oder wurden am Checkout nachgesehen. „Neu“ heißt: nur Entwurf.*

**Kurzfassung**

- Die Questgeschichte von Avereth ist keine Geschichte schlechter Buchhaltung. Es ist eine Geschichte schlechter **Bindung**: Die Erzählung enthielt einen Ort, ein Tier oder eine Sache, die die Engine nicht unter derselben Identität kannte (R4 C2/C4, Beleg 03: „Fortschritt scheitert an Ort, Identität und Extraktion, nicht an Questlogik“). D5 beginnt deshalb nicht mit neuen Questfamilien. D5 fragt zuerst: *Welche wenigen Tatsachen kann die Engine immer sicher beantworten?*
- Die Antwort sind **vier Prüffragen**:
  - **ORT**: War er dort, gegebenenfalls mit wem, womit und wann?
  - **AUSGANG**: Wie endete ein gebundenes Gegenüber?
  - **SACHE**: Wo ist die gebundene Sache, und in welchem Zustand?
  - **WORT**: Was hat der Spieler an einem versiegelten Entscheidungsknoten gewählt?

  Drei davon laufen heute schon: REACH, Zählung und Clear-Kredit sowie der RECOVER-Leser. WORT ist neu und klein.
- Darüber liegt ein einziges Querschnittsgesetz, das **Bühnengesetz**. Jede Identität, auf die es mechanisch ankommt, erzeugt die Engine in der Befehlsphase mit einer deterministischen ID. Sie stellt sie dem Narrator als Bühnenanweisung in den Zugblock. Der Narrator erfindet nie, was zählt. Das Muster existiert bereits für Jagdtiere (`quarry.js:1-4`) und für verborgene Auftragsdinge (`hiddenAtStake`, `commands.js:1244/2014`).
- Darunter bleibt der **Zahltisch** unverändert: `completeContract` (`guild.js:1017`) ist der einzige Zahlpfad. Lohn und XP werden bei der Veröffentlichung fixiert, der Statusautomat bleibt, der Zustand wird aus Ereignissen gefaltet.
- Das **Brett plant die Engine**, ohne zusätzlichen Modellaufruf. Jedes Angebot trägt einen **Erfüllbarkeitsnachweis**. Er wird beim Aushang, beim Lesen und bei der Annahme neu geprüft. Ist ein Angebot nicht mehr erfüllbar, nimmt die Gilde es mit Grund ab. Einen toten Räumungsauftrag gibt es nicht mehr.
- Rettung, Eskorte, Wache, Untersuchung, Bergung, Verhandlung, besetzte Ruine und magisches Ereignis: Alle zehn Katalogabenteuer bestehen nur aus diesen vier Fragen. RECOVER kehrt als SACHE mit Bühne zurück, ohne jeden Namensabgleich.
- D5 ist zugleich ein **Unterbau**. Der Vertragscompiler nimmt Rahmen aus jeder Quelle an: Autorenrahmen, einen optionalen LLM-Vorschlag oder ein Folgeanliegen. Bedingung ist nur, dass sich der Rahmen in die vier Fragen übersetzen lässt. D5 verträgt sich deshalb mit einem Baukasten-, einem Generierungs- oder einem Modul-Ansatz als Inhaltsquelle.

---

## 1. Kernidee

### 1.1 Die Idee in einem Absatz

Ein Gildenauftrag ist in D5 ein kleines Abenteuer mit Stationen, Wegen und Entscheidungen. Jede Station endet aber in genau einer von vier Fragen, die die Engine aus ihrem eigenen Zustand beantwortet: **Wo war er? Wie ging es aus? Wo ist die Sache? Was hat er entschieden?** Alles, worauf diese Fragen zeigen, entsteht als Engine-Identität, bevor der Narrator davon erzählt: die Flößer im Moor, die Leitwölfin, die Reliquienlade, der Eidbrecher. Es betritt die Szene über die Bühne. Der Narrator darf all das ausmalen, aber nichts davon erfinden. Weil die Zahl der Fragen klein und fest ist, lässt sich jede Frage **einmal** absichern: gegen Swipe, Edit, Reload, Fremdgruppen, Doppelzahlung und Unmöglichkeit. Jedes neue Abenteuer erbt diese Absicherung und bringt keine eigene Bindungsstelle mit. Erzählerische Vielfalt entsteht durch Komposition: Stationen, Zeitfenster, Schützlinge, versiegelte Wahrheiten und alternative Wege. Neue Mechanik braucht es dafür nicht.

### 1.2 Warum ein Spieler das liebt

- **„Hat nicht gezählt“ verschwindet.** Der häufigste Questfrust war: Wölfe nicht gezählt, Echsen verworfen, Schlange abgelehnt, Kompass nicht gebunden (R4 C2). In D5 kann er nicht mehr entstehen, weil das Zählende von vornherein die Figur der Engine ist.
- **Entscheidungen haben Gewicht und halten.** Den Eidbrecher töten, ihn vor den Vertragshof bringen oder vor den Eidstein des Dominion: Das sind drei Wege mit eigenem Lohn und eigener Folge. Die Wahl ist ein Spielerbefehl, keine Behauptung der Erzählung.
- **Das Brett ist sofort da.** Heute dauert es 55 bis 197 Sekunden, künftig null. Jedes Angebot darauf ist wirklich spielbar.
- **Fortschritt ist ehrlich und lesbar.** Jede Station hat eine Prüffrage mit Häkchen. Was unmöglich wird, wird mit Grund unmöglich, und die Teilstufe steht vorher fest.
- **Echte Abenteuer statt Botengänge.** Ankunft allein zahlt in D5 nie. ORT ist als Ziel immer an jemanden, an etwas oder an eine Zeit gebunden. Die reine Ankunft öffnet nur Stufen.

### 1.3 Der Kern auf einer Seite

| Baustein | Was die Engine prüft | Heute vorhanden | Neu in D5 |
|---|---|---|---|
| **ORT** | `scene.moved` in den gebundenen Ort (Schreiber ist nur `bookArrival`, `world.js:4447`), optional *mit* Schützling, *mit* Sache, *im* Zeitfenster | REACH-Latch `objectives.js:139`, `activeAt` `:125`, Halt `:118` | Mit-Bedingungen, Fenster |
| **AUSGANG** | Engine-Ende eines gebundenen Gegenübers: getötet, geflohen oder ergeben. Gilt für einen Einzelnen, n aus einer Population oder alle Slots einer Instanz | Zählung `guild.js:368/428`, Ordnungsmarken `living.js:323`, Clear-Kredit `living.js:254-302`, NPC-Kapitulation im Kampf `combat.js:1333-1341` | Einzelanker, Ausgangsfilter, Einmalstätte |
| **SACHE** | Halter, Ort und Zustand einer gebundenen Objekt-ID; Übergabe an eine Empfänger-ID | RECOVER-Leser `objectives.js:53-66`, Verbrauch bei Abgabe, Quittungen `delivery.js:209-289` | Bindung nur über die Bühne |
| **WORT** | getippte Wahl an einem versiegelten Knoten, mit Vorbedingungen, die die Engine prüft | nicht vorhanden; verwandt ist die Teilstufenwahl `quest.turn_in partial` | Befehl `quest.choose` |
| **Bühne** | Identitäten entstehen nur durch die Engine in der Befehlsphase, mit deterministischen IDs | `quarry.js` `findIndividual` `:124`, `hiddenAtStake` | Gesetz für alle Anker |
| **Tor** | Eine Stufe öffnet sich, wenn eine der vier Fragen einrastet, eine Engine-Suche gelingt oder die Uhr ein Fenster erreicht | – | Stufenplan |
| **Zahltisch** | einziger Zahlpfad, fixer Lohn, Perf-Schlüssel, Statusautomat | `guild.js:1017`, `domain.js:89-100`, `host.js:107` | Lohn je Weg |

---

## 2. Brettmodell

### 2.1 Grundsatz: Planer, Compiler, Nachweis

Das Brett entsteht in drei rein lokalen Schritten:

1. **Planer** (`board_plan.js`, neu, reine Funktion). Er wählt Rahmen aus der Saattafel der Halle nach Fächern und Garantien. Er arbeitet deterministisch aus `fmix32(seed, halle, rang, tag, fach)`; das ist die gemischte Ziehung aus ENT-284/295 bzw. TECH-18, nicht `hash32 % 2^k`.
2. **Compiler** (`compileFrame`, neu). Er übersetzt einen Rahmen und den Weltzustand in Vertragsterme v2:
   - Stufen und Prüffragen;
   - den Bühnenplan: welche Identität mit welcher Vorlage bei welchem Tor entsteht;
   - Wege und Teilstufe;
   - Lohn und XP, fixiert über `settleOf`, `contract_terms.js:231`;
   - Perf- und Exklusivschlüssel;
   - deutsche Zieltexte und den Narrator-Brief.

   Was sich nicht in die vier Fragen übersetzen lässt, wird verworfen. Das gilt unabhängig von der Quelle: Autorenrahmen, optionaler LLM-Vorschlag oder Folgeanliegen nach ENT-82.
3. **Nachweis** (`feasible`, neu). Das ist je Angebot eine kurze Liste von Engine-Bedingungen, die *jetzt* wahr sein müssen. Er wird im `quest.created` gespeichert. Geprüft wird beim Aushang, bei `board.shown` und in `acceptContract` (`guild.js:211`). Fällt die Prüfung durch, geht das Angebot mit dem neuen Grund `unerfuellbar` über `listingsGone` (`guild.js:2259`) vom Brett, zusammen mit einem Weltgrund als Text.

Gebucht wird wie heute: über `bookBoard`/`postBoard` (`guild.js:2243`), im Datensatz der Nachricht, die das Brett braucht (`runtime.js:848 boardNeed`, Ankunftsbrett ENT-406). Es gibt keinen Modellaufruf, kein „BOARD RESULT UNCONFIRMED“ und keinen Reparaturaufruf.

### 2.2 Fächer und Zusammensetzung

| Fach | Anzahl | Regel |
|---|---|---|
| **R** Räumung | 0–1 | nur wenn `clearable()` (§2.6) für eine rangpassende Ebene in Reichweite gilt; sonst geht der Platz an K |
| **K** Kampf | mindestens 1, ohne R mindestens 2 | AUSGANG-Verträge: Populationsjagd, Einzeltier oder Einzelgegner, Einmalstätte |
| **F** frei | 2–3 | beliebige Komposition aus der Saattafel; je Gestalt (Rettung, Geleit, Wache, Untersuchung, Bergung, Ruine, Ereignis) höchstens eine |
| **S** selten | 0–1 | nur aus dem Weltbestand ausgelöst (§2.8); verdrängt ein F |
| **Reserve** | 1–2, verdeckt | vorab kompiliert; ersetzt ein abgenommenes Angebot ohne neue Planung |

**Größe:** Richtwert 5. Die Saat zieht 4–6, Hauptstädte bekommen einen Platz mehr, erzählte Filialen 3 (`world.js:4301 establishBranch`).

**Reihenfolge der Prüfungen**, alle lokal:
1. Startgarantie;
2. Räumung prüfen;
3. Kampfminimum;
4. Vielfalt: mindestens zwei Gefahrenbänder unter den Kampfangeboten, kein Rahmen doppelt, kein Ziel doppelt;
5. Wiederholungssperre (§2.7).

Lässt sich ein Fach nicht füllen, bleibt es leer, und das Brett sagt warum, zum Beispiel „Keine räumbare Ebene in diesem Zyklus“. Einen Ersatzaufruf gibt es nie. Das ist die Lehre aus .204/.205, U24 und U29.

### 2.3 Der Erfüllbarkeitsnachweis

Der Nachweis ist das eigentliche Brett-Werkzeug von D5. Er macht aus dem Eigentümerwunsch „nur anbieten, was wirklich geht“ eine Prüfung im Code. Beispiele:

| Angebot | Nachweis (alle Bedingungen müssen gelten) |
|---|---|
| Räumung Mossback, Ebene 1 | Instanz `l1c<n>` nicht geräumt · kein aktiver PC-Vertrag `clear:mossback_warrens:1` · Rang passt |
| Jagd auf Keiler | Population `ashbridge_march/boar [4,7]` etabliert oder widerspruchsfrei etablierbar · kein aktiver Zählvertrag auf ihr |
| Einzelgegner | Anker `being.q.<id>.<rolle>` reserviert, nicht beendet, keinem anderen aktiven Vertrag zugeordnet |
| Wache | Fensterbeginn liegt mindestens 6 Spielstunden nach jetzt |
| Bergung | Sache weder bei der Gilde noch endgültig fort (heute `recoverableWhy`, `contract_terms.js:140`) |
| Rettung | mindestens ein versiegelter Überlebender lebt |

Die drei Prüfzeitpunkte decken alle bekannten Fälle von toten Angeboten ab:
- nach dem Aushang geräumt (U01, U04, C30-17);
- vor dem Lesen schon angenommen;
- ein Ziel, das in der Welt verschwunden ist.

In der Brettkarte steht dazu nur eine Zeile: „Geprüft: Tag 4, 09:12“.

### 2.4 Levelvarianz ohne Spielerbezug

Jedes Kampfangebot zieht sein **Gefahrenband** aus festen Gewichten des Rangs. Für F gilt [1–3] 20 %, [4–7] 35 %, [8–11] 30 %, [12–14] 15 %. Das Fenster [1–1] (gehegt) wird nicht gezogen; der Einstieg nutzt Einzelanker mit eigener Stufe (§2.5). Für E gelten die E-Fenster analog. Das Spielerlevel geht nirgends ein (ENT-05).

Innerhalb des Bandes zieht die Saat die Quest-Stufe gleichverteilt. Angerechnet werden wie heute Ausgewachsene ab der unteren Fenstergrenze. Hat das Gebiet für die Art schon eine etablierte Population, gilt deren Fenster: Populationen sind dauerhaft bindend (R1 §4). Passt das gezogene Band nicht, wählt der Planer eine andere Art oder ein anderes Gebiet, statt zu widersprechen.

Freie Rahmen tragen ihre eigene autorierte Spanne, zum Beispiel die White Kilns L8–11 (§3.9). Die Vielfaltsregel verlangt mindestens zwei Bänder unter den Kampfangeboten. Bei mindestens drei kampfhaltigen Angeboten muss eines in [8–14] liegen.

**Zur Entscheidung:** Die Gefahrengrade 1–4 der Teilgebiete aus 3C könnten die *Gewichte* der Gebietswahl beeinflussen, etwa so: G1-Gebiete bekommen selten [12–14], G4-Gebiete nie [1–3] als Standard. ENT-484 verbietet feste Ranggrenzen aus diesen Graden. Gewichte sind keine Grenzen, aber der Eigentümer sollte es ausdrücklich freigeben.

### 2.5 Startgarantie: ein bewältigbarer Kampf auf Stufe 1–4

Das erste Brett einer Kampagne enthält in jeder Halle und für den Novizenrang immer ein Kampfangebot nach der **Einstiegsvorlage**:

- ein oder zwei *Einzeltiere* als Bühnenanker, keine Population;
- jede Stufe 1–4, Summe der Gegnerstufen höchstens 5;
- skalierte Werte je Tier: HP ≤ 45 und ATK ≤ 15 (Skalierung nach `monsters.json`: HP ×(1+0,2g), ATK ×(1+0,22g), g = L−1);
- nur Nahkampf;
- Ort in einem Teilgebiet der Startlandschaft mit Gefahrengrad 1 oder 2 (R6 §5.4).

Daraus ergeben sich diese zulässigen Kombinationen: Ratte, Wolf, Schlange, Greifvogel, Gliederfüßer und Hirsch bis L4; Raubkatze und Skelett bis L3; Schleim bis L2; Keiler nur L1. Ein Wolf auf L4 hat zum Beispiel 37 HP und 15 ATK.

Drei Verbesserungen gegenüber dem heutigen `introHunt` (`guild.js:1953`):
1. Er erfüllt den Wunsch „L1–4“ und nicht nur „L1, minor, ein Tier“.
2. Er verdrängt keine Generatorjagd, weil er ein eigenes Fach K belegt.
3. **Er fixiert keine Population für immer auf das Fenster 1–1.** Heute passiert das (R1, Überraschung 2: „3 Wölfe L3“ wurden ersetzt, das Wolfsgebiet blieb für immer auf 1-1). Ein Einzelanker trägt seine eigene Stufe.

Gibt es keinen geeigneten Ort, wird die Grenze ausgewiesen und nichts vorgetäuscht (Kanon §6).

### 2.6 Räumungsangebote: Zyklen, Fremdräumung, Annahme, Kredit

**Angeboten wird nur, was `clearable(d, ebene, jetzt)` erfüllt:**
1. Der Rang der Ebene passt zum Brett.
2. Die laufende Instanz `l<n>c<zyklus>` (`living.js:154`) hat kein `dungeon.cleared`, von wem auch immer.
3. Es gibt keinen aktiven PC-Vertrag mit dem Exklusivschlüssel `clear:<d>:<n>` (`activeClearConflict`, `guild.js:166`).
4. Keine Fremdgruppe hat auf der Instanz schon die Hälfte der Slots oder den Wächter bzw. Boss erledigt (`partyEvents`, `living.js:982`).
5. Ein noch nicht etablierter Dungeon gilt als statisch und damit als räumbar. Fremdgruppen handeln erst nach dem Erstkontakt (R1, Überraschung 14).

Damit verschwinden alle drei Arten toter Angebote:
- „ALREADY ACTIVE …“, weil er die Ebene schon hält;
- „already cleared this cycle“, nach eigener oder fremder Räumung;
- die tägliche Wiederholung trotz Drei-Tage-Zyklus (C30-17).

Die heutige Annotation in `guild.js:541-546` wird zur Erklärzeile auf der Brettkarte: „Mossback, Ebene 1: in diesem Zyklus geräumt (Grey Pennants), erneuert sich Tag 10, 09:00“.

**Geräumt, während das Angebot aushängt:** Das Angebot geht sofort mit Grund `unerfuellbar` vom Brett, eine Reserve rückt nach. Das widerspricht ENT-344 (DQ1-B „bis Tagesablauf“) und braucht eine neue Entscheidung (§6.3).

**Erneuert sich die Ebene während des Tages,** erscheint beim nächsten Lesen ein Nachaushang. Höchstens eine Räumung gilt je Brett.

**Angenommen:** Mit der Annahme trägt das Gildenbuch der Halle die Ebene für den Vertragsinhaber ein, die **Vorrangfrist**. Sie dauert 24 Spielstunden ab Annahme und verlängert sich, solange er auf der Ebene steht. In dieser Zeit lassen die simulierten Gesellschaften die Slots dieser Instanz aus (Filter in `partyEvents`). Das ist in der Welt plausibel: Mossback steht ohnehin im Gildenbuch von Ashbridge, Glimmerdeep verlangt Gildenzugang. Es verhindert den Fall U24, in dem der Vertrag bezahlt wurde, aber 300 XP und die Beute verloren gingen.

Nach Ablauf der Frist gilt ENT-344 unverändert: Fremde räumen wirklich, der Vertrag bleibt, er räumt die erneuerte Instanz selbst. Kanon §7 („keine privaten MMO-Instanzen“) bleibt gewahrt, weil die Frist kurz ist, nur gildenregistrierte Gesellschaften bindet und nur eine Ebene betrifft.

**Kredit:** ENT-350 bleibt unverändert. Die erste eigene Räumung nach der Annahme schreibt `q.clear_credit` (`creditContracts`, `living.js:296`). Der Kredit bleibt dauerhaft und fällt nur mit der Revision dieser Räumung. Hat er die Instanz vor der Annahme selbst geräumt, wird sie gar nicht erst angeboten (Bedingung 2). Den Fall „Kredit vor dem Vertrag“ gibt es also nicht mehr.

**Knappheit:** Räumbare F-Ziele gibt es nur bei Ashbridge, Glassmere und Alderwatch (R6 §10). Hauptstädte bekommen deshalb statt R ein zweites K oder eine **Einmalstätte** (§3.9, §4.5): eine besetzte Ruine mit autorierten Slots und ohne Reset, abgerechnet mit demselben Clear-Code. Organisch erzählte echte Dungeons (`dungeon.js:110`, `living.js:187`, ENT-483) werden räumungsfähig, sobald die Gilde sie kennt.

### 2.7 Erneuerung, Aushangdauer, Rotation, Wiederholung

- **Rollierendes Brett:** Jedes Angebot hat eine eigene Aushangdauer: Jagd 3 Tage, Räumung bis zur Räumung oder 2 Tage, Rettung 1 Tag, Wache bis 6 Stunden vor Fensterbeginn, Untersuchung 4 Tage, Bergung 3 Tage, selten 2 Tage. Am Tageswechsel fällt Abgelaufenes ab (`expired`), und der Planer füllt bis zur Zielgröße auf. Das Brett lebt, statt jeden Morgen komplett neu zu sein. Die Annahmeprüfung „heute gelistet“ (`listedToday`) wird zu „gelistet und nicht abgelaufen“.
- **Ablauf mit Weltfolge:** Eine abgelaufene Rettung ist kein stilles `expired`. Die Engine bucht einen Weltfakt, zum Beispiel „Reedcross hat selbst gesucht; zwei kamen nicht zurück“. Folgerahmen können ihn aufgreifen. Das ist kein Mitleidsmechanismus (ENT-161) und keine Erzählerfindung.
- **Wiederholungssperre in der Engine, nicht im Prompt:** Ein Rahmen ist je Halle nach Abschluss oder Ablauf 5 Tage gesperrt. Eine Zielidentität ist gesperrt, bis ein Weltgrund sie wieder öffnet, etwa eine Lage-Phase oder eine neue Population. Belegt ist: Der Prompthinweis P31 hat die Wiederholung nicht verhindert („Goblins Mill Ford“, U30).
- **Same-day-Stabilität:** Ein Angebot verschwindet nur noch aus zwei Gründen: Es läuft ab, oder sein Nachweis fällt durch. Beide Fälle zeigt die Brettkarte mit Grund.

### 2.8 Seltenheit

Seltene Rahmen (Fach S) hängen am Weltbestand und nicht an einem Würfel pro Brett. Das empfiehlt auch FP-G: Fensterseltenheit ist farmbar (Faktor 4,5–5,1), Weltanker sind es nicht (0,13–0,17). Mögliche Auslöser:
- eine erreichte Lage-Phase (§2.9);
- ein Eliteindividuum aus dem Inhalt (G-M2);
- ein periodisches Naturereignis aus dem Kalender, etwa die Singnacht der Ader (§3.10), die zwei Fluten Valedorns oder der Zug der Kronenhirsche.

Liegt ein Auslöser vor, erscheint der Rahmen pro Tag mit der Chance 1/3 aus `fmix32`. In einer Region erscheint höchstens ein S-Rahmen in 7 Tagen. Nur S darf den Typ `major` tragen; das schließt die heutige Lücke, dass `major` auf Jagden nicht geprüft wird (R1, Überraschung 6). Eine Sach- oder Zugangsbelohnung kommt nur aus dem Inhalt (FP-G §2.4, ENT-115 ≤ fine).

### 2.9 Regionale Prägung und Unterschiede zwischen Kampagnen

Jede Halle hat eine **Saattafel**: Rahmen, die mit Atlasnamen ihrer Landschaft verschlagwortet sind (Teilgebiete, Fundstellen, Ruinen, Jagdgebiete), dazu Auftraggeber aus den Atlas-Anschriften und ein kulturelles Motiv. Der Compiler legt Orte als Engine-Orte mit dem **exakten Atlasnamen** an. Die vorhandene Namensbindung (`projection.js:113-116`) setzt die Marker dann genau, statt „Lage nicht kartiert“ an den Rand. Nebenbei ist das ein Zuverlässigkeitsgewinn gegen C3 (ähnliche Ortsnamen, U23 „verge“).

| Reich | Hallen (Engine) | Motiv | typische Gestalt |
|---|---|---|---|
| Valedorn | Alderwatch, Crownheart | zwei Fluten, Pilger am Grey Cross, Heilerorden, Kronvogtei, Obst und Mühlen | Geleit, Bergung, Furtwache |
| Caelreth | Glassmere, Asterhall | Rat der Siegel, Recht des unfertigen Spiegels, Linsenschnitt, lizenzierte Zeugen | Untersuchung, magisches Ereignis |
| Duskreach | Ashbridge, Blackgate | Grenzjagd, Gastrecht der Moore, Witwenanteile, Vertragshof, Lost Company | Jagd, Rettung, Ruine, Eidbrecher |
| Dominion | keine (ENT-212) | Quelleneid, Marktfrieden, Second Bowl | nur Grenzrahmen an Blackgate und Crownheart (Eidmarktstraße → Oath Stair) mit Dominion-Auftraggebern |
| Court | keine | Dämmerpakte, „Hände frei in der Dämmerung“ | Gäste des Court in Glassmere- oder Asterhall-Rahmen, Sitten als WORT-Bedingung |
| Rimewall, Saltgrass | keine Engine-Reiche | – | keine Rahmen, bis die Engine diese Gebiete kennt (ehrliche Lücke, R6 §9) |

Kampagnen unterscheiden sich auf vier Ebenen:
1. **Saat:** andere Rahmen, Stufen und Orte.
2. **Versiegelte Wahrheiten:** Die Ursache in Spill House und die Zahl der Überlebenden im Long Fen werden je Kampagne gezogen.
3. **Lagen:** Das sind regionale Stränge `lage {id, region, phase}`. Sie rücken **nur** durch Vertragsergebnisse (Weg-ID) oder Ablauffolgen vor und ändern nur, welche Rahmen verfügbar sind und wie wahrscheinlich. Beispiel Long Fen: Flößer gerettet → Eierdiebe → Pakt der Alten Mutter.
4. **Folgeanliegen aus dem Weltgedächtnis** (ENT-82): Höchstens ein Rahmen je Brett darf eine Person oder einen Faden aus der D-Schicht als Auftraggeber nehmen. So bekommen die „verpufften“ NPC-Bitten aus C11 einen Kanal, ohne Privatquest zu werden (ENT-06).

### 2.10 Modellaufrufe und Latenz

| | heute | D5 |
|---|---|---|
| Brett erzeugen | 1–2 Aufrufe, 3,5–4,7k Eingabe- und ca. 1k Ausgabetoken, 55 s typisch, bis 197 s | 0 Aufrufe, Millisekunden |
| Brett lesen | Erzählzug | Erzählzug; der Narrator bekommt die kompilierten Kartentexte („vorlesen, nichts hinzuerfinden“) |
| Annahme, Abgabe | Erzählzug oder lokale Gildenroutine (`guild_routine.js`) | unverändert; lokal empfohlen |
| Pro Zug mit aktivem Vertrag | `CONTRACT_V2_RULES` + Ziele | +30–60 Token Bühne nur im Auftrittszug, ca. 40–80 Token Vertragsbrief, +20–40 Token Entscheidungszeile für den Planner nur bei offenem Knoten |

Optional, und abgeraten: Wer LLM-Varianten von Aushangtexten will, kann sie als Hintergrundjob erzeugen. Das Ergebnis wird erst in der nächsten Befehlsphase als Reserve gebucht und muss den Compiler passieren. Es blockiert nie.

### 2.11 Zwei Beispielbretter

**Brett A: Ashbridge, Novize, Tag 1 (Kampagnenstart, Alaric L1)**

| # | Fach | Aushang | Stufe · Typ | Lohn | XP | Nachweis |
|---|---|---|---|---|---|---|
| 1 | K · Einstieg | Die Krähen von Marl Watch (§3.1) | 3 · gering | 45 G | 340 | 2 Einzeltiere reserviert |
| 2 | R | Mossback Warrens, Ebene 1 räumen | 5 · standard (heutige Referenz, ENT-169 offen) | 110 G | 750 | Instanz frei, Dungeon statisch |
| 3 | K | Drei Keiler in den Burnt Orchards | 6 · standard | 150 G | 900 | Population Ashbridge March/Keiler [4–7] |
| 4 | F · Ruine | Feuer in den White Kilns (§3.9) | 10 · gefährlich | 320 G | 2 250 | Einmalstätte reserviert |
| 5 | F · Rettung | Der Pechbrenner von Blue Pitch | 4 · standard | 90 G | 600 | Person reserviert, Frist 1 Tag |
| R | Reserve | Otter im Whitewheel-Graben | 2 · gering | 35 G | 225 | – |

Das Brett streut von L3 bis L10, ohne Alaric zu kennen. Zwei Angebote sind „deutlich über deiner Stufe“, und genau das ist gewollt.

**Brett B: Alderwatch, Novize, Tag 9.** Die Grey Pennants haben Old Crown, Ebene 1, gestern geräumt.

| # | Fach | Aushang | Stufe · Typ | Lohn | XP |
|---|---|---|---|---|---|
| 1 | K | Laubwölfe unter der Kronpresse (§3.2) | 6 · standard | 150 G | 900 |
| 2 | K | Zwei Keiler in den Sunken Veils (Westmoor) | 9 · standard | 240 G | 1 350 |
| 3 | F · Geleit | Die Glocke für Crownheart (§3.5) | 5 · standard | 120 G | 750 |
| 4 | F · Bergung | Die weitergereichte Last (§3.8) | 4 · standard | 90 G | 600 |
| 5 | F · Wache | Die Furtglocke an der Glockenfurt | 7 · standard | 170 G | 1 050 |

Fußzeile: „Old Crown Catacombs, Ebene 1: in diesem Zyklus geräumt (Grey Pennants). Erneuert sich Tag 10, 09:00. Dann hängt hier ein Räumungsaushang.“ Der Platz R ging an K.

---

## 3. Abenteuerkatalog

### 3.0 Leseschlüssel

**Zeichen:**
- **[O]** ORT, **[A]** AUSGANG, **[S]** SACHE, **[W]** WORT.
- ✦ Bühnenauftritt (die Engine erzeugt die Identität in der Befehlsphase).
- ⊘ Unmöglichkeit.

**Lohn und XP:** XP folgen `questXp = round(L×15×Typ)×5`. Der Lohn folgt den F-Richtwerten (L1–3: 30–80, L4–7: 90–180, L8–11: 200–350, L12–14: 350–600 Gold). Die Teilstufe zahlt 50 % von Geld und XP, abgerundet.

**Aufbau jedes Abenteuers:** Am Ende stehen mindestens drei **Angriffsfälle**. Das sind realistische Wege, auf denen die Erzählung, der Spieler oder die Welt das Abenteuer mechanisch brechen könnte, jeweils mit der Antwort des Kerns darauf.

### 3.1 Die Krähen von Marl Watch · *Einstieg, Kampf*

**Ort:** Duskreach, Ashbridge March, Teilgebiet Miller's Run (Gefahrengrad 2), Fundstelle Marl Watch („Leerer Turm am Eisenweg“). **Halle:** Ashbridge. **Auftraggeber:** Crown Toll (Atlas-Anschrift).

> **Aushang.** *Kupfer für einen Turm. Zwei Horstkrähen, groß wie Hütehunde, haben im leeren Wachturm Marl Watch am Eisenweg gebaut und stoßen auf Fuhrleute herab. Die Zollschreiber wollen den Turm vor dem Markttag zurück. Vertreiben genügt, wenn sie nicht wiederkommen. — Crown Toll, Ashbridge*

- **Ausgangslage:** Ein Krähenpaar aus den Felsbändern von Mossback Rise ist ins Flachland gezogen. Der Rahmen ist Einstiegsvorlage nach §2.5: Greifvogel-Bauplan, L2 und L3, Stufensumme 5.
- **Ziel:** Beide Tiere sind beendet, durch Tod oder Flucht.
- **Verlauf:**
  1. Ankunft an Marl Watch [O]. ✦ Das Paar erscheint im Turm, die Begegnung wird angeboten.
  2. Kampf oder Vertreiben [A].
- **Lösungswege:**
  1. Beide Tiere töten.
  2. Ein Tier verletzen, bis es flieht. Die Engine-Flucht (`escaped`) zählt als „vertrieben“.
  3. Den Turm von unten ausräuchern. Mechanisch ist das eine normale Kampfaktion; flieht ein Tier, ist der Weg erfüllt.
- **Belohnung:** 45 Gold, 340 XP (L3 gering). Teilstufe: ein Tier beendet, 22 Gold und 170 XP.
- **Länge, Schwierigkeit:** kurz (2–4 Züge), leicht.

**Mechanische Erfüllung**

| Stufe | Prüffrage | Engine-Tatsache | Bühne |
|---|---|---|---|
| 1 | Tor [O] | `scene.moved` nach `site:marl_watch` (`bookArrival`) | ✦ `being.q.<id>.hahn` (L3), `being.q.<id>.henne` (L2) |
| 2 | [A] je Tier, Ausgang ∈ {getötet, geflohen} | Todesfakt mit `source.kind:'engine'` und Encounter oder `escaped`; `end_marks` > Aktivierungsmarke | – |

Perf-Schlüssel: `end:<being>`. Exklusivschlüssel: `being:<id>`.

**Angriffsfälle**

| Fall | Was passiert | Antwort des Kerns |
|---|---|---|
| Dublette | Der Narrator lässt „ein drittes Tier“ kreisen, der Extractor meldet `creature.new`. | Namen binden nie (Bühnengesetz B6). Das dritte Tier ist Szene und kann bekämpft werden, zählt aber nicht. Korrekturzeile: „Auftrag: zwei Tiere (Engine).“ Die Karte zeigt genau zwei Kästchen. |
| Erzählte Flucht | „Die Krähen flüchten kreischend“, ohne Engine-Flucht. | Ankerschutz B5: Das Delta wird verworfen (`anchor_protected`), die Begegnung bleibt offen. Das ist C1 in neuer Form, mit demselben Schutz wie `finishReady` (`world.js:3498`). |
| Swipe nach dem Auftritt | Der Spieler swipt die Erzählung der Ankunft. | Der Auftritt steht im Spielerdatensatz (Befehlsphase) und bleibt. Der Narrator erzählt ihn neu, mit denselben IDs (`runtime.js:1159-1163`). Wird die GO-Nachricht editiert, verschwindet der Auftritt. Beim nächsten Erreichen entsteht dieselbe ID, also keine Waise. |
| Falscher Ort | Der Kampf findet auf dem Eisenweg statt, weil die Krähen dort angreifen. | AUSGANG eines Einzelankers ist ortsfrei. Der Fehler aus C2 (Kill außerhalb des Gebiets) kann nicht auftreten. |

### 3.2 Laubwölfe unter der Kronpresse · *Jagd mit Leittier*

**Ort:** Valedorn, Alder Vale (Leitfauna „Laubwölfe und Schleime“), Bell Vale, Fundstelle The Low Press („Fallobst der Krone“). **Halle:** Alderwatch. Das passt zu deren Druck „wolves in the alder marshes“.

> **Aushang.** *Die Kronpresse steht still. Ein Rudel Laubwölfe frisst am Fallobst und hat einen Pressknecht gebissen. Die Krone zahlt für vier Wölfe aus dem Rudel und für die graue Leitwölfin, ob sie fällt oder das Tal verlässt. Die Pressmeisterin bittet: kein Feuer im Obstgarten. — Kronvogt der Low Press*

- **Ausgangslage:** Population `alder_vale/wolf [4–7]`. Dazu kommt ein reservierter Einzelanker, die Leitwölfin: Elite-Wolf L7, etwa 88 HP und 24 ATK.
- **Ziel:** Vier Rudelwölfe sind getötet, und die Leitwölfin ist beendet (getötet oder geflohen).
- **Verlauf:**
  1. Jagdsuchen im Bell Vale [A, Zählung]. Die Engine findet Einzeltiere oder Gruppen (`quarry.js` `findIndividual`, ENT-458).
  2. ✦ Die Leitwölfin erscheint, sobald zwei Rudelwölfe tot sind und Alaric an der Low Press sucht. Alternativ erscheint sie bei einer gelungenen Suche nach ihrem Bau. Das sind zwei Schlüssel gegen ein Festsitzen.
  3. Duell oder Vertreiben [A].
- **Lösungswege:**
  1. offene Jagd;
  2. Ansitz am Fallobsthaufen bei Nacht;
  3. die Leitwölfin mit Lärm und Fackeln aus dem Tal treiben (Flucht zählt). Wer dabei Feuer im Obstgarten legt, verliert in der Erzählung Ansehen, nicht mechanisch.
- **Belohnung:** 150 Gold, 900 XP (L6 standard). Teilstufe „Rudel gelichtet“ (vier Wölfe ohne Leitwölfin): 75 Gold, 450 XP.
- **Länge, Schwierigkeit:** mittel (6–12 Züge). Die Leitwölfin ist für L6 gefährlich.

**Mechanische Erfüllung:** Der Zielteil [A] Zählung nutzt unverändert `huntWhyNot` und `huntAllocation` (`guild.js:368/428`). Der Teil [A] Einzelanker ist neu und hat den Perf-Schlüssel `end:being.q.<id>.leitwoelfin`.

**Zuteilung nach ENT-79** („spezifisch vor allgemein“): Das Ende der Leitwölfin gilt nur für ihren Einzelanker und wird nie als fünfter Wolf gezählt.

**Angriffsfälle**

| Fall | Was passiert | Antwort |
|---|---|---|
| Vorzeitige „graue Wölfin“ | In einem Zufallskampf erzählt der Narrator „eine graue Wölfin“. | Das ist nicht der Anker (B6). Mit Wolf-Bauplan im Gebiet zählt sie als Rudelwolf, das ist die bewusste Ausnahme „Art (a)“. Korrekturzeile: „Die Leitwölfin (Engine) ist noch nicht erschienen.“ |
| Kill außerhalb | Ein Wolf wird bis nach Pippin Banks gejagt. | Das Jagdgebiet ist die *Landschaft* Alder Vale mit Bell Vale und Pippin Banks, nicht ein erfundener Flurname. Die Karte warnt, wenn ein Kill außerhalb liegt („Gebiet (b)“). |
| Zweiter Wolfsvertrag | Alaric hält schon „Wölfe im Erlenmoor“ auf derselben Population. | Der Nachweis verbietet zwei Zählverträge auf einer Population. Der Planer hätte nur einen Einzelanker-Rahmen ausgehängt. Das bleibt die Kanonregel ohne überlappende Zählungen. |
| Swipe nach der Flucht | Die Flucht der Leitwölfin wird weggeswipt. | Kampfrunden sind Befehlsphase, die Flucht bleibt. Nur ein Edit des Angriffsbefehls nimmt sie zurück, zusammen mit allem, was folgte (`revisions.js`). |

### 3.3 Der Eidbrecher von Hollow Beacon · *benannter Gegner, Gefangener, Grenzrecht*

**Ort:** Duskreach, Blackstep (politischer Raum Ostforts, Leitfauna Felsvipern), Teilgebiet Empty Signal (Gefahrengrad 3), Ruine Hollow Beacon an der Fortstraße. **Halle:** Blackgate. **Auftraggeber:** Contract Court (Atlas-Anschrift); Gegenspieler ist ein Gesandter des Dominion-Marktfriedens. **Rechtsgrund:** ENT-212. Es ist ein Auftrag gegen eine konkrete Tat auf menschlichem Gebiet, keine Artenjagd.

> **Aushang.** *Gesucht: Hallam Voss, Feldwebel der Zweiten Garnison, eidbrüchig. Mit vier Leuten hat er eine Glaskarawane aus dem Dominion überfallen und hält das Hohle Leuchtfeuer auf der Blackstep-Höhe. Tot genügt der Garnison. Der Vertragshof zahlt mehr, wenn er lebend vor ihm steht. Der Gesandte des Marktfriedens fordert ihn für den Eidstein. — Contract Court, Blackgate*

- **Ausgangslage:** Voss ist ein Personenanker (NPC-Art, sapient, L9). Er führt eine Gruppe aus vier Banditen (Vorlage `bandit`, L6). In der Ruine liegen Teile der Glasladung.
- **Ziel und Lösungswege** (drei volle Wege mit je eigenem Lohn, §4.1 „Lohn je Weg“):
  - **W1 Garnisonsrecht:** Voss ist tot, durch einen Engine-Kampf mit Alarics Beteiligung. 220 Gold.
  - **W2 Vertragshof:** Voss hat sich ergeben. Alaric nimmt ihn als Gefangenen mit und erreicht mit ihm den Contract Court in Blackgate. 340 Gold.
  - **W3 Eidstein:** Voss hat sich ergeben, und Alaric erreicht mit ihm den Eidstein an der Fortstraße. Das ist ein organischer Ort unter Blackstep, nach ENT-483/484 zulässig. 300 Gold und ein Weltfakt: Gunst des Marktfriedens. Der Gesandte wird zum wiederkehrenden Auftraggeber für Grenzrahmen.
- **Verlauf:**
  1. [O] Ankunft am Hollow Beacon. ✦ Voss und seine vier Leute erscheinen.
  2. [W] Voss bietet von sich aus einen Handel an, Knoten „Das Glas“: (a) ablehnen; (b) annehmen: Voss zieht über die Grenze ab, Alaric bekommt eine Kiste Dominion-Glas (✦ Sache, Wert aus dem Inhalt, höchstens „fine“).
  3. [A] Kampf. Voss kapituliert nach der Engine-KI (`npcDecide` → `surrender`, `combat.js:1333-1341`). Die Schwelle legt der Rahmen fest, etwa 35 % HP und zwei gefallene Gefolgsleute.
  4. [O mit Gefangenem] Überführung.
- **Folge von (b):** Alle drei Wege werden unmöglich, und der Vertrag scheitert ehrlich. Das ist eine echte dunkle Wahl.
- **Belohnung:** wie oben, je 2 025 XP (L9 gefährlich). Keine Teilstufe.
- **Länge, Schwierigkeit:** mittel bis lang. Die Überführung nach Blackgate kostet einen Reisetag.

**Mechanische Erfüllung:** Gefangener = Schützling mit Rolle `captive` (neu, §4.5). Er folgt bei Engine-Moves (`entryCompany`, `living.js:682`; heute schon „an escort's charge“). Er flieht nur durch ein Engine-Ereignis. W2 und W3 sind [O mit Schützling]-Latches. Sie lesen am Moveereignis `companyAt` (`world.js:391-432`). Perf-Schlüssel: `end:person.q.<id>.voss`, `bring:person.q.<id>.voss:<ort>`, `word:<q>:glas`.

**Angriffsfälle**

| Fall | Was passiert | Antwort |
|---|---|---|
| Erzählter Tod | In der Kapitulationsszene schreibt der Narrator: „Ein Bolzen seiner eigenen Leute trifft ihn.“ | Ankerschutz B5. Nur ein Engine-Kampf beendet Voss. Trifft ihn im Engine-Kampf tatsächlich ein Gefolgsmann (`group_combat`), endet er mit Ursache „fremd“. W1 ist dann erfüllt (Alaric war beteiligt), W2 und W3 sind ⊘. Die Karte nennt den Grund. |
| Flucht unterwegs | Der Narrator lässt Voss nachts entwischen. | Verworfen. Ein Fluchtversuch ist nur als autorierte Bühne möglich (Engine-Wurf bei Rast im Freien). Gelingt er, flieht Voss mit derselben ID und kann wieder gefangen werden. |
| Falsche Halle | Alaric bringt Voss in die Halle von Ashbridge. | W2 verlangt den gebundenen Ort `loc.blackgate.contract_court`, angelegt mit dem Atlasnamen. Der Schreiber sagt: „Der Vertragshof sitzt in Blackgate.“ Die *Abgabe* (Bericht und Lohn) geht danach an jeder etablierten Halle. |
| Swipe nach der Kapitulation | Kapitulation und Gefangennahme werden weggeswipt. | Beides sind Engine- bzw. Spielerbefehle im Spielerdatensatz und bleiben. |
| Wahl rückgängig | Nach (b) editiert Alaric seine Nachricht. | Der Edit entfernt `quest.choose` und alles Spätere. Der Knoten ist wieder offen. So arbeitet die Revisionslogik heute schon; ein Exploit ist das nicht, weil auch das Glas verschwindet. |

### 3.4 Sechs Flößer, ein Floß · *Rettung*

**Ort:** Duskreach, Long Fen (Gastrecht der Moore, Leitfauna Schnappschildkröten). Teilgebiete: Crossed Reeds (Grad 2) mit dem Dorf Reedcross und den Fundstellen Half Oar („Unterschlupf der Flößer“) und Long Sleep („Mückenfreies Nachtlager“); Jawgrass (Grad 4) mit dem Jagdgebiet Snappers Reach („Bisskerben an den Stämmen“). **Halle:** Blackgate, über Jägersteg und Binsenweg. **Auftraggeber:** Witwenkasse der Jagdhäuser.

> **Aushang.** *Sechs Flößer aus Reedcross sind vor drei Tagen mit Torf ins Long Fen hinaus. Zurück kam nur das Floß, in zwei Teile gebissen. Die Witwenkasse zahlt für jeden, den ihr lebend heimbringt. Der Fährmann am Half Oar weiß, wo sie rasten wollten. Eilt: Morgen sucht Reedcross selbst. — Gastmeister von Reedcross, durch die Halle in Blackgate*

- **Ausgangslage:** Bei der Veröffentlichung wird versiegelt gezogen: drei Flößer leben in Long Sleep, Tam Holt liegt verletzt in Snappers Reach, zwei sind tot. Die Verteilung ist je Kampagne anders. Der Narrator kennt sie nicht.
- **Ziel:** Alle Lebenden lebend nach Reedcross bringen.
- **Verlauf:**
  1. [O] Half Oar. ✦ Der Fährmann erscheint und nennt Long Sleep; der Ort wird bekannt.
  2. [O] Long Sleep. ✦ Drei Flößer erscheinen und erzählen von Tam; Snappers Reach wird bekannt.
  3. [O] Snappers Reach. ✦ Tam erscheint, dazu die Alte Mutter (Schnappschildkröte, Panzerbestie L7). *Sonderregel:* Kommt Alaric nach 20 Uhr, schläft sie. Dann gibt es keine Begegnung, außer er greift an.
  4. [O mit Schützlingen] Reedcross.
- **Lösungswege:**
  1. tagsüber an der Schildkröte vorbeikämpfen;
  2. die Nacht abwarten (Fenster);
  3. erst die drei heimbringen, dann mit Hilfe zurückkehren (Wartemodus `ward.wait`).
- **Belohnung:** 170 Gold, 1 575 XP (L7 gefährlich). Teilstufe „mindestens drei daheim“: 85 Gold, 787 XP.
- **Frist:** Tams Überleben ist ein Fenster von 2 Tagen ab seinem Auftritt. Danach bucht die Engine seinen Tod abseits der Szene. Der volle Weg wird ⊘, die Teilstufe bleibt.
- **Länge, Schwierigkeit:** lang (10–20 Züge), Gefahr im Grad-4-Gebiet.

**Mechanische Erfüllung:** Tore 1–3 sind [O]-Latches; jedes Tor macht den nächsten Ort bekannt (`place known` durch Engine-Bericht). Die Schützlinge sind Personenanker; `ward.take` setzt die Rolle `ward` (neu). Ziel: [O mit {Flößer₁₋₃, Tam}] bei der Ankunft in `loc.reedcross`. Den Ort legt der Compiler mit dem Atlasnamen an, die Karte zeigt ihn genau. Teilstufe: [O mit {Flößer₁₋₃}]. Perf-Schlüssel: `bring:<person>:loc.reedcross` je Person. Der Weg ist erfüllt, wenn alle Schlüssel des Weges vorliegen. Die Heimkehr darf auch in zwei Etappen geschehen.

**Angriffsfälle**

| Fall | Was passiert | Antwort |
|---|---|---|
| Erfundener Überlebender | „Bren lebt noch!“, obwohl Bren versiegelt tot ist. | Die Erzählung ändert keine versiegelte Wahrheit. Bren kann keinen Schützlingsstatus bekommen, weil `ward.take` nur Anker kennt. Korrekturzeile: „Überlebende (Engine): Ash, Fenn, Oda, Tam.“ Der Narrator darf Bren nur als Erinnerung erzählen. |
| Schützling im Kampf getötet | Die Alte Mutter greift Oda an (`group_combat` zielt auf Schützlinge). | Engine-Tod. Der volle Weg wird ⊘, die Teilstufe hängt an „mindestens drei“ und bleibt erreichbar. Die Karte zeigt: „Unerfüllbar: Oda ist tot (Kampf, Tag 3).“ |
| Erzählte Trennung | „Die Flößer gehen allein voraus nach Reedcross.“ | Der Modus eines Schützlings ändert sich nur per Befehl. Verworfen mit Korrekturzeile. Der Latch liest die Engine-Gesellschaft am Moveereignis, nicht die Prosa. |
| Abgabe vor der Heimkehr | Alaric meldet in Blackgate „gerettet“. | Das Ziel ist nicht eingerastet, die Abgabe wird abgelehnt. Die Karte zeigt: „Offen: Heimbringen nach Reedcross.“ |
| Swipe nach `ward.take` | Die Mitnahme wird weggeswipt. | `ward.take` ist ein Spielerbefehl und bleibt. Ein Edit nimmt ihn zurück. |

### 3.5 Die Glocke für Crownheart · *Geleit mit Hinterhalt und Wahl*

**Ort:** Valedorn. Von Alderwatch nach Crownheart über die Kronstraße; laut Atlas liegen die beiden als Nachbarhalte daran. Bell Vale ist der Ort der Glocken, die braune Alderflut der Anlass. **Halle:** Alderwatch („Aufträge am Mühlenarm“).

> **Aushang.** *Geleit gesucht. Schwester Idony vom Heilerorden bringt die kleine Totenglocke aus Bell Vale in den Tempelhof von Crownheart. Seit der braunen Flut lauern Hungrige an der Kronstraße. Die Glocke darf den Boden nicht berühren. Lohn bei Ankunft, der Orden bürgt. — Halle von Alderwatch*

- **Ausgangslage:**
  - ✦ Mit der Annahme erscheint Idony als Personenanker in der Halle. Sie ist Schützling und erklärt ihre Zustimmung im Rahmen.
  - ✦ Die Glocke ist ein Sachanker und liegt in Idonys Hand.
  - Der Compiler schreibt `Route: Alderwatch → Crownheart via Kronstraße` in die Vertragsdetails. Damit zeichnet der Atlas die Eskortenlinie, nach der vorhandenen Regel `projection.js:38-58`. Es wäre der erste echte Erzeuger dieses Formats.
- **Verlauf:**
  1. [O mit Idony] Aufbruch.
  2. ✦ Hinterhalt beim ersten Reisemove, der die Hälfte der Strecke überschreitet: drei hungrige Flutflüchtlinge (NPC, L4–5). Daran hängt der Entscheidungsknoten [W] „Hinterhalt“:
     - (a) kämpfen: Begegnung mit den Ausgängen getötet, geflohen oder ergeben;
     - (b) 20 Gold geben: Vorbedingung `coin ≥ 20`, die Engine bucht die Übergabe, und die drei ziehen ab;
     - (c) Idony bietet Speisung im Tempel an: Die drei werden zusätzliche Schützlinge, bei Ankunft wird ein Weltfakt „Speisung“ gebucht, und eine Lage öffnet „Die Hungrigen der Kronstraße“.
  3. [O mit Idony, mit Glocke] Tempelhof Crownheart.
- **Belohnung:** 120 Gold, 750 XP (L5 standard). Teilstufe „Idony ohne Glocke“: 60 Gold, 375 XP.
- **Länge, Schwierigkeit:** mittel; je nach Wahl friedlich oder ein Gruppenkampf.

**Mechanische Erfüllung:** Ziel ist [O mit {Idony}, mit Sache {Glocke}] bei der Ankunft im Tempelhof. Die Sache darf bei Idony oder bei Alaric sein. Fällt die Glocke im Kampf als Beute an einen Geflohenen, kann Alaric sie zurückholen; es ist dieselbe ID. Perf-Schlüssel: `bring:person.q.<id>.idony:loc.crownheart.tempelhof`, `word:<q>:hinterhalt`.

**Angriffsfälle**

| Fall | Was passiert | Antwort |
|---|---|---|
| Hinterhalt in der Antwortphase | Der Narrator erzählt selbst einen Überfall. | Einphasen-Regel B2: Gezählt wird nur der Bühnenhinterhalt. Er steht im Zugblock des Reisemoves, deshalb kann der Narrator ihn nicht übersehen. Ein erzählter Zusatzüberfall ist Szene; erzeugt er Feinde, sind sie gewöhnliche Begegnungen. |
| Ohne Schützling los | Alaric reist ohne `ward.take` ab. | Die Ankunft in Crownheart rastet nicht ein. Die Karte zeigt: „Schützling fehlt: Idony wartet in der Halle von Alderwatch.“ Kein Festsitzen, er kann zurück. |
| Option ohne Deckung | (b) gewählt, aber nur 10 Gold im Beutel. | Die Vorbedingung schlägt fehl. Die Option ist im Zugblock und in der Entscheidungskarte ausgegraut, der Planner kann sie nicht buchen. |
| Glocke verschenkt | „Ich gebe den Bettlern die Glocke.“ | GIVE ist ein Engine-Befehl, der Halter wechselt. Die Glocke ist nicht „endgültig fort“, also kein ⊘. Die Karte zeigt: „Die Glocke ist bei: Flüchtling Aske.“ |

### 3.6 Wachnacht am White Clutch · *Wache, Folgeauftrag*

**Ort:** Duskreach, Long Fen, Teilgebiet Crossed Reeds, Fundstelle White Clutch („Bewachte Schildkröteneier“). **Auslöser:** Lage „Long Fen“, Phase 2, nach Abschluss von §3.4; die geretteten Flößer haben Eierdiebe gesehen. **Halle:** Blackgate.

> **Aushang.** *Gastrecht gilt auch für Schildkröten. Reedcross bittet um eine Wache am White Clutch in der Neumondnacht: Eierdiebe aus der Stadt sind im Ried gesehen worden. Das Gelege bleibt, wo es ist, und die Alte Mutter bleibt am Leben. — Gastmeister von Reedcross*

- **Ausgangslage:**
  - Das Fenster ist versiegelt: Neumondnacht, Tag d+2, 20–04 Uhr, als absolute Spielminuten.
  - ✦ Das Gelege ist ein Sachanker, ortsgebunden.
  - ✦ Bei der Annahme bekommt Alaric vom Gastmeister das Gastrechtzeichen (Sachanker).
- **Verlauf:**
  1. [O] White Clutch vor oder im Fenster.
  2. ✦ Bei der ersten Befehlsphase mit Uhr ≥ Fensterbeginn und Alaric am Ort erscheinen drei Eierdiebe (NPC, L5–6) mit Kahn. Eine Rast wird am Fensterbeginn geschnitten, über den vorhandenen PULSE-Rast-Schnitt (`pulse.js` `restCutFacts`).
  3. Abwehr.
- **Lösungswege:**
  1. **Kampf** [A]: alle Diebe beendet, egal wie.
  2. **Gastrecht** [W]: Option „Zeichen zeigen“. Vorbedingung: Alaric hält das Gastrechtzeichen. Die Diebe sind Vettern aus Reedcross und ziehen ab; die Engine bucht für sie „geflohen“.
  3. **Umbetten** [S]: Vor dem Fenster trägt Alaric das Gelege nach Half Oar. ✦ Das weckt die Alte Mutter; Kampf oder Flucht. Die Mutter darf nicht sterben.
- **Nebenbedingung:** [A] Alte Mutter ≠ getötet. Wird sie getötet, sind alle vollen Wege ⊘ und es bleibt die Teilstufe „Gelege gerettet, Pakt gebrochen“.
- **Belohnung:** 140 Gold, 900 XP (L6 standard). Teilstufe 70 Gold, 450 XP.

**Mechanische Erfüllung:** Volle Wege, ausgewertet bei Fensterende:
- W1: [S] Gelege unverbraucht am White Clutch ∧ [A] Diebe-Encounter aufgelöst ∧ Mutter lebt.
- W2: wie W1, aber statt der Diebe-Auflösung `word:<q>:gastrecht`.
- W3: [S] Gelege liegt in Half Oar ∧ Mutter lebt.

Ist Alaric während des ganzen Fensters abwesend, löst die Engine beim Fensterende abseits der Szene auf: Das Gelege wird verbraucht, alle Wege sind ⊘, der Vertrag scheitert ehrlich ohne Strafe.

**Angriffsfälle**

| Fall | Was passiert | Antwort |
|---|---|---|
| Durchgeschlafen | Alaric rastet über das ganze Fenster. | Der Auftritt hängt am ersten Befehlsschritt mit Uhr ≥ Fensterbeginn. Eine Rast über die Fenstergrenze wird geschnitten; der Mechanismus existiert seit PULSE-Paket C. Testfall Pflicht. |
| Erzählter Raub | „Zwei Eier verschwinden im Kahn.“ | Sachanker sind geschützt (B5). Verworfen, Korrekturzeile. |
| Helfer töten | Reedcrosser Wächter, nur erzählt, erschlagen die Diebe. | Das zählt nicht als Engine-Ende. Wird aber ein echter Engine-Kampf mit erzählten Verbündeten geführt, verlangt W1 nur „Encounter aufgelöst“, nicht „von Alaric getötet“. Wer tötet, ist egal, denn geschützt wird das Gelege. Das vermeidet den C2-Fall „Kill zählt nicht“. |
| Verspätet | Alaric kommt um 02 Uhr. | Das Fenster ist offen, der Auftritt erfolgt bei Ankunft: Die Diebe sind mitten im Graben. Kommt er erst um 05 Uhr, gilt die Auflösung abseits der Szene. Die Karte erklärt das Ergebnis. |

### 3.7 Der Pegel von Spill House · *Untersuchung mit versiegelter Wahrheit*

**Ort:** Caelreth, Spring Hills (Akademiebesitz), Teilgebiet Singing Banks (Grad 3). Fundstellen: Spill House („Blaue Mäntel am Pegel“) und False Moon („Schleime in Spiegelpfützen“); daneben der Singing Seam, ein Akademie-Dungeon mit verbotenem Zutritt. **Halle:** Glassmere, Druck: „students digging where they have no right“.

> **Aushang.** *Der Pegel am Spill House fällt jede Nacht um eine Handbreit, und den Fischern der Singing Banks fehlt das Wasser. Die Akademie spricht von Schleimen in den Spiegelpfützen, die Fischer von Studenten, die nachts graben. Die Gilde will eine begründete Antwort, keinen Verdacht. Bezahlt wird, wer recht behält. — Halle von Glassmere, Anfragen aus den Hügeln*

**Versiegelte Wahrheit**, je Kampagne aus drei gezogen:
- **G Grabung:** Studenten graben einen Abzugsgraben zum Singing Seam.
- **B Brut:** Eine Schleimbrut verstopft den Abfluss bei False Moon.
- **P Pegel:** Der Pegelwart der Blauen Mäntel verschiebt die Latte für einen Linsenhändler, der an eine Kristallbank will. Das greift das Caelreth-Motiv „umstrittene Linse“ auf.

**Befunde:** An drei Orten liegt je ein engine-verborgenes Merkmal, das zur Wahrheit passt. Die Pegellatte hat frische Kerben unter der Nullmarke oder ist unberührt. In den Spiegelpfützen liegen Schleimspuren oder verkrustete Ränder. Am Ufer gibt es einen frischen Graben oder einen alten, zugeschwemmten. Jede Wahrheit hat zwei positive Befunde und widerlegt die anderen. Gefunden wird nur durch eine Suche mit PER-Probe, so wie heute für engine-verborgene Dinge (ENT-446, `hiddenAtStake`).

- **Verlauf:**
  1. [O] bei beliebigen der drei Orte.
  2. Suchen. ✦ Befunde erscheinen als Bühnenzeilen und im Befundbuch der Karte.
  3. ✦ Je nach Wahrheit erscheint die Abhilfe: Bei G der grabende Student nachts am Graben (Personenanker). Bei B eine Brutmutter (Einzelanker Schleim, L6). Bei P das zweite Pegelbuch (Sachanker), auffindbar im Spill House oder beim Pegelwart.
  4. [W] Bericht an der Theke: „Ursache: Grabung, Brut oder Pegel“.
- **Ziel:** Voll heißt richtiger Bescheid und Abhilfe:
  - G: [O mit Student] vor den Proktor in Glassmere.
  - B: [A] Brutmutter beendet.
  - P: [S] Pegelbuch abgegeben.

  Teilstufe: richtiger Bescheid ohne Abhilfe. Ein falscher Bescheid lässt den Vertrag scheitern, ohne Strafe. Die Beschuldigten merken es sich (D-Fakt), und spätere Rahmen der Lage lesen das.
- **Lösungswege:** Spurensuche an allen drei Orten, oder gezielt Nachtwache am Ufer: Der Student erscheint auch ohne Befund, wenn G wahr ist. Dazu Abhilfe ohne Kampf (P, G) oder mit Kampf (B).
- **Belohnung:** 130 Gold, 750 XP (L5 standard). Teilstufe 65 Gold, 375 XP.

**Mechanische Erfüllung:** Der Knoten „Bericht“ öffnet sich nur in einer Gildenhalle, und zwar im Abgabeschritt. Planner oder HUD buchen `quest.choose {node:'bericht', option}`. Der Compiler prüft die Option gegen die versiegelte Wahrheit, und `goalState` (`objectives.js:100`) liest das Ergebnis. Wahrheit und Befunde liegen im Vertrag (Bühnengesetz B7). Der Narrator-Kontext enthält nur freigegebene Befunde.

**Angriffsfälle**

| Fall | Was passiert | Antwort |
|---|---|---|
| Narrator löst den Fall | „Kein Zweifel, es waren die Studenten!“ | Der Narrator kennt die Wahrheit nicht, solange keine Befunde vorliegen; er rät. Seine Aussage ist kein Befund. Das Befundbuch der Karte ist die einzige Quelle. Der Narrator-Brief sagt: „Erfinde keine Hinweise zur Ursache.“ Ein erfundener Spaten wird ein gewöhnliches Objekt ohne Befundstatus. |
| Neu würfeln durch Swipe | Die Suche ist misslungen, der Spieler swipt. | Die Probe steht im Spielerdatensatz und wird beim Swipe wiederverwendet. Ein Edit der Suchnachricht spielt sie mit gespeicherter Würfelposition (`rng_to`) neu. **Vor Umsetzung prüfen**, dass das wirklich dasselbe Ergebnis liefert. |
| Bescheid im Feld | Alaric sagt den Fischern: „Es sind die Schleime.“ | Das ist kein Gildenbescheid. Der Knoten existiert nur an der Theke. |
| Überlappung mit Jagd | Ist B wahr und hält Alaric eine Schleimjagd bei False Moon, würde dieselbe Tat zweimal zahlen. | Deshalb ist die Abhilfe bei B ein *Einzelanker* (Brutmutter), keine Zählung. Perf `end:<brutmutter>` gehört nur diesem Vertrag. |

### 3.8 Die weitergereichte Last · *Bergung (RECOVER 2) und Verhandlung*

**Ort:** Valedorn, Alder Vale. Grey Cross in Bell Vale („Pilger geben die Last weiter“); Pippin Banks (Grad 2, Heckenkobolde) mit der Fundstelle Stilt Mill („Erlenpfähle im feuchten Grund“); dazwischen Kronstraße und Pilgerweg. **Halle:** Alderwatch.

> **Aushang.** *Am Grey Cross geben Pilger ihre Last weiter, Hand zu Hand bis Abbotshorn. Die Reliquienlade der Schwestern von Bell Vale ist zwischen Grey Cross und Pippin nicht angekommen. Ein Pilger schwört, ein Heckenkobold habe sie ihm vom Rücken gesungen. Bringt die Lade zurück, so wie sie ist. — Wardein des Grey Cross, über die Halle von Alderwatch*

- **Ausgangslage:**
  - ✦ Nettelruf ist ein Heckenkobold und ein *Personenanker* (NPC-Art, sapient, nach der Lore der Kobolde als Händler und Dolmetscher). Das Ziel des Auftrags ist die Sache, nicht der Kobold; ENT-293 ist gewahrt.
  - ✦ Die Lade ist ein Sachanker und versiegelt; Halter ist Nettelruf.
  - Auftritt beider bei Ankunft an der Stilt Mill oder bei einer gelungenen Suche in Pippin Banks. Diese zweite Möglichkeit verlegt den Ort als bekannt.
- **Verlauf und Lösungswege:** Knoten [W] „Nettelruf“:
  - (a) **kaufen**: 30 Gold, Engine-Handel; die Lade wechselt den Halter. ENT-440 ist durch Identität erfüllt.
  - (b) **ersingen**: Nettelruf will ein Rätsellied hören. Das ist eine INT-Probe der Engine gegen eine feste Schwierigkeit (`checks.difficulty_scores`); bei Erfolg gibt er die Lade her.
  - (c) **nachts stehlen**: Fenster 23–04 Uhr, Nettelruf schläft, PER-Suche und TAKE der Objekt-ID.
  - (d) **Gewalt**: Nettelruf flieht und lässt die Lade fallen (Engine-Drop) oder ergibt sich und gibt sie heraus.
- **Abschluss** [S], zwei volle Wege: die Lade dem Wardein am Grey Cross geben (Personenanker, Quittung nach `delivery.js`-Muster mit Empfänger-ID) **oder** sie in irgendeiner Gildenhalle abgeben (ENT-436).
- **Zustand:** Öffnet Alaric die Lade (Engine-Aktion „öffnen“, Siegel bricht), bleibt nur die Teilstufe. ✦ Beim Öffnen erscheint ein Brief der Schwestern, der eine Folge-Lage anstößt.
- **Belohnung:** 90 Gold, 600 XP (L4 standard). Teilstufe 45 Gold, 300 XP.

**Mechanische Erfüllung:** Gelesen werden Halter und Siegelzustand von `obj.q.<id>.lade` (Leser `objectives.js:53-66`). Die Bindung geschieht **nur** über `anchor.bound how:'stage'`. `namesThing`/`heldEvents` (`recovery.js:44/78`) gelten für diesen Vertrag nicht. Perf-Schlüssel: `thing:obj.q.<id>.lade`, `give:…:person.q.<id>.wardein`. Exklusivschlüssel: `object:<id>` (heute vorhanden).

**Angriffsfälle**

| Fall | Was passiert | Antwort |
|---|---|---|
| Zweite Lade | Der Narrator lässt Nettelruf „einen Stapel Kästchen“ horten, Alaric nimmt eines. | Das ist ein gewöhnliches Objekt (ENT-432, harmlose Dublette). Die Abgabe prüft die ID. Der Schreiber sagt: „Das ist nicht die Lade der Schwestern.“ Die Auftragslade trägt im Inventar das Siegelzeichen. |
| Fallen gelassen | Alaric lässt die Lade bei einem Fuchsangriff fallen (DROP). | Sie bleibt gebunden und liegt an der Stilt Mill. Die Karte zeigt: „Die Lade liegt: Stilt Mill.“ Aufheben bindet sofort, gleiche ID. Ein Dungeonreset wäre ohne Wirkung, ENT-351 R5. |
| Dem Schreiber gegeben | „Hier, für den Wardein“ in Alderwatch. | ENT-436: Der Planner bildet die Übergabe an Gildenpersonal in einer Halle bei aktivem Vertrag auf `quest.turn_in` ab. Das ist kein Geschenk. Der Fehler GIVE-DESK aus QUEST-16 entfällt. |
| Verkauft und zurückgekauft | Alaric verkauft die Lade einem Händler. | Halter wird der Händler, also kein ⊘. Ein Rückkauf derselben ID bindet wieder (ENT-440). Eine *gekaufte andere* Lade bindet nie. |
| Abgabe in Glassmere | Falsche Halle. | Weg 2 erlaubt jede etablierte Halle, die Gilde leitet weiter. Es wird einmal gezahlt; der Statusautomat schließt jede zweite Zahlung aus. |

### 3.9 Feuer in den White Kilns · *besetzte Ruine (Einmalstätte)*

**Ort:** Duskreach, Wain Hills (Mark der Brücken, Leitfauna Rotwild und Wölfe), Teilgebiet Kiln Banks (Grad 3), Ruine White Kilns an der Königsstraße zwischen Waywain und Ashbridge. **Halle:** Ashbridge. **Auftraggeber:** Hide Yards (Atlas-Anschrift).

> **Aushang.** *Nachts brennen Feuer in den alten White Kilns. Drei Fuhrwerke mit Leim und Häuten sind auf der Königsstraße nicht angekommen, zwei Fuhrknechte werden vermisst. Die Hide Yards zahlen, wenn die Kalköfen leer sind und die Straße frei. — Hide Yards, Ashbridge*

- **Ausgangslage:** Die Einmalstätte `site.q.<id>` ist eine lebende Instanz mit `reset:null`. Ihre Slots, „Die Rote Garbe“:
  - Torwache 2 (Bandit L8);
  - Plünderer 2 (L9);
  - Hauptfrau Merel Gash (Wächterrolle, Elite L10).

  ✦ Gefangen sind zwei Fuhrknechte (Personenanker) im unteren Ofen.
- **Verlauf:**
  1. [O] Ankunft. ✦ Die Instanz wird etabliert, wie heute `establishEvents` (`living.js:187`).
  2. Wahlweise Nachtzugang: Fenster 01–04 Uhr, die Wachen schlafen, eine Wachslot-Begegnung entfällt.
  3. Räumung oder [W] „Abzug“: Die Option öffnet sich erst, wenn Alarics Seite mindestens die Hälfte der Slots aufgelöst hat. Dann bucht die Engine für die übrigen Slots „abgezogen“ (geflohen).
  4. [O mit Fuhrknechten] Hide Yards.
- **Lösungswege:**
  1. Sturm;
  2. nachts die Gefangenen befreien, dann räumen;
  3. halbe Räumung und Verhandlung über den Abzug.
- **Ziel:** Voll heißt Instanz aufgelöst *und* beide Fuhrknechte lebend in Ashbridge. Teilstufe: eines von beiden.
- **Belohnung:** 320 Gold, 2 250 XP (L10 gefährlich). Teilstufe 160 Gold, 1 125 XP.
- **Länge, Schwierigkeit:** lang, oberes F. Für einen L3-Charakter ist das sichtbar zu hart, und das ist erlaubt.

**Mechanische Erfüllung:** Es gilt derselbe Clear-Code wie für Dungeonebenen: `clearEvents` (`living.js:1034`), Kredit, wenn Alarics Seite mindestens die Hälfte der Slots oder den Wächter erledigt hat. Ohne Reset gibt es keinen Zyklus und keine Fremdgesellschaften; die Stätte ist durch Bauart reserviert. Perf-Schlüssel: `site:<inst>`, `bring:<person>:loc.ashbridge.hide_yards`.

**Angriffsfälle**

| Fall | Was passiert | Antwort |
|---|---|---|
| Aufgeblähte Bande | „Ein Dutzend mehr strömt heraus.“ | Die Slots sind autoriert. Erzeugt die Erzählung Zusatzfeinde, sind das gewöhnliche Begegnungen ohne Einfluss auf die Auflösung. Korrekturzeile: „Die Rote Garbe (Engine): fünf Köpfe, drei stehen.“ |
| Rückzug und Rückkehr | Alaric zieht sich verletzt zurück und kommt nach vier Tagen wieder. | Es gibt keinen Reset. Aufgelöste Slots bleiben aufgelöst, und die Stätte wartet. Optional kann der Rahmen „Nachschub nach 5 Tagen“ autorieren, als neue Instanz-ID mit eigenem Kredit. |
| Geiselszene | Die Erzählung lässt die Hauptfrau einen Gefangenen erstechen. | Personenanker sterben nur durch die Engine. Will der Rahmen die Drohung, autoriert er einen Knoten [W] „Waffen nieder?“. Ein Engine-Tod geschieht nur, wenn Alaric angreift und der Rahmen dies vorsieht. |
| Erzählte Fremdräumung | „Eine Söldnertruppe aus Waywain war schneller.“ | Einmalstätten haben keine simulierten Fremdgruppen. Die Behauptung wird verworfen (Firewall, Prinzip wie `guild_listing`/`taken_by_other`). |

### 3.10 Die Singnacht der Ader · *magisches Ereignis, selten*

**Ort:** Caelreth, Spring Hills, Teilgebiet The Waterglass (Grad 3, Geröllwächter), Fundstelle The Low Window („Blick in die Kristallader“), nahe Glimmerdeep Grotto. **Auslöser:** Kalenderereignis „Singnacht“ (jede dritte Nacht) und Lage „Spring Hills“, Phase 2. **Halle:** Glassmere. **Auftraggeber:** Rat der Siegel.

> **Aushang (rotes Siegel).** *Alle drei Nächte singt die Kristallader hinter dem Low Window. Seit dem letzten Mond tritt dabei etwas aus dem Fels, das die Gestalt dessen annimmt, der hineinsieht. Die Akademie sucht einen Zeugen mit Gildenrang, der eine Singnacht übersteht und berichtet. Was danach mit der Ader geschieht, entscheidet der Zeuge: So will es das Recht des unfertigen Spiegels. — Rat der Siegel, über die Halle von Glassmere*

- **Ausgangslage:**
  - Das periodische Fenster ist jede dritte Nacht 22–02 Uhr. Ein verpasstes Fenster macht nichts unmöglich, das nächste kommt.
  - ✦ Bei der Annahme bekommt Alaric das Siegelprisma der Akademie (Sachanker).
  - ✦ In der Singnacht erscheint der Spiegelgänger: Geist-Bauplan, magisch, Elite L12.
  - ✦ Mit dem Spiegelgänger erscheint der Sangkristall (Sachanker).
- **Verlauf:**
  1. [O] The Low Window im Fenster.
  2. Begegnung mit dem Spiegelgänger, Knoten [W] „Spiegel“:
     - (a) kämpfen [A];
     - (b) hineinsehen und widersprechen: WIL-Probe der Engine. Bei Erfolg weicht der Spiegelgänger zurück (Engine-Ausgang „geflohen“), bei Misserfolg beginnt der Kampf.
  3. Knoten [W] „Ader“:
     - (a) versiegeln: Vorbedingung Siegelprisma, das verbraucht wird;
     - (b) den Sangkristall bergen und der Akademie bringen [S];
     - (c) offen lassen und nur berichten.
- **Ziel:** Voll heißt Spiegelgänger beendet ∧ (versiegelt ∨ Kristall bei der Akademie). Teilstufe: beendet und nur Bericht.
- **Belohnung:** 480 Gold, 4 500 XP (L12 major, nur im Fach S erlaubt). Zusätzlich ein Zugangslohn aus dem Inhalt: Gebührenfreiheit für Glimmerdeep in drei Zyklen. Wer den Kristall statt an die Akademie einem Linsenhändler verkauft, verliert den Vertrag (⊘ für Weg b) und gewinnt Geld. Auch das ist eine echte Wahl.
- **Länge, Schwierigkeit:** mittel, sehr gefährlich, selten.

**Mechanische Erfüllung:** Fenster mit `period`. Der Auftritt geschieht in der ersten Befehlsphase im Fenster mit Alaric am Ort. Am Fensterende weicht ein unbesiegter Spiegelgänger zurück; seine Engine-ID bleibt, seine HP werden beim nächsten Auftritt zurückgesetzt. Perf-Schlüssel: `end:being.q.<id>.spiegel`, `word:<q>:ader`, `thing:<kristall>`.

**Angriffsfälle**

| Fall | Was passiert | Antwort |
|---|---|---|
| Falsche Nacht | Alaric kommt an einem stummen Abend. | Es gibt keinen Auftritt. Die Karte zeigt: „Nächste Singnacht: Tag 14, 22:00.“ Rast wird am Fensterbeginn geschnitten. |
| Vorgezogene Erscheinung | Der Narrator beschreibt „etwas im Fels“, bevor das Fenster offen ist. | Der Narrator-Brief enthält den Spiegelgänger erst mit dem Auftritt. Eine extrahierte Kreatur ist nicht der Anker (B6). Korrekturzeile. |
| Verkauft, dann bereut | Der Kristall geht an einen Linsenhändler; Alaric will ihn zurückkaufen. | Gleiche ID; ein Rückkauf bindet wieder (ENT-440). Weg b ist nur ⊘, wenn die Engine den Kristall verbraucht, etwa weil der Händler ihn zerschneidet. Das entscheidet der Inhalt, nicht die Erzählung. |
| Alaric stirbt oder flieht | Niederlage in der Singnacht. | Der Spiegelgänger weicht am Fensterende zurück. Der Vertrag bleibt aktiv, nächstes Fenster. Keine Strafe, keine Hilfe (ENT-161). |

### 3.11 Abdeckung: Erzähltyp gegen Prüffrage

| Erzähltyp | ORT | AUSGANG | SACHE | WORT | Beispiel |
|---|---|---|---|---|---|
| Jagd | Tor | n aus Population | – | – | §3.2, Brett A Nr. 3 |
| Benannter Gegner | Tor | Einzelner, Ausgangsfilter | – | optional | §3.1, §3.3 |
| Rettung | Tore, mit Schützling | Hindernis | – | – | §3.4 |
| Eskorte, Überfall | mit Schützling und Sache | Hinterhalt | Fracht | Hinterhalt | §3.5 |
| Wache, Verteidigung | im Fenster | Angreifer | Schutzgut | Alternative | §3.6 |
| Untersuchung | Tore | Abhilfe | Abhilfe | Bescheid | §3.7 |
| Bergung | Tor | optional | Halter, Zustand | Verhandlung | §3.8 |
| Verhandlung, Wahl | – | Kapitulation | – | Knoten | §3.3, §3.8, §3.9 |
| Besetzte Ruine | Tor | Instanz | – | Abzug | §3.9 |
| Magisches Ereignis | periodisches Fenster | Erscheinung | Kristall | Ader | §3.10 |
| Dungeonräumung | – | Instanz mit Zyklus | – | – | §2.6 |

Keine Zeile braucht eine fünfte Prüffrage.

---

## 4. Mechanische Grundlage

### 4.1 Das Erfüllungsmodell

Ein Vertrag besteht aus Stufen, Wegen, einer Teilstufe und Unmöglichkeiten:

```
Vertrag   = Stufen S1..Sn  +  Wege (1–3 volle Alternativen, je eigener fixer Lohn)  +  Teilstufe (50 %)
Stufe     = Tor  +  Bühnenplan  +  Ziele
Tor       = eine eingerastete Prüffrage  |  gelungene Engine-Suche (PER bei engine-verborgenem Ziel)  |  Uhr erreicht Fenster
Ziel      = genau eine Prüffrage mit Parametern  (ORT | AUSGANG | SACHE | WORT)
Weg       = Menge von Zielen;  READY ⇔ ein Weg vollständig  (berechnet, nie gespeichert)
Unmöglich = je Ziel definierte Engine-Ereignisse → betroffene Wege ⊘; alle Wege ⊘ und keine Teilstufe → failed
```

Das passt fast ohne Umbau in das vorhandene v2-Schema (`contract_terms.js`):
- `anchors`, `tiers.full` (Validierung für 2 Alternativen gibt es schon, die Buchung schreibt heute immer eine), `tiers.partial`, `settle`, `latched` und `impossible` bleiben.
- `goalState` (`objectives.js:100`) bleibt der einzige Leser für READY.
- `contractSettlement` (`guild.js:974`) bleibt der Entscheider für voll oder teilweise.

Neu sind drei Dinge:
1. die Blöcke ORT-mit, AUSGANG-einzeln, Instanz für Einmalstätten und WORT;
2. der Bühnenplan je Stufe;
3. `settle.full` als Liste, ein Lohn je Weg.

Die Abgabe bleibt der Bericht (ENT-76) und ist an jeder etablierten Halle möglich. Nur die Annahme ist an die Halle des Bretts gebunden, wie heute.

### 4.2 Die vier Prüffragen im Detail

| | **ORT** | **AUSGANG** | **SACHE** | **WORT** |
|---|---|---|---|---|
| **Frage** | War er dort (mit X, mit Y, im Fenster)? | Wie endete das gebundene Gegenüber? | Wo und in welchem Zustand ist die gebundene Sache? | Was hat er am Knoten K gewählt? |
| **Liest** | `scene.moved` mit Ortslinie, nur von `bookArrival` geschrieben; Gesellschaft am Event (`companyAt`); Besitz am Event; Uhr am Event | Todesfakt mit `source.kind:'engine'` und Encounter, `escaped`, `surrendered` (`combat.js:1338`); `dungeon.cleared` mit Kredit `pc` | Halter, Ort und Zustand der Objekt-ID; Übergabequittung an eine Empfänger-ID | Befehl `quest.choose {quest,node,option}` von Planner oder HUD; Vorbedingungen (Münzen, Besitz, Anwesenheit, Engine-Probe) |
| **Rastet ein durch** | `quest.objective met` aus `latchEvents`: aktiv an dieser Stelle (`activeAt`), vor jedem Halt (`isHalt`/`haltAt`) | das Ende selbst, mit `end_marks` > Aktivierungsmarke (`sinceTaken`, `living.js:323`); Instanz über `creditContracts` | Besitz rastet nicht ein, er wird bei der Abgabe gelesen; eine Übergabe an eine Person rastet als Quittung ein | `quest.objective met` mit Perf `word:<q>:<k>`; der Knoten schließt endgültig |
| **Identität entsteht** | Ort bei der Kompilierung (Atlasname oder vorhandene ID) oder organisch auf der Bühne; Schützling auf der Bühne | Einzelner und Einmalstätte auf der Bühne; Population bei der Veröffentlichung (wie heute) | Objekt nur auf der Bühne (`anchor.bound how:'stage'`) | Knoten, Optionen und versiegelte Wahrheit bei der Kompilierung |
| **Edit/Swipe/Regenerate/Reload** | Latch im Datensatz des Moves. Moves der Befehlsphase überstehen Swipe; ein Edit der Spielernachricht nimmt sie mit | Kampfereignisse sind Befehlsphase; Revision entfernt Ende und Kredit gemeinsam | Halterwechsel sind Befehle (TAKE, GIVE, DROP, Handel) im Spielerdatensatz | Wahl im Spielerdatensatz; Swipe behält sie, Edit nimmt sie zurück |
| **Fremdeinwirkung** | keine; ein Schützling stirbt nur im Engine-Kampf | Einzelanker und Einmalstätten sind reserviert; Dungeon: Vorrangfrist, danach ENT-344; fremde Kills zählen für Populationen nie (heute) | Narrator kann einen Anker weder bewegen noch zerstören (B5); NPC-Halter wechseln nur durch Engine-Handel, Beute oder Bühne | keine; der Narrator kann nicht wählen |
| **Unmöglich, Teilstufe** | Ort `known:false`; Schützling tot; Fenster vorbei (nicht periodisch); Teilstufe: Teilmenge der Schützlinge | unerlaubter Ausgang (z. B. „lebend“ verlangt, aber tot) macht nur diesen Weg ⊘; Population nie ⊘ | durch Engine verbraucht oder zerstört → ⊘; „bei der Gilde“ ist kein ⊘ (GPT-D-02); Zustand (Siegel) kann zur Teilstufe führen | eine andere Option geschlossen → Wege, die diese Option brauchen, werden ⊘ |
| **Gegen Doppelzahlung** | `reach:<ort>`, `bring:<anker>:<ort>`; exklusiv `person:<id>` | `end:<id>`; Zuteilung ein Ende → ein Vertrag (`huntAllocation`, `guild.js:428`); `clear:<d>:<n>:<inst>`, `site:<inst>`; exklusiv `being:<id>`, `population:<a>:<art>`, `clear:<d>:<n>` | `thing:<obj>`, `give:<obj>:<empf>`; exklusiv `object:<id>` | `word:<q>:<k>`; ein Knoten gehört genau einem Vertrag |
| **Heute vorhanden** | REACH (`objectives.js:28/125/139`), `companyAt` (`world.js:391-432`), Begleiter des Geleits (`living.js:682`) | `huntWhyNot` und `huntAllocation`, Clear-Kredit (`living.js:254-302`), NPC-Kapitulation (`combat.js:1333-1341`) | RECOVER-Leser (`objectives.js:53-66`), Verbrauch bei Abgabe (`completeContract`), Quittungen (`delivery.js:209-289`) | Teilstufenwahl `quest.turn_in partial:true`; sonst neu |

**Warum genau vier und nicht acht?**

- „Begegnung“, „Geleit“ und „Entdeckung“ sind keine eigenen Prüffragen. Begegnung und Entdeckung sind **Bühnenauslöser**: Sie entscheiden, *wann* eine Identität erscheint, zahlen aber nie selbst. Geleit ist ORT mit Schützling.
- Damit bleiben genau vier Stellen, an denen ein Ziel *bezahlt* wird. Nur diese vier müssen zahlungsfest sein.
- Für Tore genügt weniger. Ein falsch geöffnetes Tor zahlt nichts, und ein nicht geöffnetes Tor hat laut Lint einen zweiten Schlüssel.

Kürzer geht es nicht. Ohne WORT ließen sich Verhandlung und Untersuchung nur über Gewalt oder Botengänge ausdrücken. Genau das empfinden die Spieler als langweilig.

### 4.3 Das Bühnengesetz

**B1 Erzeugung nur durch die Engine.**
- Ein neues Ereignis `quest.staged {quest, stage, ids}` erzeugt die Identitäten, zusammen mit `entity.created`, `object.created` oder `place.created` mit `source.kind:'engine'` und `anchor.bound how:'stage'`.
- Vorlagen sind die vorhandenen Bausteine: Monsteranker, NPC-Vorlagen wie `bandit` (`npc_templates.json:63`), Objektvorlagen.
- Die Stufe setzt der Rahmen fest, nie das Spielerlevel. Sie darf über der heutigen Vorlagenspanne liegen (Bandit L1–6) und wird nach den vorhandenen Regeln skaliert.

**B2 Einphasen-Regel.**
- Auftritte geschehen **nur in der Befehlsphase**, also vor der Erzählung: bei autorisierter Ankunft, Engine-Suche, Kampfrunde, Befehl oder Uhrschritt.
- Löst die Antwortphase eine Bedingung aus, zum Beispiel durch eine erzählte und von der Engine gebuchte Ankunft, verschiebt sich der Auftritt an den Anfang des nächsten Zuges.
- Damit steht jeder Auftritt im Zugblock, *bevor* der Narrator schreibt. Ein Swipe kann keinen Auftritt halb mitnehmen.
- Fast alle Auslöser liegen heute schon in der Befehlsphase: GO-Ankünfte, Suche (`commands.js:2014`), Kampf, Befehle.

**B3 Deterministische IDs.** Die Formen sind `being.q.<quest>.<rolle>`, `person.q.<quest>.<rolle>`, `obj.q.<quest>.<rolle>` und `site.q.<quest>`. Nach einer Revision entsteht bei erneutem Auftritt dieselbe ID. Es gibt keine Waisen und keine Doppelten. Das ist dasselbe Prinzip wie die heutige Objektreservierung `obj.q.<quest>.<key>` (`contract_terms.js:249`).

**B4 Bühnenanweisung im Zugblock**, etwa 30–60 Token, nur im Auftrittszug. Beispiel: „BÜHNE (Engine): Nettelruf, ein Heckenkobold, hockt auf dem dritten Erlenpfahl der Stilt Mill. Er trägt die versiegelte Reliquienlade (Auftragssache). Erzähle beide. Erfinde keine zweite Lade und keinen Ausgang.“ In späteren Zügen genügt eine Zeile im Vertragsbrief: „Anker hier: …“.

**B5 Ankerschutz.**
- Status, Ort, Halter und Anwesenheit eines Ankers ändern sich nur durch Engine-Ereignisse: Kampfende, Befehl, Handel, Bühne, Fensterende.
- Deltas des Extractors auf Anker verwirft die Firewall mit dem neuen Grund `anchor_protected`, plus Korrekturzeile. Der Mechanismus ist derselbe wie bei `finishReady` (`world.js:3498`) und `guild_completion` (`firewall.js:291-335`).

**B6 Identitätsklammer.**
- **Namen binden nie.** Meldet der Extractor einen Neuling, der wie ein Anker heißt, wird daraus eine gewöhnliche Figur oder Sache (ENT-432: harmlose Dublette), plus Korrekturzeile.
- *Eine bewusste Ausnahme:* Im Jagdgebiet einer aktiven Populationsjagd ordnet die Engine eine vom Extractor angelegte Kreatur mit passendem Bauplan der Population zu. Das ist NT-A „Art (a)“ (R5).
- Grund für die Ausnahme: Erzählte Angriffe im Jagdgebiet sollen nicht verpuffen (NT-A §5.1: „reed serpent“, „grey she-wolf“).
- Dazu kommt: PULSE-Gefahrensignale ziehen im Jagdgebiet bevorzugt aus der Population. Dann entstehen solche Kreaturen gar nicht erst beim Extractor.

**B7 Versiegelte Wahrheit.** Verdeckte Fakten stehen im Vertrag und nie im Narrator-Kontext. Gemeint sind etwa die Ursache in Spill House und die Überlebenden im Long Fen. In den Zugblock gehen nur Befunde, die eine Bühne freigibt. Das ist die Umsetzung von LEARN L-1 aus Fachplan D („engine-eigener Geheimfakt“), ohne eigene Prüffrage.

### 4.4 Abbildung auf vorhandene Primitive

| D5 | vorhanden | Stelle | fehlt |
|---|---|---|---|
| ORT | REACH-Latch, Ankunft nur über `bookArrival` | `objectives.js:28,125,139`; `world.js:4447` | Prädikate *mit* (Gesellschaft, Besitz), Fenster |
| ORT mit Schützling | Begleiter des Geleits, Eintrittsgruppe | `living.js:682-699`; Kanon §7 „ein mitreisender Schutzbefohlener“; `world.js:391-432` | Rolle `ward`/`captive`, Befehle |
| AUSGANG Population | Zählung, Zuteilung, Ordnungsmarken | `guild.js:368,428`; `living.js:323`; `quarry.js:124` | Art (a) |
| AUSGANG Einzelner | Kampfausgänge je Kombattant | `combat.js:1333-1345`; `fight_help.js:17` | Einzelanker, Ausgangsfilter |
| AUSGANG Instanz | lebende Instanzen, Clear-Kredit | `living.js:154,187,254,296,1034,1143` | `reset:null`; Filter für die Vorrangfrist in `partyEvents` (`:982`) |
| SACHE | RECOVER-Leser, Verbrauch, Quittungen | `objectives.js:53-66`; `guild.js:1017`; `delivery.js:209-289` | Bindung über die Bühne; Empfänger als ID |
| WORT | – | – | Befehl, Knoten, Vorbedingungen |
| Bühne (Suche) | PER nur bei engine-verborgenem Ziel | `commands.js:1244,2014-2036`; ENT-446 | Bühnenplan statt Einzelding |
| Bühne (Tiere) | Suche entscheidet das Tier vor der Antwort | `quarry.js:1-4,124` | allgemein für Anker |
| Tor (Uhr) | PULSE-Rastschnitt | `pulse.js` `restCutFacts` | Fenster je Vertrag |
| Unmöglichkeit | `impossibleEvents` | `guild.js:1097` | Ursachen je Prüffrage |
| Siegel | `slipMarks` | `guild.js:867` | Siegel auch für Clears in der Anzeige (TECH-22) |
| Nachweis | `recoverableWhy`, Konfliktprüfungen | `contract_terms.js:140,297-310`; `guild.js:166-209` | Prüfung bei Aushang, Lesen und Annahme; Grund `unerfuellbar` |

### 4.5 Neue Primitive (vollständige Liste)

1. **Ankerarten `being` und `person`** in `ANCHOR_KINDS` (`anchors.js:27`), mit Bindung über die Bühne. (M)
2. **`quest.staged`** und der Bühnenplan je Stufe; Auftritte nur in der Befehlsphase (B1–B3). (M)
3. **Latch-Erweiterung:** `LATCHING` um ORT-mit, AUSGANG-einzeln und WORT. Die Prädikate werden am Ereignis gelesen. (M)
4. **`quest.choose`**, ein Planner- und HUD-Befehl mit geschlossener Optionsliste. Im Zugblock stehen dazu eine Zeile „OFFENE ENTSCHEIDUNG“ und Knöpfe in der Entscheidungskarte. (S–M)
5. **Rollen `ward` und `captive`** mit den Befehlen `ward.take`, `ward.wait`, `ward.release`. Schützlinge sind Kampfziele, greifen aber nicht an, bekommen keinen Beuteanteil und keine Party-Taktik. (M)
6. **Einmalstätte:** lebende Instanz mit `reset:null` und autorierten Slots. Optionaler Knoten „Abzug“, der verbleibende Slots als geflohen bucht. (M)
7. **Fenster:** `window {start, end, period?}` in Spielminuten am Ziel bzw. Tor. Ein verpasstes nicht-periodisches Fenster führt zu ⊘. Dazu kommt die Auflösung abseits der Szene am Fensterende. (S–M)
8. **`settle.full[]`:** Lohn je Weg, fixiert bei der Veröffentlichung. Der Prüfer erlaubt nur Beträge aus dieser Liste. (S)
9. **Nachweis `feasible()`** und `listingsGone(..., 'unerfuellbar')` mit Weltgrund; die Vorrangfrist bei Räumungen. (S–M)
10. **Firewall-Gründe** `anchor_protected` und `anchor_duplicate` mit Korrekturzeilen; Art (a) in `population.js`. (S)
11. **Planer und Compiler** (`board_plan.js`, `compileFrame`) mit einem Rahmenprüfer für Autoren (§4.11). (L, wegen der Inhalte)

Bewusst **nicht** neu: eine eigene Prüffrage für Gespräch oder Begegnung, Mikrogeografie, Suchbereiche als Pflicht, ein zweiter Zahlpfad, eine zweite Ortsverwaltung.

### 4.6 Edit, Swipe, Regenerate, Reload, Löschen

| Vorgang | Wirkung auf D5-Verträge | Warum das sicher ist |
|---|---|---|
| Swipe oder Regenerate der Erzählung | Brett, Annahme, Moves, Kämpfe, Auftritte, Wahlen, `ward.take` bleiben, weil sie im Spielerdatensatz stehen (`runtime.js:1159-1163`). Neu entsteht nur die Prosa mit Weltanwendung. | Einphasen-Regel B2: In der Antwortphase entsteht keine Identität. Was ein Swipe verwirft, sind nur Latches erzählter Moves, und die verwirft er zu Recht. |
| Edit der Spielernachricht | Die Nachricht wird als ungespielt markiert, spätere Nachrichten werden inaktiv (`revisions.js`, `runtime.js:1739`). Auftritte, Latches, Kredite und Wahlen dieser Nachricht verschwinden gemeinsam. | Ursache und Wirkung stehen im selben Datensatz. Ein erneuter Auftritt ergibt dieselbe ID (B3). |
| Edit der Narratorantwort | Neu-Extraktion. Der Ankerschutz gilt erneut. | Die Prosa kann keine Engine-Tatsache ändern. |
| Reload | `foldChat` (`host.js:179`) faltet alles neu. Planer und Compiler sind deterministisch, gespeichert sind Ergebnisse, nicht Würfel. | Das Brett liegt als Ereignisse vor, nichts wird neu gewürfelt. |
| Löschen mitten im Verlauf | `absoluteMismatch` (`host.js:107`) blockiert den Fold, wenn eine spätere Buchung eine gelöschte voraussetzt. Neue Prüfungen: Encounter mit Anker-ID ohne `quest.staged`; Latch ohne Quellereignis. | Dieselbe Wache wie heute, ergänzt um zwei Prüfungen. |
| Lokale Gildenroutine | Annahme, Abgabe und Bescheid ohne Narrator (`guild_routine.js`). | Diese Routinen buchen im Spielerdatensatz; `slipMarks` läuft danach. Offen ist die Lücke bei `memory.recorded` (U33); sie gehört in dieselbe Etappe. |

### 4.7 Doppelzahlung und Überlappung

1. **Ein Zahltisch:** Nur `completeContract` zahlt. `active → completed` ist endgültig (`QUEST_STEPS`, `domain.js:89-100`). Eine zweite Abgabe trifft auf „NOTHING TO DO“.
2. **Fixer Lohn je Weg:** `settle.full[i]` und `settle.partial` werden bei der Veröffentlichung geschrieben. Der Replay-Prüfer (`tools/replay/mechanical_invariants.mjs:46-58`) akzeptiert nur diese Beträge.
3. **Eine Tat, ein Vertrag:**
   - Exklusivschlüssel bei der Annahme: `being:`, `person:`, `object:`, `site:`, `clear:`, `population:`.
   - Zuteilung in der Reihenfolge Einzelanker vor Population vor Instanz (ENT-79).
   - Ein Ende hat nie zwei Empfänger.
   - Das löst QUEST-03 für den Teil, den D5 überhaupt erzeugt. Zwei Zählverträge auf einer Population verbietet der Nachweis weiterhin.
4. **Perf-Schlüssel für alle vier Fragen** (§4.2). XP entfällt nur, wenn *alle* Schlüssel eines Weges schon bezahlt sind (`guild.js:1045`). Für Mehrzielverträge wäre eine anteilige Regel sauberer (GPT-D-04, offen). D5 vermeidet den Fall durch Bauart: Rahmen teilen keine Anker.
5. **Party:** `party_work` je Perf-Schlüssel wie heute. Abwesende Anteile verwahrt die Gilde (ENT-453).
6. **Geschichten-Münzen:** „Der Schreiber zählt 340 Gold ab“ wird als die Auszahlung gelesen, nicht als Geschenk (`state.credits`, `domain.js:494-502`). Unverändert.

### 4.8 Gang durch die Fehlerklassen aus R4

| Klasse | typischer Vorfall | Was ihn in D5 verhindert | Restrisiko |
|---|---|---|---|
| **C1** falsche Erfüllung | U23: READY im Nachbargebiet „verge“; U28–U30: frühe Kill-Behauptungen | READY nur aus den vier Fragen; `quest.ready` des Extractors ist für alle D5-Verträge bedeutungslos. Ankerschutz B5. Siegelzeile READY für alle Familien aus `slipMarks` (schließt TECH-22). Orte mit exaktem Atlasnamen, keine ähnlichen Freitextorte. | gering: Die Prosa kann „fertig“ sagen, die Karte widerspricht sichtbar |
| **C2** nicht erkannte Erfüllung | U15/U18 Wölfe und Echsen, U26-02 `scene_context`, C30-03 „sounder“, QUEST-18 Kompass | Bühnengesetz: Was zählt, ist eine Engine-Identität vor der Szene, ohne Extraktion im Zahlpfad. Einzelanker sind ortsfrei. Art (a) für Populationen. Jagdgebiet = Atlaslandschaft. | mittel bei Populationsjagden (Art (a) ist Heuristik), gering sonst |
| **C3** unklare Bedingungen | Empfänger als Textlabel; „open again“ neben erfüllt | Ziele sind Sätze aus vier Mustern mit IDs; Zieltexte aus dem Compiler statt LLM-Freitext; ein Befundbuch statt Prosa | gering bis mittel: Mehrstufigkeit erhöht die Lesearbeit (§5) |
| **C4** Questgegenstände | 15 Blockaden `reserved_quest_object`, GIVE-DESK, Kauf, Kopie | SACHE bindet nur über die Bühne; ENT-436 Thekenübergabe = Abgabe; ENT-440 durch Identität; Kopien sind harmlos | gering, wenn der Planner die Thekenübergabe sicher erkennt |
| **C5** Doppelbuchung | Party-Split U21/U22; Objekt doppelt C29-10; Überlappung QUEST-03 | Zahltisch unverändert; Exklusiv- und Perf-Schlüssel für alle Fragen; Zuteilungsreihenfolge | gering (Gold), mittel (Party-Split bleibt eigener Code) |
| **C6** Fremdräumung und Zyklen | U24 Grey Pennants, C30-17 tägliches Clear-Angebot | `clearable()`, Abnahme bei Räumung, Vorrangfrist, Kredit nach ENT-350; Einmalstätten ohne Fremde | gering; offen ist eine Kanonentscheidung |
| **C7** Edit, Swipe, Reload | U11 (nicht questbezogen) | Einphasen-Regel, deterministische IDs, alle Bindungen als Ereignisse im Datensatz der Ursache | gering bis mittel: neue Ereignisarten brauchen neue Revisionstests |
| **C8** Startbrett | Quote mit zweitem Request (.204), Zusatzfelder (U24/U29), leeres Brett (U26) | lokale Einstiegsvorlage; Brett entsteht immer, ohne Modell | gering |
| **C9** Level und Rang | Klumpung L4–7, schnelles Leveln | Gewichte je Band, Vielfaltsregel, `major` nur in S | mittel: Balance bleibt zu testen |
| **C10** Wiederholung | „Charcoal-burner's Hut“ doppelt, „Goblins Mill Ford“ trotz P31 | Rahmen- und Zielsperre in der Engine | gering |
| **C11** erfundene Quests | leeres Brett erzählt; NPC-Anliegen verpuffen | Brett existiert immer, Kartentexte zum Vorlesen; Folgeanliegen über ENT-82 | mittel: Der Narrator kann weiter Privatangebote erzählen, sie bleiben frei |
| **C12** Lieferung und Geleit | Empfänger-Label, READY vor Abholung | Geleit = ORT mit Schützling-ID; Lieferung = SACHE an Empfänger-ID; kein Freitext | mittel, bis natürlich getestet |
| **C13** Brettlatenz | 47–197 s | keine Modellaufrufe | keins |

### 4.9 RECOVER: Wiederaufnahme als SACHE mit Bühne

Die Pause (ENT-442, `rules.json … recover.paused: true`) soll laut ihrer Bedingung „nach einer Überarbeitung auf Grundlage von D4, E2, E6“ enden. D5 schlägt diese Überarbeitung vor:

1. **Reservieren statt binden** bei der Veröffentlichung. Die ID `obj.q.<quest>.<rolle>` steht im Vertrag; das Ding existiert noch nicht. Das präzisiert ENT-74: Die Identität ist bei der Veröffentlichung fest, nur der *Auftritt* folgt später (ENT-409 §13).
2. **Materialisieren nur durch die Bühne**, auf einem von vier Wegen:
   - eine gelungene Engine-Suche am Versteck (`hiddenAtStake`);
   - das Ende eines Halterankers (Beute);
   - die Übergabe durch einen Personenanker (Handel oder Bitte);
   - die Ankunft an einem offenen Ablageort.

   Immer in der Befehlsphase, immer mit Bühnenzeile.
3. **Besitz nach ID**, gelesen bei der Abgabe (Leser `objectives.js:53-66` unverändert). Abgabe heißt: in der Hand des Spielers oder einer Empfänger-ID übergeben.
4. **E2 (ENT-436):** Eine Übergabe an Gildenpersonal in einer Halle bei aktivem Vertrag ist die Abgabe.
5. **E6 (ENT-440):** Kauf oder Rückkauf *derselben* ID bindet. Eine andere gekaufte Sache bindet nie.
6. **D4 (ENT-431)** wird für neue Verträge abgelöst: Erzählfunde binden nicht mehr „überall“, weil kein Erzählfund mehr bindet. Was D4 lösen sollte (Fund im Nachbarort, Kopie), tritt nicht mehr auf. Der Fundort ist jetzt ein *Engine*-Ort mit Atlasnamen, und Halterwege (Kobold, Händler) machen den Ort ohnehin zweitrangig.
7. **QUEST-18** (aufgehobener Kompass nicht gebunden) wird durch Bauart hinfällig. TAKE einer Bühnen-ID ist Besitz, ohne Kopfwortregel.
8. **Verlust:** DROP heißt „liegt dort“, Verkauf heißt „beim Händler“, Übergabe an die Gilde heißt „bei der Gilde“. Keiner dieser Fälle ist ⊘. Nur ein Verbrauch durch die Engine macht unmöglich. Die Erzählung kann nichts verlieren lassen (B5).

`namesThing`, `heldEvents` und die D4-Pfade (`recovery.js`) bleiben für **alte** Verträge im Code, damit bestehende Spielstände laufen. Für neue Verträge gelten sie nicht. Empfohlen ist, die Pause für Bühnen-SACHE aufzuheben und für den alten Pfad beizubehalten.

### 4.10 Alte Einschränkungen: was fällt, was bleibt

**Unter D5 hinfällig oder ablösbar:**
- Brettquote „3 Jagden + 1 Räumung + 1 variabel“, `boardQuotaError`, `minimum: 4`, `legacy_required_levels`, die Startjagd fix auf L1 (Kanon §6, ENT-117 im Teil Brettform). Ersatz: Fächer und lokale Garantien.
- „Gelistete Räumung bleibt bis Tagesende“ (ENT-344, Teil DQ1-B). Ersatz: Abnahme bei Unerfüllbarkeit.
- Bindung über Namen und Kopfwörter (`namesThing`, K3-Kopfwortregel, D4 „überall“) für neue Verträge.
- Mikrogeografische Suchbereiche als Bedingung (seit ENT-431 ohnehin weg).
- Verbot „Arbeit gegen Personen ist keine Jagd“ im Brettprompt. Ersatz: Tatverträge nach ENT-212 mit NPC-Ankern und erlaubten Ausgängen; Artenjagden auf anerkannte Völker bleiben verboten (ENT-293).
- „Delivery und Escort ruhen“ (Kanon §6) und `guild.js:1515` „Escort is not generated“. Sie kehren als ORT mit Schützling und SACHE an Empfänger-ID zurück; der historische Fehler waren Textlabels.
- „REACH verspricht keine Erkenntnis“ (ENT-85 Grenze 1). Untersuchungen sind mit versiegelter Wahrheit und WORT prüfbar; REACH allein bleibt Tor und zahlt nie.
- Extractor-Regel 21 („MUST emit `quest.ready`“): spart Token, wirkt bei v2 ohnehin nicht.
- Der Brettaufruf mit Wiederholungsversuch, `parseBoard`, Lokalreparaturen, der Prompthinweis P31 (die Funktion übernimmt die Engine-Sperre) und `taken_by_others_pct_per_day`.

**Muss bleiben:**
- Firewall-Gründe `guild_completion`, `guild_failure` und `guild_listing`; der Narrator vergibt nie Mechanik. Kanon P/D/V/S (ENT-411).
- Einziger Zahlpfad, Statusautomat, `absoluteMismatch`, Replay-Prüfer.
- Ereignisordnung mit Ordnungsmarken und Halt-Grenze (GPT-D-01), `huntAllocation` (ENT-420), Instanz-IDs (ENT-348), dauerhafter Clear-Kredit (ENT-350), Anker überstehen den Reset (ENT-351 R5), Wissen erst durch Lesen (ENT-351).
- ENT-05 (keine Spielerskalierung), ENT-161 (keine Mitleidsmechanik), ENT-06 (keine formalen Privatquests), ENT-86 (Beförderung nur mit vollem Ergebnis), T1 = 50 % fix (ENT-75/O8).
- Populationsfenster sind dauerhaft bindend, ohne den Intro-Lock.
- Keine Gildenverträge im Inneren der Monsterreiche (ENT-212).
- **Zu schließen:** der Altpfad `story_outcome` in `contractReady` und `quest.close failed` für v1 (R2 §6, Löcher 1–4). Sie dürfen für keinen neuen Vertrag erreichbar sein.

### 4.11 Invarianten für Replay-Prüfer und Rahmenprüfer

Diese Regeln prüft der Replay-Prüfer an jedem Spielstand:

| # | Invariante |
|---|---|
| I1 | Jede Gildenzahlung hat genau ein `quest.status active→completed` im selben Datensatz. Der Betrag stammt aus `settle.full[i]` oder `settle.partial`. |
| I2 | Jeder bezahlte Weg besteht aus Latches oder Zuständen, deren Quellereignisse engine-eigen sind und nach der Aktivierungsmarke liegen. |
| I3 | Jede Anker-ID entsteht genau einmal, durch `quest.staged` in einer Befehlsphase. |
| I4 | Kein Anker ändert Status, Ort oder Halter durch ein Extractor-Delta. |
| I5 | Kein Perf-Schlüssel wird zweimal bezahlt. Kein Exklusivschlüssel hat zwei aktive Inhaber. |
| I6 | Jedes `board.shown` und jedes `quest.accept` hat einen bestandenen Nachweis zum Ereigniszeitpunkt. |
| I7 | `quest.choose` gibt es nur bei offenem Knoten, angebotener Option und erfüllter Vorbedingung. |
| I8 | Kein `story_outcome` und kein Story-`failed` für Verträge mit `terms_v ≥ 3`. |

Diese Regeln prüft der Rahmenprüfer an jedem Autorenrahmen, vor dem Einbau:
- Jeder Weg ist ohne Erzählerentscheidung erreichbar.
- Jede Identität hat einen Bühnenauslöser.
- Jedes Tor hat zwei Schlüssel oder ein Uhrtor.
- Es gibt keine Freitextempfänger.
- Die Teilstufe ist eine echte Teilmenge eines Weges.
- Lohn und XP liegen in den Richtwerten.
- `major` steht nur in S.

---

## 5. Spielerlebnis und UI

D5 baut keine neue Oberfläche. Es ergänzt das Bühnen-Gildenbuch (`src/ui/stage/guild.js`: Reiter „Im Auftrag / Brett / Archiv“, Signets, Zielcheckliste „Erfüllt / Offen / Unerfüllbar“) und den Atlas. Alle Texte sind deutsch. Die englischen Gefahrenzeilen der Engine (R8 §3) ersetzt ein deutscher Formatierer.

### 5.1 Brett

```
┌─ Gildenbrett · Ashbridge · Novize · Tag 1 ─────────────────── geprüft 09:12 ─┐
│ ⚔ EINSTIEG  Die Krähen von Marl Watch        Stufe 3 · leicht    45 G · 340 XP │
│ ⛏ RÄUMUNG   Mossback Warrens, Ebene 1         Stufe 5 · standard 110 G · 750 XP │
│ ⚔ JAGD      Drei Keiler in den Burnt Orchards Stufe 6 · standard 150 G · 900 XP │
│ ◈ RUINE     Feuer in den White Kilns          Stufe 10 · gefährl. 320 G · 2250  │
│ ✚ RETTUNG   Der Pechbrenner von Blue Pitch    Stufe 4 · eilt (1 T) 90 G · 600   │
│ ─────────────────────────────────────────────────────────────────────────────── │
│ Abgenommen heute: —            Nächste Räumung hier: offen (Ebene 1 frei)       │
└────────────────────────────────────────────────────────────────────────────────┘
```

Jede Zeile trägt ein Gestaltzeichen (Erweiterung der `signet`-Glyphen), Stufe und Gefahrwort, Lohn und **XP**. `questXp` ist deterministisch, also kann die XP schon vor der Abrechnung angezeigt werden. Liegt ein Angebot deutlich über Alarics Stufe, zeigt die Zeile nur ein Warnzeichen. Das Angebot bleibt trotzdem stehen, die Gilde passt nichts an. Seltene Aushänge tragen ein rotes Siegel. Abgenommene Aushänge erscheinen einen Tag lang in der Fußzeile, mit Grund.

### 5.2 Aushangkarte

```
┌ ✚ Sechs Flößer, ein Floß ────────────────────── Stufe 7 · gefährlich ┐
│ „Sechs Flößer aus Reedcross sind vor drei Tagen …“      (Aushangtext) │
│ Auftraggeber: Witwenkasse der Jagdhäuser · über Blackgate             │
│ Gebiet: Long Fen · Crossed Reeds, Jawgrass (Gefahr: hoch)             │
│ Lohn: 170 G · 1 575 XP   Teilstufe: 85 G · 787 XP („mind. drei heim“) │
│ Prüffragen:  ORT Half Oar → ORT Long Sleep → ORT Snappers Reach       │
│              ORT Reedcross mit allen Überlebenden                     │
│ Frist: Aushang 1 Tag · nach Fund: Verletzter hält 2 Tage              │
│ Geprüft: Tag 6, 08:40  ✓ Überlebende versiegelt                       │
│ [Annehmen]  [Im Atlas zeigen]                                         │
└───────────────────────────────────────────────────────────────────────┘
```

Die Prüffragen sind kurze deutsche Sätze aus dem Compiler. Sie stehen schon im Aushang. Der Spieler weiß vorher, *woran* die Gilde Erfolg misst, aber nicht, *was* er findet. „Im Atlas zeigen“ hebt das Gebiet nur kurz hervor und setzt keinen Dauermarker. Das hält ENT-485/488 ein: Markiert werden nur angenommene Aufträge.

### 5.3 Im Auftrag: Fortschritt und Siegel

```
┌ Sechs Flößer, ein Floß · aktiv ────────────────────────── Siegel: OFFEN ┐
│ ✓ Half Oar erreicht (Tag 6, 14:10)                                       │
│ ✓ Long Sleep erreicht · Ash, Fenn, Oda gefunden — folgen dir             │
│ ○ Snappers Reach · Tam Holt (verletzt, hält bis Tag 8, 14:00)            │
│ ○ Reedcross mit: Ash ✓  Fenn ✓  Oda ✓  Tam ○                             │
│ Teilstufe erreichbar: „mindestens drei daheim“                           │
│ Anker hier: —     Hinweis: Nach 20 Uhr schläft die Alte Mutter.          │
└──────────────────────────────────────────────────────────────────────────┘
```

Das Vertragssiegel aus `slipMarks` (`guild.js:867`) zeigt die UI heute nicht an (R8 §4). In D5 wird es die Kopfzeile jeder Karte: OFFEN, BEREIT, TEILSTUFE ERREICHT, UNERFÜLLBAR mit Grund, ABGERECHNET. Unmögliches steht durchgestrichen da, mit der Engine-Ursache, zum Beispiel „Oda ist tot (Kampf, Tag 7)“. **Befundbuch** heißt bei Untersuchungen die Liste der freigegebenen Befunde. Sie ist die einzige Quelle, auch wenn die Prosa abschweift.

### 5.4 Entscheidungskarte

```
┌ Entscheidung · Der Eidbrecher von Hollow Beacon ──────────────┐
│ Voss: „Lass mich über die Grenze, und das Glas gehört dir.“    │
│  [Ablehnen]                                                    │
│  [Annehmen — Vertrag scheitert, du erhältst die Glaskiste]     │
│ Du kannst auch frei schreiben; die Wahl gilt erst, wenn sie    │
│ eindeutig ist.                                                 │
└────────────────────────────────────────────────────────────────┘
```

Knöpfe führen direkt zum typisierten Befehl, ohne Deutung durch den Planner. Freitext geht über den Planner gegen dieselbe geschlossene Liste. Ist eine Vorbedingung nicht erfüllt (Gold, Besitz, Anwesenheit), ist die Option ausgegraut und nennt den Grund. Der Bescheid bei Untersuchungen erscheint als Entscheidungskarte im Abgabedialog an der Theke.

### 5.5 Atlas

- **Ziele:** Orte, die der Compiler mit Atlasnamen anlegt, binden genau (`projection.js:113-116`). Hollow Beacon, Snappers Reach, Stilt Mill und White Kilns stehen dann am richtigen Punkt statt „Lage nicht kartiert“ am Rand. Organische Orte (Eidstein an der Fortstraße) bleiben Randeinträge, wie ENT-488 es vorsieht.
- **Gebiete bleiben unscharf** (ENT-485). Ein Jagdgebiet ist eine Landschaft, kein Punkt.
- **Eskortenlinien:** Der Compiler schreibt `Route: <A> → <B> via <Straße>` für Geleitrahmen. Die vorhandene Regel (`projection.js:38-58`) zeichnet dann zum ersten Mal echte Linien, etwa Alderwatch → Crownheart über die Kronstraße oder Spearbeck → Reedcross über den Binsenweg.
- **Schützlinge und Fenster:** kein Kartensymbol. Sie stehen auf der Karte des Auftrags, nicht im Atlas. So entsteht keine zweite Auftragsverwaltung.

### 5.6 Was der Narrator sieht

```
VERTRAG (Engine) Sechs Flößer, ein Floß — offen: Snappers Reach, dann Reedcross.
Schützlinge bei ihm: Ash, Fenn, Oda (folgen). Fenster: Alte Mutter schläft 20–05 Uhr.
BÜHNE (Engine, jetzt): Tam Holt liegt verletzt zwischen den gebissenen Stämmen von
Snappers Reach; die Alte Mutter liegt im Schlick, wach. Erzähle beide. Niemand stirbt,
flieht oder wird gefunden, ohne dass die Engine es bucht. Keine weiteren Flößer.
```

Das sind 60–100 Token, nur solange der Vertrag aktiv ist, die Bühnenzeile nur im Auftrittszug. Für den Planner kommt bei offenem Knoten eine Zeile hinzu: `OFFENE ENTSCHEIDUNG voss_glas: ablehnen | annehmen`.

---

## 6. Kosten, Latenz, Integrationsaufwand

### 6.1 Modellaufrufe und Token

- **Zusatzaufrufe: null.** Der Brettaufruf entfällt ganz: 3,5–4,7k Eingabe- und ca. 1,05k Ausgabetoken weniger je Brett (R1 §1), dazu mögliche Reparaturaufrufe. Neue Modellrollen gibt es keine (Kanon §2, „Abgrenzung“).
- **Kontext:**
  - +60–100 Token je aktivem Vertrag im Zugblock;
  - +30–60 Token im Auftrittszug;
  - +20–40 Token beim Planner nur bei offenem Knoten.

  Dagegen fallen weg: die Brettprompt-Reste im Narrator-Kontext, Extractor-Regel 21 und die Prompthinweise zu RECENTLY COMPLETED.
- **Latenz:** Das Brett liegt nach Millisekunden vor. Lesen ist ein normaler Erzählzug, Annahme und Abgabe können lokal laufen (U33).

### 6.2 Module und Aufwand

S = einige Tage, M = 1–2 Wochen, L = mehrere Wochen.

| Modul | Änderung | Aufwand |
|---|---|---|
| `board_plan.js` (neu), `guild.js` | Planer, Fächer, Garantien, Rollierung; Ablösung von `boardRequest`, `parseBoard`, `introHunt`, `boardProfile`; `postBoard` und `listingsGone` mit Grund `unerfuellbar` | M |
| `contract_terms.js` | Compiler, Blöcke, `settle.full[]`, Exklusivschlüssel, Nachweis | M |
| `objectives.js` | Latches ORT-mit, AUSGANG-einzeln, WORT; Fenster | M |
| `anchors.js`, neu `stage.js` | Ankerarten `being`/`person`, `quest.staged`, Bühnenplan, deterministische IDs | M |
| `commands.js`, `planner.js` | `quest.choose`, `ward.*`, Bühnenhaken nach Ankunft, Suche, Kampf, Uhr; Thekenübergabe = Abgabe | M–L |
| `firewall.js`, `world.js` | `anchor_protected`, `anchor_duplicate`; `story_outcome` schließen | S–M |
| `living.js` | `clearable()`, Vorrangfrist in `partyEvents`, Einmalstätte `reset:null` | M |
| `population.js`, `quarry.js`, `pulse.js` | Art (a); PULSE zieht aus der Population; Fenster-Rastschnitt | S–M |
| `party.js`, `group_combat.js` | Rolle `ward`/`captive` (Ziel, kein Angriff, kein Anteil) | M |
| `context.js` | Vertragsbrief, Bühnenzeile, Entscheidungszeile, ehrlicher Brettzustand | S |
| UI Bühnen-Gildenbuch, Atlas | Karte mit Prüffragen und Siegel, Befundbuch, Entscheidungskarte, deutscher Gefahrenformatierer; Atlasnamen-Extrakt read-only für den Compiler | S–M |
| Inhalte | ca. 8–12 Rahmen je Halle (6 Hallen), Einstiegsvorlagen, Lagen für 3 Regionen | **L** |
| Tests, Replay | Invarianten I1–I8, Revisionsmatrix §4.6, Angriffsfälle aus §3 als Regressionstests, Rahmenprüfer | M |

Gesamt: **L.** Etwa zwei Drittel davon sind Kernarbeit, die *jedem* Brettansatz nützt (Bühne, Anker, WORT, Nachweis). Ein Drittel ist D5-spezifischer Inhalt.

**Empfohlene Reihenfolge:**
1. Nachweis und `clearable()`. Das bringt sofort den Eigentümerwunsch zur Räumung, auch mit dem heutigen LLM-Brett.
2. Startvorlage L1–4.
3. Bühne mit Einzelanker (AUSGANG-einzeln).
4. SACHE mit Bühne, damit RECOVER zurückkehrt.
5. Schützling.
6. WORT.
7. Planer und Rahmen.

Schritte 1–2 sind auch mit dem heutigen LLM-Brett möglich.

### 6.3 Nötige Kanon- und Entscheidungsänderungen

| Betrifft | Änderung |
|---|---|
| Kanon §6 Brett, ENT-117 (Brettform), ENT-377/384 | Fächer statt Quote; Startvorlage L1–4 als Einzelanker; kein Brettaufruf |
| ENT-344 (DQ1-B) | gelistete Räumung wird bei Räumung oder Unerfüllbarkeit abgenommen; neue **Vorrangfrist** 24 h für angenommene Räumungen; danach gilt ENT-344 weiter |
| ENT-74 (N2) | „Identität bei Veröffentlichung reserviert, Auftritt durch die Bühne“; die Begegnung wird nicht vorweggenommen, wie GPT-Grenze 2 es verlangt |
| ENT-431 (D4) | für neue Verträge abgelöst: kein Erzählfund bindet |
| ENT-442 (N9-04) | Pause aufheben für Bühnen-SACHE; für den alten Pfad beibehalten |
| ENT-436, ENT-440 | umsetzen (Thekenübergabe; Rückkauf derselben ID) |
| ENT-85 (N13) | Untersuchung zulässig mit versiegelter Wahrheit und WORT-Bescheid; reines Aufsuchen zahlt nie |
| ENT-212, ENT-293/301 | Tatverträge gegen Gesetzlose zulassen, Prompt-Verbot „keine Personen“ aufheben; Brettschutz gegen Artenjagden auf anerkannte Völker bauen |
| Kanon §6 „Delivery/Escort ruhen“ | Rückkehr als ORT mit Schützling und SACHE an Empfänger-ID |
| ENT-82 (QUEST-10) | Folgeanliegen aus dem Weltgedächtnis, höchstens eins je Brett, nur über den Compiler |
| neu | Bühnengesetz mit Einphasen-Regel; Befehl `quest.choose`; Rollen `ward`/`captive`; Einmalstätte; Fenster; Lohn je Weg; rollierendes Brett mit Aushangdauer |
| zur Freigabe | Gewichtung der Gebietswahl nach 3C-Gefahrengrad (ENT-484); Art (a) für Populationsjagden (NT-A §5.1) |
| zu schließen | `story_outcome` und Story-`failed` für neue Verträge (R2 §6); Register-Stände zu ENT-431/442 und QUEST-05/15 nachziehen |
| offen, unverändert | ENT-169 (Räumungsstufe bei Ebenen ohne Boss); GPT-D-04 (anteilige XP bei Mehrzielüberlappung) |

---

## 7. Selbstkritik

1. **Starrheit ist der Preis.** Vier Fragen sind ein enges Korsett. Schleichen, Ruf, Ansehen, „jemanden überzeugen, ohne dass es eine Option gibt“: All das bleibt Erzählung ohne Lohn, außer ein Autor fasst es als WORT-Option oder als Probe. Spieler, die die Freiheit des Narrators gewohnt sind, stoßen gelegentlich an unsichtbare Wände: „Ich habe ihn doch überredet!“
2. **WORT kann sich nach Quiz anfühlen.** Geschlossene Optionen, Knöpfe und ein Bescheid aus drei Antworten verraten den Lösungsraum. Bei Untersuchungen ist die Liste der Ursachen ein Teil der Lösung. Ich halte das für vertretbar, weil die Gilde die Frage stellt. Ein offeneres Detektivgefühl liefert D5 nicht.
3. **Bühnenauftritte können „gespawnt“ wirken.** Erscheint die Leitwölfin genau dann, wenn zwei Wölfe tot sind, spürt der Spieler die Maschine. Gute Auslöser (zwei Schlüssel, Uhrtore) und gute Prosa mildern das, ganz verschwinden wird es nicht.
4. **Die Einphasen-Regel kostet Unmittelbarkeit.** In den seltenen Fällen, in denen eine Bedingung erst in der Antwortphase entsteht, erscheint die Figur einen Zug später. Das ist Zuverlässigkeit gegen Erzählfluss, bewusst so gewählt, aber spürbar.
5. **Art (a) bricht die eigene Reinheit.** Die Populationsjagd bleibt der einzige Ort, an dem eine vom Extractor angelegte Kreatur zählen kann. Ich nehme das in Kauf, weil die Alternative bekanntes Spielerleid ist (NT-A §5.1). Es bleibt eine Heuristik mit falschen Positiven, etwa „ein Hund zählt als Wolf“.
6. **Der Narrator kann weiter widersprechen.** Der Kern schützt die Mechanik, nicht die Prosa. Erzählt der Narrator trotz Bühnenzeile, die Flößer seien schon fort, ist der Zustand richtig und der Spieler verwirrt (C3). Korrekturzeilen und die Karte helfen, beseitigen das Problem aber nicht. Mit vielen Ankern pro Szene steigt die Last auf den Narrator.
7. **Die Vorrangfrist ist ein kleiner Bruch mit „gemeinsamer persistenter Welt“** (Kanon §7). Sie ist kurz und weltbegründet, aber sie ist eine Reservierung. Der Eigentümer könnte sie ablehnen. Dann bleibt das Problem aus U24 (XP und Beute verloren) bestehen, und nur der Vertrag bleibt sicher.
8. **Hoher Inhaltsaufwand, mögliche Monotonie.** Null Modellaufrufe heißen: Jede Stimme, jede Wendung, jeder Aushangtext ist autoriert. Nach 30 Spieltagen in derselben Stadt erkennt man Rahmen wieder, auch mit Saat und versiegelten Wahrheiten. D5 überrascht seltener als ein generiertes Brett. Der Compiler ließe LLM-Vorschläge zu, aber dann kehren Latenz und Fehlerbilder teilweise zurück.
9. **Neue Engine-Systeme sind neue Fehlerquellen.** Schützlinge im Gruppenkampf, Fenster mit Rastschnitt, Auflösung abseits der Szene, Lohn je Weg: Jedes dieser Systeme ist nur durch Tests abgesichert. Natürliche Belege fehlen, so wie es heute für Swipe und Edit gilt (R4 C7). Der Kern hat vier Prüffragen, aber elf neue Primitive.
10. **Erfüllbarkeit kann Angebote „stehlen“.** Ein Aushang, den der Spieler gestern gelesen und heute ansteuern wollte, kann abgenommen sein. Das ist richtig, denn die Ebene ist geräumt. Es kann sich trotzdem wie Willkür anfühlen. Die Fußzeile mit Grund ist Pflicht.
11. **Die Prüfung mancher Annahmen steht aus.** Diese Punkte müssen vor einem Fachplan am Code nachgewiesen werden:
    - ob ein Edit die gespeicherte Würfelposition wirklich wiederverwendet (§3.7);
    - ob `partyEvents` sauber je Instanz filterbar ist;
    - ob die NPC-Kapitulationsschwelle (`npcDecide`) je Anker einstellbar ist, ohne die Kampf-KI zu verbiegen;
    - ob der Planner eine Thekenübergabe zuverlässig als Abgabe erkennt.
12. **D5 löst nicht alles.** Die Randgebiete Rimewall und Saltgrass bleiben ohne Engine-Reich. Ebenso bleiben offen: die 29 phantastischen Familien ohne Monsteranker, das Ungleichgewicht der XP-Kurve (C9) und die Knappheit räumbarer F-Dungeons. D5 macht diese Lücken ehrlich sichtbar („keine Räumung in diesem Zyklus“), füllt sie aber nur teilweise, mit Einmalstätten.
