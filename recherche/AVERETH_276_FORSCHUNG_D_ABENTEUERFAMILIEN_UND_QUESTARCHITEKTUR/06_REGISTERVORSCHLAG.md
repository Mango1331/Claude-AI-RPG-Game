# Forschung D · Beleg 06 · Pflegevorschlag für das zentrale Ideenregister

**Status:** Vorschlag. `ideenregister/register.json` wurde **nicht** geändert. Das Register entstand parallel zu diesem Auftrag in der H-Konsolidierung (`6823a292`). Nach [01 · Ideen- und Entscheidungsregister](../../01_ARBEITSWEISE_GPT_CODEX.md#ideen-und-entscheidungsregister) erfolgen Änderungen nur dort, danach `python3 -I ideenregister/register.py --schreiben`. Bei der Veröffentlichung lief die Registerprüfung fehlerfrei (`OK`).

Alle Empfehlungen sind als **Reviewer (Claude, Forschung D)** zu kennzeichnen, nicht als Nutzerentscheidung. Entscheidungsstände bleiben unverändert, bis der Nutzer entscheidet.

## 1. Ergänzungen bestehender Einträge

Ein gemeinsamer neuer Beleg für alle Einträge unten:

```json
["Forschung D (.276): Abenteuerfamilien und Questarchitektur", "recherche/AVERETH_276_FORSCHUNG_D_ABENTEUERFAMILIEN_UND_QUESTARCHITEKTUR.md"]
```

| Eintrag | Vorschlag für `rest` / `einwaende` / `siehe` | Bericht |
|---|---|---|
| QUEST-01 Neue Familien | `einwaende` (Empfehlung): Zielbausteine mit Ankern bei der Veröffentlichung; Phase 1 Erkundung und Suche/Bergung, Phase 2 Rettung/Eskorte/Lieferung/Einzelziel, Phase 3 Schutz/Ermittlung/gewaltfreie Lösung. `siehe`: QUEST-09, QUEST-10, QUEST-12 (neu). | §0, §8, §9, §15 |
| QUEST-02 Lieferung/Eskorte | `einwaende` (Empfehlung): keine Reaktivierung der Altprofile; Rückkehr als `HANDOVER` (Gildenfracht, Empfänger-ID) und `BRING` (Person-ID) in Phase 2. `rest` präzisieren: „Empfänger als Entitäts-ID; Schützling und Auftraggeber ohne Lohnanteil; Engine-Unmöglichkeit“. | §9.5 |
| QUEST-03 Überlappende Jagden | `einwaende` (Empfehlung): „Spezifisch vor allgemein“ ohne Verbrauchsbuchhaltung. Ein Individuum, das zum Todeszeitpunkt Ziel eines aktiven Einzelauftrags war, zählt nicht für die Populationsjagd. Entscheidend sind nur Annahme- und Todeszug; kein Neuverteilen nach Abbruch. Offline-Beleg: Prototyp S9. | §8.4 |
| QUEST-05 Boardzusammensetzung | `einwaende` (Empfehlung): ein variabler Platz für neue Familien; fällt er aus, wird er eine Jagd, kein zweiter Vollaufruf. | §14, N1 |
| QUEST-06 Board bei Ankunft, Gerüchte | `siehe`: QUEST-10. Präzisierung: Gerüchte werden nur zum Auftrag, wenn sie der Gilde belegt bekannt sind (örtliche Anliegen). | §10.3 |
| QUEST-09 Meilensteine, alternative Wege | `einwaende` (Empfehlung): höchstens drei Ziele, höchstens zwei alternative Vollbedingungen, eine vordefinierte Teilstufe; Einrasten vorübergehender Lagen als Engine-Event; Fristen mit Zugkontext. Leitplanke bleibt. | §8, §11 |
| QUEST-10 Kausale Folgeaufträge | `einwaende` (Empfehlung): „örtliche Anliegen“ als Eingabe des Board-Generators, nur aus belegtem Gildenwissen, höchstens 1 je Board, alle Bezüge als IDs. | §10.3 |
| PROG-08 Tatenbuch | `einwaende` (Empfehlung): Tatschlüssel aus Verträgen und Vorhaben über vorhandenes `career.recorded` aufzeichnen; Wirkung auf die Klassenqualität entscheidet E. | §12 |
| KAMPF-07 Kapitulation | `bedingung` ergänzen: Ob Flucht oder Kapitulation bestimmte Verträge erfüllen, ist eine eigene Nutzerentscheidung (Forschung D, N6). | §9.6, N6 |
| WELT-07 Erkundungsvielfalt | `siehe`: QUEST-01 (Erkundungsverträge als ein Baustein). | §9.1 |

## 2. Neuer Eintrag

Nächste freie Kennung der Domäne QUEST ist QUEST-12 (keine stillgelegten QUEST-Kennungen).

```json
{"id": "QUEST-12", "domaene": "QUEST",
 "titel": "Persönliche Vorhaben: vom Spieler ausdrücklich gesetzte, von der Engine verfolgbare Ziele (Stufe 3)",
 "status": "nicht umgesetzt",
 "entscheidung": {"stand": "vorgeschlagen", "durch": "Reviewer (Claude, Forschung D)", "hinweis": "Nutzerentscheidung N5"},
 "besitzstand": "", "rest": "Planner-Befehl mit Spielerzitat; ein Zielbaustein auf vorhandene IDs; kein Lohn, standardmäßig kein XP; Tatenbuch bei Erfolg",
 "beobachtung": "", "bedingung": "Zielbausteine Phase 1/2 (QUEST-01, QUEST-09)",
 "leitplanke": "Nie aus NPC-Bitte, Erzählung oder Extractor angelegt; keine Privatquest-Formalisierung (ENT-06); keine Arbeitsnachweise",
 "einwaende": [], "spielerwunsch": "",
 "forschung": "D", "codebelege": [], "siehe": ["QUEST-01", "PROG-08", "UI-I2"], "klassifikation": "", "kennungen": [], "aliase": [],
 "belege": [["Forschung D (.276), §10.1 und Beispiel B10", "recherche/AVERETH_276_FORSCHUNG_D_ABENTEUERFAMILIEN_UND_QUESTARCHITEKTUR.md"]]}
```

## 3. Keine Änderung an Entscheidungen

ENT-02, ENT-06, ENT-20, ENT-24, ENT-31 und ENT-56 bleiben gültig. Der Bericht respektiert sie ausdrücklich (§6, §10.1). Kein Vorschlag belebt einen verworfenen Ansatz wieder.
