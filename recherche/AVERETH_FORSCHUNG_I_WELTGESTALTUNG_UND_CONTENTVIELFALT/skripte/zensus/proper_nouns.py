#!/usr/bin/env python3
"""Zensus Schritt 3: Kandidaten fuer Eigennamen in Erzaehltexten.

Aufruf: python3 -I proper_nouns.py <runs-Verzeichnis> <Ausgabe-JSON>

Sucht in Narrator-Nachrichten (role=narrator) gross geschriebene Wortfolgen,
die nicht am Satzanfang stehen oder aus mehreren Woertern bestehen, zaehlt sie
je Lauf mit erstem Nachrichtenindex und kurzem Kontext. Kanon-, Engine- und
Systembegriffe werden markiert, nicht verworfen.
"""
import json
import os
import re
import sys
from collections import defaultdict

RUNS_DIR = sys.argv[1]
OUT = sys.argv[2]

CANON = {"Alderwatch", "Glassmere", "Ashbridge", "Crownheart", "Asterhall", "Blackgate", "Cinder Throne",
         "Thornheart", "Mossback Warrens", "Glimmerdeep Grotto", "Glimmerdeep", "Mossback", "Old Crown Catacombs",
         "Old Crown", "Valedorn Crown", "Valedorn", "Caelreth", "Duskreach", "Ashen Scale Dominion", "Ashen Scale",
         "Verdant Fang Court", "Verdant Fang", "Adventurers' Guild", "Adventurers Guild", "Guild", "Avereth"}
ENGINE = {"Grey Pennants", "Kettle's Company", "Lantern Five", "Low Road Brothers", "Three Oaks Company",
          "Ashen Hands", "Millward Blades", "Wren Company", "Brannoc", "Ysolde Marr", "Tamsin Reed", "Old Harl",
          "Mira Fenwick", "Corvin Ash", "Edda Lusk", "Rook Tallow", "Return Stone", "Glimmer Queen",
          "Palisade Chief", "Moss Shaman", "Gallery Warden", "Ossuary Lord"}
STOP_SINGLE = set("""A An The I He She It They We You His Her Its Their Our Your My This That These Those There Here
Then When Where What Who Why How If But And Or Nor So Yet For At In On Of To By With From Into Onto Upon Over Under
After Before Behind Beyond Between Through Across Around Along Against Above Below Near Not No Yes One Two Three Four
Five Six Seven Eight Nine Ten Some Any All Each Every Both Either Neither Most More Less Much Many Few Several Just Only
Still Even Now Once Twice Again Also Too Very Well Good Fine Right Left Maybe Perhaps Sir Ma'am Lady Lord Mister
Alaric Red Earth HP MP STA XP ATK DEF MATK MDEF INIT AGI STR VIT INT PER WIL Level Rank Class Skill Skills Mage Warrior
Rogue Novice F E D C B S Copper Silver Gold Arcane Bolt Ward Basic Attack Flame Lance Wave Burst Blink Focused
OOC SYSTEM System Turn Round Engine Quest Contract Board Notice Hall Counter Ledger Day Night Morning Evening
Something Nothing Everything Anything Someone Nobody Everyone Thanks Thank Please Sorry Oh Ah Hm Hmm Mm Aye Nay
Monday Tuesday""".split())
CAP = r"[A-Z][a-zA-Z'’\-]+"
SEQ = re.compile(rf"(?:{CAP})(?:\s+(?:of|the|on|in|at|and|&|de|du|von|by)?\s*(?:{CAP}))*")


def sentences_starts(text):
    starts = set()
    for m in re.finditer(r"(?:^|[.!?\"“”*:\n]\s*|—\s*)([A-Z])", text):
        starts.add(m.start(1))
    return starts


def main():
    res = {}
    for fn in sorted(os.listdir(RUNS_DIR)):
        run = json.load(open(os.path.join(RUNS_DIR, fn), encoding="utf-8"))
        cand = defaultdict(lambda: {"n": 0, "msgs": [], "ctx": None})
        for m in run["messages"]:
            if m.get("role") != "narrator":
                continue
            text = (m.get("text") or "").replace("\r", "")
            starts = sentences_starts(text)
            for mm in SEQ.finditer(text):
                phrase = mm.group(0).strip()
                phrase = re.sub(r"\s+(?:of|the|on|in|at|and|&|by)$", "", phrase)
                words = phrase.split()
                if len(words) == 1:
                    if phrase in STOP_SINGLE or mm.start() in starts:
                        continue
                else:
                    # Satzanfangswort abtrennen, wenn es ein Stopwort ist
                    while words and words[0] in STOP_SINGLE:
                        words = words[1:]
                    if not words:
                        continue
                    phrase = " ".join(words)
                    if len(words) == 1 and (phrase in STOP_SINGLE):
                        continue
                key = phrase
                c = cand[key]
                c["n"] += 1
                if m["i"] not in c["msgs"]:
                    c["msgs"].append(m["i"])
                if c["ctx"] is None:
                    a = max(0, mm.start() - 90)
                    b = min(len(text), mm.end() + 90)
                    c["ctx"] = text[a:b].replace("\n", " ")
        out = []
        for k, v in cand.items():
            tag = "canon" if k in CANON else ("engine" if k in ENGINE else "")
            out.append({"phrase": k, "n": v["n"], "msgs": v["msgs"], "ctx": v["ctx"], "tag": tag})
        out.sort(key=lambda x: (-x["n"], x["phrase"]))
        res[run["run"]] = out
    with open(OUT, "w", encoding="utf-8") as fh:
        json.dump(res, fh, ensure_ascii=False, indent=1)
    for r, lst in res.items():
        print(r, len(lst))


if __name__ == "__main__":
    main()
