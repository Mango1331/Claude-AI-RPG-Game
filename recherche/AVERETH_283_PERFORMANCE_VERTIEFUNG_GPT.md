# Avereth .283 – vertiefte Performanceforschung von GPT

**Gesicherter Zwischenstand am 02.12.2026.** Festes Produkt [606540fb](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/606540fb841791beb6498a2f0c5109d1f349f640), Engine .283, Narrator .282. Dokumentation und Originale zu Beginn auf `c542cc1d`. Eigenständige Untersuchung ohne Modellinferenz.

## Persönliche Wartezeit

Von 19 Erzählungen in User23 haben **18** einen abgeschlossenen Extractor mit Zeitwert im exportierten Chat. Der Spieler exportierte M44 zwischen physischem Request und Response. Das ST-Log enthält die 319 Ausgabetokens, aber weder die Zeit bis zur Anwendung noch die Eingabefreigabe. Der bisherige Auswerter setzt das fehlende Zeitfeld auf null. Über die 18 vollständigen Fälle ergeben sich 34,80 s bis zur fertigen Erzählung und weitere 25,43 s Weltabgleich, zusammen **60,24 s** (Median 49,57 s). Das ist weiterhin eine Näherung vor separatem Speicherabschluss. Sechs von sieben Überschreitungen der Minutengrenze entstehen während der Extraktion. [Zeitwerte und Quellzeilen](AVERETH_283_PERFORMANCE_VERTIEFUNG_GPT/rohdaten/user23.json)

## Quellen und Gegenproben

Alle 48 physischen Paare wurden aus dem redigierten Original gelesen. Im gedruckten Narratorrequest steht wechselnde World Info vor der rund 39.000 Zeichen langen konstanten Charakterkarte. Im Extractor bleiben über alle 20 Requests hingegen 58.274 UTF-8-Bytes des hier verglichenen Nachrichtenpräfixes identisch. Bei allen Requests meldet der Anbieter null abgerechnete Cachetokens. [Auswertung](AVERETH_283_PERFORMANCE_VERTIEFUNG_GPT/werkzeuge/originalmessung.py)

Auf der fixierten Produktbasis ändern leere Extraktionen trotz leerer Erwartungsliste unter anderem Uhr, Vertragswissen und Fakten. Der Replay der physischen Antworten enthält eine gesondert bezeichnete, erst nach dem Export eingetroffene M44-Antwort. [Proben](AVERETH_283_PERFORMANCE_VERTIEFUNG_GPT/rohdaten/extractor.json) · [Werkzeug](AVERETH_283_PERFORMANCE_VERTIEFUNG_GPT/werkzeuge/extractor_replay.mjs)

Die Hostmessung, der Quellenvergleich und die Gesamtempfehlung werden im selben Bericht ergänzt.
