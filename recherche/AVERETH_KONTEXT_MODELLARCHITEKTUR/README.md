# Avereth · Experimentelle Kontext- und Modellarchitektur

Forschungsbericht zum Auftrag „Experimentelle Kontext- und Modellarchitektur“. Baseline `6a32b6ca`
(Engine 4.3.0-c.6.6.298), Experimentbranch `experiment/context-model-architecture` (Stand `53fc3f3e`).
Keine Produktintegration, keine Kanonänderung, keine Produktfreigabe.

## Kernaussagen

1. **Die Wartezeit ist fast nur Ausgabelänge.** Auf Featherless kostet jedes ausgegebene Token ≈ 55 ms; der
   Prompt spielt kaum eine Rolle. Ein Zug braucht im natürlichen Spiel 45,2 s Modellzeit, der erste sichtbare Text
   kommt nach 26,6 s – **weil Streaming abgeschaltet ist**. Mit Streaming wäre der erste Text nach ≈ 4–6 s da
   (Hochrechnung; mit Planner ≈ 10–12 s). Das ist der mit Abstand größte Hebel und eine Einstellung, kein Umbau.
2. **GLM-5.3-Flash mit `low` bleibt für alle Rollen die richtige Wahl.** Kein anderes geprüftes Modell war für
   Planner oder Extractor gleich gut und gleich kurz. Beim Narrator lag keine Variante verlässlich vorn; die
   Erzählqualität streut zwischen zwei Generierungen stärker (≈ 1,2 Punkte von 10) als zwischen Varianten.
3. **Wichtiger Fund zur Reasoning-Stufe:** Die Chatvorlage von GLM-5.3(-Flash) kennt nur `low` und `high`; **jeder
   andere oder fehlende Wert bedeutet maximales Reasoning**. Für die ST-Quelle `custom` wirkt die
   Preset-Einstellung nicht; nur die Body-Parameter der Verbindung zählen. Prüfung M-1 vor allem anderen.
4. **Kürzerer Kontext lohnt sich hier nicht.** Der situative Erzählervertrag spart 8 % Prompt, kostet aber
   Engine-Treue; 2 oder 6 statt 4 Verlaufszüge bringen nichts. Die Vertragsteile sind Schutzregeln, keine Redundanz.
   Echte Doppelungen im Engine-Block sind klein und deterministisch zu beheben.
5. **Die Langzeiterinnerung ist bereits identitäts- und ortsgebunden.** Die Bewerter fanden keine Fehler aus
   Vergessen, aber modellunabhängige Fehlerklassen (erfundene Käufe/Treffer, vorweggenommene Prüfungen,
   Engine-Begriffe in der Prosa, Kupfer als Geld) und die bekannte Lücke der Systemzüge (AP-04: 26,8 % der Züge).

## Empfehlungen

| Ansatz | Ergebnis | Empfehlung |
|---|---|---|
| Narrator-Streaming (Preset) | erster Text ≈ 24 s → ≈ 4–6 s (Hochrechnung) | **übernehmen** nach eigener Probe M-2 (AP-12/N1) |
| GLM-5.3-Flash `low` in allen Rollen | beste und robusteste Wahl | **beibehalten** |
| Prüfung, dass `low` ankommt (M-1) | Vorlage: nur `low`/`high` gültig | **übernehmen** (sofort, manuell) |
| Rollenmodelle und Reasoning je Rolle (Mechanismus) | funktioniert, opt-in, ohne stille Wechsel | **übernehmen als Experteneinstellung** nach M-1, Standard unverändert |
| Narrator `high` | ≈ +13 s je Zug, Qualitätsgewinn nicht bestätigt | **nicht übernehmen** (höchstens persönliche Option) |
| `minimal` / `medium` | auf OpenRouter ≈ `low`; auf Featherless maximal | **verwerfen** |
| Situativer Erzählervertrag | −8 % Prompt, mehr Engine-Verstöße | **verwerfen** |
| Verlaufstiefe 2 oder 6 | kein Gewinn | **verwerfen**, bei 4 bleiben |
| Extractor `compact` | keine kürzere Ausgabe | **verwerfen** |
| Andere Modelle für Extractor/Planner | ungenauer oder 3–4× längere Ausgabe | **verwerfen** |
| DeepSeek-V4.1-Flash als Narrator | nicht stabil besser, ≈ +9 s, mehr Ausreißer | **verwerfen** (Reserve, falls GLM ausfällt) |
| Kimi, Gemma, MiMo, GLM-5.3 als Narrator | langsamer, teurer oder schlechter | **verwerfen** |
| Doppelungen im Engine-Block entfernen (5 Punkte, 02 §7) | klein, deterministisch | **weiter untersuchen** im Korrekturstrom |
| Lore hinter den Vertrag (Cachefähigkeit) | nur bei cachefähigem Tarif wirksam | **zurückstellen** |
| Zusammenfassendes Gedächtnis | Risiko ungebuchter Fakten, kein Bedarf belegt | **verwerfen** |
| Rollenverschmelzung, Router-Modelle | kein Anlass | nicht verfolgt |
| Budget-Guard und OpenRouter-Runner | 670 Aufrufe, 0 Abweichungen | **übernehmen als Forschungswerkzeug** |

## Kosten

670 OpenRouter-Aufrufe, **0,511 USD** von 5,00 USD Hard Cap. Jede Abrechnung über `/generation` nachgeprüft
(0 Abweichungen); Schlüsselverbrauch vorher/nachher stimmt auf 10⁻⁹ USD mit dem Ledger überein. Keine Aufrufe über
Featherless, kein Schlüssel gelesen oder gespeichert.

## Offene Nutzerentscheidungen

E-1 Rollenmodelle übernehmen · E-2 Streaming einschalten · E-3 Narrator `high` · E-4 Doppelungen an den
Korrekturstrom · E-5 Lore-Reihenfolge. Details und Empfehlungen in 06.

## Inhalt

| Datei | Inhalt |
|---|---|
| [01_AUSGANGSARCHITEKTUR_UND_PROMPTS.md](01_AUSGANGSARCHITEKTUR_UND_PROMPTS.md) | Rollen, Promptzusammensetzung, Redundanzen und Lücken, vorhandene Erinnerung |
| [02_ANSAETZE_UND_IMPLEMENTIERUNG.md](02_ANSAETZE_UND_IMPLEMENTIERUNG.md) | Implementierung im Experimentbranch, alle Ansätze mit Ergebnis, verworfene Wege |
| [03_MODELLE_UND_PROVIDER.md](03_MODELLE_UND_PROVIDER.md) | Featherless-Verfügbarkeit, Reasoning-Verhalten, Empfehlung je Rolle |
| [04_MESSUNGEN_UND_KOSTEN.md](04_MESSUNGEN_UND_KOSTEN.md) | Methode und Grenzen, Messwerte, Featherless-Hochrechnung, Kosten und Abgleich |
| [05_QUALITAET.md](05_QUALITAET.md) | mechanische Prüfung, zwei Runden Blindbewertung, Streuung, Fehlerklassen |
| [06_FEATHERLESS_TEST_RISIKEN_UEBERSCHNEIDUNGEN.md](06_FEATHERLESS_TEST_RISIKEN_UEBERSCHNEIDUNGEN.md) | Prüfungen im eigenen Spiel, Risiken, Entscheidungen, Parallelaufträge |
| `beispiele/` | Originalanfrage und Antworten (Narrator ivo:288), Extractor ivo:211, Planner ivo:45 |
| `daten/` | Rohergebnisse aller Läufe, Ledger, Blindpakete mit Schlüssel und Noten, Analysen |
| `werkzeuge/` | Analyse- und Experimentskripte (Beschreibung in `werkzeuge/README.md`) |
