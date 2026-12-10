#!/usr/bin/env bash
# Mechanik-Naturtest: eval/TABELLEN.md, the tables of the final report, from the evaluations, the run metrics and the
# billing close (no provider call). Usage: bash harness/tabellen.sh <lab>
set -euo pipefail
lab=${1:?lab}
cd "$lab"
{
  echo '# Mechanik-Naturtest – Tabellen des Abschlussberichts'
  echo
  echo "Erzeugt $(date -u +%Y-%m-%dT%H:%MZ) aus \`auswertung/*.eval.json\`, \`METRIKEN.json\` und \`ABRECHNUNG.json\` mit \`werkzeuge/mech_tables.py\`, \`campaign_table.py\`, \`misbook_classes.py\`, \`watch_table.py\` und \`metrics_groups.py\`. Gruppen nach dem Kandidaten, auf dem ein Lauf startete (\`messung/protokolle/runs.txt\`). K17 \`3eb7dc23\` und K18 \`be606453\` haben denselben Produktcode."
  python3 -I harness/mech_tables.py "$lab"
  echo
  echo '## Langkampagnen je Lauf (Phase 3)'
  echo
  python3 -I harness/campaign_table.py "$lab"
  echo
  echo '## Fehlbuchungen nach Art (geschützt: Geld, Besitz, Kampf, Quest; nicht geschützt: Zeit/Ort)'
  echo
  python3 -I harness/misbook_classes.py "$lab" --list
  echo
  echo '## Natürliche Belege je Beobachtungspunkt'
  echo
  python3 -I harness/watch_table.py "$lab"
  echo
  echo '## Modellaufrufe, Wartezeiten und Kosten je Gruppe'
  echo
  python3 -I harness/metrics_groups.py "$lab"
} > eval/TABELLEN.md
echo "wrote eval/TABELLEN.md ($(wc -l < eval/TABELLEN.md) lines)"
