#!/usr/bin/env python3
"""Zensus Schritt 4: Saetze mit Kultur-, Religions-, Geschichts-, Geruechte-, Speise-,
Kalender- und Distanzbezug aus Narrator-Nachrichten.

Aufruf: python3 -I kultur_saetze.py <runs-Verzeichnis> <Ausgabe-JSON>
Ausgabe: je Lauf und Kategorie Liste von {i, satz}. Nur Narrator-Rollen; Board-
Auflistungen (Zeilen mit ** und cp) werden ausgelassen, da sie in quest.created stehen.
"""
import json
import os
import re
import sys

RUNS_DIR = sys.argv[1]
OUT = sys.argv[2]

CATS = {
    "speise_trank": r"\b(bread|loaf|stew|ale|beer|cider|wine|mead|porridge|pie|sausage|cheese|eel|eels|soup|broth|roast|fowl|mutton|pork|bacon|ham|onion|turnip|apple|apples|honey|tea|kettle|supper|breakfast|dinner|meal|meals|bowl of|mug of|cup of|biscuit|oatcake|pottage|dumpling|smoked|pickled|herring|pike|trout|bacon|bun|buns|cake|spiced|brew|brandy|spirits|whisky|gin)\b",
    "religion": r"\b(temple|temples|shrine|shrines|saint|saints|god|gods|goddess|pray|prayer|prayers|bless|blessed|blessing|priest|priestess|chapel|diocese|rector|sexton|altar|holy|sacred|faith|offering|offerings|incense|hymn|hymns|sister|brother|mother selthe|warden'?s grey|wardens|grave-warden|gravekeeper|consecrat\w*|sanctif\w*|rite|rites|funeral|burial|buried|the dead|ancestors?)\b",
    "fest_brauch": r"\b(festival|festivals|feast|feasts|fair|fairs|holiday|holidays|market[- ]day|harvest|custom|customs|tradition|traditions|ritual|ceremony|wedding|toast|luck|lucky|superstition|omen|charm|charms|token|tokens|midsummer|midwinter|solstice|equinox|saint'?s day|holy day|name[- ]day|dice|game of|songs?|singing|sing|bard|minstrel|ballad)\b",
    "geschichte_legende": r"\b(legend|legends|tale|tales|story goes|stories|history|centur(?:y|ies)|ancient|old war|the war|wars|king|kings|queen'?s? (?:law|road|peace)|founded|built by|ruin|ruins|ruined|years ago|long ago|in my (?:father|grandfather|mother|grandmother)'?s|before the|dynasty|siege|sieges|flood|floods|plague|fever|old crown|crown'?s|charter|chartered|grandfather|grandmother)\b",
    "geruecht": r"\b(rumou?rs?|word is|they say|folk say|people say|heard (?:that|it|they)|gossip|talk is|story is|said to be|supposedly|whisper\w*)\b",
    "kalender": r"\b(monday|tuesday|wednesday|thursday|friday|saturday|sunday|week|weeks|month|months|season|seasons|spring|summer|autumn|winter|year|years|tenday|moon|moons)\b",
    "recht_wache_handel": r"\b(guard|guards|watch|watchman|reeve|reeves|toll|tolls|tax|taxes|charter|magistrate|court|law|laws|licen[cs]e|permit|warden|wardens|bailiff|steward|lord|lady|baron|count|duke|crown colors|crown colours|seal|stamp|guild of|guilds|cooperative|association|cartel|company|merchant house|trading house|market|emporium|broker|apothecar\w*|smith|tanner|tannery|miller|mill|ferry|ferryman|ferrymen|bridge|bridges|ford|fords|wharf|dock|docks|river|rivers|canal|lake|weir|weirs)\b",
    "entfernung": r"\b(half a day|half-day|a day'?s|day'?s (?:walk|ride|journey)|two days|three days|hour'?s (?:walk|ride)|an hour|two hours|three hours|a morning'?s|morning'?s walk|miles?|leagues?|paces|streets? (?:down|up|east|west|north|south|over|past|from)|past the|beyond the|north of|south of|east of|west of|upstream|downstream|across the river|road to|road toward|the way to)\b",
    "magie_alltag": r"\b(mana|enchant\w*|warded|ward-stone|glow-?stone|lamp-?stone|rune|runes|sigil|sigils|academy|scholar|scholars|student|students|mage|mages|hedge mage|alchem\w*|potion|potions|healer|healing|skill stone|skill stones|measuring stone|rod)\b",
}


def sentences(text):
    text = text.replace("\r", "")
    parts = re.split(r"(?<=[.!?”\"])\s+|\n+", text)
    return [p.strip() for p in parts if p.strip()]


def main():
    res = {}
    stats = {}
    for fn in sorted(os.listdir(RUNS_DIR)):
        run = json.load(open(os.path.join(RUNS_DIR, fn), encoding="utf-8"))
        rr = {c: [] for c in CATS}
        for m in run["messages"]:
            if m.get("role") != "narrator" or m["i"] == 0:
                continue
            for s in sentences(m.get("text") or ""):
                if "**" in s and re.search(r"\b\d+\s*(?:cp|copper)\b", s):
                    continue
                low = s.lower()
                for c, pat in CATS.items():
                    if re.search(pat, low):
                        rr[c].append({"i": m["i"], "s": s[:600]})
        res[run["run"]] = rr
        stats[run["run"]] = {c: len(v) for c, v in rr.items()}
    with open(OUT, "w", encoding="utf-8") as fh:
        json.dump(res, fh, ensure_ascii=False, indent=1)
    for r, st in stats.items():
        print(r, st)


if __name__ == "__main__":
    main()
