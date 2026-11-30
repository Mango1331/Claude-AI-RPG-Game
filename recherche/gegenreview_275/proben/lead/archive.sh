#!/usr/bin/env bash
# Copies the review evidence into the repository folder recherche/gegenreview_275 (scripts, small outputs, results, screenshots).
set -euo pipefail
R=/tmp/claude-0/-home-user-Claude-AI-RPG-Game/03cc9e30-4747-5268-b433-1a213f9614d1/scratchpad/r275
DST=/home/user/Claude-AI-RPG-Game/recherche/gegenreview_275
cd "$R"
rm -rf "$DST"; mkdir -p "$DST/ergebnisse" "$DST/proben" "$DST/bilder"
cp "$R/BRIEFING.md" "$R/BRIEFING_R2.md" "$DST/"
# structured results of all agents (round 1 and 2)
cp "$R"/results/*.json "$DST/ergebnisse/"
# probe scripts (< 300 KB) and small outputs (< 100 KB) per agent; no engine copies, no product originals, no big dumps, no screenshots
cd "$R/agents"
for d in */; do
  d=${d%/}
  find "$d" -type f \
    \( \( \( -name '*.mjs' -o -name '*.js' -o -name '*.sh' -o -name '*.py' -o -name '*.diff' -o -name '*.md' \) -size -300k \) \
       -o \( \( -name '*.txt' -o -name '*.log' -o -name '*.json' \) -size -100k \) \) \
    -not -path '*/node_modules/*' -not -path '*/shots/*' -not -path '*/head_tests_ui/*' \
    \( -not -path "$d/engine*/*" -o -path "$d/engine/probes/*" -o -path "$d/engine/zz/*" -o -path "$d/engine/tests/ui/zz_*" \) \
    -not -path "$d/mut/*" -not -path "$d/engine_mut/*" -not -path "$d/engine270/*" -not -path "$d/engine_fix/*" \
    -not -path 'lead/report_parts/*' -not -path 'lead/report_parts_old/*' \
    -not -name '*.orig.js' -not -name '*.orig' -not -name '*_test.md' -not -name 'SOLL_IST_MATRIX*.md' -not -name 'BERICHT*.md' \
    -not -name 'konsolidierung.md' -not -name 'README_gegenreview.md' -not -name 'dash.py' \
    -print0 | while IFS= read -r -d '' f; do mkdir -p "$DST/proben/$(dirname "$f")"; cp "$f" "$DST/proben/$f"; done
done
# selected screenshots of round 1
S="$R/agents/host-views/shots"
cp "$S/probe_l_town_after_arrowright.jpg" "$DST/bilder/hv03_pfeiltaste_swipe.jpg"
cp "$S/dungeon_1180x900_confirm_aufgeben.jpg" "$DST/bilder/hv01_rueckfrage_unter_dem_zeiger.jpg"
cp "$S/probe_k_dblclick_party_1180x900_party.jpg" "$DST/bilder/hv02_doppelklick_party.jpg"
cp "$S/probe_j_travel_world_pending.jpg" "$DST/bilder/hv07_karte_waehrend_weltabgleich.jpg"
cp "$S/probe_m_1180x900_after_system_action.jpg" "$DST/bilder/hv04_hv08_nach_systemaktion.jpg"
cp "$S/town_1180x900_closed.jpg" "$DST/bilder/hv05_zwei_tabzeilen_1180.jpg"
cp "$S/party_1000x800_draft_wege.jpg" "$DST/bilder/hv06_hoehe_party_1000x800.jpg"
cp "$S/u20_1180x900_pane_karte.jpg" "$DST/bilder/hv10_karte_1180.jpg"
# screenshots of the round-2 browser re-run (file names already start with r2_)
for extra in "$R"/agents/r2-host-verify/shots/*.jpg; do
  [ -f "$extra" ] || continue
  b=$(basename "$extra"); case "$b" in r2_*) ;; *) b="r2_$b";; esac
  cp "$extra" "$DST/bilder/$b"
done
cp "$R/agents/host-views/tables.md" "$DST/proben/host-views/tables.md" 2>/dev/null || true
# the browser harness the host reviewers added to their private engine copies (tools only; product files unchanged)
for h in host-views r2-host-verify; do
  for f in views_smoke.mjs run_views.mjs isolated.mjs; do
    [ -f "$R/agents/$h/engine/tools/st_live/$f" ] && { mkdir -p "$DST/proben/$h/harness"; cp "$R/agents/$h/engine/tools/st_live/$f" "$DST/proben/$h/harness/"; }
  done
done
du -sh "$DST"; find "$DST" -type f | wc -l
