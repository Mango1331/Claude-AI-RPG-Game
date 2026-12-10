# Bewertungsraster Naturtest (§13.10.1 des Architekturplans)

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
