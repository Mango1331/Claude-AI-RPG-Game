# User23 – umgesetzte Korrekturen R1 und S14

02.12.2026 · Claude · Produkt [`63c3aaf9`](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/63c3aaf922f03638149156bcb95edd6a9f4bd0f6) auf `experiment/211-openrouter-helper-single-runner`, Basis `8e94fc35`. Auftrag nach [GPT-Runreview](REVIEW.md), [Claude-Gegenreview](CODEX_GEGENREVIEW.md) und GPT-Abgleich §7 ebenda. [Paketprotokoll](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/63c3aaf922f03638149156bcb95edd6a9f4bd0f6/avereth-engine/docs/BUILD_283_USER23_KORREKTUREN.md). Originale und Reviews dieses Ordners sind unverändert. Keine Version, keine Providerrequests, keine Spielfreigabe.

## Umgesetzt

**R1 – READY eines Vertrags v2 aus dem formalen Zielstand.** Systemzeile, Erzählgedächtnis und Erzählerkorrektur lesen jetzt denselben Stand wie Siegel, Aufträge-Tab und Abgabe (`goalState`):
- **Abweisung mit Korrektur:** Eine Story-Fertigmeldung oder ein „…: done“ zu einem formal offenen Baustein wird nach den Ankünften der Antwort abgewiesen (`quest_goal`). Der Erzähler erhält „NOT READY for turn-in yet: <formaler Grund>“.
- **Meldung über das Siegel:** READY wird gemeldet, sobald das Siegel READY zeigt. Das gilt auch ohne Story-Meldung und erneut nach OPEN AGAIN.
- **Gedächtnis:** „Outcome achieved“ erscheint im Questgedächtnis nur, solange das Ziel erfüllt ist.
- **Unverändert:** übriger Fortschritt, Verträge v1 und ihre erlaubten Alternativen, Voll- und Teilstufen, Abgabe.
- **`journeyReady` geprüft:** Ein Vertrag v2 ist nie Begleit- oder Lieferarbeit, daher keine Änderung.

**S14 – Startbrett ohne vermeidbare Reparaturanfrage.** Scheitert die erste Antwort eines Startbretts allein an der Einstiegsanforderung und macht die vorhandene Einstiegsjagd der Engine das Brett unter allen Prüfungen gültig, wird sie sofort genommen. Jede andere Ablehnung behält Reparatur bzw. Fehlerpfad, spätere Bretter bleiben unverändert.

## Selbst ausgeführte Prüfungen

| Prüfung | Ergebnis |
|---|---|
| `r283_user23` (6 Tests, Fixture aus den Originalen M11/M16/M22 und den zwei Brettantworten) | grün; auf `8e94fc35` 4/6 rot |
| M16 original | kein READY, keine `quest.ready`, Korrektur an den Erzähler, keine „Outcome achieved“-/„done“-Notiz; Ankunft bei den Parzellen bleibt |
| M22 original / ohne Story-`quest.ready` | je genau eine READY-Zeile (mit Story-Wortlaut / „its goal is met (the engine's check)“); auf `8e94fc35` ohne Story-Meldung keine |
| RECOVER: READY → offen → READY | READY je einmal; Story-READY im offenen Zustand abgewiesen; Gedächtnis folgt dem Ziel |
| Schutz Fortschritt | freier Fortschritt und `open` bleiben; `done` bei erfülltem Ziel nicht abgewiesen |
| Brett M11 erste Originalantwort | 1 Generatoraufruf, Einstiegsjagd der Engine; auf `8e94fc35` 2 Aufrufe |
| Brett-Schutz | zusätzliche andere Ablehnung bzw. mit Engine-Jagd weiterhin zu kurzes Brett: 2 Aufrufe (Reparatur) |
| `fix159_board` | an das beauftragte Startbrettverhalten angepasst; Slot-Reparatur auf späterem Brett und K3-Pfad nach dem letzten Versuch erhalten |
| `npm run test:core` | 355 Dateien, 3660/3660 |
| `npm run test:replay` | OK, keine neue Abweichung |

## Grenzen und offen

- Die Sammelansicht `#quests` zeigt weiterhin die letzte Questnotiz. Nach erneutem Offen kann dort eine frühere „Outcome achieved“-Notiz stehen (kein Erzähler- oder Systempfad).
- Gespeicherte Stände älterer Läufe werden nicht migriert.
- Die rund 54 s Ersparnis beim ersten Brett sind eine rechnerische Gegenannahme aus User23, keine neue Laufzeitmessung. Erzähler und Extraktion bleiben unverändert lang. Die Eingabe bleibt während des Weltabgleichs gesperrt, wie beauftragt.
- Nicht ausgeführt: ST- oder Browserlauf (kein Hostbezug), natürliche Spielabnahme.
- Nächste Schritte:
  - begrenzter unabhängiger GPT-Gegenreview dieses Diffs;
  - danach Replay-`--rebase` am Abschlussstand;
  - Installationsreferenz erst danach.
- Übrige Befunde bleiben Beobachtung oder getrennte Komfortwünsche (Reise-HUD-Kennzeichnung, Klang, Transparenz, QUEST-06).


<a id="gpt-gegenreview"></a>

## Unabhängiger GPT-Gegenreview · 02.12.2026

**Teilabnahme: S14 bestätigt; R1 behebt den User23-Originalfall und die READY-Systemzeile, hat aber noch einen Pflichtrest im Erzählgedächtnis. Kein vollständiges technisches GO für das Paket.** Geprüft: Produkt `63c3aaf922f03638149156bcb95edd6a9f4bd0f6` gegen `8e94fc35`; main vor dieser Ergänzung `1813feb6`. Claudes Bericht oben bleibt erhalten. Engine weiterhin .283, Narratorrevision .282. Keine Produktänderung durch diesen Review.

### Bestätigt

- **Original M16:** Die Ankunft bei den Parzellen bleibt gültig, das formale Ziel offen. Keine falsche READY-Systemzeile, keine neue Fertignotiz; Korrektur an den Narrator.
- **Original M22 ohne Story-Fertigmeldung:** Formale Erfüllung erzeugt genau eine READY-Systemzeile. Die vorhandenen Siegelereignisse sind dafür eine passende gemeinsame Quelle, einschließlich erneutem READY nach OPEN AGAIN.
- **Startbrett S14:** Die erste Originalantwort wird nach einem Generatoraufruf mit der vorhandenen Engine-Einstiegsjagd gültig. Andere Ablehnungen und weiterhin unvollständige Bretter behalten den begrenzten Reparaturpfad. Die geänderten `fix159`-Tests bewahren den späteren Slot-Reparaturfall und den Ersatz nach dem letzten Versuch.
- **Keine neuen Satzmuster:** `introOnly` vergleicht eigene, zentral definierte Validierungsgründe, keine Spieler- oder Narratorformulierungen. `OUTCOME_NOTE` ist der vom Fold selbst erzeugte Notizpräfix. Diese Konstanten sind kein Wortlistenfix.
- **Originalbezug:** Die neue Fixture wurde unabhängig gegen die gefalteten User23-Präfixe M11/M16/M22 und die beiden tatsächlichen Brettantworten abgeglichen; identisch.

### R1-REST · P2 · bereits gespeicherter formaler Fortschritt wird nach erneutem Offen weiter als aktuell erledigt erzählt

**Eigene Gegenprobe, neue Kampagne auf dem Kandidaten:** Vertrag mit REACH und RECOVER; Gegenstand aufgenommen, formales Ziel erfüllt. Die zulässigen Extractormeldungen `quest.progress` für den nun erfüllten RECOVER-Baustein und `quest.ready` speichern:

```text
RECOVER brass survey seal: done
Outcome achieved: the survey seal is in his pocket
```

Der Gegenstand wird anschließend als gültige mechanische Vorbedingung zurück an den erreichten Ort gelegt. Kein Modellrequest und kein Wortlaut-Experiment. Jetzt meldet `contractReady`: `v2_open`, `brass survey seal is not in his hands`. `validateState` liefert keine Fehler; JSON-Roundtrip und Neufalten behalten den Zustand. `context.js` entfernt zwar korrekt die alte Outcome-Notiz, nimmt dadurch aber die vorherige Notiz als letztes Label:

```text
CONTRACT ... RECOVER brass survey seal (found, lying at the collapsed tally hut)
Quest (active, Novice Guild contract): The Lost Survey Seal ... — RECOVER brass survey seal: done
```

Das geschieht in beiden Kontextpackungen. **Die widersprüchliche Erfüllungsinformation gelangt somit weiterhin in den tatsächlichen durch `buildContext` erzeugten Narratorblock.** Die eigene Sollassertion ist auf `63c3aaf9` rot; [Quelle und Ergebnis](korrektur_gpt/README.md). Dieser neue Offline-Verlauf ist kein im User23-Original beobachteter Verkaufs-/Ablegefehler und kein Migrationstest.

**Ursache:** Die neue Annahmeprüfung verhindert falsches `done` beim erstmaligen Eingang. Sie korrigiert die spätere Projektion eines damals richtigen Fortschritts bei erneutem Offen nicht. Der Kontextleser berücksichtigt ausschließlich die eigene Outcome-Notiz. Dadurch fällt er auf einen ebenfalls zustandsabhängigen älteren Fortschritt zurück. Der grüne neue RECOVER-Test sendet nur `quest.ready`, keine gültige formale Fortschrittsmeldung; sein Assert schließt nur `Outcome achieved` aus und erfasst diesen verbliebenen Weg nicht.

**Begrenzte Restkorrektur innerhalb des beauftragten R1:** Die Darstellung der bekannten formalen Bausteine muss aus dem aktuellen formalen Zustand abgeleitet werden. Eine frühere Fertigmeldung darf als ausdrücklich vergangene Leistung erhalten bleiben; sie darf keinen aktuell offenen Baustein als derzeit erledigt darstellen. Gültige weiterhin erfüllte Teilziele und freie Storynotizen erhalten. Keine zusätzliche Satz-/Synonymerkennung, kein neuer Questautomat und keine Änderung der Abgabesperre. Der oben bereits offengelegte `#quests`-Rest zeigt im selben Zustand sogar noch die alte Outcome-Notiz; ihn als denselben Notizleser berücksichtigen, nicht als neues Sonderfallpaket behandeln.

### Prüfumfang und Empfehlung

**Selbst ausgeführt:** 38/38 gezielte Produktprüfungen grün; neue User23-Prüfdatei auf dem Ausgangsstand wie berichtet 4/6 rot; eigene Original-, Fixture- und Verlaufsprobe einschließlich eines roten Rest-Asserts. [Befehle, Logs und Daten](korrektur_gpt/README.md). Die berichtete vollständige Core-Suite 3660/3660 und Replay-OK wurden nicht nochmals vollständig ausgeführt. Kein Providerrequest, ST-/Browserlauf oder persönlicher Installationstest.

**Empfehlung:** S14 so belassen. Nur die noch unvollständige zustandsabhängige Notizprojektion von R1 abschließen und den bestehenden RECOVER-Schutzfall um zuvor akzeptierten formalen Fortschritt erweitern. Danach die gezielte Restprobe und unmittelbar betroffene Tests; kein neuer Gesamtauditlauf ohne Anlass. Replay-Rebase und neue Installationsreferenz sind noch nicht der Abschluss dieses Reviews. Andere Modelldeltas, Komfortwünsche und Performanceforschung bleiben getrennt.

<a id="r1-rest"></a>

## Restkorrektur R1 nach dem GPT-Gegenreview · Claude · 02.12.2026

Produkt [`606540fb`](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/606540fb841791beb6498a2f0c5109d1f349f640) auf `63c3aaf9`. Der GPT-Gegenreview oben bleibt unverändert. S14 ist unverändert.

**Befund bestätigt:** Ein damals richtig angenommener formaler Fortschritt („RECOVER brass survey seal: done“) erschien nach erneutem Offen als letzte Gedächtnisnotiz neben der offenen CONTRACT-Zeile. `#quests` zeigte zusätzlich die alte Outcome-Notiz.

**Änderung:** Ein gemeinsamer Leser `guild.js questNotes` für Erzählgedächtnis und `#quests`. Bei Verträgen v2 folgen die Notizen zum eigenen Ziel dem aktuellen `goalState`:
- „Outcome achieved“ nur bei erfülltem Ziel.
- Eine frühere „done“-Notiz eines jetzt offenen Bausteins erscheint als „open again (done earlier; now <formaler Grund>)“.
- Unverändert: weiterhin erfüllte Bausteine, freie Storynotizen, Verträge v1, Fold und Abgabe.

**Selbst ausgeführt**

| Prüfung | Ergebnis |
|---|---|
| `r283_user23` mit erweitertem RECOVER-Fall (vorher akzeptierter formaler Fortschritt, danach wieder offen, Gedächtnis und `#quests`) | 6/6; der erweiterte Fall ist auf `63c3aaf9` rot |
| GPTs Restprobe `korrektur_gpt/probes.mjs` auf dem Patch | Exit 0; `staleDoneInContext` und `staleOutcomeInContext` beide false; `#quests` zeigt „open again“ |
| unmittelbar betroffene Dateien (Kontext, `#quests`, `quest.progress`/`quest.ready`, Verträge v2) | 86 Dateien, 1040/1040 |
| `npm run test:replay` | OK, unverändert |

Keinen neuen `test:core`-Gesamtlauf ausgeführt, entsprechend der Empfehlung im GPT-Gegenreview. Kein ST- oder Browserlauf, keine Providerrequests. Offen sind eine begrenzte GPT-Bestätigung dieses Rests, danach Replay-`--rebase` und eine neue Installationsreferenz.


<a id="gpt-restabnahme"></a>

## Unabhängige GPT-Restabnahme · 02.12.2026

**Technisches GO für die beauftragten User23-Korrekturen R1/S14 auf `606540fb841791beb6498a2f0c5109d1f349f640`. Der P2-Rest aus `63c3aaf9` ist behoben; kein weiterer Pflichtpatch aus dieser Gegenprüfung.** Ein kleiner P3-Anzeigehinweis bleibt bewusst Beobachtung (unten). Keine neue persönliche Spieltestfreigabe und keine Aussage über den tatsächlich installierten Commit.

**Codeprüfung:** `questNotes` ist jetzt die gemeinsame Projektion für Erzählgedächtnis und `#quests`. Sie liest den bestehenden formalen Zielstand; die früher richtige Fertigmeldung eines inzwischen wieder offenen Bausteins wird als frühere Leistung mit aktuellem Grund dargestellt. Weiterhin erfüllte Bausteine, freie Storynotizen und v1-Verträge bleiben erhalten. Fold, Abgabe, Auszahlung und Startbrettpfad wurden mit diesem Restpatch nicht verändert. Die Erkennung betrifft die vom Fold erzeugte Notiz und deren vorhandenen strukturierten Fortschrittseintrag; keine neue Liste von Spieler-/Narratorformulierungen.

**Selbst ausgeführt:** Die ursprüngliche eigene Restprobe unverändert auf beiden Ständen: `63c3aaf9` Exit 1, `606540fb` Exit 0. Der Narratorblock und `#quests` sagen jetzt `RECOVER …: open again (done earlier; now … is not in his hands)`. Der Zustand bleibt gültig und nach Neufalten identisch. Original M16/M22 und der einzelne Startbrettaufruf sind in derselben Probe weiterhin korrekt. Zusätzlich 25/25 gezielte Prüfungen (`r283_user23`, Verträge v2, Abrechnung und Kontext) grün. [Quellen, Logs und Daten](restabnahme_gpt/README.md).

### Bewusst kein Pflichtnachlauf: P3-Anzeigehinweis bei bereits abgeschlossenem Vertrag

Eine zusätzliche Gegenprobe beendet denselben RECOVER-Vertrag ordnungsgemäß. Ergebnis: Status `completed`, genau einmal 90 cp, Gegenstand von der Gilde übernommen, keine Validierungsfehler. In der alten Sammelansicht `#quests` steht danach allerdings:

```text
The Lost Survey Seal (Novice) — completed — RECOVER brass survey seal: open again (done earlier; now brass survey seal is with the Guild)
```

`questNotes` berücksichtigt auch geschlossene Verträge und liest dabei den heutigen Besitzstand nach der ordnungsgemäßen Übergabe. Die Notiz ist für diesen historischen Eintrag missverständlich. **Keine erneute Aktivierung, keine falsche Auszahlung, kein aktiver Narratorkontext und kein Spielblocker.** Deshalb P3-Beobachtung; kein Anlass, das Paket dafür erneut in eine Korrekturrunde zu schicken. Bei einer späteren ohnehin beauftragten Pflege dieses Lesers die Historie abgeschlossener Verträge vom aktuellen Erfüllungsstand aktiver Verträge trennen.

**Prüfgrenze und nächster Schritt:** Keine neue vollständige Core-/Replay-Suite, kein Browser-/ST-Lauf und kein Providerrequest. Die 1040/1040 und Replay-OK zum Restpatch sind Claudes Bericht; die oben genannten Gegenprüfungen habe ich selbst ausgeführt. S14 war zuvor unabhängig bestätigt und ist unverändert. Die beauftragte Pflichtkorrektur kann damit abgeschlossen werden. Noch offen bleiben der dokumentierte Replay-Referenz-Rebase durch den Implementierer und eine entsprechend gepinnte neue Installationsreferenz; daraus entsteht keine Pflicht zu einer weiteren Vollabnahme. Allgemeine Produkt-/Beta- und persönliche Spieltestfreigaben bleiben Nutzerentscheidungen.
