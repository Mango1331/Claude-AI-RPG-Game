# Forschung H – Beleg 02: Restideen aus Fachplänen und Fachberichten

**Stand 30.11.2026 · main `f8a2047` (gelesen) · Produkt .276 `d2a4ba58` (Codestichproben).** Konsolidiert die fünf Rohsichtungen im Ordner [`rohsichtung/`](rohsichtung/) und ordnet sie dem Register im [Hauptbericht §4](../AVERETH_276_FORSCHUNG_H_HISTORISCHE_IDEEN_UND_ENTSCHEIDUNGEN.md#4-kompakte-aktuelle-übersicht-offene-und-zurückgestellte-ideen) zu.

## 1. Umfang der Sichtung

| Rohsichtung | Quellen | Einträge | verworfen | offen | zurückgestellt | umgesetzt | ersetzt | teilweise | ungeklärt |
|---|---|---:|---:|---:|---:|---:|---:|---:|---:|
| [1 Handel, Zahlung, Markt, ältere Technik](rohsichtung/1_handel_technik.md) | 16 Fachpläne/Reviews, 2 Zahlungsanalysen | 149 | 67 | 43¹ | 23 | 7 | 5 | 2 | 1 |
| [2 Kampf, Monster, Beute, Stealth, Party](rohsichtung/2_kampf_monster_party.md) | 12 Fachpläne/Reviews, 5 Berichte | 148 | 36 | 43 | 29 | 20 | 14 | 4 | 2 |
| [3 NPC, PULSE, Welt](rohsichtung/3_npc_pulse_welt.md) | 21 Fachpläne/Reviews, 7 Berichte | 126 | 42 | 35 | 13 | 11 | 14 | 3 | 8 |
| [4 HUD, Spielfluss, Board, Camp](rohsichtung/4_hud_spielfluss.md) | 11 Fachpläne/Reviews, 6 Berichte, Brief 08 | 155 | 51 | 31 | 32 | 21 | 6 | 6 | 8 |
| [5 Architektur, Orte, Performance, Progression](rohsichtung/5_architektur_progression.md) | 26 Berichte | 230 | 65 | 35 | 36 | 38 | 14 | 17 | 25 |
| Eigene Sichtung (§6) | 5 Produktdiff-Reviews .160–.192 | – | – | – | – | – | – | – | – |
| **Summe** | alle 65 Dateien in `patch_plans_10b/`, 46 Berichte in `recherche/` | **808** | **261** | **187** | **133** | **97** | **53** | **32** | **44** |

¹ Plus ein Eintrag „offen/zurückgestellt“. Sichtungen 1–4 zählen den Status **laut Quelle** (spätere Ablösung in eigener Spalte), Sichtung 5 den **Gesamtstatus nach späteren Quellen**. Die Zahlen sind deshalb nur als Größenordnung vergleichbar. Laut Sichtung 1 sind von deren 43 „offenen“ Punkten nach späteren Dokumenten 10 umgesetzt, 4 ersetzt und 5 teilweise erledigt.

**Arbeitsweise der Sichtung:** je Themenblock ein einmaliger Lesedurchgang über Überschriften und Entscheidungssprache; Zitate maschinell gegen die Quelle geprüft (wörtlich, höchstens 20 Wörter); Codehinweise per Suche im read-only .276-Checkout. Keine Gegenprüfungskaskade. Die Tabellen sind Rohmaterial: maßgeblich für Status und Zuordnung ist dieser Beleg mit den Korrekturen in §2.

## 2. Eigene Nachprüfung und Korrekturen

| Aussage der Rohsichtung | Nachprüfung am Code/Quelle | Ergebnis |
|---|---|---|
| 2 Nr. 74, 117, 118, 121: E-Waffen-Rangbruch (F-exceptional 22 > E 20) und F-fine-Schild 4/3 seien offen; `items.js:287` kenne Sonderwerte nur für F | `content/gear.json:672–680`: `f_shield_fine_def: 5` (.198), `e_weapon_values`; `items.js:286` nutzt `e_weapon_values` für E-Waffen; [E-Fachentscheidungen .263](../AVERETH_263_E_RANK_FACHENTSCHEIDUNGEN.md) Tabelle: E 20/25/31 | **Korrigiert → ersetzt/umgesetzt** (.198, .263). Die „Umfassend“-Variante lebt nur als D+-Orientierung (×1,4) in Forschung E weiter |
| 3 Nr. 23/24: getrennte Zähler und absoluter Bonus am 07.11. verworfen, in .269 faktisch eingeführt | `rules.json` `pulse.additive` (Grundwert 3, Bereichszuschläge, +1 je Fehlwurf bis 10, Kappe 40) mit Zählbereichen; [Abnahme .269 AP1](../AVERETH_269_USER19_PULSE_KONTINUITAET_ABNAHME.md#ap1--pulse) | **Bestätigt.** Nutzerentscheidung 29.11.; Kanon §8 beschreibt weiter nur die relative Formel von .162 → Hauptbericht §5.2 |
| 2 Nr. 39: Fluchtmalus weiter −10 je zusätzlichem Verfolger | `combat.js:1350` `- 10 * (from.length - 1)` | bestätigt |
| 2 Nr. 101: Elite-Text verspricht Traits ohne Mechanik (A4) | `monsters.json:546` `elite_boss_text` | bestätigt |
| 2 Nr. 85: Bogen ändert keinen Kreaturangriff (D2) | `engine.js:557` | bestätigt |
| 2 Nr. 70: Passive Stone als Beute weiter verweigert | `commands.js:1285–1286` | bestätigt |
| 1 Nr. 50: „Verhandeln“ übernimmt keine HUD-Teilmengen | `ui_trade.js:49` (`trade.ask` nur mit Angebot) | bestätigt |
| 3 Nr. 36: Lernen bleibt PULSE-ausgeschlossen | `pulse.js:35`, `:128` | bestätigt |
| 3 Nr. 43: Erzählerausnahme nennt bei Mehrzielverträgen das erste Objective | `envelope.js:173` | bestätigt |
| 5 Nr. 14/37: Rabattsperre fällt durch übereinstimmendes `agreed_cp` ohne eigenen Zahlbeleg | `trade.js:123–124` | bestätigt (offen, IK-E11) |
| 5 Nr. 155: `world.js` als Kopplungsstelle | 4 168 Zeilen, 80 Vorkommen `cPath` | bestätigt |
| 1 Nr. 34 / K01: Board-Fastpath „Besitzstand“ | `board.read` als HUD-Aktion; erneutes Lesen läuft mit Erzählung, nur Fehlerpanel ohne LLM (`runtime.js:592–598`) | **präzisiert → teilweise** (IK-F05) |
| Kanon/Delivery: Board erzeuge bei Profil ≠ Jagd zwei Lieferungen (`guild.js:720`) | Neue V4-C-Ruleset-2-Kampagnen setzen `profile: count_hunt_clear` (`runtime.js:778`) → `noDelivery` | **ruhend bestätigt**; die Zweierquote betrifft nur Altprofile |

Nicht einzeln nachgeprüft wurden die übrigen Codehinweise der Rohsichtungen; sie bleiben als „laut Sichtung“ gekennzeichnet.

## 3. Zuordnung der noch offenen Rohpunkte zum Register

Kurzform `Sichtung:Nr`. Bereits umgesetzte, ersetzte oder verworfene Rohpunkte sind nicht aufgeführt (verworfene → Entscheidungsgedächtnis im Hauptbericht §5).

| Register | Rohpunkte |
|---|---|
| IK-A01 Vorschlagskarte / Ortswahlfeld | 4:H4-020, H4-031 |
| IK-A02 Swipe-Semantik und -Freiheit | 4:H4-054, H4-055 |
| IK-A03 Bedien- und Hostoptionen | 4:H4-128, H4-131, H4-132, H4-134, H4-140, H4-147, H4-069 |
| IK-A04 Gröbere Orts-/Dungeonanzeige | 4:H4-029, H4-079, H4-062; 5:56 |
| IK-A05 Weitere Routineautonomie | 4:H4-019, H4-025, H4-028, H4-081 |
| IK-B01 PULSE Paket D | 3:5, 15, 19, 36, 38, 39, 40, 47; 4:H4-138 |
| IK-B02 Bekannte NPCs in PULSE, Gesprächsschutz | 3:52, 53, 54, 55 |
| IK-B03 Uhren | 3:107, 109 |
| IK-B04 Wissensverbreitung | 3:110 |
| IK-B05 Story Sifting | 3:114 |
| IK-B06 Tagesroutinen | 4:H4-094 (Teil); Beleg 01 W3 |
| IK-B07 Route/Lager/Rast unterwegs | 3:7, 9, 42; 4:H4-135 |
| IK-B09 Wetter/Ressourcen | 3:50 |
| IK-B10 Städte-Grundgerüst/Stadtgenerator | 5:217 |
| IK-C01 E4 Salienz/Pin/Haltung | 3:67, 68, 69, 88, 94; 5:96 |
| IK-C02 E5 Eigeninitiative | 3:57, 79; 5:117 |
| IK-C03 Bogen-Gedächtnis | 3:92 |
| IK-C04 Flirt/Romantik, Vergessen | 3:96, 97 |
| IK-C05 NPC-Entwicklung | 2:131 |
| IK-C06 Kontinuitäts-Restfälle | 3:73, 75, 76, 78 (Kontextteil → F), 80–86, 89, 99, 100, 104–106; 2:132 |
| IK-C07 Gedächtniskorrektur durch den Spieler | 4:H4-024, H4-044 (Teil), H4-045 |
| IK-D01 Delivery/Escort | 5:170; Beleg 01 Q7 |
| IK-D02 Zielfamilien/Meilensteine | Beleg 01 Q6/K07; 5:171 (Teil) |
| IK-D04 Dungeonvielfalt | 2:61, 75; 5:185; 4:H4-094 (Verzweigungen, siehe Kanon §7 D1a) |
| IK-D05 Board mit Weltbezug | 4:H4-074, H4-075, H4-089 |
| IK-E01 D+ und E-Reste | 5:172, 178, 187, 188, 191, 192, 193, 194, 195, 201, 202, 204, 205, 208, 210, 211, 213, 214 |
| IK-E02 Annäherung | 2:35, 36, 37; 4:H4-064 |
| IK-E03 Aktionsökonomie-Erweiterungen | 2:4 (→ G06), 10, 16, 28, 29, 30; 4:H4-014, H4-080 |
| IK-E04 Kampfbalance-Messpunkte | 2:14, 17, 19, 21, 23, 31, 32, 33, 39, 40, 42, 43, 44; 4:H4-011 |
| IK-E07 World-Skills | 3:116 |
| IK-E05 Summons | 3:117 |
| IK-E09 Kapitulation/Verhandlung | 2:125, 126, 127, 128 |
| IK-E10 Engine-Shop und Standardsortimente | 1:17, 19, 21–28, 32, 33, 35, 51, 82, 83, 104; 4:H4-006, H4-034, H4-035, H4-037, H4-039, H4-120; 5:23 |
| IK-E11 Zahlung/Handel Restregeln und Bedienung | 1:13, 36, 49, 50, 67, 68, 70, 71, 96, 102, 103, 105, 108, 109, 125, 126; 4:H4-021, H4-022, H4-032, H4-033, H4-036, H4-040, H4-041, H4-042, H4-113–H4-116; 2:15; 5:13, 14, 34–38, 138 |
| IK-E12 Bossloot-Erweiterungen | 2:63, 65, 69, 70, 71, 73 |
| IK-F01 Zustandsverdichtung | Beleg 01 T2 |
| IK-F02 Altpfad-Rückbau | 1:113, 114; 5:16, 84, 145, 153 |
| IK-F03 Combat-Extractor-lite | Beleg 01 K18 |
| IK-F04 Kontext/Token | 3:78, 118; 4:H4-071, H4-083, H4-097; 5:103, 104, 106, 112, 121, 122, 165 |
| IK-F05 Board-/Angebots-Fastpath | 1:34, 35; 4:H4-052 (Extractor-Skip) |
| IK-F06 Spielgefühl-/Nutzungskennzahlen | 3:119, 120; 4:H4-095, H4-096, H4-136 |
| IK-F07 Objektidentität Rückgabe | Beleg 01 Batch28 |
| IK-F08 Architektur-Restarbeiten | 5:20, 92, 99, 100, 119, 150, 151, 154, 155, 156, 164, 168 |
| IK-F09 Validierungs-/Autoritätsreste | 5:3, 6, 18, 19, 24, 33, 47, 49, 53, 63, 66, 68, 82, 129, 132, 133, 135, 139, 141, 146, 147, 166 |
| IK-F10 Modell-/Schema-Experimente | 5:108, 109, 113, 118, 158, 169 |
| IK-F11 Technik-Beobachtungsfälle | 1:131, 132, 148, 117, 118, 120, 121; 2:13, 92, 93, 94; 3:43, 44, 45, 46; 4:H4-004, H4-015, H4-016, H4-017, H4-077, H4-082, H4-109, H4-110 |
| IK-G01 Sapienz/Lage/Populationen | 2:102, 103, 104, 105, 114, 115, 116 |
| IK-G02 Signaturen/Bossphasen | 2:106, 108, 109, 110, 111 |
| IK-G03 Funde/Camp | 2:61 (Hort); 4:H4-093, H4-099, H4-100, H4-101, H4-104, H4-105 |
| IK-G04 Stealth S2 | 2:48–53, 58 |
| IK-G05 Monster-Restpunkte | 2:78, 79, 84, 85, 90, 100, 101 |
| IK-G06 Naturgefahren | 2:4 |

## 4. Begriffs- und Kennungskollisionen

Ergänzt die Sichtung 3 §4 um die in den Steuerdateien beobachteten Fälle.

| Kürzel | Bedeutungen | Folge |
|---|---|---|
| K1 / K01 | Main/Minor (33er-Liste) · Engine-only-Board (20er-Liste) | Alias im Register immer mit Liste angeben |
| D1–D13 | Party D1–D12 · UI D1–D11 (D9 Fallen) · Living Dungeons D1 = B5, D1a–d · Ortsbuch D2–D6 · NPC-E2/E3 D1–D13 · Pilot-01 „D3“ · D-Rang · Forschung D | Nie ohne Quellenkürzel zitieren |
| E0–E11 | NPC-Etappen E0–E5 (frühere NKA-Zählung bis E6) · UI-Etappen E0–E11 · E-Rang · Stabilisierung E-1–E-5 · Forschung E | dto. |
| S1/S2 | Stealth S1/S2 · natives Streaming S1 (.204) · Zahlungsstufen S1/S2 (.144) | dto. |
| F1–F12 | UI-Entscheidungen · F1 Rückweg ohne PULSE · F-Rang · Forschung F · Folgepatch F1–F3 (.142) | dto. |
| A/B/C/D-Pakete | PULSE A–D · Monster A/B/C · Fachpläne A/B/C 14.11. · USER07 A/B/C · .221 A–D · Tiefenanalyse A–C · Forschung A–H | dto. |
| C1–C14 | Chase C0–C3 · Complexity C1–C3 · Monster C1–C4 · Reviewbefunde C1–C14 (.275) | dto. |
| P1–P10 | Performance P1–P6 (8.2) · Preisbelege P1a–P1g · Validierung P1–P10 (.251) · Prioritätsklassen P1–P3 | dto. |
| „Bestiarium“ | M-A: großes Arten-Bestiarium als Inhaltsdatenbank (abgelehnt 28.10.) · UI-I4: Spieleransicht erworbenen Wissens | UI-I4 ausdrücklich „keine Artendatenbank“ |
| „141-Punkte-Sammlung“ | Verlinkt wird `0ebf449`, dort steht nur der verdichtete Index | Linktext anpassen |

## 5. Eigene Sichtung der fünf nicht zugeteilten Produktdiff-Reviews

| Review | Restpunkte laut Quelle | Stand / Register |
|---|---|---|
| [.160 Fix User04](../../patch_plans_10b/REVIEW_FIX160_PRODUKTDIFF_GPT.md) | N2 leicht höherer Pflichtkontext (43–64 Tokens); N3 Dungeonfragen bei mehreren Referenzen; „offen und getrennt“: Mischsuche, verbrauchtes Knochenobjekt, Gildenpersonal, ausgeschriebene Pre-Reset-Quests | PULSE und Gildenpräsenz später umgesetzt (.162 ff., E2-A); Knochenobjekt = 4:H4-016 → IK-F11; Kontext → IK-F04 |
| [.187 drei Etappen](../../patch_plans_10b/REVIEW_BATCH187_DREI_ETAPPEN_PRODUKTDIFF_GPT.md) | Bezahlte Arbeit des Anbieters fällt durch `paidWorkLine` als „work“ heraus; bewusst enge zweite Wortprüfung (`DEED` nur am Zeilenanfang) | Enge Grenze, kein Folgeauftrag gefunden → IK-F11 |
| [.190 Architektur GPT](../../patch_plans_10b/REVIEW_BUILD190_ARCHITEKTUR_PRODUKTDIFF_GPT.md) und [.190 Gesamtarchitektur Opus](../../patch_plans_10b/REVIEW_BUILD190_GESAMTARCHITEKTUR_OPUS.md) | G1 Ebenenwechsel ohne Abstiegswort, G2 gesperrter Raum über fremden offenen Zugang, R5 Halt in fremder Stadt; Tannery-Rows-Formulierungsklasse; Erzähldrift über mehrere Züge | G1/G2/R5 laut Opus-Review in .191 behoben; Formulierungsklasse und Erzähldrift sind Beobachtungspunkte → IK-F11 |
| [.192 Kontrollprüfung](../../patch_plans_10b/REVIEW_BUILD192_GPT_KONTROLLPRUEFUNG.md) | Angriff mit Annäherung: fünf von sieben Fällen Konter/Lauer ohne eigenen MOVE; Beobachtung B5-Ebenenwechsel und Boss | Konter/Lauer → IK-E02; natürliche B5-Abnahme als Beobachtung im Kanon-Kontext |

## 6. Dubletten

Die Rohsichtungen enthalten je einen Abschnitt „Dubletten und Überschneidungen“ ([1 §4](rohsichtung/1_handel_technik.md#4-dubletten-und-überschneidungen), [2 §4](rohsichtung/2_kampf_monster_party.md#4-dubletten-und-überschneidungen), [3 §4](rohsichtung/3_npc_pulse_welt.md#4-dubletten-und-überschneidungen), [4 §4](rohsichtung/4_hud_spielfluss.md#4-dubletten-überschneidungen-und-zuordnung-zu-ui-i1i8), [5 §4](rohsichtung/5_architektur_progression.md#4-dubletten-und-überschneidungen)). Die Registerzeilen in §3 lösen sie auf: Jede mehrfach auftauchende Idee hat genau eine IK-Zeile. Die stärksten Mehrfachfundstellen sind Engine-Shop/Standardsortiment (vier Pläne, drei Berichte), Zahlungsbelege P1 (Architekturaudit, Opus-Gegenreview, Stabilisierung .185), Uhren/Eigenleben (Recherche 28.10., NPC-Analysen, Roadmap E5) und die PULSE-Fehlwurfserie (viermal neu entschieden, zuletzt .269).
