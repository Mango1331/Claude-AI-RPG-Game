#!/usr/bin/env python3
"""Ergaenzende Auswertung der automatisierten OpenRouter-Serien (NICHT persoenliche Belege).

Aufruf: python3 -I openrouter_scan.py <testrun_10b-Verzeichnis> <ausgabe.json>

Liest in allen Ordnern testrun_10b/openrouter-* Chat-JSONL (auch .gz und in .tar.gz,
im Speicher, ohne Entpacken auf Platte) und Eventexporte, sammelt place.created,
entity.created (NPC) und quest.created. Weil viele Laeufe Praefixe eines Elternlaufs
uebernehmen, wird je Kampagnen-Seed (Welt) nur einmal gezaehlt.
"""
import gzip
import io
import json
import os
import re
import sys
import tarfile
from collections import defaultdict

BASE = sys.argv[1]
OUT = sys.argv[2]


def iter_events_from_obj(obj):
    """Liefert (t, d) aus Chat-Nachricht, Eventrecord-Liste oder Einzelrecord."""
    if isinstance(obj, dict):
        ex = obj.get("extra")
        if isinstance(ex, dict):
            av = ex.get("avereth")
            if isinstance(av, dict):
                for ev in av.get("events") or []:
                    if isinstance(ev, dict):
                        yield ev.get("t"), ev.get("d") or {}
        if "events" in obj and isinstance(obj.get("events"), list) and "mes" not in obj:
            for ev in obj["events"]:
                if isinstance(ev, dict) and "t" in ev:
                    yield ev.get("t"), ev.get("d") or {}
    elif isinstance(obj, list):
        for rec in obj:
            yield from iter_events_from_obj(rec)


def parse_text(name, text):
    """Gibt Liste von Objekten (Nachrichten oder Records) zurueck."""
    text = text.lstrip("﻿")
    objs = []
    if name.endswith(".jsonl"):
        for ln in text.split("\n"):
            ln = ln.strip()
            if not ln:
                continue
            try:
                objs.append(json.loads(ln))
            except Exception:
                pass
    else:
        try:
            d = json.loads(text)
        except Exception:
            return []
        if isinstance(d, list):
            objs.extend(d)
        elif isinstance(d, dict):
            for k in ("records", "events", "log"):
                if isinstance(d.get(k), list):
                    objs.extend(d[k])
                    break
    return objs


def wanted(name):
    n = os.path.basename(name).lower()
    return (("chat" in n and n.endswith((".jsonl", ".jsonl.gz")))
            or ("events" in n and n.endswith((".json", ".json.gz"))))


def sources():
    for root, dirs, files in os.walk(BASE):
        rel = os.path.relpath(root, BASE)
        if not rel.split(os.sep)[0].startswith("openrouter-"):
            continue
        for f in files:
            p = os.path.join(root, f)
            if f.endswith(".tar.gz"):
                try:
                    with tarfile.open(p, "r:gz") as tf:
                        for mem in tf.getmembers():
                            if mem.isfile() and wanted(mem.name):
                                fh = tf.extractfile(mem)
                                raw = fh.read()
                                nm = mem.name
                                if nm.endswith(".gz"):
                                    raw = gzip.decompress(raw)
                                    nm = nm[:-3]
                                yield f"{os.path.relpath(p, BASE)}::{mem.name}", nm, raw
                except Exception as exc:  # noqa
                    yield f"{os.path.relpath(p, BASE)}", "ERROR", repr(exc).encode()
            elif wanted(f):
                with open(p, "rb") as fh:
                    raw = fh.read()
                nm = f
                if f.endswith(".gz"):
                    try:
                        raw = gzip.decompress(raw)
                    except Exception as exc:  # noqa
                        yield os.path.relpath(p, BASE), "ERROR", repr(exc).encode()
                        continue
                    nm = f[:-3]
                yield os.path.relpath(p, BASE), nm, raw


def main():
    worlds = defaultdict(lambda: {"files": set(), "start": None, "places": {}, "npcs": {}, "clients": {}})
    errors = []
    nfiles = 0
    for label, nm, raw in sources():
        if nm == "ERROR":
            errors.append({"file": label, "error": raw.decode()})
            continue
        nfiles += 1
        objs = parse_text(nm, raw.decode("utf-8", "replace"))
        seed = None
        evs = []
        for o in objs:
            for t, d in iter_events_from_obj(o):
                evs.append((t, d))
                if t == "campaign.started" and seed is None:
                    seed = d.get("seed")
        if not evs:
            continue
        key = str(seed) if seed is not None else "noseed:" + label.split(os.sep)[0]
        w = worlds[key]
        w["files"].add(label.split(os.sep)[0])
        for t, d in evs:
            if t == "campaign.started" and not w["start"]:
                w["start"] = d.get("location")
            elif t == "place.created":
                p = d.get("place") or {}
                if p.get("by") == "dungeon":
                    continue
                pop = p.get("population") or {}
                w["places"][p.get("name")] = {"kind": p.get("kind"), "by": p.get("by"), "parent": p.get("parent"),
                                              "species": pop.get("species")}
            elif t == "entity.created":
                e = d.get("entity") or {}
                if e.get("kind") == "npc" and e.get("name"):
                    w["npcs"][e.get("name")] = (e.get("traits") or "")[:120]
            elif t == "entity.updated":
                s = d.get("set") or {}
                if s.get("name") and str(d.get("id", "")).startswith("npc."):
                    w["npcs"].setdefault(s.get("name"), "(name via update)")
            elif t == "quest.created":
                q = d.get("quest") or {}
                if q.get("client"):
                    w["clients"][q.get("client")] = q.get("title")
    place_freq = defaultdict(set)
    npc_freq = defaultdict(set)
    client_freq = defaultdict(set)
    start_freq = defaultdict(int)
    for key, w in worlds.items():
        start_freq[w["start"]] += 1
        for n in w["places"]:
            place_freq[n].add(key)
        for n in w["npcs"]:
            npc_freq[n.split()[0]].add(key)
        for n in w["clients"]:
            client_freq[n].add(key)
    out = {
        "files_read": nfiles,
        "worlds": len(worlds),
        "errors": errors,
        "start_locations": start_freq,
        "places_by_worlds": sorted(((n, len(s)) for n, s in place_freq.items()), key=lambda x: (-x[1], str(x[0]))),
        "npc_first_names_by_worlds": sorted(((n, len(s)) for n, s in npc_freq.items()), key=lambda x: (-x[1], x[0])),
        "clients_by_worlds": sorted(((n, len(s)) for n, s in client_freq.items()), key=lambda x: (-x[1], x[0])),
        "worlds_detail": {k: {"series": sorted(v["files"]), "start": v["start"], "places": v["places"],
                              "npcs": v["npcs"], "clients": v["clients"]} for k, v in worlds.items()},
    }
    with open(OUT, "w", encoding="utf-8") as fh:
        json.dump(out, fh, ensure_ascii=False, indent=1, default=list)
    print("files", nfiles, "worlds", len(worlds), "errors", len(errors))
    print("starts", dict(start_freq))
    print("TOP places", out["places_by_worlds"][:60])
    print("TOP npc first names", out["npc_first_names_by_worlds"][:60])


if __name__ == "__main__":
    main()
