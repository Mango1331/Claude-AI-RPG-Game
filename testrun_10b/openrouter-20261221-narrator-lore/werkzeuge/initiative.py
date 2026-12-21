#!/usr/bin/env python3
"""Offline-Audit von Avereth-Chats und tatsächlich versandten Narrator-Hinweisen.
Python 3.10+, Standardbibliothek. Verwendung und Zählregeln siehe --help und README-Initiative.md.
"""
import argparse
import csv
import gzip
import json
from collections import Counter, defaultdict
from pathlib import Path


def existing(folder, *names):
    return next((p for n in names for p in (folder / n, folder / (n + ".gz")) if p.is_file()), None)


def records(path):
    if path:
        with (gzip.open if path.suffix == ".gz" else open)(path, "rt", encoding="utf-8-sig") as src:
            for no, line in enumerate(src, 1):
                if line.strip():
                    try:
                        yield no, json.loads(line)
                    except ValueError as exc:
                        raise ValueError(f"{path}, Zeile {no}: {exc}") from exc


def avereth(msg):
    return (msg.get("extra") or {}).get("avereth") or {}


def project(msg):
    """Like the tape writer: event-local durations are excluded."""
    events = []
    for e in avereth(msg).get("events", []):
        if e["t"] in {"cmd.interpreted", "extract.applied", "extract.failed"}:
            e = dict(e, d={k: v for k, v in e["d"].items() if k != "ms"})
        events.append(e)
    return bool(msg.get("is_user")), msg.get("mes"), events


def segment(folder):
    raw = existing(folder, "tape.jsonl.gz.raw.jsonl", "tape.raw.jsonl", "tape.chat.jsonl")
    tape = existing(folder, "tape.jsonl")
    if not raw and not tape:
        raise ValueError(f"{folder}: done ohne Tape und ohne Rohchat")
    receipt = existing(folder, "tape.jsonl.gz.raw.jsonl.receipts", "tape.raw.jsonl.receipts", "tape.receipts")
    seq = records(tape)
    h = next(seq, (None, {}))[1]
    chat = h.get("opening", [])[:]
    labels = [0] * len(chat)
    steps = {}
    last = h
    for _, last in seq:
        if last["type"] == "step":
            n, patch = len(steps) + 1, last["patch"]
            start, tail = patch["from"], patch["tail"]
            if start > len(chat) or start < len(h["opening"]):
                raise ValueError(f"{folder}, S{n}: ungültiger Patch")
            chat[start:] = tail
            labels[start:] = [n] * len(tail)
            steps[n] = (last["action"]["kind"], last["inputs"])
    extra = 0
    if raw:
        msgs = [m for _, m in records(raw)]
        if msgs and "chat_metadata" in msgs[0]:
            msgs.pop(0)
        if tape:
            extra = len(msgs) - len(chat)
            if extra < 0 or (extra and last["type"] == "end"):
                raise ValueError(f"{folder}: Länge des Rohchats widerspricht Tape")
            for i, (a, b) in enumerate(zip(msgs, chat)):
                if project(a) != project(b):
                    raise ValueError(f"{folder}, M{i}: Tape und Rohchat weichen ab")
            # A failed last step can leave a saved chat and receipts but no final patch.
            labels += [len(steps) + 1] * extra
        else:
            labels = [None] * len(msgs)
        chat = msgs
    for s, (_, expected) in steps.items():
        if any(not chat[i].get("is_user") or labels[i] != s for i in expected):
            raise ValueError(f"{folder}, S{s}: Eingabeindex")
    done = (folder / "done").read_text().split()
    return dict(name=folder.name, head=h, last=last, chat=chat, labels=labels, steps=steps,
                extra=extra, receipt=receipt, raw=raw, tape=tape, exit=done[0] if done else None)


def chains(root, requested):
    if (root / "kampagnen").is_dir():
        root = root / "kampagnen"
    dirs = [root] if (root / "done").is_file() else sorted(p.parent for p in root.glob("*/done") if p.is_file())
    segments = {p.name: segment(p) for p in dirs}
    if set(requested) - segments.keys():
        raise ValueError(f"Keine abgeschlossenen Segmente: {sorted(set(requested) - segments.keys())}")
    child, linked = {}, set()
    for name, part in segments.items():
        h = part["head"]
        key = h.get("campaign", {}).get("continuation")
        if not key:
            continue
        prev = [n for n, seg in segments.items() if seg["last"].get("revision") == key
                and seg["last"].get("state") == h.get("state")]
        if len(prev) != 1 or prev[0] in child:
            raise ValueError(f"{name}: Vorlauf fehlt oder ist mehrdeutig. Bitte gemeinsamen Ordner angeben.")
        parent = prev[0]
        if h.get("recovery") != segments[parent]["chat"] or len(h["opening"]) != len(h["recovery"]):
            raise ValueError(f"{name}: Fortsetzung passt nicht zu {parent}")
        child[parent] = name
        linked.add(name)
    for name in sorted(segments.keys() - linked):
        parts = [segments[name]]
        while parts[-1]["name"] in child:
            parts.append(segments[child[parts[-1]["name"]]])
        if not requested or any(p["name"] in requested for p in parts):
            yield parts


HEADINGS = {
    "WILD COUNTRY": "wild", "TRAVEL THIS TURN": "travel", "THE ROAD": "road",
    "PULSE": "pulse", "WAY TIME": "way_time", "ON ARRIVAL ONLY": "arrival",
    "OUTDOOR DANGER": "outdoor", "ESTABLISHED WORLD POPULATIONS": "populations",
    "LOCAL SETTING": "local", "WORLD ENVELOPE": "envelope", "IF IT FITS": "hint",
    "SEARCH RESOLUTION": "search", "Cast —": "cast", "SETTLEMENT LIFE": "settlement",
    "STILL HERE (PULSE)": "held", "SNEAKING TRAVEL": "sneak", "CORRECTIONS (": "corrections_header",
    "Consider ": "consider", "Show visible numbers,": "visible_numbers",
}
LIMITS = {
    "Nobody new in this reply attacks Alaric or takes his coin or things": "no_new",
    "Exception he sought himself:": "exception",
    "Someone new in this reply attacks Alaric only as the ONE hostile group": "one_group",
}


def cues(messages):
    """Index prompt headings, never player texts or model prose."""
    engine, tags, quotes = [], [], []
    for j, msg in enumerate(messages):
        text = msg.get("content")
        if msg.get("role") != "system" or not isinstance(text, str):
            continue
        if not (text.lstrip().startswith("[AVERETH ENGINE") or "\nTRAVEL THIS TURN —" in text):
            continue
        engine.append(j)
        for k, line in enumerate(text.splitlines(), 1):
            hits = [tag for label, tag in HEADINGS.items() if line.startswith(label)]
            hits += [tag for label, tag in LIMITS.items() if label in line]
            if "road" in hits and "PULSE" in line:
                hits.append("road_pulse")
            if "travel" in hits and "— GOES" in line:
                hits.append("goes")
            if "travel" in hits and "— no booked route" in line:
                hits.append("no_route")
            if "road" in hits and ("is uneventful:" in line or "Quiet journey." in line):
                hits.append("road_quiet")
            if hits:
                tags.extend(hits)
            # Keep the entire engine block with exact line numbers for later wording changes.
            if line:
                quotes.append(dict(block=j, line=k, tags=hits, text=line))
    return engine, sorted(set(tags)), quotes


def join(parts, out):
    run = parts[0]["name"]
    offset, refs, requests = 0, [], defaultdict(list)
    for part in parts:
        name, h, chat = part["name"], part["head"], part["chat"]
        campaign = h.get("campaign", {})
        start = len(refs)
        for m in range(start, len(chat)):
            n = part["labels"][m]
            kind = part["steps"].get(n, (None,))[0]
            refs.append(dict(run=run, segment=name, localS=n, S=offset+n if n else n, kind=kind,
                             source="raw_tail" if n and n > len(part["steps"]) else
                                    "patch" if n else "opening" if n == 0 else "raw_only"))
        marker = part["receipt"]
        calls = 0
        for line, call in records(marker):
            if call["role"] != "narrator":
                continue
            calls += 1
            id_ = call["id"]
            prefix, n, _ = id_.rsplit("/", 2)
            n = int(n)
            if campaign.get("id") and campaign["id"] != prefix:
                raise ValueError(f"{name}, Beleg {line}: fremde ID")
            engine, tags, quotes = cues(call["request"]["messages"])
            base = dict(run=run, segment=name, localS=n, S=offset+n, call=id_, receiptLine=line)
            requests[(name, n)].append(dict(**base, blocks=engine, cues=tags))
            out["reize"] += [{**base, **q} for q in quotes]
        out["laeufe"].append(dict(run=run, segment=name, exitCode=part["exit"], end=part["last"].get("type"),
            version=h.get("versions", {}).get("engine"), city=campaign.get("city"), seed=campaign.get("seed"),
            offset=offset, steps=len(part["steps"]), firstM=start, lastM=len(chat)-1, rawTail=part["extra"],
            inputs=sum(bool(m.get("is_user")) for m in chat[start:]), narratorCalls=calls,
            raw=part["raw"].name if part["raw"] else None, receipts=marker.name if marker else None))
        offset += len(part["steps"])
    return chat, refs, requests


def unique(xs):
    return list(dict.fromkeys(xs))


def label(actor):
    return (actor.get("name") or actor.get("species") or actor.get("role")
            or (actor.get("descriptors") or [None])[0] or actor.get("template") or actor["id"])


class Scene:
    """Small projection of src/state.js, no simulation or calls into the engine."""
    def __init__(self):
        self.people, self.places, self.born, self.first = {}, {}, {}, {}
        self.present, self.threats = set(), set()
        self.at = self.place = self.fight = self.minute = None

    def apply(self, t, d, m):
        if t == "campaign.started":
            self.people = {e["id"]: dict(e) for e in d["entities"]}
            self.places = {p["id"]: dict(p) for p in d.get("places", [])}
            self.at, self.place, self.minute = d.get("at"), d.get("place"), d["minute"]
        elif t == "place.created":
            self.places[d["place"]["id"]] = dict(d["place"])
        elif t == "place.updated":
            self.places[d["id"]].update(d["set"])
        elif t == "scene.moved":
            if d.get("reset_present"):
                self.present.clear()
                self.threats.clear()
            self.at = d.get("at", self.at)
            self.place = d.get("place") or self.place
        elif t == "entity.created":
            key = d["entity"]["id"]
            self.people[key] = dict(d["entity"])
            self.born[key] = m
        elif t == "entity.updated":
            p = self.people[d["id"]]
            for k, v in d["set"].items():
                p[k] = unique((p.get(k) or []) + v) if k == "descriptors" else v
        elif t == "entity.status":
            self.people[d["id"]]["status"] = d["status"]
        elif t == "scene.entered" and d["id"] != "pc":
            self.present.add(d["id"])
        elif t == "scene.left":
            self.present.discard(d["id"])
            self.threats.discard(d["id"])
        elif t == "scene.tactical":
            (self.threats.add if d.get("threat") else self.threats.discard)(d["id"])
        elif t == "time.advanced":
            self.minute += d["minutes"]
        elif t == "encounter.started":
            self.fight = d["encounter"]["id"]
        elif t == "encounter.ended":
            self.fight = None

    def alive(self):
        return {key for key in self.present if self.people[key].get("status") == "alive"}

    def here(self):
        return self.places.get(self.at, {}).get("name") or self.place

    def names(self, ids, kind):
        return [label(self.people[k]) for k in sorted(ids) if self.people[k]["kind"] == kind]


def pulse(events):
    def one(name):
        found = [d for _, t, d in events if t == name]
        if len(found) > 1:
            raise ValueError(f"Mehrere {name} pro Eingabe, Zuordnung prüfen")
        return found[0] if found else {}
    auth = one("outcome.recorded").get("outcome", {}).get("auth") or {}
    plan = auth.get("pulse") or {}
    rolled, result = one("pulse.rolled"), one("pulse.outcome")
    merged = {**result, **plan, **rolled}
    if not merged:
        state = "absent"
    elif merged.get("open"):
        state = "open." + str(merged.get("kind"))
    elif rolled or merged.get("rolled"):
        state = "closed"
    else:
        state = "not_rolled"
    core = dict(pulse=state, exposure=merged.get("exposure"), reason=merged.get("reason"),
                governs=plan.get("governs"), pulseEvent=bool(rolled or result),
                frame=merged.get("frame"), halt=merged.get("halt"), passing=merged.get("passing"))
    detail = dict(eligible=merged.get("eligible"), phase=merged.get("phase"), region=merged.get("region"),
                  p=merged.get("p"), roll=merged.get("roll"), miss=merged.get("misses_before", merged.get("misses")),
                  held=merged.get("held"), sought=merged.get("sought"), encounter=merged.get("encounter"),
                  road=merged.get("road"), motif=result.get("motif"), hint=merged.get("hint"),
                  plan=plan, rolledEvent=rolled, outcomeEvent=result)
    return core, detail, auth


def combat(out, battles, scene, key, t, d, current):
    if t in ("encounter.started", "encounter.updated"):
        enc = d["encounter"]
        current = enc["id"]
        sides = {k: v["side"] for k, v in enc["combatants"].items()}
        if t == "encounter.started":
            if current in battles:
                raise ValueError(f"{key}: doppelte Kampferöffnung")
            trigger = enc.get("trigger") or {}
            actor = trigger.get("actor")
            hostiles = [k for k in sides if sides[k] == "hostile"]
            entry = dict(**key, fight=current, triggerSide=sides.get(actor), triggerActor=actor,
                         triggerTarget=trigger.get("target"), ambush=enc.get("ambush"),
                         firstAttackSide=None, firstAttackActor=None, firstAttackM=None,
                         hostiles=hostiles, nHostile=len(hostiles),
                         names=[enc["combatants"][k].get("name") for k in hostiles],
                         bornM=[scene.born.get(k) for k in hostiles],
                         firstPresentM=[scene.first.get(k) for k in hostiles],
                         order=enc.get("order"), trigger=trigger, endM=None, endS=None)
            out["kaempfe"].append(entry)
            battles[current] = (entry, {})
        battles[current][1].update(sides)
        # openCommitted may resolve attacks on the response itself. Keep their true M.
        rows = enc.get("preface") if t == "encounter.started" else []
    elif t == "encounter.ended":
        current = d["id"]
        battles[current][0].update(endM=key["M"], endS=key["S"])
        return current
    elif t == "outcome.recorded" and d["outcome"].get("kind") == "combat":
        o = d["outcome"]
        # The next player turn may repeat that preface. The bounded enc.log is not the ledger.
        rows = (o.get("records") or [])[o.get("shown", 0):]
    else:
        return current
    for i, attack in enumerate(rows or [], 1):
        if attack.get("kind") != "attack":
            continue
        actor = attack["actor"]
        fight, sides = battles[current]
        side = sides.get(actor)
        first = fight["firstAttackM"] is None
        if first:
            fight.update(firstAttackSide=side, firstAttackActor=actor, firstAttackM=key["M"])
        strikes = attack.get("strikes") or []
        out["angriffe"].append(dict(**key, fight=current, round=attack.get("round"), source=t, record=i,
            first=first, side=side, actor=actor, skill=attack.get("skill_name") or attack.get("skill"),
            target=attack.get("target"), struck=[st.get("target") for st in strikes],
            final=[st.get("final") for st in strikes], opening=attack.get("opening")))
    return current


def warnings(out, key, a):
    def notice(kind, detail, rule=None, item=None):
        out["konflikte"].append(dict(**key, notice=kind, rule=rule, item=item, detail=detail))
    for text in a.get("corrections") or []:
        notice("correction", text)
    for k in ("plan", "interp"):
        record = a.get(k) or {}
        if isinstance(record, dict) and record.get("hud_conflict"):
            notice(k + ".hud_conflict", record["hud_conflict"])
    ex = a.get("extraction") or {}
    for k in ("missing", "dropped", "partial", "cut"):
        if ex.get(k):
            notice("extract." + k, ex[k])
    raw = ex.get("raw") or {}
    deltas = raw.get("deltas") if isinstance(raw, dict) else []
    for delta in deltas or []:
        if isinstance(delta, dict) and delta.get("type") in ("hostile", "intent", "overreach"):
            notice("proposed." + delta["type"], delta)
    for ev in a.get("events", []):
        t, d = ev["t"], ev["d"]
        if t == "delta.rejected":
            item = d.get("item") or {}
            notice(t, d, d.get("rule"), item.get("type") if isinstance(item, dict) else None)
        elif t in ("overreach.noted", "cmd.expired", "extract.failed", "note",
                   "combat.pending", "combat.pending_cleared", "combat.intent", "combat.negotiation"):
            notice(t, d)
        elif t == "extract.applied":
            for snap in d.get("snaps", []):
                notice("extract.snap", snap, snap.get("rule"), snap.get("type"))
        elif t == "cmd.interpreted" and (d.get("failed") or d.get("dropped")):
            notice("cmd.interpreted", d)
        elif t == "cmd.resolved" and d.get("status") not in ("authorized", "resolved", "pending"):
            notice(t, d, d.get("status"), d.get("type"))


def audit(parts, out):
    chat, refs, requests = join(parts, out)
    scene, battles = Scene(), {}
    inputs = [i for i, m in enumerate(chat) if m.get("is_user")]
    bounds = [0] + inputs + [len(chat)]
    linked = defaultdict(list)
    for pos, (start, stop) in enumerate(zip(bounds, bounds[1:])):
        ref = refs[start]
        seq = [(m, e["t"], e["d"]) for m in range(start, stop) for e in avereth(chat[m]).get("events", [])]
        def all_of(t):
            return [d for _, name, d in seq if name == t]
        pulse_core, pulse_detail, auth = pulse(seq)
        turn = next((d["turn"] for d in all_of("turn.begun")), None)
        ids = dict(run=ref["run"], M=start, S=ref["S"], segment=ref["segment"], localS=ref["localS"])
        at, place, alive, minutes, running = scene.at, scene.here(), scene.alive(), scene.minute, scene.fight
        counts = {name: len(out[name]) for name in ("kaempfe", "angriffe", "konflikte")}
        raw_calls, response, narrated = [], [], []
        for m in range(start, stop):
            msg, r = chat[m], refs[m]
            key = dict(run=r["run"], M=m, S=r["S"], inputM=start if pos else None,
                       segment=r["segment"], localS=r["localS"], sideM="player" if msg.get("is_user") else "reply" if pos else "initial")
            if pos:
                step_key = (r["segment"], r["localS"])
                if start not in linked[step_key]:
                    linked[step_key].append(start)
                    raw_calls.extend(requests.get(step_key, []))
            if pos and m != start:
                response.append(m)
            a = avereth(msg)
            if "narration" in a:
                narrated.append(m)
            warnings(out, key, a)
            before, previous, current = scene.alive(), scene.at, scene.fight
            born, arrivals, departed, places, moves = set(), set(), set(), [], []
            for event in a.get("events", []):
                t, d = event["t"], event["d"]
                site = scene.at
                scene.apply(t, d, m)
                if t == "entity.created":
                    born.add(d["entity"]["id"])
                elif t == "scene.entered":
                    arrivals.add(d["id"])
                elif t == "scene.left":
                    departed.add(d["id"])
                elif t in ("place.created", "place.updated", "scene.moved", "scene.focus", "feature.set", "thread.set"):
                    if t == "scene.moved":
                        moves.append(d)
                    loc = d.get("id") if t == "place.updated" else d["place"]["id"] if t == "place.created" else scene.at
                    p = scene.places.get(loc, {})
                    places.append(dict(**key, event=t, id=loc, name=p.get("name"), kind=p.get("kind"),
                                       known=p.get("known"), by=p.get("by"), fromAt=site, at=scene.at, data=d))
                current = combat(out, battles, scene, key, t, d, current)
            after = scene.alive()
            first = after - scene.first.keys()
            for who in first:
                scene.first[who] = m
            out["orte"].extend(places)
            for who in sorted((before | after | born | arrivals | departed) - {"pc"}):
                p = scene.people[who]
                src = p.get("source") or {}
                out["kontakte"].append(dict(**key, id=who, entity=p["kind"], name=label(p),
                    born=who in born, entered=who in arrivals, left=who in departed,
                    wasAliveHere=who in before, aliveHere=who in after, firstHere=who in first,
                    threat=who in scene.threats, status=p.get("status"), at=scene.at, fromAt=previous,
                    bornM=scene.born.get(who), firstPresentM=scene.first.get(who),
                    source=src.get("kind") if isinstance(src, dict) else src, details=src))
            out["nachrichten"].append(dict(**key, turn=turn, source=r["source"], route=a.get("route"),
                narrator="narration" in a, empty=(a.get("narration") or {}).get("empty"),
                **pulse_core, fromAt=previous, at=scene.at, place=scene.place,
                moved=len(moves), newNPC=scene.names(after-before, "npc"), newCreatures=scene.names(after-before, "creature"),
                firstHere=sorted(first), aliveHere=sorted(after), threats=sorted(after & scene.threats),
                moves=moves, text=msg.get("mes")))
        if not pos:
            continue
        # The first contact may itself coincide with an opening.
        fights = out["kaempfe"][counts["kaempfe"]:]
        for f in fights:
            f["firstPresentM"] = [scene.first.get(k) for k in f["hostiles"]]
        strikes = out["angriffe"][counts["angriffe"]:]
        conflicts = out["konflikte"][counts["konflikte"]:]
        issue = Counter(x["notice"] for x in conflicts)
        a = avereth(chat[start])
        extra = chat[start].get("extra", {})
        action = (extra.get("avereth_action_input") or {}).get("selection") or {}
        new_here = scene.alive() - alive
        first = {k for k, m in scene.first.items() if start <= m < stop}
        born = {d["entity"]["id"] for d in all_of("entity.created")}
        moves = all_of("scene.moved")
        checks = all_of("check.recorded")
        out["pulse"].append(dict(**ids, turn=turn, **pulse_core, **pulse_detail, go=auth.get("go"),
                               gos=auth.get("gos"), roam=auth.get("roam"), checks=checks,
                               resolved=all_of("cmd.resolved"), acts=(a.get("ir") or {}).get("acts")))
        kind = ref["kind"]
        if not kind and ref["source"] == "raw_tail":
            kind = "ui*" if extra.get("avereth_action_input") else "text*"
        out["initiative"].append(dict(**ids, replyM=response, narratedM=narrated, turn=turn, kind=kind,
            typed=action.get("kind"), source=ref["source"], input=chat[start].get("mes"),
            ongoing=running, **pulse_core, moved=len(moves), atChanged=at != scene.at,
            **{"from": place, "to": scene.here()}, sceneLabel=scene.place, minutes=scene.minute-minutes,
            searchChecks=sum(bool(c.get("search")) for c in checks), expedition=[c["expedition"]["kind"] for c in checks if c.get("expedition")],
            newNPC=scene.names(new_here, "npc"), newCreatures=scene.names(new_here, "creature"),
            nNPC=len(scene.names(new_here, "npc")), nCreatures=len(scene.names(new_here, "creature")),
            newIds=sorted(new_here), firstHere=sorted(first),
            aliveHere=sorted(scene.alive()), threats=sorted(scene.alive() & scene.threats),
            bornNPC=scene.names(born, "npc"), bornCreatures=scene.names(born, "creature"),
            createdPlaces=[d["place"]["name"] for d in all_of("place.created")],
            threads=len(all_of("thread.set")), features=len(all_of("feature.set")),
            triggerSide=[f["triggerSide"] for f in fights], starts=[f["fight"] for f in fights],
            ends=[x["id"] for x in all_of("encounter.ended")],
            firstAttackSide=[x["side"] for x in strikes if x["first"]],
            pcAttacks=sum(x["side"] == "pc" for x in strikes), foeAttacks=sum(x["side"] == "hostile" for x in strikes),
            hostileProposals=issue["proposed.hostile"], pending=issue["combat.pending"],
            hostileRejected=sum(x.get("item") == "hostile" and x["notice"] == "delta.rejected" for x in conflicts),
            overreach=issue["overreach.noted"], corrections=issue["correction"], rejected=issue["delta.rejected"],
            snaps=issue["extract.snap"], narratorCalls=len(raw_calls),
            cues=sorted({cue for c in raw_calls for cue in c["cues"]}), receiptLines=[c["receiptLine"] for c in raw_calls]))
    for step, calls in requests.items():
        for call in calls:
            out["versand"].append(dict(**call, inputM=linked[step]))


def cell(v):
    if v is None or v == [] or v == {}:
        return ""
    if isinstance(v, (dict, list, bool)):
        v = json.dumps(v, ensure_ascii=False, separators=(",", ":"))
    return str(v).replace("\t", " ").replace("\r", "").replace("\n", " ↵ ")


DOC = """# Initiative und Weltkontakte

`python3 initiative.py --root KAMPAGNEN --out AUDIT [LAUF ...]` liest die abgeschlossenen
Segmente mit Datei `done` aus dem angegebenen Ordner oder dessen Unterordner
`kampagnen`. Benötigt Python ab 3.10, nur Standardbibliothek. Keine API, kein Spiel,
kein Zugriff auf laufende Spielstände. Unkomprimierte Rohchats und Belege sowie
ihre gzip-Fassungen sind gleichwertig. Ein neuer Aufruf ersetzt die hier erzeugten
TSV-Dateien. Eigene Annotationen in einer separaten Datei über `run,M` anschließen.

## Lesereihenfolge

1. **initiative.tsv** enthält eine Zeile pro gespeichertem Spielerinput einschließlich
   Charaktererstellung, lokaler Aktionen und unvollständiger Antworten. `M` ist der
   nullbasierte Chatindex ohne Metadaten. `replyM` enthält alle Nachrichten bis zum
   nächsten Input, auch lokale Systemanzeigen. `narratedM` beruht auf dem gespeicherten
   Feld `avereth.narration`, einschließlich leerer Versuche. `S` zählt alle Schritte
   ab 1 einschließlich Navigation über alle Segmente des Laufs. `segment,localS`
   entspricht dem lokalen Beleg und der Schrittnummer im jeweiligen Abschnitt.
   `turn` stammt aus `turn.begun` und kann leer sein. `kind` ist die Runner-Aktion,
   `typed` die HUD-Auswahl. Ein Stern bei `kind` markiert eine aus dem Rohchat
   erschlossene Eingabe. `searchChecks` zählt registrierte Suchprüfungen. Keine
   dieser Spalten entscheidet, warum der Spieler etwas getan hat.
2. **nachrichten.tsv** zeigt Eingabe, Antwort und Systemtexte einzeln, mit
   `M` der konkreten Nachricht, `inputM` des zugehörigen Inputs, `sideM` und
   Zustandsänderungen direkt auf dieser Nachricht. `text` stammt aus dem Chatfeld
   `mes`, das von der Anzeige abweichen kann. Eingebettete Zeilenwechsel erscheinen
   als ↵, Tabulatoren als Leerzeichen. Listen und Details sind kompaktes JSON,
   leere Felder können fehlende Werte oder leere Listen und Objekte bedeuten.
   Als TSV mit CSV-Quoting öffnen. Chattexte sind fremde Daten, als Text importieren.
3. **pulse.tsv** belegt die Entscheidung pro Eingabe aus
   `outcome.recorded → outcome.auth.pulse` (`plan`), `pulse.rolled` und
   `pulse.outcome`. `pulseEvent` kennzeichnet die beiden expliziten Ereignistypen.
   Auch ein Plan allein kann den Grund für ein ausgesetztes Fenster dokumentieren.
   `governs` gibt den Geltungsbereich laut Plan an.
   `absent` bedeutet kein solcher Eintrag, `not_rolled` eine
   dokumentierte Nichtwürfelung, `closed` einen geschlossenen Wurf, `open.*`
   ein offenes Fenster. `exposure` (scene, travel, pause), `reason` (z. B. held,
   sought, between_windows), `frame`, `phase`, `p`, `roll`, `held`, `sought`,
   `encounter` und `road` sind Rohangaben. Leere Gründe bleiben offen. Bei mehreren
   Reiseprüfungen steht die gesamte Folge in `road.checks`. `go`, `gos`, `acts`,
   `checks` und `resolved` dokumentieren Plan und Auflösung. Der PULSE-Wert in
   nachrichten.tsv gilt für den ganzen Input. Ein offener PULSE beweist weder einen
   Angriff noch die Herkunft anwesender Figuren. `outcomeEvent.persisted` und
   `narrated` sind Diagnosen der Engine. Sie können auch andere Folgen desselben
   Zugs enthalten. Die Auswertung weist ihnen keine kausale Bedeutung zu.

## Bewegungen und bespielbare Kontakte

- `moved` zählt Ereignisse `scene.moved`, auch reine Beschriftungen unterwegs.
  `atChanged` vergleicht den Ortsknoten vor dem Input und nach der letzten Antwort.
  `from` und `to` nennen den Knoten, `sceneLabel` den angezeigten Szenenort.
  `minutes` summiert die ganze Zeitänderung. **orte.tsv** zeigt jede Bewegung und
  jeden `place.created` und `place.updated` mit Herkunft, Kenntnisstand und Daten
  sowie Fokus, Merkmale und Fäden. Ein neuer Karteneintrag kann ein unbesuchtes
  Ziel oder eine Region sein. Ein lokaler Wechsel kann denselben Knoten behalten.
- **kontakte.tsv** zeigt pro Nachricht und ID lebend anwesende, neu angelegte,
  eingetretene und ausgeschiedene Figuren. `born` markiert `entity.created`,
  `entered` das Ereignis `scene.entered`, `left` nur explizites `scene.left`.
  Der Szenenwechsel kann die ganze Präsenz zurücksetzen. `wasAliveHere` und
  `aliveHere` vergleichen die Nachrichtengrenzen. `firstHere` markiert die
  erstmalige lebende Präsenz im Lauf. `source` übernimmt die erfasste Herkunft.
  Die Namen sind die zu diesem Zeitpunkt bekannten Namen, Arten bzw. Beschreibungen.
- In **initiative.tsv** markieren `newNPC`, `newCreatures`, `nNPC`, `nCreatures`
  und `newIds` die lebenden Neuankömmlinge relativ zum Zustand vor der Eingabe.
  Wiederkehrende zählen mit. Ein die ganze Zeit mitreisender Begleiter erhöht diese
  Werte beim Wiedereintritt am Ziel nicht. `firstHere` enthält dagegen alle in
  diesem Intervall erstmals an einer Nachrichtengrenze lebend anwesenden IDs.
  `bornNPC`, `bornCreatures` und `createdPlaces` erfassen auch abwesende Einträge.
  Präsenz meint hier die Verbindung aus `scene.present` und `status == alive`,
  ohne PC. Sie ist eine überprüfbare Annäherung an Anspielbarkeit. Sichtbarkeit,
  erreichbare UI-Aktionen, Gesprächsbereitschaft und reine Prosa bleiben Lesefragen.
  `threats` enthält die lebend präsenten IDs mit aktuellem `scene.tactical.threat`.
  Das Werkzeug rekonstruiert diese Teilmenge aus den Ereignissen nach den Regeln
  von `src/state.js`. Es führt keinen vollständigen Engine-Fold aus.

## Angriffsinitiative und Konflikte

- **kaempfe.tsv** zählt einmal je `encounter.started`. `triggerSide` stammt
  aus `encounter.trigger.actor` und der Kampfseite des Akteurs. `pc` bedeutet
  Auslösung durch Alaric, `hostile` durch einen Gegner. `hostiles`, `bornM` und
  `firstPresentM` sind parallele Listen der Gegner bei Eröffnung. Spätere Zugänge
  sind darin nicht enthalten. `ongoing` in initiative.tsv nennt den vor der Eingabe
  bereits laufenden Kampf. `firstAttackSide` meint die erste tatsächlich verbuchte
  Aktion `kind=attack`, einschließlich Verbündeter. Sie kann von Trigger und
  Initiativreihenfolge abweichen oder bei ausbleibendem Angriff fehlen.
- **angriffe.tsv** zählt eine Zeile je solcher Angriffsaktion, auch wenn sie
  mehrere Ziele trifft oder keinen Schaden macht. Quelle ist der vor dem ersten
  Spielerzug ausgeführte `encounter.preface` oder `outcome.recorded` des Kampfes.
  Die dort mit `shown` markierten bereits gezeigten Aktionen werden übersprungen.
  `first` gilt pro Kampf. `pcAttacks` und `foeAttacks` in initiative.tsv zählen
  ausgeführte Aktionen des jeweiligen Eingabeintervalls, Verbündete separat in
  angriffe.tsv. Drohungen, Absichten, PULSE-Vorgaben und zurückgewiesene
  Angriffe sind keine mechanisch eröffneten Kämpfe.
- **konflikte.tsv** listet Rohvorschläge der Extraktion (`proposed.*`),
  `combat.intent`, `combat.pending`, `delta.rejected`, `extract.snap`,
  `overreach.noted`, gespeicherte `correction`-Meldungen und technische Hinweise
  einzeln. `hostileProposals` zählt hostile-Vorschläge, `hostileRejected`
  einzelne verworfene Deltas. Ein Vorschlag für eine Gruppe kann mehrere
  Zurückweisungen erzeugen. `overreach` zählt nur `overreach.noted` der Engine.
  Ein Vorgang kann in mehreren Zeilen erscheinen. Die Tabelle ist kein Fehlerzähler.
  Auch fehlende Meldungen schließen Übernahmen oder Widersprüche im Text nicht aus.

## Tatsächlicher Versand und Abdeckung

- **versand.tsv** führt jeden Narrator-Beleg einzeln auf, einschließlich Wiederholungen.
  `receiptLine` zählt ab Zeile 1 in der in **laeufe.tsv** genannten Belegdatei des
  Segments. `inputM` ist die Liste der diesem Schritt zugeordneten Eingaben.
  Fehlende Belege liefern keine Aussage über den Inhalt des Versands. Eine leere
  `blocks`-Liste zeigt, dass kein unterstützter Engine-Block erkannt wurde.
- **reize.tsv** enthält jede nichtleere Zeile der erkannten Systemblöcke aus
  `request.messages[block].content` (Blockindex ab 0, Zeilennummer ab 1).
  Verknüpfung über `call` oder `segment,receiptLine`. Die Erkennung verwendet
  `[AVERETH ENGINE` bzw. die Zeile `TRAVEL THIS TURN —`. Die Tags dienen als
  Fundstellen von Überschriften und feststehenden Engine-Sätzen. `wild` steht
  für WILD COUNTRY, `travel` auch für eine fehlende Route, `goes` für GOES,
  `road` für THE ROAD, `road_pulse` für dessen PULSE, `pulse` für eine eigene
  PULSE-Zeile. `no_new`, `exception` und `one_group` können gemeinsam mit anderen
  Einschränkungen stehen. Geänderte Formulierungen können unmarkiert bleiben.
  `corrections_header` ist eine Überschrift im Versand und kann HUD-Anweisungen
  enthalten. Die Spalte `corrections` der Eingaben zählt separat die gespeicherten
  Korrekturen der Antwort. Es gibt keine Wortfilter zur Bewertung von Spielern,
  Szenen oder Erzählqualität.
- **laeufe.tsv** unterscheidet `done` (Prozess beendet) von `end=end`
  (Abschluss im Tape). Abgebrochene Segmente können gültige Nachrichten enthalten.
  Die Rohtexte und Ereignisse werden auf dem gemeinsamen Präfix gegen die Tape-Patches
  geprüft, bis auf lokale Laufzeitfelder. Eine Fortsetzung erfordert die passenden
  Revisions- und Zustandsschlüssel sowie denselben gespeicherten Vorgängerchat.
  Der Präfix zählt einmal. Fortsetzungssegmente nur gemeinsam mit dem Vorlauf
  über dessen übergeordneten Ordner einlesen. Segmentnamen allein genügen als
  Filter für die vollständige Kette. Ein zusätzlich gespeicherter Rohchat-Schluss
  ohne abschließenden Tape-Schritt trägt `source=raw_tail`. Dessen S ist der
  mutmaßlich nächste Schritt. Ohne Tape bleibt S leer, ohne Rohchat liegen nur
  die im Tape gespeicherten Felder vor. Für Fortsetzungen sowie die Zuordnung
  der Belege zu M ist das Tape erforderlich.
"""

EMPTY_HEADERS = {
    "initiative": "run M S segment localS input",
    "nachrichten": "run M S inputM segment localS text",
    "laeufe": "run segment exitCode end steps inputs",
    "pulse": "run M S segment localS turn pulse exposure reason",
    "kontakte": "run M S inputM segment localS sideM id entity name",
    "orte": "run M S inputM segment localS sideM event id name",
    "kaempfe": "run M S inputM segment localS sideM fight triggerSide triggerActor firstAttackSide",
    "angriffe": "run M S inputM segment localS sideM fight round first side actor",
    "konflikte": "run M S inputM segment localS sideM notice rule item detail",
    "versand": "run segment localS S call receiptLine blocks cues inputM",
    "reize": "run segment localS S call receiptLine block line tags text",
}


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--root", type=Path, required=True, help="Ordner der Laufsegmente oder Archivwurzel")
    parser.add_argument("--out", type=Path, required=True, help="Ausgabeordner")
    parser.add_argument("runs", nargs="*", help="optionale Segmentnamen, einschließlich der ganzen Kette")
    args = parser.parse_args()
    if not args.root.is_dir():
        parser.error("Eingabeordner fehlt")
    out = defaultdict(list)
    for parts in chains(args.root, args.runs):
        audit(parts, out)
    args.out.mkdir(exist_ok=True, parents=True)
    for table, header in EMPTY_HEADERS.items():
        rows = out[table]
        cols = list(dict.fromkeys(k for row in rows for k in row)) or header.split()
        with (args.out / (table + ".tsv")).open("w", encoding="utf-8", newline="") as f:
            writer = csv.writer(f, delimiter="\t", lineterminator="\n")
            writer.writerow(cols)
            writer.writerows([cell(row.get(k)) for k in cols] for row in rows)
    overview = f"Dieser Export enthält {len(out['laeufe'])} Segmente, {len(out['initiative'])} Eingaben, " \
               f"{len(out['versand'])} Narrator-Belege und {len(out['kaempfe'])} Kampferöffnungen."
    print(overview)
    (args.out / "README-Initiative.md").write_text(DOC + "\n" + overview + "\n", encoding="utf-8")


if __name__ == "__main__":
    main()
