# Verzeichnis der Roharchive

Archivstand [`7663d93bc48f428dc4e7bb12106b6f0ae993035a`](https://github.com/Mango1331/Claude-AI-RPG-Game/tree/7663d93bc48f428dc4e7bb12106b6f0ae993035a/avereth-engine/tools/sim/results/f2/). Alle dort pro Reihe aufgeführten SHA-256-Werte, Jobzahlen, eindeutigen Zeilen, Status und Startpaarungen wurden geprüft. Jede Zeile ist genau ein Runnerjob. Die getrennten Wirkungsproben am Ende einer Laufbahn erhöhen die Zahl der Einzelkämpfe nicht.

| Phase | Kämpfe | Ketten | Dungeonläufe | Karrieren | Runner s |
|---|---:|---:|---:|---:|---:|
| Screening | 43728 | 0 | 0 | 1200 | 462.413 |
| Hauptreihen | 80400 | 4608 | 0 | 2400 | 2406.142 |
| Optimierung | 27720 | 1440 | 0 | 1662 | 1189.814 |
| Technische Nachprüfung | 0 | 0 | 0 | 128 | 109.754 |
| Bestätigung | 51264 | 2304 | 3648 | 2592 | 2007.178 |
| Gesamt | 203112 | 8352 | 3648 | 7982 | 6175.301 |

12000 Mehrfachläufe insgesamt. 1.72 Stunden gemessene reale Runnerdauer. Das ist die Summe der je Reihe protokollierten Zeiten über alle vier Worker gemeinsam. Andere lokale Arbeit, etwa eine gezielte Testprobe, konnte zeitweise Rechenleistung beanspruchen. Das ist kein CPU-Zeitvergleich. Packen, Git-Vorgänge und nachgelagerte Tests sind nicht eingerechnet.

Überlappende numerische Startseeds zwischen Reihen, jeweils einmal pro verschiedener Zahl gezählt. Innerhalb von Reihen werden Sets, Eröffnungen und Regelarme mit demselben Start ausdrücklich gepaart.

* H:H_regular, O:O_bridge · 30
* O:O_builds, R:R_ward · 32
* V:V_delve, V:V_single · 96
* V:V_party, V:V_regular · 96

Paare bezeichnet verschiedene Schlüssel aus Fallfamilie und Wiederholung. Wdh. ist die Wiederholungszahl pro Zelle. Die Verstöße zählen explizite Verletzungen im Feld violations der Laufbahnen bzw. Dungeons. Die übrigen Reihen prüfen auf erfolgreiche Berechnung. Die letzte Spalte zeigt den SHA-256-Präfix der jeweiligen SHA256SUMS. Vollständige Prüfsummen liegen im verlinkten Archiv. Den exakten Varianteninhalt und die Startwerte liefern plan.json.gz sowie results.jsonl.gz.

## Screening

| Reihe | Art | Basis | Paare | Arme | Wdh. | Jobs | Verstöße | Worker | ms | Quelle | Summenliste |
|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---|---|
| [S_fight](https://github.com/Mango1331/Claude-AI-RPG-Game/tree/7663d93bc48f428dc4e7bb12106b6f0ae993035a/avereth-engine/tools/sim/results/f2/S_fight) | Kämpfe | 201102 | 840 | 16 | 20 | 26880 | 0 | 4 | 172621 | [`278e75cef`](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/278e75cef628d2190dc67c55682f20fb78f5310c) | `acaef2e87aae9b00` |
| [S_kit](https://github.com/Mango1331/Claude-AI-RPG-Game/tree/7663d93bc48f428dc4e7bb12106b6f0ae993035a/avereth-engine/tools/sim/results/f2/S_kit) | Kämpfe | 201103 | 432 | 13 | 18 | 16848 | 0 | 4 | 109580 | [`278e75cef`](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/278e75cef628d2190dc67c55682f20fb78f5310c) | `9ad09d46a76ef61a` |
| [S_path](https://github.com/Mango1331/Claude-AI-RPG-Game/tree/7663d93bc48f428dc4e7bb12106b6f0ae993035a/avereth-engine/tools/sim/results/f2/S_path) | Karrieren | 201101 | 30 | 16 | 10 | 480 | 0 | 4 | 86124 | [`278e75cef`](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/278e75cef628d2190dc67c55682f20fb78f5310c) | `6c4c6f7bd73a6f3b` |
| [S_price](https://github.com/Mango1331/Claude-AI-RPG-Game/tree/7663d93bc48f428dc4e7bb12106b6f0ae993035a/avereth-engine/tools/sim/results/f2/S_price) | Karrieren | 201104 | 30 | 6 | 10 | 720 | 0 | 4 | 94088 | [`278e75cef`](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/278e75cef628d2190dc67c55682f20fb78f5310c) | `afef7de8398954b3` |

## Hauptreihen

| Reihe | Art | Basis | Paare | Arme | Wdh. | Jobs | Verstöße | Worker | ms | Quelle | Summenliste |
|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---|---|
| [H_budget](https://github.com/Mango1331/Claude-AI-RPG-Game/tree/7663d93bc48f428dc4e7bb12106b6f0ae993035a/avereth-engine/tools/sim/results/f2/H_budget) | Kämpfe | 202213 | 360 | 3 | 40 | 6480 | 0 | 4 | 39480 | [`e051ac7ca`](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/e051ac7ca7856e77e8d58b237c582adeba29e138) | `ab47150c27a820ee` |
| [H_cautious](https://github.com/Mango1331/Claude-AI-RPG-Game/tree/7663d93bc48f428dc4e7bb12106b6f0ae993035a/avereth-engine/tools/sim/results/f2/H_cautious) | Karrieren | 202202 | 96 | 5 | 32 | 480 | 0 | 4 | 418338 | [`601238b7c`](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/601238b7c03bcbe6bfe5acb61b7a97f309404b91) | `07bb2a6a8de9066d` |
| [H_chain](https://github.com/Mango1331/Claude-AI-RPG-Game/tree/7663d93bc48f428dc4e7bb12106b6f0ae993035a/avereth-engine/tools/sim/results/f2/H_chain) | Ketten | 202214 | 192 | 3 | 32 | 4608 | 0 | 4 | 62942 | [`e051ac7ca`](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/e051ac7ca7856e77e8d58b237c582adeba29e138) | `dc3f8c173c10a17a` |
| [H_critical](https://github.com/Mango1331/Claude-AI-RPG-Game/tree/7663d93bc48f428dc4e7bb12106b6f0ae993035a/avereth-engine/tools/sim/results/f2/H_critical) | Kämpfe | 202215 | 240 | 4 | 60 | 15360 | 0 | 4 | 109696 | [`e051ac7ca`](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/e051ac7ca7856e77e8d58b237c582adeba29e138) | `cfcb8855b84cfba3` |
| [H_dodge](https://github.com/Mango1331/Claude-AI-RPG-Game/tree/7663d93bc48f428dc4e7bb12106b6f0ae993035a/avereth-engine/tools/sim/results/f2/H_dodge) | Kämpfe | 202216 | 300 | 4 | 60 | 2400 | 0 | 4 | 23124 | [`e051ac7ca`](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/e051ac7ca7856e77e8d58b237c582adeba29e138) | `a653d067e6e2ec65` |
| [H_open](https://github.com/Mango1331/Claude-AI-RPG-Game/tree/7663d93bc48f428dc4e7bb12106b6f0ae993035a/avereth-engine/tools/sim/results/f2/H_open) | Kämpfe | 202211 | 720 | 7 | 80 | 13440 | 0 | 4 | 77485 | [`e051ac7ca`](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/e051ac7ca7856e77e8d58b237c582adeba29e138) | `c7a689aa54d04e5f` |
| [H_regular](https://github.com/Mango1331/Claude-AI-RPG-Game/tree/7663d93bc48f428dc4e7bb12106b6f0ae993035a/avereth-engine/tools/sim/results/f2/H_regular) | Karrieren | 202201 | 192 | 5 | 64 | 960 | 0 | 4 | 653578 | [`0bf99c560`](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/0bf99c56033dd2e8b0da01e4439158bb67508c7e) | `49e92ed62439e867` |
| [H_risk](https://github.com/Mango1331/Claude-AI-RPG-Game/tree/7663d93bc48f428dc4e7bb12106b6f0ae993035a/avereth-engine/tools/sim/results/f2/H_risk) | Karrieren | 202203 | 96 | 5 | 32 | 480 | 0 | 4 | 198323 | [`0bf99c560`](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/0bf99c56033dd2e8b0da01e4439158bb67508c7e) | `8a05ed6341860aea` |
| [H_roles](https://github.com/Mango1331/Claude-AI-RPG-Game/tree/7663d93bc48f428dc4e7bb12106b6f0ae993035a/avereth-engine/tools/sim/results/f2/H_roles) | Kämpfe | 202210 | 1680 | 7 | 40 | 23520 | 0 | 4 | 169929 | [`e051ac7ca`](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/e051ac7ca7856e77e8d58b237c582adeba29e138) | `8eef48450532acb8` |
| [H_sets](https://github.com/Mango1331/Claude-AI-RPG-Game/tree/7663d93bc48f428dc4e7bb12106b6f0ae993035a/avereth-engine/tools/sim/results/f2/H_sets) | Kämpfe | 202212 | 960 | 4 | 40 | 19200 | 0 | 4 | 123804 | [`e051ac7ca`](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/e051ac7ca7856e77e8d58b237c582adeba29e138) | `59eef64de53e8d07` |
| [H_study](https://github.com/Mango1331/Claude-AI-RPG-Game/tree/7663d93bc48f428dc4e7bb12106b6f0ae993035a/avereth-engine/tools/sim/results/f2/H_study) | Karrieren | 202204 | 96 | 5 | 32 | 480 | 0 | 4 | 529443 | [`601238b7c`](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/601238b7c03bcbe6bfe5acb61b7a97f309404b91) | `27be0eb39ff65dde` |

## Optimierung

| Reihe | Art | Basis | Paare | Arme | Wdh. | Jobs | Verstöße | Worker | ms | Quelle | Summenliste |
|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---|---|
| [O_action](https://github.com/Mango1331/Claude-AI-RPG-Game/tree/7663d93bc48f428dc4e7bb12106b6f0ae993035a/avereth-engine/tools/sim/results/f2/O_action) | Kämpfe | 203304 | 900 | 6 | 60 | 16200 | 0 | 4 | 107467 | [`30d5c17bf`](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/30d5c17bf9090408d33ebc23c94ce1ab67e1437c) | `c0b8024bfd71f263` |
| [O_board](https://github.com/Mango1331/Claude-AI-RPG-Game/tree/7663d93bc48f428dc4e7bb12106b6f0ae993035a/avereth-engine/tools/sim/results/f2/O_board) | Karrieren | 203302 | 96 | 4 | 32 | 384 | 0 | 4 | 59169 | [`30d5c17bf`](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/30d5c17bf9090408d33ebc23c94ce1ab67e1437c) | `afbb626667e31987` |
| [O_bridge](https://github.com/Mango1331/Claude-AI-RPG-Game/tree/7663d93bc48f428dc4e7bb12106b6f0ae993035a/avereth-engine/tools/sim/results/f2/O_bridge) | Karrieren | 202201 | 30 | 1 | 10 | 30 | 0 | 4 | 32667 | [`30d5c17bf`](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/30d5c17bf9090408d33ebc23c94ce1ab67e1437c) | `0a0119fb5b848858` |
| [O_builds](https://github.com/Mango1331/Claude-AI-RPG-Game/tree/7663d93bc48f428dc4e7bb12106b6f0ae993035a/avereth-engine/tools/sim/results/f2/O_builds) | Karrieren | 203307 | 96 | 1 | 32 | 576 | 0 | 4 | 460056 | [`523ca8301`](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/523ca83017712b7aa6e6587d2e3d5d81406bf963) | `e34e5f877a16c48c` |
| [O_critical](https://github.com/Mango1331/Claude-AI-RPG-Game/tree/7663d93bc48f428dc4e7bb12106b6f0ae993035a/avereth-engine/tools/sim/results/f2/O_critical) | Kämpfe | 203305 | 240 | 3 | 60 | 11520 | 0 | 4 | 59057 | [`30d5c17bf`](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/30d5c17bf9090408d33ebc23c94ce1ab67e1437c) | `6a3166c02d4e364f` |
| [O_growth](https://github.com/Mango1331/Claude-AI-RPG-Game/tree/7663d93bc48f428dc4e7bb12106b6f0ae993035a/avereth-engine/tools/sim/results/f2/O_growth) | Karrieren | 203303 | 48 | 4 | 16 | 192 | 0 | 4 | 63910 | [`30d5c17bf`](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/30d5c17bf9090408d33ebc23c94ce1ab67e1437c) | `6f2de636a5d4d084` |
| [O_heal](https://github.com/Mango1331/Claude-AI-RPG-Game/tree/7663d93bc48f428dc4e7bb12106b6f0ae993035a/avereth-engine/tools/sim/results/f2/O_heal) | Ketten | 203306 | 120 | 3 | 40 | 1440 | 0 | 4 | 19246 | [`30d5c17bf`](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/30d5c17bf9090408d33ebc23c94ce1ab67e1437c) | `d6a49104cd19b25c` |
| [O_marsh](https://github.com/Mango1331/Claude-AI-RPG-Game/tree/7663d93bc48f428dc4e7bb12106b6f0ae993035a/avereth-engine/tools/sim/results/f2/O_marsh) | Karrieren | 203308 | 96 | 2 | 32 | 192 | 0 | 4 | 184852 | [`30d5c17bf`](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/30d5c17bf9090408d33ebc23c94ce1ab67e1437c) | `d8d90e21410b63d2` |
| [O_world](https://github.com/Mango1331/Claude-AI-RPG-Game/tree/7663d93bc48f428dc4e7bb12106b6f0ae993035a/avereth-engine/tools/sim/results/f2/O_world) | Karrieren | 203301 | 96 | 3 | 32 | 288 | 0 | 4 | 203390 | [`30d5c17bf`](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/30d5c17bf9090408d33ebc23c94ce1ab67e1437c) | `3fa6c95601ecf281` |

## Technische Nachprüfung

| Reihe | Art | Basis | Paare | Arme | Wdh. | Jobs | Verstöße | Worker | ms | Quelle | Summenliste |
|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---|---|
| [R_ward](https://github.com/Mango1331/Claude-AI-RPG-Game/tree/7663d93bc48f428dc4e7bb12106b6f0ae993035a/avereth-engine/tools/sim/results/f2/R_ward) | Karrieren | 203307 | 32 | 1 | 32 | 128 | 0 | 4 | 109754 | [`64db91b8c`](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/64db91b8c5cf20bf9e8bbea22a0eb77eab86c23e) | `2271204d0d192aa1` |

## Bestätigung

| Reihe | Art | Basis | Paare | Arme | Wdh. | Jobs | Verstöße | Worker | ms | Quelle | Summenliste |
|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---|---|
| [V_cautious](https://github.com/Mango1331/Claude-AI-RPG-Game/tree/7663d93bc48f428dc4e7bb12106b6f0ae993035a/avereth-engine/tools/sim/results/f2/V_cautious) | Karrieren | 204402 | 96 | 3 | 32 | 288 | 0 | 4 | 253980 | [`477e69dae`](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/477e69dae631923a5df51240664d118d8a8ad4b6) | `2898d0cfa2457485` |
| [V_chain](https://github.com/Mango1331/Claude-AI-RPG-Game/tree/7663d93bc48f428dc4e7bb12106b6f0ae993035a/avereth-engine/tools/sim/results/f2/V_chain) | Ketten | 204414 | 96 | 3 | 32 | 2304 | 0 | 4 | 30758 | [`386d95cb0`](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/386d95cb0c2079be7e0b89f6032cd8efddfa7bde) | `9ba891ae2d5e3c6c` |
| [V_choices](https://github.com/Mango1331/Claude-AI-RPG-Game/tree/7663d93bc48f428dc4e7bb12106b6f0ae993035a/avereth-engine/tools/sim/results/f2/V_choices) | Karrieren | 204407 | 96 | 1 | 32 | 384 | 0 | 4 | 123927 | [`a1efbc600`](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/a1efbc600875e15e057aa1af0770e5e1a3d3e331) | `edab5649d93f230d` |
| [V_deep](https://github.com/Mango1331/Claude-AI-RPG-Game/tree/7663d93bc48f428dc4e7bb12106b6f0ae993035a/avereth-engine/tools/sim/results/f2/V_deep) | Dungeons | 204416 | 96 | 3 | 32 | 576 | 0 | 4 | 131263 | [`557f4999c`](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/557f4999cae8a0144313922dc8ce64fb3e647b1b) | `f3058b01b21896d1` |
| [V_delve](https://github.com/Mango1331/Claude-AI-RPG-Game/tree/7663d93bc48f428dc4e7bb12106b6f0ae993035a/avereth-engine/tools/sim/results/f2/V_delve) | Dungeons | 204415 | 96 | 3 | 32 | 2304 | 0 | 4 | 76567 | [`7941ae9bd`](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/7941ae9bd534c6bcea08c41ab333c3fc94ac0459) | `7a8b43dac33ac690` |
| [V_novice](https://github.com/Mango1331/Claude-AI-RPG-Game/tree/7663d93bc48f428dc4e7bb12106b6f0ae993035a/avereth-engine/tools/sim/results/f2/V_novice) | Karrieren | 204405 | 96 | 3 | 32 | 288 | 0 | 4 | 69531 | [`a1efbc600`](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/a1efbc600875e15e057aa1af0770e5e1a3d3e331) | `a33056d9deb67243` |
| [V_open](https://github.com/Mango1331/Claude-AI-RPG-Game/tree/7663d93bc48f428dc4e7bb12106b6f0ae993035a/avereth-engine/tools/sim/results/f2/V_open) | Kämpfe | 204411 | 1152 | 5 | 96 | 14400 | 0 | 4 | 55053 | [`386d95cb0`](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/386d95cb0c2079be7e0b89f6032cd8efddfa7bde) | `42c6497d4b6e5325` |
| [V_party](https://github.com/Mango1331/Claude-AI-RPG-Game/tree/7663d93bc48f428dc4e7bb12106b6f0ae993035a/avereth-engine/tools/sim/results/f2/V_party) | Karrieren | 204401 | 96 | 3 | 32 | 288 | 0 | 4 | 329987 | [`a1efbc600`](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/a1efbc600875e15e057aa1af0770e5e1a3d3e331) | `83d7374c16ae5a52` |
| [V_regular](https://github.com/Mango1331/Claude-AI-RPG-Game/tree/7663d93bc48f428dc4e7bb12106b6f0ae993035a/avereth-engine/tools/sim/results/f2/V_regular) | Karrieren | 204401 | 192 | 3 | 64 | 576 | 0 | 4 | 366029 | [`7d4a9bde2`](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/7d4a9bde2fe5bbd75e0f6ee56a68c2dec3500bf7) | `448e9666149883a7` |
| [V_reserve](https://github.com/Mango1331/Claude-AI-RPG-Game/tree/7663d93bc48f428dc4e7bb12106b6f0ae993035a/avereth-engine/tools/sim/results/f2/V_reserve) | Karrieren | 204406 | 96 | 1 | 32 | 192 | 0 | 4 | 28199 | [`a1efbc600`](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/a1efbc600875e15e057aa1af0770e5e1a3d3e331) | `d21466ef904fe49d` |
| [V_risk](https://github.com/Mango1331/Claude-AI-RPG-Game/tree/7663d93bc48f428dc4e7bb12106b6f0ae993035a/avereth-engine/tools/sim/results/f2/V_risk) | Karrieren | 204403 | 96 | 3 | 32 | 288 | 0 | 4 | 122186 | [`7d4a9bde2`](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/7d4a9bde2fe5bbd75e0f6ee56a68c2dec3500bf7) | `514095475e6e0dc8` |
| [V_roles](https://github.com/Mango1331/Claude-AI-RPG-Game/tree/7663d93bc48f428dc4e7bb12106b6f0ae993035a/avereth-engine/tools/sim/results/f2/V_roles) | Kämpfe | 204410 | 2304 | 3 | 64 | 13824 | 0 | 4 | 51009 | [`386d95cb0`](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/386d95cb0c2079be7e0b89f6032cd8efddfa7bde) | `b45e0915c0970311` |
| [V_sets](https://github.com/Mango1331/Claude-AI-RPG-Game/tree/7663d93bc48f428dc4e7bb12106b6f0ae993035a/avereth-engine/tools/sim/results/f2/V_sets) | Kämpfe | 204412 | 1152 | 2 | 64 | 23040 | 0 | 4 | 112040 | [`386d95cb0`](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/386d95cb0c2079be7e0b89f6032cd8efddfa7bde) | `51deec385baef810` |
| [V_single](https://github.com/Mango1331/Claude-AI-RPG-Game/tree/7663d93bc48f428dc4e7bb12106b6f0ae993035a/avereth-engine/tools/sim/results/f2/V_single) | Dungeons | 204415 | 96 | 1 | 32 | 768 | 0 | 4 | 36111 | [`557f4999c`](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/557f4999cae8a0144313922dc8ce64fb3e647b1b) | `390a8dd73df25b1e` |
| [V_study](https://github.com/Mango1331/Claude-AI-RPG-Game/tree/7663d93bc48f428dc4e7bb12106b6f0ae993035a/avereth-engine/tools/sim/results/f2/V_study) | Karrieren | 204404 | 96 | 3 | 32 | 288 | 0 | 4 | 220538 | [`477e69dae`](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/477e69dae631923a5df51240664d118d8a8ad4b6) | `bf5bd76e333613d8` |

## Quellstände und Fingerabdrücke

| Git | Engine und Inhalt | Werkzeuge |
|---|---|---|
| `278e75cef628d2190dc67c55682f20fb78f5310c` | `01befecfec3db383adae3d9d78916f268627162fb7d254ec45f5db27d101ece2` | `a6f34843fdaa6a96605b5976faf1ce1a74c23bf05b53992a7ea247dd7b0a77cb` |
| `e051ac7ca7856e77e8d58b237c582adeba29e138` | `e6e55d357054e907d883494676fe16678d26e4005d814924cd56e3e1f0321bae` | `e9eb8e04db6329f96826f490809e85811ba4b8e1dfa078da73b239c4cda801de` |
| `601238b7c03bcbe6bfe5acb61b7a97f309404b91` | `e6e55d357054e907d883494676fe16678d26e4005d814924cd56e3e1f0321bae` | `e9eb8e04db6329f96826f490809e85811ba4b8e1dfa078da73b239c4cda801de` |
| `0bf99c56033dd2e8b0da01e4439158bb67508c7e` | `e6e55d357054e907d883494676fe16678d26e4005d814924cd56e3e1f0321bae` | `e9eb8e04db6329f96826f490809e85811ba4b8e1dfa078da73b239c4cda801de` |
| `30d5c17bf9090408d33ebc23c94ce1ab67e1437c` | `f0463c23aff4970eda01b38a590b2342052d46234a69ae4fde4e2829a34b927a` | `e7ce5eb7e22618ad9d9b3305603b38f91c03b5fb1a74e378e0b949cd23f705eb` |
| `523ca83017712b7aa6e6587d2e3d5d81406bf963` | `f0463c23aff4970eda01b38a590b2342052d46234a69ae4fde4e2829a34b927a` | `e7ce5eb7e22618ad9d9b3305603b38f91c03b5fb1a74e378e0b949cd23f705eb` |
| `64db91b8c5cf20bf9e8bbea22a0eb77eab86c23e` | `a28568eef265f479f166bb3fb3dabc7e77b98e6fad732e961af922c1a4021598` | `b06ed66b39b391f251d0b0f9e0b8e4740d7744829a8e232366d5f21a5a00c24f` |
| `477e69dae631923a5df51240664d118d8a8ad4b6` | `a28568eef265f479f166bb3fb3dabc7e77b98e6fad732e961af922c1a4021598` | `8f4104e29f74e4055fd49d711591235835245ed28c938d9fdb6d62b1e0f7a75d` |
| `386d95cb0c2079be7e0b89f6032cd8efddfa7bde` | `a28568eef265f479f166bb3fb3dabc7e77b98e6fad732e961af922c1a4021598` | `08b9cd700c124e34ce66354e78260b53b2c5b792d85e6d6fc0ce7dcf0a9c6db6` |
| `a1efbc600875e15e057aa1af0770e5e1a3d3e331` | `a28568eef265f479f166bb3fb3dabc7e77b98e6fad732e961af922c1a4021598` | `8f4104e29f74e4055fd49d711591235835245ed28c938d9fdb6d62b1e0f7a75d` |
| `557f4999cae8a0144313922dc8ce64fb3e647b1b` | `a28568eef265f479f166bb3fb3dabc7e77b98e6fad732e961af922c1a4021598` | `3338cd7ca00ef10c4380d9e274ae4af2f65799e4b558d810f42f7d0931c02708` |
| `7941ae9bd534c6bcea08c41ab333c3fc94ac0459` | `a28568eef265f479f166bb3fb3dabc7e77b98e6fad732e961af922c1a4021598` | `7980882c98d925c70d4c865792084ac5f602340541cd14137fc8f6aed35a8310` |
| `7d4a9bde2fe5bbd75e0f6ee56a68c2dec3500bf7` | `a28568eef265f479f166bb3fb3dabc7e77b98e6fad732e961af922c1a4021598` | `b06ed66b39b391f251d0b0f9e0b8e4740d7744829a8e232366d5f21a5a00c24f` |
