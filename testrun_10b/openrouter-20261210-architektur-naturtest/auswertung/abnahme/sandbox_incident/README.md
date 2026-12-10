# Vorfall: isolierter Host-Smoke schrieb während Phase 2 in die Runner-Quelle (10.12.2026)

**Was geschah.** Die Live-Läufe lesen beim Start sieben Dateien (Karte, Preset, Lorebook, `settings.json` …) aus der
isolierten Test-Sandbox `/tmp/avereth-st-sandbox/SillyTavern` (nie das persönliche Profil). Derselbe Ordner ist die
Spielwiese von `npm run smoke:st:isolated`. Die Endabnahme lief parallel zu Phase 2:
- `campaign_current` 03:22–03:25 UTC (vollständig; stellte `settings.json` am Ende auf den Vorstand zurück, die Karte nicht byte-gleich);
- `--mode both` ab ≈03:27, um 03:35 von mir abgebrochen, sobald der Runner von P2-M-24042 „profile unchanged: false“ meldete.

**Wirkung auf die Läufe.**
- Vor 03:22 gestartete Läufe (P2-W-24041, P2-M-24042, P2-R-24046, P2-W-24049) haben ihren Import vorher gelesen und
  spielen in eigener Instanz; ihr „profile unchanged: false“ meldet nur die spätere Änderung der Quelle.
- P2-M-24051 (Start 03:34:09, mitten im abgebrochenen Smoke) übernahm `extension_settings.avereth.actionTextMode =
  "hud_roleplay"` (sonst nicht gesetzt). Vollständiger Vergleich der Instanz-`settings.json` mit P2-W-24049: nur dieser
  Schlüssel und die Lauf-URL unterscheiden sich. Die Einstellung wirkt nur auf Aktionsentwürfe des HUD-Komponisten;
  der LLM-Testspieler tippt Text, kein bisheriger Lauf (P1, X, P2) enthält `hud_free`/`hud_roleplay`. Der Lauf endete
  ohnehin nach 5 Zügen durch einen Transportfehler (technische Wiederholung P2-M-24051-T1).
- Die Karte der Instanzen enthält die Begrüßung mit CRLF auch bei P2-W-24049 (Start vor jedem Smoke); das ist die
  Speicherung durch SillyTavern, kein Smokeeffekt.

**Wiederherstellung (03:36 UTC, vor jedem weiteren Start; Warteschlangen solange angehalten).**
- `settings.json` ← `backups/settings_default-user_20261210-032458.json` (SHA-256 `65c4f8edd4…`, genau der Stand, den
  P2-W-24041/P2-M-24042 importierten).
- Karte neu geschrieben mit dem Kartenwerkzeug des Runners (`profile.mjs cardPng`) aus den von P2-W-24041 importierten
  Werten (Name, Begrüßung, alternative Begrüßungen, Lorebook; Beschreibung unverändert, Vertrag 4.3.0-c.6.6.282).
- Kontrolle mit `importProfile` des Runners: alle übernommenen Felder identisch zum Import von P2-W-24041
  (abweichend nur der Hinweistext, den erst `useOpenRouter` ergänzt).
- Die veränderten Dateien liegen als `*.after_interrupted_smoke.*` hier.

**Folge.** Kein Host-Smoke mehr parallel zu Live-Läufen; der Modus `both` läuft erst nach Phase 2.
