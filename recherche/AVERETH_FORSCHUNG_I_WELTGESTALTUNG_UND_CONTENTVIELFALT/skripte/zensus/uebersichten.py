#!/usr/bin/env python3
"""Zensus: erzeugt die Text-Uebersichten unter roh/ neu (Orte, NPCs, Kreaturen, Fakten,
Auftraege, Bewegungen/Reisezeiten, Distanzsaetze).

Aufruf: python3 -I uebersichten.py <roh-Verzeichnis> <runs-Verzeichnis>
Voraussetzung: extract_events.py und msg_locations.py wurden ausgefuehrt.
"""
import json
import os
import re
import sys

ROH, RUNS = sys.argv[1], sys.argv[2]
allr = json.load(open(os.path.join(ROH, "alle_events.json"), encoding="utf-8"))
locs = json.load(open(os.path.join(ROH, "nachricht_orte.json"), encoding="utf-8"))
DUNG = re.compile(r"(mossback_warrens|glimmerdeep_grotto|old_crown_catacombs)")
BORING = re.compile(r"^(occupation|voice|voice_manner|manner|assessment|loot|offers|greeting|remark|asks|knows|says|reminds|"
                    r"behavior|position|alert|noticed_alaric|took|carries|account|instructed|informed|dinner_response|"
                    r"will_tell_marda|appearance|warned|warning|advice)$")


def w(name, lines):
    with open(os.path.join(ROH, name), "w", encoding="utf-8") as fh:
        fh.write("\n".join(lines) + "\n")


def main():
    orte, npc, kre, fak, auf, bew = [], [], [], [], [], []
    for r in allr:
        st = (r.get("start") or {}).get("location")
        orte.append(f"===== {r['run']} {r['build']} start={st}")
        for p in r["places"]:
            if p["by"] == "dungeon":
                continue
            pop = p.get("population") or {}
            pops = f" pop={pop.get('species')}[{pop.get('anchor')}] L{pop.get('levels')}" if pop else ""
            orte.append(f"  i{p['i']:>3} {p['kind'][:5]:<5} {p['by'][:5]:<5} {p['name']!s:<60} <{p['parent']}>{pops}")
        npc.append(f"===== {r['run']} {r['build']}")
        occ = {}
        for f in r["facts"]:
            if f["p"] == "occupation":
                occ.setdefault(f["s"], []).append(f["o"])
        for e in r["entities"]:
            u = e.get("upd") or {}
            if e["kind"] == "npc":
                nm = e.get("name") or u.get("name") or u.get("known_name")
                npc.append(f"  i{e['i']:>3} {e['id']:<40} name={nm!s:<18} tpl={e.get('template')!s:<10} loc={e.get('location')} | "
                           f"{(e.get('traits') or '')[:170]} | occ={occ.get(e['id'])} at={u.get('at')}")
            else:
                pr = e.get("profile") or {}
                loc = e.get("met_at") or u.get("at") or e.get("location")
                ind = bool(DUNG.search(str(e.get("id"))) or DUNG.search(str(loc)))
                nm = e.get("name") or u.get("name") or u.get("known_name")
                kre.append(f"{r['run']} i{e['i']:>3} {'DUNG' if ind else 'OUT '} sp={e.get('species')!s:<26} anchor={e.get('anchor') or pr.get('anchor')!s:<12} "
                           f"type={pr.get('type') or u.get('type')!s:<7} L{pr.get('level')!s:<3} name={nm!s:<18} loc={loc}")
        fak.append(f"===== {r['run']}")
        for f in r["facts"]:
            if f["boring"] or f["s"] == "pc" or BORING.match(f["p"] or ""):
                continue
            fak.append(f"  M{f['i']:>3} {f['s']!s:<38.38} {f['p']:<16.16} {str(f['o'])[:180]}")
        auf.append(f"===== {r['run']}")
        for q in r["quests"]:
            ob = q["objectives"][0] if q["objectives"] else {}
            auf.append(f"  i{q['i']:>3} L{q.get('level')!s:<3} {q.get('payout_cp')!s:>4}cp | {q['title']!s:<46.46} | client={q.get('client')!s:<60.60} | "
                       f"{ob.get('verb')} {ob.get('qty')} {ob.get('what')} @ {ob.get('where')}")
        bew.append(f"===== {r['run']}")
        for mv in r["moves"]:
            if not mv["moves"] and mv["minutes_total"] < 30:
                continue
            tgt = " -> ".join(str(m["at"]) for m in mv["moves"])
            tm = ", ".join(f"{t['minutes']}({t['why']})" for t in mv["time"])
            bew.append(f"  M{mv['i']:>3} from={mv['from']} | {tgt} | t={tm} | {(mv.get('input') or '')[:70]}")
    w("orte_uebersicht.txt", orte)
    w("npc_uebersicht.txt", npc)
    w("kreaturen_uebersicht.txt", kre)
    w("fakten_uebersicht.txt", fak)
    w("auftraege_uebersicht.txt", auf)
    w("bewegungen_reisezeiten.txt", bew)
    # Distanzsaetze aus Nicht-Dungeon-Narration
    pat = re.compile(r"\b(half a day|half-day|half day|a day'?s|day'?s (?:walk|ride|journey|travel)|(?:two|three|four|five|six|several) days|"
                     r"an? hour'?s|hour'?s (?:walk|ride)|half an hour|half-hour|(?:an|one|two|three|four|five) hours?|a morning'?s|morning'?s walk|"
                     r"(?:a|one|two|three|four|five|ten|twenty|\d+) (?:miles?|leagues?)|\bmiles? (?:east|west|north|south|out|off|up|down|from|past|beyond)|"
                     r"leagues?|(?:one|two|three|four|five) streets?|upstream|downstream|(?:north|south|east|west)(?:ward)? of (?:the city|town|ashbridge|alderwatch|glassmere|here)|"
                     r"(?:north|south|east|west) gate|(?:north|south|east|west) road|crownheart|asterhall|blackgate|valedorn|caelreth|duskreach|cinder throne|thornheart|ashen scale|verdant fang)\b", re.I)
    dist = []
    for fn in sorted(os.listdir(RUNS)):
        run = json.load(open(os.path.join(RUNS, fn), encoding="utf-8"))
        dmap = {x["i"]: x for x in locs[run["run"]]}
        dist.append(f"===== {run['run']}")
        seen = set()
        for m in run["messages"]:
            if m["role"] != "narrator" or m["i"] == 0 or dmap.get(m["i"], {}).get("dungeon"):
                continue
            for s in re.split(r"(?<=[.!?”\"])\s+|\n+", m["text"].replace("\r", "")):
                s = s.strip()
                if not s or ("**" in s and re.search(r"\d+\s*(?:cp|copper)", s)):
                    continue
                if pat.search(s) and s[:100] not in seen:
                    seen.add(s[:100])
                    dist.append(f"  M{m['i']}: {s[:330]}")
    w("distanz_saetze.txt", dist)
    print("ok")


if __name__ == "__main__":
    main()
