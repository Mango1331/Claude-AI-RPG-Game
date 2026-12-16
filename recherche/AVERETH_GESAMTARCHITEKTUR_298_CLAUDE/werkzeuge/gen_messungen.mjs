// Erzeugt MESSUNGEN.md: handgeschriebener Kopf plus alle Messungen der zehn Bereiche aus results/*.json.
import fs from 'node:fs';
const SP = '/tmp/claude-0/s/736343001774/scratchpad';
const OUT = process.argv[2];
const esc = s => String(s ?? '').replace(/\|/g, '\\|');
let md = `# Messungen und experimentelle Belege · Gesamtarchitekturprüfung A0 .298 (Claude)

Zurück zum [Hauptbericht](README.md) · [Befunde](BEFUNDE.md) · [Werkzeuge](werkzeuge/README.md)

## Umgebung und Regeln

- **Produktstand:** A0 \`.298\`, Branch \`experiment/211-openrouter-helper-single-runner\`, HEAD \`6a32b6ca\`, als losgelöster Worktree unter \`/home/user/a0\`. Auf A0 wurde nichts geändert. Prototypen liefen auf Kopien außerhalb des Produktcodes; ihre Änderungen liegen als Diff unter [werkzeuge/prototypen](werkzeuge/prototypen/).
- **Rechner:** Cloud-Container, Linux 6.18, 4 geteilte Kerne, 15 GB, Node v22.23.5. Zeitmessungen sind Mediane aus 3–15 Läufen; die Maschine hatte Parallellast (Last ≈ 0,2–1,5). Absolute Millisekunden sind deshalb nur Größenordnungen, Verhältnisse und Wachstumskurven sind belastbar.
- **Keine Modellaufrufe.** Alle Latenz-, Token- und Reparaturzahlen stammen aus vorhandenen Aufnahmen im Repository. Prompts wurden offline mit A0 nachgebaut.
- **Kein Browser-Heap.** UI-Speicher wurde nur statisch geprüft (begrenzte Puffer, gelöste Beobachter), nicht im Browser gemessen.
- **II-B nicht ausgewertet.** Die während der Prüfung erschienenen Codex-Aufnahmen \`testrun_10b/openrouter-20261216-ui-naturtest/\` wurden auftragsgemäß weder gelesen noch verändert.

## Zwei Datenquellen, getrennt gewertet

| Quelle | Inhalt | Route | Verwendung |
|---|---|---|---|
| **Natürliches Spiel** | Persönliche Läufe User23–User33 (\`.283–.290\`), 9 Kampagnen mit Telemetrie, 367 Züge, 404 perf-Records; dazu User34 (\`.298\`, nur Review und Manifest auf main) | Featherless, GLM-5.3-Flash, \`cached_tokens\` 0, Pauschaltarif | Maßstab für Wartezeit, Reparaturen und Spielrelevanz |
| **KI-Runner** | \`openrouter-20261210-*\`, \`openrouter-20261211-nutzertest\` (Build ≈ .287), 137 Läufe, 11.087 Aufrufe, 3.653 Züge | OpenRouter/Wafer | Häufigkeiten seltener Fehlerbilder, Prompt- und Tokenstruktur. Nicht als Maßstab für das Spielgefühl |

Mehrere Bereichsbefunde stützten sich zunächst auf Runner-Zahlen (Handelsreparaturen 33,8 %, Planner-Reparaturen 8,3 %). Im natürlichen Spiel liegen die Werte deutlich niedriger: 3,9 % der Planner-Aufrufe sind Reparaturen (insgesamt 6 Reparaturen auf 783 Modellaufrufe; eine zweite Zählung ergibt 8 von 247 Planner-Zügen, 3,2 %), und seit .287 gab es 0 reparierte Handelszüge. Die Prioritäten im Hauptbericht folgen den natürlichen Daten.

## Kernmessungen

| Messung | Ergebnis | Quelle/Skript |
|---|---|---|
| Testsuite \`npm test\` (Profil current) auf A0 | 580 Dateien, **4.972/4.972 bestanden**, 185,2 s Wall (user 9:00) | eigene Ausführung |
| Modellzeit je erzähltem Zug (natürlich) | **Median 45,2 s**: Erzähler 23,9 s (p90 38,5), Extractor 16,6 s (p90 37,0), Planner 5,8 s (p90 17,2) | \`E-performance/telemetry.mjs\`, \`turn_latency.mjs\` |
| Engine-CPU je Zug (natürlich, Browser-Telemetrie) | Median **17 ms**, p90 39, max 86 ms = **0,045 %** der Modellzeit; Fold Median 2 ms | \`E-performance\`, perf-Records |
| Aufrufe je Zug (natürlich) | 367 Züge, Mittel **1,84** Aufrufe; 0 Aufrufe 76, 2 Aufrufe 196, 3 Aufrufe 91, 4 Aufrufe 2 | \`A-engine-models/calls_per_turn.py\` |
| Planner-Nutzung (natürlich) | nur **92 von 367** Zügen gehen an den Planner; der Rest ist HUD, Bühne, #-Befehl oder Panel | dto. |
| Zeit vor dem sichtbaren Text | Planner + Erzähler Median **26,6 s**, p90 70,3 s, **ohne Streaming** | \`verify/V1-modelle-latenz/turn_sum.py\` |
| Streaming im persönlichen Spiel | ST-Logs User26 34/34, User29 70/70, User30 130/130 Anfragen mit \`stream:false\`; Preset \`stream_openai:false\` | ST-Logs, \`presets/Avereth Narrator V4.json:18\` |
| Sendesperre während des Weltabgleichs | Sperrdauer = Extractor-Zeit, Median 16,5 s. Nächste Sendung im **Median 99,9 s** nach Erzählungsende, nie vor X-Ende, nur **6 %** (17/280) binnen 10 s nach Freigabe; im Kampf 4 von 63 | \`verify/V1-modelle-latenz/slack.py\` |
| \`wait_ms\`-Telemetrie | fehlt in **allen 404** natürlichen perf-Records (Barriere wird nie erreicht, weil die UI vorher sperrt) | \`A-engine-models/extract_yield.py\` |
| Extractor-Latenz vs. Ausgabe | 55 ms je Completion-Token, r(Completion) 0,74, r(Prompt) 0,15; 0 Deltas 7,1 s, ≥ 6 Deltas 27,2 s | \`E-performance/regress.mjs\` |
| Verifizierte Speicherung (Client-CPU) | User30 (2,35 MB) 229 ms je Speicherung, × 5 je Zug ≈ 1,1 s; 1.000 Nachr. 1,04 s, 2.500 Nachr. 2,75 s je Speicherung (linear) | \`E-performance/persist_bench.mjs\` |
| Prototyp Klartext-Signatur | User30 229 → 91 ms (−60 %), 2.500 Nachr. −52 % | \`werkzeuge/prototypen/E-performance_proto_k2.diff\` |
| Anteil Erzählerdiagnose an der Datei | User30 26,4 %; nur die letzten 20 Antworten behalten: **−20 %** Datei | \`E-performance/diag_share.mjs\` |
| Fold | User30 (199 Nachr., 1.742 Events) 6–8 ms; synthetisch 2.500 Nachr. 49–50 ms, Zustand 1,24 MB, linear | \`E-performance/fold_curve.mjs\`, \`B-world-memory/foldtime.mjs\` |
| Katalog bei aufgeblähtem Zustand | ×5 81/88 ms, ×10 318/346 ms, ×20 1,6/1,8 s (quadratisch); 80 % in \`currentFacts\`, davon ≈ 85 % der Scans aus \`guild.js\` (Jagdzählung) | \`B-world-memory/scale.mjs\`, \`verify/V2-performance-speicher/b01_callers.mjs\` |
| Prototyp Jagdzählung (nur guild.js) | hashgleiche Katalogausgabe, ×5 89 → 25 ms, ×10 348 → 97 ms (−72 %) | \`werkzeuge/prototypen/verify_V2-performance-speicher_a0x.diff\` |
| Zustandswachstum | linear ≈ 2,05 KB je Zug; ≈ 22 % des Zustands sind tote namenlose Kreaturen | \`B-world-memory/growth.mjs\`, \`count.mjs\` |
| Einstellungsnotizen (natürlich) | 288 Extraktionen, nur 15 Vorschläge, **0 angenommen** (13 \`regard_evidence\`, 2 \`regard_value\`); unter wörtlicher Prüfung kämen höchstens ≈ 8 hinzu | \`A-engine-models/reject_rules.py\`, \`verify/V1-modelle-latenz/regard_rej.py\` |
| Unklassifizierte Ablehnungsgründe | 97 benutzte Gründe, 70 klassifiziert, **27 fallen auf P zurück**; 9 tote Einträge in der Klassifikation | \`G-prior-ledger/unclassified_reasons.py\` |
| Additives Muster | benannte Wortmuster in \`src/v4\` 214 → 228 → 231 über die Arch-Pakete; Regex-Stellen seit .289 +24 (v. a. \`src/ui/stage\`) | Methode aus \`AVERETH_279_FABLE_CODE_REVIEW/muster_zaehlen.sh\` |
| \`applyWorld\` | eine Funktion, \`world.js:394–5829\` = 5.436 Zeilen, 167 Helfer, 29 \`let\`, 62 geteilte Sammlungen; Wachstum .179 3.091 → .290 5.419 Zeilen | \`F-legacy-tests/aw_size.cjs\`, \`verify/V5-altlasten/fnsize.cjs\` |
| Altpfade | ≈ 202 Ruleset-Vergleiche in 36 Dateien; seit .287 netto +39 \`rulesetOf\`-Zeilen; 88–107 Testdateien laufen auf Ruleset 1 | \`verify/V5-altlasten\`, \`F-legacy-tests/fixture_versions.mjs\` |
| Invarianten-Replay (Prototyp) | 109 s, 0 Fehlalarme auf Batch und Modern; Mutationsprobe: erkennt **0/425** geleerte Records, **0/148** entfernte Zeitereignisse, 54/174 Ortsereignisse | \`F-legacy-tests/invariant_replay.mjs\` |
| Handel im natürlichen Spiel | 8 von 290 Freitextzügen mit Handel; 81 % der Transaktionen über HUD/Bühne; 0 Handelsreparaturen seit .287 | \`verify/V4-kampf-handel\`, \`verify/VK-vollstaendigkeit/events.py\` |
| Theke-Ankauf bei erzählten Aufkäufern | User30 T88 „Hart & Hide — Buyer of Beast Parts“: \`shopKind\` = loot, \`venue\` = false → keine Ankaufquote | \`verify/V4-kampf-handel/shop_case.mjs\` |
| Inhaltsdecke | 782 Wildprofile, Maximum Level 25; Proven-Band 15–29 | \`verify/V3-identitaet-quests/veteran.mjs\` |
| Brettmischung | 59,5 % der Novice-Bretter nur Kampf | \`C1-quests-guild/allhalls.mjs\` |
| Beutekopplung | 20.000 Seeds: bone/dust immer gleich, fang/venom und gel/core immer entgegengesetzt | \`verify/VK-vollstaendigkeit/loot_coupling2.mjs\` |
| Deutscher Atlas-Text im Erzählerblock | 1.148 von 1.495 Atlasbeschreibungen und 313 Tierfelder deutsch; erscheinen wörtlich in \`LOCAL SETTING\` | \`verify/VK-vollstaendigkeit/local_brief.mjs\` |
| PULSE (natürlich) | 131 Ziehungen, 11 offen, 10 erzählt, 0 \`rejected_pulse\`; 4,2 % der Ereignisbytes | \`verify/VK-vollstaendigkeit/events.py\` |
| Statische Prompts | Planner 52,5k Zeichen (≈ 12,1k Tokens, 87 % des Requests), Extractor 38,2k (≈ 8,9k), Erzählervertrag 39,3k (≈ 9,1k) | \`A-engine-models/prompt_sizes.mjs\`, \`real_prompts.mjs\` |

## User34 als Plausibilitätsprobe

Der persönliche Lauf User34 (\`.298\`, Produktcode identisch mit A0) erschien während der Prüfung. Auf main liegen nur Review und Manifest, nicht die Chatdatei. Die dort genannten Zeiten passen zu den Messungen oben: 24 Erzähler-/Extractor-Paare, Erzähler Median 28,8 s, Extractor Median 16,8 s. Zehn Kampfeingaben erzeugten zehn Paare mit zusammen 451,7 s Modellzeit. Diese Zahlen wurden nicht nachgerechnet.

## Alle Messungen der Prüfbereiche

Die folgenden Einträge stammen unverändert aus den zehn Bereichsberichten. Korrekturen der Gegenprüfung stehen bei den Befunden in [BEFUNDE.md](BEFUNDE.md). Pfade beziehen sich auf [werkzeuge/](werkzeuge/). Datendumps aus Spielerchats sind nicht mitveröffentlicht.
`;
for (let n = 1; n <= 10; n++) {
  const r = JSON.parse(fs.readFileSync(`${SP}/results/${n}.json`, 'utf8'));
  md += `\n### ${r.area}\n\n| Messung | Methode | Ergebnis | Artefakt |\n|---|---|---|---|\n`;
  const ms = Array.isArray(r.measurements) ? r.measurements : [r.measurements];
  for (const m of ms) {
    if (typeof m === 'string') { md += `| ${esc(m).replace(/\n+/g, ' ')} | | | |\n`; continue; }
    md += `| ${esc(m.name)} | ${esc(m.method).replace(/\n+/g, ' ')} | ${esc(m.result).replace(/\n+/g, '<br>')} | ${esc(m.artifact).replace(/\n+/g, ' ')} |\n`;
  }
}
md = md.replaceAll('/tmp/claude-0/s/736343001774/scratchpad/', '').replaceAll('/home/user/Claude-AI-RPG-Game/', '');
fs.writeFileSync(OUT, md);
console.log('MESSUNGEN.md', md.length);
