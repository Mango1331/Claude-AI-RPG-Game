#!/usr/bin/env python3
"""Forschung F: Markdown tables from the long-run measurement JSON files (langlauf_auswertung.sh output).
usage: python3 -I langlauf_tabellen.py <messdir> [<runs-dir with calls.jsonl>] > tabellen.md
"""
import sys, os, json, glob, re, statistics as st

def load(d):
    out = {}
    for f in glob.glob(os.path.join(d, '*.json')):
        m = re.match(r'(.+)_(\d+)_(messung|speicher|fold|hypothese)\.json$', os.path.basename(f))
        if not m: continue
        prof, n, kind = m.group(1), int(m.group(2)), m.group(3)
        out.setdefault((prof, n), {})[kind] = json.load(open(f, encoding='utf-8'))
    return out

def mb(b): return f"{b/1e6:.1f}"

def main(d, runs=None):
    data = load(d)
    keys = sorted(data, key=lambda k: (k[0], k[1]))
    print('| Profil | Nachr. | Chat MB | KB/Nachr. | Ereignisse | Zustand KB | RSS MB | Fold ms | historyKey ms | actionPrefix ms | Speicherung s | Laden ms | Swipe ms | Edit-Refold ms | Reload gleich |')
    print('|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|:-:|')
    for k in keys:
        m = data[k].get('messung'); s = data[k].get('speicher')
        if not m: continue
        print(f"| {k[0].split('_')[0]} | {m['messages']} | {mb(m['file_bytes'])} | {m['bytes_per_message']/1000:.1f} | {m['events']} | {m['state_bytes']/1000:.0f} | {m.get('memory',{}).get('rss_mb','–')} | {m['fold']['ms']} | {m['passes']['historyKey']} | {m['passes']['actionPrefix']} | {s['one_save_total_approx_ms']/1000:.2f} | {m['load']['total_ms']:.0f} | {m.get('swipe',{}).get('ms','–')} | {m['revision']['refold_prefix_ms']} | {'ja' if m['save']['reload_equal'] else '**nein**'} |" if s else '')
    print()
    print('| Profil | Nachr. | Planner-Nutzerteil Z. | Extractor-Nutzerteil Z. | Narrator-Engineblock Z. | Verlauf Z. | Extractor-Katalog Z. |')
    print('|---|---:|---:|---:|---:|---:|---:|')
    for k in keys:
        m = data[k].get('messung')
        if not m: continue
        p = (m.get('prompts_last_turns') or {}).get('plan', {}); x = (m.get('prompts_last_turns') or {}).get('extract', {})
        print(f"| {k[0].split('_')[0]} | {m['messages']} | {p.get('user_part_median') or '–'} | {x.get('user_part_median') or '–'} | {m['narrator']['engine_block_chars']} | {m['narrator']['history_chars']} | {m['catalog']['extractor_chars']} |")
    print()
    print('| Profil | Nachr. | Fold Produkt ms | V2 optimistisch ms | V3 Stützpunkt ms | geprüfte Grenzen | Abweichungen |')
    print('|---|---:|---:|---:|---:|---:|---:|')
    for k in keys:
        f = data[k].get('fold')
        if not f: continue
        ms = f['ms']
        print(f"| {k[0].split('_')[0]} | {f['messages']} | {ms['V0_product']} | {ms['V2_memo_optimistic']} | {ms['V3_resume_checkpoint']} | {f['boundaries_checked']} | {f['mismatches']} |")
    print()
    print('| Profil | Nachr. | Zustand KB gemessen | + hypothetisch KB | Eventlog KB | + hypothetisch KB | Fold + ms |')
    print('|---|---:|---:|---:|---:|---:|---:|')
    for k in keys:
        h = data[k].get('hypothese')
        if not h: continue
        print(f"| {k[0].split('_')[0]} | {h['messages']} | {h['measured']['state_bytes']/1000:.0f} | {h['hypothetical']['state_bytes']/1000:.0f} | {h['measured']['event_bytes']/1000:.0f} | {h['hypothetical']['event_bytes']/1000:.0f} | {h['hypothetical']['extra_fold_ms_est']} |")

if __name__ == '__main__':
    main(*sys.argv[1:])
