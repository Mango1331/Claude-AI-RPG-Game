"""User18 .266 continuation: map the 69 physical ST-log requests/answers (log ST_2026-11-28_20-30-27) to chat messages
from the re-extracted M28 on. Order per message: plan, narration, extraction [repair]. Narrations are checked
text-identical, plan/extract prompt tokens against the stored records. Writes answers.json and requests.json (prompts)."""
import json, re, sys
from pathlib import Path
chat = [json.loads(l) for l in Path(sys.argv[1]).read_text(encoding="utf-8").splitlines()][1:]
log = Path(sys.argv[2]).read_bytes().decode("utf-16")
out = Path(sys.argv[3]); out.mkdir(exist_ok=True)
blocks = [b.split("Chat Completion response:", 1) for b in log.split("Chat Completion request:")[1:]]
def unquote(t):
    def esc(m):
        c = m[0][1:]
        if c[0] in "ux": return chr(int(c[1:], 16))
        return {"n": "\n", "r": "\r", "t": "\t", "b": "\b", "f": "\f", "v": "\v", "0": "\0"}.get(c, c)
    return re.sub(r"\\(?:u[\da-fA-F]{4}|x[\da-fA-F]{2}|.)", esc, t[1:-1], flags=re.S)
def fix(v):
    for enc in ("cp850", "cp437"):
        try: return v.encode(enc).decode("utf-8")
        except UnicodeError: pass
    return v
def text(r):
    m = re.search(r"^        content: (.+?)\r?\n      \}", r, re.M | re.S) or re.search(r"message: \{ role: 'assistant', content: (.*?) \},", r)
    return fix("".join(unquote(p) for p in re.split(r" \+\r?\n\s*", m[1])))
it = iter(blocks); answers = {}; requests = {}; n = 0
for i, m in enumerate(chat):
    if i < 28: continue
    rec = m.get("extra", {}).get("avereth", {}) or {}
    order = []
    for role in ("plan", "board"):
        for c in (rec.get(role) or {}).get("llm") or []: order.append((role, c))
    for c in ([rec["party_call"]] if rec.get("party_call") else []) + (rec.get("party_calls") or []): order.append(("party_decision", c))
    if not m["is_user"] and isinstance(rec.get("narration"), dict): order.append(("narration", {}))
    for c in (rec.get("extraction") or {}).get("llm") or []: order.append(("extraction", c))
    for role, c in order:
        req, resp = next(it); n += 1
        t = text(resp)
        requests.setdefault(i, []).append({"purpose": c.get("purpose") or role, "request": fix(req)})
        if role == "narration": assert t.strip() == m["mes"].strip(), i; continue
        if c.get("prompt"): assert int(re.search(r"prompt_tokens: (\d+)", resp)[1]) == c["prompt"], (i, role)
        answers.setdefault(i, []).append({"purpose": c.get("purpose") or role, "content": t})
assert next(it, None) is None
(out / "answers.json").write_text(json.dumps({"answers": answers, "physical": n}))
(out / "requests.json").write_text(json.dumps(requests))
print("physical", n)
