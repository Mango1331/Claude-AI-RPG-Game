# Avereth · Hybride Kampfarchitektur: Grundlagenforschung und Experiment „Kampfregie“

**Forschungsbericht · 16.12.2026 · Basis .302 (`experiment/211-openrouter-helper-single-runner` @ `8a79798b`)**
**Experimentierbranch:** `experiment/hybrid-combat-architecture` (Prototyp, nicht integriert)

Keine bezahlten Modellaufrufe, keine Integration in den Produktbranch, keine Replay-Migration, keine vollständige historische Testsuite. Handelsforschung und selektive Kontextübernahme sind nicht berührt. Alle Empfehlungen sind Vorschläge für die **unabhängige GPT-Gegenprüfung** und die **Entscheidung des Nutzers**.

---

## Kurzfassung

1. **Die Kampfmechanik braucht kein Modell mehr.**
   - Die Engine löst jede Kampfeingabe vollständig und deterministisch in ≈ 0,1 ms auf. Ein ganzer Kampf mit XP, Beute, Quest und Erinnerung dauert 26 ms.
   - Die Bühne spielt ihn allein aus den Buchungen.
   - Trotzdem kostet jede Kampfeingabe heute einen Erzähler- und einen Extraktoraufruf hintereinander. Das sind 7,7 s (II-B) bis 38–45 s (persönliches Spiel) Wartezeit je Runde.
2. **Der Extraktor liefert im Kampf wenig.**
   - 49–61 % der Kampfantworten bringen keinen Beitrag, Runden in der Kampfmitte ohne Spielertext praktisch nie einen.
   - Was die Welt aus einem Kampf braucht (Tote, XP, Beute, Gold, Quest- und Dungeonfortschritt, Kampferinnerung), bucht die Engine bereits selbst.
   - Wertvoll ist X vor allem am **Kampfende** und bei **eigenen Worten**.
3. **Das Experiment „Kampfregie“** fügt einen Schritt ein, der nach der Auflösung entscheidet, **wann** eine Runde erzählt wird.
   - Er liest nur gebuchte Daten: Wendepunkte wie Boss wankt, Begleiter fällt, letzter Gegner, Ansprechbare, Kampfende, Tod, Entwicklung.
   - Kein Modell, keine Wortliste.
   - Was an diesem Moment geschieht, bleibt beim Erzähler. Eigene Worte und der Schalter „Runde erzählen“ erzählen immer.
   - Lokale Runden laufen über den vorhandenen Panel-Pfad von Gilde und Handel. Der nächste erzählte Zug erhält die stillen Runden als kompakten Block `combat_since`.
   - Umfang: ein neues Modul mit 218 Zeilen, etwa 30 Zeilen Anbindung.
4. **Ergebnis über das Archiv** (93 Kampfeingaben, 50 Kämpfe):
   - **Hybrid:** 28 Eingaben lokal, −26 % Modellzeit im Kampf, 78 % der Kämpfe mit genau einer Erzählung.
   - **Mechanisch:** 78 lokal, −72 %.
   - Eine lokale Runde ist in der Sandbox schon ohne Modellzeit 3–4,5 s früher ruhig als eine erzählte.
   - Je Sitzung ist der Effekt klein (3–5 % der Modellzeit), weil Kämpfe im Archiv kurz und selten sind. Der Gewinn liegt in der **Taktzeit des Kampfes**.
5. **Was verloren geht, ist benannt und klein.**
   - Im Hybridmodus hätten 4 von 28 lokalen Zügen einen Weltbeitrag aus der Prosa verloren (ein Schwert, ein Horn mit Hornsignal, der Respekt eines Helfers) und einer eine wirksame NPC-Absicht (ein junger Wolf hätte abgewartet).
   - Das Kampfende bleibt erzählt; dort sitzen die meisten Weltbeiträge (15 von 44 Enden).
   - Der mechanische Modus verliert das Weltgedächtnis der Kampfenden aus der Prosa (19 von 78).
6. **Nicht beurteilbar ohne echte Antworten:** Erzählqualität, Aufnahme von `combat_since` durch den Erzähler, gefühltes Tempo mit Featherless → [Naturtest](07_ENTSCHEIDUNGEN_UND_INTEGRATION.md#4-plan-für-den-gemeinsamen-naturtest).

**Empfehlung:**
- Persönlichen Naturtest mit der Kampfregie durchführen.
- Danach **hybrid** als Standard. `narrated` bleibt gleichwertiger Modus, `mechanical` dient Spieltests und Routinejagden.
- Vorher: kompakte Quittung, Kanonregel zur unerzählten Kampfrunde und Entscheidung zur Kampfzeit.

## Inhalt

| Kapitel | Inhalt |
|---|---|
| [01 Analyse der bestehenden Kampfarchitektur](01_ANALYSE_BESTEHENDE_KAMPFARCHITEKTUR.md) | Ablauf, Engine gegenüber X, Erzähler, Bühne, Erweiterbarkeit, bindende Regeln, Nutzerstimmen |
| [02 Varianten und Experiment](02_VARIANTEN_UND_EXPERIMENT.md) | A/B/C, wer entscheidet wann erzählt wird, verworfene Alternativen, Kampfregie im Detail |
| [03 Messungen](03_MESSUNGEN.md) | gemessen, aufgezeichnet und geschätzt getrennt; Replay, Sandbox, Tests, Vergleichstabelle, Grenzen |
| [04 Spielgefühl und Spielerfreiheit](04_SPIELGEFUEHL_UND_SPIELERFREIHEIT.md) | Kampfabläufe je Modus, Tempo, Verständlichkeit, Freiheit, Hypothesen, klassische Muster |
| [05 Zielarchitektur](05_ZIELARCHITEKTUR.md) | Schichten, Invarianten, Modi, Erweiterungspunkte, Folgearbeiten |
| [06 Überflüssige Komponenten, Risiken, Grenzen](06_KOMPONENTEN_RISIKEN_GRENZEN.md) | was entfallen kann, was nicht; Risiken mit Gegenmitteln |
| [07 Entscheidungen und Integration](07_ENTSCHEIDUNGEN_UND_INTEGRATION.md) | E1–E10, Status je Ergebnis, Integrationsschritte, Plan für den Naturtest |
| [08 Prüfung](08_PRUEFUNG.md) | adversariale Prüfung des Prototyps und der Zahlen, Befunde und Behebung |
| [SICHTUNG.html](SICHTUNG.html) | interaktive Sichtung der Sandbox-Screenshots |
| [daten/](daten/README.md) · [werkzeuge/](werkzeuge/README.md) | maschinenlesbare Ergebnisse, Offline-Skripte |

## Vorgehen

1. **Analyse** des Produktcodes .302 in sechs Bereichen: Zugpipeline, Engine, Extraktion und Weltgedächtnis, Erzählerkontext, Bühne, frühere Forschung und Entscheidungen. Dazu eine externe Recherche zu klassischen RPG-Systemen und LLM-Spielleitern.
2. **Messung** offline über die archivierten Kampfzüge (II-B .298, persönliche Fixtures .270–.288). X-Kontrafaktum durch die echte Produkt-Extraktion.
3. **Prototyp** auf dem Experimentierbranch, mit gezielten Tests, Node-Läufen auf echten Kampfzuständen, Replay des echten Regie-Codes über das Archiv und einer isolierten SillyTavern-Probe mit Mock-Antworten.
4. **Adversariale Prüfung** in vier Bereichen (Pipeline und UI, Kampfsemantik, Kanon, Messdaten), jeweils mit Gegenprüfung → [08](08_PRUEFUNG.md).

**Datengewichtung:** Maßstab für Spielgefühl und Wartezeit sind die persönlichen Läufe. II-B ist schneller und billiger, sein Stub-Spieler schrieb im Kampf aber nie eigenen Text.

## Branches

| Branch | Stand | Rolle |
|---|---|---|
| `experiment/hybrid-combat-architecture` | siehe [08](08_PRUEFUNG.md#stand-des-experimentierbranchs) | Prototyp |
| `experiment/211-openrouter-helper-single-runner` | `8a79798b` (.302) | Basis, unverändert |
| Handels- und Kontext-Branches | unverändert | nicht berührt |
