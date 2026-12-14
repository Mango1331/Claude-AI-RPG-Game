# Avereth – GPT-Kurzreview UI-/UX-Forschung II

14.12.2026 · Zwischenstand Claude `2bc93b88`, Engine .289 `9bef629d`.
[Claude-Bericht](AVERETH_UI_UX_DESIGNFORSCHUNG_PHASE2_EXPERIMENTE_CLAUDE.md) · [Fortsetzungsstand](AVERETH_UI_UX_DESIGNFORSCHUNG_PHASE2_EXPERIMENTE_CLAUDE/ARBEITSSTAND_FORTSETZUNG.md) · [Ausführlicher GPT-Review mit Codebelegen (historischer Stand)](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/9fa883b0069f676097485d7a6cc82a1e7d503770/recherche/AVERETH_UI_UX_DESIGNFORSCHUNG_PHASE2_GPT_REVIEW.md)

## 1. Urteil

**GO für weitere Forschung und persönliche Prototypentests; keine Produkt- oder Designfreigabe.**

Sehr guter Zwischenstand: echte Engine im Browser ohne ST, 22 Experimente, 14 Spielzustände, 29 Aufnahmen und umfangreiche Registerneubewertung. Die 19 gemeldeten Klickprüfungen sind überwiegend Smokes, keine vollständige Funktionsabnahme. Freie neue Narration, Persistenz, Revision und echte ST-Integration fehlen noch.

„Avereth-Proszenium“ überzeugt als Forschungsrichtung: fester Spielrahmen, wechselnde Bühne, Lesespalte und Bücher. Besonders vielversprechend sind anklickbare Gegner, kurze Kampfanimationen im Ort, eigene Bühne für längere Kämpfe, Handel, Erstellung und Aufstiegszeremonien. Keine verpflichtende produktive A+-Zwischenstufe. Mehrere Bedienzugänge sind sinnvoll, solange sie denselben Entwurf und dieselbe Engine-Aktion nutzen. Wichtige Informationen aus Narration müssen leicht zugänglich bleiben.

## 2. Alte Ideen

Die 205 Registereinträge wurden neu bewertet: 41 gewinnen an Bedeutung, 22 werden einfacher, 7 erhalten eine neue Form, 1 ist in heutiger Form entbehrlich. Viele Einzelaufgaben können im gemeinsamen UI-Umbau erledigt werden; keine separate Implementierung überholter HUD-Lösungen. Noch keine pauschale Registerübernahme (53 offene Prüfvermerke, MON-08 nicht gegengeprüft). Keine zusätzliche Vollrevision als Voraussetzung für die UI.

## 3. Prioritäre GPT-Befunde

| ID | Befund / Empfehlung |
|---|---|
| UI2-01 | `kern.js: sameAsRecorded` ignoriert u. a. Nebenaktionen, deren Reihenfolge, Annäherung und Gegenstand. Unterschiedliche Wahlen können dieselbe alte Antwort abspielen. Vollständige semantische Auswahl vergleichen; im Zweifel neu buchen, Narration offen lassen. |
| UI2-02 | `klickpruefung.cjs`: nur drei harte Prüfungen, Fehler werden protokolliert, aber kein eindeutiger Fehlerausgang gesetzt. Wenige gezielte Buchungsprüfungen für Hauptpfade ergänzen. |
| UI2-03 | `views.mjs: outcomeOf/checkSelection` und `kampf.js`: gefilterte Figuren garantieren noch keine spoilerfreie Ereignis- und Animationsanzeige. Gezielte Prüfung von Log, Initiative, Vorschau und Enthüllung; kein beobachteter neuer Produktfehler. |
| UI2-04 | ST-Rahmen und Figuren vor echten Medien noch nicht erprobt. Neue Aktionen können Modellanforderungen erzeugen, die der Prototyp ablehnt. Keine vollständige Clientfunktion behaupten. |

Claudes 94 Schlussprüfungsbefunde priorisieren: relevante Funktions- und Wissensprobleme zuerst, Text- und Zählkorrekturen bei Konsolidierung. Keine weiteren umfassenden Prüferketten allein für Berichtspolitur.

## 4. Nächste Schritte (Empfehlung, nicht bindend)

1. Vorhandene Prototypen persönlich ausprobieren und Feedback sammeln.
2. Wichtige Prototypbefunde beheben; zwei bis drei integrierte Varianten mit demselben Szenario weiterentwickeln.
3. Figurenstile, vorbereitete Animationen, echte vorhandene Hintergründe und Varianten ohne Bilder vergleichen. Musik/Ambience erhalten. Echte Zugzeiten und Lese-/Wartefluss erproben.
4. Isoliertes Vollbild-Rahmenexperiment in ST mit echter Chat-/Composer-Anbindung, Stop, Swipe und Edit. P03 bleibt getrennt; keine neue Mechanik.
5. Danach kompakte Designentscheidungen statt sofortiger Abstimmung aller 25 Fragen. Fachplan und Produktintegration erst nach Freigabe.

Avereth bleibt ausschließlich privates Hobbyprojekt. Spielspaß und Bedienkomfort entscheiden; keine Veröffentlichungsvorbereitung. Kein Produktpatch, kein Eingriff in User31, keine bezahlten Modellaufrufe.

**Prüfgrenze:** Bericht, Fortsetzungsstand und ausgewählte Prototyp-/Engine-Codepfade statisch geprüft. Keine eigene Browserausführung, vollständige Registergegenprüfung oder Sichtabnahme aller Bilder. Detailbelege im verlinkten ausführlichen Review.
