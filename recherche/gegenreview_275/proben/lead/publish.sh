#!/usr/bin/env bash
# Assembles report and matrix, rebuilds the evidence folder and places everything in the repository (no git operations).
set -euo pipefail
L=/tmp/claude-0/-home-user-Claude-AI-RPG-Game/03cc9e30-4747-5268-b433-1a213f9614d1/scratchpad/r275/agents/lead
REPO=/home/user/Claude-AI-RPG-Game
cd "$L"
python3 assemble.py "$L/BERICHT_final.md" "$L/SOLL_IST_MATRIX_final.md" | tail -3
bash "$L/archive.sh" | tail -2
cp "$L/BERICHT_final.md" "$REPO/recherche/AVERETH_275_FABLE_UNABHAENGIGER_MASTERPLAN_GEGENREVIEW.md"
cp "$L/SOLL_IST_MATRIX_final.md" "$REPO/recherche/gegenreview_275/SOLL_IST_MATRIX.md"
cp "$L/README_gegenreview.md" "$REPO/recherche/gegenreview_275/README.md"
# relative links of the report, the README and the matrix must resolve
python3 - "$REPO" <<'EOF'
import re, os, sys
repo = sys.argv[1]
bad = []
for f in ['recherche/AVERETH_275_FABLE_UNABHAENGIGER_MASTERPLAN_GEGENREVIEW.md', 'recherche/gegenreview_275/README.md', 'recherche/gegenreview_275/SOLL_IST_MATRIX.md', 'recherche/README.md', '03_AKTUELLER_PROJEKTSTAND.md', '06_PATCH10B_MASTERPLAN_UND_REVIEWS.md']:
    p = os.path.join(repo, f)
    for m in re.finditer(r'\]\(([^)#\s]+)(#[^)]*)?\)', open(p, encoding='utf-8').read()):
        t = m.group(1)
        if t.startswith('http'):
            continue
        if not os.path.exists(os.path.normpath(os.path.join(os.path.dirname(p), t))):
            bad.append((f, t))
print('broken links:', bad)
EOF
du -sh "$REPO/recherche/gegenreview_275"
