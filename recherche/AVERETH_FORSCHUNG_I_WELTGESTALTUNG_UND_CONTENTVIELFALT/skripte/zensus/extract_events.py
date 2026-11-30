#!/usr/bin/env python3
"""Zensus Schritt 2: strukturierte Weltinhalte aus den entdoppelten Eventrecords.

Aufruf: python3 -I extract_events.py <runs-Verzeichnis> <roh-Ausgabeverzeichnis>

Je Lauf: Orte (place.created/updated), Entitaeten (entity.created/updated),
Fakten, Threads, Boardauftraege, Merkmale, benannte Verbindungen, Objekte,
Angebote, Dungeon-Engineinhalt, Bewegungen mit Zeitfortschritt, Begegnungen,
told-Wissen. Jede Zeile traegt den Record-/Nachrichtenindex i.
"""
import json
import os
import sys

RUNS_DIR = sys.argv[1]
OUT = sys.argv[2]
os.makedirs(OUT, exist_ok=True)

BORING_FACTS = {"status", "armed", "accepted_contract", "guild_rank", "completed_contract", "wounded",
                "aware", "alert", "noticed_alaric", "took", "informed", "instructed"}


def extract(run):
    places, ents, facts, threads, quests = {}, {}, [], {}, {}
    features, links, objects, offers, dungeons, parties_ev = [], [], [], [], [], []
    moves, encounters, told, memories_places = [], [], [], {}
    start = None
    loc = None
    place_label = None
    for rec in run["records"]:
        i = rec.get("i")
        user_input = None
        rec_moves = []
        rec_minutes = []
        for ev in rec.get("events") or []:
            t = ev.get("t")
            d = ev.get("d") or {}
            if t == "campaign.started":
                start = {"i": i, "location": d.get("location"), "place": d.get("place")}
                loc = d.get("location")
                place_label = d.get("place")
            elif t == "turn.begun":
                user_input = d.get("input")
            elif t == "place.created":
                p = d.get("place") or {}
                places[p.get("id")] = {
                    "id": p.get("id"), "name": p.get("name"), "kind": p.get("kind"), "parent": p.get("parent"),
                    "realm": p.get("realm"), "by": p.get("by"), "known": p.get("known"),
                    "tags": p.get("tags"), "population": p.get("population"), "aliases": p.get("aliases"),
                    "desc": p.get("desc") or p.get("description"), "level": p.get("level"),
                    "i": i, "turn": (p.get("created") or {}).get("turn")}
            elif t == "place.updated":
                pid = d.get("id")
                if pid in places:
                    s = d.get("set") or {}
                    for k in ("known", "level", "rooms"):
                        if k in s:
                            places[pid].setdefault("updates", []).append({"i": i, k: s[k]})
            elif t == "entity.created":
                e = d.get("entity") or {}
                ents[e.get("id")] = {
                    "id": e.get("id"), "kind": e.get("kind"), "name": e.get("name"),
                    "descriptors": e.get("descriptors"), "traits": e.get("traits"),
                    "location": e.get("location"), "template": e.get("template"),
                    "species": e.get("species"), "anchor": e.get("anchor"),
                    "group": e.get("group"), "count": e.get("count"),
                    "source": e.get("source"), "i": i}
            elif t == "entity.updated":
                eid = d.get("id")
                s = d.get("set") or {}
                if eid in ents:
                    e = ents[eid]
                    for k in ("name", "known_name", "descriptors", "group", "population_at", "at", "threat",
                              "type", "anchor", "left", "variation", "party_resolution"):
                        if k in s:
                            e.setdefault("upd", {})[k] = s[k]
                    if "profile" in s and isinstance(s["profile"], dict):
                        pr = s["profile"]
                        e["profile"] = {k: pr.get(k) for k in ("anchor", "body_plan", "level", "rank", "type")}
                        if isinstance(pr.get("attack"), dict):
                            e["profile"]["attack"] = pr["attack"].get("name")
                    if "met_at" in s:
                        e["met_at"] = s["met_at"]
            elif t == "fact.asserted":
                f = d.get("fact") or {}
                facts.append({"i": i, "s": f.get("s"), "p": f.get("p"), "o": f.get("o"),
                              "visibility": f.get("visibility"), "src": f.get("source"),
                              "boring": f.get("p") in BORING_FACTS})
            elif t == "thread.set":
                th = d.get("thread") or {}
                tid = th.get("id")
                if tid not in threads:
                    threads[tid] = {"id": tid, "text": th.get("text"), "kind": th.get("kind"), "at": th.get("at"),
                                    "who": th.get("who"), "i": i, "status": th.get("status")}
                threads[tid]["final_status"] = th.get("status")
                if th.get("resolution"):
                    threads[tid]["resolution"] = th.get("resolution")
                    threads[tid]["resolved_i"] = i
            elif t == "quest.created":
                q = d.get("quest") or {}
                quests[q.get("id")] = {
                    "id": q.get("id"), "title": q.get("title"), "kind": q.get("kind"), "client": q.get("client"),
                    "giver": q.get("giver"), "rank": q.get("rank"), "level": q.get("level"), "qtype": q.get("qtype"),
                    "payout_cp": q.get("payout_cp"), "task": q.get("task"),
                    "objectives": [{k: o.get(k) for k in ("verb", "what", "qty", "where", "delivery")}
                                   for o in (q.get("objectives") or [])],
                    "board": (q.get("source") or {}).get("board"), "hunt": q.get("hunt"), "i": i}
            elif t == "feature.set":
                f = d.get("feature") or {}
                features.append({"i": i, "id": f.get("id"), "at": f.get("at"), "name": f.get("name"),
                                 "kind": f.get("kind"), "hidden": f.get("hidden"), "by": f.get("by")})
            elif t == "link.set":
                lk = d.get("link") or {}
                links.append({"i": i, "a": lk.get("a"), "b": lk.get("b"), "name": lk.get("name"),
                              "feature": lk.get("feature"), "dir": lk.get("dir"), "hidden": lk.get("hidden"),
                              "by": lk.get("by")})
            elif t == "object.created":
                o = d.get("object") or {}
                objects.append({"i": i, "id": o.get("id"), "name": o.get("name"), "kind": o.get("kind"),
                                "holder": o.get("holder"), "how": (o.get("source") or {}).get("how"),
                                "profile": (o.get("profile") or {}).get("kind") if isinstance(o.get("profile"), dict) else None})
            elif t == "offer.created":
                o = d.get("offer") or {}
                offers.append({"i": i, "id": o.get("id"), "seller": o.get("seller"), "at": o.get("at"),
                               "canon": o.get("canon"), "stock": o.get("stock"),
                               "lines": [{"what": ln.get("what"), "kind": ln.get("kind"), "price_cp": ln.get("price_cp")}
                                         for ln in (o.get("lines") or [])]})
            elif t == "dungeon.established":
                dg = d.get("dungeon") or {}
                floors = {}
                for fl, fd in (dg.get("floors") or {}).items():
                    floors[fl] = [{"role": s.get("role"), "name": s.get("name"), "species": s.get("species")}
                                  for s in (fd.get("slots") or [])]
                dungeons.append({"i": i, "id": dg.get("id"), "name": dg.get("name"), "gate": dg.get("gate"),
                                 "parties": dg.get("parties"), "floors": floors})
            elif t == "dungeon.party":
                parties_ev.append({"i": i, **d})
            elif t == "scene.moved":
                rec_moves.append({"at": d.get("at"), "location": d.get("location"), "place": d.get("place")})
            elif t == "time.advanced":
                rec_minutes.append({"minutes": d.get("minutes"), "why": d.get("why")})
            elif t == "encounter.started":
                enc = d.get("encounter") or {}
                foes = []
                for cid, c in (enc.get("combatants") or {}).items():
                    if cid == "pc" or c.get("side") == "pc":
                        continue
                    fx = c.get("fixed") or {}
                    foes.append({"id": cid, "name": c.get("name"), "side": c.get("side"), "model": c.get("model"),
                                 "type": fx.get("type"), "body_plan": fx.get("body_plan"), "level": fx.get("level"),
                                 "attack": (fx.get("attack") or {}).get("name") if isinstance(fx.get("attack"), dict) else None})
                encounters.append({"i": i, "id": enc.get("id"), "loc": loc, "place": place_label, "foes": foes})
            elif t == "knowledge.gained":
                if d.get("source") not in ("witnessed", None) or d.get("stance") not in ("knows", None):
                    told.append({"i": i, **d})
            elif t == "memory.recorded":
                m = d.get("memory") or {}
                if m.get("place"):
                    memories_places.setdefault(m.get("place"), {"first_i": i, "location": m.get("location"), "n": 0})
                    memories_places[m.get("place")]["n"] += 1
        if rec_moves or rec_minutes:
            before = loc
            if rec_moves:
                loc = rec_moves[-1].get("at") or loc
                place_label = rec_moves[-1].get("place") or place_label
            moves.append({"i": i, "input": user_input, "from": before, "moves": rec_moves, "time": rec_minutes,
                          "minutes_total": sum((m.get("minutes") or 0) for m in rec_minutes)})
    return {
        "run": run["run"], "build": run["build"], "folder": run["folder"], "start": start,
        "places": list(places.values()), "entities": list(ents.values()), "facts": facts,
        "threads": list(threads.values()), "quests": list(quests.values()), "features": features,
        "links": links, "objects": objects, "offers": offers, "dungeons": dungeons,
        "dungeon_party_events": parties_ev, "moves": moves, "encounters": encounters,
        "told": told, "memory_places": memories_places,
    }


def main():
    allr = []
    for fn in sorted(os.listdir(RUNS_DIR)):
        run = json.load(open(os.path.join(RUNS_DIR, fn), encoding="utf-8"))
        res = extract(run)
        with open(os.path.join(OUT, f"{run['run']}_events.json"), "w", encoding="utf-8") as fh:
            json.dump(res, fh, ensure_ascii=False, indent=1)
        allr.append(res)
        print(run["run"], "places", len(res["places"]), "ents", len(res["entities"]), "facts", len(res["facts"]),
              "threads", len(res["threads"]), "quests", len(res["quests"]), "features", len(res["features"]),
              "objects", len(res["objects"]), "offers", len(res["offers"]), "moves", len(res["moves"]),
              "enc", len(res["encounters"]))
    with open(os.path.join(OUT, "alle_events.json"), "w", encoding="utf-8") as fh:
        json.dump(allr, fh, ensure_ascii=False)


if __name__ == "__main__":
    main()
