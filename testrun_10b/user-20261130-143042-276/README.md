# User21 · .276 · erster persönlicher Stand (30.11.2026)

**Abschließende Fortsetzung:** [User21 Teil 2, M49–M78 / T20–T32](fortsetzung_2/README.md) · [GPT-Abschlussreview R2-05–08](fortsetzung_2/REVIEW_2.md) · [Zusatzmessung](fortsetzung_2/PERFORMANCE_2.md). Die erste Teilprüfung und [Patchentscheidung .277](PATCHENTSCHEIDUNG_277.md) bleiben erhalten.

**Natürlicher Spieltest, neue Kampagne.** Mage Alaric Red in Glassmere; Seed 2636968305. ST 1.19.1, release 82b64a45c, Node 24.19.0. Chatbeginn 30.11.2026 14:30:42 Ortszeit. Alle exportierten Engine-Records und der tatsächlich gesendete Narrator-Vertrag melden `4.3.0-c.6.6.276`. Referenzprodukt [d2a4ba58](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/d2a4ba580d5c4f5113994746bf5f48b801e61443), Test-HEAD [572fc297](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/572fc29714f4f3437ef6abf87d7eed1e41efb639). Die lokale Installation ist per Version/Vertrag belegt; ein byteweiser Installationsvergleich ist nicht Teil des Uploads.

[Unabhängiger GPT-Review](REVIEW.md) · [Spielerfeedback (Original)](originals/feedback.txt) · [Messwerte](PERFORMANCE.md). Claude-/Codex-Gegenreview und Patchentscheidung stehen aus. Keine neue Produktfreigabe, kein Produktpatch, kein Auftrag zur Fortsetzung dieses Saves auf einem anderen Build.

## Quellenmanifest

Chat-JSONL, Eventexport und Feedback bytegenau aus den Nutzeruploads übernommen. Chat: 49 Nachrichten M0–M48 plus Metadaten, 24 Spielereingaben, 19 nummerierte Züge einschließlich zweistufiger Charaktererstellung. 42 Eventrecords mit 649 Events stimmen inhaltlich exakt mit den entsprechenden `extra.avereth.events` der gespeicherten Chatnachrichten überein. Das ist der gespeicherte Export, kein selbst ausgeführter Fold-/Reload-Test.

Der ST-Log (`ST_2026-11-30_14-30-01.txt`, original 5.307.422 Bytes, UTF-16LE mit BOM/CRLF, SHA-256 `f079d6e3ae5ca6a472da1f8f4806679952eb6097b37ae81becfbe0c6da3741cf`, Git-Blob-SHA-1 `bdd978dfa247a4931bc4994e830ba9af2803d31c`) wurde vollständig gelesen. Für Git in UTF-8/LF umkodiert, lokaler Windows-Benutzername in einem Pfad durch [redacted] ersetzt, in sechs fortlaufende Teile gesplittet. Keine Korrektur von bereits im Log vorhandenen Kodierungsartefakten. Teile 1–5 je 3000 Zeilen, Teil 6 Zeilen 15001–15546. Die Original-Uploads bleiben beim Nutzer. Schlüssel-/Authorization-/Passwortmuster im Log stichproben-/regexbasiert geprüft, keine Treffer auf die geprüften Zugangsdatenmuster. Keine Garantie vollständiger Geheimnissuche.

| Datei | Bytes im Archiv | SHA-256 |
|---|---:|---|
| [chat.jsonl](originals/chat.jsonl) | 1011146 | `eb98e2b63315edc1f51e4cd4fa578f488314f5d14c3023291a98afd6037e7f26` |
| [events.json](originals/events.json) | 359553 | `abee282490f0e939d8b57f22780d28c773e937b49c6e83c893c726135f5f4dcf` |
| [feedback.txt](originals/feedback.txt) | 4433 | `ef0f58dece7a53c557b345b88af4a31e292f8d18d30723e33f6eea47c3ab8dca` |
| [st_log_01.txt](originals/st_log_01.txt) | 493274 | `18c4caf8828411d49d8ceeecc6154222df761243e9cf951d7396c20558170faf` |
| [st_log_02.txt](originals/st_log_02.txt) | 517811 | `1f8c0a3579165e66b6443e0d1a46aa84a5c2343514e4a8e31a0bcb7182376795` |
| [st_log_03.txt](originals/st_log_03.txt) | 494074 | `ce0a1093796cdfe25e9409b1d345dbe9f7166c81ad8f8b4f435322975145e129` |
| [st_log_04.txt](originals/st_log_04.txt) | 524061 | `c729f473b86c206ec221830d5ca6eaef61890bd43337439378a6a43560fb4868` |
| [st_log_05.txt](originals/st_log_05.txt) | 519489 | `4fdd7d041efdede9b7b090c37c852c92f4e86ea814d29d6dc26b52748bb6e030` |
| [st_log_06.txt](originals/st_log_06.txt) | 102048 | `7907a8b2cd391e165454ee08a4123aa0461455934d54f5dd9c68907abb05b178` |

Die sechs Logteile sind eine dokumentierte redigierte Textfassung, keine bitidentische Kopie des UTF-16-Originals. Die Git-Blob-Hashes entsprechen den lokal aus dem Upload bzw. der redigierten Aufteilung berechneten Hashes. Kein Screenshot, separater Browser-Trace oder Readback nach manuellem Reload vorhanden. Keine Aussagen über Klickfolgen, die allein im Browser sichtbar waren, als unabhängig reproduziert ausgeben.

Weitere Stände desselben Chats kumulativ in diesem Runordner zuordnen, nicht erneut als getrennte Kampagne zählen.
