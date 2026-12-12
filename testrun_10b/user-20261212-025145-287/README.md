# User28 – N10.1 (laufender persönlicher Usertest)

Glassmere / Mage, Seed 60954234, Beginn 12.12.2026 02:51:45, Referenz d257bf64. Zwischenstand 01: M0–M96, 48 Eingaben, 43 erzählerische/Erstellungszüge, zwei Questabschlüsse, vier Kämpfe. **Fortsetzen, kein Neustart und keine Produktänderung.**

- [GPT-Zwischenreview 01 und Nutzerfeedback](REVIEW.md)
- [Quellenmanifest und Importstatus](manifest.json)

[Originales Nutzerfeedback 01](originals/feedback.txt) ist byteidentisch auf main gesichert. Chat, Events und ST-Log sind vollständig geprüft, ihr Originalimport steht noch aus. Importpaket im Chat mit SHA256-verifizierbaren Dateien. Neue Feedbackdateien enthalten nur neu hinzugekommene Befunde und werden separat ergänzt; bisheriges Feedback bleibt erhalten. Neue Zwischenstände in diesem Ordner, kumulative Daten nicht doppelt zählen. Kein abschließender Review.

## Zwischenstand 02 – 12.12.2026

M97–156, kumulativ 78 Eingaben, Level 10, 3 Questabschlüsse, 178 Gold. Jagd ohne Würfel direkt belegt. Zwischenstopp wegen fehlerhafter IDs beim erneuten Verkauf von Wolfsbeute. [GPT-Zwischenreview 02](REVIEW_02.md) · [Originalfeedback 02](originals/feedback_02.txt). Beide Feedbackabschnitte auf main, drei kumulative Originalexporte für späteren Claude-Import. Kein neuer Run, keine Produktänderung.

## Claude-Gegenreview und Originalimport – 12.12.2026

Unabhängige Gegenprüfung beider Zwischenstände gegen die vollständigen Originalexporte, die Originalfeedbacks und den Produktcode `d257bf64` (statisch): [Gegenreview 01](REVIEW.md#claude-gegenreview-zu-zwischenreview-01-12122026) · [Gegenreview 02](REVIEW_02.md#claude-gegenreview-zu-zwischenreview-02-12122026). Hauptbefund U28-15 ist im Code begründet: Im Extractor-Katalog stehen zwei gleichnamige Objekte, die offene Verkaufsentscheidung trägt keine ID, und der Reparaturpfad greift bei fremdem Besitz nicht. Das ist systematisch bei wiederholtem Verkauf derselben Beuteart an denselben Käufer; P1-Kandidat. Weitere Codeursache: U28-03 (neue Kreaturen ohne Band, kein HUD-Kampfeinstieg).

Die kumulativen Originale M0–M156 sind jetzt archiviert:
- [chat_02.jsonl](originals/chat_02.jsonl), byteidentisch
- [events_02.json](originals/events_02.json), byteidentisch
- [st_log_02.txt](originals/st_log_02.txt), UTF-8/LF, ein Benutzerpfad redigiert

Snapshot 01 ist darin als Präfix enthalten und wird nicht doppelt archiviert oder gezählt (siehe [manifest.json](manifest.json)). Keine Produktänderung, keine Freigabe.
