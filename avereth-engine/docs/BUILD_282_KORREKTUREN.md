# Build .282 – konsolidierter Korrekturpatch nach .281 (Paketprotokoll)

**Grundlage:** [Patchplan .282](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/9f26d71ceaa4e6f40bdfc32c65aa183c67248609/recherche/AVERETH_282_KONSOLIDIERTER_RESTABGLEICH_UND_PATCHPLAN.md) einschließlich §9 (E1-B, E2-A, E3-C, GPT-282-01–04; ENT-369–384). Ausgangsprodukt .281 `8d49ec3a`, Entwicklungsbranch vor Beginn `6fcf20f6`. „Rot“ heißt: der neue Test schlägt auf einer Kopie von `8d49ec3a` fehl; „Grün“: er läuft auf dem Paketcommit durch.

**Basismessung vor Beginn:** Node-Suite auf `6fcf20f6` 4214/4215; der eine Fehler ist eine Zeitmessung (`cmd.interpreted.ms` 1 statt 0) in `r281_hint_slot.test.js` „2F switch“ – ein Testwerkzeugfehler, kein Produktfehler (wird mit K12 im Test normalisiert).

---

## K1 – Event-/Fold-Integrität und Revisionssicherheit

**Ausgangsursache.** Der Fold prüfte einige Vorzustände (Münze, XP, laufender Kampf bei `encounter.updated`, freie Punkte), aber nicht alle Voraussetzungen einer Buchung. `quest.created` ersetzte einen bestehenden Vertrag vollständig (nur mit Auditzeile); `dungeon.cleared` schrieb Gutschriften auch für nicht stehende Instanzen und Wiederholungen; `sinceTaken` ordnete nur nach Turn/Minute.

**Änderungen.**
- `v4/domain.js quest.created`: Eine Wiederholung ersetzt den bestehenden Vertrag nicht mehr (Bedingungen, Fortschritt, Anker, `clear_credit` bleiben); Auditzeile „kept“. Kein Fold-Stopp (ENT-340), Prüfer lehnt weiter ab, freie ID-Vergabe unverändert.
- `v4/living.js dungeon.cleared`: Nur die erste gültige Räumung der stehenden Instanz setzt `cleared` und schreibt Gutschriften; erworbene Gutschriften bleiben.
- `host.js absoluteMismatch` (nur Lesevergleich am Vorzustand): `encounter.ended` mit laufender Kampf-ID; `quest.status.from` (gleicher Status bleibt harmlos); `guild.promoted` mit Mitgliedschaft, Ausgangsrang und – neu aufgezeichnet – `need` (Zahl der vollen Verträge des Rangs); `level.up` mit neu aufgezeichneter Schwelle `need` (Level-Folge und XP); `growth.bound` und `skill.learned` (neu mit `goal`) nur mit der gebundenen Handbuch-/Steinquelle in seiner Hand; `stat.assigned` des Spielers nie in laufendem oder beginnendem Kampf. Ältere Formen ohne die neuen Felder werden wie bisher gelesen.
- `state.js`/`v4/domain.js`: Fold-Index `marks` (kein eigenes Event): Aktivierung eines Vertrags (`history[].mark`) und Ende eines Individuums im Kampf (Tod, Flucht, Kapitulation: `end_marks`). `living.js sinceTaken` ordnet danach; ein Ende ohne Marke zählt nicht; Verträge ohne Marke wie bisher.
- E1-02: Hostprobe – das Editieren einer alten Spielernachricht über den Edit-Handler (`onEditedV4`) nimmt ihren Record aus dem Fold. Auf den Produktpfaden nicht als Fehler erreichbar; keine zusätzliche Erkennung (Beobachtungspunkt: Bearbeitung außerhalb der Erweiterung).

**Befunde erledigt:** GPT-281-E1-01, E1-03, E3-01, E3-05 (C.1), E7-04/05, Etappe-1 T6-Grenze `guild.promoted`; E1-02 als nicht erreichbar dokumentiert (BP).

**Rot/Grün.** `tests/v4/r282_k1.test.js` (6 Tests): auf `8d49ec3a` 5 rot (1–5), Probe 6 grün; auf dem Paketstand 6/6 grün.

**Angepasste Tests (begründet).** `r281_f0` (Wiederholung ersetzt nicht mehr); `fix157_ui_qol`, `patch_batch3_guild_purchase` (eine neue Räumung ist die der erneuerten Ebene, nicht ein `cycle+1`-Event auf der alten geräumten Instanz); `patch81` (Vorbedingung „Vertrag unter 8.1 gebucht“ ergänzt die eigene Buchung statt ein zweites `quest.created`); `patch8_lib.hero` (Stärkung mitten im Kampf setzt den Bogen direkt statt `stat.assigned` im Kampf).

**Schutzfälle.** Betroffene Dateien (102 Testdateien mit Gilde, Räumung, Partyarbeit, Lernen, Level, Prüfer) grün bis auf die Replay-Fingerabdrücke (neue Felder `need`/`goal`; Einordnung in der Abschlussabnahme).

**Grenzen.** Historische Records ohne `need`/`goal` werden wie bisher gelesen. Kein Vollscan je Zug, kein F12-Vorgriff.
