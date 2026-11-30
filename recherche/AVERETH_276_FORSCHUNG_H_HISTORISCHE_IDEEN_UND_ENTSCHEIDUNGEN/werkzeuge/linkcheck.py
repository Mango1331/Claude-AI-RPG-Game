#!/usr/bin/env python3
"""Offline-Linkcheck fuer das Ideengedaechtnis (Forschung H).

Prueft in den angegebenen Markdown-Dateien:
  * GitHub-Blob/Tree/Commit-Links auf dieses Repository: existiert der Commit lokal, die Datei
    im Commit und (falls angegeben) die Ueberschrift fuer den Anker?
  * relative Links: existiert die Datei im Arbeitsstand, der Anker als Ueberschrift?
Keine Netzwerkzugriffe; benoetigt einen vollstaendigen (unshallow) Git-Klon.
Aufruf: python3 linkcheck.py <repo> <datei.md> [...]
"""
import re
import subprocess
import sys
import unicodedata
from pathlib import Path
from urllib.parse import unquote

REPO_RE = re.compile(r"https://github\.com/Mango1331/Claude-AI-RPG-Game/(blob|tree|commit)/([0-9a-f]{7,40})(?:/([^)#\s]*))?(?:#([^)\s]*))?", re.I)
MDLINK_RE = re.compile(r"\]\(([^)\s]+)\)")


def git(repo, *args):
    r = subprocess.run(["git", "-C", repo, *args], capture_output=True, text=True)
    return r.returncode, r.stdout


def slug(heading):
    """GitHub-Ankerbildung (vereinfacht): klein, Satz-/Sonderzeichen entfernen, Leerzeichen -> '-'."""
    h = heading.strip().lower()
    h = re.sub(r"<[^>]+>", "", h)
    out = []
    for ch in h:
        cat = unicodedata.category(ch)
        if ch in " -_":
            out.append("-" if ch == " " else ch)
        elif cat[0] in "LN":
            out.append(ch)
    return "".join(out)


def anchors(text):
    seen = {}
    result = set()
    for line in text.splitlines():
        m = re.match(r"^#{1,6}\s+(.*)$", line)
        if not m:
            for a in re.findall(r'<a name="([^"]+)"', line):
                result.add(a)
            continue
        s = slug(re.sub(r"\[([^\]]*)\]\([^)]*\)", r"\1", m.group(1)).replace("`", "").replace("*", ""))
        n = seen.get(s, 0)
        result.add(s if n == 0 else f"{s}-{n}")
        seen[s] = n + 1
    for a in re.findall(r'<a name="([^"]+)"', text):
        result.add(a)
    return result


def main():
    repo = sys.argv[1]
    files = sys.argv[2:]
    rows = []
    for f in files:
        p = Path(repo) / f
        text = p.read_text(encoding="utf-8")
        # Codebloecke und Inline-Code sind keine Links (zitierte Markdown-Quelltexte)
        text = re.sub(r"```.*?```", "", text, flags=re.S)
        text = re.sub(r"`[^`\n]*`", "", text)
        for m in MDLINK_RE.finditer(text):
            url = m.group(1)
            gm = REPO_RE.match(url)
            if gm:
                kind, sha, path, anchor = gm.groups()
                code, full = git(repo, "rev-parse", "--verify", "--quiet", f"{sha}^{{commit}}")
                if code:
                    rows.append((f, url, "COMMIT_FEHLT"))
                    continue
                if kind == "commit" or not path:
                    rows.append((f, url, "OK"))
                    continue
                path = unquote(path).rstrip("/")
                if kind == "tree":
                    code, _ = git(repo, "cat-file", "-e", f"{sha}:{path}")
                    rows.append((f, url, "OK" if code == 0 else "PFAD_FEHLT"))
                    continue
                code, content = git(repo, "show", f"{sha}:{path}")
                if code:
                    rows.append((f, url, "DATEI_FEHLT_IM_COMMIT"))
                    continue
                if anchor and unquote(anchor).lower() not in anchors(content):
                    rows.append((f, url, "ANKER_FEHLT"))
                else:
                    rows.append((f, url, "OK"))
                continue
            if re.match(r"^(https?:|mailto:)", url):
                continue
            target, _, anchor = url.partition("#")
            tp = (p.parent / unquote(target)).resolve() if target else p.resolve()
            if not tp.exists():
                rows.append((f, url, "REL_DATEI_FEHLT"))
                continue
            if anchor and tp.is_file() and tp.suffix == ".md":
                if unquote(anchor).lower() not in anchors(tp.read_text(encoding="utf-8")):
                    rows.append((f, url, "REL_ANKER_FEHLT"))
                    continue
            rows.append((f, url, "OK"))
    bad = [r for r in rows if r[2] != "OK"]
    print(f"Links geprueft: {len(rows)}, auffaellig: {len(bad)}")
    for f, url, status in bad:
        print(f"{status}\t{f}\t{url}")


if __name__ == "__main__":
    main()
