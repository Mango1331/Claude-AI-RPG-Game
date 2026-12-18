#!/usr/bin/env python3
"""From tools/sim: python3 -B f2/invest.py. O_builds and R_ward, archived journeys only."""
from collections import Counter
import gzip
import hashlib
import json
from pathlib import Path
from statistics import median

root = Path("results/f2")
labels = ["plain", "master", "stone", "reader", "old", "hybrid"]
classes = ["warrior", "mage", "rogue"]


def archive(series):
    folder = root / series
    path = folder / "results.jsonl.gz"
    digests = {name: h for h, name in (s.split() for s in (folder / "SHA256SUMS").read_text().splitlines())}
    if hashlib.sha256(path.read_bytes()).hexdigest() != digests[path.name]:
        raise ValueError(f"{series} archive digest")
    with gzip.open(path, "rt", encoding="utf-8") as data:
        for r in map(json.loads, data):
            if r["status"] != "ok" or r["variant"] != "Grove" or r["level"] < 29:
                raise ValueError(r["case"])
            for slot in ("armor", "weapon"):
                purchase = mark(r, slot)
                if len(chosen(r, slot)) != int(bool(purchase)):
                    raise ValueError("master link")
                for g in chosen(r, slot):
                    if not (purchase["equipped"] and g["id"] in purchase["effects"]
                            and purchase["level"] == g["equipped_level"]):
                        raise ValueError("equipment mismatch")
            if any(s["uses"] != r["fe"]["actions"].get(s["id"], 0) for s in paid(r)):
                raise ValueError("paid use")
            r.pop("contract_log", None)
            yield r


def paid(r):
    return [s for s in r["fe"]["skills"] if s["source"] in ("stone","material")]


def chosen(r, slot):
    return [g for g in r["fe"]["gear"] if master(g) and g["slot"] == slot]


def master(g):
    return g.get("rank") == "E" and g["quality"] == "exceptional"


def in_fork(r, slot):
    m = mark(r, slot)
    return m is not None and m["what"] == r["trial_start"]["gear"].get(slot)


def gear(r):
    return [p for p in r["fe"]["purchases"] if p["kind"] == "gear"]


def mark(r, slot):
    return next((p for p in gear(r) if master(p) and p["slot"] == slot), None)


def payments(r):
    return [(g["level"],g["minute"],g["what"],g["price"]) for g in r["fe"]["purchases"]]


def netgear(r):
    return -r["gold_by"]["gear"] - sum(t["gold"] for t in r["fe"]["sales"] if t["kind"] == "gear")


def med(items):
    items = list(items)
    return median(items) if items else "-"


def joined(values):
    return "/".join(map(str, values))


def active(r):
    return any(s["uses"] for s in paid(r))


def useful(r):
    return any(g["causal"] for g in chosen(r,"weapon"))


def key(r):
    return r["cls"], r["rep"], r["seed"], r["pair"]


groups = {a:{} for a in labels}
for r in archive("O_builds"):
    if key(r) in groups[r["label"]]:
        raise ValueError("duplicate start")
    groups[r["label"]][key(r)] = r
keys = sorted(groups["plain"])
if len(keys) != 96 or any(sorted(g) != keys for g in groups.values()):
    raise ValueError("pair mismatch")


def block(a,c=None):
    return [groups[a][k] for k in keys if c is None or k[0] == c]


print("arms: bought lessons / learned / used versions / users / P2+ / E weapon holders / E weapon + paid use / both with local weapon effect / at least one E weapon saving miss")
for a in labels:
    rows = block(a)
    print(a, sum(p["kind"] in ("manual","study") for r in rows for p in r["fe"]["purchases"]),
          sum(len(paid(r)) for r in rows), sum(s["uses"]>0 for r in rows for s in paid(r)),
          sum(map(active,rows)),sum(r["skills_end"][s["id"]] >= 2 for r in rows for s in paid(r)),
          sum(bool(chosen(r,"weapon")) for r in rows),sum(active(r) and bool(chosen(r,"weapon")) for r in rows),
          sum(active(r) and useful(r) for r in rows),sum(bool(r["unmet"].get("masterpiece")) for r in rows))

print("paid by class and rank: learned / already in trial copy / median acquisition level / users / actions / P2+ / P3+ / max P, time median")
for a in labels[2:]:
    for c in classes:
        rows = block(a,c)
        result = []
        for second in (False,True):
            pairs = [(r,s) for r in rows for s in paid(r) if s["id"].endswith("_ii") == second]
            prof = [r["skills_end"][s["id"]] for r,s in pairs]
            result.append(joined([len(prof),sum(s["id"] in r["trial_start"]["skills"] for r,s in pairs),
              med(s["level"] for r,s in pairs),sum(s["uses"]>0 for r,s in pairs),
              sum(s["uses"] for r,s in pairs),sum(x>=2 for x in prof),sum(x>=3 for x in prof),max(prof)]))
        print(a,c,*result,med(r["fe"]["minutes_by"].get("study",0) for r in rows))

print("starter actions / P2+ / median P / P4+")
for c in classes:
    for a in labels:
        rows = block(a,c)
        result = []
        for s in rows[0]["start"]["skills"]:
            prof = [r["skills_end"].get(s,0) for r in rows]
            result.append(s+" "+joined((sum(r["fe"]["actions"].get(s,0) for r in rows),
                                         sum(x>=2 for x in prof),med(prof),sum(x>=4 for x in prof))))
        print(a," ".join(result))

print("E masterpieces: price / n / median level / in trial copy / in career fight / base contribution / special possible / triggered / local effect / changed events / hp / mp / sta")
for a in labels[1:]:
    for c in classes:
        rows = block(a,c)
        for slot in ("weapon","armor"):
            chosen_rows = [(r,g) for r in rows for g in chosen(r,slot)]
            if not chosen_rows:
                continue
            base = [next(b for b in r["fe"]["gear_base"] if b["object"] == g["object"]) for r,g in chosen_rows]
            items = [g for r,g in chosen_rows]
            print(a,c,slot,items[0]["id"],joined((mark(chosen_rows[0][0],slot)["price"],len(items),
                  med(g["equipped_level"] for g in items),sum(in_fork(r,slot) for r in rows),
                  sum(g["fights"]>0 for g in items),sum(b["causal"]>0 for b in base),
                  *(sum(g[k]>0 for g in items) for k in ("possible","uses","causal")),sum(g["causal"] for g in items),
                  *(sum(g.get("returned_"+k,0) for g in items) for k in ("hp","mp","sta")))))

print("paired changes: same payments / same trial start / same trials / same career actions / median delta gold / netgear / active minutes / inputs / only A deaths / only B deaths")
for a,b in (("plain","master"),("master","stone"),("stone","reader"),("stone","old"),("stone","hybrid")):
    for c in [None]+classes:
        pairs = list(zip(block(a,c),block(b,c)))
        eq = lambda f: sum(f(r) == f(s) for r,s in pairs)
        delta = lambda f: med(f(s)-f(r) for r,s in pairs)
        print(a,b,c,eq(payments),eq(lambda r:r["trial_start"]),eq(lambda r:r["trials"]),eq(lambda r:r["fe"]["actions"]),
            delta(lambda r:r["gold"]),delta(netgear),delta(lambda r:r["fe"]["active_minutes"]),delta(lambda r:r["inputs"]),
            sum(r["deaths"]>0 and not s["deaths"] for r,s in pairs),sum(s["deaths"]>0 and not r["deaths"] for r,s in pairs))

print("paired Warrior changes for switched weapon")
swaps = [(r,s) for r,s in zip(block("stone","warrior"),block("hybrid","warrior")) if mark(s,"weapon")]
for r,s in swaps:
    print(r["rep"],r["seed"],mark(s,"weapon")["level"],r["gold"],s["gold"],
          joined((r["inputs"],s["inputs"])),joined((r["deaths"],s["deaths"])),
          *(joined((x["fights"],x["causal"])) for u in [r,s] for x in chosen(u,"weapon")))

print("example trajectories")
for c in classes:
    for a in ["master","stone","reader","old","hybrid"]:
        for r in block(a,c):
            if r["rep"]!=0 and not (c=="mage" and a=="hybrid" and useful(r) and active(r)):
                continue
            print(a,c,r["rep"],r["seed"],r["gold"],r["inputs"],r["deaths"],
                  [(s["id"],s["level"],s["uses"],r["skills_end"][s["id"]]) for s in paid(r)],
                  [(g["id"],g["equipped_level"],g["fights"],g["causal"],g.get("returned_mp",g.get("returned_hp"))) for g in r["fe"]["gear"] if master(g)],
                  r["trial_start"]["gear"].get("weapon"),r["trial_start"]["gear"].get("armor"))
            if c=="mage" and a=="hybrid" and useful(r) and active(r):
                break

def casts(t):
    return sum(v for k,v in t["executed"].items() if "ward" in k)


print("Ward casts and turns in loaded copies only, without preloads")
for a in ["master","stone","reader","old","hybrid"]:
    rows = block(a,"mage")
    for tid in ("pack","council","gate"):
        trial = [(r,t["loaded"]) for r in rows for t in r["trials"] if t["id"] == tid and "loaded" in t]
        highest = max(trial,key=lambda x: casts(x[1]))
        r,t = highest
        print(a,tid,Counter(t["outcome"] for _,t in trial),sum(casts(t) for _,t in trial),
              sum(casts(t)>0 for _,t in trial),med(t["rounds"] for _,t in trial),
              "most",r["rep"],t["rounds"],t["outcome"],t["executed"])

print("paired Mage ward counts, both used / both within one cast / >=50 total / >=50 and more casts than starter actions / ward uses in rested copies")
for a in labels[2:]:
    rows = block(a,"mage")
    counts = [list(s["uses"] for s in paid(r)) for r in rows]
    print(a,sum(min(x)>0 for x in counts),sum(min(x)>0 and max(x)-min(x)<=1 for x in counts),sum(sum(x)>=50 for x in counts),
          sum(sum(x)>=50 and sum(x)>sum(r["fe"]["actions"].get(k,0) for k in r["start"]["skills"]) for r,x in zip(rows,counts)),
          sum(casts(t["rested"]) for r in rows for t in r["trials"] if "rested" in t))

for r,s in swaps:
    if r["rep"] in (8,20):
        for u in (r,s):
            print(u["label"],u["rep"],u["gold_by"],payments(u)[-4:],mark(u,"weapon")["gain"])
print("no paid casts, paid gold total")
for a in labels[2:]:
    print(a,sum(p["price"] for r in block(a) if not active(r) for p in r["fe"]["purchases"] if p["kind"] in ("manual","study")))

print("rested copies with any Ward, Mage")
for a in labels[2:]:
    for tid in ("pack","council","gate"):
        rows = [(r,t["rested"]) for r in block(a,"mage") for t in r["trials"] if t["id"] == tid and "rested" in t and casts(t["rested"])]
        if rows:
            r,t = max(rows,key=lambda x:casts(x[1]))
            print(a,tid,len(rows),sum(casts(t) for _,t in rows),Counter(t["outcome"] for _,t in rows),
                  "most",r["rep"],r["seed"],t["rounds"],t["outcome"],t["executed"],t["before"],t["after"])

print("prices per lesson and paid weapon policies")
for a in labels:
    print(a, Counter((p["what"], p["price"]) for r in block(a) for p in r["fe"]["purchases"] if p["kind"] in ("manual", "study")),
          Counter((r["cls"],m["how"],m["what"]) for r in block(a) if (m:=mark(r,"weapon"))))


def ward_summary(rows):
    by_rank = [[(r,s) for r in rows for s in paid(r) if s["id"].endswith("_ii") == high] for high in (False,True)]
    output = dict(n=len(rows), users=sum(active(r) for r in rows), learned=[], users_by_rank=[], casts=[], p2=[], p3=[])
    for subset in by_rank:
        output["learned"].append(len(subset))
        output["users_by_rank"].append(sum(s["uses"] > 0 for r,s in subset))
        output["casts"].append(sum(s["uses"] for r,s in subset))
        output["p2"].append(sum(r["skills_end"][s["id"]] >= 2 for r,s in subset))
        output["p3"].append(sum(r["skills_end"][s["id"]] >= 3 for r,s in subset))
    amounts = [sum(s["uses"] for s in paid(r)) for r in rows]
    output.update(peak=max(amounts), at_least_50=sum(n >= 50 for n in amounts),
                  gold=med(r["gold"] for r in rows), net_gear=med(netgear(r) for r in rows),
                  study=med(-r["gold_by"]["study"] for r in rows),
                  inputs=med(r["inputs"] for r in rows), with_death=sum(r["deaths"] > 0 for r in rows),
                  weapon=sum(bool(mark(r,"weapon")) for r in rows),
                  extra=sum(map(useful,rows)), combined=sum(active(r) and useful(r) for r in rows),
                  robes=sum(bool(mark(r,"armor")) for r in rows))
    for mode in ("loaded", "rested"):
        trials = [t[mode] for r in rows for t in r["trials"] if mode in t]
        output[mode] = dict(n=len(trials), total=sum(map(casts,trials)),
                            used=sum(casts(t)>0 for t in trials), peak=max(map(casts,trials)),
                            max_rounds=max(t["rounds"] for t in trials), outcomes=Counter(t["outcome"] for t in trials))
    return output


def recheck():
    rerun = {a:{} for a in labels[2:]}
    for r in archive("R_ward"):
        target = rerun[r["label"]]
        if r["cls"] != "mage" or key(r) in target:
            raise ValueError("unexpected mage start")
        ref = groups[r["label"]][key(r)]
        if any(ref[k] != r[k] for k in ("content_hash","spec","start","start_gold","case")):
            raise ValueError("runner recheck differs in setup")
        target[key(r)] = r
    rows = {}
    print("R_ward, paired Mage starts only")
    for a in rerun:
        prior = block(a,"mage")
        current = [rerun[a][key(r)] for r in prior]
        if len(current) != 32:
            raise ValueError("missing cases")
        rows[a] = current
        print(a,"O_builds",ward_summary(prior))
        print(a,"R_ward",ward_summary(current))
        pairs = list(zip(prior,current))
        print(a,"paired input, gold, active minute differences; only old deaths / only new deaths / unchanged trial starts",
              med(y["inputs"]-x["inputs"] for x,y in pairs), med(y["gold"]-x["gold"] for x,y in pairs),
              med(y["fe"]["active_minutes"]-x["fe"]["active_minutes"] for x,y in pairs),
              sum(x["deaths"]>0 and not y["deaths"] for x,y in pairs),sum(y["deaths"]>0 and not x["deaths"] for x,y in pairs),
              sum(x["trial_start"] == y["trial_start"] for x,y in pairs))
    pairs = list(zip(rows["stone"],rows["hybrid"]))
    print("stone vs hybrid: same payments, same trial start, same trials, same career actions",
          sum(payments(x)==payments(y) for x,y in pairs),
          *(sum(f(x)==f(y) for x,y in pairs) for f in (lambda r:r["trial_start"],lambda r:r["trials"],lambda r:r["fe"]["actions"])))
    for r in rows["stone"]:
        if r["rep"] in (1,19):
            scene = "pack" if r["rep"] == 19 else "council"
            t = next(t for t in r["trials"] if t["id"] == scene)["rested"]
            print("rested",scene,r["rep"],r["seed"],r["trial_start"]==groups["stone"][key(r)]["trial_start"],
                  t["rounds"],t["outcome"],t["executed"],t["before"],t["after"])
    example = next(r for r in rows["hybrid"] if r["rep"] == 2)
    print("hybrid Mage rep 2", example["gold"],paid(example),example["skills_end"],
          [g for g in example["fe"]["gear"] if master(g)])


if __name__ == "__main__":
    recheck()
