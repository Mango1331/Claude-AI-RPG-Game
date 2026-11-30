# Avereth .276 – Forschung H: Konsolidierung der drei Berichte

**30.11.2026 · Forschung H abgeschlossen · Produktbasis .276 `d2a4ba58` (unverändert) · keine Implementierungsfreigabe.** Ergebnis: ein gemeinsames, maschinenlesbares [Ideen- und Entscheidungsregister](../ideenregister/README.md) mit erzeugten Übersichten. Die drei Ausgangsberichte bleiben unveränderte Belege.

## 1. Ergebnis in Kürze

- **Eine Quelle:** [`ideenregister/register.json`](../ideenregister/register.json). Daraus erzeugt [`04`](../04_IDEENKATALOG_REVIEWS_UND_PATCHPLAN.md) (kompakt), [`REGISTER.md`](../ideenregister/REGISTER.md) (ausführlich) und [`ZUORDNUNG.md`](../ideenregister/ZUORDNUNG.md) (Aliase, historische Kennungen). Werkzeug: [`register.py`](../ideenregister/register.py), weiterentwickelt aus dem Prüfer der Inventur.
- **134 Einträge:** 26 umgesetzt, 42 teilweise, 64 nicht umgesetzt, 2 ungeklärt. Getrennt davon der Entscheidungsstand: 37 beschlossen, 15 gewünscht, 40 vorgeschlagen, 8 zur Entscheidung, 34 zurückgestellt.
- **56 Entscheidungen (`ENT-01`–`ENT-56`):** 37 verworfen, 9 festgelegt, 5 ausgeschlossen, 4 ersetzt, 1 archiviert; 34 von Nutzer oder Kanon, 22 von Reviewern, Fachplänen oder als Arbeitsweise.
- **Nachvollziehbarkeit:** 409 historische Kennungen sind je genau einem Eintrag oder einer Entscheidung zugeordnet. Alle 362 Kennungen der drei Berichte stehen als qualifizierte Aliase im Register (136 Inventur, 134 Bericht D, 92 historische Ideen). Fünf Kennungen von Bericht D sind stillgelegt und verweisen auf ihren Zielort.
- **Steuerdokumente:** Kanon §8 PULSE redaktionell an .269 angeglichen; 01 mit verbindlichen Registerregeln; 03, 07, README, Forschungsindex und Fachplanarchiv verweisen auf das Register.

## 2. Dateistruktur

| Pfad | Inhalt | Pflege |
|---|---|---|
| `ideenregister/register.json` | Einträge, Entscheidungen, Vokabulare, Domänen, Alias-Präfixe, stillgelegte Kennungen, 82 Quellen und 409 historische Kennungen | von Hand, einzige Quelle |
| `ideenregister/register.py` | Prüfung und Erzeugung | Werkzeug |
| `ideenregister/REGISTER.md` | Detailansicht mit Besitzstand, Rest, Bedingung, Einwänden, Belegen | erzeugt |
| `ideenregister/ZUORDNUNG.md` | Alias- und Kennungszuordnung, Quellen | erzeugt |
| `ideenregister/README.md` | Kurzanleitung | von Hand |
| `04_IDEENKATALOG_REVIEWS_UND_PATCHPLAN.md` | kompakte Übersicht, UI-I1–I8 wortgleich, Entscheidungsgedächtnis | erzeugt |
| `07_ROADMAP_NACH_10B_ENTWURF.md` | strategische Auswahl, Forschung A–H; verweist auf Registerkennungen | von Hand |
| `recherche/AVERETH_276_FORSCHUNG_H_KONSOLIDIERUNG/migration.py` | einmalige Zusammenführung mit expliziter Zuordnungstabelle; danach wurde direkt im Register bereinigt | nur Herkunftsnachweis, nicht erneut ausführen |
| drei H-Berichte und Belegordner | historische Belege | unverändert |

## 3. Warum die drei Berichte unterschiedliche Zahlen haben

| Bericht | Zuschnitt | Einträge | Entscheidungen | Kennungen |
|---|---|---:|---:|---:|
| [Inventur (Auftrag B)](AVERETH_276_FORSCHUNG_H_IDEEN_UND_ENTSCHEIDUNGSINVENTUR.md) | alle erhaltenen Stichworte maschinell zugeordnet, einschließlich Umgesetztem; grobe Sammeleinträge | 98 | 38 | 409 |
| [Ideenregister (Auftrag D)](AVERETH_276_FORSCHUNG_H_IDEENREGISTER_UND_KATALOGPFLEGE.md) | Domänenregister mit Umgesetztem und Spielerwünschen User01–User20; drei Zeilen nur Verweise, UI-I1–I8 als eine Zeile | 103 Zeilen | 23 VERW + 8 FEST | – |
| [Historische Ideen](AVERETH_276_FORSCHUNG_H_HISTORISCHE_IDEEN_UND_ENTSCHEIDUNGEN.md) | nur offene und zurückgestellte Ideen aus 808 Rohpunkten; Umgesetztes nur in Belegen | 56 | 36 | – |

Das gemeinsame Register addiert nicht, sondern führt je fachlich eigenständiger Idee einen Eintrag: 98 Ideen aus Bericht D, die acht UI-I-Einträge und 28 Einträge, die nur Inventur oder historische Ideen getrennt führten (z. B. Bogen-Gedächtnis, PULSE Paket D, Preisbelege P1, Gildenboard- und Dungeon-Grundsystem). Eine Zielanzahl gab es nicht.

## 4. Kennungssystem

- **Einträge:** `DOMÄNE-NN` nach Bericht D (WELT, NPC, PARTY, KAMPF, MON, PROG, QUEST, HANDEL, PLAN, UI, TECH, PROZ); Ds Nummern bleiben erhalten, neue Einträge erhalten die nächste freie Nummer. `UI-I1`–`UI-I8` bleiben.
- **Entscheidungen:** neutral `ENT-NN`. Ds `VERW-`/`FEST-` kodierten die Art in der Kennung; da sich die Art ändern kann (#71: verworfen → ersetzt), ist die neue Kennung davon unabhängig. Die alten Kennungen bleiben als Aliase.
- **Aliase:** `INV:` (Inventur), `REG:` (Bericht D), `HIS:` (historische Ideen), z. B. `REG:VERW-03`, `INV:H-K05`, `HIS:IK-E02`.
- **Historische Kennungen:** die qualifizierte Form der Inventur (z. B. `33.W8`, `K20.K01`, `141.PRG.71`). Historische Dokumente wurden nicht umnummeriert.
- **Stillgelegt:** `NPC-01` → PROZ-01, `NPC-09` → UI-I3, `UI-05` → UI-I2, `UI-20` → ENT-17, `PROG-06` → ENT-04.
- **Forschung A–H:** eigenes, veränderliches Feld; keine Kennung hängt davon ab.

## 5. Wesentliche Zusammenführungen

- **PULSE:** Grundsystem (WELT-01, umgesetzt) und Paket D (WELT-15, teilweise) getrennt, damit offene Feinjustierung nicht als Lücke des Grundsystems erscheint.
- **Stealth:** S1 als Besitzstand, S2 als Rest in einem Eintrag (KAMPF-08, teilweise).
- **Quests:** Ds QUEST-01 aufgeteilt in neue Familien (QUEST-01), Meilensteine/alternative Lösungswege (QUEST-09) und Board mit Weltbezug (QUEST-10); Board- und Dungeon-Grundsystem als umgesetzte Einträge QUEST-08/QUEST-11.
- **NPC:** Bogen-Gedächtnis (NPC-10) aus der Technikzeile gelöst; Kontinuitäts-Restbefunde gebündelt (NPC-11); korrigierbares NPC-Memory als vom Nutzer gewünschte Richtung (NPC-08).
- **Journal:** Ds UI-05 in UI-I2 aufgegangen (Besitzstand `#journal`, Rest Erweiterung).
- **Entscheidungen:** Ds VERW/FEST, die V-Einträge der Inventur und die EV-Einträge zu 56 Entscheidungen verdichtet; Ds Festlegungen sind ENT-48–ENT-55.

## 6. Statuskorrekturen und geklärte Widersprüche

| Kennung | Widerspruch | Entscheidung nach Quelle |
|---|---|---|
| ENT-04 / #71 | D „verworfen“; Inventur und HIS (korrigiert) „ersetzt“ | **ersetzt** durch Patch 9 (22.10., `91d2f47`); Warrior/Mage/Rogue sind Besitzstand; die Ablehnung vom 21.10. bleibt nur als Geschichte |
| ENT-47 / Kanon §8 | Kanon nannte die PULSE-Formel von .162 | .269 additiv mit 40-%-Kappe außerhalb von Dungeons, relative Serie im Dungeon; Kanon redaktionell nachgezogen |
| ENT-40 Attributpunkte | Inventur sah eine unbestätigte Rückkehr des Editors | kein Verstoß: E8 war Teil des vom Nutzer beauftragten UI-Masterplans; über die Dauerform wird nach User21 entschieden |
| UI-I4 / ENT-22 Bestiarium | Verwechslungsgefahr | abgelehnt ist nur die große Arten-Inhaltsdatenbank (M-A); UI-I4 ist eine Spieleransicht erworbenen Wissens |
| PROG-05 World-Skills | 04 führte sie als offen | `ability_world` ist Teilbesitzstand; offen sind nur weitere kreative Welteffektarten |
| PROG-03 Ausrüstungskalibrierung | D „offen“ (F-exceptional 22 > E 20) | umgesetzt (.198 Schild 5, .263 E-Waffen 20/25/31) |
| PLAN-07 A4 | Inventur „verworfen“ | zurückgestellt: Kanon §2 „nicht umgesetzt (D4)“, Architekturnotiz „eine Modellprobe wert“ |
| HANDEL-07 Preisbelege P1 | Inventur „ungeklärt“ | zurückgestellt (Review .185: Z4/Z5 bewusst zurückgestellt), P1f teilweise (.187) |
| WELT-04 Uhren | HIS „offen“ | zurückgestellt (Roadmap 21.11.) |
| NPC-07 Tagesroutinen | Ablehnung als „verworfen“ gelesen | zurückgestellt; die Ablehnung als Engine-Zustand ist ein Reviewereinwand (ENT-56), keine Nutzerentscheidung |
| MON-03, UI-04, PROG-01, PROG-08, PLAN-06, TECH-04, KAMPF-08 | benachbarte Statusstufen | je mit Codebeleg entschieden; Begründung im Feld „Abweichende Einstufung“ des Eintrags |

## 7. Änderungen an Steuerdokumenten

| Datei | Änderung |
|---|---|
| 02 Kanon §8 | PULSE-Chance außerhalb von Dungeons nach .269 (Werte aus `rules.json` `pulse.additive`, `pulse.js:340–344`, Zählbereiche `domain.js:53`, Abnahme .269 AP1); Dungeon-Regel unverändert; Verweis „Roadmap W5/W6/W7“ durch Register WELT-15 ersetzt. Keine Mechanikänderung. |
| 01 Arbeitsweise | neuer verbindlicher Abschnitt „Ideen- und Entscheidungsregister“; Tabellenzeilen 04/07/ideenregister |
| 03 Projektstand | H abgeschlossen, Registerverweise |
| 04 | vollständig aus dem Register erzeugt; Überschrift „UI-Ideenvorrat nach .275 (30.11.2026)“ und Anker „historische-ideen-und-entscheidungsgedächtnis“ für alte Links erhalten |
| 07 Roadmap | Rolle als strategische Auswahl, H abgeschlossen, Registerkennungen je Themenzeile |
| README | Startnachricht nennt Register und Pflegeregel |
| Forschungsindex, Fachplanarchiv | Verweis auf Register und Konsolidierung; Zeilen paralleler Aufträge unverändert |

## 8. Verbleibende ungeklärte Sachverhalte

- **Zwei ungeklärte Einträge:** PROG-07 Skill-Synergien (nur Blockebene überliefert) und TECH-08 alte Einzelbefunde (Batch28-Objektidentität, K02-Promptregel, Finanz-Audit §11-2/3/5). Beide bleiben geführt, bis der Nutzer sie schließt oder ein Testfall sie klärt.
- **Die 141 Einzelpunkte** sind nicht rekonstruierbar; zugeordnet sind die erhaltenen Stichworte.
- **Acht Einträge „zur Entscheidung“**, darunter bekannte NPCs in PULSE und Gesprächsschutz (WELT-12), `#npc pin` (NPC-05), Flirt/Romantik und Vergessen (NPC-12), Boardzusammensetzung 4+1 und Sandbox-Einstieg (QUEST-05), Swipe-Semantik (UI-21), Monsteranalyse §7 (MON-05).
- **Kanon:** Kopfzeile nennt weiterhin „bis .265“; Kanon §6 „sinnvoller F-Einstieg“ gegen den Sandbox-Wunsch (QUEST-05). Beides wurde nicht geändert, weil es über den Auftrag (§8 PULSE) hinausgeht.
- **22 Einträge ohne historische Kennung** stammen allein aus Bericht D (meist Spielerwünsche oder Berichtsideen); ihre Fundstellen stehen als „Quellenhinweise aus Bericht D“ und Belegverweis im Eintrag.
- **Fachplanarchiv:** Pläne nennen weiter ihren Entstehungsstand; der aktuelle Stand steht im Register.

## 9. Konsistenzprüfungen

| Prüfung | Ergebnis |
|---|---|
| Eindeutige Kennungen, Schema, keine stillgelegte Wiederverwendung | erfüllt (`register.py`) |
| Jede der 409 historischen Kennungen genau einmal zugeordnet | erfüllt |
| Alle Kennungen der drei Berichte als Aliase vorhanden (Abgleich gegen `inventar.json`, Bericht D §3/§4, HIS §4/§5) | erfüllt, 362 von 362 |
| Einheitliches Status- und Entscheidungsvokabular; teilweise mit Besitzstand und Rest; kein Rest bei „umgesetzt“, kein Besitzstand bei „nicht umgesetzt“ | erfüllt |
| Nutzerentscheidung getrennt von Reviewer-Empfehlung | Feld `entscheidung.durch` bzw. `entscheider` bei allen 190 Datensätzen gesetzt |
| UI-I1–I8 wortgleich (8/8 gegen die Fassung `b60b07c`), A–H und Startpakete in 07 erhalten | erfüllt |
| Belege: Dateien und Anker vorhanden | erfüllt; historische Quellcommits mit vollständiger main-Historie geprüft |
| Erzeugte Dateien aktuell und ihre Links/Anker auflösbar | erfüllt |
| Linkcheck 01–08, README, Indizes, Register und dieser Bericht ([Werkzeug](AVERETH_276_FORSCHUNG_H_HISTORISCHE_IDEEN_UND_ENTSCHEIDUNGEN/werkzeuge/linkcheck.py)) | 2083 Links, 0 fehlende Dateien oder Anker; 20 Links auf 15 Commits der Produktbranches (auf GitHub vorhanden, Vorfahren des Entwicklungsbranches) |
| Reproduzierbarkeit: zweiter Lauf `--schreiben` ohne Änderung | erfüllt |

Keine Node- oder SillyTavern-Abnahme, da reine Dokumentationsänderung.

## 10. Registerpflege in Kürze

1. Idee oder Entscheidung in `ideenregister/register.json` suchen (Titel, Alias, historische Kennung; `ZUORDNUNG.md`).
2. Vorhandenen Eintrag ergänzen oder einen neuen mit nächster freier Domänennummer anlegen; Umsetzungs- und Entscheidungsstand getrennt setzen, Quelle angeben, Reviewer-Empfehlungen als solche kennzeichnen.
3. `python3 -I ideenregister/register.py --schreiben`, dann `register.json` und die erzeugten Dateien gemeinsam committen.
4. Vor Kürzungen oder Archivierungen prüfen, dass nichts verloren geht; das Werkzeug muss fehlerfrei laufen.

Einzelheiten: [Kurzanleitung](../ideenregister/README.md) · [01](../01_ARBEITSWEISE_GPT_CODEX.md#ideen-und-entscheidungsregister).
