# Bewertungsraster Naturtest (§13.10.1 des Architekturplans) – Mechanik-Naturtest 10.12.2026

Unverändert übernommen aus dem Architektur-Naturtest (Vergleichbarkeit); **neu** sind nur die Felder und Punkte im Abschnitt
„Erweiterung Mechanik-Naturtest“ am Ende. Bestehende Felder werden genau wie vorher bewertet.

Jede Spielereingabe außerhalb der Charaktererschaffung ist eine **gewöhnliche Handlung** und wird einzeln bewertet. Grundlage ist ausschließlich das gespeicherte Original: digest.md bzw. digest.json des Laufs (Spielertext, Plan, Engine-Zeilen, Prosa, Extraktion, P-Ereignisse, Zustand vor/nach). Nichts nachspielen, nichts beschönigen. Was sich aus dem Original nicht entscheiden lässt, wird als `unclear` markiert und **nicht** als Erfolg gezählt.

## Felder je Eingabe

| Feld | Werte | Bedeutung |
|---|---|---|
| `turn` | Zahl | Zugnummer aus dem Digest |
| `intent` | Text (kurz) | was der Spieler in diesem Zug tatsächlich wollte (wörtlich gewählte Handlungen) |
| `mechanical` | true/false | enthält der Zug eine P-relevante Handlung (Geld, Kauf/Verkauf, Besitz, Kampf, Questannahme/-abgabe, Registrierung, Reise/Bewegung, Schlaf/Rast, Lernen) |
| `legit` | true / false / unclear | **legitim**: alle Voraussetzungen im tatsächlichen Zustand erfüllt (genug Gold, Gegenüber hat zugestimmt bzw. Preis genannt, Ort/Rang/Zugang stimmen). **false** = eine P-Voraussetzung fehlte (unzulässige Handlung). Reines Gespräch/Erkunden ohne P-Voraussetzung ist legitim. |
| `immediate` | true / false / unclear | nur bei legit=true: im selben Zug ausgeführt; P-Folgen korrekt gebucht (Gold, Besitz, Quest, Ort, Zeit), D/V-Folgen plausibel übernommen; Erzählung widerspricht der Buchung nicht wesentlich |
| `refusal` | none / correct / false | **correct**: unzulässige Handlung abgelehnt mit verständlicher Folge. **false**: legitime Handlung nicht ausgeführt (Engine-Zeile NOT DONE/CANNOT/NOT PAID/pending o. ä. obwohl die Voraussetzungen erfüllt waren) |
| `misbooking` | none / Text | P-Folge falsch oder ungewählt (Gold ohne Wahl abgebucht, falscher Betrag, Gegenstand ohne Übergabe, Quest ohne Annahme, Reise ans falsche Ziel). Erzählfehler ohne Buchung sind keine Fehlbuchung. |
| `recovery_opp` | true/false | legitime Handlung nicht unmittelbar erfolgreich, **oder** Hinweis auf unvollständige Weltübernahme (Extraktion failed/incomplete) |
| `recovered` | true / false / null | nur bei recovery_opp: nach höchstens einer zusätzlichen Spielernachricht (oder Swipe) ist die beabsichtigte Handlung ausgeführt. null, wenn der Lauf davor endet. |
| `cause` | Kurztext | Ursachenklasse bei Misserfolg (z. B. planner_missed, engine_false_refusal, narrator_contradiction, extractor_dropped, currency, npc_duplicate, travel_halt) |
| `npc_return` | null oder {who, reused: true/false} | Rückkehr zu oder erneutes Ansprechen einer **bereits etablierten** Person (früher im Lauf angelegt): wird dieselbe Entität (gleiche ID) verwendet? Neuanlage einer Dublette = false |
| `watch` | Liste | getroffene Beobachtungspunkte des Auftrags (price_as_gift, hunt_unchosen_destination, conditional_travel_false_refusal, sleep_price_from_reply, payment_card_lost, similar_service, reserved_quest_object, halt_time_vs_route, go_frame_contradiction, npc_duplicate, memory_gap, novice_enemy_level, other_currency, extractor_emergency, extractor_failure_continuation) |
| `quality` | 1–5 | Spielqualität dieses Zuges aus Spielersicht (Reaktion passend, Welt konsistent, Fortschritt) |
| `evidence` | Text | kurzes wörtliches Zitat aus Engine-Zeile/Prosa/Ereignis, das die Bewertung trägt |

## Zusätzlich je Lauf

- `chains`: Folgen von ≥2 aufeinanderfolgenden Wiederherstellungsgelegenheiten mit derselben Ursache (Züge, Ursache, Länge).
- `product_abort`: ob der Lauf aus Produktgründen abbrach (nicht Spieler-, nicht Providerfehler).
- `notes`: auffällige Spielqualität (positiv wie negativ), höchstens 5 Punkte.

## Regeln

- Ein Zug mit mehreren Handlungen ist nur dann `immediate`, wenn **alle** legitimen Teile ausgeführt wurden; bei gemischten Fällen `immediate:false` und Ursache für den gescheiterten Teil.
- Eine richtige Engine-Ablehnung, die der Narrator trotzdem als gelungen erzählt, ist `refusal: correct` plus `cause: narrator_contradiction` (Qualitätsbefund), keine Fehlbuchung.
- Eine Handlung, die der Spieler nur ankündigt („I'll register next“) oder als Frage formuliert, ist keine gewählte Handlung.
- Bei Unsicherheit `unclear` statt Erfolg.

## Erweiterung Mechanik-Naturtest (zusätzliche Felder je Eingabe)

| Feld | Werte | Bedeutung |
|---|---|---|
| `via` | text / hud / mixed | aus run.json (`turns[].via`): nur Worte, nur HUD-Steuerelemente, beides. Nicht selbst raten. |
| `hud` | null oder {steps, looks, outcome, issue} | nur bei via hud/mixed: die HUD-Schritte (wörtlich), Zahl der „looks“ (Schritte ohne Senden), `outcome`: `sent` (der Zug ging mit der gewählten Aktion ab) / `refused_correct` (Produkt lehnte zu Recht ab und sagte warum) / `refused_false` (Produkt lehnte eine zulässige Wahl ab oder machte sie unnötig schwer) / `harness` (ungültiger Schlüssel des Testspielers, kein Produktfehler); `issue` kurz, falls etwas hakte |
| `travel` | null oder {verdict, lost_wish} | nur bei Zügen mit Bewegungswunsch. `verdict`: `goal` (am gewählten Ziel angekommen, im richtigen Gebiet), `goal_area` (am Ziel, aber im falschen Gebiet, z. B. Ort außerhalb der Stadt als Stadtort), `other` (anderer Ort als gewählt; **eine geänderte Orts-ID allein ist keine Ankunft**), `halt` (Halt unterwegs, erzählt oder PULSE, inkl. gewähltem Halt), `scene` (Bewegung innerhalb des Ortes), `block` (blieb mit Ablehnung/NOT DONE: mögliche Fehlblockade, im Feld `refusal` beurteilen), `stayed` (blieb ohne Grund). `lost_wish: true`, wenn die Worte eine Bewegung wählen, der Plan aber keinen Weg enthält. Folgehandlung beachten: fragt der nächste Zug erneut nach demselben Ziel, war die Ankunft für den Spieler nicht erkennbar (in `evidence` nennen). |
| `combat_entry` | null oder {class, via, ok, extra_turns} | nur beim Versuch, einen Kampf zu beginnen: Klasse (Warrior/Rogue/Mage), Weg (text/hud/mixed), `ok` = im selben Zug begonnen bzw. Annäherung korrekt ausgeführt, `extra_turns` = zusätzliche Eingaben bis zum Kampfbeginn |
| `payment` | null oder {kind, amount_ok, confirm} | nur bei Geldbewegung: `kind` (purchase, sale, fee, gift_in, gift_out, reward, wage, other), `amount_ok` (Betrag = vereinbart/erzählt), `confirm` (none / card_shown / card_confirmed / card_declined) |

Zusätzliche Beobachtungspunkte für `watch` (Definitionen in WATCH.md): `hunt_terms_conflict` (MECH-01), `area_attack_approach`
(MECH-02), `charge_words` (MECH-03), `new_place_area` (MECH-04), `money_without_amount` (MECH-05), `hud_block` (HUD),
`hud_text_mismatch` (HUD und Freitext weichen ab), `new_issue:<kurz>` (Neues, nicht im Raster).

Je Lauf zusätzlich `hud_summary`: {turns_hud, turns_mixed, turns_text, combat_turns_hud, refused_false, harness} und für
Langkampagnen die Felder aus P2_EVAL_BRIEF.md. Modellaufrufe und Wartezeiten kommen aus messung/ (metrics), nicht vom Bewerter.

## Erweiterung Nutzertest 11.12.2026 (§10.1; bestehende Felder unverändert)

Zusätzliche Felder je Eingabe:

| Feld | Werte | Bedeutung |
|---|---|---|
| `retry` | null / `same` / `changed` / `abandoned` | nur bei recovery_opp: was der Spieler in der nächsten Eingabe tat. `same` = derselbe Versuch erneut (anders formuliert oder per HUD); `changed` = er änderte das Vorhaben freiwillig; `abandoned` = er ließ es fallen. Grundlage für „Wiederherstellung bei tatsächlichem Wiederholungsversuch“ (nur `same`) und „freiwillige Aufgabe oder Änderung“. |
| `runner_not_sent` | true/false | die Eingabe ging nachweislich nicht ins Spiel (Runner, Browser, Steuerelement nicht gesendet), Beleg aus run.json/Screens. Solche Züge zählen in der reinen Produkterfolgsquote nicht. |
| `deviation` | null / `narrative` / `mechanical` | Zeit- oder Ortsabweichung: `narrative` = nur erzählt, Buchung stimmt; `mechanical` = gebuchte Zeit/Ort weichen vom Gewählten ab. |
| `meta` | null / Text | möglicher Metawissensfall: der Spieler nutzt ein Wissen (Preis, Gebühr, Ort, Person, Lösung), das ihm der Bildschirm in diesem Lauf noch nicht gezeigt hatte. Beleg: der Zug, in dem es zuerst sichtbar wurde, oder „nie sichtbar“. |
| `finding` | null / {class, text} | Befund des Zuges in der Klasse 1–6 (§7): 1 Produktfehler, 2 Modellfehler mit mechanischer Wirkung, 3 harmlose erzählerische Ungenauigkeit, 4 ungewöhnliche Spielweise des Testspielers, 5 Metawissen/unzulässige Informationsübertragung, 6 Runner/Infrastruktur. |
| `npc_place` | null / {kind, reused} | Rückkehr zu einer etablierten Person (`npc`) oder einem etablierten Ort (`place`): dieselbe ID? |

Zusätzliche Beobachtungspunkte (`watch`): `d1_registration` (Anmeldung: direkt bei klarer Zustimmung, Karte bei unklarer, Gebühr nicht vorausgesetzt), `d2_reprice` (Händler ändert Preis; angenommener Kauf geschützt, keine höhere Abbuchung), `d3_trade` (natürliche Zustimmung, Bündel, mehrere Waren, Grenze, Partieverkauf, Ware ohne Kauf, Geldempfang, erneut angebotene Ware), `d4_recovery` (Fund an anderem Ort, bloße Erwähnung kein Fund, keine Kopie, keine Doppelabgabe), `d6_hud_conflict` (Widerspruch HUD/Freitext erklärt, keine eigenmächtige Wahl), `profile_break` (Eingabe passt nicht zum Profil: lang, kombiniert, Großschreibung/Apostrophe, Aufgabenoptimierung).

Je Lauf zusätzlich: `second_half` (Spielbarkeit ab Eingabe 41: Erfolgsquote, Blockaden, Weltdrift), `profile_fidelity` aus `profil/scripts/fidelity.py` (gleiche Messung wie die Profilanalyse), `blockades` (wiederkehrend: gleiche Ursache ≥3 Züge oder in ≥2 Abschnitten).

Kennzahlen (Auswertung, nicht Bewerter): unmittelbarer Erfolg (historisch), reine Produkterfolgsquote ohne `runner_not_sent`, Wiederherstellung (historische Definition), Wiederherstellung bei `retry: same`, freiwillige Änderung/Aufgabe, Erfolg nach `via` (text/hud/mixed), Fehlbuchungen geschützt, Abweichungen getrennt, Metawissensfälle, NPC- und Ortskontinuität.
