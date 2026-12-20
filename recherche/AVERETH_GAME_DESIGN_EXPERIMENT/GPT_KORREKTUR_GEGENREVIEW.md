# GPT-Gegenreview · GD5-Korrektur (20.12.2026)

**Urteil: Mechanikverbund und vier der fünf ursprünglichen Korrekturen abgenommen; Aufenthaltsrecht braucht noch einen kleinen Anschlussfix vor Produktfreigabe.** Beide Restbefunde betreffen dasselbe Zugangsmodell. Keine Produktänderung, kein Merge.

## Stand und eigene Prüfung

- Main vor diesem Bericht: `a648ffdf27e35c507c41cd7d89f568fd19216795`.
- Korrekturkandidat `experiment/avereth-gd5-integration` = `70b22b3cd384b792b30e841cac24338294d93cbc`, direkter Nachfolger des vorherigen GPT-Prüfstands `ca5fd5a28c8f767723419265c937aa9feb656713`. 26 geänderte Dateien, eine Korrekturetappe. Manifest weiterhin 4.3.0-c.6.6.326, A0 und Kandidat nicht verwechseln.
- Basis: GPT_INTEGRATION_GEGENREVIEW.md, Nachtrag GD5_INTEGRATION.md, ENT-528/529, tatsächliche Produktänderungen und Regressionen.
- Unabhängig: rekonstruiertes Prüfverzeichnis; **370 relevante Quell-, Content-, Test- und Prüfprogrammdateien** anhand des Git-Trees vollständig blobgenau abgeglichen, zusätzlich benötigte Testhelfer/Replay-Dateien und U38-Originalfixture nachgeladen. **136/136** gezielte Tests, Node 24.24.0, kein Skip. Direkter node --test-Aufruf der GD5-Dateien, quest_field, u38_bow_growth, mv317_growth, mv317_trade_quests, ap08_field_freetext, pulse*, online_block, e6_quests und stage_rewards. Die ersten lokalen Läufe entdeckten fehlende Helfer/komprimiertes Fixture (kein Produktfehler); nach Remote-Abgleich alle grün. Zusatzprogramm gd5_checks.mjs ebenfalls ausgeführt.
- Codex dokumentiert auf dem Kandidaten 1307/1307 Release-Tests in 188 Dateien, 273,9 s, ST 81/81 in 203 s, null Seitenfehler, offline Mock. Eigener vollständiger Release- und ST-Lauf nicht erneut durchgeführt. TECH-17 ist damit nicht widerlegt; echte Modelle und persönliches Spielgefühl bleiben ungeprüft.

## Prüfung der ursprünglichen Befunde

| Befund | Status |
|---|---|
| GD5-GPT-01, Ablehnung über Antwortgrenze | Bestanden: schrittbezogene stayDenied/stayUntil in serializableAuth, alte Pending-Auflösungen, Zeit und Recovery abgesichert. Gezielte Tests: 5/120/480 Minuten nach Ladung, erlaubte Nebenhandlung und abgelaufene Zielzeit. |
| GD5-GPT-02, gepaarte Skillwahl | Bestanden: beide Varianten im Hub und im Heldenatelier, Planer verlangt klare Wahl, IDs und Skillnamen einschließlich gemeinsamer Absage, eine Ersetzung, Refold. U38-Bogen-/Growth-Prüfungen grün. |
| GD5-GPT-03, stationäre Tätigkeiten im geschlossenen Raum | Kernkorrektur für work/craft/errand, Praxis und Pausen bestanden; angrenzender Bug K-01 unten: realer Innenbeleg und localTask sind inkonsistent. |
| GD5-GPT-04, Reise und exponierte Rast | Bestanden: eigene Reiseexposition beendet die Eingabe vor gefährlicher Rast, ohne eigenes Reisefenster korrekte Pausenexposition, gebuchtes Zimmer möglich, Unterbrechung und Regeneration nur gebuchter Minuten. |
| GD5-GPT-05, abgelaufene Folgeangebote | Bestanden: openReport lässt expired zu, verhindert andere Nachfolger und prüft gültigen Beleg, Rang, Ort, Zweig und Tag. Kein Zwangsaushang/Doppelabschluss. |
| R-A / ENT-528 | Bestanden im beauftragten Modell: 1440-min-Grenze, neue Nacht, Mitternacht zählt nicht doppelt, Ortswechsel/Altzustand, geplante Pausenkette und echte Unterbrechung. |
| R-B / ENT-529 | Gildenbank und grundlegende Öffnungsgrenze bestehen. Neue Gegenprobe K-02: normaler Tagesclerk gilt wegen fortbestehender Präsenz ohne Nachtbeleg als Nachtdienst. |

### PULSE: konkrete Verbesserung gegenüber dem alten Stand

Eigene Wiederholung von tools/gd5_checks.mjs, je 128 gepaarte Seeds, Stop nach erster Unterbrechung, Beginn 18:15 am Startvorplatz:

| Folge | Fenster vorher | Unterbrechungen vorher | Fenster jetzt | Unterbrechungen jetzt |
|---|---:|---:|---:|---:|
| 480 | 128 | 4 | 128 | 4 |
| 60+60+360 | 128 | 1 | 255 | 4 |
| 15+465 | 128 | 1 | 255 | 4 |
| 60+60+360+1440+1440 | 128 | 1 | 497 | 17 |

Die neue Nacht wird wirksam, kleine Teilungen vor ihr bleiben ohne zusätzliche Entscheidung. Die Zahl der Fenster ist wegen des Abbruchs bei Unterbrechung kleiner als maximale theoretische Anzahl. Kein genereller Balancebeweis oder neuer Tarif; die beabsichtigte Umgehung ist in dieser Reihe beseitigt.

## Zwei Restbefunde – fokussierter Anschlussfix

### GD5-K-01 · P2 · Lokale Suche/Sammeln umgehen den bereits erkannten Ladeninnenraum

Produkt `src/v4/commands.js:1878–1882` verwendet für localTask nur guild_hall oder p.open===false. `src/v4/stays.js:32–48` und `src/v4/settlement.js:245` berücksichtigen darüber hinaus einen Innenraum nach kind und die Anwesenheit des tatsächlichen Ladenmitarbeiters. Die beiden Entscheidungen laufen damit auseinander.

**Reale offline Handler-Kette, kein manuell gesetztes Innenflag für den Hauptfall:** Seed 7, campaign → walk Alderwatch → walk Red Nails. Ankunft Minute 550 (09:10); pfadgebundener npc.shop_a76288db_smith ist in scene.present, Ort kind=site, open nicht gesetzt. `#wait 590` bucht bis 19:00, Minute 1140. pausePlan(work,480) liefert korrekt Shop closed / available 0. Der unmittelbar folgende geskriptete Planer-Schritt `{type:'activity',kind:'gather',what:'the room',minutes:480}` wird dennoch resolved und erzeugt time.advanced (gather,480); Endzeit 03:00. Ein getesteter lokaler search mit demselben Innenkriterium wird authorized und kann über die Antwort fünf Minuten buchen. Gegenprobe: bei explizitem open:false werden gather und search korrekt verweigert; kind=interior ohne open:false erlaubt sie hingegen. Kein Nachweis einer zusätzlichen Heilung oder erfundenen Beute, aber derselbe bereits korrigierte Zeit-/Hausrechtsfehler über einen anderen Zugang.

**Minimalfix:** lokale stationäre gather/search gegen dieselbe zentrale Innen-/Vorplatz-/Öffnungsentscheidung wie andere Aufenthalte prüfen, statt einer zweiten engeren Ortsklassifikation. Tatsächliche Außen-/Wegsuche, Jagd, legitime Räume, Gastrecht und explizite Dienste nicht sperren. Tests: gewöhnliche Tagesankunft, bis Ladenschluss warten, gather/search mit und ohne Dauer, Antwortzeit und Schließzeitgrenze; kind=interior, open:false, sichtbarer shopkeeper, unbesetzter Vorplatz als freie Außentätigkeit. Kein neuer Zeit-/PULSE-Mechanismus.

### GD5-K-02 · P2 · Gewöhnliche Tagesanwesenheit eines Gildenclerks wird fälschlich Nachtdienst

`src/v4/stays.js:44–47` bestimmt nightDesk aus hall && !publicHall && staffedDesk(s). `src/v4/shop_staff.js:68` prüft Rolle, Sichtbarkeit/Anwesenheit/Dienstfähigkeit, jedoch keinen zeitlich belegten Nachtbetrieb. staffGuildDesk erzeugt den Routineclerk bei gewöhnlicher früher Ankunft; der Fold entfernt diesen tagsüber erzeugten Mitarbeiter nicht automatisch bei 22:00. Die Bedingung im Fachplan und im Integrationsbericht ist ausdrücklich: Tagesbesuch sagt keine Nachtschicht voraus.

**Reproduktion ohne manuelle Zustandsänderung:** Seed 7, campaign → walk Alderwatch → walk Guild Hall. Minute 550, automatisch erzeugter npc.guild_desk_2fc15af7 (source kind engine, why guild_desk) anwesend. `#wait 770` bis Minute 1320 (22:00). Der Clerk bleibt scene.present. pausePlan(wait,480) liefert Night desk / available 480 / ok true. `#wait until dawn` bucht 480 Minuten bis 06:00, PULSE frame inside/safety safe, kein Schlaf/keine Heilung. Damit bleibt der vom Nutzer abgelehnte kostenlose sichere Zeitsprung über Nacht bei gewöhnlichem Tagesbesuch möglich. Die vorhandene Regression setzt für die Negativprobe eine leere Halle und für den Positivfall den Clerk ausdrücklich zu Nachtbeginn; sie prüft nicht den Übergang gewöhnlicher Routineclerk → 22 Uhr.

**Minimalfix:** Routine-Tagesdienst nicht als Beleg für Nachtbetrieb zählen. Entweder ausdrücklich zeitlich nachgewiesenen Nachtbetrieb (Dienst-/Gastrecht) verwenden oder klares Öffnungszeitmodell, das Routineclerk allein nachts keinen öffentlichen Aufenthalt erlaubt. NPC muss nicht künstlich despawnen; sein bloßes Vorhandensein ist kein Recht. Bei tatsächlich belegtem Nachtdienst darf Warten bis zum Morgen weiterhin möglich sein, kein Schlafrecht daraus. Test gewöhnliche Hallenankunft tagsüber → bis 22 warten → 8h verweigert, auch mehrfach/Refold, tatsächlicher spezifischer Nachtbeleg erlaubt, Gastrecht erlaubt, freie Außencamps. Nicht pauschal legitime Schalterinteraktion während Öffnungszeit verschlechtern.

## Empfehlung

Nur diese beiden eng zusammenhängenden Befunde mit einem kleinen gemeinsamen Zugangskorrekturpatch schließen. Keine erneute GD5-Architekturarbeit, keine neuen Massensimulationen, keine Änderung der Regeneration oder Tarife. Gezielt die beschriebenen Realketten und Randfälle durchführen, einmal passende Regression/Gesamtabnahme nach Korrektur. Die fünf ursprünglichen Korrekturen sind sonst überzeugend; die Kampfforschung kann bereits auf `70b22b3c` **separat und ohne Produktmerge** beginnen, wenn die nächste Restkorrektur parallel nur auf dem GD5-Integrationsbranch erfolgt. Der gemeinsame Produktstand muss vor persönlicher Freigabe den bereinigten GD5-Kandidaten beinhalten. Keine automatische Produktfreigabe.
