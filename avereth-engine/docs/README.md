# Engine-Dokumentation

| Datei | Inhalt |
|---|---|
| [BUILD_308_NACHTFALTER.md](BUILD_308_NACHTFALTER.md) | Build .308 mit Nachtfalter. Änderungen und Installation ab .305. |
| [KORREKTUR_307_G1_G2_G4.md](KORREKTUR_307_G1_G2_G4.md) | Korrekturen aus den Naturtests .305/.307k: aufgabengerechte Questvergütung (G1), HUD-Annäherung vor dem Kampf (G2), Revisionsstempel ohne Zeitdiagnose (G4), kein Anteil für Auftragspersonen (N1), Siegfenster über dem Kampfbrett (N2). In A0 seit .311. |
| [BUILD_307_BUEHNE.md](BUILD_307_BUEHNE.md) | Build .307 mit überarbeiteter Kampfbühne, Reiseübergang und PP-Fortschritt. Umstieg ab .305. |
| [BUILD_306_ATLAS_IV.md](BUILD_306_ATLAS_IV.md) | Build .306 mit gemeinsamem Atlas, öffentlichen Stadtvierteln und Reiseplanung. Umstieg ab .305. |
| [BUILD_304_HANDEL.md](BUILD_304_HANDEL.md) | Build .304: Handelsstufen 0–3 (ein Angebotsbuch, Planner-Vertrag cmd-2.0, Zustimmung Z1–Z6 ohne Wortlisten, R5, HF4-A), GPT-HU-01–06, Richtpreise, ST-Einstellungen für den persönlichen Test |
| [BUILD_303_KAMPFREGIE.md](BUILD_303_KAMPFREGIE.md) | Build .303: Kampfregie mit drei Stimmen (Standard Adaptiv), Kommentar mit 15-s-Grenze, Kampfzeit in allen Modi, Beuteschutz, ST-Einstellungen für den persönlichen Test |
| [BUILD_302_STREAMING_ERINNERUNG.md](BUILD_302_STREAMING_ERINNERUNG.md) | Build .302: Narrator-Streaming in den Presets, Erinnerungsfilter für Wegbefehle, ST-Einstellungen für den persönlichen Test |
| [BUILD_284_SPEICHERFORM.md](BUILD_284_SPEICHERFORM.md) | Kompakte Kampagnenanzeigen, Rückleseprüfung, Browserprobe und Messung |
| [TESTS.md](TESTS.md) | Testprofile, Replay-Referenz, Hostintegration: welche Befehle es gibt |
| [ARCH5_ABNAHME.json](ARCH5_ABNAHME.json) | Experiment Architekturtransformation: Abnahmebelege von Paket 5 (Referenzen, Prüfkommandos, Ergebnisse, Gegenproben, Rückbau, Kontextmessung, Zielwerte, Risiken), maschinenlesbar |
| [ST_SMOKE_ISOLATED.md](ST_SMOKE_ISOLATED.md) | isolierte SillyTavern-Sandbox mit Mockprovider |
| [LIVE_RUNNER.md](LIVE_RUNNER.md) | natürliche Läufe gegen einen echten Provider; nur nach ausdrücklicher Freigabe |
| [BUILD_283_IMM.md](BUILD_283_IMM.md) | Paketprotokoll des aktuellen Builds .283 (Fachplan IMM, M0–M6) |
| [BUILD_283_USER23_KORREKTUREN.md](BUILD_283_USER23_KORREKTUREN.md) · [BUILD_283_USER24_KORREKTUREN.md](BUILD_283_USER24_KORREKTUREN.md) | Korrekturpakete auf .283: READY und Startbrett (User23); lokale Händlersuche und Handels-HUD (User24) |
| [ATMOSPHAERE_MEDIEN.md](ATMOSPHAERE_MEDIEN.md) | Hintergründe, Musik, Umgebungsgeräusche: Medienpaket installieren (Windows), Bedienung, Grenzen |
| [BUILD_282_KORREKTUREN.md](BUILD_282_KORREKTUREN.md) | Paketprotokoll des Builds .282 |
| [DATENMODELL.md](DATENMODELL.md) | Ereignisse, Zustand, Fold |
| [LOREBOOK.md](LOREBOOK.md) | Weltlore als SillyTavern-Lorebook |
| [HUD_STYLE.md](HUD_STYLE.md) | Regeln für die HUD-Bedienelemente |

Verbindliche Produktregeln, aktueller Projektstand, Arbeitsweise und das Ideen- und Entscheidungsregister liegen auf `main`. Der Code ist die Quelle des Ist-Stands.

## Historische Engine-Dokumente

Am 02.12.2026 (Repository-Konsolidierung) wurden 234 historische Dokumente aus dem aktiven Bestand entfernt. Dazu gehören Patch- und Build-Protokolle seit Testrun-v1, Architekturpläne V3/V4/Gen 3.5/Prototyp C, Balance- und P0-Berichte, das Etappenprotokoll .281 mit `build281/` und `ABSCHLUSSBERICHT.md`. Sie liegen unverändert am Commit [`920d1d7b`](https://github.com/Mango1331/Claude-AI-RPG-Game/tree/920d1d7b8e4e5bcf0927bbdf91431c52473b4310/avereth-engine/docs). Kommentare im Code, die `docs/<NAME>.md` nennen, meinen dieses Archiv. Die Liste steht im Inventar des Konsolidierungsberichts auf `main`.
