#!/usr/bin/env python3
"""Zensus Schritt 5: Aggregation und Tabellenbausteine.

Aufruf: python3 -I aggregate.py <roh-Verzeichnis> <quelleninventar.json> <ausgabe-Verzeichnis>
Liest roh/alle_events.json, roh/npc_kuratiert.json und schreibt aggregat.json sowie
tabellen.md (Markdown-Bausteine fuer den Bericht).
"""
import json
import os
import re
import sys
from collections import Counter, defaultdict

ROH = sys.argv[1]
INV = json.load(open(sys.argv[2], encoding="utf-8"))
OUT = sys.argv[3]
allr = json.load(open(os.path.join(ROH, "alle_events.json"), encoding="utf-8"))
npcs = json.load(open(os.path.join(ROH, "npc_kuratiert.json"), encoding="utf-8"))
inv = {x["run"]: x for x in INV}

REALM = {"realm.valedorn_crown": "Valedorn Crown", "realm.caelreth": "Caelreth", "realm.duskreach": "Duskreach"}
CITY_REALM = {"loc.alderwatch": "Valedorn Crown", "loc.glassmere": "Caelreth", "loc.ashbridge": "Duskreach"}
DUNG = re.compile(r"^loc\.(mossback_warrens|glimmerdeep_grotto|old_crown_catacombs)")
DUNG_REALM = {"mossback_warrens": "Duskreach", "glimmerdeep_grotto": "Caelreth", "old_crown_catacombs": "Valedorn Crown"}


def realm_of(p, run):
    if p.get("realm") in REALM:
        return REALM[p["realm"]]
    par = p.get("parent") or ""
    for c, r in CITY_REALM.items():
        if par.startswith(c):
            return r
    m = DUNG.match(par)
    if m:
        return DUNG_REALM[m.group(1)]
    return CITY_REALM.get((run.get("start") or {}).get("location"), "?")


def place_class(p):
    par = p.get("parent") or ""
    if p.get("by") == "dungeon":
        return "Dungeonabschnitt (Engine)"
    if DUNG.match(par) or DUNG.match(p.get("id") or ""):
        return "Dungeonraum (erzaehlt)"
    if p.get("by") == "guild":
        return "Jagdgebiet (Board)"
    if p.get("kind") == "settlement":
        return "Siedlung"
    if any(par.startswith(c) for c in CITY_REALM):
        return "Unterort Stadt"
    return "Wildnis/Weg/Ort (erzaehlt)"


HABITAT_TYPES = [
    ("Muehlteich/Muehle/Wehr", r"millpond|(?<!the )\bmill\b(?! road)|mill's|sluice|weir\b|millrace|spillway"),
    ("Aalreusen/Schilf/Flats", r"eel|reed|reedbed|mudflat"),
    ("Gezeitenflaechen", r"tidal"),
    ("Obst-/Weingarten/Terrasse", r"orchard|vine|vineyard|terrace|cider|pear"),
    ("Huegelgrab/Graeberfeld/Friedhof", r"barrow|cairn|burial|grave|paupers|chapel"),
    ("Steinbruch/Quarry-Weg", r"quarry|chalk"),
    ("Gerberei", r"tann|tan-house|curing sheds"),
    ("Faehre/Furt/Uebergang", r"ferry|ford|crossing|culvert"),
    ("Moor/Heide/Marsch/Torf", r"moor|heath|marsh|mire|peat|fen|causeway|tidal"),
    ("Wald/Gehoelz", r"wood|woods|coppice|timber|thicket"),
    ("Feld/Weide/Gaerten", r"field|pasture|common|garden|plots|hedgerow|gorse"),
    ("Strasse/Weg", r"road|track|waystation|lane"),
]

CLIENT_TYPES = [
    ("Mueller/Muehlen", r"\bmill\b|miller|millpond|aldermill|millward"),
    ("Aal-/Fischer, Fischhaendler", r"eel|fish|fisher|wharf"),
    ("Tempel-/Grab-/Kirchenaemter", r"temple|grave|sexton|diocese|rector|cairn-warden|gravekeeper"),
    ("Obst-/Wein-/Gartenbau", r"orchard|cider|vint|vine|grower|garden|smallholder|vinekeeper"),
    ("Fuhrleute/Strassenleute", r"carter|haul|wainwright|wagon|toll-road|carters"),
    ("Hirten/Viehtreiber", r"shepherd|drover|sheep"),
    ("Gerber", r"tann"),
    ("Krone/Zoll/Strassenamt", r"crown|toll|roads office|bridges|warden of"),
    ("Faehrleute", r"ferry"),
    ("Steinbruch/Holz/Torf/Koehler", r"quarry|woodcutter|timber|peat|charcoal|chalkstone"),
    ("Akademie", r"academy"),
    ("Abenteurergilde", r"adventurers' guild|guild branch"),
    ("Weiler/Freisassen/Gemeinde", r"hamlet|freeholders|tenants|council|reeves"),
]


def classify(text, table):
    t = (text or "").lower()
    for name, pat in table:
        if re.search(pat, t):
            return name
    return "sonstige"


def main():
    res = {"runs": {}, "places_by_realm": defaultdict(list), "creatures_out": defaultdict(lambda: {"runs": set(), "n": 0, "anchors": set()}),
           "creatures_in": defaultdict(lambda: {"runs": set(), "n": 0}), "habitat_types": Counter(), "client_types": Counter(),
           "client_types_runs": defaultdict(set), "habitat_types_runs": defaultdict(set)}
    for run in allr:
        rid = run["run"]
        cls = Counter()
        for p in run["places"]:
            c = place_class(p)
            cls[c] += 1
            if c != "Dungeonabschnitt (Engine)":
                res["places_by_realm"][realm_of(p, run)].append({"run": rid, "i": p["i"], "name": p["name"], "class": c,
                                                                  "parent": p.get("parent"), "kind": p.get("kind"),
                                                                  "pop": (p.get("population") or {}).get("species")})
            pop = p.get("population") or {}
            if pop.get("species"):
                sp = pop["species"].lower()
                res["creatures_out"][sp]["runs"].add(rid)
                res["creatures_out"][sp]["anchors"].add(pop.get("anchor"))
                ht = classify(p["name"], HABITAT_TYPES)
                res["habitat_types"][ht] += 1
                res["habitat_types_runs"][ht].add(rid)
        n_out = n_in = 0
        for e in run["entities"]:
            if e["kind"] != "creature":
                continue
            loc = e.get("met_at") or (e.get("upd") or {}).get("at") or e.get("location") or ""
            sp = (e.get("species") or "?").lower()
            # Goblin-Junge (U15, hinter der Palisade in Mossback) und die blasse Katze (U18 M68, Old Crown l1_s3): Ortsfeld zeigt nur das Reich
            indung = bool(DUNG.match(str(e.get("id")).replace("mon.", "loc.")) or DUNG.match(str(loc))
                          or sp in ("goblin young", "pale dungeon cat"))
            if indung:
                res["creatures_in"][sp]["runs"].add(rid)
                res["creatures_in"][sp]["n"] += 1
                n_in += 1
            else:
                res["creatures_out"][sp]["runs"].add(rid)
                res["creatures_out"][sp]["n"] += 1
                res["creatures_out"][sp]["anchors"].add(e.get("anchor"))
                n_out += 1
        for q in run["quests"]:
            if q.get("kind") == "guild_contract" and q.get("client"):
                ct = classify(q["client"], CLIENT_TYPES)
                res["client_types"][ct] += 1
                res["client_types_runs"][ct].add(rid)
        tk = Counter(t["kind"] for t in run["threads"])
        res["runs"][rid] = {
            "build": run["build"], "folder": run["folder"], "start": (run.get("start") or {}).get("location"),
            "messages": inv[rid]["messages_dedup"], "events": inv[rid]["events_dedup"], "records": inv[rid]["records_dedup"],
            "place_classes": dict(cls), "npc_entities": sum(1 for e in run["entities"] if e["kind"] == "npc"),
            "npcs_curated": len(npcs.get(rid, [])), "named_npcs": sum(1 for x in npcs.get(rid, []) if not x["name"].startswith("(")),
            "creatures_out": n_out, "creatures_in": n_in, "threads": dict(tk), "quests": len(run["quests"]),
            "features": len(run["features"]),
        }
    # NPC-Archetypen
    arch_n = Counter()
    arch_runs = defaultdict(set)
    first_names = defaultdict(list)
    for rid, lst in npcs.items():
        if rid.startswith("_"):
            continue
        for x in lst:
            if x.get("engine"):
                continue
            arch_n[x["arch"]] += 1
            arch_runs[x["arch"]].add(rid)
            nm = x["name"]
            if not nm.startswith("(") and not nm.startswith("Doles"):
                fn = re.sub(r"^(old|Old|Mistress|Warden-Captain|Warden|Foreman|Tanner|Herr|Mother|Millward)\s+", "", nm).split()[0].strip('"(')
                first_names[fn].append(f"{rid}:{x['job'][:40]}")
    res["npc_arch"] = {k: {"n": v, "runs": sorted(arch_runs[k])} for k, v in arch_n.most_common()}
    res["first_names_multi"] = {k: v for k, v in sorted(first_names.items()) if len({s.split(':')[0] for s in v}) > 1 or len(v) > 1}
    # Serialisierbar machen
    out = json.loads(json.dumps(res, default=lambda o: sorted(o) if isinstance(o, set) else o))
    with open(os.path.join(OUT, "aggregat.json"), "w", encoding="utf-8") as fh:
        json.dump(out, fh, ensure_ascii=False, indent=1)
    # Markdown-Bausteine
    md = []
    md.append("## Baustein: Laufuebersicht\n")
    md.append("| Lauf | Build | Start | Nachr. | Events | Orte natuerl. (Unterort/Habitat/Wildnis/Dungeonraum/Siedlung) | NPC-Entitaeten / benannt | Kreaturen aussen/innen | Threads (sign/threat/promise/mystery/sonst.) |")
    md.append("|---|---|---|---:|---:|---|---|---|---|")
    for rid, r in out["runs"].items():
        pc = r["place_classes"]
        th = r["threads"]
        other = sum(v for k, v in th.items() if k not in ("sign", "threat", "promise", "mystery"))
        md.append(f"| {rid} | {r['build']} | {str(r['start']).replace('loc.', '')} | {r['messages']} | {r['events']} | "
                  f"{pc.get('Unterort Stadt', 0)}/{pc.get('Jagdgebiet (Board)', 0)}/{pc.get('Wildnis/Weg/Ort (erzaehlt)', 0)}/"
                  f"{pc.get('Dungeonraum (erzaehlt)', 0)}/{pc.get('Siedlung', 0)} | {r['npc_entities']} / {r['named_npcs']} | "
                  f"{r['creatures_out']}/{r['creatures_in']} | {th.get('sign', 0)}/{th.get('threat', 0)}/{th.get('promise', 0)}/{th.get('mystery', 0)}/{other} |")
    md.append("\n## Baustein: Kreaturen aussen (Boardpopulationen + Begegnungen)\n")
    md.append("| Art | Laeufe | Begegnete Individuen | Koerperbau-Anker |")
    md.append("|---|---|---:|---|")
    for sp, v in sorted(out["creatures_out"].items(), key=lambda kv: (-len(kv[1]["runs"]), kv[0])):
        md.append(f"| {sp} | {len(v['runs'])} ({', '.join(v['runs'])}) | {v['n']} | {', '.join(a for a in v['anchors'] if a)} |")
    md.append("\n## Baustein: Kreaturen innen (begegnet in Dungeons)\n")
    md.append("| Art | Laeufe | Individuen |")
    md.append("|---|---|---:|")
    for sp, v in sorted(out["creatures_in"].items(), key=lambda kv: (-len(kv[1]["runs"]), kv[0])):
        md.append(f"| {sp} | {len(v['runs'])} ({', '.join(v['runs'])}) | {v['n']} |")
    md.append("\n## Baustein: Habitat-Typen der Boardjagden\n")
    for k, v in out["habitat_types"].items() if isinstance(out["habitat_types"], dict) else []:
        pass
    for k, v in sorted(res["habitat_types"].items(), key=lambda kv: -kv[1]):
        md.append(f"- {k}: {v} Jagdgebiete in {len(res['habitat_types_runs'][k])} Laeufen")
    md.append("\n## Baustein: Auftraggeber-Typen (Gildenauftraege)\n")
    for k, v in sorted(res["client_types"].items(), key=lambda kv: -kv[1]):
        md.append(f"- {k}: {v} Auftraege in {len(res['client_types_runs'][k])} Laeufen")
    md.append("\n## Baustein: NPC-Archetypen\n")
    md.append("| Archetyp | Personen | Laeufe |")
    md.append("|---|---:|---|")
    for k, v in out["npc_arch"].items():
        md.append(f"| {k} | {v['n']} | {len(v['runs'])} |")
    md.append("\n## Baustein: Mehrfach vergebene Vornamen\n")
    for k, v in out["first_names_multi"].items():
        md.append(f"- {k}: {'; '.join(v)}")
    with open(os.path.join(OUT, "tabellen.md"), "w", encoding="utf-8") as fh:
        fh.write("\n".join(md) + "\n")
    print("ok", len(out["runs"]))


if __name__ == "__main__":
    main()
