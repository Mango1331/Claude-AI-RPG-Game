# Avereth – Balancing II: Korrekturen und erste mechanische Optimierungen

Stand 18.12.2026 · Produktbasis A0 .314 (`10653b2d`) mit PULSE II, unverändert · Simulation `experiment/adventure-simulation-lab`, Etappen `0c414753`, `51d43658`, `00007be5` (Rohdaten-README `7db39c3a`), Korrekturen nach Gegenreview `6fb8ffb5`, `3326982f` · keine LLM-, OpenRouter- oder kostenpflichtigen Aufrufe · keine Integration in A0

Zweite Balancingrunde für Rang F und E. Grundlage ist das GPT-Gegenreview zu [Balancing I](../AVERETH_BALANCING_I_KAMPFGRUNDLAGEN/README.md) (BAL-I-01 bis -07). Die Runde korrigiert zuerst den Simulator und misst dann kleine mechanische Hebel einzeln und kombiniert. **Kritische Treffer und Trefferchancen sind unverändert; sie sind Thema von Balancing III.** Alle Empfehlungen sind Vorschläge. Es gibt keine Balanceentscheidung ohne Nutzerfreigabe.

| Teil | Inhalt |
|---|---|
| [01 Simulationskorrekturen](01_SIMULATIONSKORREKTUREN.md) | BAL-I-01 bis -07: Spielerpolitik `tactical`, Startlevel, Angebote und Wahl, Attribute budgetgleich, E-Kontrollen, Rohdaten |
| [02 Einzelne Hebel](02_HEBEL.md) | Grundangriff 3 STA, Trank als Nebenaktion, relative Heilung, Levelskalierung, Signaturen nach Art, regionale Banditen, Guard des Kriegers, Ketten, frühes F |
| [03 Kombination und Laufbahn](03_KOMBINATION_UND_LAUFBAHN.md) | Kombinationen A und B, Elite/Boss, F→E-Laufbahnen, Todesursachen, Auftragsrisiko, Jagdgruppen nach Produktregel, Vergleich mit Runde I |
| [04 Empfehlungen](04_EMPFEHLUNGEN.md) | Wirkung je Aufwand, Empfehlungen, offene Entscheidungen, Grenzen, Reproduktion |
| [Gegenreview und Stellungnahme](04_EMPFEHLUNGEN.md#gpt-gegenreview-balancing-ii--18122026) | GPT-Gegenreview BAL-II-01 bis -08 (Astra, Sol) und [Stellungnahme](04_EMPFEHLUNGEN.md#stellungnahme-zum-gegenreview-bal-ii-01-bis-08): Korrekturen der Spielerpolitik, Kontrollreihen, Vergleichsgrundlagen für Balancing III |

Umfang: etwa 151 000 simulierte Einzelkämpfe und Ketten in neun Reihen und 5 376 F→E-Laufbahnen in drei Reihen. Alle Vergleiche laufen auf gepaarten Seeds. Rohdaten und Configs liegen im Laborbranch unter `tools/sim/results/balancing2/` und `tools/sim/configs/balancing2/`, siehe [04 §Reproduktion](04_EMPFEHLUNGEN.md#reproduktion).

## Kurzfassung

**1. Runde I war vor allem zu hart gemessen.**
- Der alte Spieler trat auch in Reichweite vor, trank ohne Nutzen und floh zu spät. Die neue Politik `tactical` halbiert den Tod in der Kampfbrücke etwa (Krieger 35 → 16 %, Schurke 25 → 6 %).
- Das Auftragsrisiko war nach dem Level *nach* dem Auftrag einsortiert. Nach Startlevel und mit vernünftigem Spieler kostet ein Fenster +4 bis +6 etwa jeden zehnten Versuch, nicht sieben von zehn.
- Dauerhafter Tod auf dem Weg nach E, Krieger / Magier / Schurke:

| | Runde I | Runde II, Produkt | Runde II, Kombination A |
|---|---|---|---|
| Dauerhafter Tod F→E | 54 / 29 / 31 % | 22 / 23 / 12 % | 12 / 20 / 8 % |
| Fenster +4 bis +6 | 69 % | 9 % | 5 % |
| Fenster +1 bis +3 | 23 % | 3 % | 2 % |

**2. Kleine Regeln bewegen viel, wo sie die richtige Ursache treffen.**
- **Trank als Nebenaktion:** der wirksamste Trankhebel, fast ohne neue Tode; gleichstufige Elite wird lösbarer (Tod auf L12, noch F: 7 → 1 %; auf L18, E: 4 → 2 %). *Präzisiert nach dem Gegenreview: Die alte Spielerpolitik hat den Hebel unterschätzt; siehe [Stellungnahme zum Gegenreview](04_EMPFEHLUNGEN.md#stellungnahme-zum-gegenreview-bal-ii-01-bis-08).*
- **Guard als Nebenaktion:** stärkster Einzelhebel des Kriegers (204 Siege mehr, keiner weniger); wirkungslos gegen Magie.
- **Signatur nach Art (Bandit ab L10):** Der einzelne Bandit L5–9 fällt von 43–49 % auf 3–9 % Verlust; der trainierte Wächter bleibt hart.
- **Regionale Straßenbanditen:** wirkt nur in der Laufbahn, dort auf die häufigste Todesursache der *gemischten* Simulation. *Präzisiert: Straßentode entstehen vor allem auf Wegen zu Laborersatzaufträgen; auf echten Gildenjagden überwiegt der Jagdort.*
- **Kombination A** aus diesen vier und dem Grundangriff 3 STA: Laufbahntod gepoolt 19 → 14 % (+1/−12 Paare), Krieger 25 → 12 %, Banditentode 30 → 17. Kein Hebel kostet irgendwo einen Sieg. *Nach den Korrekturen des Gegenreviews: 18 → 11 % (+3/−16).*

**3. Was nicht oder anders wirkt.**
- **Grundangriff 3 STA:** kein einziges Ergebnis anders. In den gemessenen Einzelkämpfen und Ketten bindet HP vor STA. *Präzisiert: In d6 nicht isoliert gemessen; vereinzelt endet der Krieger in Ketten mit 0 STA.*
- **Relative Heilung:** halb so wirksam wie der Trank als Nebenaktion, mit vereinzelt neuen Toden.
- **Quadratische Levelskalierung 0,003:** macht den Levelabstand wieder wichtig, aber E-Kämpfe und Elite deutlich schwerer. Zu stark; schwächer oder erst ab der Ranggrenze neu messen.
- **Größere frühe Jagdgruppen:** erhöhen das frühe Risiko wie gewollt, aber fast nur über Aquatische Gruppen.
- **Kombination B** (A + Skalierung + Gruppen) landet wieder beim Risiko des Produkts und verschiebt es zu Magier und Schurke.

**4. Was bleibt.**
- Fast alle Laufbahntode fallen vor L10: Banditen auf der Straße und Goblingruppen am Jagdort. *Präzisiert: Ohne Laborersatz überwiegen Tode am Jagdort deutlich (42 zu 16).*
- Zwei Banditen bleiben die härteste gleichstufige Situation (77–87 % Verlust). Ursache ist die Zahl, nicht die Technik.
- Der Krieger hat gegen magische Gegner keine Antwort außer Reichweite. Das ist eine offene Designentscheidung, siehe [04](04_EMPFEHLUNGEN.md#offene-entscheidungen).

## Stand der Arbeit

| Etappe | Inhalt | Laborcommit |
|---|---|---|
| 1 Simulationskorrekturen | `tactical`, Startlevel, Angebote, PULSE-Wahl, Attribute, E-Kontrollen, Rohdaten Runde I und II | `0c414753` |
| 2 Designvarianten | schaltbare Laborregeln im echten Mechanikpfad, ohne Schlüssel exakt Produkt; eigene Vornamen für Gruppen | `51d43658` |
| 3 Zweite Simulationsrunde | d1–d8: Hebel einzeln und kombiniert, Elite/Boss, Krieger, Ketten, Laufbahnen, Signaturen, Gruppenbrücke | `00007be5` |
| Gegenreview | Trankbewertung und Aktionskosten, Flächenschätzung, gültige Eröffnung, Gilde gegen Laborersatz, Sieg/Flucht/Tod getrennt; Kontrollreihen r0–r8 | `6fb8ffb5`, `3326982f` |
| 4 Dokumentation | dieser Bericht | – |

Geprüft wurden nur die geänderten Simulationsfunktionen (`node tools/sim/cli.mjs test`, 65 von 65). Keine Produkttestsuite, keine Release-Prüfung.
