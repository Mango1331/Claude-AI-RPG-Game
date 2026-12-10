# Leseauftrag Phase 3 (lange freie Kampagnen, im Mechanik-Naturtest „Phase 3“; im Architektur-Naturtest „Phase 2“) – gleiche Regeln wie Phase 1

Bewertet wird je Lauf nach `eval/RUBRIC.md` und `eval/WATCH.md`, Struktur wie `eval/X-D-31104.eval.json`
(Schlüssel `run`, `creation_turns`, `inputs`, `chains`, `product_abort`, `notes`), damit `harness/aggregate.py` sie liest.

Zusätzlich je Lauf ein Schlüssel `campaign` (lange Kampagne, §15/§16 des Auftrags):

| Feld | Inhalt |
|---|---|
| `end` | Endgrund aus run.json (`kind`, `why`) und eigene Einordnung: `turn_limit`, `natural_end`, `player_done`, `natural_death_chosen_risk`, `death_product_suspected`, `product_block`, `world_takeover_failed`, `transport`, `budget` |
| `inputs_played` | Zahl der Spielereingaben außerhalb der Charaktererschaffung |
| `quests` | `{accepted, completed, failed_or_open}` – tatsächlich in P-Ereignissen gebucht (Questannahme/-abgabe), mit Zug |
| `hunts` | `{attempted, completed}` – Jagd-/Suchaufträge, die mit Fund/Kill und Gutschrift endeten |
| `fights` | `{count, won, fled, lost}` |
| `npc_continuity` | `{established, returns, reused, duplicates, memory_gaps}` mit Belegzügen |
| `places` | `{distinct_visited, returns_to_known_place, travel_between_towns}` |
| `quality_halves` | mittlere Zugqualität erste Hälfte / zweite Hälfte der Eingaben |
| `playability_late` | kurzes Urteil: bleibt die Kampagne nach 40–80 Eingaben übersichtlich und spielbar? (1–2 Sätze, mit Beleg) |
| `class_play` | Mechanik-Naturtest: {class, combat_entries, combat_entries_ok, hud_share} und 1 Satz: spielt sich die Klasse so flüssig wie die anderen (Warrior/Rogue vs. Mage)? |
| `arrivals` | {goal, goal_area, other, halt, scene, block, stayed, lost_wish} aus den `travel`-Feldern |
| `payments` | {count, amount_ok, card_shown, card_confirmed, misbooked} aus den `payment`-Feldern |
| `restrictive_or_generous` | kurzes Urteil: ist die Engine zu restriktiv oder zu großzügig? (Belegzüge) |

`notes` höchstens 5 Punkte: auffällige Spielqualität (zusammenhängende Welt, glaubwürdige Erinnerung bekannter Personen,
natürliche Reisen, Improvisation, interessante freie Handlungsketten, dauerhafte Blockaden).
