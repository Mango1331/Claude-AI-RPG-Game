#!/usr/bin/env python3
"""Feinere Kultursaetze nur aus Nicht-Dungeon-Narration.
Aufruf: python3 -I kultur_fein.py <runs-Verzeichnis> <nachricht_orte.json> <ausgabe.json>"""
import json, os, re, sys
CATS = {
 "religion": r"\b(temple|temples|shrine|shrines|saint|saints|\bgods?\b|goddess|pray\w*|bless\w*|priest\w*|diocese|rector|sexton|holy|sacred|faith|offering|hymn\w*|sister\b|healer order|temple grey|temple grey|warden'?s grey|grey of the|incense|candle(?:s)? (?:for|to)|the lady|the mother|soul)\b",
 "fest_brauch": r"\b(festival\w*|feast\w*|\bfair\b|holiday\w*|market[- ]day|harvest|customs?|traditions?|ritual\w*|ceremon\w*|wedding\w*|toast\w*|for luck|lucky|superstitio\w*|omen\w*|charm\w*|token\w*|midsummer|midwinter|solstice|equinox|saint'?s day|name[- ]?day|dice|sing\w*|song\w*|bard|minstrel|ballad|fiddle|pipe music|tavern game|knucklebones)\b",
 "geschichte": r"\b(legend\w*|tales?\b|story goes|history|histor\w+|centur\w+|ancient|old war|the war\b|wars\b|\bking\b|kings\b|founded|built (?:by|when|before)|years ago|long ago|grandfather|grandmother|dynast\w*|siege\w*|flood\w*|plague|fever|old crown|charter\w*|before (?:the|my|his|her) (?:time|day)|used to be|once (?:was|were|been))\b",
 "geruecht": r"\b(rumou?rs?|word is|they say|folk say|people say|heard (?:that|it|they|tell)|gossip|talk is|story is|said to be|supposedly|whisper\w*|reckon\w*)\b",
 "speise": r"\b(bread|loaf|stew|\bale\b|beer|cider|wine|mead|porridge|\bpie\b|pies\b|sausage\w*|cheese|eels?\b|soup|broth|roast\w*|fowl|mutton|pork|bacon|\bham\b|onion\w*|turnip\w*|honey|\btea\b|supper|breakfast|dinner|biscuit\w*|oatcake\w*|pottage|dumpling\w*|smoked fish|herring|trout|\bbuns?\b|cake\w*|spiced|brandy|spirits|meal\b|meals\b|bowl of|mug of|cup of)\b",
 "kalender": r"\b(monday|tuesday|wednesday|thursday|friday|saturday|sunday|tenday|\bmonth\w*|season\w*|spring|summer|autumn|winter|\bmoons?\b)\b",
 "magie_alltag": r"\b(mana|enchant\w*|warded|ward-?stone\w*|glow-?stone\w*|lamp-?stone\w*|rune\w*|sigil\w*|academ\w*|scholar\w*|student\w*|hedge mage|alchem\w*|potion\w*|healer\w*|healing|apothecar\w*|measuring stone|\brod\b|skill stones?)\b",
}
locs = json.load(open(sys.argv[2], encoding='utf-8'))
res = {}
for fn in sorted(os.listdir(sys.argv[1])):
    r = json.load(open(os.path.join(sys.argv[1], fn), encoding='utf-8'))
    dmap = {x['i']: x for x in locs[r['run']]}
    rr = {c: [] for c in CATS}
    for m in r['messages']:
        if m['role'] != 'narrator' or m['i'] == 0: continue
        if dmap.get(m['i'], {}).get('dungeon'): continue
        text = m['text'].replace('\r', '')
        for s in re.split(r"(?<=[.!?”\"])\s+|\n+", text):
            s = s.strip()
            if not s: continue
            if '**' in s and re.search(r"\b\d+\s*(?:cp|copper)\b", s): continue
            low = s.lower()
            for c, pat in CATS.items():
                if re.search(pat, low):
                    rr[c].append({'i': m['i'], 'loc': dmap.get(m['i'], {}).get('loc'), 's': s[:700]})
    res[r['run']] = rr
json.dump(res, open(sys.argv[3], 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
for k, v in res.items():
    print(k, {c: len(x) for c, x in v.items()})
