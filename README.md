# Avereth Engine

**Aktueller Einstieg:** [Projektstand und nächste Entscheidung](03_AKTUELLER_PROJEKTSTAND.md). Die [Startnachricht für einen neuen GPT-Chat](#einstieg-eines-neuen-gpt-chats) steht unten zum Kopieren bereit. Den tatsächlichen Arbeitsstand immer anhand der Remote-HEADs bestätigen. Für den Einstieg nur 03 und den GPT-Kurzeinstieg in 01 lesen; die übrigen Links sind Nachschlagewerke.

**[Ausrüstungsforschung abgeschlossen](recherche/AVERETH_AUSRUESTUNGSFORSCHUNG/08_GEGENREVIEW_UND_ENTSCHEIDUNGEN.md)** · ENT-495–498 · Designrichtung freigegeben. Zwei Fachpläne und gemeinsame Schnittstellenabstimmung mit Kampf und Handel: [aktueller Stand in 03](03_AKTUELLER_PROJEKTSTAND.md). Keine Produktbeauftragung.

**17.12.2026 · A0 Handel Stufen 0–2 auf .303 · [`e9929a83`](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/e9929a83)** · [Handelsfachplan 11](recherche/AVERETH_HANDELSARCHITEKTUR/11_FACHPLAN_IMPLEMENTIERUNG.md) in den Stufen 0–2 umgesetzt (HF1–HF7 jeweils A, sieben GPT-Korrekturen): eine Kasse, Warenklasse und Eigentum am Objekt, bindender Engine-Preis für geregelte Ware mit Preisschild und Knopf, Ankauf zur Engine-Zeile für jeden Käufer, `ample` statt Nachschub, Klickhandel als Systemaktion mit lokaler Quittung, abgelehnte Zahlungen schließen ihre Karte. OpenRouter-Vergleich mit 433 Aufrufen für 0,29 USD: Stufe 3 nach HF6-A nicht umgesetzt (ENT-504–506). Abnahme ohne neue Fehlschläge gegenüber .303. Offen: 97 Replay-Annahmen und die Richtpreise zur Balancing-Durchsicht. Neue Kampagne (Deltas `delta-2.4-trade`). [Umsetzung](recherche/AVERETH_HANDELSARCHITEKTUR/12_UMSETZUNG_STUFEN_0_2.md) · [Vergleich](recherche/AVERETH_HANDELSARCHITEKTUR/13_OPENROUTER_VERGLEICH.md) · [Abnahme und Vorlagen](recherche/AVERETH_HANDELSARCHITEKTUR/14_ABSCHLUSSABNAHME.md).

**17.12.2026 · A0 .303 · [`91cd56d1`](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/91cd56d1)** · Kampfregie aus dem [Fachplan 12](recherche/AVERETH_HYBRIDE_KAMPFARCHITEKTUR/12_FACHPLAN_IMPLEMENTIERUNG.md) integriert (N1, N2 a, sechs GPT-Korrekturen): Standard `adaptive`, Kommentar höchstens 15 s, Kampfzeit in allen Modi, Beuteschutz auch für verbrauchte oder verkaufte Gaben, Rückfall per Revision. Abnahme ohne neue Fehlschläge gegenüber .302; Replay-Abweichungen nur E16/E22; nach N3 a sind die 186 Batch-Fälle mit Fingerabdruck angenommen, Modern bleibt unverändert. [Integration .303](recherche/AVERETH_HYBRIDE_KAMPFARCHITEKTUR/13_INTEGRATION_303.md) · [ST-Einstellungen für den persönlichen Test](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/experiment/211-openrouter-helper-single-runner/avereth-engine/docs/BUILD_303_KAMPFREGIE.md).

**16.12.2026 · A0 .302 · [`8a79798b`](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/8a79798b)** · Auf .301 nur zwei Übernahmen aus der abgeschlossenen [Kontext- und Modellforschung](recherche/AVERETH_KONTEXT_MODELLARCHITEKTUR/07_FORTSETZUNG.md): Narrator-Streaming in den drei Presets und ein Erinnerungsfilter, der bedeutungslose Wegbefehle nicht mehr als Erinnerung an den Erzähler gibt. Gezielte Kontext- und Streaming-Schutztests grün, keine Modellaufrufe. [ST-Einstellungen für den persönlichen Test](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/experiment/211-openrouter-helper-single-runner/avereth-engine/docs/BUILD_302_STREAMING_ERINNERUNG.md). GLM-5.3-Flash `low` bleibt für alle Rollen Standard.

**16.12.2026 · A0 .301 · [`c5ba68ec9`](recherche/AVERETH_LEBENDIGE_SPIELBUEHNE/INTEGRATION_301.md)** · Spielbühne, Animationen, Reise-Navi und Atlas II/III mit Technik und Questgenerierung aus .300 integriert. 173 gezielte Tests und 14 isolierte SillyTavern-Prüfungen bestanden. GPT-Gegenreview der Integration und persönliche Spielfreigabe stehen aus.

**Vorgeschichte · A0 .298 · `6a32b6ca`** · [Questkorrekturen Q07/Q08](recherche/AVERETH_QUESTFORSCHUNG/14_REVIEW_298.md) · [Vorbereitung II-B](recherche/AVERETH_TESTKONSOLIDIERUNG/11_VORBEREITUNG_II_B.md) · [Pilotvorschlag](recherche/AVERETH_TESTKONSOLIDIERUNG/12_PILOTPLAN_II_B.md). Keine Kosten-, Spieltest- oder Installationsfreigabe.

**Bisheriges Paket · Lebendige Welt .295 mit Feinschliff I** · [Übernahme und Prüfungen](recherche/AVERETH_LEBENDIGE_WELT/06_UMSETZUNG.md) · [Update bestehender Chats](recherche/AVERETH_LEBENDIGE_WELT/INSTALLATION.md) · [SillyTavern-Paket `c7958ede`](recherche/AVERETH_LEBENDIGE_WELT/Avereth-295-ST.zip)

**Feinschliff I .294** · [Bestandsprüfung, Bilder und Update](recherche/AVERETH_FEINSCHLIFF_I/README.md) · [SillyTavern-Paket `3c8da461`](recherche/AVERETH_FEINSCHLIFF_I/Avereth-294-ST.zip) · [Heldenatelier, Atlas und Handel](recherche/AVERETH_WERKSTATT_CHARAKTER/UEBERNAHME.md)

**[Medien- und Sichtungsindex](recherche/MEDIENINDEX.md)** · Karten, Filme, Animationen, UI-Studien und historische Pakete an einem Einstiegspunkt.

**Archiv der ersten UI-Phase · 15.12.2026.** [IV Plus, Filme, Gesten und ST-Pakete im Medienindex](recherche/MEDIENINDEX.md#spielbühne-animationen-gesten-und-atlas-reisen).

| Zweck | Maßgebliche Quelle |
|---|---|
| Was ist der aktuelle Entwicklungsstand? | [03 · Meilensteinstand](03_AKTUELLER_PROJEKTSTAND.md) |
| Wo wird gearbeitet und was darf gemergt werden? | [01 · Arbeitsweise](01_ARBEITSWEISE_GPT_CODEX.md) · [05 · Branch-/Archivplan](05_BRANCH_HISTORIE_UND_ARCHIVBEWERTUNG.md) |
| Welche Prüfung gehört zu welcher Änderung? | [01 · Abnahmestrategie](01_ARBEITSWEISE_GPT_CODEX.md#abnahmestrategie) · Testprofile `avereth-engine/docs/TESTS.md` am Entwicklungsbranch |
| Verbindliche Spielregeln und aktuelle Entwicklungsentscheidungen | [02 · Design-Kanon](02_DESIGN_KANON.md) |
| Forschungsberichte, Gegenreviews und technische Abnahmen | [Forschungsindex](recherche/README.md) · [06 · Etappen](06_PATCH10B_MASTERPLAN_UND_REVIEWS.md) · [Fachplanarchiv](patch_plans_10b/README.md) |
| Echte persönliche und automatisierte Runs | [Aktuelle Testbasis](testrun_10b/README.md) · [Runarchiv](testrun_10b/archiv/README.md) · [Messungen](testrun_10b/durchschnittsmessungen/README.md) |
| Ideen, Umsetzungs- und Entscheidungsstand, spätere Features | [Ideen- und Entscheidungsregister](ideenregister/REGISTER.md) (Quelle `ideenregister/register.json`) · [04 · Übersicht](04_IDEENKATALOG_REVIEWS_UND_PATCHPLAN.md) · [07 · Roadmap](07_ROADMAP_NACH_10B_ENTWURF.md) |
| Historische Originale ohne aktuelle Funktion | [archiv/](archiv/ursprung_v1/README.md) (Ursprungspakete v1.23/v1.24, frühe Chatexporte, Verweise auf entfernte Altbestände) |

**Aufbau von `main`:** `01`–`07` im Wurzelverzeichnis sind die aktive Arbeitsgrundlage. Dazu kommen `ideenregister/` (Register), `recherche/` (Forschung, Reviews, Abnahmen), `testrun_10b/` (Originale der Spieltests), `patch_plans_10b/` (Fachplanarchiv mit Verweisen auf ältere und abgeschlossene neuere Pläne; Originalpfade erhalten), `archiv/` und `tools/maintenance/` (Branchbereinigung, Import der Helfer-ZIPs). Produktcode liegt auf den Entwicklungs- und Experimentbranches, nicht auf main.

## Einstieg eines neuen GPT-Chats

Die folgende kurze Nachricht in einen **neuen GPT-Chat im Projekt RPG Engine** kopieren. Sie funktioniert ohne zusätzliche Angaben: Der neue Chat ermittelt seinen Übergabestand selbst. Nur wenn vorhanden, die letzte Claude-/Codex-Nachricht, einen konkreten Auftrag oder neue Spieltestdateien darunter ergänzen. Keine Buildnummern oder temporären Kontingentangaben in der allgemeinen Startnachricht pflegen.

```text
Du übernimmst den bisherigen GPT-Chat im Projekt RPG Engine / Avereth. Repository: https://github.com/Mango1331/Claude-AI-RPG-Game. Ich möchte bisherige Entscheidungen nicht erneut erklären müssen.

1. Lies auf main zuerst 03_AKTUELLER_PROJEKTSTAND.md und ausschließlich den Abschnitt „GPT-Kurzeinstieg“ am Anfang von 01_ARBEITSWEISE_GPT_CODEX.md (erste 25 Zeilen genügen). Alle übrigen Regeln von 01 gelten; lies sie erst bei entsprechendem Auftrag.
2. Prüfe live die Remote-HEADs von main und den in 03 genannten aktiven Arbeitsbranches. Vergleiche jüngste Commitüberschriften/Dateipfade mit dem Snapshot; öffne nur relevante neuere Belege. Prüfe Produkt-/Vertragsrevisionen gezielt, wenn neue Produktänderungen oder ein konkreter Review es erfordern. Unterscheide Entwicklungs-HEAD, technische Abnahme, GPT-GO, persönliche Freigabe und tatsächliche Installation.
3. Ergänze nur den für die laufende Arbeit nötigen jüngsten Gesprächs-, Auftrags- und Usertestkontext. Neueste ausdrückliche Nutzerentscheidungen sind maßgeblich; fehlende oder lokale Quellen nicht erraten.
4. 02_DESIGN_KANON.md und ideenregister/register.json bleiben verbindliche Fachquellen; 06, 07 sowie Forschungs- und Runindex sind Wegweiser. Keine vollständigen Abrufe oder historische Neuinventur beim Einstieg. Lies gezielt bei konkreten Folgefragen nach. Keine Produktänderung oder Freigabe durch die Übernahme.
5. Gib mir eine kurze Übergabe zu aktuellem Stand, aktiven Arbeiten, letzten Entscheidungen, offenen Freigaben und Unbekannten (maximal etwa 10 Stichpunkte). Danach direkt weiterarbeiten, wenn ich einen Auftrag oder Usertestdateien beigefügt habe.
```

**Optionale Ergänzung unterhalb der Startnachricht:** ein konkreter neuer Auftrag, die jüngste Claude-/Codex-Abschlussmeldung, neue Usertestdateien oder ein Hinweis auf eine besonders relevante frühere Unterhaltung. Keine obligatorischen Platzhalter.

Für Details und spätere Änderungen der Arbeitsweise ist [01 · Arbeitsweise](01_ARBEITSWEISE_GPT_CODEX.md) maßgeblich; der [Projektstand](03_AKTUELLER_PROJEKTSTAND.md) bleibt die zentrale Übergabedatei. Der GPT-Einstieg ist keine Implementierungsfreigabe.
