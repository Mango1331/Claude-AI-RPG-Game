# Build .303 · Kampfregie

Engine `4.3.0-c.6.6.303` auf `experiment/211-openrouter-helper-single-runner`, aufbauend auf .302 (`8a79798b`).
Übernommen ist der Kampfkandidat `experiment/combat-commentary` @ `9b011d93` nach dem Fachplan
([Kapitel 12](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/main/recherche/AVERETH_HYBRIDE_KAMPFARCHITEKTUR/12_FACHPLAN_IMPLEMENTIERUNG.md)),
mit den GPT-Korrekturen aus dem Umsetzungsauftrag vom 17.12.2026 und den Nutzerentscheidungen N1 und N2 a.
Integration und Abnahme: [Kapitel 13](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/main/recherche/AVERETH_HYBRIDE_KAMPFARCHITEKTUR/13_INTEGRATION_303.md).

## Inhalt

1. **Kampfregie (Einstellung „Kampfregie“).** Die Engine bucht jede HUD-Runde gleich; der Modus bestimmt nur, wie sie
   erscheint. Dieselbe HUD-Handlung bucht in jedem Modus dasselbe.
   - **Adaptiv (Standard ab .303):** Momente mit Personen (ansprechbar, bekanntes Gesicht, Begleiter, Boss, jemand geht
     oder wendet sich, das Ende eines Kampfes gegen Denkende) werden erzählt (Erzähler und Extraktion). Ein anderer
     Wendepunkt (etwa der letzte Gegner) bekommt einen kurzen Kommentar. Eine Runde ohne beides bleibt auf der Bühne mit
     ihrer Quittung.
   - **Erzählt:** jede Runde wie in .302.
   - **Mechanisch:** jede solche Runde bleibt auf der Bühne mit Quittung, auch das Kampfende.
   - Immer erzählt: eigene Worte (Freitext, HUD mit eigenem Text, Kästchen „Runde erzählen“), Verhandlung,
     Systemfragen, Alarics Tod, eine Entwicklung und eine Weltantwort am Antwortende. Ohne Bühne (klassische Ansicht)
     wird jede Runde erzählt, außer in Mechanisch.
2. **Kommentar.** Ein Aufruf (höchstens 220 Tokens) mit den gebuchten Fakten der Runde. Er bucht nichts, wird nicht
   extrahiert und erreicht den Erzähler nicht. Die Bedienung wartet höchstens 15 s (`COMMENT_TIMEOUT_MS`). Bei
   Zeitüberschreitung, leerer Antwort oder Fehler steht die Quittung allein, die Runde ist gebucht und der Fehler im
   Record; eine späte Antwort wird verworfen.
3. **Kampfzeit.** Die Engine bucht sie am Kampfende in jedem Modus (10 s je Runde, mindestens 1 Minute). Ein erzählter
   Kampfzug meldet keine eigene Zeit mehr.
4. **Übergabe an den nächsten erzählten Zug.** Der Record jeder lokalen Runde hält ihre Buchung vollständig
   (`combat_local`, mit einem Schnappschuss der gewährten Beute). Der nächste erzählte Zug erhält davon den
   verdichteten Block „COMBAT SINCE THE LAST REPLY“ unter seinem Tokenlimit und bucht nichts davon erneut.
5. **Doppelbuchungsschutz für Kampfbeute.** Eine Gabe eines lokalen Kampfendes wird nicht erneut gebucht, auch wenn sie
   inzwischen verbraucht oder weitergegeben wurde.
6. **Lesbare Kampferinnerung** mit Kreaturnamen und Anzahl in allen Modi.
7. **Standard und Rückfall.** `COMBAT_DEFAULT = { mode: 'adaptive', rev: 2 }` in `src/settings.js`. Beim ersten Laden
   von .303 wird eine gespeicherte Einstellung einmal auf Adaptiv gesetzt; danach bleibt die Wahl des Spielers. Der
   Rückfall auf Erzählt ist eine Zeile: `{ mode: 'narrated', rev: 3 }`; die neue Revision stellt auch gespeicherte
   Einstellungen um. Ohne Einstellungen (Replay, Tests) bleibt die Engine bei Erzählt.

**Nicht übernommen:** die internen Modi `hybrid`, `hybrid_strict` und `commentary` als Auswahl (nur Tests und Replay;
ein gespeicherter Wert fällt auf den Standard), vorsorgliche Felder für künftige Ausrüstungseffekte, Handelsfelder.
Erzählerkarte, Lorebook, Presets, Planner- und Extractor-Verträge sind gegenüber .302 unverändert.

## Prüfung

- **Gezielt je Etappe:** `kampfregie` 1–4 (Stimmen, Quittung, Kommentar, Timeout, Kampfzeit, Beuteschutz, Modi,
  Rückfall), `campaign_current` (HUD-Runden mit Kommentar im Modus Adaptiv), `patch72`.
- **Sandbox-Modi:** `npm run smoke:st:isolated -- --mode kampfregie,kommentar` (echte Bühnenklicks, Reload,
  Regenerate, Edit, Löschen, Chatwechsel, Fail-soft).
- **Abschlussabnahme** am Endstand einmal: `npm run test:release`, `npm run smoke:st:isolated` und die beiden Modi;
  Ergebnisse und Replay-Abweichungen in Kapitel 13.

## SillyTavern-Einstellungen für den nächsten persönlichen Test

Einrichtung wie bei .302, mit diesen Punkten:

1. **Erweiterung:** den Ordner `avereth-engine/` vollständig ersetzen (`manifest.json` nennt `4.3.0-c.6.6.303`).
2. **Preset, Verbindung, Karte, Lorebook:** unverändert wie bei .302 (Streaming an, `reasoning_effort: low`).
3. **Avereth-Einstellungen:** „Kampfregie“ zeigt nach dem ersten Laden **Adaptiv**. Für den kurzen Vergleichsblock auf
   „Erzählt“ stellen, danach zurück auf „Adaptiv“.
4. **Bühne:** Kämpfe über die Bühne (Reiter „Kampf“) spielen; in der klassischen Ansicht wird jede Runde erzählt.

**Worauf achten (normales Spiel, keine Messreihen):**
- Routinerunden ohne Personen erscheinen ohne Wartezeit auf das Modell als Quittung unter dem Film; ein kommentierter
  Wendepunkt zeigt die kurze Prosa über der Quittung, meist nach wenigen Sekunden, nie später als nach 15 s.
- Personen, Begleiter, Bosse und das Ende gegen Denkende werden voll erzählt; der erzählte Zug nennt die Runden seit der
  letzten Erzählung zusammengefasst und erfindet keine zweite Beute.
- Nach einem Fehler des Anbieters beim Kommentar steht die Quittung allein. Danach zeigt die Statuszeile
  „Remoteabschluss unbekannt – kein automatischer neuer Versuch“ (dieselbe Sperre wie bei .302 für jeden Aufruf); ein
  Klick auf „Abschluss prüfen / fortsetzen“ gibt frei, die Runde bleibt gebucht.
- Die Kampfzeit springt am Kampfende einmal (10 s je Runde, mindestens 1 Minute), gleich in welchem Modus.
- Fehlt nach einem kommentierten Kampfende ein Weltdetail, das wichtig gewesen wäre, oder widerspricht ein Kommentar dem
  Gebuchten, bitte notieren. Rückfall auf „Erzählt“ siehe Inhalt Punkt 7.
