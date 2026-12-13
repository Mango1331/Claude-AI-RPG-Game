# Avereth – User29-Verbesserungspatch: Umsetzung und interne technische Abnahme

**Stand 13.12.2026 · Experiment `.288` auf `experiment/287-architecture-simplification`.**

Grundlage ist der [Fachplan](AVERETH_USER29_VERBESSERUNGSPATCH_FACHPLAN.md) mit E1–E7, F1–F10, GPT-FP01–09 und §14–§16. Die Originale und Reviews liegen unter [User29](../testrun_10b/user-20261212-092111-287/README.md).

Umgesetzt sind alle 34 geplanten Punkte (P01–P35 ohne P03). P03 bleibt zurückgestellt (ENT-455).

**Freigabestand:**

| Stufe | Stand |
|---|---|
| implementiert | ja, alle 34 Punkte |
| intern technisch geprüft | ja, mit den in §6–§8 genannten offenen Abweichungen |
| unabhängig abgenommen | **nein**: GPT-Diffreview steht aus (§11) |
| für Spieltests freigegeben | **nein**: Freigabe allein durch den Nutzer |

Kein Merge in einen regulären Stand. Keine Installation im persönlichen SillyTavern. Keine kostenpflichtigen Modellanfragen: alle Nachweise sind offline oder Mock.

---

## 1. Start- und Endcommits

| | Commit | Inhalt |
|---|---|---|
| Start (AP0-Basis) | [`e8f4cf8c`](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/e8f4cf8c319db1d9e04684b99497808b8bd0f57b) | User28-Korrekturen; Engine `4.3.0-c.6.6.287` |
| Ende (Experiment) | [`a95b8ca0`](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/a95b8ca0582434882eec01aea987178702febd23) | Abschluss: Version .288, ST-Haken, Abschlusstest, Replay-Annahmen |
| Replay-Referenz | `b7e4dc9a` | unverändert; kein `--rebase` |
| `main` vor diesem Bericht | `19fa2262` | Fachplan inkl. GPT §16 |

## 2. Engine- und Vertragsversionen

| Bereich | vorher (`e8f4cf8c`) | nachher | Anlass |
|---|---|---|---|
| Engine | `4.3.0-c.6.6.287` | `4.3.0-c.6.6.288` | Abschluss |
| Narratorvertrag (`Contract revision`) | `4.3.0-c.6.6.282` | `4.3.0-c.6.6.288` | Karte: nur die P18-Namensregel unter PERSON CONTINUITY (AP4). P19, P21, P27, P31 und P33 ändern Engine-Kontext, Extraktor- bzw. Brettprompt, nicht die Karte |
| Extractor | `extract-6.0-exp-arch4` | `extract-6.1-exp-u29` | P17 `distinct_from`/`returning`, P19, P33 `same_as` |
| Deltas | `delta-2.0-exp-arch4` | `delta-2.1-exp-u29` | dieselben Felder |
| Brett | `board-5.8` | `board-5.9` | P31 Zeile „RECENTLY COMPLETED HERE“ |
| Planner | `plan-c0.8-exp-arch4` | unverändert | P06-Bitte nur im Regelwerk-2-Prompt (+139 Zeichen), P04 Sprintsatz im Story-Prompt |
| Inhalt | – | `content/names/npc_names.json` (1.122 Namen) | P18 |

## 3. Arbeitspakete und Commits

Alle Commits liegen auf `experiment/287-architecture-simplification`. Jeder Push wurde gegen den Remote-HEAD geprüft. Die Reihenfolge folgt Fachplan §7.

| AP | Commit | Punkte | Kurzinhalt |
|---|---|---|---|
| AP0 | – (Baseline) | – | Batch- und Modern-Ausgangsmenge auf `e8f4cf8c`: 257 offene Batch-Fälle (142 `state:mechanical`, 83 `protocol`, 32 `diagnostic`), 19 offene Modern-Fälle |
| AP3 | [`b3f22a7a`](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/b3f22a7a) | P14–P16 | STA-Rast 50 %/h, STA unterwegs 10 %/h, `#passives accept/decline` |
| AP2 | [`df3c341f`](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/df3c341f) | P07–P13 | Klauselbedingung, wählbare Angebote zuerst, Hinweis anderswo, Währung aus dem Text, bezahlte Behandlung, Gildenverwahrung, Verkäufername |
| AP7 | [`718f94ef`](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/718f94ef) | P33–P35 | Engine-Gaben ohne zweites Bodenobjekt, zurückgelassene Tote, `</think>`-Reste |
| AP4 | [`13016c8d`](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/13016c8d) | P17–P22 | Identität und Namensvettern, Namensvorrat, Abgang, Selbstvorstellung, Erinnerungsquelle, aktiver Tod |
| AP1a | [`f4c5ceaa`](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/f4c5ceaa) | P01, P02, P04, P05 | Schritt ohne Pflichtziel, Schrittziel neben Flächenangriff, Sprint vor dem Kampf, Startpositionen der Begleiter |
| AP1b | [`523e9ed0`](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/523e9ed0) | P06 | Kampfhilfe einer anwesenden Person außerhalb der Party |
| AP5 | [`440f3354`](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/440f3354) | P23–P30 | Anzeige im HUD und in den Systemmeldungen |
| AP6 | [`7741172d`](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/7741172d) | P31, P32 | Brettprompt mit kürzlich Erledigtem, verkürzte Ortskopie im Habitat |
| Abschluss | [`a95b8ca0`](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/a95b8ca0582434882eec01aea987178702febd23) | P27-, P04-Korrektur | Version .288; P27-Sendeklick und Satzende; P04-Sprint-Knopf; ST-Haken nach §9.3; Abschlusstest Revision; Batch-Annahme der zwei AP4-Fälle |

AP1 wurde in zwei Commits geteilt, damit der P06-Schutzvergleich gegen den Stand unmittelbar davor (FP02) nachvollziehbar bleibt.

## 4. Matrix P01–P35

Spaltenlegende:
- **Rot/Grün:** Zieltest am Vorgängerstand rot, nach der Änderung grün.
- **Replay:** Wirkung auf Batch (B) und Modern (M) gegen den Vorgänger-AP.
- **Natürlich:** ob die Wirkung vom Modell abhängt und daher offline nur am Vertrag geprüft ist.

| P | Titel | AP / Commit | Umsetzung (Kern) | Tests | Rot/Grün | Replay | Natürlich |
|---|---|---|---|---|---|---|---|
| P01 | Annäherung ohne Pflichtziel | AP1a `f4c5ceaa` | Schritt näher/weg ohne Ziel; im Kampf relativ zu allen lebenden Gegnern, Vorschau = Buchung | `user29_ap1_movement` (2 P01-Tests), ST-Haken `u29P01StepWithoutTarget` | ja | B 0, M 0 | nein |
| P02 | Flächenangriff mit eigenem Schrittziel | AP1a | `move_target` der Auswahl ist das Schrittziel (auch `null`); alte Auswahl unverändert | `user29_ap1_movement` (2) | ja | B 0, M 0 | nein |
| P03 | Einheitliches relatives Bandsystem | – | **zurückgestellt** (ENT-455) | – | – | – | – |
| P04 | Sprint vor Kampfbeginn | AP1a + Abschluss | Sprint als ganze Handlung mit taktischem Gegner; zwei Schritte; Planner-Satz im Story-Prompt (Regelwerk 2) | `user29_ap1_movement` (3), `ui/u28_area_anchor` (Sprint-Knopf, Abschluss), `hud_matrix` mit Sprint vor Kampf | ja | B 0; M nur Prompt (plan/plan_repair) | Planner-Lesart von „I sprint at …“ offline nur Mock |
| P05 | Startpositionen der Begleiter | AP1a | Begleiter auf Alarics Seite der Linie (`x` −1 statt +1) | `user29_ap1_party_line`, angepasst k279/r282_k9/c278_npc/r277_ui | ja | B 0; M 5 Fälle Position (alle schon seit AP0 offen) | nein |
| P06 | Vorübergehende NPC-Kampfhilfe | AP1b `523e9ed0` | `helper.agreement` (Absprache über `party_decision`), autonom über gebuchte ally-Haltung mit Tat/Zusage; Linie nur in Kämpfen mit Helfer; Seitenwechsel; kein XP/Loot/Anteil; verfällt mit Kampf/Szene | `user29_ap1_helpers` (13) | 11/12 rot, Schutzfall grün | B 0, M 0 mech (Schutz FP02) | Erkennung der Bitte und Entscheidung ungeprüft |
| P07 | Angebotsbedingung je Klausel | AP2 `df3c341f` | eigene Zahlungs-/Preisbedingung ist keine Bedingung; Rückgabe nur im unmittelbar folgenden Satzteil | `user29_ap2_trade_reader` | ja | B 0, M 0; Hash `naturtest_finance` erneuert | nein (Leser deterministisch) |
| P08 | Wählbares Angebot als Standard | AP2 | wählbare Angebote zuerst, Auskunft gekennzeichnet | `ui/u29_trade_hud`, ST-Haken `u29P08DefaultChoosable` | ja | – | nein |
| P09 | Angebote an anderen Orten | AP2 | eigener Hinweis `#avereth-trade-elsewhere` | `ui/u29_trade_hud` | ja | – | nein |
| P10 | Preise ohne wiederholte Währung | AP2 | Währung aus der Passage (`currency_from_passage`) | `user29_ap2_trade_reader` | ja | B 0 | nein |
| P11 | Bezahlte Heilung 30 % MaxHP | AP2 | Engine-Buchung je Leistung mit `id`+Patient, genau einmal; gehaltene Behandlung bei Vorab-Kauf; `rules.recovery.treatment_pct` 30 | `user29_ap2_paid_treatment` (11) | ja (#151 HP 2 → 51) | B 4 Texte + 2 Fälle (U29-P11) | Planner muss die Bitte als `buy` planen (PAID-HERE-Hinweis) |
| P12 | Gildenverwahrung | AP2 | Anteile abwesender Begleiter verwahrt, Abholung in der Halle | `user29_ap2_guild_custody` (9) | ja | M hearth-243#57/#58 (U29-P12) | nein |
| P13 | Verkäufername | AP2 | `sellerHandle` in Karte und Handels-HUD | `user29_ap2_trade_reader`/UI | ja | – | nein |
| P14 | STA-Rast 50 %/h | AP3 `b3f22a7a` | `rules.recovery.per_hour_pct.sta` 25 → 50 | `user29_ap3_regen_passive`, `user29_final_revision` | ja | B 218 Fälle nur STA (U29-P14P15) | nein |
| P15 | STA 10 %/h Reisezeit | AP3 | `travelRegenEvent`, Bruchteil auf dem Bogen | `user29_ap3_regen_passive` | ja | wie P14 | nein |
| P16 | Passive per Befehl und HUD | AP3 | `#passives accept/decline` über die Handler, ohne Modell, Zeit, PULSE | `user29_ap3_regen_passive`, `ui/u29_passive_command`, `user29_final_revision`, ST-Haken `u29P16PassiveCommand` | ja | B 0 | nein |
| P17 | NPC-Identitätsschutz | AP4 `13016c8d` | Rückkehr / Namensvetter (`namesake_of`) / `identity_ambiguous`; Beleg für Hörensagen-Personen | `user29_ap4_identity` (7+1) | 7/7 rot | B b18-rogue#366 (U29-P17) | Extraktorfelder `distinct_from`/`returning` ungeprüft |
| P18 | Kuratierter Namenspool | AP4 | 1.122 Namen, deterministische Auswahl unbenutzter Namen, Prüfwerkzeug | `user29_ap4_new_names`, `tools/names/check_npc_names.mjs` | neu | M nur Prompt | Namenswahl des Erzählers ungeprüft |
| P19 | Erzählte Abgänge | AP4 | Vertragstext `gone` auch bei Zurückbleiben | `user29_ap4_gone` (3) | 1/3 rot (Vertrag) | M nur Prompt | Wirkung beim Extraktor ungeprüft |
| P20 | Namenswissen trotz Tippfehler | AP4 | lockere Selbstvorstellung nach kurzem Einstieg | `user29_ap4_name_intro` (4) | 2/4 rot | B 0 | nein |
| P21 | Quellen privater Erinnerungen | AP4 | Quelle je Faden im Erinnerungsblock | `user29_ap4_recall_source` (2) | ja | M nur Prompt | Erzählerwirkung ungeprüft |
| P22 | Kein falscher Tod durch Aktivsätze | AP4 | aktive transitive Sätze mit Objekt sind kein Tod des Täters | `user29_ap4_active_death` (4) | 3/4 rot | B b19-warrior#210 (U29-P22) | nein |
| P23 | Hinweistext U28-02-R1 | AP5 `440f3354` | Text in Alarics Perspektive („seinem Zug“) | `user29_ap5_hud`, `ui/u28_area_anchor` | ja | – | nein |
| P24 | Zusammenfassung nennt Anker | AP5 | „→ Band X (Anker: Y) · n getroffen“ | `user29_ap5_hud` | ja | – | nein |
| P25 | Kein Deckungsetikett bei ENGAGED | AP5 | Etikett nur, wo Teildeckung wirkt | `user29_ap5_hud` | ja | – | nein |
| P26 | Weniger technische Ablehnungen | AP5 | `rejection_visibility.js`: 116 Regeln audit/player/detail | `user29_ap5_hud` | ja | – | nein |
| P27 | Natürliche HUD-Nachrichten | AP5 + Abschluss | `naturalText` je Aktionsart; Auswahl bleibt Autorität; Schutzsatz im HUD-Modushinweis | `user29_ap5_hud`, `ui/u28_area_anchor`, ST `v2TakenByBoardCard` | ja | M nur Prompt bei HUD-Fällen | Erzählerwirkung ungeprüft |
| P28 | Lesbare Ortshierarchie | AP5 | `placeTrail`: Reich · Umland · Dungeon · Ort | `user29_ap5_hud`, patch7 angepasst | ja | – | nein |
| P29 | Ältere Hinweise | AP5 | Gruppe „Ältere Hinweise“, eingeklappt; `#go` erreicht sie | `user29_ap5_hud` | ja | – | nein |
| P30 | Verständliche Rastmeldungen | AP5 | Spielertext im Panel; Narratorzeile im Record unverändert | `user29_ap5_hud`, ST-Haken `u29P30RestPanel` | ja | – | nein |
| P31 | Erledigte Aufträge im Brettkontext | AP6 `7741172d` | „RECENTLY COMPLETED HERE“ (3 Tage, höchstens 5), nur wenn nicht leer | `user29_ap6_board` | ja | M 6 Fälle nur board-Fingerabdruck | Wirkung auf die Brettauswahl ungeprüft |
| P32 | Verkürzte Ortskopie | AP6 | kürzere Präfixkopie mit Komma wird zur Diagnose `board.pruned` | `user29_ap6_board` mit Tag-1-Original | ja | B 0 | nein |
| P33 | Keine doppelte Belohnung | AP7 `718f94ef` | `same_as` an Engine-Gaben; mögliche Dublette markiert, nicht aufnehmbar | `user29_ap7_engine_grant` (9) | ja | M nur Prompt (extract) | Extraktor-Nutzung von `same_as` ungeprüft |
| P34 | ACTIVE SCENE ohne alte Tote | AP7 | `deadLeftBehind` beim Aufbruch | `user29_ap7_scene_behind` (5) | ja | B 0 | nein |
| P35 | `</think>`-Reste | AP7 | entfernt, je Swipe gespeichert, `#audit`-Notiz | `user29_ap7_think` (8), ST `narrator_streaming` | ja | B 0 | nein |

## 5. Mechaniken und Codepfade

Bestehende Mechanismen wurden wiederverwendet. Neu sind keine Identitäts-, Zahlungs- oder Ortsarchitektur, keine Modellrollen und keine Save-Migration. Alle neuen Buchungen sind Engine-Ereignisse in den Records der Spielerzüge und werden daher bei Reload, Swipe, Edit und Regenerate wie bisher gefaltet.

**AP1 Kampf (P01, P02, P04, P05, P06)**
- P01/P02: `action_composer.js` und `action_input.js` lassen den Schritt ohne Ziel zu: vor dem Kampf unter alle sichtbaren Gegner, im relativen Kampf gegen alle lebenden, auf der Party-Linie zur einen Seite. Stehen Gegner auf beiden Seiten, ist eine Seitenwahl nötig (`SIDE_CHOICE`). Die Vorschau nutzt die buchenden Funktionen (`stepPreview`). Beim Lowering ist `move_target` der Auswahl das Schrittziel (`null` erlaubt); ohne das Feld gilt wie bisher der angegriffene Gegner.
- P04: Ein Sprint vor dem Kampf ist zwei Szenenschritte als ganze Handlung, nur bei einem taktischen Gegner. Im Story-Prompt von Regelwerk 2 steht ein Planner-Satz; die Planner-Version ist unverändert. Ein Sprint mit Angriff bleibt der eine Annäherungsschritt.
- P05: `party_line.js memberX`: Begleiter starten auf Alarics Seite der Linie (`rear` wie bisher −Band, `front` ein Schritt zu den Gegnern, ohne Formation neben ihm). Ein Beitritt erfolgt relativ zu Alarics aktuellem x. `approachBeforeFight` ist unverändert.
- P06: neuer Ereignistyp `helper.agreement` in `state.js` → `state.helpers`. Er wird gesetzt über eine Bitte (Party-Reiter oder Freitext → Planner `party act help`, nur Regelwerk 2 → ein `party_decision`-Aufruf je Bitte) oder über eine gebuchte ally-Haltung mit Tat oder Zusage gegen einen Gegner dieses Konflikts.
  - Die Haltung erreicht die Person nur über das Gate `owner.helper_stance`.
  - Kampfstart: `joinableHelpers` → `initEncounter(helpers)`. Laufender Kampf: `joinHelper` (einmalig auf die Linie, kein zweiter Initiativewurf).
  - Seitenwechsel nur bei gebuchter hostile-Haltung (`helperTurns`). Kein permanenter Status.

**AP2 Handel (P07–P13)**
- P07/P10: `finance_evidence.js` (`ownStatement`, `otherClauses`, `passageCoin`); `PRICE_TIMING` ist unverändert.
- P08/P09/P13: `trade_input.js` (`choosableOffer`, `remoteOffers`), `ui_trade.js` (`drawSources`, `drawElsewhere`), `scene_handles.js` (`sellerHandle`).
- P11:
  - `trade.js`: `treatmentPatient`, `deferredTreatment`, `giveTreatment`, `heldTreatmentFor`, `redeemTreatment`; `bookPurchase` je Heileinheit mit `id`+Patient.
  - `world.js` bucht die Heilung als `engine_recovery`. Party-Mitglieder erholen sich immer über `party_recovery`.
  - `domain.js lastingClaim`; `rules.recovery.treatment_pct` 30.
- P12: `party_rewards.js` (`heldOf`, `openOf`, `settleQuest` mit Verwahrung, `custodyPickups`), Haken am Ende von `applyWorld` (Systemzeile GUILD CUSTODY COLLECTED); `validate.js` prüft paid + held ≤ amount.

**AP3 Regeneration und Passive (P14–P16)**
- `rules.recovery.per_hour_pct.sta` 50, `rules.recovery.travel_sta_pct` 10.
- `arrival.js travelRegenEvent` und `travelTimeEvents` buchen MP und STA für dieselben Minuten; der Bruchteil wird auf dem Bogen gefaltet (`travel_sta_fraction`).
- `#passives accept|decline` über `passive.accept/decline` in `native_actions.js` / `commands.js`; im Kampf verweigert.

**AP4 Identität und Kontinuität (P17–P22)**
- P17: `world.js` (`personIdentity`, `knownReturn`, `returnEvidence`, `introducedAsNew`, `distinctOf`, `roleConflict`) mit drei Ausgängen: Rückkehr, Namensvetter (`namesake_of`, `newcomer`) und `identity_ambiguous`. Deltas `distinct_from`/`returning`; `sceneHandle` „Tam (Physicker's Boy)“.
- P18: `content/names/npc_names.json`, `src/v4/new_names.js` (`hash32(seed|turn|cat|i)`), Abschnitt `new_names` in `context.js` (nur plan2), Namensregel in der Karte.
- P19: Extraktorvertrag `gone`.
- P20: `knowledge.js pcSaysName` (lockere Formen nach kurzem Einstieg).
- P21: `context.js recallSource`.
- P22: `combat_truth.js COUNTED_DEAD` (aktive transitive Sätze).

**AP5 Anzeige (P23–P30)**
- P23 `aimHint`; P24 `display.js recordLines`; P25 `optionsLine`; P26 neu `src/v4/rejection_visibility.js`.
- P27 neu `src/action_text.js naturalText`.
  - Gesetzt in `reserve()` und, nach der Abschlusskorrektur, auch beim Klick auf „Aktion senden“ mit leerem Feld (`action_composer.js`).
  - Die HUD-Zeile ergänzen `host.js hudSelectionLine` und `runtime.js extractionRequest`.
- P28 `domain.placeTrail`, `hud.locationLabels`, `ui/model/status.js`.
- P29 `travel_options.js olderHint` mit Gruppe „Ältere Hinweise“.
- P30 `commands.js pauseDisplay`; `playerTurnV4` gibt `display` zurück, außerhalb des Records; `native_actions.js` zeigt es an.

**AP6 Brett (P31, P32)**: `guild.js recentlyCompleted/recentlyCompletedLine` und `shortenedSite` mit der Diagnose `board.pruned`.

**AP7 Zustand und Ausgabe (P33–P35)**
- P33: `loot.js engineGrants`, `firewall` (`grantMatches`), `world.js engineDuplicate`. Ein `take` eines markierten Objekts wird verweigert.
- P34: `context.js deadLeftBehind`.
- P35: `util.stripReasoning/restoreReasoning`, `extra.avereth_removed_reasoning`.

**Abschlusskorrektur P04 (ST-Abnahme)**: `action_composer.js` ließ vor dem Kampf nur Angriffs- und Schrittoptionen als Knöpfe durch. Der von `action_input.js` angebotene Sprint fehlte daher im HUD. Der Filter nimmt jetzt `sprint` auf; Prüfung und Buchung sind unverändert die von AP1a.

**Abschlusskorrektur P27 (eigener Review)**
- Fehler 1: Der Klick auf „Aktion senden“ mit leerem Feld füllte weiter die HUD-Beschriftung ein. Nur `reserve()` setzte den natürlichen Satz, daher wäre P27 im echten ST für den üblichen Weg wirkungslos gewesen. Korrigiert; ein neuer UI-Test (`u28_area_anchor`) ist alt rot, neu grün.
- Fehler 2: Ein Titel mit eigenem Satzzeichen ergab „…standing?.“. Behoben; die Vorlagenprüfung in `user29_ap5_hud` ist erweitert.

## 6. Testergebnisse

Alle Läufe am Abschlussstand `a95b8ca0` (Engine `.288`).

| Prüfung | Ergebnis |
|---|---|
| `npm run test:release` (zweimal; zuletzt auf dem fertig gestellten Abschlussstand, Ergebnis gleich) | 529 Testdateien, **4834/4834 bestanden**, 0 fehlgeschlagen; danach die zwei Korpusvergleiche mit Gesamturteil **FEHLER**. Das ist erwartet: es sind die bestehenden offenen Fälle von `e8f4cf8c` (§7), keine neuen |
| `npm run test:ui` | 43 Dateien, 299/299 (nach den Korrekturen R1–R3) |
| Gezielte Abschlusstests | `user29_ap5_hud` 9/9, `ui/u28_area_anchor` 5/5, `user29_final_revision` 2/2 |
| Rotproben der Abschlusskorrekturen | P27-Sendeklick: der neue UI-Test ist ohne Korrektur rot. P04-Sprint-Knopf: der neue UI-Test ist ohne Korrektur rot; die Korrektur wurde danach unverändert wiederhergestellt |
| `npm run smoke:st:check` | ok |

**Neue Testdateien des Patches** (je AP mit Rotprobe am Vorgängerstand, siehe §4):
- `user29_ap1_movement`, `user29_ap1_party_line`, `user29_ap1_helpers`;
- `user29_ap2_trade_reader`, `user29_ap2_paid_treatment`, `user29_ap2_guild_custody`, `ui/u29_trade_hud`;
- `user29_ap3_regen_passive`, `ui/u29_passive_command`;
- `user29_ap4_identity`, `user29_ap4_new_names`, `user29_ap4_gone`, `user29_ap4_name_intro`, `user29_ap4_recall_source`, `user29_ap4_active_death`;
- `user29_ap5_hud`;
- `user29_ap6_board`;
- `user29_ap7_engine_grant`, `user29_ap7_scene_behind`, `user29_ap7_think`;
- `user29_final_revision` (Abschluss).

**`user29_final_revision`** prüft die Revisionsfestigkeit der neuen Buchungen in einer frischen Kampagne:
1. Eine erzählte Rast von 60 Minuten bucht STA = ⌊max · 50 / 100⌋.
   - Regenerate und Swipe: kein neuer Planner-Aufruf, dieselben Ereignisse.
   - Speichern und Neuladen: `foldChat` ergibt denselben Zustand, `validateState` ohne Befund.
   - Fortsetzung mit einer weiteren Stunde: Deckelung bei max.
   - Edit der ersten Rastnachricht: genau ein neuer Plan; ohne Rastbefehl kein STA-Ereignis, STA bleibt 0.
2. Ein Rastzug erzeugt ein Passivangebot, `#passives accept` bucht es.
   - Speichern und Neuladen gleich.
   - Fortsetzung: Passive bleibt, kein zweites Angebot.
   - Löschen der Befehlsnachricht stellt das Angebot wieder her.

Die übrigen Revisionsfälle (P06, P11, P12, P35) stehen in den AP-Testdateien.

## 7. Replay: bestehend und neu

Referenz ist unverändert `b7e4dc9a` (`4.3.0-c.6.6.287`); es gab kein `--rebase`. Jeder AP wurde gegen den Vorgänger-AP verglichen (Fachplan §9.4).

**Batch** (2235 Fälle)
- Abschluss gegen Referenz: 678 abweichend, 421 mit exakter Ausgabe angenommen, 0 über eine Protokollregel, **257 nicht angenommen** (`state:mechanical` 163, `protocol` 62, `diagnostic` 32), 0 veraltete Annahmen.
- **Bestehend:** Die 257 offenen Fälle sind **dieselbe ID-Menge** wie am AP0-Stand `e8f4cf8c` (je 257, keine ID nur auf einer Seite). Darunter sind dieselben 48 Fälle mit geändertem angenommenem Datensatz („accepted record changed“).
  - 30 dieser offenen Fälle tragen jetzt zusätzlich nur das beabsichtigte P15-Ereignis `resource.changed` (STA, `why: travel`; einmal zusätzlich MP). Sie bleiben offen und wurden **nicht** angenommen.
  - Daher verschiebt sich die Klassenzählung von 142/83/32 (AP0) auf 163/62/32: 21 vorher reine Protokollfälle sind jetzt Zustandsfälle. Andere Ausgaben dieser Fälle sind unverändert.
- **Neu, beabsichtigt:** 224 Fälle unterscheiden sich vom AP0-Stand.
  - 30 davon sind die oben genannten bestehend offenen Fälle.
  - 194 sind neu oder erneuert angenommen: 170 neue und 24 erneuerte Einträge mit eigener Ursache.
  - Ursachen: `U29-P14P15` (STA-Rast und -Reise, 218 Abweichungen aus AP3), `U29-P11` (AP2, 4 Texte und 2 Fälle), `U29-P17` (`b18-rogue#366`, Namensvetter Tam), `U29-P22` (`b19-warrior#210`, Erinnerung ohne falsche „killed none“-Korrektur).
  - Kette: AP0 → AP3 218, AP3 → AP2 6, AP7 → AP4 2 (2 Überschneidungen); AP7, AP1a, AP1b, AP5, AP6 und der Abschluss ändern 0 von 2235 Fällen.
  - Keine neue oder erneuerte Annahme berührt einen am AP0-Stand offenen Fall (Schnittmenge leer).
- **Neu, unbeabsichtigt:** keine.

**Modern** (298 Fälle)
- Abschluss: 19 offen (`output` 7, `output+world` 12), 208 über eine Promptregel angenommen, 29 mit exaktem Eintrag, 0 veraltet. Bekannter Fehlerfall geändert: `vale-242#34`; bekannter Fehlerfall einzeln angenommen: `vale-242#24`.
- **Bestehend:** Das ist genau der AP0-Stand (19 offen plus `vale-242#34`). Der in AP4 versehentlich mit erneuerte Eintrag von `vale-242#34` ist zurückgesetzt (R4, §10).
- **Neu, beabsichtigt:**
  - Erneuerte Prompt-Fingerabdrücke je Zweck: P04 (plan/plan_repair), P18 (Namensabschnitt), P19/P33 (Extraktor), P21, P27, P31 (board, 6 Fälle).
  - Exakte Einträge `hearth-243#57/#58` (U29-P12).
  - Erneuerter Hash `naturtest_finance` (P07).
  - Jede Erneuerung ist gegen den Vorgänger-AP geprüft: keine Ausgabe- oder Weltänderung unter einer Promptregel.
- Abschluss gegen AP6: 0 Abweichungen in Ausgabe, Welt und Ereignissen, 0 Promptänderungen.
- **Neu, unbeabsichtigt:** keine.

**Bewertung:** Der Gesamtstatus bleibt **FEHLER**, weil die bestehenden 257 Batch- und 19 (+1) Modern-Abweichungen von `e8f4cf8c` offen sind. Der Patch fügt keine nicht angenommene Abweichung hinzu. Das Ergebnis ist ausdrücklich **nicht grün**.

## 8. SillyTavern und HUD

Alle Läufe lagen ausschließlich in der isolierten Sandbox `/tmp/avereth-st-sandbox` (`node tools/st_live/isolated.mjs`) mit Mock-Antworten. Danach wurde `npm run smoke:st:clean` ausgeführt. Es gab keinen Zugriff auf ein persönliches Profil und keine Provideranfragen.

| Lauf | Stand | `campaign_current` | `trade_hud` | `hud_matrix` | `narrator_streaming` |
|---|---|---|---|---|---|
| 1 | AP6 + Version .288 | 71/72 | 46/46 | 97/98 | 59/59 |
| 2 | + Korrekturen R1–R3, neue Haken | 73/75 | 46/47 | **98/98** | 59/59 |
| 3 | Abschlussstand `a95b8ca0` (danach nur Doku geändert) | **75/75** | **47/47** | **98/98** | **59/59** |

**Befunde und Einordnung**
- Lauf 1, `campaign_current` `v2TakenByBoardCard`: Die Brettkarte sendete nach der P27-Sendeklick-Korrektur den natürlichen Satz „I take on the contract: …“ statt der Beschriftung.
  - Einordnung: neu, beabsichtigt. Die Smoke-Erwartung `TAKE` wurde angepasst.
  - Dabei fiel das doppelte Satzzeichen „?.“ auf (R2).
- Lauf 1, `hud_matrix` `warrior-pre-MEDIUM-aware-sprint-hud`: „action:sprint:closer ✗ no such control on the screen“.
  - Einordnung: neu, unbeabsichtigt (R3). Behoben, mit neuem UI-Test.
  - In Lauf 2 ist `hud_matrix` 98/98.
- Lauf 2, zwei neue Haken in `campaign_current`: Die Rast- und Passivpanels stehen in ST in einem Codeblock (```); die Regex erwartete den Text ohne Zaun. Alle anderen Bedingungen waren erfüllt.
  - Einordnung: Prüffehler im neuen Haken, kein Produktfehler. Die Regex erlaubt jetzt den optionalen Zaun.
- Lauf 2, `trade_hud` `u29P08DefaultChoosable`: Das Panel öffnete auf dem neuesten wählbaren Angebot (`offer.t60.3`, ein Gebot). Der Haken verlangte fälschlich ein Festpreis- oder Leistungsangebot.
  - Einordnung: Prüffehler. Der Haken prüft jetzt die P08-Regel selbst: Standard ist ein Angebot, keine „nur Auskunft“, und wählbare stehen vor Auskünften.

**Neue ST-Haken nach Fachplan §9.3**
- `u29P30RestPanel`: `#rest 30` zeigt `[SYSTEM // REST]` mit „Rast 30 Minuten · jetzt Tag …, hh:mm · erholt: …“, ohne `RECOVERY —`/`TIME —`; +30 Minuten, 0 Modellaufrufe, 0 Fehler.
- `u29P16PassiveCommand`: Ein Rastzug erzeugt das Passivangebot. `#passives accept <id>` zeigt `[SYSTEM // PASSIVE]` „Neue Passive: … · Passiv-Plätze n/m“; keine Zeit vergeht, 0 Modellaufrufe; die Passive bleibt nach dem Neuladen erhalten, der Zustand prüft sauber.
- `u29P01StepWithoutTarget`: Der Knopf „Schritt näher“ vor dem Kampf öffnet eine sendbare Auswahl ohne Ziel; danach wird verworfen.
- `u29P08DefaultChoosable`: siehe oben.
- Bestehend und weiter grün:
  - `v2TakenByBoardCard` mit P27-Satz.
  - Die Revisionsschritte von `campaign_current` (Swipe, Regenerate, Edit, Reload).
  - `hud_matrix` mit Sprint vor dem Kampf (P04).
  - `narrator_streaming` mit `</think>`-Resten (P35).

**Nicht im ST-Browser geprüft** (nur Node-Tests): ein Kampf mit Helfer (P06), eine Behandlung beim Heiler (P11), eine Abgabe mit abwesendem Begleiter (P12), Namensvetter (P17) und das Brett mit erledigten Aufträgen (P31).

## 9. Grenzen und ungeprüfte natürliche Modellwirkungen

**Nachweisart.** Alle Belege sind offline: Node-Tests auf Originalpräfixen (User28, User29), Batch- und Modern-Replays mit archivierten Modellantworten sowie isolierte ST-Läufe mit Mock-Antworten. Kein Nachweis stammt aus einem echten Modellaufruf.

**Natürlich nicht geprüft** (vom Modell abhängig, offline nur am Vertrag oder Prompt geprüft):
- P06: ob der Planner eine Bitte um Hilfe im Freitext erkennt und wie die Person über `party_decision` entscheidet.
- P11: ob der Planner „treat me now“ nach dem PAID-HERE-Hinweis als `buy` plant.
- P17: ob der Extraktor `distinct_from` und `returning` setzt; ohne diese Felder greifen nur die Engine-Belege.
- P18: ob der Erzähler die angebotenen Namen nimmt.
- P19: ob der Extraktor erzählte Abgänge als `gone` meldet.
- P21: ob der Erzähler die Quelle beachtet.
- P27: wie der Erzähler den natürlichen Satz und die HUD-Zeile zusammen liest.
- P31: ob das Brett weniger wiederholt.
- P33: ob der Extraktor `same_as` nutzt.
- P04: die Planner-Lesart von „I sprint at …“ vor dem Kampf.

**Bekannte Grenzen der Umsetzung**
- P06:
  - Der Tatleser erkennt „cuts at“/„slashes at“ nicht (bestehend, unverändert), eine so formulierte Hilfstat bucht keine Hilfe.
  - Der Party-Reiter bietet „Einladen“ weiter an (bestehende Einwilligung).
  - Eine bedingte Zusage tritt nie bei; Alaric bittet nach Erfüllung erneut, ohne Preisbuchung.
- P11:
  - Nach der Antwort gebuchte Käufe mit Zustimmung im Voraus halten die Behandlung; die Erzählung kannte sie nicht, daher ist eine Bitte nötig.
  - Eine Behandlung für eine andere anwesende Person außerhalb der Party heilt nicht in der Engine.
- P12:
  - Die Abholung geschieht nur am Ende eines Erzählzugs in der Halle, nicht bei reinen HUD-Zügen.
  - Begleiter ohne Bogen: keine Verwahrung; der Anspruch bleibt wie bisher.
- P29: Ein geschlossener Vertrag zählt als erledigt. Das ist eine Erweiterung über den Fachplan hinaus; der abgelaufene Schlangenvertrag aus User29 landet im Archiv.
- P30:
  - Warten und Schlafen erscheinen nie als Panel (immer erzählt); `display` entsteht, wird aber nur bei `#rest`/`#passives` gezeigt.
  - Eine unterbrochene Rast öffnet PULSE und wird erzählt.
- P32: Die exakte Kopie des Habitats wird weiter still verworfen (keine Datensatzänderung).
- P31: Die Zeile fehlt ganz, wenn nichts erledigt ist; der Prompt bleibt dann bytegleich.
- P33: Ein echter Zusatzfund gleicher Art, Verwendung und Menge bleibt in der Welt, ist aber nicht aufnehmbar (Evidenzgrenze). Das Original #136 ist offline nur Diagnose.
- P23: Der Text spricht in Alarics Perspektive („seinem Zug“) statt „deinem Zug“ wie im Fachplan, einheitlich mit dem Composer.
- P34: Die Fachplan-Annahme „ohne reset_present“ traf in V4 nicht zu. Der Fehler in #106 lag am Prompt-Zeitpunkt; korrigiert ist die Promptzeile `deadLeftBehind`.

**Prüfumfang**
- Keine Migration alter Saves. Alte Chats werden nicht umgeschrieben; P27 gilt nur für neue HUD-Nachrichten (Merkmal `generated`).
- Speichern, Neuladen, Fortsetzen, Edit, Swipe und Regenerate sind je Fall in Node-Tests geprüft: P06, P11, P12, P35 in den AP-Dateien, Rast und Passivbefehl in `user29_final_revision`.
- In ST sind es die bestehenden Revisionsschritte von `campaign_current` (Swipe, Regenerate, Edit, Reload) plus Reload nach dem Passivbefehl. Ein Kampf mit Helfer, eine Abgabe mit abwesendem Begleiter und eine Behandlung laufen **nicht** im ST-Browser.

## 10. Eigener Review

Der Review lief je Arbeitspaket am Diff, mit Rotprobe und Schutzfällen, und am Ende noch einmal über den Gesamtdiff `e8f4cf8c..` und die isolierten ST-Läufe. Er hat vier Fehler gefunden und behoben; Ursache und Beleg stehen jeweils dabei.

| # | Befund | Art | Behebung | Beleg |
|---|---|---|---|---|
| R1 | P27: Der Klick auf „Aktion senden“ mit leerem Feld schrieb die HUD-Beschriftung; nur `reserve()` setzte den Satz, P27 wirkte damit im üblichen ST-Weg nicht. | neu, unbeabsichtigt (AP5) | Sendeklick füllt `naturalText` ein | UI-Test alt rot, neu grün; ST `v2TakenByBoardCard` mit „I take on the contract: …“ |
| R2 | P27: „…standing?.“ bei Titeln mit eigenem Satzzeichen | neu, unbeabsichtigt (AP5) | kein zweiter Punkt | `user29_ap5_hud` erweitert, ST-Nachricht ohne „?.“ |
| R3 | P04: Composer-Filter außerhalb eines Kampfes ließ den angebotenen Sprint nicht als Knopf durch (nur Angriffe und Schritte); die AP1a-Tests prüften die Optionsliste, nicht die gerenderten Knöpfe | neu, unbeabsichtigt (AP1a); gefunden durch ST `hud_matrix` | Filter um `sprint` ergänzt | UI-Test alt rot, neu grün; ST `hud_matrix` 98/98 in Lauf 2 und **98/98** in Lauf 3 |
| R4 | Modern: In AP4 wurde der Eintrag von vale-242#34 mit erneuert. Der Fall war am AP0-Stand bereits ein geänderter bekannter Fehlerfall (Ausgabe), die Erneuerung hätte diese bestehende Abweichung mit angenommen (§14.4). | Annahmefehler (AP4) | Eintrag auf den AP0-Stand zurückgesetzt, Begründung ergänzt; der Fall ist wieder offen wie am AP0-Stand | Vergleich aller erneuerten Modern- und Batch-Einträge gegen die AP0-Offenmenge: sonst keine Überschneidung |

**Weitere Prüfungen ohne Befund:**
- Batch-Kette AP0 → AP3 → … → Abschluss: jede Abweichung gegen AP0 stammt aus AP3 (218), AP2 (6) oder AP4 (2); AP7, AP1a, AP1b, AP5, AP6 und der Abschluss ändern keinen Batch-Fall.
- Modern Abschluss gegen AP6: 0 Abweichungen in Ausgabe, Welt und Ereignissen, 0 Promptänderungen. P27, P04 und die Versionsnummer berühren den Korpus nicht.
- P06-Schutz (FP02): Batch 0/2235 und Modern 0 mechanisch gegen AP1a.
- `recentlyCompleted` (P31) liest dieselben Felder wie die Brettanzeige (`clear.floor`, `hunt.at`); `shortenedSite` (P32) verlangt Präfix, Komma und ein Ortswort.
- P30 `display` liegt außerhalb des Records, Revision und Replay sind unberührt.
- Es sind keine Modellaufrufe, Providernamen, Schlüssel oder persönlichen Daten im Diff enthalten (Secret-Scan der hinzugefügten Zeilen vor jedem Push).

**Bewusst belassen:**
- P23 in Alarics Perspektive.
- P29: ein geschlossener Vertrag zählt als erledigt.
- P32: die exakte Kopie wird still verworfen.
- P34 als Promptkorrektur.

Siehe §9.

## 11. Prüfpunkte für GPT

1. **Abweichungsklassen:** Die Batch-Annahmen U29-P14P15, U29-P11, U29-P17 und U29-P22 sind je Fall gegen den Vorgänger-AP geprüft. Die Modern-Erneuerungen (nur Prompt-Fingerabdrücke) sind gegengeprobt, bei P31 mit unterdrückter Zeile. Bitte prüfen, dass keine Prompt-Regel eine Ausgabe- oder Weltänderung verdeckt (§14.4).
2. **P06 Autorität und Einwilligung:** Die Haltung einer Person erreicht nur über das Gate `owner.helper_stance` die Engine. Die bedingte Zusage tritt nie bei, es gibt keinen dauerhaften Status, und P06 verändert Kämpfe ohne Helfer nicht (FP02).
3. **P11 genau einmal:** Heilung nur mit Leistungsreferenz und Patient, nur einmal; Revision und Swipe nehmen sie mit; keine Heilung über eine Extraktorzeile allein.
4. **P12 Zahlungsfluss:** `claim()` schrumpft nie unter paid + held; `validate.js` prüft paid + held ≤ amount; die Abholung erfolgt nur in der Halle.
5. **P17 Identitätsentscheidung:** die Kalibrierung nach 64 zunächst roten Schutztests aus älteren Wiederbegegnungsfällen und die drei Ausgänge; `identity_ambiguous` statt stiller Zusammenlegung.
6. **P27 Autorität:** Die typisierte Auswahl bleibt die Autorität; `actionInput.text === msg.mes` gilt weiter. Der Schutzsatz des Gebots steht wörtlich im Modellhinweis, nicht in Alarics Rede. Sendeklick-Korrektur und Satzende-Korrektur aus der Schlussabnahme.
7. **P04 Sprint-Knopf:** Die Korrektur aus der ST-Abnahme ändert nur den Filter der Anzeige; Prüfung und Buchung sind die von AP1a.
8. **P33:** Eine markierte mögliche Dublette ist nicht aufnehmbar. Bitte die Evidenzgrenze bewerten (echter Zusatzfund gleicher Art).
9. **Bestehende Abweichungen:** Die 257 Batch- und 19 Modern-Fälle von `e8f4cf8c` sind weiter offen, als dieselbe ID-Menge. 30 offene Batch-Fälle tragen zusätzlich nur das P15-Ereignis und sind bewusst nicht angenommen (§7). Ihre Klärung ist nicht Teil dieses Patches und Voraussetzung jeder Übernahme (§9.4).

## 12. Bestandteile für einen späteren persönlichen Usertest

Nur nach ausdrücklicher Nutzerfreigabe; hier nichts installiert.

- **Build:** `experiment/287-architecture-simplification` am Abschlusscommit `a95b8ca0`, Engine `4.3.0-c.6.6.288`. Installations-SHA beim Test festhalten.
- **Narratorkarte:** Die bisherige Karte trägt `Contract revision: 4.3.0-c.6.6.282` und wird mit .288 als **veraltet** gemeldet. Vor dem Test muss die Kartenbeschreibung durch `content/narrator/Avereth_Narrator_Contract_v4.txt` (Revision `.288`, neue Namensregel unter PERSON CONTINUITY) ersetzt werden.
- **Lorebook:** unverändert v0.15.
- **Bestehende Chats:** Laden ist möglich, keine Migration. Neue Regeln greifen ab dem nächsten Zug: STA-Werte, Verwahrung, Behandlung. Alte HUD-Nachrichten bleiben wörtlich.
- **Gezielt beobachten:**
  - Sprint und Schritt ohne Ziel vor dem Kampf (P01/P04).
  - Begleiterstart (P05).
  - Hilfe einer anwesenden Person (P06).
  - Behandlung beim Heiler (P11).
  - Abgabe mit abwesendem Begleiter (P12).
  - Rast- und Passivmeldungen (P14/P16/P30).
  - Wiederbegegnung mit gleichnamigen Personen und neue Namen (P17/P18).
  - Natürliche HUD-Sätze (P27).
  - Ältere Hinweise (P29).
  - Brettvielfalt (P31).
  - Bossbelohnung ohne Bodenkopie (P33).
- **Bekannte offene Punkte vor dem Test:** die Prüfpunkte in §11 und die nicht natürlich geprüften Wirkungen in §9.


---

## 13. Unabhängiger GPT-Implementierungsreview – 13.12.2026

**Ergebnis: Umsetzung grundsätzlich angenommen, kleine gezielte Korrekturrunde vor persönlicher Spieltestfreigabe empfohlen.** Keine neue Fachplanung, kein allgemeiner Architekturumbau, keine Wiederholung der vollständigen Release-Abnahme ohne konkreten Anlass. Die endgültige Spieltestfreigabe bleibt beim Nutzer. P03 weiterhin zurückgestellt.

### 13.1 Prüfgrundlage und Nachweisgrenze

Remote geprüft: main `de56d72741a5918afe87243f888d1ad9c248632e`, Experiment `a95b8ca0582434882eec01aea987178702febd23`. Ausgangspunkt `e8f4cf8c`. Alle acht AP-Commits plus Abschlusscommit sind vorhanden; Bericht und Plan decken die 34 Punkte ab. GPT hat die Abschlussdokumentation, die vorangegangene Commitkette, die tatsächlichen Versionskonstanten, die zentralen neuen Codepfade risikoorientiert (insbesondere P04/P06/P11/P12/P15/P17/P18/P27/P33/P34, weitere Teilpfade) und ausgewählte neue Originalregressionen sowie die Replay-Annahmedateien geprüft. Kein vollständiger Zeile-für-Zeile-Audit sämtlicher 34 Änderungen; keine eigenen Node-, Replay-, ST- oder Providerläufe. Die nachfolgenden Testzahlen stammen aus Claudes Bericht; statische Befunde werden ausdrücklich davon unterschieden.

- Engine und Narratorkarte .288, Extractor extract-6.1-exp-u29, Brett board-5.9 im tatsächlichen Code bestätigt. Planner bleibt plan-c0.8-exp-arch4 trotz geänderter Story-/Party-Prompts (im Bericht offen angegeben).
- Berichtete aktuelle Tests: 4834/4834, UI 299/299; isoliertes ST campaign_current 75/75, trade_hud 47/47, hud_matrix 98/98, narrator_streaming 59/59. Die verkürzte Schlussphase hat dennoch die beiden vollständigen Replay-Korpora geprüft. Release-Gesamturteil bleibt FEHLER wegen offener Altbefunde, nicht pauschal grün. P06/P11/P12/P17/P31 nicht im ST-Browser geprüft; natürliche Modellwirkungen bleiben offen. Kein Anlass, die vollständigen Läufe nochmals lediglich zur Bestätigung zu wiederholen.
- Eigenständig verglichen: accepted.json AP0 → Abschluss: 170 neue, 24 geänderte, 0 entfernte Einträge; Ursachen der neuen Einträge 164 U29-P14P15, 4 U29-P11, je 1 U29-P17/P22. Modern: 2 neue (U29-P12), 29 geänderte, 0 entfernte Einträge; bei den 29 bestehenden Einträgen sind die gespeicherten output/world-Fingerabdrücke unverändert, drei zusätzliche Promptregeln. vale-242#34 hat unveränderte entry-/fields-Fingerabdrücke, nur die Begründung ergänzt. Referenz in beiden Dateien weiterhin b7e4dc9a. Dies stimmt mit dem Bericht überein; die behauptete Offen-ID-Gleichheit 257/19(+1) und der mechanische AP-Vergleich sind berichtete Laufresultate, nicht von GPT wiederholt. Keine unabhängige Einzelannahme sämtlicher 224 Batch-Abweichungen behauptet.

### 13.2 Konkrete Korrekturpunkte

**GPT-U29-01 – P17 Originalfall und Rückkehrbeleg (mittel bis hoch; vor nächstem Test gezielt korrigieren).** Die falsche Zusammenführung im Tam-Original wird verhindert, aber der neue Physicker-Gehilfe wird gar nicht angelegt. `tests/v4/user29_ap4_identity.test.js` erwartet im Original #152 ausdrücklich identity_ambiguous, fresh=[] und nur den Physicker in present. Erst ein modifiziertes Extraktorfeld distinct_from legt den Jungen an. Das ist eine sichere Teilkorrektur, nicht der im Fachplan §16.1 gewünschte neue NPC bei belegter Neueinführung. Zusätzlich ist der Test „returns with evidence“ fachlich falsch: Er setzt returning='he said to the boy' im **unveränderten** Originaltext und erwartet, dass der abwesende Holzfäller npc.tam erscheint. `world.js:3570ff returnEvidence` akzeptiert jedes mindestens drei Wörter lange wörtlich enthaltene Zitat, nicht zwingend einen Wiederkehr-/Identitätsbeleg; `knownReturn` verwendet es vor der Abgrenzung. Außerdem greift bei bereits persönlich bekannten NPCs ein Rückfall auf exakten Namen/ID ohne echte Rückkehr-Evidenz, und bei anwesendem Treffer erfolgt die Rückgabe vor der Neueinführungsprüfung. Ein gezielter Schutzfall für klare, belegte Namensvettern (auch anwesend) fehlt. Nicht alle 64 älteren Rückkehrfälle erneut umstellen: Die bisherigen legitimen Rückkehrpfade erhalten, aber ein bloßes beliebiges Zitat nicht als Wiedererkennen akzeptieren. Tatsächlicher Originalfall: abwesender verletzter erwachsener Holzfäller, met:false, neuer ca. zehnjähriger Sohn/Gehilfe des Physickers mit eigenem ref und widersprechender Rolle/konkretem Personenbeleg. Bei eindeutiger Neueinführung als getrennte Person anlegen, keine pauschale Regel anderer Ort/Beruf = neuer NPC. Fehlende/unklare Belege bleiben ambiguous. Rot/Grün am tatsächlichen Original, Gegenprobe mit beliebigem returning-Zitat sowie echte Rückkehr/erste persönliche Begegnung und anwesender Namensvetter. P18 nicht zurückbauen; Pool senkt die Häufigkeit, ersetzt P17 nicht.

**GPT-U29-02 – P27/P02 natürlicher HUD-Text nennt falsches Bewegungsziel (klein, vor Test).** `src/action_text.js:23–28` benutzt bei approach immer s.target für close in on und danach them. P02 hat gerade das eigene move_target (auch explizit null) eingeführt. Bei Cleave auf B und Annäherung an A bzw. zielfreier Annäherung lautet der sichtbare und modellseitige Satz trotzdem „I close in on B ...“. Die typisierte Engine-Autorität bleibt erhalten, aber Spieler/Narrator erhalten widersprüchliche Handlung. Vorlage muss vorhandenes move_target (null = ohne Fokus) respektieren; nur bei alter Auswahl ohne Feld die bisherige s.target-Fallback-Semantik. Angriffsanker weiter separat benennen, keinen Treffer garantieren. Gezielte Vorlagen-/Composer-Tests für null, anderes Ziel, Legacy und Phase; kein neuer HUD-Umbau.

**GPT-U29-03 – P04 Sprint ohne Ziel bezieht verdeckte Gegner ein (klein, vor Test).** `src/v4/scene_handles.js:149–166` filtert bei explizitem Ziel mit visible und prüft bei fehlendem Ziel nur foes.some(visible). Anschließend nutzt reached die ungefilterten foes und first/second approachedBy ohne Ziel, das wiederum tacticalHere ohne Cover-/Concealmentfilter verwendet (Zeilen 81–118). Ein verdeckter ENGAGED-Gegner kann damit den sichtbaren Sprint blockieren; ein verdeckter Gegner kann im zielfreien Sprint mitbewegt werden. Awareness ist bereits gefiltert, Bandbewegung/Abbruch nicht. Fachplan P04 verlangt sichtbare taktische Ziele. Lokal für sceneSprint denselben sichtbaren Zielkreis bei beiden Schritten und Endbedingung verwenden; keine Änderung an der gesamten Distanzarchitektur. Gegenprobe sichtbarer LONG- und verdeckter ENGAGED-Gegner sowie sichtbarer und voll gedeckter Gegner. Falls die tatsächliche fachliche Regel eine Mitbewegung verborgener Figuren beabsichtigt, muss wenigstens deren Abstand den Sprint nicht steuern und die Vorschau keine unbekannten Gegner offenlegen.

### 13.3 Bewusst beobachten statt neue Schleife

- P33: #136 ohne same_as erzeugt weiterhin ein Bodenobjekt; die Sperre gegen zweite PC-Gutschrift und TAKE ist statisch in world.js:4493ff/4603ff und commands.js:2080ff bestätigt und im Originaltest enthalten. Echte zusätzliche Funde gleicher Art/Verwendung/Menge bleiben jedoch nicht aufnehmbar, solange die referenzierten Engine-Objekte existieren. Der Gegenprobentest prüft nur created/holder, nicht erfolgreiche Aufnahme; bei identischem Namen greift teilweise schon die Ablehnung im Firewallpfad. Das ist eine tatsächliche, im Bericht ausdrücklich benannte Einschränkung, keine vollständige Lösung des Herkunftsproblems. GPT empfiehlt, wegen der begrenzten Konstellation zunächst im nächsten natürlichen Test zu beobachten und keine neue Loot-Identitätsarchitektur zu bauen. Erst bei tatsächlichem verlorenen Fund/erneuter störender Reibung gezielt weiterarbeiten. Kein erfolgreicher natürlicher P33-Nachweis behauptet.
- P06: `fight_help.js`, `engine.js:748ff/776ff`, `combat.js joinHelper/helperTurns/terminal/endEncounterEvents` und ausgewählte Helfertests bestätigen den getrennten Helferpfad, Beitritt auf die Linie, keine neue Initiative für Altteilnehmer, keine Partyanteile, Schutz gegen Belohnung aus besiegtem Helfer. Bedingte Hilfe erfordert erneute Bitte; bereits im Encounter befindliche Nebenfiguren sind über helperRefusal ausgeschlossen, Tatleser erkennt bestimmte Verben nicht. Keine generelle Kampfreform oder neue Modellanfrage dafür; im Spiel beobachten. Tests belegen Mockverhalten, nicht natürliche Entscheidung.
- P11: `trade.js:914ff/976ff/heldTreatmentFor/redeemTreatment` und `domain.js:282ff` bestätigen stabile id+Patient, gebuchten HP-Zuwachs, Deckelung, keine Behandlung bei vollen HP, genau eine Einheit je Patient/Zug, haltbare Ansprüche. Sofortiger Originalkauf HP 2→51 berichtet. Späterer Einlöseweg ist weiterhin vom Planner abhängig; keine weitere Medizin-/Terminarchitektur. Im Spiel prüfen.
- P12: `party_rewards.js:89ff/112ff/175ff/196ff`, Originaltest und Festhonorar-Gegenprobe belegen openOf/heldOf, Verwahrung höchstens durch Auszahlung gedeckt und Abholung derselben ID genau einmal. Teilverwahrung lässt ungedeckten Rest weiter zahlbar; GPT kein konkreter neuer Hauptpfadfehler. Abholung nur im Erzählzug und mit Profil ist dokumentierte Grenze.
- P14/P15/P16: Regeländerungen, separate Bruchteile im Reducer und direkte Passivbuchung laut Code/Bericht plausibel; P18 neuer Name-Pool mit separatem hash-basiertem RNG und fünf Kandidaten je Kategorie, tatsächliche Vorrangregel vorhanden. P34 tatsächliche Ursache ist der Prompt vor Ankunft, nicht ein persistenter Ortsfehler: deadLeftBehind blendet die beim autorisierten Aufbruch zurückbleibenden Toten aus, Ankunft setzt die Szene ohnehin zurück. Diese kleinere Lösung ist angemessen.
- P07–10, P13, P19–26, P28–32, P35: keine weitere konkrete Freigabeblockade aus der risikoorientierten Prüfung; keine erneute Komplettplanung. Keine zusätzlichen Behauptungen unabhängiger Testausführung. Die Beschränkung auf verkürzte Ortskopien P32, die Schutzmeldung bei P35 und verbleibende natürliche Modellgrenzen im Bericht sind angemessen.

### 13.4 Empfehlung zum Abschluss

Nur GPT-U29-01–03 gezielt korrigieren, mit wenigen betroffenen Rot-/Grün- und Schutztests; P17 ist der wichtigste. Keine erneute volle historische Replay-Untersuchung, keine automatische Release-Wiederholung, keine zweite umfassende Korrekturrunde. Bei mechanischem P17/P04-Diff betroffene Replays und bei P27 den passenden UI-/HUD-Test gezielt prüfen. Den Abschlussbericht mit den Korrekturcommits und verbleibenden Grenzen ergänzen, dann kurze Diffprüfung. P33 und die genannten Modellgrenzen bewusst beobachten. Alte offene Replay-Abweichungen sind unverändert kein Grund für eine allgemeine reguläre Produktfreigabe. Für einen persönlichen Experimenttest nach Nutzerentscheidung neuen Spielstand mit vollständiger aktualisierter Engine inkl. content/names und Narratorkarte .288 verwenden; Lorebook v0.15 bleibt. Keine Save-Migration oder Aussage einer unabhängigen Freigabe alter Chats.

**Keine Produktänderung durch diesen Review.** Kein weiterer Auftrag ausgeführt, keine Freigabe eines persönlichen Spiels oder regulären Produktstands.

## 14. Restkorrekturen GPT-U29-01 bis 03 – 13.12.2026

Umgesetzt sind nur die drei Korrekturpunkte aus §13.2. Die übrigen 34 Patchpunkte und die Nutzerentscheidungen bleiben unverändert. P33 und die Beobachtungspunkte aus §13.3 wurden nicht bearbeitet. Es gab keine neue Fachplanung und keinen Architekturumbau. Version und Verträge sind unverändert (Engine `4.3.0-c.6.6.288`, Narratorkarte `.288`, `extract-6.1-exp-u29`): Die Korrekturen ändern weder Prompt noch Vertrag.

| | Commit |
|---|---|
| Ausgangsstand | `a95b8ca0` |
| Korrekturen | [`a4274641`](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/a4274641cf237beeb6bddd2138c766fb69489767) auf `experiment/287-architecture-simplification` |

### 14.1 Änderungen

**GPT-U29-01 – P17 (`src/v4/world.js`)**
- *Neuanlage bei belegter Neueinführung* (`newBearer`): Die Person gilt als neuer Namensvetter (`namesake_of`) eines nur vom Hörensagen bekannten NPC, wenn alle vier Belege zusammenkommen:
  - eine eigene Referenz der Zeile (`ownRef`: nicht die bekannte ID, keine andere bekannte ID, nicht bloß der Name);
  - eine Arbeit, die der bekannten widerspricht (`roleConflict`);
  - die Antwort zeigt die Person mit diesem Namen und dieser Arbeit;
  - keine Wiedererkennung („Tam again“, „the same Tam“, `returning`).
- Original #152: Der Physicker-Gehilfe „Tam (Physicker's Boy)“ wird jetzt **angelegt**, neben dem abwesenden Holzfäller `npc.tam`. Dieser bleibt unberührt, nichts wird zusammengeführt.
- Ohne einen der Belege bleibt die Identität offen (`identity_ambiguous`). Das gilt zum Beispiel ohne eigenen Ref, ohne den Jungen in der Antwort oder bei derselben Arbeit. Bei derselben Arbeit gilt die bestehende Regel „erstes Treffen mit gehörtem Merkmal“. Es gibt keine pauschale Regel „anderer Ort oder Beruf = neuer NPC“.
- *Rückkehrbeleg* (`recognition`): `returning` zählt nur noch als Wiedererkennung, wenn das Zitat:
  - in der Antwort steht und mindestens drei Wörter hat;
  - und entweder ein Wort der Wiederkehr oder Gleichheit trägt (again, came/was back, recognised, same …) oder ein bekanntes Merkmal der Person (ihre Arbeit).
  Ein beliebiges Zitat wie „he said to the boy“ ist kein Beleg mehr.
- *Anwesender Namensvetter*: Eine anwesende Person bleibt sie selbst, außer die Antwort führt erkennbar eine neue Trägerin des Namens ein. Dafür müssen zusammenkommen:
  - eine eigene Referenz der Zeile, nicht die ID der Anwesenden;
  - eine widersprechende Arbeit;
  - eine Einführung im Text („named Tam“, „Tam turned out to be a …“).
  Dann gilt die Zeile als Namensvetter. Mit ihrer ID, derselben Arbeit oder ohne Einführung bleibt sie die Anwesende.
- Unverändert (wie GPT empfohlen): die bisherigen Rückkehrpfade, auch der kalibrierte Rückfall auf ID oder ganzen Namen bei persönlich Bekannten. Ebenso P18.

**GPT-U29-02 – P27 (`src/action_text.js`)**
- Der natürliche Satz nennt beim Angriff mit Annäherung das eigene Bewegungsziel `move_target` getrennt vom Angriffsanker:
  - anderes Ziel: „I close in on Goblin Lookout A and try Cleave on Goblin Lookout B.“;
  - `null`: „I close in and try Cleave on …“;
  - Band: „… on the MEDIUM band where Goblin Lookout B stands.“
- Eine alte Auswahl ohne das Feld behält den bisherigen Satz.
- Einordnung: Der HUD-Composer sendet Schritt und Angriff als Phase; deren Sätze nannten die Schritte schon getrennt. Betroffen waren Auswahlen der Form `attack` + `approach` + `move_target`, die als Format zulässig sind und von der Prüfung angenommen werden.

**GPT-U29-03 – P04 (`src/v4/scene_handles.js sceneSprint`)**
- Ein Sprint ohne Ziel bewegt sich nur unter den sichtbaren taktischen Gegnern, in beiden Schritten und in der Endbedingung.
- Ein verdeckter oder voll gedeckter Gegner wird nicht mitbewegt und beendet den Sprint nicht. Er erscheint auch nicht in der Vorschau oder in den Buchungen.
- Der Schritt aus P01 und die Distanzarchitektur sind unverändert.

### 14.2 Tests

Rot/Grün: Jeder neue Zielfall ist am Stand `a95b8ca0` rot und nach der Korrektur grün.

| Datei | Inhalt | Ergebnis |
|---|---|---|
| `tests/v4/user29_ap4_identity.test.js` | Original #152 legt den Jungen an (mit und ohne ID). Gegenproben: ohne eigenen Ref, ohne Jungen in der Antwort, gleiche Arbeit, Wiedererkennung. `returning`: Wiedererkennung, bekanntes Merkmal, beliebiges Zitat, Zitat nicht in der Antwort. Anwesender Namensvetter mit drei Schutzfällen. Erstes Treffen des Hörensagen-Tam. Diagnose | 7/7 |
| `tests/v4/user29_ap5_hud.test.js` | GPT-U29-02: anderes Ziel, `null`, gleiches Ziel, Altauswahl, Band je drei Varianten, HUD-Phase | 10/10 |
| `tests/v4/user29_ap1_movement.test.js` | GPT-U29-03: sichtbar LONG neben verdeckt ENGAGED; sichtbar neben voll gedeckt (näher und weg); Vorschau und Buchung ohne Verdeckte. Schutz: sichtbares Feld wie bisher, sichtbarer ENGAGED-Gegner beendet weiter, nur Verdeckte = kein Sprint | 8/8 |
| `npm run test:core` | Regression des Personen- und Bewegungspfads | 4100/4100 |
| `npm run test:ui` | HUD/Composer | 299/299 |

Core, UI, Replay und `hud_matrix` liefen vor einer letzten Einengung der Wiedererkennungswörter: „back“ zählt nur noch als „came/was back“, nicht als Ort („at his back“). Diese Änderung betrifft nur `returning` und damit nur P17-Zeilen; die Korpora enthalten kein solches Feld. Danach liefen die betroffenen Dateien gezielt: `user29_ap4_identity`, `r282_k5`, `user29_ap5_hud`, `user29_ap1_movement`, `ui/u28_area_anchor`, zusammen 39/39.

Ein Altschutzfall schlug im ersten Durchlauf an: `r282_k5` E9-02. Ein Ref, der nur den Namen wiederholt („Dole Merrow“), darf nach Arch-P3/4 keinen zweiten Menschen anlegen. `ownRef` schließt bloße Namen jetzt aus, danach ist der Fall grün.

**Replay** (gezielt wegen möglicher mechanischer P17/P04-Wirkung; keine historische Neuuntersuchung)
- Batch: 0 von 2235 Fällen gegenüber `a95b8ca0` verändert.
- Modern: 0 mechanische Abweichungen und 0 Promptänderungen gegenüber `a95b8ca0`; Stand wie zuvor (19 offen plus `vale-242#34`).
- Keine neue oder geänderte Annahme in `accepted.json` / `modern_accepted.json`.

**ST**: isolierter Modus `hud_matrix` **98/98**, danach `smoke:st:clean`. Die anderen ST-Modi sind von den Änderungen nicht berührt und liefen nicht erneut.

Die vollständige Release-Suite lief ohne sachlichen Anlass nicht erneut: Batch und Modern sind unverändert, Core und UI grün.

### 14.3 Verbleibende Grenzen

- P17 bleibt evidenzgebunden. Ohne eigenen Ref der Zeile, ohne widersprechende Arbeit oder ohne die Person im Text bleibt ein Namensvetter offen (`identity_ambiguous`), statt eine Person zu raten. Ob der Extraktor `distinct_from`, `returning` und eigene Refs natürlich setzt, ist weiter ungeprüft.
- Der kalibrierte Rückfall bei persönlich Bekannten (ID oder ganzer Name ohne gesonderten Beleg) bleibt bewusst erhalten.
- P27 betrifft den Satz, nicht die Ausführung: Die typisierte Auswahl bleibt die Autorität.
- P33 und die Beobachtungspunkte aus §13.3 sind unverändert offen und im nächsten Test zu beobachten.

### 14.4 Status

Implementiert und intern technisch geprüft. Eine kurze GPT-Diffprüfung der Korrekturen steht aus (§14.5). Keine Spielfreigabe, kein Merge.

### 14.5 Kurze GPT-Diffprüfung (Vorlage)

Diff: `a95b8ca0..a4274641`, drei Quelldateien, drei Testdateien. Bitte prüfen:
1. P17 `newBearer`: Genügen die vier Belege zusammen und sind sie eng genug? Es soll keine pauschale Regel nach Ort oder Beruf entstehen.
2. P17 `recognition`: Ist die Wortliste der Wiedererkennung angemessen? Ist das bekannte Merkmal (Arbeit) als Rückkehrbeleg vertretbar?
3. P17 anwesender Namensvetter: drei Belege zusammen; die eigene ID und dieselbe Arbeit halten die Anwesende. `ownRef` schließt bloße Namen aus (E9-02).
4. P27: Altauswahl ohne `move_target` unverändert; `null` nennt niemanden.
5. P04: Sichtbarkeitskreis nur in `sceneSprint`; Zielsprint unverändert.

### 14.6 Vorbereitung des nächsten persönlichen Usertests

Nur nach ausdrücklicher Nutzerentscheidung. Hier nichts installiert.

- **Build:** `experiment/287-architecture-simplification` am Commit `a4274641`, Engine `4.3.0-c.6.6.288`, vollständig einschließlich `content/names/npc_names.json`. Die Installations-SHA beim Test festhalten.
- **Narratorkarte:** Die Kartenbeschreibung durch `content/narrator/Avereth_Narrator_Contract_v4.txt` (Revision `.288`) ersetzen. Die bisherige Karte mit `.282` wird als veraltet gemeldet.
- **Lorebook:** v0.15, unverändert.
- **Spielstand:** neuer Spielstand empfohlen. Keine Save-Migration; alte Chats sind nicht unabhängig freigegeben.
- **Gezielt beobachten:**
  - P17: Namensvetter, Wiederkehr, neue Namen; `#audit` zeigt `identity_ambiguous`.
  - P04/P01: Sprint und Schritt vor dem Kampf, auch mit verdeckten Gegnern.
  - P27: natürliche HUD-Sätze bei Schritt plus Flächenangriff.
  - P33: Bossbelohnung, ob ein echter Zusatzfund verloren geht.
  - Außerdem P05, P06, P11, P12, P14–P16/P30, P29 und P31 wie in §12.
- **Nach dem Test:** Chat-Export und ST-Log wie bei User29 archivieren, ohne persönliche Profildaten.


### 14.7 Abschließender unabhängiger GPT-Diffreview – 13.12.2026

**Alle drei Restkorrekturen angenommen. GO-Empfehlung für den persönlichen Architektur-Usertest auf `a4274641cf237beeb6bddd2138c766fb69489767`.** Der User29-Patch ist damit unabhängig statisch gegengeprüft; keine weitere Korrekturschleife empfohlen. Die tatsächliche Spieltest- und spätere Architekturfreigabe bleibt beim Nutzer.

- Remote: main `c20f936807d2c635a30464a7cb3331976497b2a7`, Experiment `a4274641cf237beeb6bddd2138c766fb69489767`. Geprüft wurde der tatsächliche Korrekturcommit gegen `a95b8ca0`: drei Quelldateien, drei Testdateien und Build-Dokumentation; keine Änderungen an Replay-Annahmedateien, Vertrag oder sonstiger Mechanik.
- P17: Original #152 legt den Jungen mit eigenem ref und widersprechender Arbeit als Namensvetter an; Holzfäller unverändert. `ownRef` schließt bekannte IDs und bloße Namen aus. Schutzfälle für fehlende Referenz, fehlenden Personenbeleg, gleiche Arbeit, Wiederkehr und anwesenden Namensvetter vorhanden. `recognition` prüft tatsächliches Zitat und Wiedererkennungswörter bzw. bekanntes Merkmal; „at his back“ ist kein bloßer back-Treffer mehr. Das ist eine pragmatische Evidenzheuristik, keine semantisch eindeutige Identitätsauflösung: Name und Rollenwort müssen nicht syntaktisch verbunden sein, und Wörter wie again/same können auch anderen Sachverhalten gelten. Keine weitere vorsorgliche Regex-/Identitätsrunde; natürliche Fehlzuordnungen beobachten. Bestehende kalibrierte Rückkehrpfade bewusst erhalten.
- P27: `Object.hasOwn(s,'move_target')` unterscheidet fehlendes Feld von explizitem null; abweichendes Bewegungsziel und Angriffsanker werden getrennt genannt. Gleicher Anker/Legacy und HUD-Phase geschützt. Keine mechanische Änderung.
- P04: ein gemeinsamer sichtbarer Zielkreis `seen` für beide Schritte, Abbruch und daraus folgende Bandänderungen; verborgene und voll gedeckte Gegner blockieren oder verändern den Sprint nicht. Tests prüfen Vorschau, Buchung, Rückzug, sichtbaren ENGAGED-Gegner und ausschließlich verborgene Gegner. Bestehende Schrittmechanik P01 unverändert.
- Testangaben aus §14.2: Core 4100/4100, UI 299/299, Batch 0/2235 Änderungen, Modern unverändert, isoliert ST hud_matrix 98/98. Letzte P17-Wortlistenpräzisierung danach gezielt 39/39. GPT hat die Diffs und Testassertionen statisch geprüft, keine eigenen Testläufe ausgeführt. Vollständige Release-Suite nicht nochmals nötig; bestehende offene Replays bleiben ausdrücklich offen.
- Nächste Etappe nach [Roadmap](../07_ROADMAP_NACH_10B_ENTWURF.md): persönlicher Architektur-Usertest, parallel getrennte UI-Designforschung und Fachplanung der gemeinsamen Kampfgeometrie; noch keine Produktimplementierung dieser beiden Vorhaben. Engine und Narratorkarte .288, Namensdatei mitinstallieren, Lorebook v0.15 unverändert, neue Kampagne. P33 und natürliche Modellgrenzen beobachten. Keine automatische allgemeine Produktübernahme oder Save-Migration.

Keine Produktänderung durch diesen Review.
