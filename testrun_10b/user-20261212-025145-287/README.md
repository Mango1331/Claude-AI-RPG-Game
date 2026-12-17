# User28 – N10.1 (beendeter persönlicher Verlauf)

Glassmere / Mage, Seed 60954234, Beginn 12.12.2026 02:51:45, Produktreferenz `d257bf64`, lokaler Installations-SHA unbekannt. Zwischenstopp nach M156; Nutzer startet danach eine neue Kampagne, keine Fortsetzung dieses Saves.

| Stand | Kennzahlen | Quellen |
|---|---|---|
| 01, M0–M96 | 48 Eingaben, 43 turn.begun, 2 Questabschlüsse, 4 Kämpfe | [GPT-/Claude-Review 01](REVIEW.md) · [Originalfeedback 01](originals/feedback.txt) |
| 02, M97–M156 | kumulativ 78 Eingaben, 69 turn.begun, Level 10, 7 Kämpfe, 3 Questabschlüsse, 178 Gold | [GPT-/Claude-Review 02](REVIEW_02.md) · [Originalfeedback 02](originals/feedback_02.txt) |

## Claude-Gegenreview und Originalimport – 12.12.2026

Beide Zwischenreviews gegen vollständige Originale und Produktcode statisch gegengeprüft. GPT-Gegenprüfung der Claude-Ergänzungen in der Zusammenarbeit angenommen mit Präzisierungen (keine zusätzlichen Modell-Reparaturaufrufe, keine Namenszuordnung allein). Hauptbefund U28-15: alte Beute-ID beim Käufer statt neuer ausgewählter ID; daneben U28-03/17/02 und U28-08/24. Der Nutzer hat diese fünf Korrekturen beauftragt; aktueller Entwicklungsstand ausschließlich in [03](../../03_AKTUELLER_PROJEKTSTAND.md). Keine automatische Spielfreigabe.

## Gezielte Korrekturen – 12.12.2026

Die fünf beauftragten Korrekturen U28-15, U28-03, U28-17, U28-02 und U28-08/24 sind im Experiment umgesetzt: Endstand [`e8f4cf8c`](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/e8f4cf8c319db1d9e04684b99497808b8bd0f57b) auf N10.1 `d257bf64`.

Prüfungen:
- gezielte Rot-/Grüntests mit echten User28-Daten;
- betroffene Regressionen;
- Schnelllauf-Replays geprüft und angenommen;
- vollständige Korpora gegen den Ausgangsstand analysiert (117 geänderte Batch-Datensätze, nur U28-03 und U28-15), aber weiter offen;
- isolierte ST-Prüfung: `trade_hud` 46/46, `hud_matrix` 98/98, `campaign_current` 72/72.

[Umsetzungs- und Abnahmebericht](UMSETZUNG_KORREKTUREN.md). Es ist ein Implementiererbericht: Der GPT-Gegenreview ist abgeschlossen (statische Prüfung aller fünf Diffs, relevanter Mechanik, Tests und Replay-Annahmen; keine eigenen Node-/Browser-/Modellläufe). Angenommen, GO-Empfehlung für neuen persönlichen Entwicklungsspieltest; Nutzer entscheidet sich für User29. Kleine HUD-Textanmerkung U28-02-R1 [für den nächsten Patch vorgemerkt](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/cedc7aef047655cba55b608a4596893874ba9ac7/testrun_10b/user29-vorbereitung/PATCH_VORMERKUNG.md). Keine Versionsanhebung, nachgewiesene Installation oder reguläre Produktfreigabe.

Die kumulativen Originale M0–M156 sind archiviert:
- [chat_02.jsonl](originals/chat_02.jsonl), byteidentisch
- [events_02.json](originals/events_02.json), byteidentisch
- [st_log_02.txt](originals/st_log_02.txt), UTF-8/LF, ein Benutzerpfad redigiert

[Quellenmanifest und Prüfsummen](manifest.json). Snapshot 01 ist inhaltlich enthalten (ST-Log als Byte-Präfix nach dokumentierter Transformation), nicht separat zu zählen. Neue Feedbackdateien nur mit neuen Befunden ergänzen; ursprüngliche Feedbacks und Reviews nicht überschreiben.
