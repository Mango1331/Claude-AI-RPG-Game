# User23 .283 – Claude-Gegenreview

02.12.2026 · Gegenreview zum [GPT-Runreview](REVIEW.md) · [Feedback/Ideen](USER_FEEDBACK_REVIEW.md) · [Performance](PERFORMANCE.md) · [Manifest](manifest.json) · [Feedback](originals/feedback.txt) · [eigene Proben und Daten](gegenreview/README.md)

## Stände und Grenzen

- **Gelesener Code:** `8e94fc3576ddb5663ca11d08c24c693ff00998d9`, die angeleitete Installationsreferenz. Der tatsächlich installierte Commit ist auch für mich nicht eindeutig belegbar. Belegt sind Build .283, der OR282-Text LOCAL APPROACH (also mindestens `825860c6`), `plan-c0.4` und `extract-5.31`.
- **Originale:** Alle vier Dateien gegen das Manifest geprüft (SHA256 von Chat, Events, Feedback und gzip-Log; entpackter Log = `82f1b3b8…`).
- **Was nicht gemacht wurde:** keine Produktänderung, keine Providerrequests, kein ST- oder Browserlauf, keine Medien- oder Lautheitsmessung (Mediendateien liegen nicht vor).
- **Bezeichnungen:** M ist der nullbasierte Chatindex ohne Metadatenzeile, wie im GPT-Review.

**Vorgehen**
1. Den ganzen Verlauf M0–M44 gelesen: Erzählung, Panels, Records und Events.
2. Den ST-Log mit dem vorhandenen nicht ausführenden Parser in 48 Request-/Responsepaare zerlegt. Die Erzähleranfragen zu M16, M18, M20, M22, M24 und M26 sowie beide Brettantworten habe ich im Wortlaut gelesen.
3. Eigene Offline-Gegenproben auf `8e94fc35` ([`gegenreview/probes.mjs`](gegenreview/probes.mjs), [Ergebnisse](gegenreview/probe-results.json)):
   - die Originalextraktion von M16 auf dem gefalteten Vorzustand;
   - die Reiseliste des HUD vor M15;
   - die beiden aufgezeichneten Brettantworten durch den Produktpfad;
   - Zeiten aus den Zeitstempeln der Originale.

   GPTs Auswertungsskript habe ich auf einer Kopie wiederholt. Die Kennzahlen sind identisch.

## 0. Ergebnis

| Punkt | GPT-Review | Gegenreview |
|---|---|---|
| R1 READY-Systemzeile | P2-Pflichtkorrektur | **Bestätigt, im Umfang erweitert** (§1). Dieselbe Story-Fertigmeldung steht auch im **Erzählgedächtnis**: In M18 und M20 sah der Erzähler „REACH … not yet reached“ **und** „Outcome achieved: Alaric … stands at the boundary stone“ sowie „REACH …: done“. Eine Korrektur an den Erzähler gab es nicht. Ein formales READY ohne Story-Meldung bekäme heute gar keine Systemzeile. |
| Entstehung der falschen Reise | anderer Zielort, irreführende Fertigmeldung | **Bestätigt, präzisiert** (§2). Zwei Aufträge des ersten Bretts liegen an fast gleich benannten Orten. Die Reiseliste kennzeichnet kein Auftragsziel. Der Erzähler beschrieb das nahe Ziel als halbtägigen Weg. Kein falscher Anker, keine Lockerung nötig. |
| Performance | Mittel 57,7 s, Median 49,1 s, 7/19 über 60 s | **Zahlen reproduziert und bestätigt** (§3). Maßgeblich ist laut Nutzer die Zeit, bis er wieder antworten kann. Während des Weltabgleichs ist die Eingabe gesperrt, also gilt GPTs Kennzahl einschließlich Extraktion. Ergänzung: Die Extraktion macht 42 % dieser Zeit aus; 6 der 7 Züge über 60 s liegen nur ihretwegen darüber. *Erste Fassung dieses Gegenreviews irrtümlich mit der Zeit bis zur sichtbaren Erzählung, berichtigt.* |
| Drei-Minuten-Ausreißer M12 | zwei Generatorantworten notwendig | **Widerspruch** (§3.2). Die erste Brettantwort war mit der Einstiegsjagd der Engine (S14) bereits ein gültiges Startbrett. Die zweite Anfrage (54,4 s) war vermeidbar, ohne die Garantie zu schwächen. |
| Kampf und Tod | mechanisch nachvollziehbar | **Bestätigt**, alle Zahlen nachgerechnet. Ergänzung: Scout C ist Level 5 (HP 81, ATK 21), zulässig im F-Band 1–14 (§4). |
| Abgelehnte Deltas, M26, Registrierung, PULSE | Beobachtung bzw. korrekt | **Zustimmung.** Ergänzung: M9 kostete eine Planner-Reparatur (§5). |
| Musik, Umgebung, Brett beim Betreten, Transparenz | Wünsche bzw. Beobachtung | **Zustimmung** (§5). |

## 1. R1 – READY widerspricht dem formalen Zielstand

### Reproduktion

Auf `8e94fc35`, mit der Originalextraktion von M16 auf dem gefalteten Zustand vor M16:

| Prüfung | Ergebnis |
|---|---|
| tatsächlicher Ort | `realm.duskreach.the_plots_by_the_public_roadside_verge_outside_ashbridge` |
| Anker des REACH-Bausteins | `loc.ashbridge.verge` |
| Story-`quest.ready` | gebucht, Note „Alaric has arrived and stands at the boundary stone …“ |
| formal (`contractReady`, `readyText`) | `v2_open`, „NOT READY FOR TURN-IN: he has not arrived at public roadside verge …“ |
| erzeugte Systemzeile (`worldPanel`) | `QUEST READY FOR TURN-IN — Check the Verge Boundary Stone · …`, identisch mit dem archivierten Panel |
| `corrections` an den Erzähler | keine |
| Questnotizen nach dem Fold | `REACH public roadside verge outside Ashbridge: done` und `Outcome achieved: Alaric has arrived …` |

Aufträge-Tab und Abgabe lesen korrekt den formalen Stand (Tab „Zum Ziel“; M19/M20 abgewiesen, 0 cp). Das Siegel liest ebenfalls `goalState` (`guild.js slipMarks`). Das bestätigt GPTs Befund.

### Ergänzung: drei Leser der Story-Fertigmeldung, und ein fehlender

1. **Systemzeile:** `src/display.js:162` gibt jede `quest.ready` als `QUEST READY FOR TURN-IN` aus.
2. **Erzählgedächtnis:** Der Fold von `quest.ready` schreibt `Outcome achieved: <note>` in `q.notes` (`src/v4/domain.js:418`). Die Story-Fortschrittsmeldung `quest.progress` schreibt `REACH …: done` (`domain.js` bei `quest.progressed`). `src/context.js:694` gibt diese Notizen als Questgedächtnis an den Erzähler. In den tatsächlichen Erzähleranfragen M18 und M20 stehen sie direkt neben der formalen Zeile „CONTRACT … REACH … (not yet reached …)“. Der Erzähler erhielt also widersprüchliche Angaben, nicht nur der Spieler.
3. **Keine Korrektur:** `world.js` gibt bei einer zurückgehaltenen Fertigmeldung nur für `not_delivered` eine Korrektur an den Erzähler (Schleife über `readied`). Für einen offenen v2-Zielbaustein (`v2_open`) kommt keine.
4. **Fehlender Leser:** Die formale Erfüllung selbst (`quest.objective`, READY-Siegel `object.marked`) erzeugt keine Systemzeile. In M22 kam die richtige READY-Zeile nur zustande, weil der Extractor zufällig erneut `quest.ready` meldete. Würde man nur die Story-Zeile unterdrücken, bliebe eine formale Erfüllung ohne Meldung.

Am Rand, ohne Fehlerbeleg in diesem Lauf: `catalog.js journeyReady` filtert Reiseaufträge über `!q.ready`, also ebenfalls über die Story-Meldung. Bei v2-Begleit- oder Lieferaufträgen ist das bei einer Korrektur mitzuprüfen.

### Bewertung und Empfehlung

**Pflichtkorrektur (P2), Zustimmung.** Begrenzter Umfang:
- READY-Systemzeile einer v2-Vertragsarbeit aus dem **formalen Übergang** (Ziel vorher offen, nachher erfüllt; dieselbe Prüfung wie Siegel und Tab), nicht aus der Story-Meldung.
- Eine Story-Fertig- oder Fortschrittsmeldung zu einem formal offenen v2-Baustein erscheint weder als „Outcome achieved“ noch als „…: done“ im Erzählgedächtnis. Sie wird verworfen oder deutlich als bloße Behauptung gekennzeichnet.
- Der Erzähler erhält die vorhandene Korrektur „NOT READY for turn-in yet: <formaler Grund>“, wie bei der Lieferung.

Keine neue Untersuchungsregel, keine Ortszusammenlegung, keine Wortliste, keine Lockerung von Anker oder Abgabe. Faltenrelevant: Eine Änderung am Fold-Text (`domain.js`) ändert gespeicherte Zustände. Besser ist es, Leser bzw. Annahme in `world.js` zu ändern. Rot/Grün am Originalfall M16 (READY-Zeile, Notizen, Korrektur) und an M22 (formale Erfüllung meldet READY auch ohne Story-Meldung). Registerbezug QUEST-01/08.

## 2. Wie es zur falschen Reise kam

| Beitrag | Beleg |
|---|---|
| Zwei Aufträge des ersten Bretts an fast gleich benannten Orten | Das Aufsuchen-Ziel ist der Startort `loc.ashbridge.verge` („public roadside verge outside Ashbridge“). Die Einstiegsjagd liegt im Jagdgebiet „the plots by the public roadside verge outside Ashbridge“. Beide Listings heißen „… at the Verge“. |
| Reiseliste ohne Auftragskennzeichen | Vor M15 bot `travelOptions` „public roadside verge outside Ashbridge“ in der Gruppe *here* und „the plots by …“ in *far* an, beide ohne Hinweis auf einen Auftrag. Der Aufträge-Tab zeigte korrekt auf `loc.ashbridge.verge`. M15 wählte den Eintrag des Jagdgebiets, M21 dann das richtige Ziel. Aus welchem Tab geklickt wurde, belegt der Snapshot nicht. |
| Entfernung in der Erzählung | M14 (Clerk): „a walk out the west road, less than half a day there and back“. Diese Angabe steht als Auftragsnotiz im Zustand. Tatsächlich dauern Halle → Startort 15–20 Minuten, Halle → Parzellen 60 Minuten. Die Beschreibung passte eher zum falschen Ziel. |
| Erzähler setzt den Stein an den falschen Ort | Der Kontext von M16 nannte den Vertrag „REACH public roadside verge outside Ashbridge (not yet reached)“ und als Reiseziel die Parzellen. Die Prosa stellte den Grenzstein an die Parzellen, der Extractor meldete Ankunft (dort richtig) und Fertigstellung (falsch). |

**Bewertung:** Modell- und Bedienungsbeitrag, kein Engine-Zustandsfehler. Der Ankunfts- und Abgabepfad hat richtig gehandelt. **Kein Pflichtpunkt.**

Zwei kleine, getrennte Komfortoptionen für eine Nutzerentscheidung:
- Reiseeinträge, die Ziel eines aktiven Auftrags sind, im Reise-HUD kennzeichnen. Die Daten liegen schon vor (`questsModel` target).
- Der Brettgenerator erhält bereits die Ortsliste. Ob er für zwei Listings desselben Bretts unterscheidbare Ortsnamen bevorzugen soll, ist eine Fachfrage.

Beides ersetzt nicht R1.

## 3. Performance

### 3.1 Wie lange der Spieler wartet, bis er antworten kann

**Maßstab nach Klarstellung des Nutzers:** unter 60 s, bis er wieder antworten kann, keine Ausreißer um 3 Minuten. Der Host zeigt die Erzählung bei `gen_finished` an. Danach läuft der Weltabgleich (Extraktion). Solange er läuft, ist die Eingabe gesperrt (`src/action_status.js`: „Weltabgleich läuft; Text bleibt als Entwurf erhalten“, `blocked`). Lesen und Tippen sind möglich, Senden nicht. Die Zeit bis zur nächsten möglichen Eingabe ist deshalb Planner + Brett + Erzähler + Extraktion, also GPTs Komponentensumme.

| Zeit bis zur nächsten möglichen Eingabe (19 Antworten) | Wert |
|---|---:|
| Mittel | **58,0 s** (GPT 57,7 s; Abweichung aus Zeitstempeln statt Komponenten, unter 1,5 s je Zug) |
| Median | **49,4 s** |
| über 60 s | **7/19** |
| über 180 s | **1/19** (M12, erstes Brett, 197,5 s) |
| Anteil der Extraktion an dieser Zeit | **42 %** (Mittel 24,1 s, Median 20,5 s, Maximum 77,5 s) |

Die Zeit bis zur sichtbaren Erzählung, also bis zum Lesebeginn, beträgt im Mittel 33,9 s (Median 23,5 s, 1/19 über 60 s). Für den Maßstab des Nutzers ist sie nicht die richtige Größe. *Die erste Fassung dieses Gegenreviews hatte sie als tatsächliche Wartezeit gelesen; das war falsch. „0 Wartezeiten an der Barriere“ heißt nur, dass jede Eingabe erst nach dem Ende des Weltabgleichs gesendet wurde, nicht, dass nicht gewartet wurde.*

**Wo die Zeit über 60 s entsteht:**

| Zug | bis antwortbar | davon sichtbar | davon Extraktion |
|---|---:|---:|---:|
| M12 | 197,5 s | 189,2 s | 8,3 s |
| M32 | 97,5 s | 20,0 s | 77,5 s |
| M8 | 83,5 s | 31,6 s | 51,9 s |
| M16 | 81,3 s | 27,3 s | 54,0 s |
| M18 | 63,9 s | 23,5 s | 40,4 s |
| M10 | 62,5 s | 45,3 s | 17,2 s |
| M38 | 62,2 s | 34,5 s | 27,7 s |

Sechs dieser sieben Züge sind bis zur sichtbaren Erzählung unter 60 s und liegen nur wegen der anschließenden Extraktion darüber. Der Durchschnittsmaßstab ist knapp erfüllt, der Ausreißermaßstab einmal verletzt.

### 3.2 Der Drei-Minuten-Ausreißer ist teilweise vermeidbar

M12 setzt sich zusammen aus Planner 3,7 s, Brett 58,4 s, Brettreparatur 54,4 s, Erzähler 72,6 s und Extractor 8,3 s (nach der Erzählung; Eingabe bis dahin gesperrt).

Die erste Brettantwort enthielt drei gültige Listings und „One Boar at the Verge“. Der Eber wurde **nur** wegen der Einstiegsanforderung abgelehnt (HP 41, ATK 11, Fenster 1–3). Mit der eigenen Einstiegsjagd der Engine (`parseInitialBoard(…, {intro:true})`, S14) wäre diese erste Antwort bereits ein gültiges Startbrett gewesen: 4 Listings (Minimum 4), darunter „Cull one wolf at the plots …“ (L1).

Der Produktpfad (`runtime.js generateBoard`) versucht aber bei einer abgelehnten Antwort zuerst die Reparatur. Die Einstiegsjagd der Engine kommt erst nach dem letzten Versuch. Gegenprobe mit beiden aufgezeichneten Antworten: 2 Generatoraufrufe.

**Bewertung:** Das ist kein Fehler gegen den Code-Kommentar, der die Reihenfolge bewusst so festlegt. Es widerspricht aber dem Geist von ENT-377 („keine zusätzliche Modellanfrage“): Hier löste allein die Einstiegsgarantie eine zweite, 54 s lange Anfrage aus. Ein gezielter, kleiner Performancepunkt zur Nutzerentscheidung: Ist die Einstiegsanforderung der einzige Ablehnungsgrund und macht die Einstiegsjagd der Engine die Antwort gültig, nimmt die Engine sie sofort, ohne Reparatur. Die Garantie bleibt gewahrt. Der Ausreißer wäre rund 54 s kürzer: etwa 135 s bis zur sichtbaren Erzählung, etwa 143 s bis zur nächsten möglichen Eingabe.

Die 72,6 s des Erzählers bei M12 sind Providerstreuung. 480 Ausgabetokens dauerten bei M20 (516 Tokens) nur 33,6 s; der Erzähler läuft mit Reasoning `low`. Daraus folgt kein Prompt- oder Kontextbefund.

### 3.3 Folgerung für eine Performance-Nachprüfung

- **Messgröße:** Zeit bis zur nächsten möglichen Eingabe (Erzählung plus Weltabgleich), wie vom Nutzer definiert; zusätzlich getrennt die Zeit bis zur sichtbaren Erzählung.
- **Größter Hebel ist die Extraktion:** Sie liegt auf dem kritischen Pfad, weil die Eingabe bis zu ihrem Ende gesperrt ist. Ihre Spitzen (77,5 s, 54,0 s, 51,9 s, 40,4 s) machen die meisten Züge über 60 s aus.
- **Startbrett:** Die vermeidbare zweite Generatoranfrage (§3.2) senkt den einzigen Drei-Minuten-Ausreißer auf etwa 143 s. Unter 3 Minuten, aber weiter weit über 60 s, weil Brett und Erzähler bei M12 selbst lang sind.
- **Providerstreuung des Erzählers:** 15–73 s bei ähnlicher Ausgabelänge, Ursache beim Provider.
- **Abgrenzung:** Ob Teile des Weltabgleichs die Eingabe nicht sperren müssten oder die Extraktion schneller werden kann, ist eine Architekturfrage der vorhandenen Forschung F (F12/F6). Daraus folgt hier kein Patch, sondern der konkrete Untersuchungsschwerpunkt.

## 4. Kampf und Tod

Nachgerechnet aus dem Encounterlog:

| Runde | Ablauf | HP |
|---|---|---|
| Initiative | C 10, A 8, B 8, Alaric 7 | |
| 1 | Alle drei SHORT → ENGAGED, 19 + 10 + 8. Gewähltes Band SHORT leer: „not possible … nothing spent, nothing rolled“, der Zug bleibt offen. | 80 → 43 |
| 1 | M41 Flucht 15 %, Wurf 40, gescheitert | |
| 2 | 18 + 10 + 7 | 43 → 8 |
| 2 | M43 Flucht, Wurf 81, gescheitert | |
| 3 | 19, tot, keine XP | 8 → 0 |

Alles passt zum Ablauf, den GPT beschreibt.

Ergänzung: Goblin Scout C ist **Level 5** (HP 81, ATK 21), A Level 2, B Level 1. Das liegt im F-Band 1–14 der Ebene 1 eines „dangerous“ gelisteten Auftrags mit Solowarnung; kein Regelverstoß. Der HUD-Entwurf zeigte „vor ihm am Zug möglich: A, B, C“ und „das gewählte Band bleibt“. Die Engine hat nichts verbraucht. Keine Balanceentscheidung aus einem Lauf. Ob die Brettwarnung die Spannweite der Individuen (L1–L5) sichtbar machen sollte, bleibt eine Beobachtung.

## 5. Weitere Punkte

- **Registrierung M9:** Die erste Plannerantwort `offer.accept` ohne `agreed_cp` wurde als „acceptance names money“ abgelehnt. Nach der Reparatur wurde einmal 20 cp gebucht. Richtig, aber eine zusätzliche Planneranfrage für einen gewöhnlichen Satz („i pay the 2 silver and finish the registration“). Beobachtung, kein neuer Befund.
- **Abgelehnte Deltas:** M8 `standpoint_evidence`, M26 `engine_owned_fact`, M38 `group_unclear`, M42 dreimal `world_rule`. Wirkung jeweils geprüft, Zustimmung.
- **M26 vorweggenommene Zahlung:** Münzen bleiben 30, erst M27 zahlt 45. Zustimmung.
- **PULSE:** 11 Würfe, ein offenes `strange`-Fenster bei M17/M18. Zustimmung.
- **Musik zweimal:** Erklärung über den ersten Klick (Siedlung am Startort) und dann die Gilde ist plausibel. Ohne Wiedergabelog nicht beweisbar. Zustimmung.
- **Umgebung zu leise:** Ohne Mediendateien nicht messbar. Zustimmung zur Einordnung als Abstimmungswunsch.
- **Brett beim Betreten (QUEST-06):** Zustimmung, nicht umgesetzt und nicht beschlossen. §3.2 senkt den Ausreißer, ohne die Erzeugung vorzuziehen.
- **Transparenz (UI-28):** Komfortwunsch. Zustimmung.
- **Brett in Prosa wiederholt (M12, M30):** Beobachtung, kein Längeneffekt belegt (480 bzw. 296 Ausgabetokens).

## 6. Empfehlung für die Patchentscheidung

1. **R1 (P2, Pflicht):** einheitliche Erfüllungsinformation aus der formalen Prüfung für Systemzeile, Erzählgedächtnis und Erzählerkorrektur, mit READY-Meldung bei formaler Erfüllung (§1).
2. **Startbrett ohne vermeidbare Reparatur (P3, Nutzerentscheidung):** Einstiegsjagd der Engine sofort nehmen, wenn sie den einzigen Ablehnungsgrund heilt (§3.2).
3. **Performance-Nachprüfung, gezielt (Auftrag und ggf. Budget getrennt):** Extraktion auf dem kritischen Pfad (42 % der Zeit bis zur Antwortmöglichkeit, 6 von 7 Zügen über 60 s), gemessen als Zeit bis zur nächsten möglichen Eingabe (§3.3).
4. **Komfort, getrennt:** Auftragskennzeichen im Reise-HUD (§2). Klangmischung, Transparenz und früheres Brett nach eigener Entscheidung.

Alles Übrige bleibt Beobachtung. Für diese Schlüsse brauche ich keine weiteren Dateien. Nur eine Lautheits- oder Mischungsanalyse der Umgebungsgeräusche bräuchte die tatsächlich installierten Mediendateien (Musik und Umgebung für Startort, Gilde und Reise).
