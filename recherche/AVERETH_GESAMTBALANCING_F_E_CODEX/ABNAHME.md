# Technische Abnahme und Reproduktion

[Bericht](README.md) · [Versuchsbranch](https://github.com/Mango1331/Claude-AI-RPG-Game/tree/experiment/gesamtbalancing-fe-codex) · [Aktivierungspaket](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/80c28745b31f0a24c78d55a233c315eb2bc5f7dd/avereth-engine/tools/sim/fe/candidate.json) · [Manifest](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/ab82dc8c45b7c3ad0217397b4af10c9e6ce1e88a/avereth-engine/tools/sim/results/fe/MANIFEST.tsv) · [Prüfprotokolle](https://github.com/Mango1331/Claude-AI-RPG-Game/tree/ab82dc8c45b7c3ad0217397b4af10c9e6ce1e88a/avereth-engine/tools/sim/results/fe/Abnahme)

## Stand und unveränderte Referenzen

Vor Beginn wurden die drei Remote-Stände bestätigt. Die Arbeitsgrundlage auf main war `dcce8dbf6a0bc2d74e663449a92254f163a8d41b`. Die reguläre A0-Linie `experiment/211-openrouter-helper-single-runner` stand auf `10653b2d6259a4f5f8efd0e5dc161f60a11a3115`. Der Versuchsbranch wurde von `experiment/adventure-simulation-lab` bei `9762b0ab85832183b5e9858ae88ba5c685b2045e` abgeleitet. Keine Übernahme und kein Versionssprung.

| Schritt | Simulierter Quellstand | Archivcommit | Serien | Zeilen |
|---|---|---|---|---:|
| Exploration | `e46dfe271` | `fde0e63ca` | R1_gate, R1_choices, R1_path | 2.328 |
| Kombination | `129f97705` | `8f9ac386a` | R2_path, R2_invest, R2_pressure, R2_dungeon | 1.338 |
| Gebrauchswert | `bdc65baa0` | `5521ca571` | R3_paths, R3_stats, R3_gap, R3_toll | 1.020 |
| Letzte Entwurfsrunde | `e20818474` | `fc987928f` | R4_board, R4_cap | 82 |
| Bestätigung | `80c28745b` | `ab82dc8c4` | V_fight, V_path, V_styles, V_earned | 3.654 |

Der kurze Quellstand ist je Reihe auch als vollständige Git-ID im Manifest enthalten. `fe/PROTOCOL.md` hält die jeweiligen Entscheidungen fest. Die Reihen enthalten zusammen 7.452 Einzelkampfzeilen, 324 Ketten und 646 Laufbahnzeilen. Darin enthaltene Ereignisse wie ein Nachkampf zählen nicht erneut. Alle 17 Serien wurden auf vollständige Fallzahl, eindeutige Zeilen, erfolgreichen Runnerstatus und gemeldete Invarianten geprüft. Die Prüfsummen stimmen einschließlich der getrennten Markt- und Abnahmebelege. Der SHA-256 des Manifests lautet `a50dfe35100ea39299dadc89859354f49adcde02426aae51660c387083b4fb10`.

## Wo die Mechanik sitzt

- **Engine.** Unter [src](https://github.com/Mango1331/Claude-AI-RPG-Game/tree/80c28745b31f0a24c78d55a233c315eb2bc5f7dd/avereth-engine/src) indexiert `content.js` die zusätzlichen Starttechniken aus `field_techniques.js`. Die Regeln in `fe_combat.js` werden von Angriff und Vorschau aufgerufen. `combat.js`, `engine.js`, `action_input.js`, Kontext, Anzeige, Kampfregie und Bühne verwenden die wirklichen Aktionen, Würfe und Resultate. `npcgen.js`, `v4/domain.js` und `content/monsters.json` liefern die Gegnervarianten und Reviere.
- **Erwerb und Buchung.** `passives.js`, `gear.js`, `v4/feats.js`, `v4/passive_insight.js` und `v4/passive_growth.js` teilen sich Belege, Bedingungen, Limits und Angebote. `v4/counter.js`, `v4/fe_market.js`, `v4/items.js` und `v4/quests/core.js` stellen Waren, Preise und Vertragswerte bereit. Die vorhandenen Befehle und Ereignisse bleiben für Zahlung und Fortschritt zuständig.
- **Labor.** [tools/sim](https://github.com/Mango1331/Claude-AI-RPG-Game/tree/ab82dc8c45b7c3ad0217397b4af10c9e6ce1e88a/avereth-engine/tools/sim) stellt Fälle, Wahlstrategien, Kenntnisstand, Auswertung und Archivierung bereit. Die Änderungen an `adventure`, `econ`, `progression`, `tactics` und `balance3` sind keine automatische Spielsteuerung im Produkt. Alte Laborvarianten bleiben als historische Kontrolle erhalten. Ohne `rules.fe` laufen die Experimente nicht. Das Profil `frontier` enthält keine `lab_rules`. Die alte Auswertung der aktiven Tage und die fehlerhafte Prognose im optionalen Trefferzweig sind unabhängig davon korrigiert.
- **Grenze.** Der Schalter ist ein statischer Content-Schlüssel. Kein neues Menü, kein Hotwechsel in einer laufenden Kampagne. Ein echter Produktwechsel braucht eine Versionsentscheidung und einen festgelegten Umgang mit alten Spielständen. Eine frische Kampagne ist insbesondere für die beiden neuen Reviere nötig. Die simulierten Profile dürfen nie als Automatismus für einen Menschen übernommen werden.

## Prüfungen

| Prüfung | Ergebnis | Was das belegt |
|---|---|---|
| Quick in Runde 2 | 669/669 in 93 Dateien | Kampf, Regeln, Handel, Quests, Save, Spielerhoheit, Verträge und Bühnenpfad |
| Labor | Runde 2 108/108, final 121/121 | Gemeinsames Lab einschließlich neuer Testdateien |
| Gezieltes Paket | 40/40, Python-Zeitprobe 1/1 | Sammlung mit Überschneidungen zum Lab, keine Addition der Nenner |
| Ein Release-Lauf | 1.088/1.088 in 162 Dateien | Regression des gesamten Experimentalquellstands mit Referenzregeln, kein Skip |
| Isolierter Host mit **aktivem Frontier** | 80/80, 0 Seitenfehler | SillyTavern 1.19.1, Chromium 156.0.8078.79, Node 24.22.1, `campaign_current`, lokaler Mock |

Der Release-Reporter nennt `80c28745+lokal`, weil gleichzeitig die neuen, noch unversionierten Ergebnisverzeichnisse entstanden. Der Vergleich mit `80c28745b` ergab keine Änderungen an `src` oder `content`. Die vollständige Release-Suite prüft den Standardpfad. Die aktivierten Änderungen sind durch die gezielten Tests, die Laborsimulationen und eine aktivierte Hostkampagne abgedeckt. Es gab keinen zweiten Release-Lauf.

Die einzige technische Abschlusskorrektur nach Runde 4 betrifft den Gurt. Als direkte Aktion verbrauchte ein Trank mit angehängtem Schritt eine Flasche und erlaubte die Bewegung, während die geordnete Aktion beide Nebenaktionen ablehnte. Der Test scheiterte zunächst an der fehlenden Ablehnung. Jetzt werden beide Wege vor der Ausführung konsistent geprüft. Die einzelne Flasche wird als Nebenaktion beschrieben. Die alte Standardregel bleibt erhalten. Der Test prüft auch unveränderten Zustand bei Ablehnung und einmaligen Verbrauch. Die weiteren Rot-/Grün-Belege stehen bei [Kampf und Revision](FE-combat.md), [Passiven](FE-passive.md), [Zeit und Prognose](FE-technik.md) und [Messung nach Tod](FE-telemetry.md).

Beim Host fehlte zunächst ein schreibbarer npm-Cache. Zwei unvollständige Quell-Exporte ließen außerdem vor Kampagnenbeginn Imports von Replay und Testhelfern aus. Die erfolgreich geprüfte Kopie enthielt die Engine samt Werkzeugen und Testhelfern, ohne alte Ergebnisarchive. Es gab keine Änderung an Mock-Erwartungen. Der Export hatte kein .git, daher die leere Commitangabe im Hostprotokoll. Die 592 Quelldateien im Export und in der installierten Testextension stimmten bytegenau mit `80c28745b` überein. Das F/E-Objekt entsprach in beiden Kopien dem Labor. Der Mock erzwingt zusätzlich seine üblichen PULSE-Fenster. Save, Reload, Swipe, Neugenerierung und Edit stammen aus der bestehenden Hostkampagne. Die Host-Abnahme prüft keinen natürlichen Modellverlauf und nicht jede neue Technik einzeln.

## Nachvollziehen

Die Befehle zur Auswertung laufen ab `avereth-engine/tools/sim` im Archivstand `ab82dc8c4`. Jede Reihe enthält das effektive Regelpaket, die Quell- und Werkzeugfingerabdrücke, Fallbeschreibungen, Wiederholungen und die tatsächlichen Seeds pro Zeile. `confirmation.py` erzeugt die [kompakten Tabellen](TABELLEN.md).

```bash
for series in results/fe/*/; do (cd "$series" && sha256sum -c SHA256SUMS) || exit 1; done
python3 -B fe/evaluate.py V_fight --by cls --reference product
python3 -B fe/confirmation.py
python3 -B fe/ledger.py V_path V_styles V_earned
python3 -B fe/insights.py V_path V_earned --split label
python3 -I balance3/time_test.py
node cli.mjs test
node --test fe/*.test.mjs econ/fe.test.mjs adventure/telemetry.test.mjs
```

Um eine Reihe neu zu erzeugen, einen separaten sauberen Git-Checkout des **Quellstands** der Zeile verwenden. Beispiel ab `tools/sim` auf `80c28745b` mit `node fe/run.mjs V_path`. Der Runner verweigert das Überschreiben bereits archivierter Reihen. Nur die entpackten Rohzeilen werden für deterministische Wiederholung verglichen. Laufzeit und Zeitstempel variieren. Die frühere Markterhebung steht unter `results/fe/Markt`. Für `Abnahme/budgets.json.gz` ab `avereth-engine` den Befehl `node tools/sim/fe/FE-kassen.mjs R1_path R2_path R2_invest R3_paths` ausführen und die Ausgabe mit der entpackten Datei vergleichen.

Für die isolierte Aktivierung in einem frischen Export ab Repositorywurzel reichen folgende Schritte. Die vorbereitete Regeldatei bleibt außerhalb des Arbeitsbaums.

```bash
base=$(mktemp -d)
git archive 80c28745b avereth-engine ':!avereth-engine/tools/sim/results' | tar -xf - -C "$base"
cd "$base/avereth-engine"
node -e "const fs=require('node:fs'), r=require('./content/rules.json'); r.fe=require('./tools/sim/fe/candidate.json'); fs.writeFileSync('content/rules.json',JSON.stringify(r,null,2))"
npm --cache="$base/npm" run smoke:st:check
npm --cache="$base/npm" run smoke:st:isolated
```

SHA-256 von `candidate.json` ist `65d1b5adce1560c06f89be323a5aae32d4147c5180c929407ac8303308632879`. Der vom Labor berechnete Content-Hash von Frontier ist `ac2693dd747e1441b3f429f0ac0627dfe0f184c3e235f7ffd261c275a7d22c7c`. Er wurde im direkten Export vor den Mock-Fenstern reproduziert. `fe/activation.test.mjs` vergleicht den direkten Content-Lader mit dem gepatchten Runner für drei reale Techniksets samt Angriffen, HP, MP, STA, EP, Gold und Ergebnis.
