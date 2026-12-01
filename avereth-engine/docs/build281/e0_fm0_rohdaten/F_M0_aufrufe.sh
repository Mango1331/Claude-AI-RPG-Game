#!/usr/bin/env bash
# F-M0 Offline-Basismessung (.281 Etappe 0, Kürzel fm0) – exakte Aufrufe zum Wiederholen am Kandidaten (Etappe 8/9).
# Nur lesend gegen die Engine; keine Providerrequests, kein Netz. Zeiten sind CPU-Zeiten dieses Containers (4 vCPU).
#
# Wiederholung am Kandidaten: E=<kandidat>/avereth-engine TAG=<kandidat> bash F_M0_aufrufe.sh messen
# (Chats werden nur neu erzeugt, wenn sie fehlen; sie sind mit dem .277-Generator deterministisch und identisch
#  mit den Chats der .279-Basis, geprüft über calls.jsonl.)
set -euo pipefail
X=${X:-/tmp/claude-0/-home-user-Claude-AI-RPG-Game/73db0a12-2466-580b-b2a2-7aab2f85f173/scratchpad/e0/fm0}
MAIN=${MAIN:-/home/user/main-docs}                       # Doku-Checkout (main 84748956): testrun_10b als Korpus
REPO=${REPO:-/home/user/base280}                          # Produkt-Checkout (nur git archive, nichts verändern)
E=${E:-/home/user/base280/avereth-engine}                # zu messende Engine (.280 = 502b4c76)
TAG=${TAG:-280}
E7=$X/engine277/avereth-engine                            # Generator-Engine .277 (cd5a9536)
E79=$X/engine279f/avereth-engine                          # Kontrollstand .279 final (eddeb001)
W=$X/werkzeuge; C=$X/chats; R=$X/rohdaten
FF=$MAIN/recherche/AVERETH_277_FORSCHUNG_F_LANGZEITSTABILITAET_UND_LLM_ARCHITEKTUR
FB=$MAIN/recherche/AVERETH_FACHPLAN_F_PERFORMANCE_UND_LANGZEITARCHITEKTUR
U22=$MAIN/testrun_10b/user-20261130-195255-277/originals/chat.jsonl

vorbereiten() {
  mkdir -p $W $C $R $X/engine277 $X/engine279f
  # Engines lesend aus Git-Objekten (verändert den Checkout nicht)
  [ -d $E7 ] || git -C $REPO archive cd5a9536 avereth-engine | tar -x -C $X/engine277
  [ -d $E79 ] || git -C $REPO archive eddeb001 avereth-engine | tar -x -C $X/engine279f
  # Werkzeuge unverändert kopiert (md5 in rohdaten/werkzeuge_md5.txt); eigene Ergänzungen: f5_kontext_budget.mjs,
  # f5_rollen_statisch.mjs, vergleich_basis.py
  cp -n $FF/werkzeuge/{kampagnen_regie,kontext_verdraengung,katalog_wachstum}.mjs $W/
  cp -n $FB/werkzeuge/{f5_kontext279,f5_bigbudget,f5_social_rows,f5_social_rows2,f5_static,f5_content_sizes,nicht_gelistet_probe,go_ziele_rang,personen_kurzname_probe,personen_kontinuitaet_kosten,falten_pruefen}.mjs $FB/werkzeuge/f5_literal.py $W/
}

chats() {
  # deterministisch, .277-Generator, Korpus = testrun_10b des Doku-Checkouts (mixed bis 5.000 ≈ 75–80 min)
  [ -f $C/mixed_101/chat_5000.jsonl ] || node --max-old-space-size=8000 $W/kampagnen_regie.mjs --engine $E7 --profile mixed --seed 101 --messages 5000 --checkpoints 100,1000,2500,5000 --out $C --corpus $MAIN
  [ -f $C/npc_103/chat_2500.jsonl ]   || node --max-old-space-size=4000 $W/kampagnen_regie.mjs --engine $E7 --profile npc --seed 103 --messages 2500 --checkpoints 100,300,1000,2500 --out $C --corpus $MAIN
  for p in "quest 107" "party 105" "erinnerung 109" "handel 106"; do set -- $p
    [ -f $C/$1_$2/chat_1000.jsonl ] || node --max-old-space-size=4000 $W/kampagnen_regie.mjs --engine $E7 --profile $1 --seed $2 --messages 1000 --checkpoints 1000 --out $C --corpus $MAIN
  done
  # Identität mit den Chats der .279-Basis: calls.jsonl zeilengleich mit Forschung F rohdaten/langlauf/generator
  for r in mixed_101 npc_103 quest_107 party_105 erinnerung_109 handel_106; do
    n=$(wc -l < $C/$r/calls.jsonl); m=$(wc -l < $FF/rohdaten/langlauf/generator/$r/calls.jsonl); k=$(( n < m ? n : m ))
    if cmp -s <(head -n $k $C/$r/calls.jsonl) <(head -n $k $FF/rohdaten/langlauf/generator/$r/calls.jsonl); then echo "$r calls identisch ($k Zeilen; neu $n, Basis $m)"; else echo "$r calls ABWEICHEND"; fi
  done | tee $R/generator_identitaet.txt
  # P/X/Board-Nutzerteile im Spielverlauf (Generator-Stand .277; Verteilung p50/p95/max je Fenster ±100 Nachrichten)
  python3 -I $W/calls_verteilung.py $C/mixed_101/calls.jsonl 1000,2500,4900 --json $R/calls_verteilung_mixed_gen277.json > /dev/null
}

messen() {
  cd $X
  M1=$C/npc_103/chat_1000.jsonl; Q1=$C/quest_107/chat_1000.jsonl; P1=$C/party_105/chat_1000.jsonl; R1=$C/erinnerung_109/chat_1000.jsonl
  H1=$C/handel_106/chat_1000.jsonl; N25=$C/npc_103/chat_2500.jsonl; X1=$C/mixed_101/chat_1000.jsonl; X25=$C/mixed_101/chat_2500.jsonl; X5=$C/mixed_101/chat_5000.jsonl
  # G1-Entsprechung: falten ohne Foldfehler
  ENGINE=$E node --max-old-space-size=6000 $W/falten_pruefen.mjs $C/npc_103/chat_{100,300,1000,2500}.jsonl $C/mixed_101/chat_{100,1000,2500,5000}.jsonl $Q1 $P1 $R1 $H1 $U22 > $R/falten_$TAG.txt
  # (1) Erzählerblock bei 1.400 (unverändertes Basiswerkzeug) und 1.400/2.400/3.200 (Budgetvariante, sonst gleiche Logik)
  node $W/f5_kontext279.mjs --engine $E --chats $M1,$Q1,$P1,$R1,$N25,$X1,$X25,$X5 --k 30 --json $R/f5_kontext_$TAG.json > $R/f5_kontext_$TAG.log
  node $W/f5_kontext_budget.mjs --engine $E --chats $M1,$Q1,$P1,$R1,$X25,$X5 --k 30 --budgets 1400,2400,3200 --json $R/f5_budget_$TAG.json > $R/f5_budget_$TAG.log
  node $W/f5_bigbudget.mjs $E $R1 $P1 $Q1 $M1 $X25 > $R/f5_bigbudget_$TAG.txt
  # (2) P/X-Kataloge
  node $W/katalog_wachstum.mjs --engine $E --chats $C/npc_103/chat_100.jsonl,$M1,$N25,$P1,$Q1,$H1,$X1,$X25,$X5 --json $R/katalog_$TAG.json > $R/katalog_$TAG.log
  # (4) Auflösung nicht gelisteter Orte/Personen, Rang natürlicher Ziele
  for ch in $M1 $N25 $X5; do b=$(basename $(dirname $ch))_$(basename $ch .jsonl)
    node $W/nicht_gelistet_probe.mjs --engine $E --chat $ch --n 12 --json $R/nicht_gelistet_${b}_$TAG.json > /dev/null; done
  node $W/personen_kurzname_probe.mjs --engine $E --chat $U22 --json $R/personen_kurzname_user22_$TAG.json > /dev/null
  node $W/personen_kurzname_probe.mjs --engine $E --chat $C/npc_103/chat_300.jsonl --json $R/personen_kurzname_npc300_$TAG.json > /dev/null
  node --max-old-space-size=4000 $W/go_ziele_rang.mjs --engine $E --repo $MAIN --json $R/go_ziele_$TAG.json > /dev/null
  # (5) feste Regeltexte je Rolle (Vergleich mit .277 und .279 final)
  node $W/f5_static.mjs $E7 $E79 $E > $R/f5_static_$TAG.txt
  node $W/f5_rollen_statisch.mjs --chat $C/mixed_101/chat_100.jsonl --engines $E7,$E79,$E --json $R/rollen_statisch_$TAG.json > $R/rollen_statisch_$TAG.txt
  node $W/f5_content_sizes.mjs $E > $R/f5_content_sizes_$TAG.txt
  node $REPO/avereth-engine/tools/context_measure.mjs $E79 $E --budget 1400 --json $C/context_measure_279f_${TAG}_full.json > $R/context_measure_279f_$TAG.json
  # M-WI (nur die 34 V3-Fixture-Generierungen dieses Werkzeugs; Werkzeug des gemessenen Stands)
  (cd $E && node tools/lorebook_audit.mjs) > $R/lorebook_audit_$TAG.txt
  # (3) Rechenzeit Personenkontinuität: NUR auf ruhendem Rechner (keine Generatoren), beide Stände nacheinander, 3 Wiederholungen
  for i in 1 2 3; do
    node --max-old-space-size=6000 $W/personen_kontinuitaet_kosten.mjs --engine $E   $M1 $N25 $X25 $X5 $R1 >> $R/personen_kontinuitaet_kosten_$TAG.txt
    node --max-old-space-size=6000 $W/personen_kontinuitaet_kosten.mjs --engine $E79 $M1 $N25 $X25 $X5 $R1 >> $R/personen_kontinuitaet_kosten_279f_kontrolle.txt
  done
  # M-L ergänzend: Erzählerblock, Planner- und Extractor-Katalog je Zug (Endzustand), beide Stände
  node --max-old-space-size=6000 $W/kontextbau_kosten.mjs --engine $E   $M1 $X25 $X5 > $R/kontextbau_kosten_$TAG.txt
  node --max-old-space-size=6000 $W/kontextbau_kosten.mjs --engine $E79 $M1 $X25 $X5 > $R/kontextbau_kosten_279f_kontrolle.txt
}

vergleichen() {
  # gegen die .279-Basis (Fachplan F rohdaten); am Kandidaten zusätzlich gegen rohdaten/*_280.* dieses Ordners
  BR=$FB/rohdaten; V=$W/vergleich_basis.py
  {
    echo "## f5_kontext ($TAG) gegen f5_mess/*_279.json und basis279/kontext_verdraengung_279.json"
    python3 -I $V $R/f5_kontext_$TAG.json $BR/f5_mess/{npc_103_1000,quest_107_1000,party_105_1000,erinnerung_109_1000,mixed_101_2500}_279.json $BR/basis279/kontext_verdraengung_279.json
    echo "## katalog ($TAG) gegen basis279/katalog_wachstum_279.json, f5_mess/katalog_279.json"
    python3 -I $V $R/katalog_$TAG.json $BR/basis279/katalog_wachstum_279.json $BR/f5_mess/katalog_279.json
    echo "## nicht gelistet"
    for b in npc_103_chat_1000 npc_103_chat_2500 mixed_101_chat_5000; do python3 -I $V $R/nicht_gelistet_${b}_$TAG.json $BR/basis279/nicht_gelistet_$b.json; done
    echo "## Kurzname"
    python3 -I $V $R/personen_kurzname_npc300_$TAG.json $BR/basis279/personen_kurzname_npc300.json
    echo "## go-Ziele"
    python3 -I $V $R/go_ziele_$TAG.json $BR/basis279/go_ziele_p279.json
    echo "## bigbudget"; diff $R/f5_bigbudget_$TAG.txt $BR/proben/f5_bigbudget_279.txt && echo identisch
    echo "## content sizes"; diff $R/f5_content_sizes_$TAG.txt $BR/proben/f5_content_sizes_279.txt && echo identisch
  } > $R/vergleich_basis279_$TAG.txt 2>&1 || true
}

"${@:-messen}"
