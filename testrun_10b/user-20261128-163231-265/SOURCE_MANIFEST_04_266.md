# User18 · Fortsetzung auf .266, finaler Stand (Upload 6)

Die drei Originale lagen Claude byteweise vor. Ihre SHA-256 stimmen mit [REVIEW_06](REVIEW_06_266_FINAL.md) überein. Archiviert als gzip (Stufe 9, `mtime=0`) unter `originals_266/`, maschinenlesbar in [source_checksums_266.json](source_checksums_266.json). Die .265-Originale unter `originals/` bleiben unverändert.

| Pfad | gzip-Bytes | Inhalt (Bytes) | SHA-256 des Inhalts |
|---|---:|---:|---|
| `originals_266/chat.jsonl.gz` | 140.803 | 1.657.699 | 9562724307d6832c419d857515986cf947347fc03646ba3dc0878cd66e09dc60 (= Original) |
| `originals_266/avereth-events.json.gz` | 51.366 | 418.509 | e5737c746e88223ac5066adfa884c681c102c9a5948e8d2fa63a33719063f0cd (= Original) |
| `originals_266/st-log.txt.gz` | 1.859.007 | 9.138.862 | redigierte Fassung, siehe unten |

**ST-Log:**
- **Redaktion:** Genau eine lokale Pfadangabe im Logkopf enthält den Windows-Benutzernamen. Nur dieser wurde durch `<redacted>` ersetzt (UTF-16LE, BOM erhalten, +10 Bytes). E-Mail-Adressen oder andere personenbezogene Angaben enthält das Log nicht.
- **Herkunft:** Das private Original hat 9.138.852 Bytes und den SHA-256 `78772a7ee704e43dd39bde159bb7d99f0150c084ad34e98ce7cc798c47ecfebb`. Dieser Hash ist nur Herkunftsangabe.

**Frühere Uploads:**
- Die beiden früheren Logs dieser ST-Sitzung (`ST_2026-11-28_20-30-27.txt`, 1.600.120 Bytes, und `(1)`, 7.807.246 Bytes) sind **byteidentische Präfixe** des privaten finalen Logs. Ihre Hashes aus REVIEW_04 und REVIEW_05 sind am Präfix nachgerechnet.
- Die Zwischenexporte (4) und (5) von Chat und Events behalten ihre Hashes in REVIEW_04 und REVIEW_05. Ihr Inhalt ist im finalen Stand enthalten.
- Chatzeilen 1–28 (Kopf bis M27) sind byteidentisch mit `originals/chat.jsonl.gz`. Ab M28 folgt die auf .266 neu extrahierte Fortsetzung.
- Die Feedbacktexte 04–06 bleiben unverändert. Ihre Byteidentität ist nicht nachgewiesen.

Prüfung: `python3 -I restore_log.py` (mit `--restore` werden die redigierten Logs in ein temporäres Verzeichnis geschrieben).
