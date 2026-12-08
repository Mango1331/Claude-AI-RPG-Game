#!/usr/bin/env python3
"""Zielkorpus Paket 1 (Fachplan §13.9/§13.10.3): import the original campaigns the corpus cases start from.

Reads the unchanged natural-run archives on `main` (testrun_10b/…/chat.jsonl.xz, chat-completions.jsonl.xz), keeps the
whole chat (the prefix is folded as recorded) and only the provider answers (without the recorded requests) of the corpus inputs and their follow-up
inputs, and writes one gzip JSON per campaign into tests/corpus/target/originals/. The archives stay as they are; the
sha256 of every source file is recorded beside the copy.

    python3 -I tools/corpus/import_originals.py <path of a main checkout>
"""
import gzip, hashlib, json, lzma, os, sys

HERE = os.path.dirname(os.path.abspath(__file__))
ENGINE = os.path.dirname(os.path.dirname(HERE))
CASES = os.path.join(ENGINE, 'tests', 'corpus', 'target', 'cases.json')
OUT = os.path.join(ENGINE, 'tests', 'corpus', 'target', 'originals')


def sha(path):
    with open(path, 'rb') as f:
        return hashlib.sha256(f.read()).hexdigest()


def main(main_checkout):
    manifest = json.load(open(CASES, encoding='utf-8'))
    runs = manifest['runs']
    wanted = {}
    for case in manifest['cases']:
        turns = wanted.setdefault(case['run'], set())
        turns.add(case['input'])
        if case.get('follow'):
            turns.add(case['follow'])
    os.makedirs(OUT, exist_ok=True)
    for run, turns in sorted(wanted.items()):
        src = os.path.join(main_checkout, runs[run]['archive'])
        chat_path, calls_path = os.path.join(src, 'chat.jsonl.xz'), os.path.join(src, 'chat-completions.jsonl.xz')
        chat = [json.loads(line) for line in lzma.open(chat_path, 'rt', encoding='utf-8') if line.strip()]
        calls = [json.loads(line) for line in lzma.open(calls_path, 'rt', encoding='utf-8') if line.strip()]
        # the replay feeds the recorded answers; the request a build sends is its own (measured, never read from here)
        kept = [{k: v for k, v in c.items() if k != 'request'} for c in calls if c.get('turn') in turns]
        doc = {
            'run': run,
            'archive': runs[run]['archive'],
            'sha256': {'chat.jsonl.xz': sha(chat_path), 'chat-completions.jsonl.xz': sha(calls_path)},
            'turns': sorted(turns),
            'chat': chat,
            'calls': kept,
        }
        target = os.path.join(OUT, f'{run}.json.gz')
        with gzip.open(target, 'wt', encoding='utf-8', compresslevel=9) as f:
            json.dump(doc, f, ensure_ascii=False, separators=(',', ':'))
        print(f'{run}: {len(chat)} messages, {len(kept)}/{len(calls)} calls, {os.path.getsize(target)} bytes')


if __name__ == '__main__':
    if len(sys.argv) != 2:
        sys.exit(__doc__)
    main(sys.argv[1])
