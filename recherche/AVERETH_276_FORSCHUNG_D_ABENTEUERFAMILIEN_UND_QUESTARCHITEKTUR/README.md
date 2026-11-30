# Forschung D · Belegordner

Belege zum Bericht [Forschung D: Abenteuerfamilien und Questarchitektur](../AVERETH_276_FORSCHUNG_D_ABENTEUERFAMILIEN_UND_QUESTARCHITEKTUR.md). Forschungsstand, kein Kanon und keine Produktfreigabe.

**Stand:** Zwischensicherung mit den Belegen 01–04 und dem Prototyp. Beleg 05 und der Abschlussbericht folgen im nächsten Commit.

| Beleg | Inhalt |
|---|---|
| [01 · Ist-Analyse und Codebelege .276](01_IST_ANALYSE_CODEBELEGE_276.md) | Gildenboard, Verben, Annahme, Überlappung, Fortschritt, Abgabe, Threads, Tatenbuch, Familienstatus mit Zeilenbelegen auf `d2a4ba58` |
| [02 · Historische Entscheidungen und wiedergefundene Ideen](02_HISTORIE_UND_WIEDERGEFUNDENE_IDEEN.md) | Lieferung/Eskorte, Privataufträge, Jagdregeln, E-Rang, Party, Ort/Reise, H-Register |
| [03 · Befunde aus User01–User20](03_USER01_USER20_QUESTBEFUNDE.md) | 43 Quest- und Abenteuerbefunde mit Quellen und Muster |
| [04 · Vergleich mit anderen Rollenspielen](04_EXTERNE_QUELLEN_UND_VERGLEICH.md) | Storylets, emergente Simulation, Questgenerierung, Tabletop, Open World, LLM-Erzählung; Beispiel/Prinzip/eigener Vorschlag getrennt |
| [05 · Beispielabenteuer](05_BEISPIELABENTEUER.md) | Durchgespielte Machbarkeitsbeispiele je vielversprechender Familie |
| [prototyp/](prototyp/) | Isolierter Offline-Prototyp der Zielbausteine gegen den unveränderten .276-Fold, Ausgabe 33/33 |

## Prototyp reproduzieren

```bash
git worktree add --detach ../avereth276 d2a4ba580d5c4f5113994746bf5f48b801e61443
```

```bash
node recherche/AVERETH_276_FORSCHUNG_D_ABENTEUERFAMILIEN_UND_QUESTARCHITEKTUR/prototyp/pruefe_zielbausteine.mjs ../avereth276/avereth-engine
```

Der Prototyp importiert ausschließlich vorhandene Enginemodule (`state.js`, `guild.js`, `living.js`, `knowledge.js`, `commands.js`, `tests/helpers.js`) und die Testfixture `tests/v4/fixtures/run13_boards.json`. Er verändert den Checkout nicht und stellt keine Provideranfragen. Seine Prototyp-Events (`objective.met`, `deed.credited`, `venture.closed`) existieren im Produkt nicht; sie liegen in einem getrennten Ledger.
