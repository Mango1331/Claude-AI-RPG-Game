# User26 · Ashbridge / Straßenrand · persönlicher Build-.286-Test

07.12.2026 · Seed `4140012654` · Mage · neue Kampagne · M0–M24.

[Unabhängiger GPT-Runreview](REVIEW.md) · [Claude-Gegenreview und Ursachenanalyse](CLAUDE_GEGENREVIEW.md) · [Spielerfeedback und Abgrenzung](USER_FEEDBACK_REVIEW.md) · [Quellenmanifest](manifest.json).

**Archivstatus: vollständig (07.12.2026).** Alle vier Originale liegen in [`originals/`](originals/): [Chat](originals/chat.jsonl), [Eventexport](originals/events.json), [ST-Log](originals/st_log_01.txt), [Feedback](originals/feedback.txt). Claude hat die Uploads importiert und alle Prüfsummen gegen das [Manifest](manifest.json) nachgerechnet; Chat, Eventexport und Feedback byteidentisch, ST-Log nach UTF-8/LF mit einer offengelegten Redaktion des Windows-Benutzernamens (Zeile 1). Kein zweiter Run, keine doppelte Erfassung.

Produktreferenz `bcfd7a58`, Engine 4.3.0-c.6.6.286 (lokaler exakter SHA nicht nachgewiesen), Planner plan-c0.6, Extractor extract-5.32, Erzählervertrag .282, Lorebook v0.14 nach Inhalt der tatsächlich gesendeten Prompts, ST 1.19.1, GLM-5.3-Flash low. Der separate Lorebook-Endkandidat `d847e975` ist **nicht** der getestete Stand.

25 Nachrichten, 12 Spielereingaben (2 Charaktererstellung, 10 Spielzüge), 23 aktive Eventexport-Datensätze mit 162 Events, vollständig identisch mit den aktiven Chatrecords. Keine alternativen Swipes im vorgelegten Chat. ST-Log enthält auch nicht im aktiven Chat verbliebene Eingaben.

Zentrale Befunde: U26-01 Gildenbrett erst beim Lesen initialisiert, falsche leere Gilde schon M6/M10; U26-02 erfolgreiche Suche M23/M24 erzählt eine zweite Schlange, X meldet sie an übergeordnetem Habitat ohne arrive, Welt verwirft Kreatur und Wahrnehmung. Die erste lokale Ankunft zum culvert M18 und der erste Kampf funktionieren.

Claude-Gegenreview (07.12.2026): U26-01/02 bestätigt, Ursache U26-02 korrigiert (Szenenbindung der Engine strenger als ihre Verträge, kein X-Fehler), neu U26-03 Suchsperre im Folgezug, zweiter Brettgeneratoraufruf vermeidbar; Korrekturplan B1/B2/S1/S2 mit lokalen Gegenproben, siehe [Gegenreview](CLAUDE_GEGENREVIEW.md). Nächster Schritt: Nutzerentscheidung zum Patch. GPT empfiehlt, keinen weiteren persönlichen Neustart auf unverändertem .286 zu verlangen. Keine Produktänderung aus dem Upload.

Korrektur .287 (07.12.2026, Nutzerauftrag mit GPT-Gegenreview GPT-U26-01–07): Gildenbrett vor der Ankunftserzählung (U26-01), offener Grund als Szene (U26-02), Jagdsuche mit Zeit (U26-03). Die Originalantworten dieses Runs sind Testfixture (`avereth-engine/tests/v4/fixtures/user26_286_originals.json.gz`). [Abnahme .287](../../recherche/AVERETH_287_USER26_KORREKTUREN_ABNAHME.md); technisch abgenommen. GPT-Restkorrekturen GPT-287-01–04 (Produkt `b4abc8ab`): Die User26-Hatz von M17 bis zur Abgabe läuft jetzt als eine durchgehende Kette auf eigenem Zustand (`avereth-engine/tests/v4/r287_user26_chain.test.js`, [Abnahme §17.4](../../recherche/AVERETH_287_USER26_KORREKTUREN_ABNAHME.md#174-gpt-287-04--durchgehende-user26-kette)); GPT-Restreview ausstehend.

[Arbeitsweise](../../01_ARBEITSWEISE_GPT_CODEX.md#persönliche-usertests--verbindlicher-ablauf) · [User25](../user-20261203-033638-284/README.md).
