# Avereth A0 .326 – Alte Skill-Angebote und Gildenschalter

20.12.2026 · [Gegenreview .325](GPT_GEGENREVIEW_325.md) · [A0-Commit 0f4fcb4](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/0f4fcb4c42590e5da72e155bc881ac9ca50f0f91) auf `experiment/211-openrouter-helper-single-runner`

Beide Befunde wurden am Produktstand .325 reproduziert. Die neuen Gegenproben scheiterten bei beiden alten Skill-Angeboten und bei allen drei Schalteraktionen mit verdeckter Person. Das öffentliche Brett blieb lesbar.

**GPT-325-01** · Bei alten Angeboten ohne Waffenfamilie prüft die Annahme den zugehörigen Entwicklungsnachweis, die vorhandenen Techniken, die Grundtechnik und die Ersetzung. Eine Kombination ergänzt das Repertoire. Ihre spätere Entwicklung ersetzt die dynamische Technik und erhält P5. Falsche explizite Waffenfamilien, eine abweichende Nebenhand sowie unpassende Nachweise und Ersetzungen werden abgewiesen. Die Erzeugung neuer Angebote bleibt unverändert.

**GPT-325-02** · Mechanische HUD-Annahme, Abgabe und Beförderung verwenden vor der Buchung dieselbe Verfügbarkeitsprüfung wie die Gildenrückkehr. Ohne eindeutig verfügbare Schalterperson geht die Frage an den Erzähler. Queststatus, Gold, EP und Rang bleiben dabei unverändert. Eine reine Umschaltung auf Erzählung nach der Buchung hätte die Auszahlung bereits ausgelöst. Bei älteren öffentlichen Rollen kann tatsächliche Anwesenheit fehlende Ortsfelder ergänzen. Ein widersprechender Ort, Abwesenheit, Tod, Verdeckung, fehlende Wahrnehmung oder Mehrdeutigkeit sperren den Abschluss. Es entsteht kein Ersatz-NPC. Die Brettlesung bleibt unabhängig.

## Technische Abnahme

- [Versionswechsel .322 → .326](326/old-offers.json) mit synthetischen Kampfnachweisen und Originalcode aus `65b5d621`. „Guarded Razor Cut“ und „Ascendant Guarded Razor Cut“ wurden vor der Annahme gespeichert, in .326 angenommen und erneut geladen. Beide Zustände waren gültig, eine zweite Annahme jeweils gesperrt.
- [Release](326/release.json) · 1.278 von 1.278 Tests in 181 Dateien in 151,3 s. Keine Fehler, Abbrüche, Skips oder TODOs.
- [Isolierte SillyTavern-Kampagne](326/ST.json) · 81 von 81 Prüfungen auf SillyTavern 1.19.1 in 216 s, 63 simulierte Aufrufe, keine Seitenfehler.

Keine Änderungen an UI, Architektur oder Balance. Keine umfangreichen Simulationen, echten Modellaufrufe oder Änderungen an der persönlichen Installation.

**Update ab .325** · SillyTavern beenden, den Erweiterungsordner separat sichern und `avereth-engine` vollständig aus `Avereth-Engine-326.zip` ersetzen. Nach Neustart und Neuladen Version `4.3.0-c.6.6.326` prüfen. [SHA-256](326/Avereth-Engine-326.sha256), Commit, Pfade und Inhalte aller 1.172 Dateien im 92.841.541 Byte großen ZIP wurden geprüft.
