#!/usr/bin/env python3
"""Zensus natuerlicher Weltinhalte - Schritt 1: Laden und Entdoppeln.

Aufruf: python3 -I load_runs.py <testrun_10b-Verzeichnis> <Ausgabeverzeichnis>

Liest je persoenlichem Usertest (User01-User22) Chat-JSONL und Eventexport
(auch .gz und das ZIP von User12), entdoppelt kumulative Fortsetzungen nach
Nachrichtenindex (spaetere Quelle gewinnt) und schreibt je Lauf eine
normalisierte JSON-Datei <Ausgabe>/runs/UXX.json sowie ein Quelleninventar.
Archivierte Originale werden nur gelesen; es wird nichts ausgefuehrt.
"""
import gzip
import io
import json
import os
import sys
import zipfile

BASE = sys.argv[1]
OUT = sys.argv[2]

# (Lauf, Build, Ordner, Liste von (chatquelle, eventquelle, chat_offset))
# chatquelle/eventquelle: relativer Pfad oder ("zip", zipPfad, member)
# chat_offset: None = Datei hat Kopfzeile (Zeile 1 = Metadaten, danach M0...);
#              int  = Datei hat keine Kopfzeile, erste Zeile ist Nachricht <int>
RUNS = [
    ("U01", ".155", "archiv/user-20261104-162404",
     [("originals/chat.jsonl", "originals/events.json", None)]),
    ("U02", ".157", "archiv/user-20261105-050449",
     [("originals/chat.jsonl", "originals/events.json", None)]),
    ("U04", ".159", "archiv/user-20261106-072640",
     [("originals/chat.jsonl.gz", "originals/events.json.gz", None)]),
    ("U05", ".202", "archiv/user-20261118-011503",
     [("originals/chat.jsonl", "originals/events.json", None),
      ("originals/phase_b_chat.jsonl", "originals/phase_b_events.json", None),
      ("originals/phase_c_chat.jsonl", "originals/phase_c_events.json", None)]),
    ("U06", ".203", "archiv/user-20261119-010838",
     [("originals/Avereth Engine Test v4 - 2026-11-19@01h08m38s866ms.jsonl",
       "originals/avereth-events-[_Avereth Engine Test v4.png_,_Avereth Engine Test v4 - 2026-11-19@01h08m38s866ms_].json",
       None)]),
    ("U07", ".204", "archiv/user-20261121-171341-204",
     [("ORIGINAL_CHAT.jsonl", "ORIGINAL_EVENTS.json", None),
      ("ORIGINAL_CHAT_PHASE2.jsonl", "ORIGINAL_EVENTS_PHASE2.json", None)]),
    ("U08", ".205", "user-20261122-161817-205",
     [("originals/chat.jsonl", "originals/events.json", None)]),
    ("U09", ".207", "user-20261123-042623-207",
     [("originals/chat.jsonl", "originals/events.json", None)]),
    ("U10", ".207", "user-20261123-075443-207",
     [("originals/chat.jsonl", "originals/events.json", None)]),
    ("U11", ".208", "user-20261124-014928-208",
     [("originals/chat.jsonl", "originals/events.json", None)]),
    ("U12", ".211", "user-20261125-005145-211",
     [(("zip", "originals/User12_211_Quellenarchiv.zip", "phase-a/chat.jsonl"),
       ("zip", "originals/User12_211_Quellenarchiv.zip", "phase-a/events.json"), None),
      (("zip", "originals/User12_211_Quellenarchiv.zip", "phase-b/chat.jsonl"),
       ("zip", "originals/User12_211_Quellenarchiv.zip", "phase-b/events.json"), None)]),
    ("U13", ".213", "user-20261125-212154-213",
     [("originals/chat.jsonl", "originals/avereth-events.json", None)]),
    ("U14", ".215", "user-20261126-010332-215",
     [("originals/chat.jsonl", "originals/avereth-events.json", None)]),
    ("U15", ".218", "user-20261126-085419-218",
     [("originals/chat.jsonl", "originals/avereth-events.json", None)]),
    ("U16", ".220", "user-20261126-233937-220",
     [("originals/chat.jsonl", "originals/avereth-events.json", None)]),
    ("U17", ".263", "user-20261128-051828-263",
     [("originals/chat.jsonl", "originals/avereth-events.json", None)]),
    ("U18", ".265/.266", "user-20261128-163231-265",
     [("originals/chat.jsonl.gz", "originals/avereth-events.json.gz", None),
      ("originals_266/chat.jsonl.gz", "originals_266/avereth-events.json.gz", None)]),
    ("U19", ".268", "user-20261129-004725-268",
     [("originals/chat.jsonl", "originals/events.json", None)]),
    ("U20", ".270", "user-20261129-173129-270",
     [("originals/chat.jsonl", "originals/events.json", None)]),
    ("U21", ".276", "user-20261130-143042-276",
     [("originals/chat.jsonl", "originals/events.json", None),
      ("fortsetzung_2/originals/chat_M49_M78.jsonl",
       "fortsetzung_2/originals/events_M49_M78.json", 49)]),
    ("U22", ".277", "user-20261130-195255-277",
     [("originals/chat.jsonl", "originals/events.json", None)]),
]


def read_bytes(run_dir, src):
    if isinstance(src, tuple) and src[0] == "zip":
        with zipfile.ZipFile(os.path.join(run_dir, src[1])) as z:
            return z.read(src[2]), f"{src[1]}::{src[2]}"
    p = os.path.join(run_dir, src)
    with open(p, "rb") as fh:
        raw = fh.read()
    if p.endswith(".gz"):
        raw = gzip.decompress(raw)
    return raw, src


def as_obj(v):
    """ST speichert extra manchmal als Dict, in Exporten teils als String."""
    if isinstance(v, (dict, list)):
        return v
    return None


def load_chat(raw, offset):
    text = raw.decode("utf-8-sig")
    lines = [ln for ln in text.split("\n") if ln.strip()]
    msgs = []
    start = 0
    if offset is None:
        start = 1  # Kopfzeile
        base = 0
    else:
        base = offset
    for k, ln in enumerate(lines[start:]):
        try:
            m = json.loads(ln)
        except Exception as exc:  # noqa
            msgs.append({"i": base + k, "error": str(exc)})
            continue
        extra = as_obj(m.get("extra")) or {}
        is_user = m.get("is_user") in (True, "true", "True")
        is_sys = m.get("is_system") in (True, "true", "True")
        name = m.get("name")
        if is_user:
            role = "user"
        elif extra.get("avereth_panel") or extra.get("type") == "comment" or name == "Avereth System":
            role = "system"
        else:
            role = "narrator"
        msgs.append({
            "i": base + k,
            "role": role,
            "name": name,
            "is_system": is_sys,
            "send_date": m.get("send_date"),
            "text": m.get("mes") or "",
        })
    return msgs


def load_events(raw):
    data = json.loads(raw.decode("utf-8-sig"))
    if isinstance(data, dict):
        for key in ("records", "events", "log"):
            if isinstance(data.get(key), list):
                data = data[key]
                break
    return data


def main():
    os.makedirs(os.path.join(OUT, "runs"), exist_ok=True)
    inventory = []
    for run, build, folder, sources in RUNS:
        run_dir = os.path.join(BASE, folder)
        msgs_by_i = {}
        recs_by_i = {}
        src_log = []
        for chat_src, ev_src, off in sources:
            entry = {"chat": None, "events": None}
            try:
                raw, label = read_bytes(run_dir, chat_src)
                ms = load_chat(raw, off)
                for m in ms:
                    prev = msgs_by_i.get(m["i"])
                    if prev is not None and prev.get("text") != m.get("text"):
                        m["replaced_text_from_earlier_export"] = True
                    msgs_by_i[m["i"]] = dict(m, src=f"{folder}/{label}")
                entry["chat"] = {"path": f"{folder}/{label}", "messages": len(ms),
                                 "min_i": min((m["i"] for m in ms), default=None),
                                 "max_i": max((m["i"] for m in ms), default=None)}
            except FileNotFoundError as exc:
                entry["chat"] = {"path": str(chat_src), "error": "missing: " + str(exc)}
            except Exception as exc:  # noqa
                entry["chat"] = {"path": str(chat_src), "error": repr(exc)}
            try:
                raw, label = read_bytes(run_dir, ev_src)
                recs = load_events(raw)
                n_ev = 0
                for r in recs:
                    i = r.get("i")
                    n_ev += len(r.get("events") or [])
                    recs_by_i[i] = dict(r, src=f"{folder}/{label}")
                entry["events"] = {"path": f"{folder}/{label}", "records": len(recs), "events": n_ev,
                                   "min_i": min((r.get("i") for r in recs), default=None),
                                   "max_i": max((r.get("i") for r in recs), default=None)}
            except FileNotFoundError as exc:
                entry["events"] = {"path": str(ev_src), "error": "missing: " + str(exc)}
            except Exception as exc:  # noqa
                entry["events"] = {"path": str(ev_src), "error": repr(exc)}
            src_log.append(entry)
        msgs = [msgs_by_i[k] for k in sorted(msgs_by_i)]
        recs = [recs_by_i[k] for k in sorted(recs_by_i, key=lambda x: (x is None, x))]
        builds = sorted({r.get("build") for r in recs if r.get("build")})
        out = {"run": run, "build": build, "folder": f"testrun_10b/{folder}", "builds_in_export": builds,
               "sources": src_log, "messages": msgs, "records": recs}
        with open(os.path.join(OUT, "runs", f"{run}.json"), "w", encoding="utf-8") as fh:
            json.dump(out, fh, ensure_ascii=False)
        roles = {}
        for m in msgs:
            roles[m.get("role")] = roles.get(m.get("role"), 0) + 1
        inventory.append({"run": run, "build": build, "folder": f"testrun_10b/{folder}",
                          "builds_in_export": builds, "sources": src_log,
                          "messages_dedup": len(msgs), "roles": roles,
                          "records_dedup": len(recs),
                          "events_dedup": sum(len(r.get("events") or []) for r in recs)})
        print(run, build, "msgs", len(msgs), roles, "recs", len(recs),
              "events", sum(len(r.get("events") or []) for r in recs), builds)
    with open(os.path.join(OUT, "quelleninventar.json"), "w", encoding="utf-8") as fh:
        json.dump(inventory, fh, ensure_ascii=False, indent=1)


if __name__ == "__main__":
    main()
