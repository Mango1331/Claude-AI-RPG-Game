# Build .283 – User23-Korrekturen: konsistentes READY und Startbrett ohne vermeidbare Reparatur

Auftrag nach GPT-Runreview, Claude-Gegenreview und GPT-Abgleich §7 (main: `testrun_10b/user-20261202-141141-283/`). Basis `8e94fc35` (Remote-HEAD vor Beginn geprüft). Keine Versionsänderung, keine Providerrequests, kein Hostpfad.

## R1 – READY eines Vertrags v2 aus dem formalen Zielstand

**Ursache (bestätigt):** Bei Verträgen v2 lasen Siegel (`guild.js slipMarks`), Aufträge-Tab, `readyText` und die Abgabe den formalen Zielstand (`objectives.js goalState`). Die Story-Fertigmeldung `quest.ready` des Extractors wurde dagegen ungeprüft übernommen:
- als Systemzeile `QUEST READY FOR TURN-IN` (`display.js`);
- als Gedächtnisnotiz „Outcome achieved: …“ (Fold `domain.js`, gelesen von `context.js`);
- ebenso ein `quest.progress … done` zu einem formalen Baustein.

Eine Korrektur an den Erzähler kam nicht. Eine formale Erfüllung ohne `quest.ready` erzeugte keine Systemzeile. User23 M16: Ankunft bei den Parzellen, REACH-Anker am Startort, trotzdem READY.

**Änderung**
- `world.js`:
  - Zielprüfung: Eine Story-Fertigmeldung eines aktiven Vertrags v2 und ein `quest.progress … done`, das ein formales Ziel benennt (`progressKey`), werden mit den übrigen Abrechnungen nach den Ankünften der Antwort gelesen (`latch` zuerst, GPT-D-01). Sie stehen nur, wo `goalState` das Ziel bzw. den Baustein erfüllt.
  - Abweisung: Andernfalls wird die Meldung mit `quest_goal` abgewiesen, und der Erzähler erhält „"<Titel>" is NOT READY for turn-in yet: <formaler Grund>. Do not tell it as done or ready; …“.
  - Unverändert bleiben übriger Story-Fortschritt, Verträge v1 (Story-Bereitschaft mit Zählung, Begleitung, Lieferung, erlaubten Alternativen), Voll- und Teilstufen sowie Abgabe und Abrechnung.
- `display.js`: Die READY-Zeile eines Vertrags v2 folgt dem Siegel. Sie erscheint, wenn `slipMarks` das Siegel auf READY setzt, mit dem Story-Wortlaut, falls einer vorliegt. Damit wird auch eine formale Erfüllung ohne `quest.ready` gemeldet, ebenso READY → OPEN AGAIN → erneut READY. Die Story-`quest.ready` allein erzeugt bei v2 keine Zeile mehr. v1 ist unverändert.
- `context.js`: Das Questgedächtnis eines Vertrags v2 zeigt die Notiz „Outcome achieved“ (`domain.js OUTCOME_NOTE`, der eigene Notizbeginn des Folds) nur, solange `goalState` das Ziel erfüllt. Damit verschwindet sie nach erneutem Offen. Am Fold ändert sich nichts außer der Konstante.
- `journeyReady` geprüft: Es liest `q.ready` nur für Begleit- und Lieferarbeit (`journeyWork`). Ein Vertrag v2 ist das nie (Bausteine REACH, RECOVER, DEFEAT, CLEAR). Kein Umbau; Testannahme in `r283_user23`.

**Grenze:** Keine Migration alter Spielstände. (Der zunächst offengelegte `#quests`-Rest ist mit der Restkorrektur unten behoben.)

## S14 – Startbrett ohne vermeidbare Reparaturanfrage

**Ursache (bestätigt):** Die erste Brettantwort aus User23 (M11) war mit der vorhandenen Einstiegsjagd der Engine (`parseBoard intro`) ein gültiges Brett. `generateBoard` versuchte aber zuerst die begrenzte Reparatur, was eine zweite Generatoranfrage kostete (54,4 s im Originallauf).

**Änderung**
- `guild.js introOnly`: Eine Antwort, deren einzige Ablehnungen die Einstiegsanforderung sind, gilt als „nur Einstiegsanforderung“. Das betrifft die abgelehnte Einzeljagd (`INTRO_HABITAT`) und das Brett ohne Einstiegsjagd (`INTRO_MISSING`, die eigenen Reason-Konstanten).
- `runtime.js generateBoard`: Für die erste Antwort eines Startbretts mit `introOnly` wird die vorhandene Einstiegsjagd sofort genommen, wenn sie das Brett unter allen Prüfungen gültig macht. Habitat, Konflikt, Mindestzahl, Quote und Wissen entscheiden wie bisher.
- Jede andere Ablehnung und ein mit der Engine-Jagd weiterhin unvollständiges Brett behalten Reparatur bzw. Fehlerpfad. Spätere Bretter sind unverändert (Slot-Reparatur).

## Tests und Abnahme

- **`tests/v4/r283_user23.test.js`** (6 Tests) mit `tests/v4/fixtures/user23_originals.json.gz`. Die Fixture enthält die Originalzustände vor M11, M16 und M22 sowie die Originalextraktion und die beiden aufgezeichneten Brettantworten.
  - **Auf `8e94fc35` rot:** M16 (kein READY, Korrektur, keine Gedächtnisnotiz), M22 (READY auch ohne `quest.ready`), RECOVER-Ablauf READY → offen → READY (Story-Meldung im offenen Zustand abgewiesen, Gedächtnis folgt) und das Startbrett mit einem Aufruf.
  - **Schutzfälle, auf beiden Ständen grün:** übriger Fortschritt bleibt, „done“ bei erfülltem Ziel bleibt; eine andere Ablehnung bzw. ein weiterhin zu kurzes Brett behält die Reparatur.
- **`tests/v4/fix159_board.test.js` angepasst:**
  - Der bisherige Fall (alleinige Einstiegsablehnung auf dem Startbrett, dann Slot-Reparatur) erwartet jetzt einen Aufruf mit Engine-Einstiegsjagd, wie beauftragt. Auf `8e94fc35` rot.
  - Die Slot-Reparatur bleibt auf einem späteren Brett geprüft (2 Aufrufe).
  - Der K3-Pfad „Engine-Jagd nach dem letzten Versuch“ bleibt mit einer zuerst anders fehlerhaften Antwort geprüft (2 Aufrufe).
- **Gezielt:** 47 Dateien mit Bereitschafts-, Brett- und v2-Fällen, 565/567. Die zwei Abweichungen waren die beiden `fix159`-Fälle mit dem alten Startbrettverhalten (oben angepasst); danach im `test:core` grün.
- **`npm run test:core`:** 355 Dateien, 3660/3660.
- **`npm run test:replay`:** OK, keine neue Abweichung (Batch 31 und Modern 121 aus OR282 unverändert abgenommen); kein Korpusfall nimmt diese Pfade.
- Kein Hostbezug, daher kein ST-Lauf.
- Die rund 54 s Ersparnis sind eine rechnerische Gegenannahme aus User23, keine neue Laufzeitmessung.

## Restkorrektur nach dem GPT-Gegenreview (R1-Rest, P2)

**Befund (bestätigt):** GPT hat einen Verlauf mit REACH und RECOVER geprüft. Ein Fortschritt `RECOVER …: done` und eine Fertigmeldung wurden zu Recht angenommen, solange das Siegel in seiner Hand war. Nachdem der Gegenstand wieder abgelegt war, filterte `context.js` die Outcome-Notiz heraus. Dadurch rückte die ältere Notiz „RECOVER brass survey seal: done“ als letzte Gedächtnisnotiz nach, obwohl die CONTRACT-Zeile den Baustein als offen zeigte. `#quests` zeigte sogar noch die alte Outcome-Notiz.

**Ursache:** Die Annahmeprüfung verhindert falsches „done“ beim Eingang. Die spätere Darstellung eines damals richtigen Fortschritts las aber nicht den aktuellen Zielstand.

**Änderung:** Ein gemeinsamer Leser `guild.js questNotes` für das Questgedächtnis (`context.js`) und `#quests` (`commands.js`, Liste und Einzelansicht) bei Verträgen v2:
- „Outcome achieved“ erscheint nur, solange `goalState` das Ziel erfüllt.
- Eine Fortschrittsnotiz eines formalen Bausteins mit `done` wird als „<Baustein>: open again (done earlier; now <formaler Grund>)“ gezeigt, wenn der Baustein jetzt offen ist. Erkannt wird sie an der eigenen Notizform `<objective>: <status>` aus `q.progress` und über `progressKey`.
- Die frühere Leistung bleibt als Geschichte erhalten. Weiterhin erfüllte Bausteine, freie Storynotizen und Verträge v1 sind unverändert.
- Kein Fold- oder Abgabeeingriff, keine Satzerkennung.

**Tests**
- RECOVER-Fall in `r283_user23` erweitert: zuvor akzeptierter formaler Fortschritt, danach wieder offen, Gedächtnis und `#quests` ohne „done“ bzw. „Outcome achieved“, „open again“ vorhanden, nach erneuter Erfüllung wieder erledigt.
  - Auf `63c3aaf9` rot, jetzt 6/6.
  - GPTs Restprobe (`korrektur_gpt/probes.mjs`) auf dem Patch: Exit 0, `staleDoneInContext` und `staleOutcomeInContext` beide false.
- Unmittelbar betroffene Dateien (Kontext, `#quests`, `quest.progress`/`quest.ready`, Verträge v2): 86 Dateien, 1040/1040.
- `npm run test:replay`: OK, unverändert. Kein erneuter `test:core`-Gesamtlauf: Die Änderung betrifft nur diese Leser, und ihre Dateien liefen alle mit.
