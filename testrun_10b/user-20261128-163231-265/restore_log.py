"""Verify the archived User18 sources: .265 final state (originals/) and the .266 continuation (originals_266/).
--restore writes the redacted UTF-16 logs to a temp dir.
The private unredacted log hash is provenance only; earlier ST logs are byte prefixes of the private original."""
import gzip, hashlib, json, pathlib, sys, tempfile
root = pathlib.Path(__file__).resolve().parent
files = [f for name in ("source_checksums.json", "source_checksums_266.json")
         for f in json.loads((root / name).read_text(encoding="utf-8"))["files"]]
for f in files:
    data = (root / f["path"]).read_bytes()
    assert len(data) == f["bytes"] and hashlib.sha256(data).hexdigest() == f["sha256"], f["path"]
    raw = gzip.decompress(data)
    assert len(raw) == f["uncompressed_bytes"] and hashlib.sha256(raw).hexdigest() == f["uncompressed_sha256"], f["path"]
    if "original_sha256" in f: assert hashlib.sha256(raw).hexdigest() == f["original_sha256"], f["path"]
    if f["path"].endswith("st-log.txt.gz"):
        assert raw.startswith(b"\xff\xfe")
        if "--restore" in sys.argv:
            dest = pathlib.Path(tempfile.mkdtemp(prefix="avereth-user18-")) / f["path"].replace("/", "_").removesuffix(".gz")
            dest.write_bytes(raw); print("Restored redacted log:", dest)
    print("PASS", f["path"])
