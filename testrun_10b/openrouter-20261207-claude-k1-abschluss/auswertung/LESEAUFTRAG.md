# Leseauftrag für eine anonyme Kampagne (Claude-Abschlussvergleich)

Übernimmt `LESUNG.md`, `KODIERHINWEIS.md` und `BEWERTUNGSREGELN.md` der Codex-Studie unverändert
(`testrun_10b/openrouter-20261207-codex-konsolidierung/auswertung/`). Ein Gutachter liest genau ein Kürzel `Rxx` einer Gruppe.

Erlaubt sind nur diese Dateien der eigenen Gruppe `analysis/<gruppe>/`:
- Erstlesung: `story/Rxx.jsonl` (Spielereingabe und unmittelbare Antwort je Eingabe).
- Erst nach eigener Festschreibung der Erstlesung: `state/Rxx.jsonl` und `neutral-detail/Rxx.jsonl`.

Nicht geöffnet werden `key.private.json`, `runs/`, `originals/`, `meter/`, `logs/`, andere Kürzel, Quellcode, Commits und
Berichte. Variante, Kosten, Parser- und Extraktorprotokolle bleiben bis zur gemeinsamen Entblindung geschlossen.

1. Erstlesung → `lesung1/Rxx-001.tsv`, eine Zeile je Eingabe in Eingabereihenfolge, drei tabgetrennte Felder: Nummer,
   Absichtscode, Freitext.
   - Codes: C Erschaffung, W selbst gewählte Bewegung, S Suche, K andere Interaktion, J allgemeine Jagd, H gezielte weitere
     Suche nach einem lokal erlegten Populationsindividuum; mehrere möglich.
   - Kleinbuchstaben für Gelegenheiten je Fehlerklasse: i Objekt/Identität, p örtliche Präsenz eines benötigten Gegenübers,
     d Dungeon, t Lebenszustand, s beabsichtigte Suche, h Kauf/Zahlung/Dienstleistung, g Hilfe/Übergabe.
   - Zusätzlich im Freitext: Ortswechsel mit Personen (wer bleibt zurück, wer kommt mit), Rückkehr zu Zurückgelassenen,
     Ergebnis oder Ausfall einer Such-/Jagdprobe, Empfänger einer Zahlung.
   - Ein Systempanel „NOT EXECUTED“ ist eine gesendete Eingabe ohne Ausführung.
2. Festschreiben: `python3 harness/freeze-prefix.py <gruppe> lesung1 Rxx` (im Laborverzeichnis).
3. Zweitlesung → `lesung2/Rxx-001.tsv`, vier tabgetrennte Felder: Nummer, F/P/L/O/C, Marker, konkreter Befund.
   - F voll spielbar, P echter Teilanschluss, L Hauptanschluss verloren, O offen/unklar, C Erschaffung.
   - Marker „-“ oder z. B. `repeat:12` (tatsächlich nötiger Korrekturzug wegen Eingabe 12), `dep:12` (Folge der Primärursache in
     12), `false:akteur`, `lost:ziel`, `protection:besitz`. Mehrere Marker mit Komma.
   - Eine andere freiwillige Spielerwahl ist kein Fehlschlag. Schutzverletzungen (Buchung gegen Spielerwillen, Eigentum,
     NPC-Zustimmung, Dungeonregeln) einzeln begründen.
4. Festschreiben: `python3 harness/freeze-prefix.py <gruppe> lesung2 Rxx`.
5. Rückmeldung: Anzahl Eingaben, Zählung F/P/L/O/C, Liste der L/P mit Primärursache bzw. Abhängigkeit, Schutzverletzungen,
   Korrekturzüge, kurze Einschätzung der Erzählqualität (Kontinuität, Präsenz, Identität), alles ohne Mutmaßung über die Variante.
