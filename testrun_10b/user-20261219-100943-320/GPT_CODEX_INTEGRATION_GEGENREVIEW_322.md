# Avereth .322 – unabhängiger GPT-Gegenreview der Codex-Integration

**19.12.2026 · Urteil: GO für einen persönlichen F/E-Spieltest, mit zwei kleinen Anschlussbefunden. Keine allgemeine Balance- oder Beta-Freigabe.**

## 1. Geprüfter Stand und Vorgehen

- Dokumentationsstand main: `eb01bc2997213d3d26910053dc832043c251dbdf`.
- A0: `experiment/211-openrouter-helper-single-runner`, `65b5d6212d204c3098549ac965643cc2df69a528`.
- Basis .321: `76e8846327036e0fe2ad6332daa7114797ba2dd0`; A0 liegt acht Commits davor (ahead), 64 geänderte Dateien. Beide Remote-Stände vor Veröffentlichung erneut überprüft.
- Manifest und ENGINE_VERSION: `4.3.0-c.6.6.322`; Narrator-Vertrag unverändert `.295`.
- Gegen [Integrationsauftrag](AUFTRAG_CODEX_INTEGRATION_322.md), [Codex-Bericht](CODEX_INTEGRATION_322.md), [Kreativ-Gegenreview](GPT_CODEX_STARTSTILE_GEGENREVIEW.md) und [.321-Gegenreview](GPT_CLAUDE_UMSETZUNG_GEGENREVIEW_321.md) geprüft. Alle 64 Delta-Dateien vom exakten Remote-Commit lokal bezogen und ihre Blob-Hashes kontrolliert. Selektive Arbeitskopie, kein vollständiger Checkout. Keine Produktänderung und keine kostenpflichtigen Modellaufrufe.

## 2. Ergebnis zu den sieben Anschlussbefunden

| Befund | Gegenprüfung / Urteil |
|---|---|
| CS-01 Waffen/Hände | Neue sechs Techniken sind an mechanische Voraussetzungen gekoppelt, auch im HUD, bei Praxis, Weltaktion, Kaufvorschau und E-Entwicklung. Schild und freie Nebenhand schließen sich korrekt aus. Klassen sind keine Ausrüstungssperre. **Erfüllt für neue Techniken**, Alttechnik-Rest siehe GPT-322-01. |
| CS-02 Lernquellen | Konkrete F-Handbücher besitzen eigene Katalogidentität; Kauf, Quelle, Lernziel, Abschluss, tatsächlicher Einsatz und Log-Rekonstruktion funktionieren. Kein zweites Erlernen nach E-Evolution. Zusätzliche drei Erwerbsfälle selbst ergänzt (siehe unten). **Erfüllt**, Skill-Stone-Rest siehe GPT-322-02. |
| CS-03 Pool und Werte | Sechs explizite Pools und 97 Paare; 29 verschiedene Starttechniken, weitere vier nicht im Startpool. Neue Karten in Produktcontent statt Laboradapter. F/E-Auflösungen und C2-Kalibrierungen funktionieren. **Erfüllt**. |
| CS-04 sichtbare Wahl | Mehrdeutige Paare (9) führen ohne Stil zu Rückfrage statt Kit-Buchung. Wiederholung vergibt weder neues Kit noch Skills. Produktseitige Bühnenrezepte lokal grün. Browser- und ST-Smokes sind Codex-Nachweise, nicht erneut live ausgeführt. |
| U38-GPT-321-01 Praxis | Bekannte Skills über train und study ohne Quelle werden wie echte Praxis mit Ausrüstung, Gefahr, Zeit, Tageslimit und PULSE bewertet. Originale U38-Fälle und Umgehungsregressionen grün. **Erfüllt**. |
| U38-GPT-321-02 E-Entwicklung | Die zuvor blockierten Techniken können E erreichen, inklusive erhaltener Nebenhand, Munition, Schadensart und Kritprofil. Parallele Entwicklung der drei kollidierenden Paare funktioniert. Evasive Step behält gezielt 35 % statt allgemeiner Cap-Aufhebung. **Erfüllt**. |
| U38-GPT-321-03 generischer Schuss | Schuss als generische Lernform in Planner, Warenangebot und qualifizierter Lehrerkette. Erwerb/Benutzung und echter Bow-Shot-Durchbruch sind geprüft. **Erfüllt**, mit kleinem Freitext-Rest für Steine. |

## 3. Eigene wiederholte und zusätzliche Tests

| Prüfgruppe (lokal) | Ergebnis |
|---|---:|
| u38_start_styles, u38_bow_growth, u38_awareness, u38_practice, u38_trade, u38_chains, u38_quiver_ui, cp318_review, mv317_combat | 69/69 |
| stage_recipes | 8/8 |
| mv317_growth | 7/7 |
| Zusätzlich: Power Shot, Twin Shot und Razor Cut – jeweils Kauf → HUD-Studium → Vergabe → Log-Refold → realer Kampfeinsatz | 3/3 |
| Zusätzlich: E-Matrix um Razor Cut erweitert (33 statt 32 Techniken) | 1/1 |
| **Summe positive Testfälle** | **88/88** |

Die ersten 84 sind wiederholte Produkttests. Die vier zusätzlichen Tests sind gezielte lokale Erweiterungen der Codex-Tests, keine unabhängigen kompletten Spielruns. Die Animationssuite benötigte zwei zunächst nicht in der selektiven Kopie enthaltene Originaldateien; nach Ergänzung vom Remote lief sie 8/8. Die drei zusätzlichen Erwerbsketten verwenden dasselbe kontrollierte Budget und Szenario wie Codex. Sie ergänzen die zehn vorhandenen Durchläufe zu **13 Erwerbsketten (12 konkrete Handbücher plus generischer Schuss)**. Die vollständige E-Matrix umfasst 29 Starttechniken plus Aimed Shot, Quick Shot, Focus Aim und Razor Cut; Codex prüfte die ersten 32, der eigene Zusatz auch Razor Cut. Die zwölf von Codex getesteten E-Kämpfe der neuen sechs Techniken werden ab vorbereitetem P5/Stufe 15 bestritten; dies simuliert keinen Spielaufstieg ab Stufe 1.

Codex berichtet zusätzlich 1.238/1.238 Release-Tests (179 Dateien, 117,2 s) auf `4a7e0f27`, 81/81 isolierte ST-Checks auf HEAD (167 s) und 10/10 Browsertests inklusive schmaler Bühne. Der Remote-Diff zwischen den beiden A0-Ständen bestätigt: ausschließlich `tools/st_live/run_c.mjs` geändert; die korrigierte Erwartung prüft die Auswahlmenge statt der alten Reihenfolge. Das ist keine Produktänderung nach dem Release-Lauf. Eigene Browserwiederholung nicht möglich, da der Chromium-Launcher in diesem Workspace kein installiertes Chromium findet. Update-ZIP und persönliche Installation nicht selbst geprüft. Kein neuer Balance-Datensatz, kein bezahlter Narrator-Test.

## 4. Neue Anschlussbefunde (reproduziert)

### GPT-322-01 · Alttechnik Razor Cut mit Runenbuch (klein, mechanische Konsistenz)

`src/derived.js:weaponNeed` akzeptiert bei impliziten ATK-Nahkampftechniken jede Familie außer bow, solange keine explizite Liste gesetzt ist. Diese Regel existierte bereits in .321; .322 macht die Lücke mit dem neuen Runenbuch (focus, MATK 10 ohne ATK) und dem klassenübergreifend erwerbbaren Razor Cut sichtbar.

Eigene Gegenprobe: Mage Waybinder (Folded Road + Arcane Bolt), Runenbuch durchgehend ausgerüstet. Razor-Cut-Handbuch am regulären Händler gekauft, gelernt und refolded. HUD bot den Angriff an, im echten Kampf wurden 5 STA und **11 physischer Schaden** gebucht (Rohwert `6 + AGI 5×1.50 + ATK 0 = 13.5`). Der Skill ist ausdrücklich Physical/Melee und beschreibt einen Schnitt. Kein Exploit mit hohem MATK; aber unplausible Verbindung zwischen Gegenstand, Skill und Darstellung.

Kleine Empfehlung: bei explizit schneidenden/stechenden Alttechniken (z.B. Razor Cut, analog alte Slash-Karten prüfen) die fachlich passenden Waffenfamilien in Content hinterlegen und die bereits einheitliche Prüfung/Vererbung nutzen. Stab als echte Nahkampfwaffe nicht pauschal ausschließen; nur sinnvoll passende Schlagtechniken. Kein Klassenlock, kein Verbot des Waffenwechsels und keine neue Ausrüstungssonderarchitektur. Gegenprobe: Runenbuch + Schnitt abgelehnt in HUD, Praxis, Lehre und Kampf; passende Klinge auch für Mage zulässig. Keine globale neue Sperre für freie Support- oder unbewaffnete Techniken.

### GPT-322-02 · Stone-Aktivierung und Lernfinalisierung sprechen unterschiedlich (klein)

`src/v4/growth.js:sourceNow` und `grant` prüfen neu lessonGearNeed, `stoneActivation` prüft es nicht. `src/v4/commands.js` bucht infolgedessen erst die Aktivierung.

Gegenprobe: Rogue Blindside mit Dolch, F-Rank Skill Stone of Shot (Precision, reguläres itemProfile). Inventarvorschau sagt „needs a bow in hand“. `previewCommand` liefert trotzdem resolved/ACTIVATES; `playerTurnV4` bucht die Aktivierung. `finalizeGrowth` verweigert korrekt die Vergabe. Keine Lern-Events, kein Verbrauch, keine Spielminute. Mit ausgerüstetem Bogen erzeugt dieselbe Quelle die legale Technik Keen Shot und verbraucht einen Stein. Damit kein Itemverlust oder kostenlose Technik; aber widersprüchliches Systemfeedback und unnötiger Turn-/Erzählpfad.

Kleine Empfehlung: lessonGearNeed auch in stoneActivation unmittelbar nach der bekannten Technik prüfen, mit identischem Grund wie sourceNow; die Finalprüfung unbedingt beibehalten. Als Regression falsche Waffe (refused, kein Aktivierungsauftrag, Stein bleibt) und richtige Waffe (ein Grant/ein Verbrauch). Prüfen, ob ein erlaubter Ausrüstungswechsel im selben Zug vor dem Aktivieren korrekt berücksichtigt wird.

## 5. Freigabeempfehlung und Spieltest

Die sieben Auftragsbereiche sind im Wesentlichen geschlossen. Die zwei kleinen Residuen blockieren keinen normalen persönlichen F/E-Run. Sinnvoll als gemeinsamer Kleinstpatch vor breiterer Freigabe, ohne erneute große Simulationskampagne. Persönlicher Test kann mit .322 starten, sofern der lokale Build wirklich die Version .322 vom geprüften Produktstand enthält. Keine automatische Produktiv- oder Nutzerfreigabe. U38 i120 (Erzählerabweichung ohne persistente Buchung) bleibt ausdrücklich Beobachtung im realen Spiel.

Besonders für den nächsten Test: Warrior Long Measure (Wake Cut + Quick Slash) bzw. Bell Ward (Bell Catch + Guard) auf echtes Spielgefühl und Verteidigungs-/Rüstungstradeoff; Mage Waybinder (Folded Road + Arcane Wave) bzw. Kiln Walker (Forked Ember + Thunderstone) auf taktische Identität. Die freie Entwicklung soll aus tatsächlichem Skill-/Waffeneinsatz, Attributwahl und Kampfevidenz resultieren, nicht fest an den Startstil gekoppelt sein. Das ist architektonisch möglich; ob das gewünschte E-Klassenangebot bei absichtlich gelenktem natürlichen Spiel zuverlässig entsteht, braucht weiter persönliche Spielerfahrung. Die C2-Entscheidungen (75 statt 50 PP, Aimed STA 8) lösen technische Evolutionsprobleme, sagen aber nichts Abschließendes über gefühltes Tempo oder relative Stärke. Die frühere Balance ist kein neuer statistischer Nachweis für die sechs Karten. Zunächst spielen und dokumentieren; keine große Balancekampagne ohne neuen Bedarf bzw. C/D-Erweiterung.

**Produktcode und A0 in diesem Gegenreview unverändert.**
