# A0 und K1 auf vier Seedpaaren (Claude-Abschlussvergleich)

Vor der ersten Provideranfrage festgelegt. Methode, Paarfolge und Grenzen übernehmen den Codex-Plan unverändert
(`testrun_10b/openrouter-20261207-codex-konsolidierung/auswertung/VERGLEICHSPLAN.md`). Es ist ein neuer, getrennter Vergleich.
Die vier kurzen Codex-Starts von K0 und A0 bleiben eigene historische Präfixe und werden nicht fortgesetzt.

| Arm | Commit | Herkunft |
|---|---|---|
| A0 | `851f6278268222d7be73aa454c069f900884486c` | Reguläre .287 |
| K1 | `3eed710d039b9adddc82376a7119b63bbcebdf73` | Claude-Kandidat auf `experiment/287-codex-ab-control-optimisation` |

- Paare:
  - 24041 Warrior, A0 zuerst;
  - 24042 Mage, K1 zuerst;
  - 24046 Rogue, A0 zuerst;
  - 24049 Warrior, K1 zuerst.

  Jeder Partner startet nach dem Ende seines Vorgängers. Die vier Paare laufen nebeneinander.
- Grenzen je Kampagne:
  - 80 Eingaben einschließlich Erschaffung;
  - 150 Minuten;
  - Anteil 0,36 USD.

  Ein natürliches Ende zählt. Dazu gehören Tod und wiederholter Modellfehler.
- Kostenwächter:
  - globale Obergrenze 2,95 USD, Schlussreserve 0,03 USD, Zugreserve 0,028 USD;
  - neuer Abrechnungsstart (Schlüsselverbrauch beim ersten Aufruf), eigenes Ledger;
  - keine Erweiterung.
- Modell und Route:
  - `z-ai/glm-5.3-flash`, Route `wafer/us`;
  - Reasoning low für Spielmodell und Testspieler;
  - Fallback deaktiviert, kein Streaming.
- Identisch für beide Arme:
  - ST 1.19.1 (`82b64a45`), Karte, Lore, Preset und Weltinhalte;
  - Persona aus dem Seed;
  - offene Anleitung `roadside_livelihood`;
  - Lesepause 2 s;
  - instrumentierter Runner mit denselben SHA-256-Werten wie in der Codex-Studie (`run_live` `aba59399…`, `driver` `73dc2dd1…`, `openrouter` `2ce869a7…`, `players` `164af761…`, `blind_playability` `232a245f…`, Anleitung `3c065189…`).
- Die Arme unterscheiden sich nur im Produktcode und im Extractorvertrag von K0 (`found_dead`). Die Planneranfrage ist auf derselben Runde bytegleich.
- Keine vorgeschriebenen Journeys, keine Testfallfolgen. Der Modellspieler wählt selbst. Keine Produktänderung während eines laufenden Runs. Ein Fehler, der zwischen Läufen behoben wird, ergibt einen eigenen Kandidaten K2 mit eigener Serie.
- Lesung nach den Codex-Bewertungsregeln (`BEWERTUNGSREGELN.md`):
  - Absicht und Erzählung getrennt von Zustand und Folgezug;
  - Urteil je Eingabe;
  - Paare zusätzlich bis zur kürzeren Länge;
  - Primärursachen getrennt von Folgefehlern;
  - Nenner für jede Gelegenheitsart: Identität, Präsenz, Suche, Zahlung, Übergabe, Reise.

  K1-spezifisch wird markiert, ob eine Gelegenheit der verbesserten Klassen natürlich entstand (Wahrnehmung beim Ortswechsel, Rückkehr Zurückgelassener, Jagd-/Suchergebnis und Ausfall, Empfänger einer Zahlung). Fehlende Gelegenheiten werden ausgewiesen.
