"""Aufruf: python -I brett_band.py <main-Checkout> <Ausgabe.json>. Schreibt die zwei Brettantworten zu M11 und den
Text der Reparaturanfrage aus dem archivierten ST-Log in eine JSON-Datei (für brett_probe.mjs)."""
import gzip, json, pathlib, runpy, sys
root = pathlib.Path(sys.argv[1]); run = pathlib.Path(__file__).resolve().parents[1]
parser = runpy.run_path(str(next(root.glob('recherche/AVERETH_277_FORSCHUNG_F*/werkzeuge/st_log_parse.py'))))
text = gzip.decompress((run / 'originals' / 'st_log_01.txt.gz').read_bytes()).decode('utf-16')
blocks = list(parser['blocks'](text)); out = {}; boards = []
for j in range(0, len(blocks), 2):
    (_, _, q), (_, _, res) = blocks[j], blocks[j + 1]
    if 'official contracts' in q['messages'][0]['content'][:140]:
        boards.append(res['choices'][0]['message']['content'])
        if len(q['messages']) > 2: out['req2'] = q['messages'][-1]['content']
assert len(boards) == 2
out['board1'], out['board2'] = boards
pathlib.Path(sys.argv[2]).write_text(json.dumps(out))
print('Brettantworten:', len(boards))
