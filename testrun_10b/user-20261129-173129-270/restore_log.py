import hashlib, json, pathlib, sys
root = pathlib.Path(__file__).resolve().parent
m = json.loads((root / "SOURCE_MANIFEST.json").read_text(encoding="utf-8"))
for x in m["sources"][:-1]:
    b = (root / x["path"]).read_bytes()
    assert len(b) == x["bytes"] and hashlib.sha256(b).hexdigest() == x["sha256"], x["path"]
x = m["sources"][-1]
parts = []
for part in x["parts"]:
    b = (root / part["path"]).read_bytes()
    assert len(b) == part["bytes"]
    assert hashlib.sha1(b"blob " + str(len(b)).encode() + b"\0" + b).hexdigest() == part["git_blob"], part["path"]
    parts.append(b)
b = b"".join(parts)
assert len(b) == x["archived_bytes"] and hashlib.sha256(b).hexdigest() == x["archived_sha256"]
pathlib.Path(sys.argv[1]).write_bytes(b)
print("Verified sources and reconstructed redacted log:", len(b), "bytes")
