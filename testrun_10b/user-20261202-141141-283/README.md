# User23 · .283 · Ashbridge / Boundary Stone / Mossback Warrens

Vier Nutzeruploads vom 02.12.2026. Chat M0–M44 (45 Nachrichten plus Metadaten), 41 Eventrecords mit 335 Events. Eventexport und aktive Chatrecords stimmen überein. Seed 1729107970. Der letzte ausgewählte Snapshot endet mit Alarics Tod.

**Build belegt: 4.3.0-c.6.6.283.** Angeleitete Referenz und aktueller Entwicklungs-HEAD: `8e94fc35`. Der tatsächlich installierte Git-Commit ist aus diesen Quellen nicht eindeutig feststellbar. Der neue OR282-Bewegungstext ist im Chat belegt. ST 1.19.1 (release 82b64a45c), Node 24.19.0, Modell GLM-5.3-Flash.

Originale: [Chat](originals/chat.jsonl), [Events](originals/events.json), [spontanes Feedback](originals/feedback.txt), [ST-Log, gzip](originals/st_log_01.txt.gz). [Quellenmanifest und SHA256](manifest.json). Chat, Events und Feedback sind bytegleich. Im Log wurde ein Windows-Benutzerordner einmal durch `[REDACTED]` ersetzt. Der Log wird danach verlustfrei als gzip gespeichert; UTF-16LE/BOM und Zeilenenden bleiben beim Entpacken erhalten. Originalhash, redigierter entpackter Hash und komprimierter Archivhash sind getrennt dokumentiert.

**Prüfstatus:** unabhängiger [GPT-Runreview](REVIEW.md) abgeschlossen, [spontanes Feedback und Ideen](USER_FEEDBACK_REVIEW.md) getrennt, [Performance](PERFORMANCE.md) und [eigene Gegenproben](analysis/README.md) erhalten. Ein bestätigter P2-Befund: READY-Systemzeile liest nicht den formalen D1a-Zielstand. Kein Produktpatch durch diesen Upload. [Claude-Gegenreview](CODEX_GEGENREVIEW.md) abgeschlossen: R1 bestätigt und im Umfang erweitert (auch Erzählgedächtnis, fehlende Erzählerkorrektur, formale READY-Meldung). Performance bestätigt: bis zur nächsten möglichen Eingabe im Mittel 58 s, 7/19 über 60 s; die Extraktion sperrt die Eingabe und macht 42 % davon aus. Vermeidbare zweite Brettanfrage beim Startbrett als Nutzerentscheidung. [Eigene Proben](gegenreview/README.md). Danach gemeinsame Patchentscheidung nach 01. Die Uploads zählen als eine Kampagne.


**Abgleich abgeschlossen:** [GPT-Prüfung der Claude-Gegenreview, §7](CODEX_GEGENREVIEW.md#gpt-abgleich). Claudes Proben selbst identisch reproduziert; zusätzlicher Test bestätigt die fehlende READY-Zeile bei formaler Erfüllung ohne Story-Meldung. Aktualisierte Fassung d4bf3b07 berücksichtigt: ungefähr 58 s bis zur nächsten möglichen Eingabe einschließlich sperrender Extraktion. Performance- und Feedbackdatei präzisiert; Prompt-/Speicherbeleg und Providerhypothese eingegrenzt. Empfehlung: R1 und optional vorhandener Startbrett-Ersatz vor Reparatur; gemeinsame Patchentscheidung weiterhin offen.

**Korrektur umgesetzt:** [R1 (konsistentes READY) und S14 (Startbrett ohne vermeidbare Reparatur)](KORREKTUR_R1_S14.md), Produkt `63c3aaf9`; Reviews und Originale unverändert. Begrenzter GPT-Gegenreview ausstehend.


**GPT-Gegenreview der Implementierung abgeschlossen:** [Teilabnahme zu `63c3aaf9`](KORREKTUR_R1_S14.md#gpt-gegenreview). S14 und der User23-Originalfall bestätigt, 38 gezielte Tests grün. Ein belegter P2-Rest derselben R1-Ursache: nach erneutem Offen erscheint früherer formaler Fortschritt noch als aktuell `done` im Narratorgedächtnis. Kein Gesamt-GO und keine neue Installationsreferenz. [Eigene Belege](korrektur_gpt/README.md).

**R1-Rest korrigiert:** [Restkorrektur](KORREKTUR_R1_S14.md#r1-rest), Produkt `606540fb`. Notizen eines Vertrags v2 folgen im Erzählgedächtnis und in `#quests` dem aktuellen Zielstand. GPTs Restprobe Exit 0. Begrenzte GPT-Bestätigung ausstehend.


**GPT-Restabnahme abgeschlossen:** [Technisches GO für R1/S14 auf `606540fb`](KORREKTUR_R1_S14.md#gpt-restabnahme). Ursprüngliche eigene Restprobe unverändert Rot auf `63c3aaf9`, Grün auf `606540fb`; 25 gezielte Prüfungen grün. Kein weiterer Pflichtpatch. Missverständliche Fortschrittsnotiz im historischen `#quests`-Eintrag eines bereits korrekt abgeschlossenen Vertrags bleibt P3-Beobachtung. [Belege](restabnahme_gpt/README.md). Replay-Referenz-Rebase und neue Installationsreferenz noch offen; keine automatische persönliche Spieltestfreigabe.
