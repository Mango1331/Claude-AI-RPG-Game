#!/usr/bin/env python3
"""Forschung F: parse a SillyTavern console log (util.inspect dump of 'Chat Completion request/response')
into JSON, without evaluating anything. Handles UTF-16/UTF-8 logs and repairs the cp850 mojibake of the
Windows console (e.g. 'ÔÇö' -> '—'). Output: list of calls {req:{...}, resp:{...}|None, role}.

usage: python3 -I st_log_parse.py <st_log.txt> <out.json>
"""
import sys, json, re

def read_text(path):
    raw = open(path, 'rb').read()
    if raw[:2] in (b'\xff\xfe', b'\xfe\xff'):
        return raw.decode('utf-16')
    try:
        return raw.decode('utf-8')
    except UnicodeDecodeError:
        return raw.decode('latin-1')

def demojibake(s):
    if not any(ord(c) > 127 for c in s):
        return s
    try:
        return s.encode('cp850').decode('utf-8')
    except (UnicodeEncodeError, UnicodeDecodeError):
        # mixed content: repair piecewise per run of non-ascii chars
        out, buf = [], []
        def flush():
            if buf:
                chunk = ''.join(buf)
                try:
                    out.append(chunk.encode('cp850').decode('utf-8'))
                except (UnicodeEncodeError, UnicodeDecodeError):
                    out.append(chunk)
                buf.clear()
        for c in s:
            if ord(c) > 127:
                buf.append(c)
            else:
                flush(); out.append(c)
        flush()
        return ''.join(out)

ESC = {'n': '\n', 't': '\t', 'r': '\r', 'b': '\b', 'f': '\f', 'v': '\v', '0': '\0', "'": "'", '"': '"', '\\': '\\', '`': '`', '$': '$'}

class P:
    def __init__(self, s):
        self.s, self.i = s, 0
    def ws(self):
        s = self.s
        while self.i < len(s) and s[self.i] in ' \t\r\n':
            self.i += 1
    def peek(self):
        self.ws(); return self.s[self.i] if self.i < len(self.s) else ''
    def string(self):
        q = self.s[self.i]; self.i += 1; out = []
        s = self.s
        while True:
            c = s[self.i]
            if c == '\\':
                n = s[self.i + 1]
                if n == 'u':
                    if s[self.i + 2] == '{':
                        j = s.index('}', self.i); out.append(chr(int(s[self.i + 3:j], 16))); self.i = j + 1; continue
                    out.append(chr(int(s[self.i + 2:self.i + 6], 16))); self.i += 6; continue
                if n == 'x':
                    out.append(chr(int(s[self.i + 2:self.i + 4], 16))); self.i += 4; continue
                out.append(ESC.get(n, n)); self.i += 2; continue
            if c == q:
                self.i += 1; break
            out.append(c); self.i += 1
        return ''.join(out)
    def value(self):
        c = self.peek()
        if c == '{': return self.obj()
        if c == '[': return self.arr()
        if c in '\'"`':
            parts = [self.string()]
            while self.peek() == '+':
                self.i += 1; self.ws(); parts.append(self.string())
            return demojibake(''.join(parts))
        m = re.compile(r'-?\d+(\.\d+)?([eE][-+]?\d+)?').match(self.s, self.i)
        if m:
            self.i = m.end(); t = m.group(0)
            return float(t) if ('.' in t or 'e' in t or 'E' in t) else int(t)
        m = re.compile(r'[A-Za-z_$][\w$]*').match(self.s, self.i)
        if m:
            self.i = m.end(); w = m.group(0)
            return {'true': True, 'false': False, 'null': None, 'undefined': None}.get(w, '<' + w + '>')
        if self.s.startswith('...', self.i):  # "... N more items"
            j = self.s.index('\n', self.i); self.i = j; return '<more>'
        raise ValueError('unexpected %r at %d' % (self.s[self.i:self.i + 40], self.i))
    def obj(self):
        self.i += 1; o = {}
        while True:
            c = self.peek()
            if c == '}': self.i += 1; return o
            if c in '\'"': k = self.string()
            else:
                m = re.compile(r'[A-Za-z_$][\w$]*').match(self.s, self.i)
                if not m: raise ValueError('key at %d: %r' % (self.i, self.s[self.i:self.i + 40]))
                k = m.group(0); self.i = m.end()
            self.ws(); assert self.s[self.i] == ':', self.s[self.i:self.i + 30]; self.i += 1
            o[k] = self.value()
            if self.peek() == ',': self.i += 1
    def arr(self):
        self.i += 1; a = []
        while True:
            c = self.peek()
            if c == ']': self.i += 1; return a
            a.append(self.value())
            if self.peek() == ',': self.i += 1

def blocks(text):
    out = []
    for m in re.finditer(r'^Chat Completion (request|response): \{', text, re.M):
        start = m.end() - 1
        end = text.find('\n}', start)
        body = text[start:end + 2]
        try:
            val = P(body).value()
        except Exception as e:
            val = {'_parse_error': str(e)[:200]}
        line = text.count('\n', 0, m.start()) + 1
        out.append((m.group(1), line, val))
    return out

def role_of(req):
    msgs = req.get('messages') or []
    sysmsg = next((m.get('content') for m in msgs if isinstance(m, dict) and m.get('role') == 'system'), '') or ''
    first = (msgs[0].get('content') if msgs and isinstance(msgs[0], dict) else '') or ''
    head = sysmsg[:300] + ' ' + first[:300]
    if 'AVERETH NARRATOR' in head: return 'narrator'
    if 'You read one reply of a text RPG narrator' in head: return 'extractor'
    if 'FACT REPORT REQUEST' in head or 'COMBAT ATTACKERS REQUEST' in head or 'PLACE REQUEST' in head: return 'extractor_recovery'
    return 'other'

def main(src, dst):
    text = read_text(src)
    calls, pending = [], []
    for kind, line, val in blocks(text):
        if kind == 'request':
            calls.append({'line': line, 'req': val, 'resp': None, 'role': role_of(val)})
        else:
            # attach to the latest request without a response (ST logs are sequential per request)
            for c in reversed(calls):
                if c['resp'] is None:
                    c['resp'] = val; c['resp_line'] = line; break
    json.dump(calls, open(dst, 'w', encoding='utf-8'), ensure_ascii=False)
    print(len(calls), 'requests;', sum(1 for c in calls if c['resp']), 'with response')

if __name__ == '__main__':
    main(sys.argv[1], sys.argv[2])
