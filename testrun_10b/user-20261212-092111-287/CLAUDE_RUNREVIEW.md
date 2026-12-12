# User29 – Eigenständiger Claude-Runreview (Phase A)

Stand: 2026-12-12 · Run `testrun_10b/user-20261212-092111-287/` · Kampagne Ashbridge / Warrior „Alaric Red“

Dieser Bericht ist **unabhängig** entstanden. Vor seiner Veröffentlichung habe ich weder `REVIEW.md` und `REVIEW_02.md` noch `PATCH_VORMERKUNG.md` gelesen. Ebenfalls ungelesen blieben das Run-README, die User29-Teile von `03_AKTUELLER_PROJEKTSTAND.md` und `testrun_10b/README.md`, `testrun_10b/user29-vorbereitung/*` und die Registereinträge zu User29. Der Bericht wird nach Phase B nicht angepasst. Spätere Korrekturen stehen ausschließlich im Gegenreview (`CLAUDE_GEGENREVIEW.md`).

## 0. Grundlagen

| Punkt | Wert |
|---|---|
| Produktreferenz | Experiment `e8f4cf8c319db1d9e04684b99497808b8bd0f57b`, Engine `4.3.0-c.6.6.287` (nur gelesen, unverändert) |
| main zu Beginn | `4a5a92d8` (Remote-HEAD vor dem Schreiben erneut geprüft, unverändert) |
| Lokale Installations-SHA des Spielers | **nicht belegt**. Die Chat-Builds nennen Narrator `4.3.0-c.6.6.282`, Planner `plan-c0.8-exp-arch4`, Extractor `extract-6.0-exp-arch4`. Die Befunde beziehen sich auf den Code der Referenz. |
| Run-Status | nicht ausdrücklich abgeschlossen; ausgewertet ist der kumulative Stand 02 |
| Quellen | `originals/chat.jsonl`, `chat_02.jsonl`, `events.json`, `events_02.json`, `feedback.txt`, `feedback_02.txt`, ST-Log `st_log_01/part-01..07` und `st_log_02/part-01..07`, `manifest.json`. Alle sha256-Summen stimmen mit dem Manifest überein. |
| Modell | GLM-5.3-Flash, reasoning low, Kampagnen-Seed 3952488414 |
| Kosten dieses Reviews | keine Modellanfragen, keine Provider- oder ST-Läufe, keine Produktänderung |

**Nummerierung.** `#n` ist der Nachrichtenindex in `chat_02.jsonl` ohne die Metadatenzeile. Spielereingaben haben ungerade Nummern, die Antwort folgt unter `#n+1`.

**Beleg-Kennzeichnung je Aussage:**
- **[S]** statisch am Code der Referenz geprüft;
- **[O]** durch Originaldaten bestätigt (Chat, Events, ST-Log);
- **[R]** offline selbst reproduziert, mit Engine-Code der Referenz, ohne Modell;
- **[F]** nur aus früheren Berichten übernommen;
- **[N]** nicht prüfbar.

**Doppelzählung.** Stand 02 ist kumulativ. Alle Mengen stammen aus Stand 02. Stand 01 diente nur dem Abgleich und als Quelle für Panels, die in Stand 02 aus älteren Nachrichten entfernt wurden.

## 1. Kurzfazit

User29 ist ein **stabiler, gut spielbarer Lauf**. Die Kernmechanik bleibt vollständig konsistent [O][R]:
- 0 Fold-Fehler;
- 0 Validierungsprobleme;
- 1028 Events, identisch mit dem Export;
- alle 138 Modellanfragen sauber mit `stop` beendet.

Questfluss, Dungeon, Gruppenkampf, Passiv-Freischaltung und HUD-Käufe funktionieren. Der Spieler hat den Warrens-Boss nur dank der freigeschalteten Passive überlebt, und er hat das selbst als positiv empfunden.

Die Reibung liegt in wenigen **allgemeinen** Ursachen, nicht in vielen Einzelfällen:

1. **Bänder außerhalb einer Party sind pro Gegner unabhängig.** „Näher gehen“ bewegt nur das gewählte Ziel. Eine zweite Kreatur oder ein NPC „auf derselben Linie“ bleibt stehen. Das trifft Cleave, Annäherung und die Wahrnehmung von Begleitern (Feedback 2, 7, 8, 9). [S][O]
2. **Ein offener Vorbehalt irgendwo im Satz macht jede Preisangabe dieses Satzes unverbindlich.** „…stabling's nothing to you **unless** you've a horse“ sperrte Zimmer und Abendessen (Feedback 5). [S][R]
3. **Erholung kommt nur durch gebuchte Rast oder gebuchten Schlaf. Bezahlte Heilung hat keinen Mechanikeffekt.** Alaric bleibt nach dem Physicker bei 2 HP von max. 165 (Feedback 11, 12). [S][O]
4. **Identitätszuordnung vertraut einer vom Extraktor genannten bekannten ID ohne Plausibilitätsprüfung.** Der verletzte Holzfäller „Tam“ wurde zum kleinen Sohn des Physickers. [S][O]
5. **Ein Gruppenanteil kann nur an das anwesende Mitglied ausgezahlt werden.** Die freiwillige Hinterlegung beim Schreiber (75 Gold bezahlt) lässt die Forderung „75 gold owed“ bis zum Ende im Narrator-Prompt stehen. [S][O]

Daneben gibt es einige kleine Anzeige- und Schutzregel-Fehlgriffe, alle ohne Spielabbruch (Abschnitt 4).

## 2. Integrität, Mengen, Modellanfragen

| Prüfung | Ergebnis | Beleg |
|---|---|---|
| Stand 01 | #0–#78, 39 Eingaben, 31 Züge, 64 Event-Datensätze, 484 Events, 70 Anfragen | [O] |
| Stand 02 (kumulativ) | #0–#152, 76 Eingaben, 65 Züge, 133 Datensätze, 1028 Events, 138 Anfragen (68 neu) | [O] |
| Präfix 01 ⊂ 02 | Mechanik identisch. 20 Nachrichten unterscheiden sich nur in Anzeigefeldern (Panel, HUD, display_text in 02 ausgedünnt). | [R] |
| Fold Stand 02 | 0 Fold-Fehler, 0 `validateState`-Probleme, Zug 65, 1028 Events. Export = Chat für alle 133 Datensätze. | [R] |
| Endstand | Level 8, XP 563, STR 20 / VIT 15 / AGI 15 / INT 5 / PER 7 / WIL 5, HP 2 von max. 165 (am Ende des Chief-Kampfes 2/140, danach Level-up und VIT), MP 60/60, STA 66/100, Gold 242, Tag 2 12:30 | [R] |

**Modellanfragen (Stand 02, aus dem ST-Log, ohne Doppelzählung)** [O]:

| Art | Anzahl | Prompt-Tokens gesamt (Ø) | Bemerkung |
|---|---|---|---|
| Narrator | 60 | 795k (13,3k) | rund 16 Eingaben ohne Narration (Engine-Befehle wie `#assign`, `#pay`, `#rest`) |
| Extraktor | 60 | 684k (11,4k) | |
| Planner | 13 | 193k (14,8k) | Wenig, weil viele Eingaben HUD-Aktionen waren (positiv) |
| Gildenbrett | 3 | 11k | Davon **1 Wiederholung** wegen Schemafehler `habitat.place` (Tag 1) |
| NPC-Entscheidung (Party-Einladung) | 1 | – | Holzfäller nimmt an |
| Passiv-Benennung | 1 | – | „Boar-Won Grit“ |

Alle 138 Antworten endeten mit `finish_reason: stop`: kein Abbruch, keine Kürzung, kein Providerfehler. Einen sichtbaren Modellartefakt gibt es: ein `</think>` mitten in der Narration #22 (1 von 60 Narrationen; Swipe 0 identisch). [O]

## 3. Spielverlauf (kompakt)

- **#1–#10:** Erstellung und Gildenregistrierung (20 Gold über Zahlungskarte in 2 Zügen).
- **#11–#34:** Questbrett, „The Old Boar“. Anmarsch durch den Steinbruch, Begegnung mit dem Holzfäller.
  - Erster Eber-Kampf, Rückzug.
  - `#party invite` an den Holzfäller (#27), gemeinsamer Sieg (#29–#33), `#party disband` (#35).
- **#37–#42:** Passive anzeigen, `#passives accept` bucht nichts, „I take the passive“ schaltet sie frei.
- **#45–#50:** Abgabe 150 Gold, Anspruch des Holzfällers 75 Gold. Der Spieler hinterlegt 75 beim Schreiber (Karte #47, `#pay` #49).
- **#51–#68:** Attributpunkte, Rast, Questbrett, Köhlerhütte (REACH), Abgabe 45 Gold. Ein Tippfehler `#assitn` wird als unbekannter Befehl abgewiesen.
- **#69–#84:**
  - Erstes Inn („Broken Spear“): Bad gekauft; Zimmer und Abendessen anfangs nicht kaufbar; Rast ohne Zimmer.
  - Zweites Inn: Zimmer per HUD für 10 Gold gekauft, Schlaf bis Morgen.
- **#85–#90:** Tag 2, neues Brett. „Clear Mossback Warrens, Level 1“ angenommen (120 Gold).
- **#91–#136:** Warrens. Späher (Cleave), Speerträger (Cleave), Rast im Dungeon, Teile 3 und 4.
  - Kampf gegen den Palisade Chief (HP 99 → 2, Passive aktiv ab Runde 3).
  - `dungeon.cleared`, Quest READY.
- **#137–#146:** Rückweg, Abgabe 120 Gold, Attributpunkte.
- **#147–#152:** Physicker. Wundversorgung für 30 Gold per HUD gekauft. HP bleibt 2. Folgetermin „morgen Mittag“ als Thread.

## 4. Spielerfeedback – Punkt für Punkt

Spalten je Punkt: Wunsch → Geschehen → gebuchte Folgen → Einordnung → Ursache im Code → einfachste Verbesserung → Relevanz für normale Kampagnen.

### F1 – Abgelehnter Fakt bei der Registrierung (feedback.txt, Absatz 1)

- **Wunsch:** registrieren ohne störende Ablehnungsmeldung.
- **Geschehen:**
  - #6: Der Extraktor meldete die 20-Gold-Gebühr als Angebot; Regel `guild_canon_price` lehnte ab.
  - #8: Er meldete sie als Fakt; Regel `guild_canon` lehnte ab.
  - Die Registrierung lief dennoch in 2 Zügen: Karte #7, Zahlung #9 (−20 Gold). [O]
- **Gebucht:** nur die korrekte Engine-Zahlung.
- **Einordnung:** funktionierender Schutz plus harmlose Modellabweichung. Störend ist nur die sichtbare Zeile „ENGINE REFUSED …“ im Panel.
- **Ursache:** Gildengebühren sind Engine-Kanon (absichtlich) [S]. Die Panelzeile erscheint für jede Ablehnung, auch für erwartbare Schutzfälle.
- **Einfachste Verbesserung:** bekannte, erwartbare Schutzregeln (`guild_canon*`, `world_rule` im Kampf, `dungeon_way`) nicht als „ENGINE REFUSED“ im Spielerpanel zeigen, sondern nur in `#audit`. Reine Anzeigeänderung.
- **Relevanz:** gering, aber wiederkehrend. Der Spieler nennt den Fall „wieder“.

### F2 – Bandabstand zum Holzfäller (feedback.txt, Absatz 2)

- **Wunsch:** Wer sich dem Eber nähert, nähert sich auch dem Holzfäller, der „davor“ stand. Bänder sollen wie bei Party-Kämpfen als Linie wirken (ENGAGED 0, SHORT 1, MEDIUM 2, LONG 3).
- **Geschehen:**
  - #18: Eber betritt die Szene mit MEDIUM; der Extraktor setzt ihn auf LONG. Holzfäller MEDIUM („thirty paces down the slope“).
  - #19: „*i nod and go down*“ mit HUD-Akt „näher → Eber“ (LONG→MEDIUM).
  - #20: Die Narration lässt Alaric den Holzfäller **erreichen**. Der Holzfäller bleibt im Zustand MEDIUM.
  - #22: Alaric lässt ihn an der Eiche zurück.
  - Party-Kampf #29/#30: Die Party-Linie setzt den Eber auf x=1 und den Holzfäller auf x=2 – beide auf der Plus-Seite, obwohl der Holzfäller hinter Alaric stand.
  - Folge: „ATTACK NOT MADE — Old Tusked Boar A is at MEDIUM …“ und ein zusätzlicher Schritt. [O]
- **Gebucht:** Bewegungen nur am gewählten Ziel. Der Holzfäller wurde nie SHORT, bis er im Party-Kampf ENGAGED wurde (#33).
- **Einordnung:** **Designgrenze** (kein Fehler im engeren Sinn), mit spürbarer Inkonsistenz zwischen Narration und Zustand.
- **Ursache:** Außerhalb einer Party-Begegnung gilt je Entität ein PC-relatives Band in `scene.positions[id].band`. Eine Annäherung ändert nur das Ziel. [S]
  - Die Party-Linie (`src/party_line.js`, `startLine`) setzt alle nicht als „rear“ formierten Teilnehmer auf die Plus-Seite. Ein Begleiter „hinter“ Alaric ist dort nicht ausdrückbar. [S]
- **Einfachste Verbesserung:** siehe Designfrage in §7. Kurzfristig lässt sich der Fall „Gruppe auf gleicher Distanz rückt gemeinsam“ eng beheben: ein „Näher gehen“ bewegt alle Gegner, die vorher im **selben Band** wie das Ziel standen, mit.
- **Relevanz:** **hoch**. Jede Begegnung mit mehr als einem Gegner oder einem anwesenden NPC ist betroffen.

### F3 – NPC-Hilfe im Kampf ohne Party (feedback.txt, Absatz 3)

- **Wunsch:** Ein anwesender NPC greift mit an und nimmt Schaden, ohne formelle Party; XP und Beute vorerst egal.
- **Geschehen:** Nur über `#party invite` möglich (#27). Das kostet eine NPC-Entscheidungsanfrage und erzeugt einen Anteilsanspruch. [O]
- **Einordnung:** **neuer Funktionswunsch**. Bislang hat die Engine kein Konzept „Verbündeter dieses Kampfes“.
- **Ursache:** Kämpfer der Begegnung sind Alaric, Party-Mitglieder und feindliche Gruppen. Freie Kampfhilfe narrativ zu schildern, unterbinden die Schutzregeln (`engine_owned_combat`). [S]
- **Einfachste Verbesserung:** Designfrage in §7.
- **Relevanz:** mittel. Häufig in Begegnungen mit Wachen, Jägern und Dorfbewohnern.

### F4 – Passive annehmen per Button oder Befehl (feedback.txt, Absatz 4)

- **Wunsch:** Annahme ohne Narrator-Zug.
- **Geschehen:**
  - #39: `#passives accept` meldet „NOTHING BOOKED — … say it in his own words“.
  - #41: „I take the passive“ führt zu Planner `development.accept`, Freischaltung, Narration und Extraktor.
  - Zusätzlich wurde ein Welt-Puls gewürfelt (`pulse.rolled`, open: true, kind: trace) – ein Zufallsereignis für eine reine Menüentscheidung. [O]
- **Gebucht:** Passive „Boar-Won Grit“ (DEF +4, −10 % physisch bei ≤ 50 % HP).
- **Einordnung:** **bewusste Designentscheidung** (Zusage in eigenen Worten, `src/commands.js:53`; COMMITMENTS in `src/v4/agency.js`) mit **Usability-Lücke**. Es kostet einen Zug und 3 Modellanfragen. [S]
- **Einfachste Verbesserung:** `#passives accept <name>` als ausdrücklicher Spielerbefehl, der genau die angebotene Passive bucht. Das ist auch eine eigene Entscheidung des Spielers. Ohne Narration und ohne Puls.
- **Relevanz:** mittel. Passive sind selten, wirken aber spürbar.

### F5 – Inn: nur das Bad kaufbar (feedback.txt, Absatz 5)

- **Wunsch:** Zimmer, Abendessen und Bad aus einer Preisansage kaufen können.
- **Geschehen (#70):** „Room's eight gold, dinner's two, stabling's nothing to you unless you've a horse I don't see.“ / „Bath's a gold …“
  - Das Panel zeigt Zimmer und Abendessen als „NOT A BINDING OFFER … open condition (‚unless‘)“. Nur das Bad wird ein SHOP-Eintrag. [O]
  - #76: Das Zimmer wird verbindlich (8 Gold, SHOP-Zeile).
  - „Dinner's two on top of that“ wird abgelehnt („a price the reply does not name“). [O]
  - #77/#78: Der Spieler fragt frei nach dem Zimmerpreis; die Wirtin bestätigt 8. Gekauft wird nicht – das Zimmer **wäre ab #76 kaufbar gewesen**.
  - #79: Der Spieler verlässt das Inn.
- **Gebucht:** Bad 1 Gold (#71). Rast 120 min im Inn ohne Zimmer (#73, reiner Engine-Befehl).
- **Einordnung:** **Produktfehler** (Bindung des Vorbehalts) plus **Usability-Lücke** (Kaufbarkeit ab #76 nicht erkannt; bloße Zahl ohne Währungswort).
- **Ursache:**
  - `openConditionNear` (`src/v4/finance_evidence.js:397`) prüft `OPEN_CONDITION` gegen den **ganzen Satz** (`statement.match(OPEN_CONDITION)`), nicht gegen die Klausel der jeweiligen Position. [S]
  - Offline reproduziert: Anker „Room's eight gold“ und „dinner's two“ ergeben `unless`; „Bath's a gold“ ergibt `null`. Steht derselbe Text mit dem Stall-Satz getrennt, ergeben beide `null`. [R]
  - Die Ablehnung von „Dinner's two on top of that“ entsteht in `dealTerms`/`world.js:4729`. Die genaue Teilregel habe ich nicht verfolgt (closure-intern) [O, Ursache nicht vollständig belegt].
- **Einfachste Verbesserung:** Vorbehalt auf die **Klausel** der Preisposition begrenzen (bis zum nächsten Komma oder Semikolon, das eine andere Ware oder Leistung mit eigenem Preis einleitet). Konsens, Preis- und Eigentumshoheit bleiben unberührt.
- **Relevanz:** **hoch**. Gasthäuser und Händler nennen typischerweise mehrere Posten in einem Satz.

### F6 – Zweites Inn: HUD-Preis ≠ Narrator-Preis (feedback_02.txt, Absatz 1)

- **Wunsch:** nur ein Zimmer kaufen, zum genannten Preis.
- **Geschehen (#79/#80):** Auf „*i leave and search for another Inn where i ask for ONLY a room*“ führt **eine** Narration durch **zwei** Häuser:
  - „Room's six gold“ im flour-apron rooming house;
  - „ten gold“ im wide inn, wo die Szene endet.
  - Beide Angebote wurden korrekt an ihren Orten angelegt (`offer.t80.5` 6 Gold, `offer.t80.6` 10 Gold). [O]
  - Das HUD zeigte nur das Angebot des aktuellen Ortes (10). Der Spieler kaufte es per HUD (#81) und schlief bis zum Morgen (#83). [O]
- **Einordnung:** **Modellverhalten** (zwei Orte in einer Antwort) plus **Usability-Lücke**. Engine und HUD buchten korrekt: kaufen kann man nur, wo man ist.
- **Ursache:** Der Narrator darf einen Suchgang über mehrere Orte erzählen; das HUD filtert auf den Szenenort. [S, teilweise]
- **Einfachste Verbesserung:** Im HUD ein Hinweis auf offene Angebote anderer Orte desselben Zuges („6 Gold – flour-apron rooming house, nicht hier“). Optional eine Narratorregel: Bei „suche ein anderes …“ am ersten passenden Ort enden.
- **Relevanz:** mittel.

### F7 – Party-Bandsystem für normale Kämpfe; „näher gehen“ ohne Zielwahl (feedback_02.txt, Absatz 2)

- Gleiche Ursache wie F2/F9. Neuer Bedienwunsch: **Band statt Ziel wählen.**
- **Einordnung:** Designfrage oder Funktionswunsch.
- **Relevanz:** hoch, zusammen mit F2/F9.

### F8 – Kompletter HUD-Overhaul mit Claude als UI-Designer (feedback_02.txt, Absatz 3)

- **Einordnung:** späteres Komfortprojekt. In diesem Review keine Entwürfe (Auftrag).
- **Kurzfristig relevante Kleinpunkte aus diesem Lauf:**
  - Passive-Annahme (F4);
  - Angebotshinweis anderer Orte (F6);
  - Kampfpanel-Anzeige (C29-10/11);
  - erwartbare Schutzregeln nicht als „ENGINE REFUSED“ zeigen (F1).

### F9 – Goblins: beide SHORT, Annähern sollte beide ENGAGED machen (feedback_02.txt, Absatz 4)

- **Geschehen:**
  - #94: Beide Späher treten mit MEDIUM ein.
  - #95: HUD „Näher gehen → Lookout A“; nur A wird SHORT.
  - #96: Die Narration bringt B auf SHORT (Extraktor-Position).
  - #97: „Näher gehen → Cleave → A“ trifft **nur A**; B kommt in seinem Zug selbst nach ENGAGED.
  - Ab #99 trifft Cleave beide („trifft: A, B“).
  - Speerträger #107–#111: das gleiche Muster. Cleave trifft im ersten Zug nur A, B sprintet heran, ab Runde 2 beide. [O]
- **Gebucht:** jeweils ein Cleave mit nur einem Ziel (10 STA).
- **Einordnung:** **Designgrenze**, gleiche Ursache wie F2. Kein Rechenfehler: Mit unabhängigen Bändern steht B nach dem Schritt zu A weiter auf SHORT. [S][O]
- **Einfachste Verbesserung:** wie F2. Gegner im selben Band rücken bei „Näher gehen“ gemeinsam, oder Bandwahl statt Zielwahl (§7).
- **Relevanz:** **hoch**. Flächenfähigkeiten sind für Krieger und Magier zentral.

### F10 – Formeln für Stamina und MP; schnellere Stamina-Erholung (feedback_02.txt, Absatz 5)

Formeln laut `content/rules.json` [S]:
- **Maximalwerte:** maxSTA = 100 (`max_sta_human`); maxMP = 8·INT + 4·WIL (Alaric: 60); maxHP = 50 + 5·Level + 5·VIT.
- **Erholung** (`recovery.per_hour_pct`) nur pro Stunde **gebuchter** Rast oder gebuchten Schlafs, jeweils in % vom Maximum, abgerundet: HP 10 %, MP 15 %, STA 25 %. Reisen gibt nur MP 5 % (`travel_mp_pct`). Level-ups und `#assign` füllen nichts auf.

Bestätigt durch Daten [O]:
- #53 (120 min): HP 28→53, STA 85→100;
- #117 (120 min): HP 71→99 (+28 = 20 % von 140), STA 40→90 (+50);
- #83 (708 min Schlaf): voll.
- **Ohne Rast keine Erholung:** von #138 bis #152 bleibt HP auf 2 und STA auf 66, über mehr als 90 Spielminuten Reise und Stadt.
- **Kosten:** Cleave 10 STA, Quick Slash 5 (später 4).

**Einordnung:** Balancing- und Designwunsch.
- STA ist mit 25 %/h nicht knapp, solange man rastet.
- Spürbar ist, dass **ohne** ausdrückliche Rast nichts zurückkommt, auch nicht beim Gehen oder Sprechen.

**Einfachste Verbesserung:** eine kleine deterministische Regel „STA erholt sich auch außerhalb des Kampfes über verstrichene Spielzeit“ (z. B. 10 %/h bei Reise und Szene), ohne HP. Zur Entscheidung in Phase B.

**Relevanz:** mittel bis hoch für das Spielgefühl.

### F11 – Sprint außerhalb des Kampfes über 2 Bänder (feedback_02.txt, Absatz 6)

- **Geschehen:** Außerhalb des Kampfes gibt es nur „Näher gehen“ (1 Band); Sprint ist eine Kampfaktion. [S][O]
- **Einordnung:** Funktionswunsch, gekoppelt an F2/F9 (§7).
- **Relevanz:** mittel. Wirkt vor allem bei Annäherung an Gruppen und bei Fernkämpfern.

### F12 – Warrens als Warrior ausgewogen; Überleben dank Passive (feedback_02.txt, Absatz 7)

- **Geschehen:**
  - Chief-Kampf #123–#135: HP 99 → 2.
  - Ab Runde 3 (HP ≤ 70 von 140) wirkte „Boar-Won Grit“; der Chief traf danach mit 17/18/18 statt 23.
  - Ohne Passive wäre Alaric sehr wahrscheinlich gefallen. [O]
  - HUD-Aktionen und freie Worte („I like a challenge“, „2 warriors then“) mischten sich im Kampf problemlos. [O]
- **Einordnung:** **positiver Befund**. Freischaltung und Wirkung der Passive sind nachvollziehbar und spielentscheidend.
- **Beobachtung:**
  - Der Fortschritt ist schnell: L1 → L8 in gut einem Spieltag; der Chief allein gab +810 XP (#136).
  - Kein Fehler, aber für die Balance wichtig.

### F13 – Physicker soll HP zurückgeben (~30 %) (feedback_02.txt, Absatz 8)

- **Geschehen:**
  - #150: Angebot 30 Gold, verbindlich, `service: healing`.
  - #151: per HUD gekauft.
  - Es entstehen `service.granted` und `transaction.completed`; die HP bleiben bei 2 (max. 165).
  - Der Narrator fügt einen Folgetermin „tomorrow midday“ als offenen Promise-Thread an. [O]
- **Gebucht:** nur Zahlung und Leistungsnachweis.
- **Einordnung:** **Designlücke** (kein Fehler im Code). Für den Spieler wirkt es wie ein Fehler: bezahlte Heilung ohne Wirkung.
- **Ursache:** `service.granted` hat im Reducer (`src/v4/domain.js:291`) nur buchhalterische Wirkung (`state.services`). Keine Leistungsart verändert Ressourcen. [S]
- **Einfachste Verbesserung:** eine deterministische Engine-Regel. Beim Gewähren einer Leistung `healing` erhält der Patient **einmalig** einen festen Prozentsatz der Max-HP, gebunden an die Leistungs-ID, damit nichts doppelt gebucht wird. Details in Phase B.
- **Relevanz:** **hoch**. Heiler, Tempel und Kräuterkundige sind in normalen Kampagnen häufig.

## 5. Eigenständige technische Befunde

IDs `C29-xx` (Claude-eigen, unabhängig von GPT-IDs). Schwere: **A** wichtig für normales Spiel · **B** nützliche kleinere Korrektur · **C** Beobachtung.

### C29-01 (A) Unabhängige Bänder außerhalb der Party-Linie

Siehe F2, F7, F9 und F11.

- **Kern:** zwei Bandmodelle.
  - Pro Entität, PC-relativ, wenn keine Party kämpft.
  - 1-D-Linie mit `x` im Party-Kampf (`src/party_line.js`).
- Folgen im Lauf:
  - Cleave trifft im ersten Zug zweimal nur ein Ziel (#97, #109).
  - Begleiter-Position widerspricht der Narration (#20).
  - Party-Startlinie ohne „hinter mir“ (#30). [S][O]

### C29-02 (A) Satzweiter Vorbehalt in Angeboten

Siehe F5. `openConditionNear` bindet `OPEN_CONDITION` an den ganzen Satz. [S][R]

### C29-03 (A) Bezahlte Heilung ohne Wirkung

Siehe F13. [S][O]

### C29-04 (A) Falsche NPC-Zusammenführung „Tam“

- **Geschehen:**
  - #18: „it got Tam by the hip“. #20 legt `npc.tam` an (Holzfäller, „laid up at the woodcutters' camp, hip opened to the bone“, met: false). [O]
  - #82: Reisende nennen „Tam Vess“. Der Extraktor sendet `{"id":"npc.tam","name":"Tam Vess"}` ohne sichtbare Folge; der Name bleibt „Tam“. [O]
  - #152: Der Physicker ruft seinen etwa 10-jährigen Sohn „Tam“. Extraktorzeile im ST-Log: `{"type":"person","ref":"npc.tam_boy","id":"npc.tam","name":"Tam","role":"physicker's boy",…,"here":true}`.
  - Die Engine nimmt `d.id` = `npc.tam`; es folgen `scene.entered npc.tam`, `entity.updated at: physicker`, `knowledge.gained`, `memory.recorded` („first saw {pc} at physicker“). [O]
- **Folge:** Der bettlägerige Holzfäller steht jetzt beim Physicker. Seine Karte (Holzfäller, Hüftwunde) würde künftig für den Jungen in den Narrator-Prompt gehen. Im Lauf endet die Spielzeit danach, ein Folgeschaden ist also nicht beobachtet.
- **Ursache:**
  - `personSteps`/`personIdentity` in `src/v4/world.js` (~3347/3431) übernehmen eine genannte bekannte ID direkt, ohne Plausibilitätsprüfung von Rolle, Ort, Alter oder „met“.
  - `admitPresence` sperrt nur Tote, einen anderswo wartenden Begleiter und anderswo gebundene Kämpfer.
  - Hinzu kommt eine Modellursache: Der Narrator vergibt den bereits verwendeten Namen „Tam“ erneut. [S][O]
- **Einordnung:** **Produktfehler** (Identität) plus Modellschwäche (Namenswiederholung).
- **Einfachste Verbesserung:**
  - Eine **schmale Plausibilitätsprüfung** beim Zusammenführen auf eine bekannte ID: kein Zusammenführen, wenn der Extraktor selbst eine andere `ref` (`npc.tam_boy`) und eine unvereinbare Rolle meldet, oder wenn die bekannte Person nie getroffen wurde und an einem anderen Ort festliegt. Dann als neue Person anlegen.
  - Gegen Namenswiederholung: Namensvielfalt (Designfrage für Phase B).
- **Relevanz:** **mittel bis hoch**. Bei häufigen Kurznamen wächst das Risiko mit der Kampagnenlänge.

### C29-05 (A) Gruppenanteil bleibt nach Hinterlegung offen

- **Geschehen:**
  - #45: Abgabe (+150) und `party.claim` 75 für `npc.woodcutter_oak` mit `paid: 0`; der Holzfäller ist nicht anwesend.
  - #47: „ill leave it here *i say and pay 75 gold back*“ öffnet die Zahlungskarte `dec.pay.t20.1` an den Schreiber.
  - #49: `#pay` bucht −75 an `npc.guildclerk`.
  - Der Anspruch bleibt `paid: 0`. Der Narrator-Prompt enthält von #85 bis #152 durchgehend „PARTY AGREEMENTS … 75 gold owed to npc.woodcutter_oak“. [O]
  - Zusätzlich entsteht ein narrativer Schuld-Thread mit verdrehter Richtung: „Oak left his 75-gold cut … with the Guild clerk under Alaric's name“. [O]
- **Folge:** Mechanisch hat der Spieler 75 Gold bezahlt und schuldet sie weiterhin. Trifft er Oak, droht eine Doppelzahlung oder eine falsche Erzählung.
- **Ursache:** `payClaim` (`src/party_rewards.js:103`) verlangt die Anwesenheit des Mitglieds (`s.scene.present.includes(row.who)`). Eine Zahlung an einen Dritten „für“ das Mitglied ist nicht mit dem Anspruch verknüpft. [S]
- **Einordnung:** **Produktlücke**.
- **Einfachste Verbesserung:** Eine Zahlungskarte, deren Zweck ausdrücklich einen offenen Anspruch nennt, verknüpft die Zahlung mit diesem Anspruch: Anspruch beglichen, Geld beim Treuhänder.
  - Alternative: Die Gilde zahlt den Anteil bei Abwesenheit selbst aus beziehungsweise hält ihn zurück. Dann zahlt Alaric nur seinen Teil.
- **Relevanz:** mittel. Gruppenaufträge mit abwesenden Helfern sind ein natürlicher Fall.

### C29-06 (B) Falscher Todesschutz: „the young Guild man felled the boar“

- **Geschehen (#34):**
  - Eine Respekt-Erinnerung des Holzfällers („Awed that the young Guild man felled the boar …“) wird mit `engine_owned_combat` abgelehnt: „1 young guild man dead“.
  - Eine **falsche Korrektur** gelangt in den nächsten Narrator-Prompt: „The engine's fights have killed none of the young guild man …“ (ST-Log). [O]
- **Ursache:** `COUNTED_DEAD` in `src/v4/combat_truth.js` liest „<Zahl/Artikel> <Nomen> (Hilfsverb)? <DEATH>“. Weil das Hilfsverb optional ist, wird ein **Aktivsatz** („X felled the boar“) wie „X [was] felled“ gelesen. [S]
  - Offline reproduziert:
    - „the young Guild man felled …“ und „… killed …“ werden abgelehnt;
    - „Alaric felled …“ passiert. [R]
- **Folge:** Eine Beziehungserinnerung ging verloren, und der Narrator bekam eine sinnlose Korrektur. Kein Spielabbruch.
- **Einfachste Verbesserung:** Folgt auf das Todesverb direkt ein Objekt (Artikel oder Nomen), ohne Hilfsverb davor, ist es kein Tod des Subjekts.
- **Relevanz:** gering bis mittel. Kommt bei NPC-Rede über Alaric in der dritten Person leicht vor.

### C29-07 (B) Kampfpanel nennt bei Flächenangriffen das erste getroffene Ziel statt des gewählten

- **Geschehen:** #111 wählt per HUD „Cleave → Goblin Spearman **B** · trifft: A, B“. Das Ergebnis-Panel #112 zeigt „Alaric: Cleave → Goblin Spearman **A**“; beide wurden korrekt getroffen. [O]
- **Ursache:** `src/display.js:539` druckt `name(r.strikes?.[0]?.target || r.target)`. [S]
- **Einordnung:** Anzeigeinkonsistenz zwischen HUD-Wahl und Ergebnis, kosmetisch.

### C29-08 (B) „(partial cover: -25%)“ wird auch auf ENGAGED angezeigt

- **Geschehen:** #110 zeigt „Alaric's attacks vs Goblin Spearman A (partial cover: -25%)“, obwohl A auf ENGAGED steht. Teildeckung wirkt nur über Distanz (`partialCoverAt`, `src/combat.js:361`: `band !== 'ENGAGED'`).
- Die Schadensvorschau und die Buchung rechnen richtig ohne Abzug: Cleave traf A und B mit 33. Nur das Etikett in `src/display.js:401` prüft das Band nicht. [S][O]
- **Einordnung:** irreführende Anzeige, klein.

### C29-09 (B) Questbrett Tag 2 ohne Kenntnis erledigter Aufträge

- **Geschehen:** Das Brett an Tag 2 (#85) listet erneut „Check the Charcoal-burner's Hut“ (anderer Auftraggeber). Die Hütte hatte Alaric bereits geprüft; der Abschluss ist am Vortag gebucht, ein offener Sign-Thread „Tür aufgebrochen, Meiler kalt“ existiert.
- Die Warrens-Säuberung Level 1 erscheint mit 120 statt zuvor 60 Gold. [O]
- **Ursache:**
  - Die Eingabe des Brettgenerators enthält Orte, Jagdgebiete und Dungeons, aber keine „kürzlich erledigten Aufträge“ und keine offenen Threads („ON THE BOARD ALREADY: nothing“). [O, ST-Log]
  - Dazu kommt 1 vermeidbare Wiederholungsanfrage am Tag 1 wegen `habitat.place` (striktes Schema). [O]
- **Einordnung:** kleine Weltkontinuitätslücke.
- **Einfachste Verbesserung:**
  - Eine Zeile „RECENTLY COMPLETED HERE“ in die Brett-Eingabe.
  - Unbekannte Zusatzfelder des Brettschemas still verwerfen statt neu anfragen.
- **Relevanz:** gering bis mittel.

### C29-10 (C) Belohnungsfläschchen doppelt als Weltobjekt

- **Geschehen:** #136 bucht die Sonderbelohnung „2 × fine F-Rank Stamina Tonic“ ins Inventar. Zugleich legt der Extraktor aus der Narration („two small stoppered vials“ neben dem Chief) `obj.t136.small_stoppered_vials` mit qty 2 **am Boden** an. [O]
- **Risiko:** späteres doppeltes Aufheben. Im Lauf nicht eingetreten.
- **Einordnung:** Beobachtung.

### C29-11 (C) Goblin-Kinder als Kreaturen mit Kampfprofil

- **Geschehen:** #136 legt aus „small voices behind the hide flap“ zwei Kreaturen an („goblin children“, L4/L5, 72/81 HP, Messer, `threat: false`). Im Lauf harmlos, weil der Spieler ging. [O]
- **Einordnung:** Beobachtung. Ton und Spielgefühl sind heikel, falls ein Flächenangriff sie einschließen könnte.

### C29-12 (C) Kleinkram Anzeige und Sprache

- Panel „SHOP — merchant:“ statt Name oder Rolle des Verkäufers (#70, #76). [O]
- Narrator-Prompt „2 goblin spearmans“ (Plural). [O]
- `</think>`-Leck einmal (#22). [O]
- Die ACTIVE SCENE der Antwort #106 (Weg in Teil 2) listet noch die toten Späher aus Teil 1. [O]
- Die Systemnachrichten zu `#rest` (#54, #74, #84, #118) zeigen dem Spieler Narrator-Anweisungen im Wortlaut („tell what came back as it came back, never that it did not. Narrate it as done …“). Inhaltlich korrekt, sprachlich ein Werkzeugtext. [O]

### C29-13 (C) Vermeidbare Züge und Anfragen

| Fall | Mehraufwand | Befund |
|---|---|---|
| Passive annehmen | 1 Zug, 3 Anfragen, 1 Puls | F4 |
| Freiwillige Zahlung (#47/#49) | 2 Züge | schützend, akzeptabel |
| Brett Tag 1 | 1 Wiederholung (Schemafehler) | C29-09 |
| Annäherung + Cleave | je 1 Runde mit nur einem Ziel | C29-01 |

Die Planner-Quote ist niedrig (13 von 76 Eingaben), weil der Spieler viel über das HUD spielte. Das ist ein deutlicher Kostenvorteil.

## 6. Positive Befunde (kein Änderungsbedarf)

- **Integrität:** Fold, Validierung, Event-Export, Revision und Swipe (#78, 2 Swipes, inhaltlich gleichwertig) sind sauber. [R][O]
- **Quests:**
  - Party-Kill wird der Quest gutgeschrieben (`quest.party_work`).
  - REACH-Ziel Hütte erfüllt.
  - Warrens: `dungeon.cleared` → `quest.ready` → Abgabe 120.
  - Abgelaufene Brettaufträge verfallen korrekt. [O]
- **Dungeon:**
  - Die Zeile DUNGEON AHEAD bringt genau die Slot-Kreaturen.
  - Wege und Teile werden von der Engine geführt (`dungeon_way`-Schutz 4×).
  - Rast im Dungeon funktioniert. [O]
- **Kampf:**
  - Cleave mit zwei Zielen rechnet DEF je Ziel getrennt (#111: 33/33 bei DEF 1/2). [O]
  - Initiative, Sprint der Gegner und „ATTACK NOT MADE … nothing spent“ sind verständlich. [O]
  - 15 Positionsmeldungen der Narration im aktiven Kampf wurden zu Recht abgelehnt. [O]
- **Passive:** Freischaltung über Kampfprüfung (`passive:trial`), Benennung über 1 Anfrage, Wirkung genau ab ≤ 50 % HP. [O]
- **Handel:** HUD-Käufe (Bad, Zimmer, Heilung) sind korrekt bepreist und gebucht. Ein Angebot an einem anderen Ort wird nicht fälschlich verkauft. [O]
- **Schutz vor erfundenen Personen:** Gruppen und Statisten werden nicht zu Personen (`ambient` 3×, `collective_person` 1×). [O]
- **Gilde:** Gebühren und Auszahlungen bleiben Engine-Kanon. Die Registrierung läuft trotz der Modellabweichung glatt. [O]
- **Kosten:** 138 Anfragen für 76 Eingaben, ohne Fehler oder Abbrüche. [O]

## 7. Abgelehnte Extraktorzeilen – Einordnung

41 Ablehnungen in Stand 02 [O]:

| Regel | Anzahl | Einordnung |
|---|---|---|
| `world_rule` (Positionen im aktiven Kampf) | 15 | Schutz wirkt, harmlos |
| `thread_change` | 5 | harmlos (Thread-Änderung ohne Liste) |
| `dungeon_way` | 4 | Schutz wirkt |
| `ambient` | 3 | Schutz wirkt. #148/#150: der Junge wurde als Statist abgelehnt, bevor er in #152 falsch zugeordnet wurde (C29-04). |
| `regard_evidence` / `regard_value` | 3 | harmlos |
| `guild_canon_price` / `guild_canon` / `engine_owned_fact` | 3 | Schutz wirkt (F1) |
| `attack_commitment` | 2 | Schutz wirkt (#106) |
| `quest_count` | 1 | Schutz wirkt (Trophäe ≠ Zählung) |
| `engine_owned_combat` | 1 | **Fehlalarm** (C29-06) |
| `plan_evidence`, `time_authority` | 2 | harmlos; die 20 min Häuten (#34) wurden nicht gebucht |
| `collective_person` | 1 | Schutz wirkt |
| `offer` (Preis nicht genannt) | 1 | **Usability** (F5, „Dinner's two“) |

Fazit: 39 von 41 Ablehnungen sind Schutz oder harmlose Modellabweichung. Echte Spielprobleme sind 2: C29-06 und die Abendessen-Zeile.

## 8. User28-Korrekturen – natürliche Ausübung

| Korrektur | Ausgeübt? | Bewertung | Beleg |
|---|---|---|---|
| **U28-03** Standardband MEDIUM für neue anwesende Kreaturen | ja, 5× | **positiv bestätigt**: Eber #18 und #26, Späher #94, Speerträger #106, Chief #122, jeweils `scene.entered band MEDIUM`. Spätere Extraktor-Positionen (Eber LONG) überschreiben wie vorgesehen. | [O] |
| **U28-17** ACTIVE SCENE für vorab eingesetzte Kreaturen | ja, 3× | **positiv bestätigt**: Die Narrator-Anfragen zu #96, #108 und #124 führen die Slot-Kreaturen mit Handle, Band, Deckung und Bewusstsein. Die Eintrittsnarration bekommt dazu DUNGEON AHEAD. Kleiner Rest: veraltete Tote in der ACTIVE SCENE der Weg-Antwort #106 (C29-12). | [O] |
| **U28-02** HUD Band vs. Gegneranker | ja | **teilweise bestätigt**. „Cleave → B · trifft: A, B“ erscheint korrekt, wenn beide in Reichweite sind (#99, #101, #111), und beide werden getroffen. Die Kombination „Näher gehen → Cleave → A“ (#97, #109) zeigt keine Trefferliste, getroffen wurde dann nur A. Das Ergebnis-Panel nennt das erste getroffene Ziel statt des Ankers (C29-07). Ob C29-07 durch U28-02 entstand, habe ich nicht geprüft; keine Regression belegt. | [O][S] |
| **U28-08/24** Mengenwahl im Handels-HUD | Kaufpfad ja, Mengenwahl nein | **im Kern nicht ausgeübt**. Alle Käufe hatten Menge 1 (Bad #71, Zimmer #81, Heilung #151); der Kaufpfad über das HUD funktioniert. | [O] |
| **U28-15** Handels-ID-Zuordnung (Beuteverkauf) | nein | **nicht ausgeübt**: kein Verkauf im Lauf. | [O] |

Eine Regression einer U28-Korrektur ist nicht belegt.

## 9. Vorläufige eigene Priorisierung (vor Phase B)

1. **Wichtig für normales Spiel:**
   - C29-01 Bänder: Gruppe im selben Band rückt mit, oder Bandwahl – Designentscheidung.
   - C29-02 Vorbehalt pro Klausel.
   - C29-03 Heilung als deterministische Leistung.
   - C29-04 Identitäts-Plausibilität.
   - C29-05 Anspruch bei Hinterlegung.
2. **Nützliche kleinere Verbesserungen:**
   - F4 `#passives accept <name>`;
   - C29-06 Todesschutz Aktivsatz;
   - C29-07/C29-08 Kampfpanel;
   - F1 erwartbare Schutzregeln nur in `#audit`;
   - F6 Hinweis auf Angebote anderer Orte;
   - C29-09 Brett-Eingabe.
3. **Zusammenhängende Designentscheidungen:**
   - Bänder, Sprint, NPC-Kampfhilfe ohne Party (F2/F3/F7/F9/F11);
   - Erholung außerhalb der Rast (F10);
   - Höhe der Heilleistung (F13);
   - Namensvielfalt (C29-04).
4. **Beobachtung:** C29-10, C29-11, C29-12, Fortschrittstempo (F12).
5. **Später:** HUD-Overhaul (F8).
6. **Positiv:** Abschnitt 6.

## 10. Grenzen dieses Reviews

- Die lokale Installations-SHA des Spielers ist nicht belegt. Die Befunde gelten für den Code an `e8f4cf8c`.
- In Stand 02 sind die Anzeigen (Panel, HUD-HTML) älterer Nachrichten ausgedünnt. Für #0–#78 habe ich Stand 01 genutzt. Für spätere Nachrichten habe ich die Panels aus Stand 02 und die Narrator-Prompts aus dem ST-Log genutzt.
- Die HUD-Darstellung habe ich nur über Panel- und Eingabetexte beurteilt, nicht visuell [N].
- Die Ablehnung „Dinner's two on top of that“ ist nur bis `world.js:4729` verfolgt (C29-02 betrifft sie nicht).
- Keine Live-, Provider- oder ST-Läufe. Offline-Reproduktionen: `openConditionNear` und `stripFalseDeaths`/`combatTruth`, beide mit dem Engine-Code der Referenz, ohne Modell.
