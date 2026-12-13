# Build .288 (Experiment) · User29-Verbesserungspatch P01–P35

Grundlage auf `main`:
- Fachplan `recherche/AVERETH_USER29_VERBESSERUNGSPATCH_FACHPLAN.md` mit den Entscheidungen E1–E7, F1–F10 und den GPT-Korrekturen FP01–FP09, §15 und §16;
- Runreview und Gegenreview `testrun_10b/user-20261212-092111-287/`.

Umsetzungs- und Abnahmebericht auf `main`: `recherche/AVERETH_USER29_VERBESSERUNGSPATCH_UMSETZUNG_UND_ABNAHME.md`.

Status: **implementiert und intern technisch geprüft** auf `experiment/287-architecture-simplification`. Noch nicht unabhängig abgenommen und nicht für Spieltests freigegeben. Kein Produktstand.

Ausgangsstand ist `e8f4cf8c` (Engine `4.3.0-c.6.6.287`). Endstand: Engine `4.3.0-c.6.6.288`, Narratorvertrag `Contract revision: 4.3.0-c.6.6.288`.

Weitere Versionen:

| Bereich | Version |
|---|---|
| Extractor | `extract-6.1-exp-u29` |
| Deltas | `delta-2.1-exp-u29` |
| Brett | `board-5.9` |
| Planner | `plan-c0.8-exp-arch4` (unverändert; die Hilfe-Anfrage ist nur im Regelwerk-2-Prompt) |

P03 bleibt zurückgestellt.

| Commit | Arbeitspaket | Punkte |
|---|---|---|
| `b3f22a7a` | AP3 | P14 STA-Rast 50 %/h, P15 STA unterwegs 10 %/h, P16 `#passives accept/decline` |
| `df3c341f` | AP2 | P07 eigene Preisbedingung, P08/P09 wählbare Angebote vor Auskunft, P10 Währung aus dem Text, P11 bezahlte Behandlung, P12 Gildenverwahrung, P13 Verkäufername |
| `718f94ef` | AP7 | P35 Denk-Tags, P33 Engine-Gaben ohne zweites Bodenobjekt, P34 zurückgelassene Tote |
| `13016c8d` | AP4 | P22 aktiver Tod, P20 Selbstvorstellung, P21 Erinnerungsquelle, P19 Abgang, P17 Identität/Namensvettern, P18 Namensvorrat |
| `f4c5ceaa` | AP1a | P01 Schritt ohne Pflichtziel, P02 Schrittziel neben Flächenangriff, P04 Sprint vor dem Kampf, P05 Startpositionen der Begleiter |
| `523e9ed0` | AP1b | P06 Kampfhilfe einer anwesenden Person |
| `440f3354` | AP5 | P23–P30 Anzeige im HUD und in den Systemmeldungen |
| `7741172d` | AP6 | P31 erledigte Aufträge im Brettprompt, P32 verkürzte Ortskopie im Habitat |
| folgend | Abschluss | Version .288, zwei Korrekturen aus der Schlussabnahme (P27, P04), ST-Haken, Abschlusstest, Dokumentation |

## Korrekturen aus der Schlussabnahme

- **P27 Sendeklick:** Der Klick auf „Aktion senden“ mit leerem Feld füllte noch die HUD-Beschriftung ein; nur `reserve()` setzte den natürlichen Satz. Jetzt füllt auch der Klick den Satz ein (`action_composer.js`). Der Brettkarten-Klick sendet daher „I take on the contract: …“. Ein Titel mit eigenem Satzzeichen bekommt keinen zweiten Punkt.
- **P04 Sprint-Knopf vor dem Kampf:** `action_input.js` bot den Sprint vor dem Kampf an, aber der Composer-Filter außerhalb eines Kampfes ließ nur Angriffe und Schritte durch. Gefunden hat das der isolierte ST-Lauf (`hud_matrix`, `warrior-pre-MEDIUM-aware-sprint-hud`). Der Knopf steht jetzt unter „Kampf beginnen“.

Für beide gibt es UI-Tests (`tests/ui/u28_area_anchor.test.js`), die ohne die Korrektur rot waren.

## Restkorrekturen nach dem GPT-Review (GPT-U29-01 bis 03)

Ohne Versions- oder Vertragsänderung:
- **P17 (`world.js`):**
  - Ein nur vom Hörensagen bekannter Namensträger erhält einen neuen Namensvetter (`newBearer`), wenn alles zusammenkommt: eigener Ref der Zeile, widersprechende Arbeit, die Person mit Namen und Arbeit in der Antwort, keine Wiedererkennung.
  - Original #152: Der Physicker-Gehilfe Tam wird angelegt, der Holzfäller bleibt unberührt.
  - `returning` zählt nur als Wiedererkennung mit Wiederkehr- oder Gleichheitswort oder bekanntem Merkmal (`recognition`).
  - Ein Anwesender bleibt er selbst, außer bei klarer Einführung eines neuen Trägers anderer Arbeit mit eigenem Ref.
  - Ein Ref, der nur der Name ist, setzt niemanden ab (E9-02).
- **P27 (`action_text.js`):** Der Angriff mit Annäherung nennt `move_target` getrennt vom Angriffsanker (`null`: niemanden); eine Altauswahl ohne das Feld bleibt wie bisher.
- **P04 (`scene_handles.js sceneSprint`):** Ein Sprint ohne Ziel bewegt sich und endet nur über sichtbare taktische Gegner; Verdeckte und voll Gedeckte bleiben außen vor, auch in der Vorschau.

## Was der Spieler sieht (AP5)

- **HUD-Nachricht (P27):** Eine HUD-Aktion ohne eigenen Text schreibt einen natürlichen Satz als Spielernachricht, z. B. „I go for the Goblin Spearman B.“ oder „I ask Harsk what they'd give for my …“. Die Engine-Bezeichnung der Wahl steht für Erzähler und Extraktor in einer eigenen Zeile `HUD SELECTION (the engine's record of his choice, not his words)`. Selbst getippte Texte und alte Chats bleiben unverändert (Merkmal `generated`).
- **Flächenangriff (P23, P24):** Der Hinweis nennt, was die Engine erst bei seinem Zug prüft. Die Kampfzeile lautet „→ Band ENGAGED (Anker: Goblin Spearman B) · 2 getroffen“.
- **Deckung (P25):** Teildeckung erscheint nur, wo sie wirkt.
- **Ablehnungen (P26):** `src/v4/rejection_visibility.js` ordnet jede Regel `player`, `detail` oder `audit` zu. Das Panel zählt nur, was der Spieler wissen muss; `#audit` zeigt alles.
- **Ortskette (P28):** „Duskreach · Ashbridge countryside · Quarry Wood …“, in der Stadt „Ashbridge · Adventurers' Guild hall“.
- **Ältere Hinweise (P29):** Unter „Wege & Ziele“ liegen ältere Hinweise eingeklappt, wenn ihr Thread erledigt ist, ihr Vertrag geschlossen ist oder sie älter als 7 Spieltage ohne Bezug sind. `#go` erreicht sie weiter.
- **Rast und Passiv (P30):** Die Panels zeigen Spielertext wie „Rast 120 Minuten · jetzt Tag 1, 13:17 · erholt: HP 28→53/125, STA 85→100/100“ oder „Neue Passive: …“. Die Narratorzeilen im Record bleiben unverändert.

## Tests

Neue Testdateien:
- `tests/v4/user29_ap1_movement`, `_ap1_party_line`, `_ap1_helpers`;
- `_ap2_trade_reader`, `_ap2_paid_treatment`, `_ap2_guild_custody`;
- `_ap3_regen_passive`;
- `_ap4_active_death`, `_ap4_name_intro`, `_ap4_recall_source`, `_ap4_gone`, `_ap4_identity`, `_ap4_new_names`;
- `_ap5_hud`, `_ap6_board`;
- `_ap7_think`, `_ap7_engine_grant`, `_ap7_scene_behind`;
- `tests/ui/u29_trade_hud`, `u29_passive_command`;
- Abschluss: `tests/v4/user29_final_revision` (Rast und Passivbefehl mit Speichern, Neuladen, Fortsetzen, Regenerate, Swipe und Edit).

Fixtures:
- `tests/v4/fixtures/user29_287.json.gz` (User29-Chat #0–#152);
- `tests/v4/fixtures/user29_board_day1.json` (die erste Brettantwort von Tag 1 aus dem ST-Log).

Jedes Paket wurde rot gegen seinen Vorgängerstand geprüft. Die Replay-Abweichungen sind je Fall in `tests/replay/reference/accepted.json` und `modern_accepted.json` begründet; Kennzeichen sind `U29-P…` und `U29-AP…`. Die Referenzbasis bleibt `b7e4dc9a`.

Abschlussstand `test:release`: 4834/4834 Tests bestanden; die Korpusvergleiche melden weiter FEHLER. Die Ursache sind ausschließlich die schon an `e8f4cf8c` offenen Fälle:
- Batch: 257 offen, dieselbe ID-Menge wie vorher. 30 davon tragen zusätzlich nur das P15-Ereignis (STA unterwegs) und sind bewusst nicht angenommen.
- Modern: 19 offen plus der bekannte Fehlerfall `vale-242#34`.

Der Patch fügt keine nicht angenommene Abweichung hinzu.

## Grenzen

- Die natürliche Modellwirkung der neuen Prompt- und Vertragszeilen ist ungeprüft (keine Modellaufrufe). Betroffen sind P11, P17, P18, P19, P21, P27, P31, P33 und die Hilfe-Bitte von P06.
- Eine Spielerkarte in SillyTavern mit dem bisherigen Vertrag (`Contract revision: 4.3.0-c.6.6.282`, auch unter .287) wird als veraltet gemeldet. Der Narratorvertrag .288 (`content/narrator/Avereth_Narrator_Contract_v4.txt`) muss in die Kartenbeschreibung.
