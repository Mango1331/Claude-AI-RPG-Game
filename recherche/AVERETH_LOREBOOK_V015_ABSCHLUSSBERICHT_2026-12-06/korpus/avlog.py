"""Readers for Avereth play archives (read-only).

- read_bytes_any(path): plain / .gz / .xz file, or 'archive.tar.xz::member' for a member of a tar archive.
- decode_log(raw): ST console log bytes -> str (UTF-16LE with BOM, or UTF-8); CRLF -> LF.
- parse_st_log(text): every 'Chat Completion request: {...}' / 'Chat Completion response: {...}' that SillyTavern's
  server printed with console.log (Node util.inspect format), parsed back into Python objects.
  Windows PowerShell logs carry UTF-8 bytes decoded as code page 850 ('ÔÇö' for an em dash); fix_mojibake undoes
  that per string (lossless: cp850 maps all 256 bytes).
- read_jsonl_requests(text): runner captures (chat-completions.jsonl / requests.jsonl).
"""
import gzip, io, json, lzma, re, tarfile

_TAR_CACHE = {}


def read_bytes_any(path):
    if '::' in path:
        arc, member = path.split('::', 1)
        if arc not in _TAR_CACHE:
            _TAR_CACHE.clear()
            _TAR_CACHE[arc] = tarfile.open(arc, 'r:xz')
        t = _TAR_CACHE[arc]
        return read_bytes_any_data(t.extractfile(member).read(), member)
    with open(path, 'rb') as f:
        return read_bytes_any_data(f.read(), path)


def read_bytes_any_data(b, name):
    if name.endswith('.gz') or b[:2] == b'\x1f\x8b':
        b = gzip.decompress(b)
    elif name.endswith('.xz') or b[:6] == b'\xfd7zXZ\x00':
        b = lzma.decompress(b)
    return b


def decode_log(raw):
    if raw[:2] == b'\xff\xfe':
        t = raw[2:].decode('utf-16-le', errors='replace')
    elif raw[:3] == b'\xef\xbb\xbf':
        t = raw[3:].decode('utf-8', errors='replace')
    else:
        t = raw.decode('utf-8', errors='replace')
    return t.replace('\r\n', '\n')


_MOJI = re.compile('[À-ÿ─-◿ƒ -¿]')


def fix_mojibake(s):
    """Undo 'UTF-8 read as cp850' for one string; unchanged when that is impossible."""
    if not s or not _MOJI.search(s):
        return s
    try:
        return s.encode('cp850').decode('utf-8')
    except (UnicodeEncodeError, UnicodeDecodeError):
        return s


class Trunc(str):
    """A string util.inspect cut at maxStringLength; .more = number of characters dropped."""
    more = 0


_ESC = {'n': '\n', 't': '\t', 'r': '\r', 'b': '\b', 'f': '\f', 'v': '\v', '0': '\0'}
_IDENT = re.compile(r'[A-Za-z_$][\w$]*')
_ATOM = re.compile(r'[^\s,\]\}]+')
_BRACKET = re.compile(r'\[(Object|Array|Function[^\]]*|Circular \*\d+|Getter|Setter|Getter/Setter|class [^\]]*)\]')
_MORE_ITEMS = re.compile(r'\.\.\. (\d+) more items?')
_MORE_CHARS = re.compile(r'\.\.\. (\d+) more characters?')


class InspectParser:
    def __init__(self, s, moji=False):
        self.s = s
        self.moji = moji

    def ws(self, i):
        s = self.s
        n = len(s)
        while i < n and s[i] in ' \t\n\r':
            i += 1
        return i

    def string(self, i):
        s = self.s
        q = s[i]
        i += 1
        out = []
        while True:
            c = s[i]
            if c == '\\':
                e = s[i + 1]
                if e in _ESC:
                    out.append(_ESC[e]); i += 2
                elif e == 'x':
                    out.append(chr(int(s[i + 2:i + 4], 16))); i += 4
                elif e == 'u':
                    if s[i + 2] == '{':
                        j = s.index('}', i)
                        out.append(chr(int(s[i + 3:j], 16))); i = j + 1
                    else:
                        out.append(chr(int(s[i + 2:i + 6], 16))); i += 6
                else:
                    out.append(e); i += 2
            elif c == q:
                i += 1
                break
            else:
                j = i
                while s[j] != q and s[j] != '\\':
                    j += 1
                out.append(s[i:j]); i = j
        txt = ''.join(out)
        try:  # lone surrogate pairs written as 😀
            txt = txt.encode('utf-16', 'surrogatepass').decode('utf-16')
        except UnicodeError:
            pass
        return txt, i

    def concat(self, i):
        parts = []
        while True:
            p, i = self.string(i)
            parts.append(p)
            j = self.ws(i)
            if j < len(self.s) and self.s[j] == '+':
                i = self.ws(j + 1)
                continue
            break
        txt = ''.join(parts)
        if self.moji:
            txt = fix_mojibake(txt)
        j = self.ws(i)
        m = _MORE_CHARS.match(self.s, j)
        if m:
            t = Trunc(txt); t.more = int(m.group(1))
            return t, m.end()
        return txt, i

    def value(self, i):
        s = self.s
        i = self.ws(i)
        if s.startswith('<ref *', i):
            i = self.ws(s.index('>', i) + 1)
        c = s[i]
        if c == '{':
            return self.obj(i)
        if c == '[':
            m = _BRACKET.match(s, i)
            if m:
                return '<' + m.group(1) + '>', m.end()
            if s.startswith('[Object: null prototype]', i):
                return self.value(i + len('[Object: null prototype]'))
            return self.arr(i)
        if c in '\'"`':
            return self.concat(i)
        m = _ATOM.match(s, i)
        a = m.group(0)
        v = {'undefined': None, 'null': None, 'true': True, 'false': False}.get(a, a)
        if isinstance(v, str):
            try:
                v = int(a)
            except ValueError:
                try:
                    v = float(a)
                except ValueError:
                    pass
        return v, m.end()

    def obj(self, i):
        s = self.s
        i += 1
        o = {}
        while True:
            i = self.ws(i)
            if s[i] == '}':
                return o, i + 1
            if s[i] in '\'"':
                k, i = self.string(i)
            else:
                m = _IDENT.match(s, i)
                if not m:  # e.g. Symbol(...) keys
                    m = re.compile(r'[^:]+').match(s, i)
                k, i = m.group(0), m.end()
            i = self.ws(i)
            assert s[i] == ':', (i, s[i:i + 80])
            v, i = self.value(i + 1)
            o[k] = v
            i = self.ws(i)
            if s[i] == ',':
                i += 1

    def arr(self, i):
        s = self.s
        i += 1
        a = []
        while True:
            i = self.ws(i)
            if s[i] == ']':
                return a, i + 1
            m = _MORE_ITEMS.match(s, i)
            if m:
                a.append({'__more_items__': int(m.group(1))}); i = m.end()
            else:
                v, i = self.value(i)
                a.append(v)
            i = self.ws(i)
            if s[i] == ',':
                i += 1


_HEAD = re.compile(r'^Chat Completion (request|response): (?=\{)', re.M)


def parse_st_log(text):
    """[{kind:'request'|'response', pos, obj}] in log order; unparsable blocks are reported with error."""
    moji = 'Ã\u0087' in text or 'ÔÇ' in text  # cp850 mojibake marker (em dash / quotes) in Windows logs
    p = InspectParser(text, moji=moji)
    out = []
    for m in _HEAD.finditer(text):
        try:
            o, end = p.obj(m.end())
            out.append({'kind': m.group(1), 'pos': m.start(), 'line': text.count('\n', 0, m.start()) + 1, 'obj': o})
        except Exception as e:  # noqa: BLE001
            out.append({'kind': m.group(1), 'pos': m.start(), 'line': text.count('\n', 0, m.start()) + 1, 'obj': None, 'error': repr(e)[:200]})
    return out, moji


def msg_text(content):
    """Chat-completion message content as text (string or list of parts)."""
    if isinstance(content, list):
        return ''.join(x.get('text', '') for x in content if isinstance(x, dict))
    return content if isinstance(content, str) else ''


NARRATOR_MARKERS = ('SANDBOX NARRATOR CONTRACT', 'AVERETH NARRATOR', '[AVERETH ENGINE')


def classify_request(messages):
    sys0 = msg_text(messages[0].get('content')) if messages else ''
    allt = '\n'.join(msg_text(m.get('content')) for m in messages)
    if sys0.startswith('You read one reply of a text RPG narrator'):
        return 'extract'
    if sys0.startswith('You are the command interpreter'):
        return 'plan'
    if any(k in allt for k in NARRATOR_MARKERS):
        return 'narrator'
    return 'other'


def requests_from_st_log(text):
    """Pairs every request with the next response that follows it (SillyTavern logs both for stream: false)."""
    blocks, moji = parse_st_log(text)
    reqs = []
    for b in blocks:
        if b['kind'] == 'request':
            o = b['obj'] or {}
            msgs = o.get('messages') or []
            reqs.append({'line': b['line'], 'error': b.get('error'), 'messages': msgs, 'model': o.get('model'),
                         'stream': o.get('stream'), 'role': classify_request(msgs), 'response': None})
        elif reqs and reqs[-1]['response'] is None and b['obj']:
            ch = (b['obj'].get('choices') or [{}])[0]
            reqs[-1]['response'] = msg_text((ch.get('message') or {}).get('content'))
    return reqs, moji


def requests_from_jsonl(text):
    """Runner captures: chat-completions.jsonl ({role, turn, request:{messages}, response}) or
    requests.jsonl ({kind, role, turn, body:{messages}})."""
    reqs = []
    for n, line in enumerate(text.splitlines(), 1):
        if not line.strip():
            continue
        d = json.loads(line)
        body = d.get('request') or d.get('body') or {}
        msgs = body.get('messages') or []
        if not msgs:
            continue
        resp = d.get('response')
        rtext = None
        if isinstance(resp, dict) and resp.get('choices'):
            rtext = msg_text((resp['choices'][0].get('message') or {}).get('content'))
        role = classify_request(msgs)
        reqs.append({'line': n, 'error': None, 'messages': msgs, 'model': body.get('model'), 'stream': body.get('stream'),
                     'role': role, 'runner_role': d.get('role'), 'runner_turn': d.get('turn'), 'repair': d.get('repair'),
                     'kind': d.get('kind'), 'response': rtext})
    return reqs
