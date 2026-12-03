# Avereth – Grundsatzuntersuchung Reise-, Orts- und Szenenarchitektur (Claude)

Stand 03.12.2026.

**Untersuchter Stand**
- `main`: `776618ff`
- Entwicklungsstand .284: `0fe1ba53`, identisch mit dem Remote-HEAD von `experiment/211-openrouter-helper-single-runner`
- Letzter Spieltest: User25 (`testrun_10b/user-20261203-033638-284/`)

**Rahmen**
- Keine Produktänderung, keine Teständerung, kein Build.
- Keine Modellaufrufe und kein SillyTavern.
- Die Gegenproben liefen auf einem detached Worktree von `0fe1ba53`, ausschließlich mit Originaldaten.

**Kennzeichnung der Belege**
- **[O]** Originaldaten der Läufe ausgewertet
- **[S]** statische Codeprüfung auf `0fe1ba53`
- **[P]** eigene deterministische Gegenprobe: Node, Originalerzählung und Originalextraktion, ohne Provider
- **[F]** Fremdbericht, erst nach dem eigenen Befund gegengelesen

**Bewertungsstufen:** *nachgewiesen*, *wahrscheinlich*, *offen*.

**Codeverweise** zeigen auf `avereth-engine/src/v4/…` in `0fe1ba53`. Die Zeilennummern gelten für diesen Commit.

---

## Kurzfassung für die gemeinsame Diskussion

1. **Die Fehlerklasse ist eng umrissen und real.**
   - **HUD:** 34 von 34 Bewegungen gebucht.
   - **Text mit bekannter Orts-ID:** 75 von 79 gebucht.
   - **Text mit `go.to {scene}`:** In 0 von 9 Fällen wurde ein Ortswechsel gebucht. In 7 davon war nur ein Standpunkt gemeint, in 2 ein echter Ortswechsel.
   - **Alle 24 persönlichen Läufe:** 12 Klassenfehler auf 221 Bewegungsversuche (5,4 %). Dazu kommen 8 kanongemäße Ablehnungen mit Reibung (3,6 %).
   - **.276–.284:** Von fünf frei geschriebenen Zügen mit erzähltem Ortswechsel war nur einer sauber. Das ist eine kleine Zahl, deckt sich aber mit dem gefühlten „50 %“ aus dem User25-Feedback.
   - **Schwere:** 8 von 24 Läufen enden unmittelbar mit einem solchen Fehler.
2. **Erste Fehlstelle (nachgewiesen, [P]):** Die Engine leitet die Bewegungsautorität *vor* der Erzählung aus der **Form** des Planner-Befehls ab, nicht aus Absicht und Topologie.
   - Dieselbe Absicht „in den Bau gehen“ ist als `go.to {new}` eine Bewegung mit Ankunftsrecht.
   - Als `go.to {scene}` ist sie ein Standpunkt ohne Ankunftsrecht.
   - **User25 M21/M22**, gleiche Originalerzählung und gleiche Originalextraktion:
     - mit der Originalform `{scene}`: 7 Ablehnungen, Alaric bleibt stehen;
     - mit `{new}`, ob mit oder ohne `within`: 0 Ablehnungen, Bau und Ankunft gebucht.
3. **Der Planner hat nicht „falsch verstanden“.** Seine eigenen Prompt-Zeilen legen die Form `{scene}`+`within` für den Bau nahe: Regel 7b, `LOCAL REACH` und `CURRENT HABITAT`. Drei für sich vernünftige Korrekturen schlossen danach den Weg, der in .159 und .207 frei beschriebene Baue zuverlässig gebucht hatte:
   - .277 löscht `within`;
   - OR282 begrenzt jede Annäherung im Habitat auf einen Standpunkt;
   - die Weltübernahme erkennt eine Annäherung nur über Wortgleichheit.
4. **Weitere nachgewiesene Ursachen**
   - **Wortgleichheit statt Bewegungsbezug:** Die Übernahme einer Annäherung verlangt, dass der Ortsname im Evidenzzitat steht. Selbst der exakte Ladenname scheitert auf .284, wenn das Zitat „The physiker's place …“ lautet.
   - **`tradeWalk` (.284):** Der Sonderweg heilt nur die Kombination „hinaus plus Suche“.
   - **Freie Dungeoneintritte:** User16/17/19 scheitern auch auf .284 mit den Originalbefehlen. Verdeckt ist das nur, weil Dungeons seit User21 über das HUD betreten werden.
   - **Szenenbindung:** Nach einer gebuchten Ankunft vergleicht die Engine Orte auf Gleichheit statt auf Enthaltensein. In User25 M18 wurden deshalb die Wölfe am gebuchten Bau verworfen.
   - **Gildenorte:** Eine Wortliste (`OUT_OF_TOWN`) legt sie auf die Reichsebene, wodurch bekannte Orte doppelt entstehen (User23).
5. **Verstärker**
   - Jede Klassenablehnung zieht im Mittel 3,5 abhängige Ablehnungen nach sich: 42 in 12 Fällen.
   - Ein Swipe kann einen Typisierungsfehler grundsätzlich nicht beheben, weil Interpretation und Autorität am Spielerzug gespeichert sind.
6. **Empfehlung: Variante A, „Ein Bewegungsvertrag, eine Ankunftsauflösung“.**
   - Eine Bewegungsabsicht ersetzt sieben Befehlsformen.
   - Standpunkt, Ankunft, Halt, Tor oder Ablehnung werden **einmal nach der Erzählung** entschieden, topologisch über das Enthaltensein im Rahmen und ohne Wortbedingungen.
   - Die Szenenbindung arbeitet über Enthaltensein.
   - Gildenorte werden strukturiert verankert.
   - Die erste Stufe braucht keine Planner-Änderung: Ein Adapter übersetzt die heutigen Formen. Sie lässt sich deterministisch an einem Originalkorpus abnehmen.
   - Kanonfragen (Text der .277-Regel, D3) gehen separat zur Entscheidung.

---

## 1. Quelleninventar und Statistik

### 1.1 Untersuchte Läufe [O]

Alle Läufe sind persönliche Spieltests mit menschlicher Eingabe.

**Nicht einbezogen**
- OpenRouter-Serien (KI-geführt)
- Replay- und Simulationsläufe
- User03, eine Produktfixture

Eigene Replays sind ausschließlich als [P] gekennzeichnet und zählen nicht als Lauf.

| Lauf | Ordner (`testrun_10b/…`) | Build | Quelle, Besonderheit |
|---|---|---|---|
| User01 | `archiv/user-20261104-162404` | .155 | `originals/chat.jsonl` |
| User02 | `archiv/user-20261105-050449` | .157 | `originals/chat.jsonl` |
| User04 | `archiv/user-20261106-072640` | .159 | `originals/chat.jsonl.gz` |
| User05 | `archiv/user-20261118-011503` | .202 | nur `phase_c_chat.jsonl` (kumulativ, enthält A/B) |
| User06 | `archiv/user-20261119-010838` | .203 | Originalexport |
| User07 | `archiv/user-20261121-171341-204` | .204 | nur `ORIGINAL_CHAT_PHASE2.jsonl` (kumulativ) |
| User08 | `user-20261122-161817-205` | .205 | |
| User09 | `user-20261123-042623-207` | .207 | |
| User10 | `user-20261123-075443-207` | .207 | |
| User11 | `user-20261124-014928-208` | .208 | |
| User12 | `user-20261125-005145-211` | .211 | Quellenarchiv-Zip, nur `phase-b` (kumulativ) |
| User13 | `user-20261125-212154-213` | .213 | |
| User14 | `user-20261126-010332-215` | .215 | |
| User15 | `user-20261126-085419-218` | .218 | |
| User16 | `user-20261126-233937-220` | .220 | |
| User17 | `user-20261128-051828-263` | .263 | |
| User18 | `user-20261128-163231-265` | .265/.266 | `originals_266`; gemeinsames Präfix von 29 Nachrichten mit .265, die abweichenden .265-Züge enthalten keine Bewegung |
| User19 | `user-20261129-004725-268` | .268 | |
| User20 | `user-20261129-173129-270` | .270 | |
| **User21** | `user-20261130-143042-276` | .276 | `originals` + `fortsetzung_2` (M49–M78, eigene Fortsetzung, gezählt mit Offset 49) |
| **User22** | `user-20261130-195255-277` | .277 | |
| **User23** | `user-20261202-141141-283` | .283 | Vollerhebung |
| **User24** | `user-20261202-204327-283` | .283 | Vollerhebung |
| **User25** | `user-20261203-033638-284` | .284 | Vollerhebung, 2 Swipe-Antworten (M18, M22) |

### 1.2 Zählregeln

- **Bewegungsversuch:** ein Spielerzug, der eine der folgenden Bedingungen erfüllt:
  - Er enthält einen Bewegungsbefehl (`go`, Reise, HUD-Reise).
  - Er erhält eine Bewegungsfreigabe (`approach`, `roam`).
  - Eine seiner Antworten bucht eine Ankunft oder lehnt eine ab. Das gilt für die gewählte Antwort ebenso wie für Swipe-Alternativen.
- **Messpunkt** ist die gewählte, aktive Antwort. Swipe-Alternativen werden gesondert gezählt. Kumulative Exporte zählen einmal.
- **Ergebnisarten**
  - **gebucht:** Ortswechsel übernommen.
  - **ohne Ortswechsel:** Weder Erzählung noch Weltübernahme ergeben einen anderen Ort, etwa ein Standpunkt am Schalter oder eine Suche ohne Ankunft.
  - **nicht gebucht:** Die Ankunft wurde abgelehnt (`no_go`, `passage`, `place`, `dungeon_way`, `arrival_evidence`), ohne Ortswechsel.
  - **teilweise gebucht:** Ein Ortswechsel wurde gebucht, ein Teil davon (Halt, Szene, weitere Ankunft) aber abgelehnt.
  - **falsch gebucht:** Der Ortswechsel wurde gebucht, aber auf eine falsche Identität. Diese Einordnung ist manuell.
- **Kanongemäß:** Die Ablehnung entspricht D2/D3 aus `02_DESIGN_KANON.md`. Bezahlen, Suche und Zustimmung einer NPC bewegen Alaric nicht. `no_go` ist dort kein Fehler, aber Reibung.
- **Abhängige Ablehnungen:** `scene_context`, `standpoint_evidence`, `time_authority`, `creature_continuity`, `npc_continuity`, `quest_dependency` und `past_stop` in derselben Antwort.
- **Schweregrad**
  - **S0:** ohne Wirkung
  - **S1:** korrigierbare Reibung
  - **S2:** Reibung mit Zusatzaufwand (Swipe, Zusatzzug, verlorene Folgen)
  - **S3:** anhaltende Blockade über mehrere Versuche
  - **S4:** Der Lauf endet unmittelbar danach.

### 1.3 Ergebnis je Lauf [O]

| Lauf | Build | Spielerzüge | Bewegungsversuche | davon HUD | gebucht | ohne Ortswechsel | kanongemäß abgelehnt | Klassenfehler | abhängige Ablehnungen in Klassenfehlern |
|---|---|---:|---:|---:|---:|---:|---:|---|---:|
| User01 | .155 | 37 | 12 | 0 | 10 | 0 | 1 | 1 (M73) | 4 |
| User02 | .157 | 37 | 14 | 0 | 11 | 1 | 2 | – | – |
| User04 | .159 | 46 | 16 | 0 | 13 | 3 | 0 | – (1 Swipe-Alternative, M47) | – |
| User05 | .202 | 26 | 7 | 0 | 7 | 0 | 0 | – | – |
| User06 | .203 | 12 | 3 | 0 | 3 | 0 | 0 | – | – |
| User07 | .204 | 31 | 12 | 0 | 8 | 3 | 1 | – | – |
| User08 | .205 | 32 | 12 | 0 | 9 | 3 | 0 | – | – |
| User09 | .207 | 13 | 5 | 0 | 5 | 0 | 0 | – | – |
| User10 | .207 | 15 | 6 | 0 | 5 | 1 | 0 | – | – |
| User11 | .208 | 13 | 5 | 0 | 3 | 0 | 0 | 2 (M17, M19) | 9 |
| User12 | .211 | 74 | 24 | 0 | 20 | 2 | 2 | – | – |
| User13 | .213 | 11 | 2 | 0 | 2 | 0 | 0 | – | – |
| User14 | .215 | 13 | 3 | 0 | 3 | 0 | 0 | – | – |
| User15 | .218 | 63 | 20 | 0 | 15 | 3 | 1 | 1 (M125) | 6 |
| User16 | .220 | 19 | 6 | 0 | 3 | 1 | 0 | 2 (M35, M37) | 8 |
| User17 | .263 | 11 | 5 | 0 | 4 | 0 | 0 | 1 (M21) | 3 |
| User18 | .265/.266 | 46 | 12 | 0 | 10 | 2 | 0 | – | – |
| User19 | .268 | 11 | 5 | 0 | 3 | 1 | 0 | 1 (M21) | 2 |
| User20 | .270 | 26 | 8 | 0 | 6 | 1 | 0 | 1 (M49, teilweise) | 0 |
| User21 | .276 | 39 | 12 | 9 | 9 | 3 | 0 | – | – |
| User22 | .277 | 31 | 8 | 7 | 7 | 1 | 0 | – | – |
| User23 | .283 | 22 | 8 | 7 | 7* | 1 | 0 | 1 (M15, falsch gebucht) | 0 |
| User24 | .283 | 31 | 12 | 9 | 10 | 0 | 1 | 1 (M61) | 4 |
| User25 | .284 | 11 | 4 | 2 | 2 | 1 | 0 | 1 (M21), dazu 1 Swipe-Alternative (M17) | 6 |
| **Summe** | | **670** | **221** | **34** | **175** | **27** | **8** | **12** | **42** |

\* Darin ist User23 M15 enthalten, der Zug, der als „falsch gebucht“ zählt.

**Kennzahlen mit Nenner**
- **Untersuchte Läufe:** 24 (davon 3 in Vollerhebung, 21 historisch).
- **Läufe mit Klassenfehler in der gewählten Antwort:** 10 von 24, nämlich User01, 11, 15, 16, 17, 19, 20, 23, 24 und 25. Bei User04 tritt der Fehler nur in einer verworfenen Swipe-Antwort auf.
- **Betroffene Bewegungsversuche:** 12 von 221 (5,4 %). Mit den kanongemäßen Ablehnungen sind es 20 von 221 (9,0 %).
- **Aufteilung der 12:** 9 nicht gebucht, 2 teilweise gebucht, 1 falsch gebucht.
- **Abhängige Ablehnungen:** 42 in 12 Klassenfehlern (3,5 je Fehler); 16 in 8 kanongemäßen Fällen.
- **Hilfe durch Swipe:**
  - In 2 Fällen enthielt die erste Antwort den Fehler und der Swipe löste ihn: User04 M47, User25 M17.
  - In 1 Fall halfen zwei Antworten nicht: User25 M21.
- **Hilfe durch zusätzliche Spielereingabe**
  - geholfen hat sie in User11 M19 nach M17 (erneuter GO, dann teilweise gebucht), User12 M101/M103 nach M99 (Laden selbst gewählt; nach einer Unterbrechung auf dem Weg in M104 angekommen) und User23 M21 nach M19 (zusätzliche Reise);
  - nicht geholfen hat sie in User20 M51 nach M49 (Abgabe abgelehnt).
- **Folgeprobleme**
  - verworfene NPCs, Gegner, Fakten und Hinweise (alle Fälle mit Abhängigen);
  - verweigerte Gildenabgabe (User20 M51, User23 M19);
  - verworfenes Questdetail und verworfene Personen in der Kapelle (User11 M19).
- **Runende unmittelbar nach dem Fehler (S4):** 8 von 24 Läufen, nämlich User01 (M73), User15 (M125), User16 (M37), User17 (M21), User19 (M21), User20 (M51 nach M49), User24 (M61) und User25 (M21).
  - Ursächlich belegt ist das bei User16 (Review), User24 und User25 (Feedback: „direkt im letzten Run haben wir auch mit so einem aufgehört“, „ich werde jetzt hier stoppen da ich genervt bin“).
  - Bei den übrigen ist der Zusammenhang nur zeitlich.

### 1.4 Ergebnis nach Eingabeform [O]

| Eingabeform (Planner-Befehl) | n | gebucht | ohne Ortswechsel | kanongemäß | nicht gebucht | teilweise |
|---|---:|---:|---:|---:|---:|---:|
| HUD-Reise (bekannte ID) | 34 | 34 | 0 | 0 | 0 | 0 |
| Text, bekannte ID | 79 | 75 | 2 | 0 | 0 | 2 |
| Text, `go.to {new}` | 62 | 56 | 2 | 0 | 4 | 0 |
| Text, `go.to {new}` + `within` | 8 | 6 | 2 | 0 | 0 | 0 |
| Text, `go.to {scene}` (± `within`) | 9 | 0 | 7 | 0 | 2 | 0 |
| Text, Suche/Streifen (`roam`) | 18 | 4 | 14 | 0 | 0 | 0 |
| Text, kein GO-Befehl | 11 | 0 | 0 | 8 | 3 | 0 |

**Lesart**
- **`{new}`:** Die 4 Ausfälle sind ausschließlich freie Dungeoneintritte (K2).
- **`{scene}`:** In 7 von 9 Fällen war kein Ortswechsel gemeint, etwa der Schritt zum Schalter. In den 2 Fällen, in denen der Spieler wirklich irgendwo hinein wollte, wurde nichts gebucht.
- **Gewöhnung an das HUD:** In User21–User25 liefen 34 von 44 Bewegungen über das HUD. Diese Gewöhnung verdeckt die Klasse.

---

## 2. Fehlerklassen und Fälle

### 2.1 Klassen

| Klasse | Beschreibung | Fälle (gewählte Antwort) | Status auf .284 |
|---|---|---|---|
| **K1** Formgebundene Bewegungsautorität | Freier Zielort ohne bekannte ID. Der Planner liefert `{scene}`, die Engine macht daraus einen Standpunkt. Die erzählte Ankunft wird mit `no_go` abgelehnt, die Folgen fallen. | User24 M61, User25 M21. Vorstufe: User21 M55 (.276: „needs a focus“, ohne Folge) | User24-Form durch `tradeWalk` geheilt, Nachbarformen nicht ([P] 5.2). User25 offen. |
| **K2** Freier Dungeoneintritt | Die Erzählung führt in einen bekannten Dungeon, der Schritt nennt ihn nicht als Ziel. `passage`-Ablehnung („lies in …, where he did not set out for“) plus Abhängige. | User11 M19, User16 M35/M37, User17 M21, User19 M21. Swipe-Variante: User04 M47 | weiterhin vorhanden ([P] 5.3); durch HUD-Nutzung verdeckt |
| **K3** Gewählte Bewegung ohne Befehl | „make my way over“, Mitgehen mit NPC (Kanon D2: Folgen ist GO). Der Planner liefert keinen Befehl, die erzählte Ankunft wird mit `no_go` abgelehnt. | User01 M73, User11 M17, User15 M125 | Narratorzeile weist .284 an, nicht zu bewegen. Ob der .284-Planner GO liefert, ist offen. |
| **K4** Szenenbindung nach gebuchter Ankunft | Die Ankunft am neuen Unterort wird gebucht, die dort erzählten Anwesenden werden verworfen. | User25 M17 (erste Antwort; durch Swipe ersetzt) | vorhanden ([P] 5.4) |
| **K5** Doppelte Ortsidentität | Gildengenerierter Jagdort auf Reichsebene neben dem bekannten Stadtrand-Ort gleichen Inhalts. | User23 M15 → M19 → M21 | vorhanden ([S] 3.D) |
| **K6** Teilbuchung beim Dungeonrückweg | Aus „hinaus und zur Halle“ entstand ein Halt in Abschnitt 2, die Abgabe wurde verweigert. | User20 M49 | **auf .284 behoben** ([P] 5.5) |
| **K7** Kanongemäße Ablehnung mit Reibung | Bezahlen, Suche oder Zustimmung einer NPC; der Erzähler bewegt Alaric trotzdem. | User01 M59, User02 M55/M67, User07 M9, User12 M91/M99, User15 M73, User24 M59 | regelgemäß. Die Reibung entsteht durch die Kaskade, nicht durch das `no_go`. |

### 2.2 Fallmatrix [O]

Spalten: N = Narration, E = Engine-Zustand danach.

| Lauf · Build · Msg | Eingabe (Auszug) | Ziel | N | E | Klasse | Folgen | Schwere |
|---|---|---|---|---|---|---|---|
| User25 · .284 · M21/M22 | „*i walk into the den*“ | Wolfsbau im Jagdgebiet | Version 2 (aktiv): Weg hinauf, Baumündung, Platte stürzt (PULSE-Hindernis). Version 1: Bau gesehen, Zugang beschrieben. | bleibt im Jagdgebiet; `auth.approach`, `gos=[]` | K1 | Version 2: `no_go` + `time_authority` + 4× `scene_context` (Merkmale, Durchgang, Hinweis) + `standpoint_evidence`. Version 1: `no_go` am eigenen Ort, Bau als gemeldeter Ort mit Link und Merkmal gebucht | S4 (Lauf endet, Feedback) |
| User25 · .284 · M17/M18 | „*i follow the tracks in the ground*“ | Spuren folgen | Version 1: zum Bau unter dem Granitfelsen, drei Wölfe. Version 2 (aktiv): Wolf an der Straße. | Version 1: Bau gebucht, Wölfe verworfen. Version 2: konsistent | K4 (nur Version 1) | 2× `creature.new`, 2× `aware`, `hostile` (`scene_context`) | S2 (Swipe half) |
| User24 · .283 · M61/M62 | „*… i leave the Bath and look for a store to sell my loot at*“ | Laden in Glassmere | Weg hinaus, Physikerladen, Gespräch | bleibt im Badehaus | K1 | `no_go`, `person.new`/`aware`/`fact` (`scene_context`), `standpoint_evidence`. Narratorzeile versprach „show his actual arrival there“. | S4 (Lauf endet) |
| User24 · .283 · M59/M60 | „*i pay the 8 copper* ill take the private one then“ | privates Bad | geht ins Hinterzimmer | bleibt | K7 | `no_go` + 1 `scene_context` | S1 |
| User24 · .283 · M55 | „… looking for a public bath“ | Badehaus | Ankunft | gebucht (`{new}`) | – | Angebot wegen Verkäufer-ID abgelehnt (nicht Bewegung) | S0 |
| User23 · .283 · M15–M21 | HUD „Reise: the plots by the public roadside verge …“ | Grenzstein-Auftrag | Ankunft am Feld | gebucht auf `realm.duskreach.the_plots_…` (Jagdhabitat), nicht `loc.ashbridge.verge` | K5 | M19 Abgabe verweigert („has not arrived at public roadside verge“), M21 zusätzliche Reise | S2 |
| User23 · .283 · M7 | „*i walk up to the counter* …“ | Schalter | Schritt zum Tresen | Standpunkt | – | 1× `standpoint_evidence` ohne Wirkung | S0 |
| User22 · .277 | 8 Versuche (7 HUD) | – | – | alle gebucht | – | – | – |
| User21 · .276 · M55 | „*i walk towards the mound*“ | Grabhügel im Feld | – | .276: „A local approach needs a focus“ | Vorstufe K1 | keine Folge; Anlass für .277 R2-08 | S1 |
| User20 · .270 · M49 | „*i turn back and exit the dungeon … back to the guild hall and turn the quest in*“ | Gildenhalle | Rückweg bis zur Halle | von Abschnitt 4 aus Halt in Abschnitt 2 (`arrival_evidence`); die erzählte Ankunft an der Halle wurde nicht gebucht | K6 | M51 Abgabe und Brett verweigert | S4 (letzter Zug) |
| User19 · .268 · M21 | „*i walk down the steps*“ | Dungeon (Mossback) | erste Galerie | bleibt in der Höhle (`{new}` „steps down beyond the stone door“) | K2 | `passage` + `fact`/`thread` (`scene_context`) + `arrival_evidence` + `travel_time` | S4 (letzter Zug) |
| User17 · .263 · M21 | „*i enter the dungeon*“ | Katakomben | erste Halle | bleibt am Treppenabsatz (`{new}` „the dungeon beyond the iron-banded door“) | K2 | `passage` + 3× `scene_context` + `arrival_evidence` | S4 (letzter Zug) |
| User16 · .220 · M35/M37 | „*i sneak towards the other voices*“ / „*… closer to the goblins*“ | Goblins im Stollen | Stollenmund / verkohlter Türsturz | bleibt draußen (`{new}` „toward the voices“) | K2 | je `passage` + 3–5 Abhängige; zwei ergebnislose Versuche | S3 → S4 (Review: Abbruch) |
| User15 · .218 · M125 | „*… as i walk to the heavy man and offer my hand*“ | Hargun & Sons | im Laden, Verkaufsgespräch | „NOTHING TO BOOK“; bleibt im Marktviertel | K3 | `no_go` + 6× `scene_context` (Person, Gebot, Fakten) | S4 (letzter Zug) |
| User12 · .211 · M99 | „*i look for a smith*“ | Schmied | geht zur Schmiede | Suche, kein GO | K7 | `no_go`; M101 wählt der Spieler den Laden selbst (GO); Unterbrechung auf dem Weg, Ankunft erst mit M103/M104 | S1 |
| User11 · .208 · M17 | „lets go ill help you out for the part“ | Bren nach Hause begleiten | Hütte an der Kapelle | „NOTHING TO BOOK“ | K3 | `no_go` + 6× `scene_context` (Personen, Quest, Gedächtnis) | S2 |
| User11 · .208 · M19 | „*… make my way towards the dungeon again*“ | Katakomben | Kapelleninneres, dann Eintritt | Abschnitt 1 gebucht, Kapellenszene abgelehnt | K2 | `passage`, Questdetail, `person.new`, `leave` (`scene_context`) | S2 |
| User04 · .159 · M47 | „… walk towards the location marked as WARDEN“ | Raum im Dungeon | Version 1: Wachgalerie. Version 2: Halle des Wächters | Version 1 abgelehnt, Version 2 gebucht | K2 (Swipe) | Version 1: `passage` + 4× `scene_context` | S2 (Swipe half) |
| User01 · .155 · M73 | „ill go now *i say and make my way over …*“ | Hügelgräberfeld | Annäherung an die Ghule | kein Befehl | K3 | `no_go` + 4 Abhängige | S4 (letzter Zug) |
| User01/07/12/15 · M59/M9/M91/M73 | „just the room *pay*“ u. ä. | Zimmer | geht hinauf | bleibt (D3) | K7 | 0–2 Abhängige | S1 |
| User02 · .157 · M55/M67 | Gespräch; Beute zeigen | – (keine Bewegung gewählt) | NPC führt ins Hinterzimmer | bleibt (D2) | K7 | 4 bzw. 7 Abhängige | S1 |

### 2.3 Historische Phasen [O]

| Phase | Läufe | Bild |
|---|---|---|
| vor .190 (.155–.159) | User01, 02, 04 | Freitext-GO meist gebucht. Baue und Teilbereiche über `{new}`+`within` (User04: „east cut“, „pool“). Fehler: fehlender Befehl (User01 M73) und erzählte Zimmer (D3). |
| .190–.220 (Ortsbuch, Bewegungsnachweis) | User05–16 | Stabil für Stadt und Läden über `{new}` (User08, 12, 15). User10 bucht ein Wespennest über `within`. Neu: Dungeonzugang über erzählte Eingänge scheitert (User11, User16). |
| .263–.270 (Ortsidentität, Szenenautorität G2/G3) | User17–20 | Ortsidentität am Zugang verbessert. K2 bleibt (User17, User19). User19 M19 „go inside the hole“ über `{new}` gebucht. User20 zeigt K6. |
| .276/.277 (HUD-Ortswahl, R2-08) | User21, 22 | Bewegung fast nur über das HUD, fehlerfrei. Freitext-Fokus im Habitat (User21 M55) als Auslöser für .277. |
| .283/.284 (OR282, User24-Fachplan) | User23–25 | HUD fehlerfrei. Jede freie Ortswahl ohne ID gerät in K1, K4 oder K5. |

---

## 3. Technische Analyse

### A. HUD gegenüber Freitext [S][P]

**HUD**
- Das HUD erzeugt über `travel_options.js` (`travelCommands`) immer `go` mit **bekannter ID**.
- Damit gilt der GO-Pfad mit `auth.gos` und `allowedArrival` für ein festes Ziel. Er ist in allen 34 Fällen stabil.
- Das HUD kennt nur bekannte Orte. Neue Orte sind deshalb **ausschließlich** per Text erreichbar, und genau dort liegt die Klasse.

**Gegenprobe [P]** (`hud.mjs`, User25 nach M22, Antwortversion 1, in der der Bau als gemeldeter Ort entsteht)
- Das HUD bietet „wolf den beneath the fallen stone“ als Reise an.
- **HUD-Wahl:** `GOES`, `gos=[[den, travel]]`.
- **Text „walk into the den“ in Plannerform `{scene}`+`within`:** `LOCAL APPROACH … he stays at …`, `gos=[]`.
- **Text mit bekannter ID:** wie HUD.

**Ergebnis:** Dieselbe Wahl hängt am Eingabeweg. Das widerspricht Kanon .245: „Belegte Hindernisse, Dungeonzugang, Reisezeit und Ereignisse gelten auf beiden Eingabewegen.“

**Nebenbefund:** Für einen Bau dreißig Schritte entfernt setzt das HUD Modus `travel`, also eine Reiseetappe mit PULSE-Rahmen. Die Granularität bleibt *offen*.

### B. Planner [S][O]

Der Planner kann eine Bewegung in mindestens neun Formen ausdrücken:
- `go` mit ID
- `go {new}`
- `go {new}`+`within`
- `go {scene}`
- `go {scene}`+`within`
- `go {new:"on"}` (Dungeonabschnitt)
- `journey.continue`
- `activity search` (`roam`)
- kein Befehl

Welche Form gilt, regeln mehrere Prompt-Zeilen. Sie entstanden zu unterschiedlichen Zeitpunkten:

| Regel | Entstehung | Inhalt |
|---|---|---|
| `CURRENT HABITAT` (planner.js L392) | .115, 29.10. | „A GO following this population's signs to a local den or part uses within:<habitat>“. Die Zielform wird nicht genannt. |
| Extractor `LOCAL HUNT EXPLORATION` (extract.js L202) | .115 | „a newly reached den … keeps the stated habitat id as parent … Arrive is still required.“ |
| Regel 7b (planner.js L86) | 27.11. (`58fbd356`) | „Within this scene go.to = {"scene": …} for an actual approach.“ |
| `LOCAL REACH` (planner.js L390) | OR282 (`825860c6`, 02.12.), User24 (`2dcdcd7a`) | Im Habitat: „go.to {"scene": …} keeps him at <habitat>, a standpoint within it. Setting out for a destination beyond it is a journey: … {"new": …}“ |

**Nachgewiesen:** Für „walk into the den“ im Habitat legen die Regeln zusammen genau `{scene}`+`within` nahe, und diese Form hat der .284-Planner geliefert.

Die frühere Planner-Messung (Phase 1, [F]: „92,9 % richtig“) erfasst dieses Problem nicht. Die Absicht wurde richtig erkannt (lokale Bewegung im Habitat), die Autorität hängt aber an der Form.

**Dungeon:** Ein Hinweis auf den Dungeonzugang erscheint nur, wenn Alaric *am Tor selbst* steht (`atDungeonGate`, planner.js L387). Vom Treppenabsatz, aus der Höhle oder vom Hang liefert der Planner `{new:"the dungeon beyond the iron-banded door"}` statt der Dungeon-ID (User17, User19).

**Mitgehen (D2):** „Ich folge ihr zur Halle“ ist laut Kanon ein GO. User11 M17 und User15 M125 lieferten keinen Befehl.

### C. Bewegungsautorität [S]

Ablauf im GO-Handler (`commands.js`):

1. **L930 (.277, R2-08):** `within` wird entfernt, wenn es Vorfahre des eigenen Ortes ist und das Ziel `{scene}` lautet.
2. **L951–L965:** `{scene}` wird zu `ctx.auth.approach = {focus, at}`, also **ohne** Eintrag in `auth.gos`.
   - Die Narratorzeile kommt aus `localReach` (movement.js L35–L40).
   - In einer Siedlung lautet sie „if the way takes him to a site of X, show his actual arrival there“.
   - In Populationshabitat oder Dungeon (`localRestricted`) lautet sie „he stays at …: his standpoint changes within it, and no other place is reached“.
3. **L1072–L1080:** Ein `within`-Pfad („LOCAL HUNT EXPLORATION“) gilt nur, wenn `within` erhalten bleibt, eine Population in der Linie liegt und das Ziel unbekannt ist. Durch Schritt 1 wird er für `{scene}` nie erreicht.
4. **`{new}`:** wird zu `auth.gos[]` mit `scope` (`newPlaceScope`) und Modus aus `stepFields` (movement.js L41).

**Weltübernahme (`world.js`)**
- **L141:** Die Firewall erhält `auth.go = gos.length > 0`.
- **firewall.js L432–L443:** Eine Ankunft ohne `auth.go`, ohne `auth.roam` und ohne `ctx.continuation` wird mit `no_go` abgelehnt.
- **L477:** Für eine Annäherung ist `reportedContinuation` (travel_continuation.js L80–L125) der einzige Weg zu `ctx.continuation`.
- `reportedContinuation` verlangt nacheinander:
  - genau eine Ankunft;
  - keinen GO im Zug;
  - dass der Ortsname den Fokus enthält (L106: `has(label, frame.to)`);
  - dass das Evidenzzitat den Ortsnamen enthält (L113);
  - dass vor dem Namen ein Ankunftsverb aus einer festen Liste steht (`atStop`, L111) oder eine Präposition.

  Das sind drei Wortbedingungen.
- **L1724–L1736:** Eine angenommene Fortsetzung wird zusätzlich auf `localReach` und `localRestricted` begrenzt. Im Habitat gibt es daher nie eine Ankunft über eine Annäherung.
- **L1774:** `allowedArrival` (movement.js L282–L322) ist der eigentliche Bewegungsnachweis für GO-Schritte. In einem Dungeon, der nicht Ziel des Schritts ist, wertet er die Dungeonzugehörigkeit als **Gegenbeweis** (L321: „lies in …, where he did not set out for“).

**Sonderwege**, die dieselbe Frage („durfte er dorthin?“) zusätzlich beantworten:
- `tradeWalk`: commands.js L2569, travel_continuation.js L94–L102, world.js L551–L580 und L1738–L1757
- `otherShop`, `metInside`
- `stayFix`
- Zimmer und Rast nach D3
- `camp.approach`
- `forced_by` mit Erzählnachweis
- PULSE-Halt

### D. Ortsmodell und Identität [S][O]

**ID-Schemata**
- `loc.<slug>`
- `<parent>.<slug>`
- `realm.<realm>.<slug>`
- Dungeonabschnitte `<dungeon>.l<k>_s<n>`

Elternknoten kommen vom Extractor (`{new:{name,kind,parent}}`) oder vom Generator.

**Wiedererkennung über Namen und Wortlisten**
- `resolvePlaceRef` arbeitet über Namen.
- `gateAlias` und `GATE_WORDS` (movement.js) arbeiten mit einer Regex.
- `entersThisDungeon(c.quote, …)` (commands.js L1075) prüft das Zitat.
- `townSite`/`OUT_OF_TOWN` (guild.js L947–L955) ist eine Regex über Richtungs-, Weg- und Feldwörter.

**User23 (K5, nachgewiesen)**
- Die Gilde legte für den Schlangenauftrag „the plots by the public roadside verge outside Ashbridge“ an:
  - wegen „outside“ als Habitat auf Reichsebene (`realm.duskreach.the_plots_…`, `by: guild`, `population: adder`);
  - der Auftrag „Check the Verge Boundary Stone“ verlangt aber den bekannten Siedlungsort `loc.ashbridge.verge`.
- Beide stehen als getrennte Ziele im HUD. Der Spieler wählte den falschen, die Abgabe wurde verweigert.
- Der Generator kannte den Bezugsort, weil er den Namen relativ zu ihm bildete. Diese Struktur geht verloren, und eine Wortliste ersetzt sie.

**Gegenprobe [P]:** Ein neu erzählter Bau wird korrekt unter das Habitat gehängt (`loc.wolf_den_mouth_in_the_hillside`, `parent` = Habitat). Die Hierarchie funktioniert also, sobald die Ankunft zugelassen ist.

### E. Narrator und Extractor [S][O][P]

**Narrator**
- **Siedlung:** Die `LOCAL APPROACH`-Zeile verspricht eine Ankunft („show his actual arrival there“). Die Welt nimmt sie aber nur bei erfüllter Wortbedingung an.
  - User24 M62 (.283) zeigt den Widerspruch.
  - Gegenprobe [P] auf .284 mit dem exakten Ladennamen als Fokus: Die Zeile verspricht die Ankunft, die Welt lehnt sie wegen `no_go` ab, weil X „The physiker's place …“ zitiert (Abschnitt 5.2).
- **Habitat:** Die Zeile verbietet die Ankunft („no other place is reached“). Der Narrator folgt dennoch der Spielerabsicht (User25 M22 „the den mouth opened … like a broken tooth“).
  - Zeile und Spielerwort widersprechen sich, und das Modell entscheidet sich für den Spieler.

**Extractor**
- Er meldet in beiden Fällen sachlich richtig `arrive` mit neuem Ort und Elternknoten.
- Gegenprobe [P]: Seine Meldung ist mit GO-Autorität ohne jede Korrektur buchbar.
- **Vertragslücke:** Das obere `scene`-Feld (Schema extract.js L167) hat keine definierte Bedeutung, nur „optional place-ref“.
  - Die Welt wendet es auf alle Deltas nach der letzten Ankunft an (world.js L447–L448).
  - In User25 M18, Version 1, setzte X `scene` = Habitat, der gebuchte Ort war der Bau darin. Folge: K4.

### F. Firewall und World-Buchung [S][O]

**Primärablehnungen**
- `no_go` (Firewall)
- `passage` (`allowedArrival`, `sectionArrival`, Fortsetzungsgrenze)
- `place`
- `arrival_evidence` (Extractor meldet `arrived:true` ohne `arrive`)

**Abhängige Ablehnungen**
- **`scene_context`**, world.js L1570–L1583:
  - „ambiguous local scene after an unconfirmed arrival“ für alle örtlichen Deltas ohne eigene Szene, sobald eine Ankunft fehlt;
  - „the narrative setting is not the location reached at this step“ bei Szenenungleichheit.
- **`standpoint_evidence`** (L2981)
- **`time_authority`** (L1628/L1634)

Auf die 12 Klassenfehler kommen 42 abhängige Ablehnungen, auf die 8 kanongemäßen Fälle weitere 16. Sie treffen auch Inhalte, die am gesicherten Standort genauso gelten würden. Beispiel: der Hinweis auf ein Geräusch im Bau (User25 M22), den Alaric an der Mündung hört.

Der Kanon („Inhalte eines unerreichten Ortes bleiben gesperrt“) rechtfertigt die Sperre für Inhalte *am unerreichten Ort*. Die heutige Regel ordnet aber jedes ortlose Delta dem unerreichten Ort zu.

### G. Szene und Anwesenheit [S][P]

- **Szenenfelder:** `scene.at` ist der genaue Ort, `scene.location` die Reichsebene.
- **Populationstiere:** `entity.location` = Reich, `population_at` = Habitat.
- **Szenenabgleich:** `sceneMatches` (world.js L540–L543) vergleicht mit `samePlace`, also auf **Gleichheit**.
  - Ein Ort *im* Habitat (Bau) und das Habitat selbst sind nicht gleich, deshalb werden die Wölfe am Bau verworfen (K4).
  - Nachgewiesen durch Wiedergabe von User25 M18, Version 1: 1× `creature.new`, 2× `aware`, 1× `hostile` abgelehnt. Archiviert waren 5 Ablehnungen, die zweite `creature.new` fiel dort zusätzlich.
- **Nach gebuchter Ankunft im Bau** (Gegenprobe Variante C) wird `scene.present` zurückgesetzt: Nur Alaric bleibt anwesend. Ob die Habitatpopulation im Bau korrekt neu erscheint, ist *offen*.

### H. Persistenz, Fold, Swipe, Revision [S][O]

- Events liegen an der Spielernachricht (Interpretation, Autorität, Würfel) und am jeweiligen Swipe der Antwort (Weltübernahme). Der Fold ist deterministisch (host.js L174 ff.).
- In keinem Lauf fand sich ein bewegungsspezifischer Persistenzfehler.
- **Swipe und Regenerate verwenden die gespeicherte Interpretation weiter** (runtime.js L858–L860). Ein falsch typisierter Bewegungsbefehl (K1, K3) ist durch Swipe **nicht** behebbar.
  - User25 M21: beide Antwortversionen abgelehnt.
  - Nur eine Änderung des Spielertexts erzeugt eine neue Auflösung (`input_hash`).
- **Teilbuchungen:**
  - Ein von außen gesehener Zugang legt einen gemeldeten Ort samt Link und Merkmal an (User25 M22, Version 1). Das ist kanongemäß.
  - Das HUD bietet ihn danach als Reise an (Abschnitt A).

---

## 4. Ursachenbaum

**Gemeinsame Wurzeln**
- **R0:** Die Bewegungsautorität hängt an der Form des Befehls, nicht an Absicht und Topologie.
- **R1:** Zuordnung und Identität laufen über Wörter statt über Struktur.
- **R2:** Abhängige Ablehnungen sind nicht örtlich begrenzt.

```
R0 Autorität = Form des Befehls (vor der Erzählung festgelegt)
├─ K1 freier Zielort → {scene} → Standpunkt → no_go
│   ├─ Verstärker: Prompt 7b + LOCAL REACH + CURRENT HABITAT legen {scene}+within nahe
│   ├─ Verstärker: .277 löscht within (commands.js L930)
│   ├─ Verstärker: OR282 localRestricted macht Habitat zur Standpunktgrenze (movement.js L35, world.js L1731)
│   ├─ Verstärker (R1): Übernahme nur über Wortgleichheit (travel_continuation.js L106/L111/L113)
│   └─ Verstärker (R2): Abhängigenkaskade (world.js L1570–L1583, L2981)
├─ K2 freier Dungeoneintritt → {new} ohne Dungeonziel → passage
│   └─ Verstärker: Zugehörigkeit als Gegenbeweis (movement.js L321); Tor-Erkennung über Wortlisten (gateAlias, entersThisDungeon)
├─ K3 gewählte Bewegung ohne Befehl → no_go
│   └─ Verstärker: Swipe wiederholt nur die Erzählung (runtime.js L858)
R1 Identität über Wörter
├─ K5 Gildenort per OUT_OF_TOWN-Regex auf Reichsebene (guild.js L947–L955) → doppelter Ort
R2/Szenenbindung über Gleichheit
└─ K4 answer.scene = umgebender Ort ≠ gebuchter Unterort → Anwesende verworfen (world.js L447, L540)
```

### 4.1 K1 – Formgebundene Bewegungsautorität

**Originalfall:** User25 M21/M22 (.284) und User24 M61/M62 (.283) [O].

**Codepfad**
1. planner.js L86, L390, L392
2. commands.js L930 (`within` entfernt), L951–L965 (`auth.approach`, Zeile „stays“ bzw. „show his arrival“)
3. world.js L477, dann travel_continuation.js L87–L125: Rückgabe `null`
4. firewall.js L439 `no_go`
5. world.js L1570–L1583 `scene_context`, L2981 `standpoint_evidence`

**Erste Fehlstelle:** commands.js L951 ff. bindet die Ankunftsberechtigung an die Befehlsform *nachgewiesen*. Belege [P]:
- User25: `{scene}` ergibt 7 Ablehnungen. `{new}`+`within` und `{new}` ergeben je 0 Ablehnungen.
- User24 auf .284: `{scene}` mit exaktem Ladennamen und `{scene}` „out of the bathhouse“ ohne Suche ergeben je 5 Ablehnungen. Bekannte ID ergibt 0.

**Verstärker:** siehe Baum. Jeder Verstärker ist einzeln *nachgewiesen* (Abschnitte 3.B, 3.C, 5.1, 5.2).

**Warum die Tests versagten**
- `tests/v4/r277_local_go.test.js` L27–L46 legt für User21 M55 fest, dass eine Annäherung im Populationshabitat **keinen** Ortswechsel erzeugt („a standpoint in the scene, no move to another place“).
  - Das ist für „towards the mound“ richtig. Genau diese Festlegung blockiert aber „into the den“.
  - Der Test prüft nur die Befehlsseite und spielt nie eine Antwort ab, die einen Unterort betritt.
- `tests/v4/r282_or282.test.js` L115–L151 prüft Zeilentexte und eine einzige Übernahme in einer Stadt.
- **Kein Test kreuzt** Absicht × Befehlsform × Ortsart × erzählten Ausgang. Damit schreiben die Tests die Formabhängigkeit fest.

**Warum die Fixes versagten**
- R2-08, B03/C05 und `tradeWalk` fügen je eine formgebundene Annahmeregel hinzu.
- Sie heilen jeweils die Eingabeform des Originalfalls. Benachbarte Formen bleiben abgelehnt; [P] 5.2 zeigt drei Beispiele.
- Seit .190 betrafen 15 Commits `movement.js` und 13 Commits `travel_continuation.js`, ohne dass die Klasse kleiner wurde.

### 4.2 K2 – Freier Dungeoneintritt

**Originalfälle:** User16 M35/M37, User17 M21, User19 M21 und User11 M19 [O].

**Codepfad**
1. Planner liefert `{new:"…"}`.
2. commands.js: `gos` mit `scope`.
3. world.js L1774: `allowedArrival`.
4. movement.js L303/L321: `roomElsewhere`, Ergebnis `passage`.
5. world.js L1570 ff.: Abhängige.

**Erste Fehlstelle:** Die Engine *weiß*, dass der erzählte Raum zu einem bekannten Dungeon gehört, denn die Ablehnung nennt ihn. Sie nutzt diese Zugehörigkeit aber nicht zur Zuordnung des Ziels („betritt Dungeon D“, dann Tor- und Abschnittsregel), sondern lehnt ab. *Nachgewiesen* ([P] 5.3: alle vier Fälle scheitern auf .284 mit den Originalbefehlen).

**Verstärker**
- Der Dungeonhinweis im Planner erscheint nur direkt am Tor.
- Die Tor-Erkennung läuft über Wortlisten.

**Warum unbemerkt:** Ab User21 wurden alle Dungeons über die HUD-Knöpfe „Zum Tor“ und „Eintreten“ betreten. Die Klasse ist *verdeckt*, nicht behoben.

### 4.3 K3 – Bewegung ohne Befehl

**Originalfälle:** User01 M73, User11 M17 und User15 M125 [O].

**Codepfad:** Der Planner liefert keinen Befehl → `NOTHING TO BOOK` → Erzählung bewegt → firewall.js L439 `no_go` → Kaskade.

**Erste Fehlstelle:** die Planner-Typisierung (G1, am 29.11. zurückgestellt).
- Für .218 und .208 ist das *nachgewiesen*.
- Ob der .284-Planner diese Eingaben als GO liest, ist *offen*. Das lässt sich nur mit Modellaufrufen prüfen.
- .284 weist den Narrator jetzt an, nicht zu bewegen („no journey to another place was booked. He ends this reply at WHERE“). Das beseitigt den Widerspruch, lässt die Spielerabsicht aber unausgeführt.

### 4.4 K4 – Szenenbindung über Gleichheit

**Originalfall:** User25 M17/M18, Version 1 [O].

**Codepfad:** extract.js L167 (oberes `scene`) → world.js L447–L448 (`answer.scene` gilt nach der letzten Ankunft) → L540 `sceneMatches`/`samePlace` → L1581 `scene_context`.

**Erste Fehlstelle:** Der Szenenabgleich prüft Gleichheit statt Enthaltensein, und der Extractor-Vertrag lässt die Bedeutung von `scene` offen. *Nachgewiesen* ([P] 5.4).

**Warum die Tests versagten:** In keinem Test meldet der Extractor ein umgebendes `scene`.

### 4.5 K5 – Doppelte Identität von Gildenorten

**Originalfall:** User23 M13–M21 [O].

**Codepfad:** Board-Generator (Freitext „where“) → guild.js `townSite`/`OUT_OF_TOWN` (L947–L955) → Habitat auf Reichsebene; parallel dazu existiert der Lore-Ort `loc.ashbridge.verge`.

**Erste Fehlstelle:** Die Ortszuordnung des Generators läuft über eine Wortliste statt über eine strukturelle Referenz auf den bekannten Ort. *Nachgewiesen* ([S], Ereignisse in M11).

### 4.6 K6 – Teilbuchung auf dem Rückweg (behoben)

**Originalfall:** User20 M49 [O]. Auf .284 bucht derselbe Befehl mit derselben Antwort die Gildenhalle; es bleibt nur eine fachfremde `feature`-Ablehnung ([P] 5.5). Die Behebung erfolgte durch .278 „Hinaus und weiter“ bzw. kombinierte Dungeonreisen. *Nachgewiesen.*

### 4.7 Nachweisstatus

| Aussage | Status |
|---|---|
| Formgebundene Autorität ist erste Fehlstelle von K1 | nachgewiesen [P] |
| Prompt-Zeilen legen `{scene}`+`within` nahe | nachgewiesen [S] |
| Wortbedingungen der Annäherungsübernahme verhindern Laden-Ankünfte auch auf .284 | nachgewiesen [P] |
| `tradeWalk` heilt nur die User24-Form | nachgewiesen [P] |
| K2 besteht auf .284 fort | nachgewiesen [P] (mit Originalbefehlen) |
| K2 würde mit dem .284-Planner gleich typisiert | wahrscheinlich (Dungeonhinweis nur am Tor) |
| K3 besteht mit dem .284-Planner fort | offen (nur mit Modellaufrufen prüfbar) |
| K4 durch `answer.scene` und Gleichheitsvergleich | nachgewiesen [P] |
| K5 durch `OUT_OF_TOWN` | nachgewiesen [S][O] |
| Swipe kann K1/K3 nicht beheben | nachgewiesen [S][O] |
| Populationstiere erscheinen nach gebuchter Ankunft im Bau korrekt | offen |

---

## 5. Gegenproben [P]

**Methode** (Skripte im Anhang)
1. Zustand vor dem Spielerzug per `foldChat` aus dem Originalchat falten.
2. Spielerzug mit Original- oder Variantenbefehl über `playerTurnV4` auflösen.
3. Die **archivierte Originalextraktion** samt Originalerzählung mit `applyWorld` übernehmen.

Es gibt keine Modellaufrufe. Die Archivfassung wird zuerst reproduziert, bevor eine Variante zählt.

### 5.1 User25 M21/M22 (.284)

| Befehl | Narratorzeile | Version 2 (aktiv): Ergebnis | Version 1: Ergebnis |
|---|---|---|---|
| Archiv | – | im Habitat; `no_go`, `time_authority`, 4× `scene_context`, `standpoint_evidence` (= Archiv) | – |
| Original `{scene:"the den mouth upslope"}`+`within` | LOCAL APPROACH … „he stays at …“ | identisch zum Archiv (7 Ablehnungen) | `no_go`, `thread_change`; Bau als gemeldeter Ort |
| `{new:"the wolf den"}`+`within` | GOES …, Modus `within`, scope = Habitat | **Ankunft `loc.wolf_den_mouth_in_the_hillside` (`parent` Habitat), Innenraum über Durchgang, 0 Ablehnungen** | kein Eintritt erzählt: bleibt; nur `thread_change` |
| `{new:"the wolf den"}` | GOES …, Modus `travel` | wie Zeile davor | wie Zeile davor |

### 5.2 User24 M61/M62 (.283-Original, Auflösung auf .284)

| Befehl auf .284 | Ergebnis |
|---|---|
| Original (`{scene:"out of the bathhouse, into Glassmere"}` + Suche) | Physikerladen gebucht, 0 Ablehnungen (`tradeWalk`) |
| HUD-artig: `go loc.glassmere` + Suche | gebucht, 0 Ablehnungen |
| `{new:"a store to sell my loot at"}` | gebucht, 0 Ablehnungen |
| bekannte ID des Ladens | gebucht, 0 Ablehnungen |
| `{scene:"the physiker's shop on Tanner's Row"}` (exakter Name, ohne Suche) | **`no_go` + 4 Abhängige.** `reportedContinuation` = `null`, weil das Evidenzzitat „The physiker's place sat midway down …“ den Ortsnamen nicht enthält. |
| `{scene:"a store to sell my loot"}` | `no_go` + 4 Abhängige |
| `{scene:"out of the bathhouse, into Glassmere"}` ohne Suche | `no_go` + 4 Abhängige |

### 5.3 Dungeoneintritte (historische Befehle auf .284)

| Fall | Originalbefehl | Ergebnis auf .284 |
|---|---|---|
| User16 M35 | `{new:"toward the voices"}` | `passage` („Mine adit mouth … lies in Mossback Warrens, where he did not set out for“) + 3 `scene_context` + `arrival_evidence` + `travel_time` |
| User16 M37 | `{new:"closer to the goblins"}` | `passage` + 5 `scene_context` + `arrival_evidence` + `travel_time` |
| User17 M21 | `{new:"the dungeon beyond the iron-banded door"}` | `passage` + 3 `scene_context` + `arrival_evidence` |
| User19 M21 | `{new:"the steps down beyond the stone door"}` | `passage` + 2 `scene_context` + `arrival_evidence` + `travel_time` |
| User11 M19 | `go loc.old_crown_catacombs` | Abschnitt 1 gebucht; `passage` (Kapelleninneres) + 3 `scene_context` |

### 5.4 User25 M18, Version 1 (Szenenbindung)

- Die Wiedergabe auf dem archivierten Zustand bucht den Bau.
- `creature.new`, 2× `aware` und `hostile` werden als „narrative setting is not the location reached“ verworfen.
- Ursache: Das obere `scene` der Extraktion ist die Habitat-ID, der Szenenabgleich verlangt Gleichheit mit dem Bau.

### 5.5 User20 M49 (Rückweg) und K3-Fälle auf .284

- **User20 M49:** Mit den Originalbefehlen wird auf .284 die Gildenhalle gebucht; es bleibt nur `feature:elsewhere`. Der Fall ist **behoben**.
- **User11 M17 und User15 M125:** Mit dem Original (kein Befehl) entsteht auf .284 weiter `no_go` + 6 bzw. 7 Abhängige. Ob der heutige Planner einen Befehl liefert, bleibt offen.

---

## 6. Lösungsvergleich

### 6.1 Varianten

**Variante 0 – Weiter mit Einzelkorrekturen.** Nur zum Vergleich. Beispiele: `{scene}`+`within` im Habitat wieder als Erkundung lesen, Wortlisten erweitern. Das widerspricht dem Auftrag (keine Sonderfälle und Wortlisten) und dem Befund aus 4.1.

**Variante A – „Ein Bewegungsvertrag, eine Ankunftsauflösung“** (Konsolidierung innerhalb der beschlossenen Architektur: Erzählung zuerst, Engine prüft danach)
- Jede vom Spieler gewählte Ortsveränderung ist **eine** Bewegungsabsicht mit Ziel, falls bekannt, und einem deterministisch berechneten **Rahmen**.
- **Nach** der Erzählung entscheidet **ein** Auflöser topologisch, wo der Weg tatsächlich endete. Er vergleicht nur Enthaltensein im Rahmen und Ziel, keine Wörter. Mögliche Ergebnisse sind Standpunkt, neuer Unterort, Ziel, Halt, Tor oder Ablehnung.
- Annäherung, Fortsetzung, Jagderkundung, `tradeWalk` und das Mitgehen nach D2 werden dieselbe Bewegung.
- Die Szenenbindung arbeitet über Enthaltensein.

**Variante B – „Ziel vor der Erzählung festlegen“** (Vorabbuchung; am 29.11. abgelehnt, mit den neuen Daten neu bewertet)
- Die Engine löst das Ziel vor der Erzählung auf: eine bekannte ID oder einen vorab angelegten neuen Ort mit Name und Elternknoten.
- Der Narrator muss dort ankommen, außer bei einem PULSE-Halt oder Hindernis.
- Der Extractor meldet nur „kurz davor gestoppt: wo“.

**Variante C – „Ankerszene“** (Fortführung von Empfehlung B der User16-Vorlage)
- Innerhalb eines Ankers (Siedlungsviertel, Habitat, Stätte) gibt es grundsätzlich keine Ortsknoten, nur Standpunkte.
- Ein Ort entsteht nur, wenn er mechanisch zählt: verschlossene Tür, eigener Bestand, Questziel, Dungeonabschnitt.
- Anwesenheit hängt am Anker.

### 6.2 Bewertung

| Kriterium | 0 | **A** | B | C |
|---|---|---|---|---|
| Freie Erzählbarkeit | = | **= (Narrator wählt Ende im Rahmen)** | − (Ziel und Name festgelegt) | + (keine Ortsfragen im Anker) |
| Spielerhoheit | = | **+ (jede gewählte Bewegung gleich behandelt)** | + | = (Eintritt nur über mechanische Knoten) |
| HUD/Text-Einheit | − (Formen bleiben) | **+ (gleiche Wahl → gleicher Plan)** | + | = |
| Dungeon/Innenraum | − (K2 bleibt) | **+ (Zugehörigkeit identifiziert, Abschnittsregel bleibt)** | + | − (Eintritt bleibt Ortswechsel, K2 ungelöst) |
| Anwesenheit | − | **+ (Enthaltensein)** | + (Platzhalter) | + (Anker), − (Bau ≠ Hang nicht mehr trennbar) |
| Fold/Save/Revision | = | **= (gleiche Events, neuer Auflöser; Swipe repariert Erzählvarianz)** | − (vorab angelegte Orte je Spielerzug, Revision bei verworfener Erzählung) | − (Migration bestehender Unterorte) |
| Komplexität | wächst je Fall | **sinkt: ein Auflöser statt 7 Pfade, ca. 6 Sonderwege entfallen** | hoch: neue Vorabbuchung, Namensvergabe, Kanon §2 | mittel: neues Relevanzkriterium, Umbau Quest-REACH |
| Erhalt bestehender Funktionen | = | **hoch** (GO-Nachweis, Tor, Gebühr, D3, PULSE, Party, Abschnitte bleiben) | mittel | mittel (Kanon-Zeile 21 „Zimmer mit eigenem Personenbestand bleibt getrennter Ort“) |
| Kanonbedarf | nein | **gering** (Text der .277-Regel; D3 unverändert) | ja (§2 „nur bestätigte arrive-Deltas bewegen“) | ja |
| Wirkung auf die 12 Klassenfälle | einzeln | **10–11** (K1, K2, K4, K5, K6; K3 teilweise) | 9–10 (K3 nicht; K5 separat) | 5–6 |
| Neue Risiken | gleiche | falsche Annahme im Rahmen („Geheimzimmer“), Umbau der heikelsten Weltstelle | Planner wird Engpass, Erzählung gegen Vorgabe | Granularität und Questziele |

### 6.3 Begründung der Empfehlung A

1. **Nachgewiesen:** Narration und Extraktion sind in der Klasse brauchbar. Die Gegenproben buchen mit unveränderter Originalerzählung und Originalextraktion, sobald die Autorität nicht mehr an der Form hängt. Ein Engine-zuerst-Umbau (B) würde also eine Stelle ersetzen, die nicht die erste Fehlstelle ist.
2. **Weniger Code:** A entfernt Pfade, statt neue hinzuzufügen (6.6).
3. **Ohne Planner-Änderung startbar:** A beginnt mit einem Adapter und lässt sich ohne Kosten deterministisch abnehmen.
4. **Vereinbar mit dem Beschluss vom 29.11.:** Architektur A bleibt, es gibt keine Vorabbuchung und keine Umkehr der Ankunftsregel. Umgesetzt wird der zurückgestellte Punkt G1, und zwar zuerst auf der Engine-Seite statt im Prompt.

---

## 7. Empfehlung mit Zielvertrag

### 7.1 Datenverträge

**(1) Bewegungsabsicht** – vom Planner, vom HUD oder als Adapter aus heutigen Befehlen

```json
{ "seq": 1, "type": "move",
  "target": { "ref": "<bekannte Orts-ID>" | null, "describe": "<Worte des Spielers für das Ziel>" | null },
  "reach": "here" | "away",
  "enter": true | false | null,
  "with": ["npc.x"] | null,
  "manner": { "kind": "stealth", "scope": "action" } | null,
  "quote": "…" }
```

**Feldbedeutung**
- `reach`: liegt das Ziel in der aktuellen Umgebung oder erst am Ende einer Reise? Das Feld steuert **nur** PULSE-Rahmen, Zeit und Narratorhinweis, **nicht** die Ankunftsberechtigung.
- `enter`: geht er hinein bzw. hindurch oder nur heran? Damit werden Tor- und Innenraumregeln ausgelöst.
- `with`: Mitgehen nach D2.

**Adapter** von den heutigen Formen

| heutige Form | `move` |
|---|---|
| `go <id>` | `target.ref` |
| `go {new}` | `target.describe`, `reach: away` |
| `go {new}`+`within` | `target.describe`, `reach: here` |
| `go {scene}` | `target.describe`, `reach: here` |
| `go {new:"on"}` | Dungeonfortsetzung (unverändert) |
| `journey.continue` | Zielabsicht aus `intents` |
| HUD | `target.ref` |

Die Formwahl des Planners verliert damit ihre Autoritätswirkung, bevor der Planner selbst geändert wird.

**(2) Bewegungsplan** – Engine, vor der Erzählung, gespeichert in `outcome.auth.moves[]`; ersetzt `gos`, `approach`, `tradeWalk` und `continuation`

```json
{ "seq": 1, "origin": "<scene.at>",
  "target": { "id": "<id>" | null, "describe": "…" },
  "frame": { "anchor": "<place id>", "kind": "room|site|settlement|habitat|dungeon|route" },
  "route": { "stops": ["…"], "gate": "<dungeon id>" | null, "min_minutes": 0 },
  "enter": true | false | null, "party": ["…"], "pulse": { "exposure": "scene|travel" },
  "limits": { "fee": null, "locked": null, "capacity": null } }
```

**Rahmen (`frame`)**
- Wird **deterministisch aus der Topologie** berechnet. Es ist eine Funktion und ersetzt `localReach`, `localRestricted`, `newPlaceScope` und `scope`.
  - bei bekanntem Ziel: kleinster gemeinsamer Vorfahre von Herkunft und Ziel plus bekannte Route;
  - bei `reach: here`: Siedlung, Habitat, Stätte oder Dungeonabschnitt der Herkunft;
  - bei `reach: away`: Reichsebene über die heutige `{new}`-Reiselogik.
- Bestehende Grenzen bleiben Teil des Plans: Gebühr, Tor, Kapazität, D3-Zimmer.

**(3) Narratorrahmen** – eine Zeile aus dem Plan, ohne widersprüchliche Varianten

> MOVES — toward ‹Ziel oder Beschreibung›. The story decides where his way actually ends within ‹Rahmen›: at ‹Ziel›, at a new place there, at a nearer standpoint or at what stops him (‹Tor/Hindernis›). ‹PULSE/Halt›.

**(4) Extractor-Meldung**
- `arrive` für jedes Wegende an einem anderen Ort, wie heute.
- `expected[seq] = { arrived: bool }`, wie heute.
- **Oberes `scene` entfällt** oder bedeutet ausdrücklich „Ort der letzten Ankunft“.
- Ortlose Deltas gehören zum bestätigten Endpunkt.

**(5) Ankunftsauflösung** – World, nach der Erzählung, deterministisch in dieser Reihenfolge

1. Kein `move` und keine belegte äußere Ursache: `no_go`, wie heute. Das ist der Teleportschutz.
2. Gemeldeten Endort `P` strukturell auflösen. Bei einem neuen Ort muss der Elternknoten im Rahmen liegen, sonst gilt die aktuelle Position als Elternknoten.
3. Liegt `P` in einem bekannten Dungeon `D`, dessen Tor im Rahmen oder auf der Route liegt:
   - mit `enter`: Ergebnis ist der von der Topologie vorgesehene Abschnitt, beim ersten Betreten der erste;
   - ohne `enter`: Ergebnis ist das Tor („Tor ist nicht innen“).

   **Die Zugehörigkeit identifiziert also das Ziel, statt es zu widerlegen.**
4. Bei bekanntem Ziel: `P` ∈ {Ziel, Route, Vorfahren auf dem Weg, Halt kurz davor}. Das entspricht `allowedArrival` und bleibt erhalten.
5. Bei unbekanntem Ziel: `P` im Rahmen bedeutet neuer oder bekannter Unterort, `P` = Herkunft bedeutet Standpunkt.
6. `P` außerhalb des Rahmens: Halt am letzten erzählten Punkt im Rahmen. Die Absicht bleibt offen (`intents`), es gibt keinen Teleport.
7. Grenzen bleiben wirksam: Gebühr, verschlossen, Kapazität, D3.

**Ergebnis**

```json
{ "seq": 1, "result": "arrived|standpoint|stopped|gate|refused", "at": "<id>", "created": ["<id>"], "why": "…" }
```

**(6) Szenenbindung**
- Ein Delta ohne Szene gehört zum bestätigten Endpunkt.
- Ein Delta mit Szene `S` gilt, wenn `S` der Endpunkt ist, ein Vorfahre des Endpunkts oder ein in dieser Antwort passierter Ort. Das ist Enthaltensein statt Gleichheit.
- Entfernte Sichtungen bleiben wie heute.
- Nach einer abgelehnten Ankunft fallen **nur** Deltas, die am unerreichten Ort verortet sind. Ortlose Deltas gehören zum gesicherten Standort, wie es der Kanon verlangt.

**(7) Persistenz**
- Der Plan liegt am Spielerzug wie heute `auth`, die Auflösung als Events am Swipe.
- Der Fold bleibt unverändert, und alte Events bleiben gültig.
- Ein Swipe löst dieselbe Absicht mit der neuen Erzählung neu auf und kann deshalb Erzählvarianz reparieren.
- Eine Änderung des Spielertexts erzeugt einen neuen Plan (`input_hash`).
- Für Regenerate alter Züge übersetzt der Adapter alte `auth` (`gos`, `approach`, `tradeWalk`, `continuation`) in Pläne.

**(8) Gildenorte**
- Der Board-Generator gibt den Bezugsort als **ID** aus der Ortsliste an (`anchor_place`).
- Der neue Ort wird Kind dieses Ortes, oder der bekannte Ort selbst wird Habitat.
- `townSite` und `OUT_OF_TOWN` entfallen.

### 7.2 Ablauf vom gewählten Ziel bis zur persistenten Ankunft

1. **Wahl:** HUD oder Text. Der Planner bzw. Adapter liefert `move`.
2. **Plan:** Die Engine berechnet Rahmen, Route, Grenzen und PULSE-Rahmen.
   - Ist eine Grenze sofort bekannt (verschlossen, Gebühr unbezahlt, fremde Stadt ohne Weg), antwortet die Engine wie heute mit `CANNOT GO`.
3. **PULSE vor der Erzählung** wie heute (`.181`/`.278`): Halt oder Passieren.
4. **Erzählung** mit der einen Narratorzeile.
5. **Extraktion** wie heute.
6. **Auflösung** in einem Durchgang (7.1 (5)):
   - Die Ortsanlage erfolgt erst mit der zulässigen Ankunft (Kanon .190).
   - Dann folgen `scene.moved`, `intent.set` (`done` oder `active`) sowie Zeit und Party je erreichtem Abschnitt (.220).
7. **Szenenbindung** (7.1 (6)), dann übrige Deltas wie heute.
8. **Anzeige:** `NOT ARRIVED`/`STOPPED AT` nur bei Ergebnis `stopped`, `gate` oder `refused`, mit einer Primärzeile und der Zahl der Abhängigen.
9. **Fold, Save und Reload:** unverändert.

**Nicht erreichte Ziele ohne Verlust gültiger Folgen**
- Bei `stopped`, `gate` oder `standpoint` bucht die Engine den letzten gesicherten Punkt.
- Alles, was dort oder ortlos geschah, bleibt gültig: Zeit, Funde, Begegnung, Hindernis.
- Die Absicht bleibt `active`, und der nächste Zug kann sie fortsetzen (`journeyTarget`).
- Verworfen werden nur Inhalte, die am unerreichten Ort selbst verortet sind.

### 7.3 Was entfällt oder zusammengeführt wird [S]

| Heute | Entfällt mit A durch |
|---|---|
| commands.js L930 (`within`-Löschung), L951–L965 (Annäherungszweig, zwei Zeilenvarianten), L1072–L1080 (`within`-Sonderpfad) | eine `move`-Verarbeitung |
| commands.js L2569 ff. `tradeWalk`; world.js L551–L580 (`tradeWalkEnd`, `otherShop`, `metInside`), L1738–L1757 | Auflöser (Ende im Rahmen) |
| travel_continuation.js `reportedContinuation` (Wortbedingungen L106–L124), `ordinaryChoice`/`localApproach`/`holdPosition` | Auflöser |
| world.js L1724–L1736 (Fortsetzungsgrenzen) | Rahmen |
| movement.js `localReach`, `localRestricted`, `newPlaceScope` | eine Rahmenfunktion |
| movement.js L321 (Zugehörigkeit als Gegenbeweis) | Auflöserregel 3 |
| planner.js L86 (7b), L390 (`LOCAL REACH`), L392 (`CURRENT HABITAT`) | eine Bewegungsregel (Stufe M4) |
| extract.js oberes `scene`; world.js L447–L448 | Endpunktbindung |
| guild.js `townSite`/`OUT_OF_TOWN` | `anchor_place` |

**Unverzichtbar** (bleiben unverändert):
- `no_go` ohne Wahl
- `allowedArrival` für bekannte Ziele
- Tor, Gebühr, Kapazität, D3
- Dungeonabschnitte und Exits
- PULSE vor der Erzählung und Reisehalt
- Party-Folgemodus und Zurückbleibende
- `.220`-Zeitbindung
- Event-Fold

### 7.4 Kanonfragen zur Entscheidung (keine Kanonänderung durch diesen Bericht)

1. **Text der .277-Regel**
   - Heute: „Ein Szenenfokus innerhalb des eigenen Ortes ist derselbe lokale Ansatz.“
   - Vorschlag: „Eine lokale Bewegung. Ob sie an einem Standpunkt oder an einem neuen Unterort im Rahmen endet, entscheidet die bestätigte Erzählung.“
2. **„Eine lokale Jagderkundung bleibt im Habitat“** bleibt. Das Habitat ist der Rahmen.
3. **D3 bleibt.** Liest der Planner „ill take the private one“ künftig als Bewegung, wäre das ein GO und kein Teilschritt ohne GO. Das muss bewusst entschieden werden.
4. **§2 bleibt:** „Nur autorisierte, bestätigte arrive-Deltas bewegen den PC.“

---

## 8. Risiken, Migration, Abnahme

### 8.1 Risiken

| Risiko | Gegenmaßnahme |
|---|---|
| Falsche Annahme im Rahmen (Erzählung erfindet ein Hinterzimmer in der Stadt) | Rahmen nach Ortsart begrenzen (Innenraum nur mit `enter`, Grenzen D3, Gebühr, verschlossen); Korpus mit allen heutigen `no_go`-Fällen ohne Wahl (User02 M55/M67, User07 M9) als Negativtests |
| Umbau der heikelsten Weltstelle (`arrive`-Block world.js L1700–L1830) | Stufe M1 hinter Adapter; alle 175 gebuchten Originalfälle als Regressionsreplay mit identischem Endort |
| Dungeon: Erzählung überspringt Abschnitte | Regel 3 bildet auf den topologisch vorgesehenen Abschnitt ab, nie auf einen erzählten Raum |
| PULSE-Rahmen hängt an `reach` | `reach` steuert nur die Belichtung; Fehlwahl bedeutet falsche Ereignisart, keine Blockade |
| Planner-Vertrag (Stufe M4) ändert Modellverhalten | erst nach grünem Korpus; Live-Validierung mit Modellkosten nur nach Freigabe |
| K3 bleibt Planneraufgabe | Messung im natürlichen Lauf; der Vertrag wird einfacher (eine Frage statt Formwahl) |

### 8.2 Migration

| Stufe | Inhalt | Kosten |
|---|---|---|
| **M0** | **Bewegungskorpus** aus Originaldaten: die 12 Klassenfälle, 8 K7-Fälle, je 2–3 Vertreter jeder Form aus 1.4 und alle 34 HUD-Fälle; jeweils Originalerzählung und -extraktion mit erwartetem Endzustand. Grundlinie auf .284 messen. | keine Modellkosten |
| **M1** | Engine-Kern: Bewegungsplan, Rahmenfunktion, Ankunftsauflöser, Szenenbindung über Enthaltensein; Adapter für alle heutigen Formen. Alte Pfade bleiben nur für das Lesen alter Pläne. | keine |
| **M2** | Eine Narratorzeile; Extractor-`scene` definieren bzw. entfernen | Promptänderung, Messlauf optional |
| **M3** | Gildenorte mit `anchor_place` | Board-Prompt, deterministischer Validator |
| **M4** | Planner-Vertrag `move` (eine Bewegungsregel statt 7b, `LOCAL REACH`, `CURRENT HABITAT`) | Live-Validierung nach Freigabe |
| **M5** | Sonderwege entfernen (7.3), sobald M0 bis M4 grün sind | keine |

### 8.3 Prüfplan (Nachweiskonzept)

Jede Zeile wird mit **allen Eingabeformen** derselben Absicht geprüft:
- HUD
- Text mit bekannter ID
- `{new}`
- `{new}`+`within`
- `{scene}`
- kein Befehl, sofern Mitgehen

Grundlage ist ein Originalfall oder ein gefalteter Fixturezustand. Die Erzählung ist Originaltext oder ein fester Prüftext.

| # | Szenario | Grundlage | Erwartung |
|---|---|---|---|
| 1 | Bekannte Stadt | User23 M17, User21 HUD | Ankunft am Ziel, Zeit und Party wie heute |
| 2 | Freier Stadtteil oder Laden | User24 M55, M61 (alle Varianten aus 5.2), User15 M125, User12 M99 | Laden bzw. Stadtteil im Rahmen gebucht; Suche ohne gewählten Weg (D3) bleibt ohne Ortswechsel; ortlose Deltas bleiben |
| 3 | Jagdgebiet mit Bau oder Höhle | User25 M17, M21, User04, User10, User19 M19 | Bau als Kind des Habitats gebucht; Wölfe am Bau anwesend; Version ohne Eintritt bleibt Standpunkt mit gemeldetem Zugang |
| 4 | Eingang, Eintritt, Hindernis | User17 M21, User19 M21, User16 M35/M37, User11 M19; User25 M22 (Platte) | mit `enter`: erster Abschnitt; ohne `enter`: Tor; Hindernis: Halt davor mit gültigen Folgen |
| 5 | Innenraum, Rückweg, Dungeon | User20 M49, User24 M49 (HUD „Hinaus und weiter“), Abschnittsfolgen User22/24 | Abschnitte nur über Topologie; Rückweg bis zum Ziel oder Halt |
| 6 | Begleiter | User11 M17 (Mitgehen), Party-Fälle .245 | Mitgehen = Bewegung; Begleiter folgen; Zurückbleibende bleiben |
| 7 | Gegner und Gegenstände am neuen Ort | User25 M18, Version 1; User11 M19 (Personen in der Kapelle) | Anwesende am Endpunkt gebucht; Inhalte eines nicht erreichten Ortes gesperrt |
| 8 | Unterbrochene Reise, Haltepunkt | PULSE-Halt-Fälle .278 (User21/22), User23 M17 (Zwischenstopp Duskreach) | Halt gebucht, Absicht `active`, Fortsetzung im nächsten Zug |
| 9 | Swipe, Reload, Revision | User25 M18/M22 (zwei Versionen), Fold nach Reload, Edit des Spielerzugs | jede Version eigene Auflösung; Fold identisch; Edit erzeugt neuen Plan |
| 10 | Nicht autorisierte Bewegung, Zugangssperre | User02 M55/M67, User07 M9 (D2/D3), verschlossene Tür oder Gebühr, fremde Stadt | `no_go` bzw. `CANNOT GO` wie heute; keine Ankunft außerhalb des Rahmens |
| 11 | Gildenort-Identität | User23 M13–M21 | ein Ort; Abgabe nach der ersten Reise möglich |

### 8.4 Erfolgskriterien

1. **Formunabhängigkeit:** In jedem Korpusfall liefern alle Eingabeformen derselben Absicht dasselbe Ergebnis.
2. **Klassenfälle:** 10 von 12 Klassenfällen im erwarteten Zustand. K3 wird gesondert über den Planner gemessen.
3. **Keine Regression:** Alle 175 gebuchten Originalfälle enden am selben Ort, alle 8 K7-Fälle bleiben abgelehnt.
4. **Abhängige Ablehnungen:** höchstens 1 je Primärablehnung im Median, heute 3,5 im Mittel.
5. **Persistenz:** Fold nach Reload ist byte-gleich; Swipe-Versionen werden unabhängig aufgelöst.
6. **Live** (nach Freigabe): Ein natürlicher Lauf mit mindestens 10 frei geschriebenen Ortswechseln ohne HUD hat höchstens 1 Klassenfehler und keinen Runabbruch wegen Bewegung.

---

## 9. Kennzeichnung der Belege

### 9.1 Eigene Gegenproben [P]

- **Umgebung:** detached Worktree `0fe1ba53`, Node 22.
- **Verwendete Funktionen:** `foldChat`, `playerTurnV4`, `applyWorld`, `reportedContinuation`, `travelOptions`.
- **Eingaben:** Originalchats und archivierte Extraktionen.
- **Ausgeschlossen:** Provider-, LLM- und SillyTavern-Aufrufe sowie Änderungen an Produkt oder Tests.
- **Ergebnisse:** Abschnitt 5 und 3.A.
- **Skripte:** im Anhang. Die Archivfassung wurde in jedem Fall zuerst exakt reproduziert.

### 9.2 Statische Prüfungen [S]

**Code**
- `commands.js` (GO-Handler, `tradeWalk`)
- `movement.js` (vollständig)
- `travel_continuation.js` (vollständig)
- `firewall.js` (`arrive`)
- `world.js` (Kontext, Übernahme, Szenenregeln L395–L760, L1440–L1830, L2960–L2995)
- `planner.js` (Regeln, `LOCAL REACH`, `CURRENT HABITAT`)
- `extract.js` (Schema, `FORMAT_RULES`, `sceneSteps`)
- `runtime.js` (Wiederverwendung)
- `guild.js` (`townSite`, `habitatPlace`)
- `contract_terms.js`
- `host.js` (`foldChat`)

**Tests:** `r277_local_go`, `r282_or282`, `r283_user24`.

**Git-Historie:** `movement.js`, `travel_continuation.js` und die Einführungen der Planner-Regeln (`git log -S`).

### 9.3 Fremdberichte [F]

Erst nach dem eigenen Befund gelesen. **Nicht gelesen:** `recherche/AVERETH_REISE_ORT_ARCHITEKTUR_WORK.md`, der Parallelbericht laut Auftrag.

| Bericht | Übereinstimmung | Abweichung oder Ergänzung |
|---|---|---|
| User25 `REVIEW.md` (GPT) | M21: `auth.approach` statt GO, `within` entfernt, `no_go` in der Firewall; M18: `answer.scene` auf alter Habitat-ID | Die dort offene Frage („allgemein fehlender Szenenabgleich oder unvollständiges Delta?“) beantwortet 5.4: Gleichheitsvergleich plus ungeklärter `scene`-Vertrag. Dass `{new}` mit derselben Erzählung bucht, ist hier erstmals nachgewiesen (5.1). |
| `ORT_REISE_UMGEBUNG_ARCHITEKTUR_GRUNDANALYSE_2026-11-14` | „Niemand besitzt den Ort“, Ortsbuch plus Bewegungsplan, fehlende Bewegungsart „Mitgehen“ | Der damalige Bewegungsplan wurde als Nachweis je Befehlsform umgesetzt (`allowedArrival`), nicht als eine Absicht. Danach kamen weitere Formen hinzu. A setzt den Plan formunabhängig um. |
| `DISKUSSION_ORT_REISE_ENGINE_ZUERST_20261129` und G2/G3 | Beschluss: Architektur A, keine Vorabbuchung, G1 (Planner) zurückgestellt | Die neuen Daten verorten die erste Fehlstelle an der Nahtstelle Planner/Befehl, also im zurückgestellten G1-Bereich, lösbar aber auf der Engine-Seite. Variante B bleibt nicht empfohlen. |
| `AVERETH_USER16_ORTS_UND_SZENENARCHITEKTUR_ENTSCHEIDUNGSVORLAGE` | Szene als Standard, ein Knoten nur bei mechanischer Relevanz, Folgen am gesicherten Beobachterort | entspricht Variante C. Hier wird sie als Teil von A übernommen (Standpunkt als Ergebnis des Auflösers), nicht als eigenes Modell; K2 löst C nicht. |
| User24 `FACHPLAN_REISE_UND_HANDELS_HUD` | Endort muss zum gewählten und erzählten Weg passen | Die Umsetzung als `tradeWalk` heilt nur die Fachplanform (5.2). Das Prinzip „Ende im Rahmen“ wird in A allgemein. |

---

## Anhang – Gegenprobe zum Nachvollziehen

**Aufruf** (im Worktree-Elternordner; Chatpfad, Index des Spielerzugs, Varianten als JSON):

```bash
node u25_m21.mjs testrun_10b/user-20261203-033638-284/originals/chat.jsonl 21 '{"new+within":[{"seq":1,"type":"go","to":{"new":"the wolf den"},"within":"realm.valedorn_crown.the_wooded_bends_of_the_millbrook_road_east_of_alderwatch","quote":"i walk into the den"}]}'
```

**Kern des Skripts** (ESM, Engine aus `avereth-engine/`):

```js
const before = foldChat(chat, U).state;                       // Zustand vor dem Spielerzug
const t = playerTurnV4(structuredClone(before), content, chat[U].mes,
  { msg: U, commands, c: true, skipPulse: true });            // Variante auflösen (ohne PULSE-Neuwurf)
const s = structuredClone(t.state); s.last = { ...(s.last||{}), outcome: t.outcome, input: chat[U].mes };
const av = k === 'chosen' ? chat[U+1].extra.avereth : chat[U+1].swipe_info[k].extra.avereth;
const w = applyWorld(s, content, structuredClone(av.extraction.raw),
  { msg: U+1, prose: k === 'chosen' ? chat[U+1].mes : chat[U+1].swipes[k] });
// w.state.scene.at, w.rejected → Tabellen in Abschnitt 5
```

Zur Reproduktion der Archivfassung wird statt `playerTurnV4` der gefaltete Zustand nach dem Spielerzug verwendet: `foldChat(chat, U+1)`.
