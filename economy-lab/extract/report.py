#!/usr/bin/env python3
"""Aggregiert out/runs.json zu Kalibrierungsbandbreiten (calibration.json) und einer Markdown-Übersicht.

Aufruf:  python3 extract/report.py out/runs.json out
Nur Standardbibliothek. Zählt nur Endstände (Präfixe sind in runs.json bereits markiert) und trennt
Kohorten nach höchstem Build der Aufnahme. Beobachtete Kaufkraft ist kein Sollwert.
"""
import json, os, re, statistics as st, sys, collections

COHORTS = [  # (name, min_build, max_build, Beschreibung)
    ("C0", 0, 280, "vor .281: ältere Wirtschaft, keine Handelsstufen"),
    ("C1", 281, 290, ".281-.290: Handelsbuch, alte Lohnbänder"),
    ("C2", 291, 306, ".291-.306: Übergang, .305 mit Überzahlung von Arbeitsquests"),
    ("C3", 307, 999, ".307k/.311: G1, Lohn nach Aufgabe und Gefahrenlage"),
]
CHECK = [10, 20, 30, 40, 60, 80, 100, 120]
MIN_INPUTS = 20  # darunter: Kurzlauf, keine Progression


def build_no(b):
    m = re.search(r"\.(\d+)$", b or "")
    return int(m.group(1)) if m else 0


def cohort_of(r):
    b = max(build_no(x) for x in r["builds"]) if r.get("builds") else 0
    for name, lo, hi, _ in COHORTS:
        if lo <= b <= hi:
            return name, b
    return "C?", b


def source_of(path):
    top = path.split("/")[0]
    if top.startswith("user-"):
        return "user"
    if "nutzertest" in top:
        return "ai_user_sim"
    if top.startswith("openrouter-"):
        return "ai_natural"
    return "archive"


def q(vals, p):
    vals = sorted(v for v in vals if v is not None)
    if not vals:
        return None
    if len(vals) == 1:
        return vals[0]
    k = (len(vals) - 1) * p
    f = int(k)
    c = min(f + 1, len(vals) - 1)
    return round(vals[f] + (vals[c] - vals[f]) * (k - f), 2)


def band(vals):
    vals = [v for v in vals if v is not None]
    if not vals:
        return {"n": 0}
    return {"n": len(vals), "p25": q(vals, .25), "median": q(vals, .5), "p75": q(vals, .75),
            "min": min(vals), "max": max(vals)}


def at_input(timeline, n, key):
    """Wert von key am letzten Timeline-Punkt mit input <= n (Timeline enthält nur Änderungspunkte)."""
    v = None
    for p in timeline:
        if p["input"] is not None and p["input"] <= n:
            v = p[key]
        else:
            break
    return v


def main(src, outdir):
    runs = json.load(open(src))
    full = [r for r in runs if "flows" in r]
    for r in full:
        r["_cohort"], r["_build"] = cohort_of(r)
        r["_source"] = source_of(r["path"])
        r["_long"] = (r.get("inputs") or 0) >= MIN_INPUTS
    long_ = [r for r in full if r["_long"]]

    cal = {"meta": {"source": os.path.basename(src), "campaigns": len(full), "long_campaigns": len(long_),
                     "min_inputs": MIN_INPUTS, "cohorts": {c[0]: c[3] for c in COHORTS},
                     "note": "Beobachtete Werte, keine Sollwerte. Eingaben = Spielerzüge mit turn.begun (inkl. lokaler Züge)."},
           "cohorts": {}}

    for cname, *_ in COHORTS:
        rs = [r for r in long_ if r["_cohort"] == cname]
        allc = [r for r in full if r["_cohort"] == cname]
        if not allc:
            continue
        c = {"campaigns_all": len(allc), "campaigns_long": len(rs),
             "sources": dict(collections.Counter(r["_source"] for r in rs)),
             "classes": dict(collections.Counter(r["class"] for r in rs))}
        per = lambda f: band([f(r) for r in rs if r["inputs"]])
        c["inputs"] = per(lambda r: r["inputs"])
        c["final_level"] = per(lambda r: r["final_level"])
        c["xp_per_input"] = per(lambda r: r["xp_total"] / r["inputs"])
        c["quest_xp_share"] = per(lambda r: (r["xp_by"].get("quest", 0) / r["xp_total"]) if r["xp_total"] else None)
        c["game_min_per_input"] = per(lambda r: r["game_minutes"] / r["inputs"] if r.get("game_minutes") else None)
        c["gold_end"] = per(lambda r: r["gold_end"])
        inc_keys = lambda r: {k: v for k, v in r["flows"].items() if v > 0}
        c["income_per_100_inputs"] = per(lambda r: 100 * sum(inc_keys(r).values()) / r["inputs"])
        c["quest_pay_per_100_inputs"] = per(lambda r: 100 * r["flows"].get("quest:guild", 0) / r["inputs"])
        c["spend_per_100_inputs"] = per(lambda r: -100 * sum(v for v in r["flows"].values() if v < 0) / r["inputs"])
        c["loot_value_per_100_inputs"] = per(lambda r: 100 * (r.get("loot_value") or 0) / r["inputs"])
        c["fights_per_100_inputs"] = per(lambda r: 100 * r["fights"] / r["inputs"])
        c["quests_per_100_inputs"] = per(lambda r: 100 * r["quests_done"] / r["inputs"])
        c["death_rate"] = round(sum(1 for r in rs if r["deaths"]) / len(rs), 3) if rs else None
        # Einkommen und Ausgaben nach Kategorie (Summe über Kohorte, je 100 Eingaben)
        tot_in = sum(r["inputs"] for r in rs) or 1
        flows = collections.Counter()
        for r in rs:
            for k, v in r["flows"].items():
                flows[k] += v
        c["flows_per_100_inputs_pooled"] = {k: round(100 * v / tot_in, 1) for k, v in flows.most_common()}
        # Checkpoints
        cps = {}
        for n in CHECK:
            sub = [r for r in rs if r["inputs"] >= n]
            if len(sub) < 2:
                continue
            cps[n] = {"level": band([at_input(r["timeline"], n, "level") for r in sub]),
                      "gold": band([at_input(r["timeline"], n, "gold") for r in sub]),
                      "xp": band([at_input(r["timeline"], n, "xp") for r in sub])}
        c["checkpoints"] = cps
        # Level-Tempo: Eingaben bis Level L
        lv = {}
        for L in (3, 5, 7, 9, 11, 13, 15):
            vals = []
            for r in rs:
                hit = [x["input"] for x in r["levels"] if x["level"] >= L and x["input"] is not None]
                if hit:
                    vals.append(min(hit))
            if len(vals) >= 2:
                lv[L] = band(vals)
        c["inputs_to_level"] = lv
        # Ausrüstung
        gear_buys = [p for r in rs for p in r["purchases"] if p["cat"] == "gear"]
        c["gear"] = {"campaigns_with_gear_purchase": sum(1 for r in rs if any(p["cat"] == "gear" for p in r["purchases"])),
                     "gear_purchases": [{"what": p["what"], "gold": p["gold"], "quality": p.get("quality"), "rank": p.get("rank"), "input": p.get("input")} for p in gear_buys],
                     "campaigns_with_equip_change": sum(1 for r in rs if r["equips"]),
                     "share_end_gold_ge_fine_F_weapon_140": round(sum(1 for r in rs if r["gold_end"] >= 140) / len(rs), 2) if rs else None,
                     "share_end_gold_ge_superior_F_weapon_260": round(sum(1 for r in rs if r["gold_end"] >= 260) / len(rs), 2) if rs else None,
                     "share_end_gold_ge_exceptional_F_weapon_480": round(sum(1 for r in rs if r["gold_end"] >= 480) / len(rs), 2) if rs else None}
        # Quests
        qs = [qq for r in allc for qq in r.get("quests", [])]
        fam = collections.defaultdict(list)
        for qq in qs:
            fam[(qq.get("family") or "?", qq.get("qtype") or "?")].append(qq)
        c["quests"] = {
            "n": len(qs),
            "pay": band([qq["pay"] for qq in qs]),
            "xp": band([qq["xp"] for qq in qs]),
            "qlevel_minus_pclevel_at_take": band([qq["qlevel"] - qq["pc_level_taken"] for qq in qs if qq.get("pc_level_taken") and qq.get("qlevel") is not None]),
            "levels_gained_during": band([qq["pc_level_done"] - qq["pc_level_taken"] for qq in qs if qq.get("pc_level_taken") and qq.get("pc_level_done")]),
            "inputs_take_to_done": band([qq["input_done"] - qq["inputs_taken"] for qq in qs if qq.get("inputs_taken") is not None and qq.get("input_done") is not None]),
            "by_family": {f"{k[0]}/{k[1]}": {"n": len(v), "pay_median": q([x["pay"] for x in v], .5), "xp_median": q([x["xp"] for x in v], .5),
                                              "qlevel_median": q([x["qlevel"] for x in v if x.get("qlevel") is not None], .5)} for k, v in sorted(fam.items())},
        }
        # Klassen
        cls = {}
        for k in sorted(set(r["class"] for r in rs if r["class"])):
            sub = [r for r in rs if r["class"] == k]
            cls[k] = {"n": len(sub), "xp_per_input": q([r["xp_total"] / r["inputs"] for r in sub], .5),
                      "income_per_100": q([100 * sum(v for v in r["flows"].values() if v > 0) / r["inputs"] for r in sub], .5),
                      "fights_per_100": q([100 * r["fights"] / r["inputs"] for r in sub], .5),
                      "death_rate": round(sum(1 for r in sub if r["deaths"]) / len(sub), 2)}
        c["by_class"] = cls
        # Quelle (Spielweise): Nutzer, KI-Naturtest, KI-Nutzersimulation
        srcs = {}
        for k in sorted(set(r["_source"] for r in rs)):
            sub = [r for r in rs if r["_source"] == k]
            srcs[k] = {"n": len(sub), "xp_per_input": q([r["xp_total"] / r["inputs"] for r in sub], .5),
                       "quests_per_100": q([100 * r["quests_done"] / r["inputs"] for r in sub], .5),
                       "income_per_100": q([100 * sum(v for v in r["flows"].values() if v > 0) / r["inputs"] for r in sub], .5)}
        c["by_source"] = srcs
        cal["cohorts"][cname] = c

    # Segmente nach Spielweise (Mensch vs. KI), kohortenübergreifend, nur Builds >= .281
    segs = {
        "user_human": [r for r in long_ if r["_source"] == "user" and r["_build"] >= 281],
        "ai_user_sim_C1": [r for r in long_ if r["_source"] == "ai_user_sim"],
        "ai_natural_C1": [r for r in long_ if r["_source"] == "ai_natural" and r["_cohort"] == "C1"],
        "ai_natural_C2": [r for r in long_ if r["_source"] == "ai_natural" and r["_cohort"] == "C2"],
        "ai_knowing_C3": [r for r in long_ if r["_cohort"] == "C3"],
    }
    cal["segments"] = {}
    for sname, rs in segs.items():
        if not rs:
            continue
        sg = {"n": len(rs), "runs": [r["path"] for r in rs],
              "inputs": band([r["inputs"] for r in rs]), "final_level": band([r["final_level"] for r in rs]),
              "xp_per_input": band([r["xp_total"] / r["inputs"] for r in rs]),
              "income_per_100": band([100 * sum(v for v in r["flows"].values() if v > 0) / r["inputs"] for r in rs]),
              "spend_per_100": band([-100 * sum(v for v in r["flows"].values() if v < 0) / r["inputs"] for r in rs]),
              "gold_end": band([r["gold_end"] for r in rs]),
              "real_min_per_input": band([r["real_ms"] / 60000 / r["inputs"] for r in rs if r.get("real_ms")]),
              "game_min_per_input": band([r["game_minutes"] / r["inputs"] for r in rs if r.get("game_minutes")]),
              "inputs_to_level": {}}
        for Lv in (3, 5, 7, 9, 11, 13, 15, 17):
            vals = [min(x["input"] for x in r["levels"] if x["level"] >= Lv and x["input"] is not None)
                    for r in rs if any(x["level"] >= Lv and x["input"] is not None for x in r["levels"])]
            if vals:
                sg["inputs_to_level"][Lv] = band(vals)
        # gepoolte Geldflüsse je 100 Eingaben (Summe der Buchungen / Summe der Eingaben)
        pool, n_in = {}, sum(r["inputs"] for r in rs)
        for r in rs:
            for k_, v_ in r["flows"].items():
                pool[k_] = pool.get(k_, 0) + v_
        sg["flows_per_100_pooled"] = {k_: round(100 * v_ / n_in, 1) for k_, v_ in sorted(pool.items(), key=lambda t: -t[1])}
        cal["segments"][sname] = sg

    # Einzelliste der langen Läufe (für Nachvollzug)
    cal["long_runs"] = [{"path": r["path"], "cohort": r["_cohort"], "build": r["_build"], "source": r["_source"], "class": r["class"],
                          "inputs": r["inputs"], "level": r["final_level"], "rank": r["final_rank"], "xp": r["xp_total"],
                          "gold_end": r["gold_end"], "quests": r["quests_done"], "fights": r["fights"], "deaths": r["deaths"],
                          "gear_buys": sum(1 for p in r["purchases"] if p["cat"] == "gear"), "equips": len(r["equips"])}
                         for r in sorted(long_, key=lambda r: (r["_build"], r["path"]))]
    os.makedirs(outdir, exist_ok=True)
    json.dump(cal, open(os.path.join(outdir, "calibration.json"), "w"), indent=1, ensure_ascii=False)
    write_md(cal, os.path.join(outdir, "CALIBRATION.md"))
    print("ok", len(full), "Kampagnen,", len(long_), "lang")


def g(x, spec='g'):
    return '–' if x is None else format(x, spec)


def fmt(b, k="median"):
    if not b or not b.get("n"):
        return "–"
    return f"{g(b['median'])} ({g(b['p25'])}–{g(b['p75'])})"


def write_md(cal, path):
    L = ["# Kalibrierung aus Aufnahmen (automatisch erzeugt)", "",
         f"Quelle: `{cal['meta']['source']}`. Endstände: {cal['meta']['campaigns']}, davon {cal['meta']['long_campaigns']} mit mindestens {cal['meta']['min_inputs']} Eingaben.",
         "Werte als Median (p25–p75). Beobachtung, kein Sollwert.", ""]
    L.append("| Kohorte | Läufe | Eingaben | Endlevel | XP/Eingabe | Quest-XP-Anteil | Einnahmen/100 | davon Quests/100 | Ausgaben/100 | Endgold | Tod |")
    L.append("|---|---|---|---|---|---|---|---|---|---|---|")
    for k, c in cal["cohorts"].items():
        L.append(f"| {k} | {c['campaigns_long']} | {fmt(c['inputs'])} | {fmt(c['final_level'])} | {fmt(c['xp_per_input'])} | {fmt(c['quest_xp_share'])} | "
                 f"{fmt(c['income_per_100_inputs'])} | {fmt(c['quest_pay_per_100_inputs'])} | {fmt(c['spend_per_100_inputs'])} | {fmt(c['gold_end'])} | {c['death_rate']} |")
    L.append("")
    L.append("## Eingaben bis Level")
    L.append("")
    L.append("| Kohorte | L3 | L5 | L7 | L9 | L11 | L13 | L15 |")
    L.append("|---|---|---|---|---|---|---|---|")
    for k, c in cal["cohorts"].items():
        L.append(f"| {k} | " + " | ".join(fmt(c["inputs_to_level"].get(x) or c["inputs_to_level"].get(str(x))) + (f" n={(c['inputs_to_level'].get(x) or {}).get('n','')}" if c["inputs_to_level"].get(x) else "") for x in (3, 5, 7, 9, 11, 13, 15)) + " |")
    L.append("")
    L.append("## Gold und Level an Eingabe-Checkpoints")
    L.append("")
    for k, c in cal["cohorts"].items():
        if not c["checkpoints"]:
            continue
        L.append(f"**{k}**: " + "; ".join(f"@{n}: L {fmt(v['level'])}, Gold {fmt(v['gold'])} (n={v['level']['n']})" for n, v in c["checkpoints"].items()))
        L.append("")
    L.append("## Geldflüsse je 100 Eingaben (gepoolt)")
    L.append("")
    for k, c in cal["cohorts"].items():
        L.append(f"**{k}**: " + ", ".join(f"{a} {b:+g}" for a, b in c["flows_per_100_inputs_pooled"].items()))
        L.append("")
    L.append("## Quests")
    L.append("")
    L.append("| Kohorte | n | Lohn | XP | Questlevel − PC-Level bei Annahme | Level-Ups während Quest | Eingaben Annahme→Abschluss |")
    L.append("|---|---|---|---|---|---|---|")
    for k, c in cal["cohorts"].items():
        qq = c["quests"]
        L.append(f"| {k} | {qq['n']} | {fmt(qq['pay'])} | {fmt(qq['xp'])} | {fmt(qq['qlevel_minus_pclevel_at_take'])} | {fmt(qq['levels_gained_during'])} | {fmt(qq['inputs_take_to_done'])} |")
    L.append("")
    for k, c in cal["cohorts"].items():
        if c["quests"]["by_family"]:
            L.append(f"**{k}** nach Familie/Typ: " + "; ".join(f"{f} n={v['n']} Lohn {g(v['pay_median'])} XP {g(v['xp_median'])} qL {g(v['qlevel_median'])}" for f, v in c["quests"]["by_family"].items()))
            L.append("")
    L.append("## Klassen und Spielweise")
    L.append("")
    for k, c in cal["cohorts"].items():
        L.append(f"**{k}** Klassen: " + "; ".join(f"{a} n={b['n']} XP/Eing {g(b['xp_per_input'],'.0f')}, Einn/100 {g(b['income_per_100'],'.0f')}, Kämpfe/100 {g(b['fights_per_100'],'.1f')}, Tod {b['death_rate']}" for a, b in c["by_class"].items()))
        L.append("")
        L.append(f"**{k}** Quelle: " + "; ".join(f"{a} n={b['n']} XP/Eing {g(b['xp_per_input'],'.0f')}, Quests/100 {g(b['quests_per_100'],'.1f')}, Einn/100 {g(b['income_per_100'],'.0f')}" for a, b in c["by_source"].items()))
        L.append("")
    L.append("## Ausrüstung")
    L.append("")
    L.append("| Kohorte | Läufe mit Ausrüstungskauf | Läufe mit Ausrüstungswechsel | Endgold ≥140 (F fein) | ≥260 (F überragend) | ≥480 (F außergewöhnlich) |")
    L.append("|---|---|---|---|---|---|")
    for k, c in cal["cohorts"].items():
        gg = c["gear"]
        L.append(f"| {k} | {gg['campaigns_with_gear_purchase']}/{c['campaigns_long']} | {gg['campaigns_with_equip_change']} | {gg['share_end_gold_ge_fine_F_weapon_140']} | {gg['share_end_gold_ge_superior_F_weapon_260']} | {gg['share_end_gold_ge_exceptional_F_weapon_480']} |")
    L.append("")
    L.append("## Segmente nach Spielweise")
    L.append("")
    L.append("| Segment | n | Eingaben | Endlevel | XP/Eingabe | Einnahmen/100 | Ausgaben/100 | Endgold | Spielmin/Eingabe | Realmin/Eingabe | Eingaben bis L5 | L9 | L11 |")
    L.append("|---|---|---|---|---|---|---|---|---|---|---|---|---|")
    for k, s_ in cal["segments"].items():
        il = s_["inputs_to_level"]
        L.append(f"| {k} | {s_['n']} | {fmt(s_['inputs'])} | {fmt(s_['final_level'])} | {fmt(s_['xp_per_input'])} | {fmt(s_['income_per_100'])} | {fmt(s_['spend_per_100'])} | {fmt(s_['gold_end'])} | {fmt(s_['game_min_per_input'])} | {fmt(s_['real_min_per_input'])} | "
                 + " | ".join((fmt(il.get(x)) + f" n={il[x]['n']}") if il.get(x) else "–" for x in (5, 9, 11)) + " |")
    L.append("")
    L.append("Geldflüsse je 100 Eingaben, gepoolt je Segment:")
    L.append("")
    for k, s_ in cal["segments"].items():
        fl = ", ".join(f"{kk} {vv:+g}" for kk, vv in s_["flows_per_100_pooled"].items())
        L.append(f"- **{k}**: {fl}")
    L.append("")
    L.append("## Lange Läufe")
    L.append("")
    L.append("| Pfad | Kohorte | Build | Quelle | Klasse | Eingaben | Level | XP | Endgold | Quests | Kämpfe | Tod | Ausr.-Käufe | Wechsel |")
    L.append("|---|---|---|---|---|---|---|---|---|---|---|---|---|---|")
    for r in cal["long_runs"]:
        L.append(f"| {r['path']} | {r['cohort']} | {r['build']} | {r['source']} | {r['class']} | {r['inputs']} | {r['level']} | {r['xp']} | {r['gold_end']} | {r['quests']} | {r['fights']} | {r['deaths']} | {r['gear_buys']} | {r['equips']} |")
    open(path, "w").write("\n".join(L) + "\n")


if __name__ == "__main__":
    main(sys.argv[1] if len(sys.argv) > 1 else "out/runs.json", sys.argv[2] if len(sys.argv) > 2 else "out")
