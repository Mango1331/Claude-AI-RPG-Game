from pathlib import Path
import hashlib, json
root = Path(__file__).resolve().parent
m = json.loads((root / "SOURCE_MANIFEST.json").read_text(encoding="utf-8"))
for s in m["sources"][:3]:
    b = (root / s["archive"]).read_bytes()
    assert len(b) == s["bytes"] and hashlib.sha256(b).hexdigest() == s["sha256"], s["archive"]
s = m["sources"][3]
parts = []
for i, h in enumerate(s["part_git_blobs"]):
    b = (root / "originals" / "st-log" / f"part-{i:02d}.bin").read_bytes()
    assert hashlib.sha1(b"blob " + str(len(b)).encode() + b"\0" + b).hexdigest() == h, i
    parts.append(b)
b = b"".join(parts)
assert len(b) == s["archive_bytes"] and hashlib.sha256(b).hexdigest() == s["archive_sha256"]
out = root / "ST_REDACTED_RECONSTRUCTED.txt"
with out.open("xb") as f:
    f.write(b)
print(out)
