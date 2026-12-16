# Avereth .298 – Abschließende Problemliste nach dem gemeinsamen Gegenreview

**Auftrag:** Gegenprüfung des [GPT-Gesamtgegenreviews](GPT_GESAMTGEGENREVIEW.md), der Phase II-B und der User34-Auswertung gegen den eigenen [Architekturbericht](README.md). Ergebnis ist eine einzige, deduplizierte und priorisierte Befundliste als Grundlage der Patchaufträge. Der Patchplan selbst ist das noch nicht.

**Stand 16.12.2026.**
- Referenzen: main `21ca357b`, Produkt .298 `8ba56b4e`, A0 `6a32b6ca` (unverändert, sauber) und UI-Experiment `experiment/299-living-stage` `4d271a3a`.
- Ich habe einen Prüfdurchgang ausgeführt: keine Produktänderung, keine Branchänderung, keine Referenzfreigabe, keine kostenpflichtigen Modellaufrufe.
- Offline-Gegenproben liefen mit dem Mock-Planer und dem Mock-Extractor der Produkttests. Skripte: [werkzeuge/gegenreview/](werkzeuge/gegenreview/).

## 0. Quellen, Verfügbarkeit und Legende

| Kürzel | Quelle | Verfügbarkeit |
|---|---|---|
| **U** | [User34-Review](../../testrun_10b/user-20261216-071037-298/REVIEW.md) und [Manifest](../../testrun_10b/user-20261216-071037-298/MANIFEST.md) | Auf main liegen nur Review und Manifest. **Die persönlichen Originaldateien von User34 (Chat-JSONL, Events, Feedback-Text, ST-Log) sind nicht verfügbar.** Aussagen über U-Abläufe stützen sich deshalb auf das Review und auf eigene Offline-Gegenproben. |
| **O** | [II-B-Abschlussbericht](../../testrun_10b/openrouter-20261216-ui-naturtest/ABSCHLUSSBERICHT.md), [Befunde](../../testrun_10b/openrouter-20261216-ui-naturtest/BEFUNDE.md), [Testabdeckung](../../testrun_10b/openrouter-20261216-ui-naturtest/TESTABDECKUNG.md) | Originalaufnahmen verfügbar: `kampagnen/*.gz` mit Chat, Events und Modellanfragen. Für B03, B07, L14, I228 und die Ortsverwerfungen selbst ausgewertet ([ii_b_belege.py](werkzeuge/gegenreview/ii_b_belege.py)). |
| **C** | Eigener [Hauptbericht](README.md) und [Befundverzeichnis](BEFUNDE.md): 87 Befunde und 19 Ergänzungen | vollständig |
| **G** | [GPT-Gesamtgegenreview](GPT_GESAMTGEGENREVIEW.md) GG-01 bis GG-16 und N-Empfehlungen | vollständig |
| **UI** | UI-Branch `experiment/299-living-stage`, sechs Commits seit A0; Sichtungsbericht [Spielgefühl II](../AVERETH_LEBENDIGE_SPIELBUEHNE/README.md) (main `ba6bf1df`) | Der Diff betrifft nur `src/ui/stage/*`, eine Zeile in `index.js` (`planning`) und UI-Tests und Werkzeuge. Die Engine ist unverändert. Laut Bericht keine Übernahmeentscheidung; „zusätzliche Standardorte“ sind dort ausdrücklich zurückgestellt, die Ortsfragen bleiben beim Gegenreview. |

**Stand je Befund**
- *bestätigt (Original)*: an Originaldaten auf main nachvollzogen.
- *bestätigt (Code)*: Ursache im Produktcode belegt.
- *reproduziert (offline)*: eine synthetische Gegenprobe zeigt dasselbe Verhalten.
- *berichtet*: nur Bericht; Original nicht verfügbar oder Browserprobe offen.
- *Hypothese*: Ursache vermutet, nicht belegt.

**Kategorie**
- **PF** Produktfehler
- **BD** Bedienung/Darstellung
- **TR** Test- und Runnerarchitektur
- **TA** technische Altlast
- **DE** Designentscheidung
- **KE** kreative Erweiterung

**Priorität** wie im Auftrag:
- **P1** dringende Blockade oder schwerer Zustands- bzw. Bedienfehler.
- **P2** nächste Entwicklungsaufträge.
- **P3** nachrangig oder später.
- **P4** bewusst unverändert, nicht ausreichend begründet oder nicht mehr relevant.

Die Priorität richtet sich nach der Wirkung auf das Spiel, nicht nach Codegröße oder Regex-Zahl. F/E-Inhalte haben Vorrang vor höheren Rängen. Spielerhoheit, Mechanik, Spielspaß und Erweiterbarkeit stehen vor technischer Perfektion.

## 1. Ergebnis in Kürze

- **3 × P1**:
  - **AP-01** Erzählte Ankunft ohne Ortsbuchung (stille Verwerfung).
  - **AP-02** Beschaffungsaufträge über den empfohlenen Kauf nicht erfüllbar.
  - **AP-03** Attributverteiler verliert den Entwurf und ignoriert das Bestätigen still.
- **15 × P2** (AP-04 bis AP-17, einschließlich AP-04b), **19 × P3** (AP-18 bis AP-36) und eine Sammelzeile laufender UI-Arbeit (AP-37). **P4**: 27 der 87 Bereichsbefunde, 11 Ergänzungen (K-04 bis K-14) und 10 bewusste Nicht-Maßnahmen (§6).
- Alle 106 ursprünglichen Befunde, GG-01 bis GG-16, B01 bis B07 samt Nebenbelegen, U34-01 bis U34-08, I.1, I.5 und S1 bis S8 sind in §7 genau einem AP zugeordnet oder als P4 begründet.
- **Gezielte Prüfungen haben drei Ursachen geklärt, die bisher offen waren:**
  - **U34-01:** Die neue Ortszeile „the market district“ wird im C-Pfad still verworfen. Grund: `use an established address or a local site` (`world.js:276`). Der Snap landet nur in `extract.applied.snaps`. In II-B gab es zwei weitere stille Verwerfungen (Linn L14 beim Schmied, Ivo I288 am Wehr). Der kombinierte, bereits erledigte Abgabeschritt ist **nicht** die Ursache.
  - **B03:** Die Erzähleranfrage von L68 enthält den per HUD abgeschlossenen Verkauf nicht. Gemeldete Systemzüge gelangen nur in zwei Einzelfällen in den Erzählkontext: als `paidCardFacts` und als letzte Gildenabrechnung.
  - **U34-02:** `frame.js:227` baut das Atelier bei jedem Wechsel von `busy` neu auf, `load()` leert dabei den Punkteentwurf. `allocation().submit` gibt bei Sperre still `false` zurück.
- **Abweichungen von GPT** sind in §8 begründet:
  - AP-02 setze ich auf P1 statt „P2 mit P1-Kandidatur“.
  - U34-03 setze ich auf P2 statt P1.
  - Die Prosa-Klassifikation steht bei P3 statt P2.
  - B04 (Lehrer/Kupfer) steht bei P3.
- **Abweichungen vom eigenen Bericht:**
  - E-01 (Persistenz) P2 → P3.
  - C1-09 (Brettmischung) P3 → P2.
  - G-01/G-02 P2 → P3.
  - K-01: übersetzen statt weglassen.
  - F-01 als Entscheidungspaket mit TECH-03 zusammengelegt.

## 2. In diesem Durchgang neu geprüft

| # | Frage | Ergebnis | Beleg |
|---|---|---|---|
| V1 | Warum zählt die gekaufte Ware bei SUPPLY nicht (B07)? | Die Angebotszeile übernimmt die Prosaformel „three hardtack parcels, sealed in oil-paper, ties thrown in“ als Artikelnamen. `supply()` verlangt `headOf(name) === headOf(what)`, also „sealed“ ≠ „ration“. `headOf("ration pack")` ergibt „pack“. Die lockerere Funktion `carried` (`guild.js:681`) wird für SUPPLY nicht genutzt. I348: Das `give` (resolved) läuft vor `quest.turn_in` (refused „rations: 0/3“). Die Antwort erfindet den Südkai, `quest.detailed` speichert ihn als note und schedule. | `quests/blocks.js:396-424`, `guild.js:670-679`, [supply_headof.mjs](werkzeuge/gegenreview/supply_headof.mjs), ii_b_belege.py |
| V2 | Warum zeigt das erste Brett nur Kampf? | Das Gewicht wirkt je Angebot, nicht je Familie (`core.js:371-380`). Die Jagd liefert ein Angebot je Population, die Feldfamilien je höchstens min(1, 6/n), SUPPLY genau eines. Die Regel 4 tauscht das letzte Angebot ohne Kampf gegen Kampf (`core.js:417-423`). In II-B waren alle drei ersten Bretter 5/5 Kampf (`auswertung/*.board.json`). | `core.js:351-425`, `rules.json:543` |
| V3 | Ursache von U34-01? | Offline: Der Gang zu „the market district“ wird gebucht („booked: place not known yet“). Die Ortszeile (district unter loc.alderwatch, alaric_here) wird still verworfen. Die Ereignisse `memory.recorded, pulse.outcome, extract.applied` entsprechen der Signatur von U34-01. Dasselbe gilt mit vorangestelltem Abgabeschritt und mit Antwortzeile. Der Atlas von Alderwatch hat fünf Viertel (West Bell, Barrel End, High Press, Alder Rise, Millrace), keines heißt Markt. II-B hat zwei weitere stille Verwerfungen: Linn L14 („smith's shop“, Chat 7/8) und Ivo I288 („weir“, Chat 179/180), beide über „within the place“. | `world.js:262-277, 500, 4298-4304`, `commands.js:1424-1431`, [u34_01_markt.mjs](werkzeuge/gegenreview/u34_01_markt.mjs), [alderwatch_atlas.mjs](werkzeuge/gegenreview/alderwatch_atlas.mjs) |
| V4 | Warum verhandelt der Clerk Verkauftes neu (B03)? | Die L68-Erzähleranfrage enthält kein „Verkauft“, „I sell“ oder „SOLD“, aber das offene „Seven gold the lot“. Einzelregeln gibt es nur für `#pay`-Karten (`native_pay.js:134-146`, `host.js:362`) und für die letzte Gildenabrechnung (`context.js:1239`). | ii_b_belege.py |
| V5 | Woher kommt der Preis 8 statt 80 (L14)? | Die Erzähleranfrage beim Schmied enthält keine Preise und kein `TRADE HERE NOW`. Erst danach setzt die Engine `engine_price` 80 und 140. | ii_b_belege.py |
| V6 | Betrifft B01 das Live-Spiel? | `revisionRecord` (`action_input.js:36-52`) entfernt `ms` bei extraction, plan, interp, board und forge, aber nicht bei `party_call` und `party_calls`. Im Live-Spiel bleibt der gespeicherte Record gleich. Betroffen ist das Replay mit neu berechneter Laufzeit. Das stimmt mit O und G überein. | Code |
| V7 | Mechanismus von U34-02? | `frame.js:227` ruft `mountPage(api,true)` bei `page.blocked!==d.busy` auf. Das Atelier führt dann `cleanup.update` → `reset()` → `load()` → `plan={}` aus (`atelier/app.js:68-74, 499-522`). Alte Bücher behalten dagegen `page.view()` (`books.js:10-24`). `allocation().submit` liefert bei `api.blocked` still `false` (`atelier/model.js:91-94`). | Code, Browserprobe offen |
| V8 | Wo zeigen Spielerpanels interne IDs und Regieanweisungen? | `#field`-Panels übernehmen die Erzählerzeile aus `features.js:143-226` samt Feature-ID und „Tell exactly this.“ (Ivo I365, Chat 228). Die Nutzernachricht enthält die volle ID. | Original |
| V9 | Schützt `quest.detail` andere Blöcke? | Nein. Nur die Jagd (Unterschrift) und Lieferungen (DELIVER/GIVE) haben eine Sperrregel (`world.js:2891-2930`). | Code |
| V10 | Was deckt der UI-Branch ab? | Minimap aus Atlasblättern und Grenznachbarn, Absichtsgebärden während der Wartezeit, wiedererkennbare Bewohnerfiguren, Duellregie und breite Kampfansicht, Wachssiegel bei bestätigten Aufträgen und eine „unverbindliche Vormerkung“ (`pencil`) **nur für Kampfaktionen** während des Weltabgleichs. **Nicht** abgedeckt: Attributverteiler, Inventarmodal, Standardorte (Engine-Wissen), Ortsbuchung. | `git diff 6a32b6ca..4d271a3a` |
| V11 | Ist LOCAL SETTING absichtlich? | Ja. Es kam mit „lokaler Lore“ (5ccc0436, 8a967050). Übersetzen statt weglassen ist damit die passende Richtung, wie G es vorschlägt. | git log |

## 3. P1 – dringend

### AP-01 · Erzählte Ankunft ohne Ortsbuchung: die Ortszeile wird still verworfen

1. **Kurzbeschreibung.** Die Antwort bringt Alaric an einen neuen oder ungebuchten Ort. Die Engine verwirft die Ortszeile ohne sichtbare Folge, der Zustand bleibt am alten Ort.
2. **Quellen und Belege.**
   - U34-01, M77/78: Markt erzählt, State und HUD bleiben in der Gildenhalle. Original nicht verfügbar.
   - O Linn L14: Schmied (derselbe Zug wie der Preisbefund L14), Snap „no way or search of his this turn goes to the smith's shop: he stays at Glassmere“.
   - O Ivo I288: Wehr (Rettungsszene von B02), gleicher Snap.
   - C: HB-3, B-03, N-02 (gleiche Domäne, andere Ursache).
   - Code: `world.js:262-277` (neues district, region oder settlement im C-Pfad nur mit vorhandener Adresse), `world.js:500` (Snap nur im Eintrag), `world.js:2648-2700, 4298-4304`, `commands.js:1424-1431`.
   - Offline: V3.
3. **Art und Stand.** Bestätigter Fehler, Mechanismus reproduziert (offline). Für M77 sehr wahrscheinlich derselbe Pfad: gleiche Delta-Form, gleiche Ereignissignatur. Die Snap-Liste im persönlichen Original ist nicht prüfbar. **PF.**
4. **Ursache und Wirkung.** Zwei Wege führen zu „erzählt dort, gebucht hier“:
   - (a) Ein Gang zu einem unbekannten Stadtteil ist erlaubt. Das neue Viertel verbietet aber die Atlasübernahme, und das passende Atlasviertel ist für Planner und Erzähler kein bekanntes Ziel.
   - (b) Der Gang wird als Schritt „within the place“ gebucht, die Antwort betritt aber einen Laden oder Ort.

   In beiden Fällen gibt es weder `delta.rejected` noch ein Panel noch eine Korrektur für die nächste Antwort. Folgen: falscher Ort für Brett, Händler, Reiseursprung, Minimap und Atlas; Text und HUD laufen sichtbar auseinander. Der in M77 zusätzlich geplante, bereits erledigte Abgabeschritt wurde korrekt abgelehnt und ist nicht die Ursache.
5. **Priorität P1.** Der Fehler verletzt die Kernzusage „gebucht = erzählt“ bei der häufigsten Handlung, dem Gehen. Er tritt in zwei unabhängigen Erhebungen auf (U einmal, O zweimal in 146 Eingaben) und ist für den Spieler sichtbar. **Wie G P1**, aber mit benannter Ursache und breiter als der kombinierte Plan.
6. **Lösung.** Eine allgemeine Regel statt neuer Einzelfälle:
   - (1) Eine Ortszeile mit alaric_here, die die Engine nicht übernimmt, endet nie still. Entweder gilt der nächstliegende zulässige Ort: ein bekanntes oder kanonisches Atlasviertel bzw. eine öffentliche Adresse mit passendem Dienst, sonst eine lokale Stelle im aktuellen Viertel, wie bei Läden bereits erlaubt. Oder die nächste Antwort bekommt eine Korrektur „he is still at …“ und der Spieler einen Hinweis.
   - (2) Generische Stadtwörter („market district“, „the market“) über die vorhandenen Atlasviertel und Diensttypen auflösen.
   - (3) „within the place“ nur für Standortwechsel innerhalb eines Ortes; ein genannter Laden in der Stadt ist ein Gang.
   - Kein Teleport an erfundene Orte, kein Aufweichen des Atlasverbots für neue Viertel.
7. **Abhängigkeiten und Überschneidungen.** AP-17 (öffentliche Standardorte) liefert bekannte Ziele und senkt die Häufigkeit. AP-07 gehört zur gleichen Domäne, hat aber eine eigene Ursache. Berührt B-02 (Resolver). Der UI-Branch ändert hier nichts; die neue Minimap macht den Fehler eher sichtbarer.
8. **Abnahme.**
   - u34_01_markt.mjs A/B/C zeigt Ortswechsel oder sichtbare Korrektur.
   - Linn L14 und Ivo I288 offline neu anwenden.
   - Negativfälle: erfundene Stadt oder fremdes Reich bleiben abgelehnt; „by the fire“ bleibt ohne Ortswechsel.
   - Fold-, Save- und Reload-Probe.
9. **Nutzerentscheidung.** Klein: Darf ein generischer Stadtteil auf ein Atlasviertel abgebildet werden (empfohlen), oder wird er nur lokale Stelle?

### AP-02 · Beschaffungsaufträge (SUPPLY) sind über den empfohlenen Kauf nicht erfüllbar

1. **Kurzbeschreibung.** Gekaufte Ware wird nicht als die geforderte Ware erkannt. Dazu gibt ein kombinierter Plan die Ware vor der Prüfung weg.
2. **Quellen und Belege.**
   - O B07, I320–I348: Gold 328 → 325 und drei Stück gekauft; die Abgabe ergibt „rations: 0/3“.
   - C: C1-08, C1-10.
   - G: GG-04.
   - Code: `quests/blocks.js:396-424`, `guild.js:670-679`, `families/field.js:108-117` (einzige SUPPLY-Familie, „rations“ 3 bzw. 12), `rules.json:543` (supply 5), `rules.json:714-715` (food- und preserved-Muster enthalten hardtack und rations bereits).
   - Offline und Original: V1.
3. **Art und Stand.** Bestätigter Fehler (Original und Code). **PF.**
4. **Ursache und Wirkung.**
   - Der Nachweis vergleicht exakte Kopfwörter eines vom Modell formulierten Namens.
   - Die Angebotszeile übernimmt die schmückende Prosaformel als Artikelnamen.
   - Dieselbe Frage („hält er die Ware?“) beantworten zwei Regeln verschieden: `carried` locker, `supply` exakt.
   - Ein kombinierter Plan aus `give` und `quest.turn_in` gibt die Ware vor der Richterprüfung weg; die Rückbuchung geschah hier nur durch die Erzählung.

   Wirkung: Gilde und Händler führen den Spieler aktiv zum Kauf, der dann nicht zählt. Gold und Spielzeit sind verloren, und der falsche Lösungsweg landet im Auftrag (AP-05).
5. **Priorität P1.** Eine ganze F/E-Familie ist auf dem natürlichen Weg blockiert. Mit der F/E-Vorrangregel und der Vielfaltsregel (AP-06) erscheint sie häufiger. **Abweichung von G** („P2 mit P1-Kandidatur bei allgemeiner Blockade“): Die Allgemeinheit ist belegt. Jeder Warenname, dessen letztes Wort vor einer Präposition nicht „ration(s)“ ist, scheitert, zum Beispiel „ration pack“, „parcels“ oder „sealed …“.
6. **Lösung.**
   - (1) SUPPLY prüft eine fachliche Warenklasse statt des Kopfworts: Das Objective nennt die Klasse (Rationen = vorhandenes `preserved`-Muster), gezählt werden Einheiten dieser Klasse im Besitz. Kein Hardcode „ration“, keine beliebigen Lebensmittel.
   - (2) Angebotszeilen nennen den Kernnamen der Ware; Mengen- und Schmuckteile gehören nicht in `what`.
   - (3) Handelsanzeige bei aktivem SUPPLY: „zählt für <Auftrag>: ja/nein“.
   - (4) Ein `give` an den Schreiber im selben Plan wie `quest.turn_in` desselben Auftrags wird von der Abgabe übernommen (handover nach der Richterprüfung).
   - (5) Konkreter Ablehnungsgrund für die nächste Antwort („the parcels are not counted as rations“).
7. **Abhängigkeiten.** AP-05 (Notiz), AP-06 (Brettmischung), AP-21 (Lohn), B-02.
8. **Abnahme.** Offline-Kette auf chain_lib-Basis mit diesen Fällen:
   - drei explizite Rationen;
   - Hartkekspakete;
   - ähnlich benanntes Nichtziel (frisches Brot);
   - Teilstapel;
   - fehlende Einheit;
   - kombiniertes give mit turn_in;
   - zweite Abgabe.

   Dazu das Ivo-Präfix bis I348 offline. Geprüft werden: kein Doppellohn, richtige Besitzkette, Abgabe mit 3/3.
9. **Nutzerentscheidung.** Ja: welche Warenklasse SUPPLY für „Rationen“ zählt (Vorschlag: haltbarer Proviant).

### AP-03 · Attributverteiler: Entwurf geht bei jedem Belegt-Wechsel verloren, Bestätigen bei Sperre wird still ignoriert

1. **Kurzbeschreibung.** Ein geplanter Punkteentwurf verschwindet, wenn eine Erzählung oder ein Weltabgleich beginnt oder endet. „Punkte verteilen“ während der Sperre tut nichts, ohne Hinweis.
2. **Quellen und Belege.** U34-02 (Nutzerfeedback; Original nicht verfügbar), G GG-02, Code V7.
3. **Art und Stand.** Bestätigter Fehler laut Code; die Browserprobe steht aus. **BD.**
4. **Ursache und Wirkung.** Das Atelier wird bei jedem Belegt-Wechsel neu geladen und setzt `plan={}`. Der Absendeweg verwirft den Klick bei Sperre. Der zusätzliche Vorschaudialog („Entwurf prüfen“) verlangt einen zweiten Klick. Gebuchte Werte bleiben korrekt (U: 40 Punkte, sechs `#assign`). Folge: Eingaben gehen bei jedem Level-up verloren, das Menü wirkt kaputt.
5. **Priorität P1.** Deterministischer, wiederkehrender Eingabeverlust an einem Kernmoment, bei kleinem Fix. **Wie G.**
6. **Lösung.**
   - Entwurf beim `update` übernehmen, solange Chat und freie Punkte gleich sind (Muster `books.js view()`).
   - „Plus“ bei 0 freien Punkten sperren.
   - Bestätigen während der Sperre sichtbar deaktivieren und begründen, oder als bestätigte Vormerkung halten, die nach Ende neu geprüft und genau einmal gesendet wird. Kein Autoplay.
   - Vorschau inline statt zweitem Dialog.
7. **Abhängigkeiten.** AP-12 (N4, Vorbereiten während Sperre). Der UI-Branch ändert das Atelier nicht. Seine `pencil`-Vormerkung für Kampfaktionen ist das wiederverwendbare Muster; kein zweites bauen. AP-04b (Inventar) liegt im gleichen Modul.
8. **Abnahme.**
   - Browserprobe: planen → Erzählung startet und endet → Entwurf bleibt; Bestätigen während der Sperre → Hinweis bzw. Vormerkung → genau ein `#assign`; Swipe oder Chatwechsel verwirft.
   - Unit-Test für `update` bei gleichen und geänderten freien Punkten.
9. **Nutzerentscheidung.** Klein: Vormerkung zulassen oder nur sichtbar sperren (Teil von N4).

## 4. P2 – nächste Entwicklungsaufträge

### AP-04 · Gemeldete Systemzüge fehlen der nächsten Erzählung

1. **Kurzbeschreibung.** HUD-Handel und lokale Gildenroutinen sind der nächsten Erzählung unbekannt. Der Erzähler setzt die zuletzt erzählte Szene fort.
2. **Quellen und Belege.**
   - O B03: L61 HUD-Verkauf, L68 erneutes Angebot derselben Ware, L71 `object.moved` in die Halle.
   - U I.5: M12 und M34, die ersten Erzählungen nach den lokalen Annahmen M9 und M31, erfinden Clerk-Reaktionen. Gleiche Ursache plausibel; das Original ist nicht verfügbar.
   - C K-02 (keine Episode), G GG-07.
   - Code und Original: V4.
3. **Art und Stand.** Bestätigter Fehler (O-Original und Code); für U plausibel, aber nicht prüfbar. **PF.**
4. **Ursache und Wirkung.** Systemzüge (`is_system`) stehen nicht im Verlauf. Es gibt nur zwei Einzelzeilen: `paidCardFacts` und `RECENT GUILD SETTLEMENT`. Folge: Händler verhandeln Verkauftes neu, Schreiber reagieren auf Nichts. Die Firewall verhindert den Doppelerlös; der Schutz griff in L68. Die Glaubwürdigkeit leidet trotzdem. Mit mehr lokalen Routinen (D-01, N10) wächst die Lücke.
5. **Priorität P2.** Häufig, weil jeder HUD-Handel und jede lokale Routine betroffen ist. Spürbar, aber ohne nachgewiesene Fehlbuchung. Die Annahme von O B03 („Rückübertragung“) erklärt sich hierdurch; eine Besitzregel ist nicht zu ändern.
6. **Lösung.**
   - Ein allgemeiner Block „SINCE THE LAST REPLY (booked, done)“ aus den Quittungen aller Systemzüge zwischen zwei Erzählungen: Kauf, Verkauf, Annahme, Abgabe, Registrierung, Rast, `#assign`, `#field`. Er ersetzt den Sonderfall `paidCardFacts`.
   - Je lokale Gildenroutine ein festes Episodenereignis ohne Prosa (K-02, N15).
7. **Abhängigkeiten.** AP-30 (keine neue Einzelregel), AP-26 (lokale Routinen). Das UI-Wachssiegel ist nur Darstellung, kein Erzählerwissen.
8. **Abnahme.** Linn L59–L71 offline: Der Kontext enthält den Verkauf, keine erneute Bid-Zeile. Dazu Annahme, Abgabe und Rast jeweils mit anschließendem Gespräch. Der Block bleibt auf die Zeit seit der letzten Antwort begrenzt.
9. **Nutzerentscheidung.** Nur N15 (Gildenepisode) bestätigen.

### AP-04b · Doppelte Inventaranzeige über dem Heldenatelier

1. **Kurzbeschreibung.** Ein Klick auf die getragene Waffe öffnet laut Nutzer das alte Inventar über dem Atelier.
2. **Quellen und Belege.** U34-03, G GG-02. Code: Ausrüstungsknöpfe öffnen `inventory` mit Fokus (`surface.js:21`), `books.js:13` leitet ins Atelier, das mit Ausrüstungsfokus `outfit.start(slot)` startet (`atelier/app.js:505`).
3. **Art und Stand.** Berichtet. Statisch ist nicht entscheidbar, welche Ansicht der Nutzer als „alt“ sah; Browserprobe offen. **BD.**
4. **Ursache und Wirkung.** Mehrere vollständige Einstiege für dieselbe Ansicht (siehe D-07). Verwirrende Navigation, kein Daten- oder Eingabeverlust.
5. **Priorität P2.** **Abweichung von G (P1):** Weder Zustand noch Eingabe sind betroffen. Kleiner Fix im selben Modul wie AP-03.
6. **Lösung.** Ein gemeinsamer modaler Einstieg mit vorausgewählter Ausrüstung und einheitlichem Zurück/Schließen. Kein zweiter Sendepfad.
7. **Abhängigkeiten.** AP-03, D-07. Der UI-Branch ist nicht betroffen.
8. **Abnahme.** Browserprobe: Waffe, Rüstung und Inventar-Reiter jeweils öffnen; genau eine Ansicht, Schließen kehrt zur Bühne zurück.
9. **Nutzerentscheidung.** Nein.

### AP-05 · Erzählte Auftragsnotizen werden ungeprüft zu Vertragswissen

1. **Kurzbeschreibung.** `quest.detail` übernimmt vom Erzähler erfundene Bedingungen, Abgabeorte und Fristen.
2. **Quellen und Belege.** O B07 I348 (Südkai als note und schedule gespeichert), O B05 I215 (schedule ohne note; vermeintliche Schließung ab Tagesanbruch prägt I221 und I245), Code V9.
3. **Art und Stand.** Bestätigter Fehler. **PF.**
4. **Ursache und Wirkung.** Der Erzähler begründet eine knappe Ablehnung („rations: 0/3“) mit einer plausiblen Zusatzbedingung, die Notiz macht sie dauerhaft. Spieler werden auf erfundene Wege und Fristen geschickt, das Auftragsbuch widerspricht dem Richter.
5. **Priorität P2.** Direkte Fehlführung, aber keine Sperre.
6. **Lösung.**
   - Für Block-Aufträge gilt allgemein: Bedingungen, Orte und Fristen kommen nur aus dem Block (line, window, desk). Eine Klausel, die eine Bedingung, Abgabestelle oder Frist hinzufügt, streicht das vorhandene `stripOwned` generisch und setzt die vorhandene Korrektur „terms unchanged“.
   - `schedule` gilt nur als Gehörtes, nie als Countdown.
   - Konkrete Ablehnungsgründe (AP-02, Punkt 5).
7. **Abhängigkeiten.** AP-02, AP-30.
8. **Abnahme.** I348- und I215-Antworten offline erneut anwenden: keine Südkai-Bedingung, kein Countdown. Positivfall: Kontaktperson und Route bleiben erhalten.
9. **Nutzerentscheidung.** Nein.

### AP-06 · Das erste F/E-Brett zeigt fast nur Kampf

1. **Kurzbeschreibung.** Die zehn neuen F/E-Familien erreicht der Spieler auf dem Brett kaum.
2. **Quellen und Belege.**
   - U I.1: M5 mit 4 Hunt und 1 Clear.
   - O: alle drei ersten Bretter 5/5 Kampf.
   - C C1-09: 59,5 % der Novice-Bretter nur Kampf (`allhalls_seeds.mjs`).
   - G GG-03.
   - Code: V2.
3. **Art und Stand.** Bestätigt (Messung und Original). **DE/PF.** Die Doku in `rules.json` („relative weight of each quest family“) widerspricht der Wirkung, die je Angebot gilt.
4. **Ursache und Wirkung.** Die Jagd liefert ein Angebot je Population; die Familiengewichte wirken je Angebot; Regel 4 ersetzt das letzte Angebot ohne Kampf. Die Nutzerklage „Quests sehr gleich“ besteht seit .288; ENT-494 wird im Spiel kaum sichtbar.
5. **Priorität P2, im Vergleich zum eigenen Bericht hochgestuft.** Gründe: die F/E-Vorrangregel, die wiederholte Nutzerklage und drei übereinstimmende Erhebungen. **Wie G.**
6. **Lösung.**
   - Vielfaltsplatz analog zur Startkampfregel: ein Angebot ohne Kampf, wenn der Pool eines hat; Regel 4 ersetzt nie dieses.
   - Familiengewichte als Familienanteil normalisieren (Summe der Angebotsgewichte je Familie = Familiengewicht).
   - Die Starterjagd bleibt.
7. **Abhängigkeiten.** Zuerst AP-02, sonst führt der Vielfaltsplatz bevorzugt zu SUPPLY. Außerdem AP-08 (Feldfamilien im Freitext).
8. **Abnahme.** `allhalls_seeds.mjs`: mindestens ein Angebot ohne Kampf auf jedem Brett mit geeignetem Pool; Startkampf unverändert; deterministisch je Seed.
9. **Nutzerentscheidung.** Ja: Zielmischung und Normalisierung. Die Gewichte sind laut `rules.json` ausdrücklich Vorschläge für den Gegenreview.

### AP-07 · Unterkunft und Personenidentität hängen an der exakten Orts-ID

1. **Kurzbeschreibung.** „My room“ wird trotz gebuchter Unterkunft ein eigener Ort unter der Stadt; Wiederkehrer werden doppelt angelegt.
2. **Quellen und Belege.** C N-02 (`madeDestination` ohne `lodgedAt`, `world.js:1699-1727`, Fall .288 msg 62/64/68), C B-03, G GG-01 (P2-Teil).
3. **Art und Stand.** Bestätigt (Code und .288-Original). **PF.**
4. **Ursache und Wirkung.** Der Zielort einer Unterkunft entsteht neu statt aus der gebuchten Unterkunft. Personen werden am exakten Ort wiedererkannt. Folge: doppelte Wirte, falscher Schlafort.
5. **Priorität P2.** Echte Zustandsabweichung, seltener und weniger folgenreich als AP-01. **Wie G.**
6. **Lösung.**
   - `madeDestination` erkennt „my room/bed“ als Raum der gebuchten Unterkunft.
   - Personenwiedererkennung prüft Elternort und Rolle in der Unterkunft, nicht die exakte ID.
   - Keine siedlungsweite Zusammenlegung von Rollen.
7. **Abhängigkeiten.** AP-01 (gleiche Domäne, eigener Test), B-02.
8. **Abnahme.** .288-Fall offline; zwei verschiedene Wirte in zwei Gasthäusern bleiben zwei Personen.
9. **Nutzerentscheidung.** Nein.

### AP-08 · Feldfamilien (Fangen, Geleiten, Bewachen u. a.) sind im Freitext nicht erreichbar

1. **Kurzbeschreibung.** Diese Handlungen gelingen nur per `#field` oder Bühnenknopf.
2. **Quellen und Belege.** C C1-04, HB-5 (`field_action.js:45`); O Feldbeispiele I365–369 (nur per HUD); G GG-08.
3. **Art und Stand.** Bestätigt (Code). **PF/DE.**
4. **Ursache und Wirkung.** Kein Planner-Einstieg auf `fieldAction`. Freitextspieler können neue F/E-Aufträge nicht natürlich erfüllen; das widerspricht „UI ergänzt Freitext“.
5. **Priorität P2.** Spielerhoheit, und Voraussetzung dafür, dass AP-06 Wirkung zeigt.
6. **Lösung.** Ein typisierter Planner-Befehl auf den vorhandenen `fieldAction`-Richter mit Ziel und Handlung. Kein neuer Parallelrichter, keine Extractor-Verwahrung.
7. **Abhängigkeiten.** AP-06, AP-11 (sichtbare Ziele).
8. **Abnahme.** Je Familie ein Positiv- und ein Negativfall offline (Mock-Planner); Zeitblock, Alarm und Schutzperson ohne ungewollte Kampf- oder Teilungsrechte.
9. **Nutzerentscheidung.** Ja: **N5**.

### AP-09 · Verbindliche Preise erreichen den Erzähler erst nach dem Gespräch

1. **Kurzbeschreibung.** Der Erzähler nennt eigene Preise; die Engine setzt danach andere.
2. **Quellen und Belege.** O L14 („Hunting Knife — 8 gold“, River Blade 14, Angebot `engine_price` 80/140), V5. G GG-06.
3. **Art und Stand.** Bestätigt (Original). **PF.**
4. **Ursache und Wirkung.** Bei der ersten Ansicht der Waren fehlt im Kontext jede Preisliste; die Engine korrigiert erst im Angebot. Folge: Das Gespräch nennt unbrauchbare Preise, und der Handelseinstieg scheitert (Linn).
5. **Priorität P2.** Kernschleife Handel, Glaubwürdigkeit.
6. **Lösung.** An einem Ort mit bekanntem Handelsprofil die Engine-Preise der Standardwaren vor der Erzählung als „PRICES HERE (engine)“ mitgeben, aus demselben `items.js`-Markt, der die Angebote bepreist. Keine globale Bestandsliste, kein Absenken der Preise.
7. **Abhängigkeiten.** AP-10, AP-24.
8. **Abnahme.** Linn L14 offline mit Kontextprüfung (Preis im Prompt = Angebotspreis); ein Ort ohne Profil bleibt ohne Liste.
9. **Nutzerentscheidung.** Nein. Preisniveau gegebenenfalls später in AP-18.

### AP-10 · Aufkäufer ohne Ladenwort werden an der Theke nicht bedient

1. **Kurzbeschreibung.** Erzählte Aufkäufer wie „Hart & Hide — Buyer of Beast Parts“ scheitern an der Ortsprüfung der Theke.
2. **Quellen und Belege.** C N-01 (`counter.js:146-148`, `:185`; User30 T88), C3-06 (Rollen-Regex trifft etwa 30 %), G GG-06.
3. **Art und Stand.** Bestätigt (Code und User30-Original). **PF.**
4. **Ursache und Wirkung.** Die Händlererkennung nutzt Wortlisten im Ortsnamen statt Atlas-Diensttypen und Rollen-Tags. Folge: Die Kernschleife „jagen und verkaufen“ bricht an solchen Orten.
5. **Priorität P2.** **Wie G und wie der eigene Bericht.**
6. **Lösung.** Diensttyp und Rolle des NPC (Atlas, Tags) entscheiden, die Wortliste nur als Rückfall.
7. **Abhängigkeiten.** AP-09, AP-24 (C3-07, Dienst-Registry: nicht vorziehen).
8. **Abnahme.** User30-T88-Fall offline; ein Ort ohne Aufkäuferrolle bleibt abgelehnt.
9. **Nutzerentscheidung.** Nein.

### AP-11 · Erzählerkontext: deutscher Atlastext, widersprüchliche Tiere, Rang- und Ebenenhinweise

1. **Kurzbeschreibung.**
   - `LOCAL SETTING` bringt deutsche Beschreibungen und Tiernamen in den englischen Block.
   - Rangbedingungen und Ebenengrenzen fehlen dem Erzähler.
2. **Quellen und Belege.**
   - C K-01 (`local_context.js:46-62`, `context.js:1266-1269`, 1.148 von 1.495 Beschreibungen deutsch, Thornfell Luchse gegen cleft wolf).
   - O I221 (Rangbedingungen falsch erzählt; `guild.js:1136-1153`, `rules.json:538-545`).
   - O I179–I258 (`dungeon.ahead` leer, CLARIFY I195).
   - G GG-09, V11.
3. **Art und Stand.** Bestätigt (Code und Original). **PF.**
4. **Ursache und Wirkung.** Die Sprachmischung und eine zweite Tierquelle stehen neben der Population. Promotion- und Ebenenregeln stehen nicht im Kontext. Folge: widersprüchliche Atmosphäre, falsche Erwartungen beim Rangaufstieg, Rätselraten am Ebenenende.
5. **Priorität P2.** **Wie G.**
6. **Lösung.**
   - **Geänderte Empfehlung gegenüber dem eigenen Bericht:** Englische Ortsbeschreibung beim Atlas-Export (`tools/atlas/world.mjs`) statt Weglassen; die lokale Lore war beabsichtigt.
   - Tiere nur aus etablierten Populationen.
   - Bei Rangfragen die Engine-Bedingung als Zeile.
   - Am Ebenenende ein kurzer Hinweis auf offene Gegner bzw. die Grenze.
   - Keine private Karteninformation nach außen.
7. **Abhängigkeiten.** AP-17 (Standardorte), AP-31 (Promptgröße).
8. **Abnahme.**
   - Stichprobe: 20 Orte mit englischer Zeile.
   - Thornfell ohne Luchs, wenn die Population Wolf ist.
   - I221-Kontext enthält „five full contracts + E strength“.
9. **Nutzerentscheidung.** Nein.

### AP-12 · Wartezeit: Streaming, richtige Messung, Vorbereiten während der Sperre

1. **Kurzbeschreibung.** Die erlebte Wartezeit ist Modellzeit. Die Sendesperre misst niemand, und das Preset schaltet Streaming ab.
2. **Quellen und Belege.**
   - C E-02 (Median 16,6 s Sperre), E-03 (`stream_openai:false` gegen ENT-256), N-05 (`wait_ms` misst die falsche Stelle), E-06 (Hostzeit nur in der Konsole), G-06.
   - U34-07/08: N-Median 28,8 s, X-Median 16,8 s.
   - G GG-10.
   - UI-Branch: Gebärden während der Wartezeit, Kampf-Vormerkung (`planning`).
3. **Art und Stand.** Bestätigt (Messung und Code). **DE/BD.**
4. **Ursache und Wirkung.** Die Modellzeit dominiert, die Engine braucht etwa 17 ms. Ohne Streaming sieht der Spieler nichts, bis die Antwort komplett ist. `#`-Befehle und HUD sind während des Weltabgleichs gesperrt. Folge: Hauptursache des zähen Spielgefühls.
5. **Priorität P2.** **Wie G.**
6. **Lösung.**
   - Streaming als persönliche Einstellung erproben (N1).
   - Messpunkte: Klick → erster Text; Ende → Freigabe; Hostspeicherzeit (`wait_ms` korrigieren).
   - Vorbereiten während der Sperre allgemein erlauben, nur das Senden sperren (N4). Die Kampf-Vormerkung aus dem UI-Branch als gemeinsames Muster übernehmen, nicht neu bauen.
   - Routenvergleich für den Extractor erst nach Messung und mit eigenem Budget (N2).
7. **Abhängigkeiten.** AP-03 (gleiches Vormerkmuster), AP-13, AP-28. Der UI-Branch deckt Gebärden und die Kampf-Vormerkung ab.
8. **Abnahme.** Messprotokoll an drei persönlichen Zügen (Erzählung, Kampf, Handel) vor und nach der Umstellung; Sendeschutz unverändert.
9. **Nutzerentscheidung.** Ja: **N1, N2, N4**.

### AP-13 · Hybrid-Kampf als getrenntes Experiment

1. **Kurzbeschreibung.** Geschlossene, rein mechanische Solo-Kampfzüge lösen trotzdem volle Erzähler- und Extractor-Zeit aus.
2. **Quellen und Belege.**
   - U34-07, S5: 10 Kampfeingaben = 451,7 s Modellzeit.
   - C D-05: 16/54 HUD-Kampfzüge ohne Deltas.
   - C C2-F2 (volle Extraktion je Kampfantwort).
   - G GG-11.
3. **Art und Stand.** Bestätigt (Messung). **DE.**
4. **Ursache und Wirkung.** Jeder Kampfzug wird erzählt und extrahiert. Folge: längste Wartezeiten im Spiel.
5. **Priorität P2 als Experiment, nicht als neuer Standard.** **Wie G.**
6. **Lösung.**
   - Zuerst kostenloses Offline-Replay der HUD-Kampfzüge: Welche Deltas würden fehlen?
   - Dann ein Opt-in: lokal animierte Solo-Züge gegen sprachlose Gegner. Erzählung bei Gruppe, intelligenten Gegnern, Kapitulation, Verfolgung und besonderen Folgen.
   - Kosten, Treffer, XP, Beute, Wissen, PULSE, Memory, Save und Swipe bleiben erhalten.
7. **Abhängigkeiten.** UI-Branch (Duellregie, breite Kampfansicht) liefert die Bühne; AP-12.
8. **Abnahme.** Replay der 54 HUD-Kampfzüge: keine verlorenen relevanten Deltas; Rückkehr zur Erzählung nach dem Kampf.
9. **Nutzerentscheidung.** Ja: **N3**, Standard erst nach Versuch.

### AP-14 · Replay- und Runner-Zuverlässigkeit für Naturtests

1. **Kurzbeschreibung.** Lange Aufnahmen sind nicht verlässlich wiederholbar, und der Runner kostet viel Zeit.
2. **Quellen und Belege.**
   - O B01: I245 Revision durch `party_call.ms`.
   - O B05, zweiter Teil: Teilübernahme, `avereth-action-retry` vom Scanner ausgeschlossen.
   - O Pilot I9 (Ankunftsmodus), L78 (Timeout nach 90 s), I293 (Playwright-Frist), 44 min Browser-Wiederaufbau.
   - G GG-05, GG-14. Code V6.
3. **Art und Stand.** Bestätigt (Code und Original). **TR**, kleiner Produktanteil in `revisionRecord`.
4. **Ursache und Wirkung.** Telemetrie steckt in der Revisionsbindung; Host und Engine übergeben verschiedene Antwortmetadaten; der Runner wählt Wiederherstellungsoptionen nicht. Folge: Lange Gruppenaufnahmen sind nicht als Referenz nutzbar, und Testkosten steigen. Kein Nachweis eines Live-Fehlers.
5. **Priorität P2.** Voraussetzung für die nächsten Naturtests (Claude als Testspieler). **Wie G.**
6. **Lösung.**
   - `ms` von `party_call` und `party_calls` in `revisionRecord` entfernen.
   - Host und Engine übergeben dieselben relevanten Felder und denselben Ankunftsmodus.
   - Retry-Option im Runner wählbar, mit Prüfung auf Doppelbuchung.
   - Resume derselben Aktion nach geklärtem Ausführungszustand.
   - Belegter Checkpoint statt Vollaufbau.
7. **Abhängigkeiten.** AP-15 (Referenzpolitik).
8. **Abnahme.**
   - `technische_vorlaeufe/ivo-293` offline grün.
   - Negativfälle: geänderte Mitgliedschaft, Ziel oder Besitz sperren weiter.
   - Retry ohne doppelte Ereignisse.
9. **Nutzerentscheidung.** Nein.

### AP-15 · Altpfade (TECH-03) und Release-Gate: Entscheidungspaket

1. **Kurzbeschreibung.** Altpfade und Ruleset-1-Testbasis erzeugen bei jeder Vertragsänderung Altcode. Das exakte Goldgate ist rot, obwohl die Invarianten halten.
2. **Quellen und Belege.**
   - C: F-01 (Gate), F-02 (Fenster ab .132), F-03 (V3/Pfad A scheinbar lebendig), A-04, C1-01, B-05, C2-F1, G-04, C1-02, C1-03, F-05, F-07.
   - O TESTABDECKUNG: Matrix je Arm, drei offene II-A-Fälle (`area_k_chain` K1-07, `fold_integrity` A2, Replay der vier Kurzläufe).
   - G GG-13.
3. **Art und Stand.** Bestätigt (Code und Messung). **TA/TR.**
4. **Ursache und Wirkung.** Das Kompatibilitätsfenster und historische Korpora binden jede Änderung. Folge: langsamere und riskantere Patches, kein direkter Spielfehler. Mein Invarianten-Prototyp erkennt 0/425 geleerte Records, also kein Vollersatz des Goldgates.
5. **Priorität P2 als Entscheidung, die Umsetzung erst danach.** **Wie G.**
6. **Lösung.**
   - Begrenzter Altpfad-Schnitt mit einer Protokollepoche (ENT-353 als bewusste Ausnahme).
   - Neue kleine Tests für einzigartige Schutzfälle, keine Portierung alter Tests.
   - Goldreferenzen nur nach nachgewiesener gleichwertiger Fehlererkennung ablösen.
   - Die drei II-A-Fälle einzeln klären. F-07 (kleiner toter Rest) mitnehmen.
7. **Abhängigkeiten.** AP-14; K-03 (Beutekopplung) fällt in dieselbe Replay-Epoche.
8. **Abnahme.** Je Schnitt: vollständige aktuelle Suite grün, Fold alter unterstützter Kampagnen unverändert, Epochengrenze dokumentiert.
9. **Nutzerentscheidung.** Ja: **N6, N7**.

### AP-16 · Spielerpanels zeigen interne IDs und Erzähler-Regieanweisungen; falscher Auftrag zuerst

1. **Kurzbeschreibung.** Panels zeigen lange interne Objekt-IDs und Anweisungen wie „Tell exactly this.“. Bei zwei Aufträgen öffnet das Buch zuerst den falschen.
2. **Quellen und Belege.** O I311, I365–I369 (Ivo Chat 227/228), V8. G GG-09 (Teil).
3. **Art und Stand.** Bestätigt (Original und Code). **BD.**
4. **Ursache und Wirkung.** Das Panel verwendet die Erzählerzeile; der HUD-Befehl schreibt die volle ID in die Nutzernachricht. Folge: Technikjargon und Regie in der Spielwelt, Auswahl umständlich.
5. **Priorität P2.** Sichtbar, billig, betrifft alle Feldaktionen.
6. **Lösung.**
   - Ein gemeinsamer Filter für Spielerpanels: Klammer-IDs und Regiesätze entfernen; die Erzählerzeile bleibt unverändert.
   - `#field` mit Klartext-Label in der Nachricht, die ID nur in den Extras.
   - Das Auftragsbuch öffnet den Auftrag des aktuellen Ortes.
7. **Abhängigkeiten.** AP-08. Der UI-Branch ist nicht betroffen.
8. **Abnahme.** I365-Panel ohne ID und Regiesatz; Erzählerkontext unverändert; Buch mit zwei Aufträgen öffnet den lokalen.
9. **Nutzerentscheidung.** Nein.

### AP-17 · Öffentliche Standardorte beim ersten Betreten einer Stadt

1. **Kurzbeschreibung.** Gilde, Tempel, Herberge und Standardgeschäfte sollen beim ersten Betreten bekannt und anwählbar sein.
2. **Quellen und Belege.** U34-04, S4; G GG-16; Atlasübernahme .292 (Anlaufstellen bis zur Kenntnis verborgen); V3 (Viertel und Dienste von Alderwatch).
3. **Art und Stand.** Verbesserungsvorschlag. **DE.**
4. **Ursache und Wirkung.** Die bewusste Wissensregel versteckt die feste Stadtstruktur. Der Nutzer empfindet das als unnatürlich, und es verursacht teilweise AP-01.
5. **Priorität P2.** Ausdrücklicher Nutzerwunsch, senkt AP-01, kleine Wissensregel.
6. **Lösung.** Beim ersten Betreten die öffentlichen kanonischen Adressen und Viertel im gemeinsamen Ortsindex als bekannt markieren: nicht als besucht, keine Händlerperson und keine Bestände erzwingen, geheime und organische Stellen bleiben verborgen. Kein zusätzlicher Modellaufruf.
7. **Abhängigkeiten.** AP-01, AP-11. Die Minimap des UI-Branches liest denselben Index und muss nicht erneut beauftragt werden.
8. **Abnahme.** Alderwatch erstmals betreten: fünf Viertel und öffentliche Dienste bekannt, kein Ort als besucht markiert; Geheimort bleibt verborgen.
9. **Nutzerentscheidung.** Ja: Umfang der „öffentlichen“ Orte bestätigen.

## 5. P3 – nachrangig oder später

Ein Feld fehlt nur, wenn es nichts enthält. Abnahme und Lösung sind bewusst knapp gehalten.

| ID | Kurzbeschreibung | Quellen | Art/Stand · Kat. | Ursache → Wirkung | Begründung P3 | Lösung | Abhängigkeit | Abnahme | Nutzerent. |
|---|---|---|---|---|---|---|---|---|---|
| AP-18 | Balance und Herausforderung F/E: leichter Mage, früher Tod des Kriegers, Rückzug und Verfolgung | U34-05, U34-06, S6; O M24–30; C C2-F7 (13 % Unentschieden als Simulator-Artefakt) | Signale, keine Fehler · DE | Kleine Stichprobe, Ambush und INT entscheiden → kein Klassenvergleich möglich | F/E-Inhalte stehen, Balance nach funktionierender Mechanik | Klassen und Startdungeons vergleichen (XP, Rollen, Reichweite, MP); Simulator-Unentschieden bei Berührung beheben; Verfolgung nur bei begründeter Lage. Keine pauschale XP-Kürzung, kein Bossbuff | AP-13 | Simulator nach Fix, je Klasse drei reguläre Begegnungen | Ja, Richtung |
| AP-19 | Inhaltsdecke höherer Ränge (Veteran/Elite, L21–29) | C C1-05, N-03; G GG-15 | Bestätigt · DE | Keine passenden Populationen → leere Pools oberhalb F/E | F/E-Vorrang | Dokumentieren, später Inhalte | – | – | Ja: **N11** (später) |
| AP-20 | Erzähler verschmilzt Personen; erzählte Ausrüstung und Verwahrung | O B02 (Padrig/Trapped Man; am Wehr I288 griff zugleich AP-01), O B06 (Staff gegen Armbrust, Flasche) | Bestätigt (Original), Zustand korrekt · PF | Präsenzliste ohne klare Identität und Ausrüstung → Prosa widerspricht dem Zustand | Zustand blieb richtig, Schutzregeln greifen | Anwesende mit Rolle, sichtbarer Ausrüstung und Verwahrung im Kontext. Kein automatisches Zusammenlegen, keine Lockerung der Besitzregel | AP-04 | Zwei Fährleute plus echte Wiederbegegnung offline | Nein |
| AP-21 | SUPPLY-Lohn folgt dem Questlevel statt dem Warenwert | C C1-08 | Bestätigt · DE | Eigenes Preisgefüge → Lohn und Ware stehen in keinem Verhältnis | Erst nach AP-02 sinnvoll | Datenänderung (Level oder XP-Stufe), kein Preissystem | AP-02 | `supply_econ.mjs` | Ja, Lohnbasis |
| AP-22 | Vertragsnachlauf an vier Stellen | C C1-07 | Bestätigt · TA | Unterschiedliche Reihenfolge → Risiko bei neuen Blöcken | Kein beobachteter Fehler | Bei nächster Blockberührung bündeln | AP-02 | Blocktests | Nein |
| AP-23 | Geld in der Erzählung ohne Buchung: Lehrer fordert Kupfer, abgelehnte Gegenofferte als Zahlungskarte, Mahlzeit ohne Zahlung | O B04 (I47–I55), O L77 (`overreach.noted`) | Bestätigt · PF/BD | Modell weicht trotz Goldkanon ab (Lore: „one currency: gold“); Karte zeigt eigenes Angebot → Verwirrung, keine Fehlbuchung (Karte schützt) | **Abweichung von G (P2):** Schutz wirkt, kein Schaden | Karte kennzeichnet „Gegenforderung/abgelehnt“; die Goldregel steht dauerhaft im Kontext, nicht nur per Schlüsselwort; Mahlzeit als Kaufvorschlag statt stiller Prosa | AP-09 | B04-Fall offline: Karte zeigt Status | Nein |
| AP-24 | Handelsarchitektur: sechs Eingänge, Preisbelege, Prosa-Evidenz, verstreute Dienste, zwei Oberflächen | C C3-01, C3-02, H-02, A-02, C3-03, G-03, C3-07, C3-11 | Bestätigt · TA | Gewachsene Eingänge → Reparaturen und Doppelprüfungen. Natürlich 0 Handelsreparaturen | Keine Spielwirkung, wenn AP-09 und AP-10 behoben sind | Keine Großumstellung; nur bei Berührung zusammenführen | AP-09, AP-10 | – | Ja: **N8** bestätigen |
| AP-25 | Mischmodus `hud_free` als Standard | C D-04 | Bestätigt · DE | Großer, praktisch ungenutzter Abgleichsapparat | Kein Fehler | Rollenspiel als Standard prüfen | – | – | Ja: **N9** |
| AP-26 | Kosten je nach Einstieg (0 oder N+X), lokale Routinen ausweiten? | C D-01; G N9/N10; U I.5 | Bestätigt · DE | UI-Flags entscheiden statt der Engine | Bewusste Ausweitung nur bei Bedarf | Keine weiteren lokalen Einstiege ohne Bedarf; AP-04 vorher | AP-04 | – | Ja: **N10** |
| AP-27 | Persistenz: fünf Ganzchat-Signaturen je Speichern; Verdichtung quadratisch | C E-01, D-02 | Bestätigt (statisch, hochgerechnet) · TA | Wachstum linear bzw. quadratisch; reale Hostzeit nicht gemessen (E-06) | **Abweichung vom eigenen Bericht (P2 → P3):** ohne Hostmessung keine belegte Spielwirkung; wie G | Erst messen (AP-12); dann Klartext-Signatur mit kanonischem Rückfall. Ganzchat-Sicherung nicht abschwächen | AP-12 | Save-, Konflikt- und Reload-Probe | Ja: **N13** (Diagnosetiefe) |
| AP-28 | Faktenabfragen ohne Index; Jagdzählung scannt alle Fakten je toter Kreatur | C B-01, N-04 | Bestätigt (Messung) · TA | Quadratisches Wachstum in langen Kampagnen | Engine-CPU kein Engpass (E-04) | Index bei nächster Berührung des Katalogs | – | Lange Kampagne, CPU je Zug | Nein |
| AP-29 | Mehrfache Resolver und Datenhaltungen (Namen, Besitz, Rang) | C B-02, B-06, C3-04, C3-05 | Bestätigt · TA | Verschiedene Normalisierungen → pfadabhängige Erkennung (Mitursache von AP-02) | Wirkung über AP-01, AP-02 und AP-07 abgedeckt | Bei Berührung auf je einen Resolver führen | AP-01, AP-02, AP-07 | – | Nein |
| AP-30 | Prosa-Validatoren: 27 unklassifizierte Gründe, additive Korrekturen, Einstellungsnotizen, Mehrfachleser, `localApproach` | C G-01, G-02, A-01 (0/15 übernommen), A-03; G GG-12 | Bestätigt · TA | Gewachsene Prosa-Schicht → Wartung; Rückfall auf P ist die sichere Seite | **Abweichung von G und vom eigenen Bericht (P2 → P3):** keine gemessene Spielwirkung; als Leitlinie in AP-04 und AP-05 mitziehen | Gründe einzeln zuordnen, keine neue Wortliste je Fall; `localApproach` nach Verwendungsprüfung entfernen | AP-04, AP-05 | Vollständigkeitstest der Klassen | Ja: **N12** |
| AP-31 | Promptgröße und Verlaufstiefe | C A-05, H-01, H-06 | Bestätigt · TA/DE | Statische Regeln → Anweisungsdichte; 4 wörtliche Züge | Kein Latenz- oder Kostenhebel auf der Route (E-05, H-03) | Verlauf als eigenes Experiment, nicht zusammen mit Streaming | AP-12 | A/B an persönlichen Zügen | Ja: **N14** |
| AP-32 | `applyWorld`-Monolith, lange Übersetzungsketten, Reiselogik im GO-Handler | C B-04, F-04, C3-09 (A-06 als P4) | Bestätigt · TA | 5.436 Zeilen, 63 geteilte Sammlungen | Kein Großauftrag; berührte Familien auslagern | Bei Berührung (AP-01, AP-05) die betroffene Familie herauslösen | AP-01, AP-05 | bestehende Suite | Nein |
| AP-33 | Kampfcode verteilt (Effektarten, Progressionsangebote, V3-Orchestrierung) | C C2-F4, C2-F5, C2-F6 | Bestätigt · TA | Kopien und Sonderwege | Kein Spielfehler | Bei AP-13 gemeinsam ordnen | AP-13 | – | Nein |
| AP-34 | Dokumentation und Kanon: Schema-Doku, Historienkommentare, Kupferstellen, `purse_cp` | C B-10, F-06, G-08, C3-12 | Bestätigt · TA | Doku weicht ab, Altregel Kupfer | Doku | Kanon an ENT-417 (Gold) angleichen; Kommentare bei Berührung | AP-23 | – | Ja: **N16** |
| AP-35 | Messbare Abnahmeziele für Naturtests | C G-05 | Bestätigt · TR | §13-Ziele nie erreicht, Messlatte gesenkt | II-B abgeschlossen; Ziel für den nächsten Test festlegen | Zwei bis drei messbare Kriterien (Spielerziel erreicht, Wartezeit, Fehlbuchung) | AP-14 | – | Ja, mit Testauftrag |
| AP-36 | Beute-Ziehungen gekoppelt | C K-03 | Bestätigt (Messung) · TA | `roll % n` über untere Bits | Kleine Wirkung; ändert Replay-Abdrücke | In der Replay-Epoche von AP-15 | AP-15 | `loot_coupling2.mjs` | Mit N6 |
| AP-37 | **Lebendige Bühne – läuft im UI-Branch, nicht erneut einplanen** | U34-08, S1, S2, S3, S7 (Darstellung), S8; U34-04 (Minimap); [Sichtungsbericht 299](../AVERETH_LEBENDIGE_SPIELBUEHNE/README.md) | In Arbeit · KE | – | Laufende Arbeit; nur Restlücken notieren | Restlücken: Reisezeiten 15/60 als eigener Fachversuch (U34-04, S4); Stufenaufstieg und Abgabe als Erfolgsmoment gehören zum Branch | AP-12, AP-13, AP-17 | Abnahme des Branches durch den Nutzer | Reisezeiten: Ja |

## 6. P4 – bewusst unverändert, nicht ausreichend begründet oder nicht mehr relevant

**Ursprüngliche Befunde (unverändert P4, Begründung je Zeile im [Verzeichnis](BEFUNDE.md)):**
- B-09: Weltdaten in sechs Quellen; kein Fehler belegt.
- C3-10: statische Handelsregeln als Tokenkosten; kein Kostenhebel.
- C1-06: `defineBlock` mit angemessener Breite.
- C1-10: Übertragbarkeit; Prinzipien sind übernommen.
- C1-11: Kleinkram.
- A-06: Übersetzungsketten; Teil von AP-32 bei Berührung.
- F-08: Ablehnungsstrings.
- B-07: Weltgedächtnis wächst; kein Engpass.
- B-08: Event-Payloads.
- F-09: Paketschritt.
- D-03, D-06: Darstellungsschichten und Zustellart.
- D-07: mehrere Einstiege; der konkrete Fall steht in AP-04b.
- Gut gelöste bzw. bewusst beizubehaltende Entscheidungen: A-07, B-11, C2-F3, C2-F8, C3-08, E-04, E-05, G-07, H-03, H-04, H-05, H-07, H-08, K-05 bis K-14.
- **K-04 ist nicht mehr relevant als eigener Befund:** II-B liefert inzwischen natürliche Handelsdaten (0 Handelsreparaturen; Befunde B03, B04 und L14 in AP-04, AP-09 und AP-23).

**Bewusst nicht tun (aus allen drei Untersuchungen):**
- Kein Teleport an erfundene Orte, kein Lockern des Atlasverbots für neue Viertel (AP-01).
- Keine automatische Verschmelzung gleichnamiger Rollen (AP-07, AP-20).
- Kein Hardcode „ration“, keine beliebigen Lebensmittel für SUPPLY (AP-02).
- Kein globaler Shopbestand, kein pauschales Senken von Preisen, keine große Handelsumstellung (AP-09, AP-24).
- Keine pauschale XP-Kürzung, kein Bossbuff aus einer Stichprobe (AP-18).
- Kein Autoplay-Queue, keine blinde Sendung vorgemerkter Aktionen (AP-03, AP-12).
- Keine Rollenfusion, keine Router-Modelle, kein Toolcalling-Umbau, kein Snapshot- oder Caching-Großumbau (H-04, H-07, H-05, H-03).
- Keine Großzerlegung von `applyWorld` (AP-32).
- Keine Portierung oder Vergoldung alter Tests, keine historische Vollinventur (AP-15).
- Kein neuer Kanonbeschluss aus dieser Liste.

## 7. Zuordnung aller Eingangsbefunde

### 7.1 Eigener Bericht (C): 87 Bereichsbefunde und 19 Ergänzungen

| Befund (Endpriorität alt) | → AP (neu) | Befund (alt) | → AP (neu) | Befund (alt) | → AP (neu) |
|---|---|---|---|---|---|
| A-01 (P3) | AP-30 (P3) | B-11 (P4) | P4 | D-05 (P3) | AP-13 (P2) |
| A-02 (P3) | AP-24 (P3) | C1-01 (P2) | AP-15 (P2) | D-06 (P4) | P4 |
| A-03 (P3) | AP-30 (P3) | C1-02 (P3) | AP-15 (P2) | D-07 (P4) | P4, Fall AP-04b |
| A-04 (P2) | AP-15 (P2) | C1-03 (P3) | AP-15 (P2) | E-01 (P2) | AP-27 (**P3**) |
| A-05 (P3) | AP-31 (P3) | C1-04 (P2) | AP-08 (P2) | E-02 (P2) | AP-12 (P2) |
| A-06 (P4) | P4 (AP-32) | C1-05 (P3) | AP-19 (P3) | E-03 (P2) | AP-12 (P2) |
| A-07 (P4) | P4 | C1-06 (P4) | P4 | E-04 (P4) | P4 |
| B-01 (P3) | AP-28 (P3) | C1-07 (P3) | AP-22 (P3) | E-05 (P4) | P4 |
| B-02 (P3) | AP-29 (P3) | C1-08 (P3) | AP-21 (P3) | E-06 (P3) | AP-12 (P2) |
| B-03 (P2) | AP-07 (P2) | C1-09 (P3) | AP-06 (**P2**) | F-01 (P2) | AP-15 (P2) |
| B-04 (P3) | AP-32 (P3) | C1-10 (P4) | P4 | F-02 (P2) | AP-15 (P2) |
| B-05 (P3) | AP-15 (P2) | C1-11 (P4) | P4 | F-03 (P2) | AP-15 (P2) |
| B-06 (P3) | AP-29 (P3) | C2-F1 (P3) | AP-15 (P2) | F-04 (P3) | AP-32 (P3) |
| B-07 (P4) | P4 | C2-F2 (P3) | AP-13 (P2) | F-05 (P3) | AP-15 (P2) |
| B-08 (P4) | P4 | C2-F3 (P4) | P4 | F-06 (P3) | AP-34 (P3) |
| B-09 (P4) | P4 | C2-F4 (P3) | AP-33 (P3) | F-07 (P4) | P4, mit AP-15 |
| B-10 (P3) | AP-34 (P3) | C2-F5 (P3) | AP-33 (P3) | F-08 (P4) | P4 |
| C3-01 (P3) | AP-24 (P3) | C2-F6 (P3) | AP-33 (P3) | F-09 (P4) | P4 |
| C3-02 (P3) | AP-24 (P3) | C2-F7 (P3) | AP-18 (P3) | G-01 (P2) | AP-30 (**P3**) |
| C3-03 (P3) | AP-24 (P3) | C2-F8 (P4) | P4 | G-02 (P2) | AP-30 (**P3**) |
| C3-04 (P3) | AP-29 (P3) | D-01 (P3) | AP-26 (P3) | G-03 (P3) | AP-24 (P3) |
| C3-05 (P3) | AP-29 (P3) | D-02 (P3) | AP-27 (P3) | G-04 (P3) | AP-15 (P2) |
| C3-06 (P3) | AP-10 (**P2**) | D-03 (P4) | P4 | G-05 (P3) | AP-35 (P3) |
| C3-07 (P3) | AP-24 (P3) | D-04 (P3) | AP-25 (P3) | G-06 (P3) | AP-12 (P2) |
| C3-08 (P4) | P4 | H-01 (P3) | AP-31 (P3) | G-07 (P4) | P4 |
| C3-09 (P3) | AP-32 (P3) | H-02 (P3) | AP-24 (P3) | G-08 (P3) | AP-34 (P3) |
| C3-10 (P4) | P4 | H-03 (P4) | P4 | H-06 (P3) | AP-31 (P3) |
| C3-11 (P3) | AP-24 (P3) | H-04 (P4) | P4 | H-07 (P4) | P4 |
| C3-12 (P4) | AP-34 (P3, Restnamen P4) | H-05 (P4) | P4 | H-08 (P4) | P4 |

| Ergänzung (alt) | → AP (neu) | Ergänzung (alt) | → AP (neu) |
|---|---|---|---|
| N-01 (P2) | AP-10 (P2) | K-03 (P3) | AP-36 (P3) |
| N-02 (P2) | AP-07 (P2) | K-04 (P2) | P4, durch II-B überholt |
| N-03 (P3) | AP-19 (P3) | K-05 bis K-14 (P4) | P4 |
| N-04 (P3) | AP-28 (P3) | K-01 (P2) | AP-11 (P2, Empfehlung geändert) |
| N-05 (P3) | AP-12 (P2) | K-02 (P3) | AP-04 (P2) |

C3-09 (Reiselogik im GO-Handler) gehört zu AP-32: Er ist bei AP-01 mitzuziehen, nicht als eigener Auftrag. Die Hauptbefunde HB-1 bis HB-12 sind die Bündel dieser Einzelbefunde:
- HB-1 → AP-12, AP-13
- HB-2 → AP-27
- HB-3 → AP-01, AP-07
- HB-4 → AP-10
- HB-5 → AP-08
- HB-6 → AP-30
- HB-7 → AP-15
- HB-8 → AP-24
- HB-9 → AP-15
- HB-10 → AP-32
- HB-11 → AP-11
- HB-12 → AP-34

### 7.2 GPT-Gesamtgegenreview (G)

| GG | G-Priorität | → AP | Urteil |
|---|---|---|---|
| 01 | P1 (U), P2 (Unterkunft) | AP-01 (P1), AP-07 (P2), AP-20 (P3, O B02) | Zustimmung. Ursache von U34-01 benannt; nicht der kombinierte Plan |
| 02 | P1 UI | AP-03 (P1), AP-04b (**P2**), AP-12 | Teilweise: Inventar ohne Eingabeverlust → P2 |
| 03 | P2 | AP-06 (P2) | Zustimmung; Abhängigkeit von AP-02 ergänzt |
| 04 | P2 mit P1-Kandidatur | AP-02 (**P1**), AP-05, AP-21 | Allgemeine Blockade belegt → P1 |
| 05 | P2 technisch | AP-14 (P2) | Zustimmung |
| 06 | P2 lokal | AP-09 (P2), AP-10 (P2), AP-04 (P2, B03), AP-23 (**P3**, B04/L77) | B03 erklärt sich durch AP-04; B04 und L77 ohne Schaden → P3 |
| 07 | P2/P3 | AP-04 (P2), AP-20 (P3) | Zustimmung |
| 08 | P2 Fachentscheidung | AP-08 (P2) | Zustimmung |
| 09 | P2 | AP-11 (P2), AP-16 (P2) | Zustimmung (übersetzen statt weglassen) |
| 10 | P2 | AP-12 (P2) | Zustimmung |
| 11 | P2 Experiment | AP-13 (P2) | Zustimmung |
| 12 | P2 Klassifikation / P3 Rest | AP-30 (**P3**), AP-32, AP-34 | Keine gemessene Spielwirkung → insgesamt P3 |
| 13 | P2 Entscheidung | AP-15 (P2) | Zustimmung |
| 14 | P2 Runner / P3 Persistenz | AP-14 (P2), AP-27 (P3) | Zustimmung, eigener Bericht korrigiert |
| 15 | P3 | AP-18, AP-19 (P3) | Zustimmung |
| 16 | UI-Paket | AP-37 (läuft), AP-17 (P2), AP-25/26 | Standardorte sind Engine-Wissen, nicht UI → eigener P2-Punkt |

Zu G §4: N1–N16 → §9.

### 7.3 II-B (O)

| O-Befund | → AP | O-Befund | → AP |
|---|---|---|---|
| B07 Rationen | AP-02, AP-05 | L14 Preis 8/14 gegen 80 | AP-09 |
| B01 Uhr/Revision | AP-14 | I179–258 Ebenen/CLARIFY | AP-11 |
| B02 Personen verschmolzen | AP-20 | I221 Rangbedingungen | AP-11 |
| B03 Verkauf neu verhandelt | AP-04 | I311, I365–369 IDs/Regie/Auftragsauswahl | AP-16 |
| B04 Lehrer, Kupfer | AP-23 | M24–30 früher Tod | AP-18 |
| B05 Teilübernahme, Zeitdruck | AP-05 (Notiz), AP-14 (Retry) | L77 Mahlzeit | AP-23 |
| B06 Ausrüstung, Verwahrung | AP-20 | Pilot I9, L78, I293, 44 min | AP-14 |
| Stille Ortsverwerfungen L14, I288 (in diesem Durchgang gefunden) | AP-01 | TESTABDECKUNG, drei II-A-Fälle | AP-15 |
| Q09-Abdeckung (3 von 10 neuen Familien gewählt, 1 abgeschlossen) | AP-06, AP-08 | Runner-Aufwand, Kosten | AP-14, AP-35 |

### 7.4 User34 (U)

| U | → AP | U | → AP |
|---|---|---|---|
| U34-01 Markt | AP-01 | I.1 Nur Hunt/Clear | AP-06 |
| U34-02 Attributverteiler | AP-03 | I.5 Clerk-Reaktionen, lokale Routinen | AP-04, AP-26 |
| U34-03 Inventar | AP-04b | Abschnitt 5, Zeiten | AP-12 |
| U34-04 Standardorte, Atlas, Minimap, Reisezeiten | AP-17; Minimap und Reisezeiten AP-37 | S1, S2, S3 | AP-37 (läuft) |
| U34-05 Mage leicht | AP-18 | S4 | AP-17, AP-37 |
| U34-06 Rückzug, Verfolgung | AP-18 | S5 | AP-13 |
| U34-07 mechanischer Kampf | AP-13 | S6 | AP-18 |
| U34-08 Animation, Platz | AP-37; Vorbereiten AP-12 | S7 | AP-04 (Episode), AP-37 (Darstellung) |
| 27 abgewiesene Deltas | keine Fehler (Schutzfolgen), P4 | S8 | Reihenfolge für AP-37 |

## 8. Widersprüche und Korrekturen

**Gegenüber G:**
1. **AP-02 P1 statt „P2 mit P1-Kandidatur“.** Die Bedingung „allgemeine Blockade“ ist erfüllt. Der Vergleich im Kopfwort scheitert für jede beschreibende Warenbezeichnung, und der einzige Familienweg führt über einen Händler, der solche Bezeichnungen erzeugt.
2. **AP-04b (U34-03) P2 statt P1.** Weder Zustand noch Eingaben gehen verloren; der Nutzer berichtet eine Navigationsdoppelung. Ein Bedienfehler, aber kein schwerer.
3. **AP-30 (GG-12) P3 statt P2.** Die Klassifikation ist sinnvoll, aber ohne gemessene Spielwirkung. Sie wird in AP-04 und AP-05 als Leitlinie mitgezogen, statt einen eigenen Auftrag zu bilden.
4. **AP-23 (B04, L77) P3.** G führt B04 in GG-06 unter P2. Die Zahlungskarte schützte, es gab keine Fehlbuchung, und der Goldkanon steht in der Lore.
5. **GG-01, Ursachenvermutung.** G vermutete „kombinierter erledigter desk-Schritt + GO, fehlende Antwortzeile“. Die Gegenprobe zeigt dasselbe Verhalten mit einem einfachen Gang und auch mit Antwortzeile. Ursache ist die stille Verwerfung der Ortszeile.
6. **GG-06, B03.** Keine Besitzregel ändern. Ursache ist AP-04, der fehlende Verkauf im Erzählerkontext.
7. **GG-16, Standardorte.** Das ist eine Wissensregel der Engine, kein reines UI-Thema; deshalb ein eigener P2-Punkt (AP-17), getrennt vom laufenden UI-Branch.

**Gegenüber dem eigenen Bericht:**
1. **E-01 P2 → P3 (AP-27).** Die Zahlen waren statisch bzw. hochgerechnet, die reale Hostzeit ist ungemessen (E-06). Erst messen.
2. **C1-09 P3 → P2 (AP-06).** O und U bestätigen die Monotonie; dazu die F/E-Vorrangregel.
3. **G-01 und G-02 P2 → P3 (AP-30).** Siehe oben.
4. **K-01:** Englische Beschreibung beim Export statt Weglassen. Die lokale Lore ist beabsichtigt (V11).
5. **F-01:** Nicht mehr eigenständig, sondern Teil des Entscheidungspakets AP-15.
6. **Neu, im ersten Bericht nicht enthalten:**
   - AP-01 als Ursache (stille Verwerfung),
   - AP-02 (SUPPLY-Erkennung; C1-08 sah nur den Lohn),
   - AP-03, AP-04, AP-05, AP-09, AP-16.
   Der erste Bericht hatte U nur als Review und O gar nicht.

## 9. Kompakte Übersicht

### 9.1 Empfohlene Prioritäten und Bündelung (Vorschlag, keine Freigabe)

| Reihenfolge | Bündel | Inhalt | Warum zuerst |
|---|---|---|---|
| 1 | **Ortsintegrität** | AP-01, mit AP-17 abgestimmt; AP-07 im selben Bündel | Kernzusage „gebucht = erzählt“ |
| 1 | **Beschaffung F/E** | AP-02 + AP-05 | Blockiert eine F/E-Familie; Voraussetzung für AP-06 |
| 1 | **Atelier-Bedienung** | AP-03 + AP-04b | Eingabeverlust, klein |
| 2 | **Erzählerwissen nach Systemzügen** | AP-04, AP-09, AP-11, AP-16 | Kontinuität, Handel, Kontext; gemeinsamer Ort: Kontextaufbau und Panels |
| 2 | **F/E-Angebot** | AP-06 + AP-08 (+ AP-10 für Verkauf) | Vielfalt sichtbar und im Freitext spielbar |
| 3 | **Wartezeit und Kampf** | AP-12, AP-13 | Nach Messung und Nutzerentscheidung |
| vor nächstem Naturtest | **Runner** | AP-14, AP-35 | Verlässliche Referenzen |
| Entscheidung | **Altpfade und Gate** | AP-15 (mit AP-36) | Erst N6/N7 |
| später | P3 | AP-18 bis AP-34 | Bei Berührung oder nach F/E |
| läuft | UI-Branch | AP-37 | Nicht doppelt beauftragen |

### 9.2 Noch erforderliche Nutzerentscheidungen

| # | Entscheidung | AP | Empfehlung |
|---|---|---|---|
| E1 | Generischer Stadtteil („market district“) → Atlasviertel abbilden oder nur lokale Stelle | AP-01 | Atlasviertel; sonst lokale Stelle, nie still |
| E2 | Warenklasse, die SUPPLY „Rationen“ zählt | AP-02 | haltbarer Proviant (`preserved`) |
| E3 | Bestätigte Vormerkung während der Sperre (`#assign`, nächste Aktion) oder nur sichtbare Sperre (N4) | AP-03, AP-12 | Vormerkung mit Neuprüfung, keine Autosendung |
| E4 | Zielmischung des Bretts, Gewichte je Familie normalisieren | AP-06 | ein Platz ohne Kampf, Normalisierung |
| E5 | Feldfamilien im Freitext über typisierten Planner-Befehl (N5) | AP-08 | ja |
| E6 | Streaming erproben (N1); Extractor-Routenvergleich mit eigenem Budget (N2) | AP-12 | N1 ja; N2 erst nach Messung |
| E7 | Hybrid-Kampf als Opt-in-Experiment, Standard erst danach (N3) | AP-13 | Experiment nach Offline-Replay |
| E8 | Altpfad-Schnitt mit Protokollepoche (N6); Ablösung des Goldgates (N7) | AP-15 | begrenzter Schnitt; Gold erst nach gleichwertiger Erkennung |
| E9 | Umfang der „öffentlichen“ Standardorte beim ersten Betreten | AP-17 | Gilde, Tempel, Herberge, Markt-/Standardläden, Viertel |
| E10 | Balance-Richtung: Gegnerrollen, Verfolgung, Gefahrenanzeige | AP-18 | nach F/E-Korrekturen |
| E11 | Inhalte Veteran/Elite später (N11) | AP-19 | später |
| E12 | SUPPLY-Lohnbasis | AP-21 | nach AP-02 per Datenänderung |
| E13 | Keine große Handelsumstellung bestätigen (N8) | AP-24 | bestätigen |
| E14 | Rollenspiel statt `hud_free` als Standard (N9); keine weiteren lokalen Einstiege ohne Bedarf (N10) | AP-25, AP-26 | ja |
| E15 | Diagnosetiefe der Persistenz (N13) | AP-27 | erst messen |
| E16 | `localApproach` entfernen (N12) | AP-30 | ja, nach Verwendungsprüfung |
| E17 | Längerer Erzählerverlauf als eigenes Experiment (N14) | AP-31 | ja, nicht zusammen mit Streaming |
| E18 | Gebuchte Gildenepisode (N15) | AP-04 | ja |
| E19 | Kupfer-Kanon an den Goldbeschluss angleichen (N16) | AP-34 | ja |
| E20 | Reisezeiten 15/60 als eigener Fachversuch | AP-37 | später, getrennt |
| E21 | Messbare Ziele des nächsten Naturtests | AP-35 | mit dem Testauftrag |

**N1–N16 → E:** N1/N2 → E6; N3 → E7; N4 → E3; N5 → E5; N6/N7 → E8; N8 → E13; N9/N10 → E14; N11 → E11; N12 → E16; N13 → E15; N14 → E17; N15 → E18; N16 → E19.
