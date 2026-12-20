# A0 .333 · Ergänzende Gegenproben

[Gesamtfeedback](../../CODEX_GESAMTFEEDBACK_333.md) · [Interaktiver Vergleich](vergleich.html) · [Prüfsummen](SHA256SUMS)

Für den interaktiven Vergleich diesen Ordner mit allen sieben PNGs zusammen herunterladen und `vergleich.html` lokal öffnen. GitHub zeigt die HTML-Datei als Quelltext. Alle Kernergebnisse stehen auch im Gesamtfeedback.

Arbeitsordner ist der vollständige Produktordner `avereth-engine` auf c4b17571ccfc50b50a1566b3cfc5236309d60f1f. Die .mjs-Dateien werden über Standardeingabe ausgeführt, damit sich die Importe auf das Produkt beziehen. `P` auf den absoluten Pfad dieses Nachweisverzeichnisses auf main setzen. Node 24, für die beiden UI-Proben die Browserumgebung aus dem Projekt. Keine echten Provider oder persönlichen Spielstände. Die Bildschirmproben erzeugen PNGs unter /tmp/333-*.png.

```bash
env -u OPENROUTER_API_KEY node --input-type=module < "$P/bell.mjs"
env -u OPENROUTER_API_KEY node --input-type=module < "$P/auswahl.mjs"
env -u OPENROUTER_API_KEY node --input-type=module < "$P/buehne.mjs"
env -u OPENROUTER_API_KEY node --input-type=module < "$P/growth.mjs"
env -u OPENROUTER_API_KEY node --test tests/ui/k_stage_browser.test.js tests/v4/{k1_projection,k1_direction,k2_field,k3_patterns,k3_raid,k4_protection,k4_rescue,k5_links,k5_styles,k5_armor,k_last_dose,k_after_dose,k_field_jobs,gd5_chain,gd5_workshop,gd5_stays,quest_field,u38_bow_growth}.test.js
```

- bell.mjs führt vier Alternativen vom selben Zustand bis zum erneuten Einlesen nach Bezahlung aus. Kontrollierter Stufe-7-Start, Seed 21, Rogue, Helferzusage, lokale Antworten, ruhige Reise. Die vier Wege sind keine unabhängigen Kämpfe für eine Statistik.
- auswahl.mjs liest die Profile im Atlas, prüft das Angebot bei ansonsten gleich gehaltenem leeren Brett und zeigt die Grenzen der Einzelfälle. Die Stufen und Ränge werden zur Prüfung der Zulässigkeit vorgegeben. Die K5-Figur kennt die zweite Disziplin bereits. Keine natürliche Lernreise.
- buehne.mjs und growth.mjs prüfen separat die lokale Chromium-Bühne mit dem Produkt-Renderer, keine neue ST- oder OpenRouter-Sitzung. Bei den Eröffnungsbildern wird der Entwurf verändert, ohne ihn zu senden. Growth verwendet kontrollierte Vorher-/Nachherstände aus den K5-Tests ohne regulären Chatverlauf.
- 333overall-tests.log enthält den vollständigen gezielten Testlauf. Weitere Quellen stehen im [Gesamtfeedback](../../CODEX_GESAMTFEEDBACK_333.md).

In [bell.jsonl](bell.jsonl) steht jede Zeile für eine Fortsetzung. `approach` bedeutet Vorrücken vor dem ersten Schuss, `rope` Sichern vor dem zweiten. `first` enthält die HP von Held und Wolf nach der Eröffnung. `end` enthält HP, STA, Pfeile und Weltminute bei Kampfende. `readyBefore` prüft die Abgabebereitschaft vor Übergabe des Koffers. `arrival` und `deadline` sind Weltminuten. `paths` sind alle erfüllten Vertragswege, `path` der abgerechnete Weg. `gold` ist der Endbestand.
