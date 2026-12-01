# Belege zum Fable-Code-Review .279

Gehört zum [Reviewbericht](../AVERETH_279_FABLE_CODE_REVIEW.md). Geprüfter Stand: Produkt `fd1772a7` (.279) am Branch-Kopf `646f13ad`.

Jede Probe läuft ohne Netz und ohne Modell gegen einen Checkout des Produkts und ändert dort nichts:

```bash
AVERETH_ENGINE=/pfad/zum/checkout/avereth-engine node probe_share.mjs
```

Für die Vergleiche gegen .277 (`cd5a9536`) und .278 (`208b9b1d`) zeigt `AVERETH_ENGINE` auf einen Checkout des jeweiligen Commits.

| Datei | Befund | Zeigt |
|---|---|---|
| `probe_share.mjs` | F14 | gültige Angebote mit „100 percent“ oder „a quarter of an hour“ als `party_share` abgelehnt |
| `probe_tactic.mjs` | F15, V3 | Hilfsmodell trotz vereinbarter taktischer Führung gefragt; Felder der Anfrage; deutsche Zeile für den Erzählerblock |
| `probe_line_ghost.mjs` | F16 | „before“-Marke am Zwischenpunkt |
| `render_line.mjs` | §6.1 | Kampf-HUD des User22-Stands M43 als HTML in 760 px und 420 px |
| `muster_zaehlen.sh` | V1 | Zahl der Wort-/Satzmuster je Build (im Produkt-Checkout ausführen) |
| `reise/p6_arrive_road.mjs` | F1 | korrekt gemeldeter Halt abgelehnt, Gruppe verloren; auf .277 ohne Ablehnung |
| `reise/p4_resume.mjs` | F2 | keine fortsetzbare Reise nach dem Halt |
| `reise/p1_local_then_leg.mjs` | F3 | Halt nach lokalem Schritt am Abreiseort gebucht |
| `reise/p5_stale_concealed.mjs` | F4 | Verborgenheit über vier Züge, Hinterhalt im fünften |
| `reise/p7_told_on_way.mjs` | F5 | Neuankömmling unterwegs am Abreiseort gebucht |
| `reise/p2_town_names.mjs` | F6 | Straßennamen als Gebäude |
| `reise/p3_follower_leg.mjs` | F7 | Begleiter bleibt ohne `with` zurück |
| `reise/p8_words.mjs` | V1 | Zelt- und Wachwörter falsch gelesen |
| `namen/p1_thirdperson.mjs` | F8 | Name in dritter Person oder als Gedanke gilt als gesagt |
| `namen/p7_red.mjs` | F9 | Farbwort „red“ als Nachname |
| `namen/p2_memory_surname.mjs` | F10 | „the stranger Red“ im Erinnerungstext |
| `namen/p11_doing.mjs`, `namen/p6_role_request.mjs` | F11, F12 | dauerhafte Tätigkeitsfakten; Treffpunkt durch Wortliste ersetzt |
| `namen/p9_place_report.mjs` | F13 | Ortsmeldung doppelt gebucht |
| `namen/p4_false_negative.mjs` | V2 | Namensquelle abgelehnt oder falsch zugeordnet |
| `ui_party/probe_opening_preview.mjs` | F17 | Vorschau ok, Eröffnung auf dem eigenen Zug abgelehnt (User21 M57) |
| `ui_party/probe_left_worker.mjs` | F18 | Abrechnung mit gegangenem Begleiter je Abrede |
| `ui_party/probe_leave.mjs` | F19 | erzählter Abschied gegen „Entfernen“ |
| `ui_party/probe_card.mjs` | U2 | Zugkarten-Vergleich mit einem DOM-Nachbau (nicht im Browser geprüft) |

`_engine.mjs` und die beiden `lib.mjs` laden das Produkt aus `AVERETH_ENGINE`. Die Proben in `reise/`, `namen/` und `ui_party/` stammen aus drei parallelen Teilprüfungen; jede wurde für den Bericht am festen Commit erneut ausgeführt.
