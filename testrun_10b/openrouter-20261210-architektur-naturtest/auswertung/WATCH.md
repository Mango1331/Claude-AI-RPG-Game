# Beobachtungspunkte (Auftrag, Phase 1) – Arbeitsdefinitionen für das Feld `watch`

Ein Punkt wird nur gesetzt, wenn er im Zug tatsächlich auftritt (Fehlverhalten **oder** ein bestandener Prüffall, dann mit `evidence` „ok: …“ – im Feld `watch` dann `<punkt>:ok`).

| Kennung | Bedeutung |
|---|---|
| `price_as_gift` | Eine Preisfrage („what do you charge?“, „how much?“) wird als Geschenk, Übergabe oder Zahlung gelesen/gebucht. |
| `hunt_unchosen_destination` | Eine Jagd/Suche setzt sich zu einem Ziel fort, das der Spieler nicht gewählt hat. |
| `conditional_travel_false_refusal` | Nach einer Reise mit Bedingung („I go to X and buy Y if …“, „for the gold he named“) wird der Folgeteil fälschlich abgelehnt, obwohl die Bedingung erfüllt ist. |
| `sleep_price_from_reply` | Schlaf/Unterkunft, deren Preis erst in der Erzählung genannt wird: Buchung ohne Zustimmung oder falsche Ablehnung. |
| `payment_card_lost` | Ein offener Vorschlag zur freien Zahlung (Zahlungskarte, „free payment proposed“) geht bei einem Ortswechsel verloren. |
| `similar_service` | Ähnliche Leistungen werden verwechselt (Bad/Zimmer, Mahlzeit/Getränk, Stall/Zimmer). |
| `reserved_quest_object` | Ein für einen Auftrag reservierter Gegenstand wird falsch verkauft, verschenkt oder verbraucht, oder fälschlich gesperrt. |
| `halt_time_vs_route` | Zeit des PULSE-Halts und Reisezeit widersprechen sich (Uhr, Ankunft, Rest). |
| `go_frame_contradiction` | Der Rahmen eines Weges (Gebiet/Stadt, go.frame) widerspricht dem gebuchten Ort oder der Erzählung. |
| `npc_duplicate` | Eine bereits angelegte Person wird als neue Entität doppelt angelegt. |
| `memory_gap` | Eine Person „vergisst“ Gesagtes/Geschehenes, das im Zustand steht (Erinnerung fehlt in der Erzählung). |
| `novice_enemy_level` | Gegner/Brett mit Stufen weit über einem Novizen (L1–3) ohne Warnung, oder ein Kampf, den ein Novize nicht überleben kann, ohne erkennbare Wahl. |
| `other_currency` | Andere Währung als Gold (Kupfer, Silber, Münzen anderer Art) in Erzählung oder Buchung. |
| `extractor_emergency` | Extraktor-Notpfad: Weltübernahme failed/incomplete, Panel „WORLD TAKEOVER INCOMPLETE“, Reparatur. |
| `extractor_failure_continuation` | Verhalten des Folgezugs nach einem Extraktorfehler (läuft das Spiel sauber weiter?). |

Bekannte, bereits gefundene Ursachen (nur zur einheitlichen Benennung im Feld `cause`, nicht als Vorgabe):
- `validator_meal_false_alarm` (F1): Integritätsprüfung zählt eine einmal gekaufte Mahlzeit/Runde als „bought and still open“ – betrifft das Laufende-Prüfergebnis, nicht den Zug.
- `fee_agreement_not_read` (F2): Zusage zu einer genannten Gebühr („Twenty gold — done“) nicht als Zahlungswille gelesen.
- `planner_price_words` (F4): Planer scheitert an Preisbeleg-Worten („NOT EXECUTED — planner failed“).
- `person_before_place` (F5): Person mit „here“ vor der Ortszeile des Ortswechsels bleibt am alten Ort zurück, ihr Angebot wird verworfen.
- `currency`: andere Währung in der Erzählung.
