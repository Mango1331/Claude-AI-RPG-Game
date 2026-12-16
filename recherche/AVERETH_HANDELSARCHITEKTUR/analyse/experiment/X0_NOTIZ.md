# X0 · Stufe 0 (owner/goods) auf .301 — Notiz

Stand 2026-12-16, Worktree experiment/trade-architecture:avereth-engine, Branch experiment/trade-architecture, Basis c5ba68ec (.301).

## Patch (Portierung von design/probe_V2/v2_probe.patch, .300 → .301)
- src/v4/domain.js: object.created → owner = holder.entity (falls kein owner gesetzt); object.moved an eine Entität,
  die kein Gruppenmitglied ist → owner = Empfänger; an einen Ort gelegt → owner unverändert; Teilstapel erbt. Kein Eventfeld.
- src/v4/commands.js: TAKE-Wächter nach dem wareOnSale-Wächter: o.owner ≠ pc (und kein Leichnam) → refused 'owned'.
- src/v4/items.js: goodsWhy liest o.goods zuerst (Skalar oder Array; Abweichung von V2: V2 nur Skalar).

## Entscheidung TAKE-Wächter: V2 (harte Ablehnung) statt V4 (REQUESTS)
Probe: exp/x0/take_guard_probe.test.mjs (ENG=<engine>), Kopie mit V4-Variante unter exp/x0/eng_v4guard.
Fall B03 (verkaufte Pfeife, vom Käufer ins Regal gelegt, dann TAKE; Erzähler gut = behält, F3 = gibt zurück, mit taken:true):

| Variante | TAKE | Erzähler gut | Erzähler F3 (Rückgabe, taken:true) |
|---|---|---|---|
| V2 | refused 'owned' | Regal, Gold 88/88 | abgelehnt pc_inventory, Regal, Gold 88/88 |
| V4 | pending 'awaiting handover' (REQUESTS, receive) | Regal, Gold 88/88 | abgelehnt pc_inventory „what lies here becomes his only by his own take of it“, Regal, 88/88 |

Befund: Auf .301 kann die V4-Anfrage für eine *liegende* fremde Sache nie vollzogen werden: der REQUESTS-Pfad setzt
keine takeNames, world.js:5130 verwirft jede Übergabe vom Ort an den PC vor dem receipts-Abgleich (auch die
V4-Erweiterung des receipts-Filters wird nicht erreicht). Die REQUESTS-Zeile lädt den Erzähler also zu einer Übergabe
ein, die die Engine nie bucht → systematische D (Prosa ≠ Buch) im *guten* Fall der Zustimmung. Behebung bräuchte weitere
world.js-Änderungen und einen zweiten Buchungszeitpunkt nach der Erzählung (gegen synthese §2.1 Nr. 3).
Beide Varianten verhindern die Gratisrücknahme (kein P). Die Zielarchitektur macht aus TAKE fremder Ware eine Quote
(cause owned, Preis, Buchung vor der Erzählung) — das leistet v5x/owner.js takeGuard. Für Stufe 0 genügt die ehrliche
Ablehnung. Daher V2.

## Volllauf
node tools/test_profile.mjs current --json > out/x0_stage0.json → 5051/5070, 19 Fehler, Fehlermenge identisch mit der
Baseline (0 neu, 0 weggefallen). X0-Erfolg (Kriterium: keine neuen Fehler). Kein Schalter nötig.

## Achtung test_profile
tools/test_profile.mjs wirft „Test ohne Profil“ für jede *.test.js ohne Klasse; tests/unit/test_profiles.test.js prüft
dasselbe. tests/v5x/*.test.js bräche `npm test` ganz (Abbruch, nicht nur Fehler). Daher braucht der Prototyp-Commit eine
Klasse für tests/v5x (eigene Klasse 'experiment', eigenes Profil 'v5x', zusätzlich in all/deep; current unverändert).
