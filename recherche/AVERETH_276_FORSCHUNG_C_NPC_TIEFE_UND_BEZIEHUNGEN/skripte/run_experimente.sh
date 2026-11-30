#!/usr/bin/env bash
# Forschung C – reproduziert die Offline-Experimente 01–07 (nur lesend, keine Providerrequests, kein Produktwrite).
# Aufruf aus dem Repository-Wurzelverzeichnis eines main-Checkouts:
#   git worktree add /tmp/prod276 d2a4ba580d5c4f5113994746bf5f48b801e61443
#   ENGINE=/tmp/prod276/avereth-engine ENTPACKT=/tmp/forschung_c_entpackt bash recherche/AVERETH_276_FORSCHUNG_C_NPC_TIEFE_UND_BEZIEHUNGEN/skripte/run_experimente.sh
# ENTPACKT muss ein neues, leeres Verzeichnis außerhalb des Repositorys sein (archivierte Originale werden dort entpackt).
set -euo pipefail
: "${ENGINE:?ENGINE auf avereth-engine eines d2a4ba58-Checkouts setzen}"
: "${ENTPACKT:?ENTPACKT auf ein neues leeres Verzeichnis setzen}"
B=recherche/AVERETH_276_FORSCHUNG_C_NPC_TIEFE_UND_BEZIEHUNGEN
S=$B/skripte; A=$B/ausgaben; T=testrun_10b
mkdir -p "$ENTPACKT/korpus/user12" "$ENTPACKT/korpus/npcpilot01" "$ENTPACKT/chats/user18_266" "$A"
unzip -q -o "$T/user-20261125-005145-211/originals/User12_211_Quellenarchiv.zip" -d "$ENTPACKT/korpus/user12"
tar -xJf "$T/archiv/npc-20261109-160250Z/originals/originals.tar.xz" -C "$ENTPACKT/korpus/npcpilot01"
gunzip -c "$T/user-20261128-163231-265/originals_266/chat.jsonl.gz" > "$ENTPACKT/chats/user18_266/chat.jsonl"

# 01 Kartenrekonstruktion (Engine-Block je Spielereingabe, Budget 1400/800 wie im Produkt)
for pair in "User21:$T/user-20261130-143042-276/originals/chat.jsonl" "User18_266:$ENTPACKT/chats/user18_266/chat.jsonl" \
            "User15:$T/user-20261126-085419-218/originals/chat.jsonl" "User20:$T/user-20261129-173129-270/originals/chat.jsonl" \
            "User12b:$ENTPACKT/korpus/user12/phase-b/chat.jsonl"; do
  ENGINE="$ENGINE" CHAT="${pair#*:}" LABEL="${pair%%:*}" node "$S/exp01_kartenrekonstruktion.mjs"
done
# 02 Korpus der Eventlogs (alle archivierten Läufe mit Events; kumulative Exporte entdoppelt)
python3 -I "$S/exp02_korpus_extraktion.py" "$T" "$ENTPACKT/korpus" > "$A/exp02_korpus.json"
python3 -I "$S/exp02_zusammenfassung.py" "$A/exp02_korpus.json" > "$A/exp02_zusammenfassung.json"
# 03 Prototyp gemeinsame Geschichte (User21, Zug 17 und 19)
for at in 41 47; do ENGINE="$ENGINE" CHAT="$T/user-20261130-143042-276/originals/chat.jsonl" LABEL=User21 AT=$at node "$S/exp03_gemeinsame_geschichte.mjs"; done
# 04 Haltung in Erinnerungen/Fakten, 06 Thread-Text-Überschreibung, 07 Ankerquote
python3 -I "$S/exp04_haltung_in_erinnerungen.py" "$A/exp02_korpus.json" > "$A/exp04_haltung.json"
python3 -I "$S/exp06_threadtext_drift.py" "$A/exp02_korpus.json" > "$A/exp06_threadtext.json"
python3 -I "$S/exp07_anker_quote.py" "$A/exp02_korpus.json" > "$A/exp07_anker.json"
# 05 Initiative-Anlässe (Erzählhinweis-Prototyp)
for pair in "User21:$T/user-20261130-143042-276/originals/chat.jsonl" "User18_266:$ENTPACKT/chats/user18_266/chat.jsonl" \
            "User15:$T/user-20261126-085419-218/originals/chat.jsonl" "User12b:$ENTPACKT/korpus/user12/phase-b/chat.jsonl" \
            "NPCPilot01:$ENTPACKT/korpus/npcpilot01/chat.jsonl" \
            "OR_halloran211:$T/openrouter-20261124-langzeit-211/halloran-211/original-chat.jsonl.gz" \
            "OR_alderwatch211:$T/openrouter-20261124-langzeit-211/alderwatch-211/original-chat.jsonl.gz"; do
  ENGINE="$ENGINE" CHAT="${pair#*:}" LABEL="${pair%%:*}" node "$S/exp05_initiative_anlaesse.mjs"
done
mv "$S"/exp0[135]_*.json "$A"/ 2>/dev/null || true
# absolute Pfade des Entpackverzeichnisses in den Ausgaben neutralisieren
sed -i -e "s#$ENTPACKT/korpus/#<entpackt>/#g" -e "s#$ENTPACKT/chats/#<entpackt>/#g" -e "s#$(pwd)/##g" "$A"/*.json
echo "fertig: $A"
