# User21 .276 – zweiter, abschließender Spielabschnitt

**30.11.2026 · dieselbe natürliche Kampagne, keine zweite unabhängige Stichprobe.** Neue Nachrichten M49–M78, nummerierte Züge T20–T32; zwei native #assign ohne neue nummerierte Züge. Produktbasis `d2a4ba58`, ST 1.19.1, Seed 2636968305, GLM-5.3-Flash. Alle 70 exportierten Eventrecords (857 Events) sind mit den gespeicherten Chatrecords abgeglichen; alle 28 neuen Records (208 Events) melden .276. Bereits archivierte 42 Records/649 Events exakt identisch. 79 Chatnachrichten plus Metadaten, 39 Spielereingaben insgesamt; erster Stand 49/24. Nur die Chatmetadatenzeile wurde im kumulativen Upload geändert, keine der 49 alten Nachrichten. Keine Neuinstallation oder Save-Migration.

[GPT-Abschlussreview](REVIEW_2.md) · [Messwerte](PERFORMANCE_2.md) · [Feedback](originals/feedback.txt) · [Erster Abschnitt und Originale](../README.md) · [Beschlossener bisheriger .277-Umfang](../PATCHENTSCHEIDUNG_277.md).

## Quellen und Rekonstruktion

Alle vier kumulativen Nutzeruploads lokal gelesen. Archiviert werden ausschließlich neue Abschnitte und die geänderte Metadatenzeile; alte Originale unverändert.

| Upload (vollständig beim Nutzer) | Bytes | SHA-256 |
|---|---:|---|
| Chat JSONL | 1562135 | 1f10adc1f55de0c5b0918e01ce394c7aa451eb673e9399695cdfde9d118be960 |
| Eventexport JSON | 495810 | 2f566c41a3178ec1fd8b5e8eeb24cc82695ef85c7035b771cddd2741f61bbb75 |
| ST-Log UTF-16LE/BOM/CRLF | 9275130 | 424f9869d8d655d178765e6340c12a2dbcef6546d2f1c218680bcaa730fa2ed6 |
| Feedback TXT | 955 | 336111a5c69e0ceacadb4749242425a89806668c62777b9e8e07add1a95ff642 |

| Archivdatei | SHA-256 (archivierter Inhalt) |
|---|---|
| [Chat M49–M78](originals/chat_M49_M78.jsonl) | 89eb26f37896dde45a39f8a460af50a8bfe6a59fbefb9b4a377806c9259af9c9 |
| [Eventrecords M49–M78](originals/events_M49_M78.json) | 7246f58f6bda1019d12de6d5b7e38a2799f620cf04c1213e91028213252da78f |
| [Metadatenersetzung](originals/chat_prefix_replacements.json) | Git-Blob 4201c727c79f0842de887e884e8e301e9a246f76 |
| [Feedback](originals/feedback.txt) | 336111a5c69e0ceacadb4749242425a89806668c62777b9e8e07add1a95ff642 |
| [ST-Log 07, Zeilen 15547–18546](originals/st_log_07.txt) | a593df0b3b7650fd4fa40f4a1b2360667ddd7cee75cafae269e35f34d5ccb69b |
| [ST-Log 08, Zeilen 18547–21546](originals/st_log_08.txt) | 35449db3d05020ca100b82b1515d6ba5f7be2bb03ed05b7d58a65f0388fbbcdb |
| [ST-Log 09, Zeilen 21547–24546](originals/st_log_09.txt) | f31227d874eb4ba32b1fe48f4b348589aab8f1ed978b2563656ac102ffa9fcc3 |
| [ST-Log 10, Zeilen 24547–27079](originals/st_log_10.txt) | 4477e263457021c3503231c537585f764964c860b7552c5acefe062467c62ad4 |

Chat rekonstruiert aus den 50 Zeilen der alten JSONL, Austausch der Metadatenzeile 1 gemäß `chat_prefix_replacements.json`, einem LF und den 30 neuen Zeilen; kein abschließendes LF. Eventexport rekonstruiert durch Konkatenation der alten und neuen JSON-Arrays, ursprüngliche Einrückung 1. Der alte Eventprefix entspricht bytegenau dem früher archivierten Export bei derselben Serialisierung. Der ursprüngliche Logprefix bis Zeile 15546 entspricht bytegenau dem ursprünglichen SHA-256 aus Abschnitt 1. Neue Logteile UTF-8/LF, ohne abschließendes LF pro Teil; beim Zusammenfügen je ein LF dazwischen. Die öffentliche IP in der 524-Fehlerseite wurde durch [redacted] ersetzt; bestehende Kodierungsartefakte unverändert. Original-Log bleibt beim Nutzer. Prüfung auf typische Schlüssel-/Authorization-/Passwortmuster und IP-Muster ohne weitere Treffer im neuen Abschnitt, keine vollständige Geheimnissuche garantiert. Die Blob-Hashes der sieben in Python vorberechneten neuen Originaldateien stimmen exakt mit den erzeugten Git-Blobs überein.

Kein eigener Laufzeit-Fold-/Reload-Test und kein Screenshot des Browsers. Die Archivierung der Fortsetzung ist keine neue Produktfreigabe. Ein unabhängiger Claude-Gegenreview und eine Nutzerentscheidung über den zusätzlichen Patchumfang folgen.
