# Proben zum Review der Wirtschafts-, Gegenstands- und Progressionsmechanik

Belege zum [Reviewbericht](../AVERETH_FABLE_REVIEW_WIRTSCHAFT_GEGENSTAENDE_PROGRESSION.md). Prüfgegenstand ist das Produkt `eddeb001` (Build 4.3.0-c.6.6.279 final).

## Ausführen

Jede Probe läuft ohne Netz gegen einen Checkout des Produkts und ändert dort nichts. Die Proben eines Unterordners importieren dessen `lib.mjs` und werden aus diesem Ordner gestartet:

```bash
git worktree add /pfad/produkt eddeb00179a233d5210861b2849f98423e79a076
export AVERETH_ENGINE=/pfad/produkt/avereth-engine
node p_nehmen_und_trinken.mjs
cd geld && node p01_half_silver.mjs
python3 -I natur/ablehnungen.py /pfad/zum/repo offer bid
```

Voraussetzung ist Node ab Version 20. Alle 46 Proben enden am festen Commit mit Exitcode 0.

## Ausgangszustände und Handeingriffe

- Die Zustände stammen aus Fixtures des Produkts unter `tests/v4/fixtures` (natürliche Läufe Batch 20 und Batch 26, User21, User22) oder aus einer neuen Kampagne über den Host-Pfad mit geskriptetem Planner und Extractor (`tests/v4/harness.js`, `tests/v4/patch8_lib.js`).
- Planner-Befehle und Extractor-Antworten sind gebaut. Die Proben zeigen, was die Engine mit einer solchen Meldung bucht, nicht wie oft ein Modell sie liefert.
- Handeingriffe in die Zustände:
  - `geld/`: Börsenstand gesetzt, `turn` zwischen zwei Nachrichten erhöht (wie die Produkttests); `p01` (Fall B) trägt eine Vorabzustimmung zum Verkauf ein, wie es der Produkttest `fix142` tut; `p08` setzt die Uhr 30 Tage vor; `p10` löscht `meta.private_quests`, um den Altpfad zu erreichen; `p11` setzt `last.outcome.c`.
  - `p_loot_rang.mjs`, `gegenstaende/p09_loot_rank.mjs`: Das Blatt der Person baut die Engine (`materialise`); der Tod und der Kampfdatensatz für `lootEvents` sind von Hand gesetzt.
  - `p_nehmen_und_trinken.mjs`: Alarics HP sind über ein `resource.changed` gesenkt.
  - `progression/p10_small.mjs`: Partyzugehörigkeit von Hand eingetragen.
  - `gegenstaende/p07_legacy_split.mjs`: Altpfad (Ruleset 1), nur zur Einordnung von S7.

## Zuordnung zu den Befunden

| Befund | Probe |
|---|---|
| B1 | `p_nehmen_und_trinken.mjs`, `progression/p05_stone_take_use.mjs`, `progression/p04_useof.mjs` |
| B2 | `geld/p01_half_silver.mjs` |
| B3 | `geld/p09_pay_whole_offer.mjs` |
| B4 | `geld/p04_sell_qty.mjs` |
| B5 | `geld/p02_partial_offer.mjs`, `geld/p03_advance_two.mjs`, `geld/p12_reprice_drops_lines.mjs`, `geld/p13_hud_partial.mjs` |
| B6 | `gegenstaende/p16_arrows.mjs` |
| B7 | `p_loot_rang.mjs`, `gegenstaende/p09_loot_rank.mjs`, `progression/p06_npc_growth.mjs` |
| B8 | `gegenstaende/p03_dead_holder.mjs` |
| B9, B11 | `progression/p03_learning.mjs` |
| B10 | `progression/p08_stuck_goal.mjs` |
| B12 | `progression/p02_assign_midfight.mjs` |
| B13, B15, U5 | `gegenstaende/p05_take_paths.mjs`, `gegenstaende/p05b_validate.mjs` |
| B14 | `gegenstaende/p02_loot_stacks.mjs`, `gegenstaende/p13_split_no_merge.mjs` |
| B16 | `geld/p05_lot_multiple.mjs` |
| U1 | `geld/p15_wage_vs_loot.mjs`, `geld/p07_overprotect_gift.mjs` |
| U2, U4 | `geld/p07_overprotect_gift.mjs`, `geld/p16_unproven_limit.mjs` |
| U3 | `geld/p06_overprotect_accept.mjs` |
| U6 | `gegenstaende/p12_gift_of_ware.mjs`, `geld/p08_offer_expiry.mjs` |
| U7 | `gegenstaende/p14_take_hud_vs_planner.mjs` |
| Getragene Ausrüstung geben und verkaufen | `gegenstaende/p15_worn_give_vs_drop.mjs` |
| `pc_inventory` in aufgezeichneten Läufen | `gegenstaende/p04_recorded_rejections.mjs`, `gegenstaende/p04b_context.mjs` |
| I1, D gegen E | `p_profil_pfade.mjs` |
| I2 | `geld/p11_member_trade.mjs` |
| I3, I5 | `gegenstaende/p10_name_rules.mjs` |
| I4 | `progression/p06_npc_growth.mjs` |
| I6 | `progression/p10_small.mjs` |
| S1 | `geld/p10_gift_legacy.mjs` |
| S7 | `gegenstaende/p07_legacy_split.mjs` |
| T6 | `geld/p17_absolute_value_fold.mjs` |
| T7 | `natur/ablehnungen.py` |
| Gegenproben (§3.6) | `geld/p14_accept_plus_pay.mjs`, `gegenstaende/p08_equip_cycle.mjs`, `gegenstaende/p17_stack_profile.mjs`, `progression/p01_fixture_xp.mjs`, `progression/p07_refute.mjs`, `progression/p09_class.mjs` |

## Herkunft

Die Proben in `geld/`, `gegenstaende/` und `progression/` stammen aus drei parallelen Teilprüfungen. Jede dort gemeldete Abweichung wurde vor der Aufnahme in den Bericht am festen Commit erneut ausgeführt und im Code nachgelesen. Die drei Proben im Hauptordner und `natur/ablehnungen.py` stammen aus der eigenen Prüfung des Berichtsautors.
