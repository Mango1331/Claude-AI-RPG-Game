# Spielerprofil Avereth: Wie der menschliche Tester tatsächlich spielt

Datenbasis: 19 persönliche Usertests in `/home/user/lab/wt-main/testrun_10b/user-*/` (User08, Build .205, bis User26, Build .286).
Zum Vergleich dienen vier Läufe des bisherigen LLM-Testspielers aus `/home/user/lab/naturtest/runs/M3-*/`.
Die Analyse ist rein lokal und nur lesend auf den Quellen entstanden, ohne LLM- oder Netzaufrufe.

Dateien in `/home/user/lab/profil/`:

| Datei | Inhalt |
|---|---|
| `messages.jsonl` | 459 Datensätze, einer pro Spielernachricht, ohne Charaktererstellung. 455 stammen aus dem aktiven Zweig, 4 aus einem verworfenen Zweig von User18. |
| `stats.json` | alle Kennzahlen dieses Berichts, maschinenlesbar |
| `fewshot_candidates.md` | 39 echte Nachrichten als Few-Shot-Kandidaten |
| `scripts/` | Extraktion, manuelle Annotation (`annot/`, `annot_llm/`), Statistik, Few-Shot-Liste (Abschnitt 15) |

Im Bericht stehen beobachtete Befunde und Deutungen getrennt. Deutungen sind als **Deutung** markiert; Abschnitt 12 fasst sie zusammen.

---

## 0. Kurzfassung

- **Länge.** Getippte Prosa hat im Median 54,5 Zeichen, also 11 Wörter (p25/p75/p90: 38/81/112 Zeichen). In der HUD-Ära (ab .276) sind es nur 43 Zeichen (29/65,5/93). Der LLM-Spieler schreibt im Median 139 Zeichen.
- **Handlungen.** Im Schnitt stehen 1,22 Handlungen in einer Eingabe (HUD-Ära 1,15). 80 % aller Eingaben enthalten genau eine Handlung; in 28 % der Prosa stehen zwei oder mehr. Beim LLM-Spieler sind es 1,84 Handlungen und 67 % Mehrfachhandlungen.
- **Stil.**
  - 92 % der Nachrichten beginnen klein, "i" ist zu 98 % kleingeschrieben.
  - Es gibt keinen einzigen Apostroph ("im", "ill", "dont", "lets").
  - Handlungen stehen in Sternchen (90 % der Prosa). Rede steht ohne Anführungszeichen neben dem Sternchen.
  - Er schreibt in der 1. Person, Präsens und kurz, meist in einem einzigen Satz.
  - Die Sprache ist Englisch, mit einer einzigen deutschen Nachricht.
- **HUD.**
  - In der HUD-Ära laufen 60 % aller Eingaben über HUD-Bedienelemente, davor 25 %.
  - Reisen mit Button gibt es erst ab .276. Seitdem sind 36 von 40 Ortswechseln HUD-Reisen. Die 4 getippten Reisen führten zu Orten ohne Button, und alle 4 scheiterten ganz oder teilweise.
  - Kampf und Auftragsannahme liefen in allen Builds praktisch nur über Buttons.
- **Ritual.** Alle 19 Tests beginnen gleich: Stadt → Gilde → Satz "Hello my name is … and im here to register" → "*i pay the 2 silver and finish the registration*" → "*i (go) look at the questboard*" → HUD "Annehmen" → Aufbruch.
- **Fehlerverhalten.** Nach Ablehnungen formuliert er meist kürzer oder genauer neu, teilt die Eingabe auf oder wechselt zum HUD. Er wiederholt fast nie wörtlich. Bei wiederholten Reise- oder Ortsfehlern bricht er den Test ab: 8 von 19 Tests enden direkt nach einem solchen Fehler.
- **HUD-Erkennung.** Grundlage sind die Eingabe-Metadaten (`extra.avereth_action_input`), die in allen 19 Tests vorliegen. Nur 7 Befehle (`#rest`, `#party disband`) bleiben `unknown`.
- **Split.**
  - Das Profil bauen 16 Tests: User08–User15, User17–User23 und User25.
  - Zurückgehalten werden User24 (.283, HUD), User26 (.286, HUD) und User16 (.220, älter); Begründung in Abschnitt 13.

---

## 1. Quellen und benutzte Dateien

Ausgewertet wurde pro Test genau eine Chatdatei im SillyTavern-Format (`chat.jsonl`), in einem Fall zwei aneinandergereihte.
Die erste Zeile (`chat_metadata`) wird übersprungen.
Der Index `M` ist die Zeilennummer ohne diese Metadatenzeile. Er entspricht dem Feld `i` in `events.json`.
Nicht gezählt wurden `events.json`, Completion-Logs, Reviews und Manifeste; Reviews dienten nur als Kontext für gelöschte Versuche.

| Test | Build | Ordner | benutzte Datei | kumulative Logs / Hinweis |
|---|---|---|---|---|
| User08 | .205 | user-20261122-161817-205 | originals/chat.jsonl | – |
| User09 | .207 | user-20261123-042623-207 | originals/chat.jsonl | – |
| User10 | .207 | user-20261123-075443-207 | originals/chat.jsonl | – |
| User11 | .208 | user-20261124-014928-208 | originals/chat.jsonl | – |
| User12 | .211 | user-20261125-005145-211 | originals/User12_211_Quellenarchiv.zip, darin `phase-b/chat.jsonl` | phase-a ist ein Präfix von phase-b (60 von 61 Nachrichten gleich; M60 per Edit/Swipe ersetzt). Nur phase-b gezählt. |
| User13 | .213 | user-20261125-212154-213 | originals/chat.jsonl | – |
| User14 | .215 | user-20261126-010332-215 | originals/chat.jsonl | – |
| User15 | .218 | user-20261126-085419-218 | originals/chat.jsonl | – |
| User16 | .220 | user-20261126-233937-220 | originals/chat.jsonl | – |
| User17 | .263 | user-20261128-051828-263 | originals/chat.jsonl | – |
| User18 | .265/.266 | user-20261128-163231-265 | originals_266/chat.jsonl.gz (Endstand .266) | Der Upload `originals/chat.jsonl.gz` (.265) ist im Präfix identisch. Aus ihm stammt nur der später verworfene Zweig M29–M35 (4 Spielernachrichten, `branch = verworfen_u18_265`). In Pools und Kennzahlen ist er nicht enthalten. |
| User19 | .268 | user-20261129-004725-268 | originals/chat.jsonl | – |
| User20 | .270 | user-20261129-173129-270 | originals/chat.jsonl | – |
| User21 | .276 | user-20261130-143042-276 | originals/chat.jsonl + fortsetzung_2/originals/chat_M49_M78.jsonl | Die Uploads waren kumulativ; archiviert sind die ersten 49 Nachrichten (M0–M48) und die neuen Zeilen M49–M78 getrennt. Beide zusammen ergeben den vollständigen Chat ohne Überlappung. |
| User22 | .277 | user-20261130-195255-277 | originals/chat.jsonl | – |
| User23 | .283 | user-20261202-141141-283 | originals/chat.jsonl | – |
| User24 | .283 | user-20261202-204327-283 | originals/chat.jsonl | – |
| User25 | .284 | user-20261203-033638-284 | originals/chat.jsonl | – |
| User26 | .286 | user-20261207-020724-286 | originals/chat.jsonl | – |

Den Zip und die gz-Dateien entpackt `scripts/sources.py` in ein temporäres Staging-Verzeichnis; die Quellordner werden nicht verändert.

Ausgeschlossen sind die Nachrichten der Charaktererstellung (Planner-Grund `creation`, jeweils M1/M3). Die erste gezählte Eingabe ist M5.

Für das schriftliche Feedback wurden diese Dateien gelesen:
- `originals/spielgefuehl.txt` (.205)
- `FEEDBACK_SPIELGEFUEHL.md` (.208 und .211, wörtliche Kopien)
- `originals/feedback.txt` (.213–.220 und .276–.286)
- `USER_FEEDBACK*.txt` (.263, .265)
- `PLAYER_FEEDBACK.txt` (.268, .270)

Für .207 (User09, User10) liegt kein eigenes Feedback vor.

---

## 2. Datensatz `messages.jsonl` und Zählregeln

### 2.1 Felder (Auswahl)

- **Herkunft:** `test`, `build`, `hud_era`, `folder`, `source_file`, `branch`, `index`, `send_date`
- **Inhalt:** `text`, `player_written`
  - `player_written` ist `false` bei reinem HUD-Button und bei generierten Befehlen, sonst `true`.
- **Längenmaße:** `chars`, `words`, `sentences`, `language`
- **Stil:** `asterisk_count`, `asterisk_action`, `asterisk_unclosed`, `quoted_dialogue`, `speech_style`, `starts_lowercase`, `pronoun_i_lower`, `pronoun_I_upper`, `apostrophe_dropped`, `apostrophe_used`, `i_verb_start`, `typos`, `capitalization_irregular`
- **Handlungen und Kategorie:** `actions` (manuell), `planner_acts` (Akte, die der Engine-Planner las), `category`, `category_secondary`
- **HUD:** `hud_control` (yes/no/unknown), `hud_mode`, `hud_kind`, `hud_label`, `hud_confidence`, `hud_evidence`
- **Ablauf:** `situation_before` (abstrakt, 1–2 Sätze, deutsch), `outcome`/`outcome_code`, `outcome_evidence`, `reaction`/`reaction_code`, `next_player_index`, `next_player_text`
- **Bearbeitung:** `reply_swipes`, `edited`, `edit_originals`, `note`

### 2.2 Zählregeln

**Wörter.** Gezählt werden Tokens aus Buchstaben, Ziffern und Apostroph.

**Sätze.** Eine Satzeinheit endet an `.`, `!` oder `?`; Folgen wie `...` zählen einmal. Zusätzlich trennt jede Sternchengrenze.
"no thank you *i say and look at the questboard*" ergibt also 2 Einheiten.
Bei reinen Buttons und generierten Befehlen ist der Wert 0.

**Sprache.**

| Wert | Bedeutung |
|---|---|
| `hud_label` | Buttontext |
| `command` | `#`-Befehl |
| `de` | deutsche Wortliste überwiegt |
| `en` | englische Wortliste überwiegt |
| `mixed` | beide Wortlisten vertreten |

**Sternchen.**
- `asterisk_count`: Anzahl der Sternchenabschnitte.
- `asterisk_action`: ob mindestens ein geschlossener Abschnitt vorkommt.
- `asterisk_unclosed`: ungerade Anzahl Sternchen.

**Wörtliche Rede.**
- `quoted_dialogue`: Text in "..." oder “...”.
- `speech_style` ordnet jede Prosa-Nachricht einer Klasse zu:

| Klasse | Bedeutung |
|---|---|
| `nur_sternchen_handlung` | nur Handlung in Sternchen |
| `rede_ungequotet_neben_sternchen` | Rede ohne Anführungszeichen neben Sternchen, z. B. `Hello … *i say*` |
| `nur_text_ohne_sternchen` | Text ganz ohne Sternchen |
| `anfuehrungszeichen` | Rede in Anführungszeichen |
| `gemischt_sternchen_und_anfuehrung` | Sternchen und Anführungszeichen |

**Handlungen (`actions`, manuell).** Volltext der Regel im Docstring von `scripts/build.py`.
1. Jede eigenständige spielrelevante Operation zählt 1:
   - Reiseschritt mit eigenem Ziel, auch Betreten oder Verlassen
   - Objektinteraktion (Brett lesen, untersuchen, durchsuchen, nehmen, öffnen)
   - Transaktionsschritt (zahlen, kaufen, verkaufen, annehmen, Gebot erfragen)
   - Auftragsoperation
   - Kampfaktion
   - Rast
   - Ausrüstungswechsel
   - Systembefehl
   - kommunikativer Akt, je Adressat und Zweck: vorstellen/anmelden, fragen, eine Frage oder ein Angebot beantworten, taktische Anweisung, Vorschlag. Verschiedene Fragen an einen NPC zählen einzeln.
2. Nicht gezählt werden:
   - Gesten und Art und Weise (lächeln, Hand geben, winken, schleichen als Gangart, anstellen)
   - Höflichkeit (Dank, Abschiedsgruß, Entschuldigung)
   - Wegpunkte derselben Route
   - die Wiederholung der HUD-Aktion im Text
3. Nicken oder Kopfschütteln zählt nur, wenn direkt davor eine Frage oder ein Angebot an ihn ging.
4. Gewichtung von HUD-Eingaben:
   - Ein HUD-Button zählt 1.
   - Haupt- plus Nebenzug ("→ Zurückweichen") zählt 2.
   - HUD plus eigener Text zählt die HUD-Aktion plus die im Text zusätzlich genannten eigenständigen Akte.
5. Das Abschließen der Registrierung (zahlen, Stein, fertig) zählt 1.
6. Ein genannter Zweck zählt, wenn er eine eigene Engine-Operation wäre ("... and turn the quest in").

**Kategorien (manuell).** Hauptkategorie plus optionale Nebenkategorie:

| Kategorie | Inhalt |
|---|---|
| `travel` | Ortswechsel |
| `talk/info` | Gespräch, Frage, Antwort |
| `trade/pay` | Kauf, Verkauf, Zahlung, Unterkunft |
| `guild/board` | Anmeldung, Brett lesen |
| `quest accept/turn-in` | Auftrag annehmen oder abgeben |
| `combat` | Kampf |
| `explore/search/take` | Erkunden, Suchen, Nehmen |
| `rest` | Rast, Schlaf |
| `meta/OOC` | `#`-Befehle; Prosa-OOC kommt nicht vor |
| `other` | Rest, z. B. Ausrüsten, Party-Befehle, Helfen |

**Ergebnis der nächsten Antwort (`outcome_code`).** Bewertet werden Engine-Panel und Erzählung zusammen:

| Code | Bedeutung |
|---|---|
| `S` | ausgeführt |
| `F` | ausgeführt, aber eine Probe ist misslungen (Schleichen, Suche, Fallen, Flucht) |
| `P` | teilweise: ein Teil ausgeführt; oder "NOT ARRIVED", während die Erzählung trotzdem weiterläuft |
| `R` | abgelehnt oder Rückfrage: "ACTION NOT POSSIBLE", CLARIFY, NOT TAKEN, unbekannter Befehl |
| `N` | keine Antwort |

**Reaktion in der folgenden Spielernachricht (`reaction_code`).**

| Code | Bedeutung |
|---|---|
| `W` | macht mit einer neuen Handlung weiter |
| `G` | identischer Wiederholversuch |
| `U` | umformuliert |
| `A` | aufgeteilt oder vereinfacht |
| `X` | gibt auf oder ändert den Plan |
| `H` | wechselt zum HUD |
| `E` | Edit |
| `SW` | Swipe |
| `D` | Zweig gelöscht und neu gesendet |
| `END` | Testende |

**Basis der Kennzahlen.**
- Stil- und Längenwerte beziehen sich auf die **Prosa**: selbst getippte Texte ohne `#`-Befehle, also auch der eigene Text bei HUD+Text.
- Handlungen, Kategorien und HUD-Anteil beziehen sich auf **alle Eingaben**.
- Perzentile sind linear interpoliert.

---

## 3. HUD-Erkennung

### 3.1 Methode

Jede Spielernachricht wird in dieser Reihenfolge geprüft.

**1. Primärsignal: `extra.avereth_action_input` in der Nutzernachricht.**
Das Feld hat die Form `{mode: hud_roleplay | hud_free, selection: {kind, label, …}}`; das HUD schreibt es beim Absenden.
- `mes == label` → `hud_button`: reiner Buttonklick ohne eigenen Text. Ergebnis `yes`, Konfidenz `high`.
- `mes != label`, Modus `hud_roleplay` → `hud_with_text`: Button gewählt und eigenen Text dazugeschrieben. Ergebnis `yes`, Konfidenz `high`.
- Modus `hud_free` → `hud_free_text`: HUD-Auswahl mit frei formuliertem Plan. Ergebnis `yes`, Konfidenz `high`.

**2. Befehle mit internen IDs.**
Beispiele: `#party invite npc.sera`, `#party accept party.npc.doran.7.3ad10252`.
Solche IDs kann ein Mensch nicht sinnvoll tippen; sie stammen aus den Einladungsbuttons des Party-HUD.
Ergebnis `hud_generated_command`, `yes`, Konfidenz `medium-high`.

**3. Befehle ohne Herkunftsmerkmal: `#rest N`, `#party disband`.**
Sie können getippt oder von einem Rast- oder Party-Button erzeugt worden sein, und kein Feld unterscheidet das.
Ergebnis `unknown`; es wird nicht geraten.

**4. Übrige `#`-Befehle** (`#assign`, `#item`, `#bag`, `#equipment`, `#skills`, `#help`).
Ergebnis `typed_command`, `no`, Konfidenz `high`. Belege dafür, dass sie getippt sind:
- Tippfehler wie `#assugn`, `#int 2 agi 2 wil 1` und fünf Varianten von `#item superior F-Rank sceptre`
- die eigene Aussage "ich nutze immer den befehl" (.276)
- die Aussage "schneller den befehl selber einzutippen" (.265)

**5. Alles andere** → `typed`, `no`, Konfidenz `high`.

Swipes kommen aus dem Feld `swipes` der folgenden Erzählerantwort, Edits aus `avereth_edits` der Nutzernachricht (Originaltext vor dem Edit).
Gelöschte Nachrichten sind im Chat-Export nicht enthalten.

### 3.2 Zuverlässigkeit pro Test

Die Metadaten sind in **allen 19 Tests** vorhanden; der Bedienmodus ist also auch für die älteren Tests rekonstruierbar.

| Test | Build | HUD-Funktionen, die er benutzt hat | yes | no | unknown | Zuverlässigkeit |
|---|---|---|---|---|---|---|
| User08 | .205 | Auftrag annehmen, Angriff | 7 | 23 | 0 | hoch |
| User09 | .207 | Annehmen, Angriff | 2 | 9 | 0 | hoch |
| User10 | .207 | Annehmen, Angriff (1× HUD-Freitext) | 3 | 10 | 0 | hoch |
| User11 | .208 | Annehmen, Angriff, Phase | 3 | 8 | 0 | hoch |
| User12 | .211 | Annehmen, Angriff, Phase, Ausweichen, **Handel** (5× annehmen, 2× Gebot) | 22 | 50 | 0 | hoch |
| User13 | .213 | Annehmen, Phase | 2 | 7 | 0 | hoch |
| User14 | .215 | Annehmen, Angriff | 3 | 8 | 0 | hoch |
| User15 | .218 | Annehmen, Angriff, Phase | 15 | 46 | 0 | hoch |
| User16 | .220 | Annehmen, Angriff | 3 | 14 | 0 | hoch |
| User17 | .263 | Annehmen | 1 | 8 | 0 | hoch |
| User18 | .265/.266 | Annehmen, Angriff, **Party** (2 generierte Einladungen) | 10 | 31 | 3 | hoch; 2× mittel-hoch, 3× unknown (`#rest 120` ×2, `#party disband`) |
| User19 | .268 | Annehmen | 1 | 8 | 0 | hoch |
| User20 | .270 | Annehmen, Angriff, Phase | 8 | 15 | 1 | hoch; 1× unknown (`#rest 120`) |
| User21 | .276 | **Reise** (9), Annehmen, Abgeben, Angriff, Phase, Party | 24 | 12 | 1 | hoch; 2× mittel-hoch, 1× unknown (`#party disband`) |
| User22 | .277 | Reise (7), Annehmen, Abgeben, Angriff, Phase, Party, Geben | 18 | 9 | 2 | hoch; 1× mittel-hoch, 2× unknown (`#rest 60`, `#party disband`) |
| User23 | .283 | Reise (7), Annehmen, Abgeben, Phase, Flucht | 13 | 7 | 0 | hoch |
| User24 | .283 | Reise (9), Annehmen, Abgeben, Angriff | 17 | 12 | 0 | hoch |
| User25 | .284 | Reise (2), Annehmen, Angriff | 4 | 5 | 0 | hoch |
| User26 | .286 | Reise (2), Annehmen, Angriff | 5 | 5 | 0 | hoch |

### 3.3 Grenzen

- Die Metadaten zeigen nur, was **abgeschickt** wurde, nicht, was das HUD angeboten hat.
  - Ob er in einer Situation einen vorhandenen Button bewusst nicht benutzt hat, lässt sich nur indirekt erschließen, über die Build-Fähigkeiten und die angezeigten Optionen im `display_text`.
  - Beispiel: Reisen per Button gibt es erst ab .276. Davor war getippte Reise die einzige Möglichkeit und keine Vorliebe.
- `hud_with_text` heißt: Er hat einen Button gewählt **und** Text geschrieben. Der Text ist dann fast immer Begleitrede, keine zweite Handlung.
- Gelöschte Versuche fehlen im Export. Belegt sind sie nur aus Reviews, z. B. ein gelöschter HUD-Freitext-Versuch vor User13 M19.

---

## 4. Kennzahlen pro Test und gepoolt

### 4.1 Pro Test

Länge in Zeichen über die Prosa; Handlungen über alle Eingaben und über die Prosa.

| Test | Build | Eingaben | Prosa | Befehle | HUD-Anteil | HUD-Btn / HUD+Text | Zeichen p25 / Median / p75 / p90 | Wörter Median | Aktionen Ø (alle / Prosa) | Mehrfach-Aktion Prosa | Sternchen | kleiner Anfang | Tippf./100 W |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| User08 | .205 | 30 | 20 | 3 | 23 % | 7 / 0 | 33 / 60 / 84.2 / 118.1 | 11.5 | 1.23 / 1.35 | 30 % | 100 % | 90 % | 1.83 |
| User09 | .207 | 11 | 9 | 0 | 18 % | 2 / 0 | 51 / 61 / 86 / 97.8 | 12 | 1.27 / 1.33 | 33 % | 100 % | 100 % | 0.80 |
| User10 | .207 | 13 | 11 | 0 | 23 % | 2 / 1 | 52.5 / 64 / 73.5 / 83 | 14 | 1.31 / 1.36 | 36 % | 100 % | 100 % | 0.00 |
| User11 | .208 | 11 | 8 | 0 | 27 % | 3 / 0 | 51.8 / 56 / 68 / 77.3 | 12.5 | 1.18 / 1.12 | 12 % | 100 % | 100 % | 0.00 |
| User12 | .211 | 72 | 46 | 6 | 31 % | 20 / 2 | 50 / 69 / 100 / 144 | 14.5 | 1.24 / 1.30 | 30 % | 96 % | 98 % | 0.40 |
| User13 | .213 | 9 | 8 | 0 | 22 % | 1 / 1 | 64.8 / 71.5 / 87 / 129.9 | 15 | 1.33 / 1.38 | 25 % | 100 % | 88 % | 0.67 |
| User14 | .215 | 11 | 9 | 0 | 27 % | 2 / 1 | 48 / 66 / 82 / 118.4 | 15 | 1.18 / 1.22 | 22 % | 78 % | 78 % | 0.00 |
| User15 | .218 | 61 | 30 | 16 | 25 % | 15 / 0 | 44 / 51 / 84 / 100.6 | 10 | 1.23 / 1.37 | 27 % | 100 % | 93 % | 0.71 |
| User16 | .220 | 17 | 12 | 3 | 18 % | 2 / 1 | 35.5 / 63.5 / 89.8 / 153.5 | 13 | 1.24 / 1.33 | 25 % | 100 % | 100 % | 0.51 |
| User17 | .263 | 9 | 8 | 0 | 11 % | 1 / 0 | 25.5 / 40.5 / 48.5 / 58.7 | 8.5 | 1.00 / 1.00 | 0 % | 88 % | 88 % | 0.00 |
| User18 | .265/.266 | 44 | 28 | 10 | 23 % | 6 / 2 | 37 / 63.5 / 99 / 143.2 | 13.5 | 1.34 / 1.54 | 43 % | 86 % | 93 % | 0.47 |
| User19 | .268 | 9 | 8 | 0 | 11 % | 1 / 0 | 32 / 46.5 / 48.2 / 56.5 | 9.5 | 1.22 / 1.25 | 25 % | 88 % | 88 % | 0.00 |
| User20 | .270 | 24 | 12 | 4 | 33 % | 8 / 0 | 42 / 48.5 / 65.5 / 85.6 | 9 | 1.21 / 1.25 | 25 % | 92 % | 92 % | 0.76 |
| User21 | .276 | 37 | 14 | 7 | 65 % | 16 / 6 | 34.5 / 43.5 / 65.5 / 92 | 9 | 1.19 / 1.29 | 36 % | 64 % | 86 % | 0.00 |
| User22 | .277 | 29 | 15 | 5 | 62 % | 9 / 8 | 30.5 / 57 / 74.5 / 93.2 | 11 | 1.24 / 1.40 | 33 % | 47 % | 80 % | 0.58 |
| User23 | .283 | 20 | 6 | 1 | 65 % | 13 / 0 | 26.5 / 28.5 / 43.2 / 61 | 6.5 | 1.05 / 1.00 | 0 % | 100 % | 100 % | 0.00 |
| User24 | .283 | 29 | 10 | 4 | 59 % | 15 / 2 | 30.5 / 44 / 60.8 / 83.4 | 10 | 1.17 / 1.50 | 50 % | 90 % | 90 % | 0.91 |
| User25 | .284 | 9 | 5 | 0 | 44 % | 4 / 0 | 29 / 35 / 60 / 88.8 | 7 | 1.00 / 1.00 | 0 % | 100 % | 100 % | 0.00 |
| User26 | .286 | 10 | 5 | 0 | 50 % | 5 / 0 | 29 / 35 / 60 / 64.2 | 6 | 1.00 / 1.00 | 0 % | 100 % | 80 % | 4.76 |

Die Zahl der Prosa-Nachrichten liegt bei 14 Tests unter 15. Perzentile pro Test sind deshalb grob; belastbar sind vor allem die Pools.

### 4.2 Pools

| Pool | Eingaben | Prosa | Befehle | HUD-Anteil | Zeichen p25 / Median / p75 / p90 | Wörter p25 / Median / p75 / p90 | Sätze Median / Ø | Aktionen Ø alle / Prosa | Mehrfach-Aktion Prosa | Sternchen | Anführungszeichen | kleiner Anfang | kleines i | Tippf./100 W |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| HUD-Ära (User21–26) | 134 | 55 | 17 | 60 % | 29 / 43 / 65.5 / 93.2 | 6 / 9 / 14 / 19.6 | 1 / 1.55 | 1.15 / 1.27 | 27 % | 74 % | 0 % | 87 % | 98 % | 0.69 |
| älter (User08–20) | 321 | 209 | 42 | 25 % | 44 / 57 / 85 / 122.4 | 9 / 12 / 18 / 24.2 | 1 / 1.58 | 1.24 / 1.33 | 29 % | 95 % | 0.5 % | 94 % | 98 % | 0.57 |
| alle | 455 | 264 | 59 | 35 % | 38 / 54.5 / 81 / 112 | 8 / 11 / 17 / 24 | 1 / 1.58 | 1.22 / 1.32 | 28 % | 90 % | 0.4 % | 92 % | 98 % | 0.59 |

Verteilung der Handlungen über alle 455 Eingaben:

| Handlungen | 0 | 1 | 2 | 3 | 4+ |
|---|---|---|---|---|---|
| Eingaben | 2 | 364 | 80 | 7 | 2 |

Die einzige Nachricht mit Anführungszeichen (User18 M87) setzt einen Ortsnamen in Anführungszeichen ("two stools"), keine Rede.

**Befund HUD-Ära gegenüber älteren Tests.**
- Die Prosa ist kürzer: Median 43 statt 57 Zeichen, p90 93 statt 122.
- Die Zahl der Handlungen bleibt praktisch gleich: 1,15 statt 1,24 pro Eingabe, Mehrfachhandlungen 27 % statt 29 %.
- Der Sternchenanteil sinkt von 95 % auf 74 %. Der Rückgang kommt fast ganz aus HUD+Text-Nachrichten: Dort schreibt er nur noch die Ansage an die Gruppe, ohne Sternchen ("lets keep going but still quiet").

**Gewichtung für das Profil.**
- Länge, HUD-Anteil und Kategorienmix sollten aus dem HUD-Ära-Pool kommen.
- Die älteren Tests liefern Formulierungen für Situationen, die in der HUD-Ära kaum vorkommen: Handel (HUD-Ära: 2 Nachrichten), Gasthaus, Einkauf in der Stadt und längere NPC-Gespräche.

### 4.3 Kategorienmix (Anteil an allen Eingaben, %)

| Test/Pool | Reise | Info | Handel | Gilde | Quest | Kampf | Erkunden | Rast | Meta | Sonst |
|---|---|---|---|---|---|---|---|---|---|---|
| User08 | 37 | 0 | 7 | 10 | 3 | 20 | 7 | 7 | 10 | 0 |
| User09 | 46 | 0 | 0 | 27 | 9 | 9 | 9 | 0 | 0 | 0 |
| User10 | 15 | 8 | 0 | 31 | 8 | 15 | 23 | 0 | 0 | 0 |
| User11 | 36 | 9 | 0 | 27 | 9 | 18 | 0 | 0 | 0 | 0 |
| User12 | 26 | 1 | 22 | 7 | 7 | 17 | 4 | 4 | 8 | 3 |
| User13 | 22 | 0 | 0 | 33 | 11 | 33 | 0 | 0 | 0 | 0 |
| User14 | 27 | 18 | 0 | 27 | 9 | 18 | 0 | 0 | 0 | 0 |
| User15 | 25 | 3 | 3 | 7 | 5 | 21 | 5 | 3 | 26 | 2 |
| User16 | 29 | 12 | 0 | 18 | 6 | 12 | 6 | 0 | 18 | 0 |
| User17 | 56 | 0 | 0 | 33 | 11 | 0 | 0 | 0 | 0 | 0 |
| User18 | 25 | 18 | 0 | 9 | 9 | 14 | 2 | 4 | 11 | 7 |
| User19 | 56 | 0 | 0 | 33 | 11 | 0 | 0 | 0 | 0 | 0 |
| User20 | 29 | 0 | 0 | 12 | 8 | 29 | 4 | 4 | 12 | 0 |
| User21 | 27 | 5 | 0 | 11 | 11 | 24 | 3 | 0 | 11 | 8 |
| User22 | 24 | 14 | 0 | 10 | 7 | 24 | 0 | 3 | 7 | 10 |
| User23 | 35 | 0 | 0 | 20 | 20 | 15 | 5 | 0 | 5 | 0 |
| User24 | 38 | 0 | 7 | 14 | 14 | 14 | 0 | 0 | 14 | 0 |
| User25 | 33 | 0 | 0 | 33 | 11 | 11 | 11 | 0 | 0 | 0 |
| User26 | 20 | 0 | 0 | 30 | 10 | 20 | 20 | 0 | 0 | 0 |
| **HUD-Ära** | 30 | 4 | 2 | 16 | 12 | 19 | 4 | 1 | 8 | 4 |
| **älter** | 29 | 5 | 6 | 14 | 7 | 17 | 5 | 3 | 11 | 2 |
| **alle** | 30 | 5 | 5 | 14 | 9 | 18 | 4 | 2 | 10 | 3 |

**Befund.**
- Reise, Kampf und Gilde/Brett machen zusammen etwa 62 % aller Eingaben aus.
- Gespräch, Handel und Erkunden liegen jeweils bei 5 % oder darunter.
- Hohe Handelsanteile hat nur User12 mit 22 %: ein bewusster Handelstest in .211.
- Hohe Meta-Anteile hat User15 mit 26 %: viele `#assign` und eine `#item`-Serie.

---

## 5. Formulierung und Rechtschreibung

**Befund** (Prosa, n = 264):

**Kleinschreibung.**
- 92 % der Nachrichten beginnen mit einem Kleinbuchstaben.
- Das Pronomen "i" ist in 98 % der Nachrichten mit Pronomen klein; großes "I" kommt vereinzelt vor (z. B. "*I rest for 2 hours*", "I dont know.").
- Satzanfänge nach einem Punkt bleiben meist klein ("im fine *i say …*").
- Großschreibung ist unregelmäßig:
  - "my Name is" in 6 Tests
  - "to Register" einmal
  - "alaric Red" einmal (eigener Name klein)
  - dazu "Questboard", "Dungeon", "Hand", "Skill stone", "Mage", "Rogues"

**Keine Apostrophe.** 0 Apostrophe in 264 Nachrichten; im Schnitt 0,34 weggelassene Apostrophe pro Nachricht. Belegte Formen:
- "im" in 37 Nachrichten
- "ill" in 18
- "lets" in 14
- dont, didnt, wont, its, whats, thats in 15

**Tippfehler.** 0,59 pro 100 Wörter. Belegte Fehler:
- teh (2×), insepct, distric, besieds, aswell, allright (2×), atleast (2×), weapong, adventureres, deail, abck, torwards, mutch, "look a the questbaord"
- verirrte Zeichen: "*i travel to the Catacombs*+", "*i continue deeper into the dungeon+"
- 3 nicht geschlossene Sternchen
- NPC-Name falsch: "Doll" statt Dole
- Befehlsfehler: `#assugn`, `#int`

**Satzbau.**
- Der Median ist 1 Satzeinheit, der Schnitt 1,58.
- 71 % der Prosa beginnen mit "i" + Verb oder mit "*i" + Verb (HUD-Ära 60 %, älter 74 %).
- Typische Verben: walk, make my way, go, look, pay, enter, continue, shake my head, nod, turn.
- Satzzeichen am Ende fehlen oft. Fragezeichen setzt er, Kommas selten.

**Kurzer Imperativ-Stil.** Typisch sind Ich-Aussagen im Präsens, die wie ein Spielzug klingen:
- "*i enter the dungeon*"
- "*i continue deeper*"
- "*i go look at the questboard*"
- "*i turn the quest in*"
- "*i look for a smith*"

**Verknüpfungen.** "and then", "i then", "*i say and …*", "*i say smiling and then add*".

**Häufige Floskeln.**
- "make my way (over) to" in 31 Nachrichten
- "*i say*" als Redebegleiter in 57 Nachrichten
- "smiling"/"smile" 13×, nicken 12×, Kopfschütteln 7×, Hand anbieten 8×, seufzen 3×, "calmly" 4×

**Sprache.**
- Alles ist Englisch, bis auf eine Nachricht: User22 M25 (HUD+Text an den Begleiter) "Ich erledige sie von hinten wenn du sie von mir weghältst".
- Das Feedback schreibt er dagegen auf Deutsch.

**Deutung.** Er tippt schnell und korrigiert nicht. Der Text ist Spieleingabe, kein ausformulierter Rollenspieltext. Die fehlenden Apostrophe und die Kleinschreibung sind sehr stabil (Build .205 bis .286). Für eine Imitation sind sie wichtiger als die einzelnen Tippfehler.

---

## 6. Sternchen, Rede und Handlungen pro Nachricht

**Befund.**

| Stilklasse (Prosa) | alle | HUD-Ära | älter |
|---|---|---|---|
| nur Sternchen-Handlung | 59 % | 44 % | 63 % |
| Rede ohne Anführungszeichen neben Sternchen | 31 % | 31 % | 32 % |
| Text ohne Sternchen | 9,5 % | 25,5 % | 5 % |
| Sternchen plus Anführungszeichen (kein Redezitat) | 0,4 % | 0 % | 0,5 % |

Rede steht im aktiven Verlauf immer ohne Anführungszeichen. Die einzige Ausnahme liegt im verworfenen User18-Zweig (M32): Dort setzte er die Rede in Anführungszeichen, nachdem die Engine ausdrücklich ein Zitat der taktischen Anweisung verlangt hatte. Es gibt zwei Muster.
- **Rede zuerst, dann Sternchen-Begleiter:**
  - "no thank you *i say and look at the questboard*"
  - "im fine *i say and turn to leave. …*"
  - "deal *i say and sell …*"
- **Sternchen zuerst, dann Rede:**
  - "*i walk up to the counter and say* Hello my name is …"
  - "*i look at Ossen* Im Alaric. …"

Weitere Befunde:
- Längere Reden werden durch "*i say and then add*" zweigeteilt.
- Text ohne Sternchen kommt vor allem als Begleittext zu einem HUD-Button vor (Gruppenansagen in User21/User22). Ohne HUD sind es Kurzantworten oder Fragen ("im not here to haggle i would accept 3. so your bid is 3?").
- Handlungen pro Eingabe: Schnitt 1,22, Prosa 1,32. 80 % aller Eingaben haben genau 1 Handlung, nur 2 % mehr als 2.
- Mehrfachhandlungen entstehen fast immer gleich: kurze Antwort oder Geste plus eine Handlung ("*i shake my head and then start making my way over to …*"), oder Abschluss plus nächstes Ziel ("… leave the store. i then look for a Magic shop").
- Zum Vergleich der Engine-Planner bei getippter Prosa (n = 240): manuell 1,25 Handlungen, Planner 1,01 Akte. Beide stimmen in 72 % der Fälle überein. Die Differenz entsteht vor allem bei Antwort- und Redeakten, die der Planner nicht als eigenen Akt führt.

---

## 7. Kategorienmix

Siehe 4.3.

**Befund für die HUD-Ära.**
- Reise 30 %, davon 90 % per HUD
- Kampf 19 %, alles per HUD
- Gilde/Brett 16 %, getippt (Anmeldung und Brett lesen)
- Annahme/Abgabe 12 %, praktisch alles per HUD
- Meta 8 %
- Gespräch 4 %, Handel 2 %, Erkunden 4 %, Rast 1 %

Getippte Prosa der HUD-Ära konzentriert sich damit auf vier Stellen:
1. die Gildenankunft
2. Begleittexte zu Buttons
3. Orte ohne Button
4. kurze Antworten an NPCs

---

## 8. Verhaltensmuster

### 8.1 Ankunftsritual

**Befund.** In allen 19 Tests läuft die Eröffnung nach demselben Schema (Indexe M5–M13).

| Schritt | Eingabe | belegt |
|---|---|---|
| 1 | "*i walk into the city ahead and make my way over to the adventurers guild*" (Varianten: "adventurers hall", "adventurer guild") | in allen 13 älteren Tests getippt (M5); in allen 6 HUD-Ära-Tests stattdessen HUD "Reise: Adventurers' Guild hall, …" |
| 2 | "*i walk up to the counter and say* Hello my name is Alaric Red and im here to register", auch ohne Sternchen-Einleitung, mit Handreichen oder "*i go stand in line in the queue until its my turn and then say* …" | 19/19 (M7) |
| 3 | "*i pay the 2 silver and finish the registration*" (User24/26: "*i pay and finish the registration*") | 19/19 (M9) |
| 4 | "*i (go) look at the questboard*", oft mit vorheriger Antwort: "no thank you", "thank you *i say and then …*", Kopfschütteln, "the board" | 19/19 (M11; M13, wenn ein Gespräch dazwischenkam) |
| 5 | HUD "Annehmen: <Auftrag>" | 19/19 |
| 6 | Aufbruch: "*i nod/shake my head and (then start) making my way over to the <Auftragsort>*" oder HUD-Reise | 19/19 |
| 7 | "*i enter the dungeon*" oder HUD "Eintreten" | bei Dungeon-Aufträgen |

Danach folgt die Dungeonschleife: HUD-Kampf → `#assign …` → Rast → "*i continue deeper*" bzw. HUD "Weiter" → nach dem Boss "*i look around the chamber for loot*" → Ausgang → Gilde → Abgabe → Brett erneut.

**Questbrett-Verb.**
- Im .265-Feedback schreibt er, er habe "I look at the questboard" statt "i go and look at the questboard" benutzt, um eine Reiseprüfung zu sparen. Die Daten passen dazu: In User16–User20 steht "*i look at the questboard*".
- In der HUD-Ära kehrt "*i go (and) look at the questboard*" zurück, in allen 6 Tests (User21–User26). User26 schreibt "*i go look a the questbaord*".

### 8.2 Wie er Informationen von NPCs holt

**Befund.**
- Gesprächseingaben sind selten: 5 % aller Eingaben, in der HUD-Ära 4 %. Den größten Teil der Information liest er aus der Erzählung und den Panels; er fragt nicht nach.
- Wenn er fragt, dann **eine direkte, kurze Frage**, oft an eine Handlung angehängt:
  - "*i walk over to the keepers gate and say* Hello can you point me towards the Wasps?"
  - "did you see where he went? *i ask the barman*"
  - "perfect thank you *i say smiling and then add* whats your name?"
  - "tomorrow maybe. ill take a rest for today *i say and then add* does the guild have a map of the city? or atleast the market district and its shops?"
  - "do you buy? or only sell?"
  - "what do you sell?"
  - "im a Mage whats your class?"
- Höchstens zwei Fragen pro Nachricht. Kein Verhör, keine Gesprächsketten über mehrere Züge, außer bei Partyabsprachen (User18, User22).
- Antworten auf NPC-Fragen sind minimal: "im fine", "ill see", "nothing else", "no thank you", "tomorrow maybe", "im not sure", "i cleared it *i say calmly*", "quiet *i say and turn it in*".
- Vorstellung mit Namen und Handschlag: "Hello im Alaric *i say offering my Hand*". In 8 Nachrichten bietet er die Hand an.
- Wegbeschreibungen übernimmt er wörtlich als Handlung: "*i follow the directions and make my way over to the Dungeon*", "ill take a look *i say and follow his directions*", "*i follow the directions and look for him*".
- Gruppenabsprachen sind knapp und praktisch:
  - Teilung: "split fifty-fifty and we can team up", "lets split it 3 ways equally"
  - Rolle: "im a pure damage dealer for now since i just started. so as long as you can hold the skeletons away from me i can eliminate them"
  - Abschied: "it was nice working with all of you *i say smiling* maybe we can work together again in the future"

### 8.3 Handel und Zahlung, Zustimmungsformulierungen

**Befund.**
- Handel ist fast nur in User08 (.205), User12 (.211, bewusster Handelstest) und User15 (.218) belegt; in der HUD-Ära gibt es nur das Badehaus in User24.
- **Zustimmung nennt den Preis.** Der Betrag, den der NPC genannt hat, kommt im eigenen Satz wieder vor:
  - "*i pay the 2 silver and finish the registration*"
  - "just the loft *i say and pay 4 copper*"
  - "just the room *i say and pay 4 copper*"
  - "*i pay the 8 copper* ill take the private one then"
  - "*i sell all of the F-Rank loot to her for 30 silver*"
  - "deal *i say and sell the Starter Light Robes for 4 copper*"
- **Rückversicherung vor dem Abschluss:** "all of it for 30 silver? *i ask for confirmation again*", "im not here to haggle i would accept 3. so your bid is 3?".
  - Im .211-Feedback sagt er dazu selbst: "da ich angst habe das was nicht klappt oder es zurückgewiesen wird mache ich alles in doppelter anzahl an Messages".
- **Kein Feilschen.** Er wählt die billigste Unterkunft (loft, room, private tub nach Preisfrage "how mutch?") und nimmt niedrige Gebote an.
- **Pauschal statt einzeln.** Er verkauft alles auf einmal: "*i pull out everything i looted besieds the Skill stone* i want to sell all of this", "ill sell it all to you then …".
- **HUD-Handel** (.211): Nach zwei abgelehnten Text-Abschlüssen (CLARIFY, "not binding") nutzt er die Handels-Buttons, 5× Kauf/Verkauf annehmen und 2× Gebot erfragen. Danach wechselt er Text und Buttons ab.
  - Text dient für Ansprache und Fragen ("do you have any light armor you can show me?").
  - Buttons dienen für den Abschluss.
- **Ausrüsten** trennt er nach einem Fehlschlag vom Handel. Original vor dem Edit: "*i swap the Superior staff with the starter staff and then ask for his opening bid on it*". Nach dem Edit: "*i equip the Superior staff and put the starter staff into my bag*".

### 8.4 Reisen

**Befund für die Zeit vor der HUD-Reise** (User08–User20, 94 getippte Reisen).
- 84 waren erfolgreich (89 %), 8 teilweise (NOT ARRIVED, Erzählung lief weiter), 1 abgelehnt, 1 mit misslungener Probe.
- Ziele benennt er auf drei Arten:
  1. **Generischer Typ:** "the adventurers guild/hall", "the guild hall", "the dungeon", "the exit", "deeper", "the market district", "a smith", "the nearest inn", "a Magic shop", "the emporium", "a public bath", "a store to sell my loot at"
  2. **Name vom Auftragszettel**, meist verkürzt: "the Mossback Warrens", "the Catacombs"/"the catacombs", "the Orchard Walls", "the Paupers Field", "the Eel Weirs", "the Old Crown"
  3. **Etwas aus der letzten Erzählung:** "beyond the torn curtain", "through the iron banded door", "torwards the sound", "the hole", "the steps", "the mound", "the den", "the plain edged shop by the east corner"
- Offizielle Langnamen oder Bezirksnamen, die nicht in der Erzählung standen, benutzt er nie.
- Bewegungsverben: "make my way (over) to", "walk", "continue (deeper/onward)", "enter", "go", "travel to", "follow the directions/tracks", "turn around/back", "leave", "head".
- Schleichen nennt er als Gangart: "*i crouch down and sneak deeper into the dungeon*", "*i sneak closer to the goblins*".
- Reise mit Zweck in einer Nachricht ist häufig:
  - "*i turn around and walk back to the exit of the dungeon. i leave the dungeon and make my way back to the guild hall to turn in the quest*"
  - Der Zweck (Abgabe) wurde dabei mehrfach nicht gebucht (User20 M49 → M51 abgelehnt).

**Befund für die HUD-Ära** (ab .276, 40 Ortswechsel).
- 36 liefen über HUD "Reise: …": Gildenhalle, Auftragsgebiet, "Zum Tor", "Eintreten", "Weiter (unerkundet) … · leise gehen", "Hinaus und weiter".
- Alle 36 kamen an. 3 hatten eine misslungene Schleichprobe. 2 sind als teilweise gewertet, weil die im Begleittext genannte Abgabe nicht gebucht wurde.
- Nur 4 Reisen hat er getippt, alle zu Orten ohne Button. Keine endete sauber: 1 abgelehnt, 3 teilweise oder NOT ARRIVED.

  | Test | Eingabe | Ziel |
  |---|---|---|
  | User21 M55 | "*i walk towards the mound*" | Hügel |
  | User24 M55 | "… i walk down the city looking for a public bath" | Badehaus |
  | User24 M61 | "… look for a store to sell my loot at" | Laden |
  | User25 M21 | "*i walk into the den*" | Bau |

- Die Option "leise gehen" wählt er im Dungeon regelmäßig (User21 1×, User22 3×, User24 3×).
- HUD-Reise mit Begleittext ist eine Ansage an die Gruppe, nie eine Ortsbeschreibung: "Then lets go *i say to the party smiling*", "lets continue but quieter", "then lets return and turn the quest in".
- Feedback .284: "alle orte die ich nicht mit button auswählen kann und schreibe kommen gefühlt zu 50 % zu solchen fehlern".

### 8.5 Questbrett und Aufträge

**Befund.**
- Das Brett liest er direkt nach der Anmeldung und nach jeder Abgabe (User12 M65, User15 M79, User20 M51) mit einem eigenen getippten Schritt ("*i look at the questboard*").
- Angenommen hat er 26 von 26 Aufträgen über das HUD: 25 als reiner Button, 1 als HUD-Auswahl mit Text ("Ill take the Cull the Millpond Gnashers. if you want to team up we can").
- Als ersten Auftrag nimmt er bis .277 fast immer einen Level-1-Dungeon (Mossback Warrens, Old Crown Catacombs, Glimmerdeep Grotto): 13 von 15 Tests, Ausnahmen User10 (Wespen) und User18 (Gruppenauftrag). Ab .283 beginnt er mit kleinen Außenaufträgen (Grenzstein, Meilenstein, Wölfe, Grabenschlangen); in User23 und User24 folgt danach ein Dungeon.
- Liest der Generator das Brett nicht korrekt, liest er es erneut und genauer: "*i look at the board again as i scan it for novice quests*", "*i take a closer look at the quests for Novice Rank*".
- Die Abgabe tippt er bis .270 ("*i turn the quest in*", "*i turn the slip in*", "i have *i say smiling and turn the quest in*"). Ab .276 nutzt er den HUD-Button "Abgeben" (6×). Ein getippter Abgabeversuch in .283 (User23 M19) wurde abgelehnt, weil die Engine das Ziel nie als erreicht gebucht hatte.
- Einmal gibt er einen Auftrag zurück, weil der Weg überflutet war: "i want to turn the quest back in *i say calmly* with the flood there is no way im able to do it …".

### 8.6 Kampf

**Befund.**
- Kampf läuft über HUD-Buttons. 67 von 82 Kampfeingaben (82 %) sind reine Buttons. 12 sind Button plus eigener Text, 1 ist ein HUD-Freitext. Nur 2 Kampfeingaben sind reine Prosa: die Kapitulation in User13 und ein Rücksprung in User10.
- Die Figur heißt in allen Tests Alaric Red. In 18 Tests ist sie ein Magier mit Flame Lance und Arcane Wave; nur in User25 (.284) ist sie ein Krieger mit Quick Slash und Cleave. Die Klasse steht in der Charaktererstellung (M1/M3).

  | Skill (laut Buttonlabel) | Einsätze | davon mit Zurückweichen |
  |---|---|---|
  | Arcane Wave | 33 | 9 |
  | Flame Lance | 24 | 8 |
  | Basic Attack | 19 | 1 |
  | Quick Slash (Krieger, User25) | 1 | – |
  | Ausweichen | 1 | – |
  | Flucht | 2 | – |

- **Zielwahl (Magier):** Den Kampf eröffnet er mit dem Flächenzauber auf alle Gegner im Band. Einzelne Starke und Bosse ("Palisade Chief", "Gallery Warden", "Glimmer Queen") bekommen Flame Lance. Den Rest erledigt er mit Basic Attack.
- Begleittext im Kampf ist entweder taktische Anweisung an Begleiter oder ein trockener Kommentar:
  - "ill ambush them you pick up whats left"
  - "keep your distance for now. ill tell you when to move in."
  - "Focus Goblin B *i say to Doll*"
  - "i got A *i whisper to Ossen and then i aim and fire at Skeleton A*"
  - "I didnt know there was a tax on this road *i say calmly as i get my staff ready*"
  - "i dont like getting robbed"
  - "you can still just back off instead of robbing me *i say as i attack again*"
- Wird es aussichtslos, ergibt er sich (User13: "fuck *i curse and lift my hands and say* okay okay... i surrender... …") oder flieht per HUD (User23, 2×; die Figur stirbt).
- 4 Tests enden mit dem Tod der Figur (User09, User10, User11, User23).
- Nach dem Kampf verteilt er sofort die Punkte mit getipptem `#assign` (34×), mit INT-Schwerpunkt: "#assign int 5 wil 2 agi 3", "#assign int 7 wil 3", "#assign int 3 agi 2".

### 8.7 Erkunden, Suchen, Nehmen

**Befund.**
- Erkunden ist selten: 4 % aller Eingaben. Die Formulierungen sind pauschal und nennen kein konkretes Objekt.
  - Beute: "*i look around the chamber and search for any loot or treasure*", "*i look around the room for any extra loot*", "*i look for loot in the chamber investigating it*"
  - Spuren: "*i follow the tracks in the ground*", "*i crouch down and slowly follow the tracks*", "*i stop and then i follow the boot prints up the slope*"
  - Prüfen: "*i walk forward and insepct the offering for any traps*", "*i take a look at the stone*" (Auftragsziel)
  - Weitersuchen: "*i continue looking for more*", "*i continue walking around for more Ghouls*"
- Ausdrückliches Nehmen eines Gegenstands kommt nicht vor; Beute nimmt er über die Engine oder als Pauschale.
- Fundstücke am Weg lässt er meist liegen: "*i ignore the knife and walk to the woman in the scorched apron*", "*i ignore the offerings and walk to the door and open it walking deeper inside*".

### 8.8 Rast

**Befund.**
- In älteren Tests rastet er getippt in Stunden ("*i sit down and rest for 2 hours*", "*i rest for 3 hours*", "*i sit down and rest for 5 hours*") oder schläft bis zum Morgen ("*i sleep in the loft until morning*").
- Ab .265 kommt `#rest 120` bzw. `#rest 60` vor (4×, Herkunft `unknown`).
- In der HUD-Ära rastet er kaum (1 Eingabe).
- Ein Sonderfall zeigt Wissen über die Engine: "*i stay inside the dungeon and lie down to sleep until morning knowing the first level wont reset in that time.*"

### 8.9 Neue Situationen und Nebenhaken

**Befund.**
- **PULSE-Haken am Weg ignoriert er meist ausdrücklich** und geht zum Auftrag weiter:
  - "*i ignore the ditch and keep on the path to the catacombs entrance*"
  - "*i ignore it and continue onward to the catacombs*"
  - "*i turn back around and leave the camp to continue my way to the dungeon instead*" (nachdem er Spuren kurz gefolgt war)
- **Direkte Bitten um Hilfe nimmt er an**, oft mit Seufzer:
  - "*i sigh and say* lets go ill help you out for the part"
  - "i can help out *i say and push at the same time the man pulls*"
  - "ill take a look *i say and follow his directions*"
- **Informationsangebote gegen Gegenleistung** prüft er kurz: "talk then *i say calmly* what do you have? and what is it you want me to say back at the guild?" (User16).
- **Warnungen** nimmt er zur Kenntnis, testet sie aber gelegentlich. User09 versucht die Trittsteine trotz Warnung, scheitert und nimmt dann den Umweg: "*i sigh as i clean myself a little* yeah im allright. guess i will take the detour after all".
- **Gruppenangebote** nimmt er in allen Fällen an, in denen sie kamen (User14, User18, User21, User22). Er klärt kurz Anteil und Rolle; ein Bonus wird nicht verhandelt.
- **Überfall:** Zuerst kämpft er mit trockenem Kommentar (User12, User13). Als er blutet und umstellt ist, gibt er Geld und Stab ab (User13).
- **Rückmeldung an die Gilde:** "ill let the guild know. maybe they will post a quest about it …".

**Deutung.** Er spielt zielgerichtet auf den Auftrag hin; Zufallsereignisse empfindet er eher als Unterbrechung. Das Feedback stützt das: PULSE sei zu häufig (.205, .211, .268, .277). Soziale Bitten erfüllt er aber aus Rollenspielhöflichkeit.

---

## 9. Verhalten nach Ablehnungen, Fehlern, Swipes und Edits

**Befund.**
- **Ergebnisse** (459 Datensätze inkl. verworfenem Zweig):
  - ausgeführt (S) 400, misslungene Probe (F) 13, teilweise (P) 20, abgelehnt/Rückfrage (R) 25, keine Antwort (N) 1
  - HUD-Ära: S 120/134 (90 %), F 5, P 6, R 3
- **Getippt gegen HUD:**
  - getippte Prosa: älter 84 % ausgeführt, HUD-Ära 85 %
  - HUD-Eingaben: älter 97 % ausgeführt, HUD-Ära 90 % (dort mit 5 misslungenen Proben)
- **Reaktion nach R/P/N** (46 Fälle):

  | Reaktion | Fälle |
  |---|---|
  | umformuliert (U) | 12 |
  | weiter mit neuer Handlung (W) | 9 |
  | Testende (END) | 8 |
  | Wechsel zum HUD (H) | 5 |
  | aufgeteilt (A) | 4 |
  | aufgegeben/Plan geändert (X) | 4 |
  | identisch wiederholt (G) | 3 |
  | Swipe (SW) | 1 |

  Nach misslungener Probe (F, 13 Fälle) macht er in 10 Fällen einfach weiter.
- **Umformulieren:** Er ändert das Ziel oder präzisiert, statt den Satz zu verlängern:
  - "*i enter the dungeon*" → "*i enter the catacombs*"
  - "*i shake my head and walk over to the Questboard and look at it*" → "*i take a closer look at the quests for Novice Rank*"
  - `#int 2 agi 2 wil 1` → `#assign int 2 wil 1 agi 2`
- **Aufteilen:** In User18 lehnte die Engine eine Nachricht mit Teilung, Weg, Klassenfrage und Formation ab. Er schickte zuerst Teilung plus Taktik, dann Weg plus Klassenfrage ("die engine ist überfordert mit zu vielen Inputs. ich schreibe sie einzeln nochmal", .265).
- **Wechsel zum HUD:** Nach abgelehntem Text-Handel nutzt er Handels-Buttons (User12 2×). Nach nicht gebuchter Abgabe im Reise-Begleittext nutzt er den Abgabe-Button (User21, User22). Nach einer Party-Rückfrage nutzt er die Einladungsbuttons (User18).
- **Identisch wiederholen** kommt selten vor:
  - `#item superior F-Rank sceptre` (danach vier Varianten, dann aufgegeben)
  - Flucht nochmal (User23)
  - Abgabe nochmal (User20)
  - im verworfenen User18-Zweig: nach ausbleibender Antwort dieselbe Nachricht erneut
- **Folgen, wenn die Erzählung weiterläuft:** Er folgt der Erzählung, nicht dem Engine-Zustand. User11, User12, User15 und User24 schreiben nach "NOT ARRIVED" einfach weiter, als wären sie angekommen.
- **Testende:**

  | Art des Endes | Tests |
  |---|---|
  | direkt nach Orts- oder Reisefehler | User15, User16, User17, User19, User20, User24, User25, User26 (8 von 19) |
  | Tod der Figur | User09, User10, User11, User23 |
  | Überfall nicht verarbeitet | User13 |
  | offenes Ende | User08, User12, User14, User18, User21, User22 |

  User25 versuchte vorher einen Swipe. Im Feedback (.284) schreibt er: "ich werde jetzt hier stoppen da ich genervt bin".
- **Swipes:** Nur 3 Erzählerantworten haben eine zweite Variante (User12 M69, User25 M17, User25 M21). Das .284-Feedback erwähnt: "wieder fehler bei der Szenen Erstellung. ein swipe hat es geregelt".
- **Edits:** 3 eigene Nachrichten hat er nachträglich bearbeitet. Alle drei Edits **kürzen**, indem sie einen zweiten Akt entfernen:
  - User12 M59: Rückweg entfernt
  - User12 M137: Gebotsfrage entfernt
  - User26 M7: Zahlung aus der Anmeldung entfernt
- **Gelöschte Erzählerantworten** sind nur aus Feedback und Reviews belegt, z. B. .211: "Narrator message gelöscht und es in 2 Messages aufgeteilt". Den verworfenen .265-Zweig von User18 hat er mit dem Build .266 neu gespielt.

**Deutung.** Sein Fehlermodell lautet: Die Engine verträgt nur eine Sache pro Nachricht, und frei getippte Orte sind riskant. Er reagiert darauf mit Aufteilen, Buttons und kürzeren Sätzen, nicht mit längeren Erklärungen. Seine Toleranz für wiederholte Reisefehler ist niedrig; er beendet dann lieber den Test und meldet den Fehler.

---

## 10. Schriftliches Feedback (Zusammenfassung mit Zitaten)

Das Feedback ist deutsch, umgangssprachlich und kleingeschrieben, wie seine Spieltexte. Inhaltlich ist es eine Mischung aus Fehlerbericht, Designidee und Lob.

**1. Reise- und Ortsfehler sind das Dauerthema.**
- .218: "wieder mal reise fehler … fühlt sich wieder zu eng ohne grund an"
- .220: "wieder die selbe reise sache" und "ich komme mit testen nicht weiter auf natürliche art da ich immer auf die selben alten fehler stoße"
- .270: "unser lieblingsfehler mit reise wieder am ende. das sollte hoffentlich so viel besser werden mit Buttons für reisen."
- .283: "wieder einen reise fehler den wir seit 50 Versionen haben"
- .284: "reisen und Orte sind wirklich unser arch Nemesis" und "alle orte die ich nicht mit button auswählen kann und schreibe kommen gefühlt zu 50 % zu solchen fehlern … ich werde jetzt hier stoppen da ich genervt bin"

**2. Er will Buttons für Routine und tippt Befehle schneller selbst.**
- .205: "QoL für faule user wie mich. Verkaufen und kaufen wie quesboard und aktions HUD mit Buttons"
- .265: Attributspunkte-HUD "brauche ich auch gar nicht da es schneller ist den befehl selber einzutippen"
- .276: "ich nutze immer den befehl"
- .283: "Gilde quest nehmen dungeon erkunden klappt mit den Buttons alles mittlerweile mit hoher success qoute"

**3. Mehrere Eingaben in einer Nachricht scheitern; er teilt auf.**
- .211: "da ich angst habe das was nicht klappt oder es zurückgewiesen wird mache ich alles in doppelter anzahl an Messages"
- .211: "equip und uneqip gekoppelt mit gebotsfrage hat gar nicht geklappt … in 2 Messages aufgeteilt"
- .265: "die engine ist überfordert mit zu vielen Inputs. ich schreibe sie einzeln nochmal"

**4. Er formuliert bewusst so, dass die Engine nicht stolpert.**
- .265: "I look at the questboard" statt "i go and look", "in meinem kopf spare ich eine Überprüfung weil ich kein "go" mache"
- .211: Das gesprochene "rest" wurde als Rastbefehl gebucht.

**5. Zufallsereignisse (PULSE) sind ihm zu häufig.**
- .205, .211: "gefühlt sind es oft spuren oder merkwürdige dinge denen ich folgen müsste"
- .268: "es kommt so vor als würde immer was passieren"
- .277: Party-Sucher in der Gilde "jeden run"

**6. NPC-Gedächtnis ist lückenhaft.**
- .218: Der Schreiber vergisst den Nachnamen.
- .265, .276: Gefährten kennen die Namen nach dem Auftrag nicht mehr.
- .277: "wieder der Namens fehler. das passiert wirklich jeden run"

**7. Aufträge sollen beim Betreten der Gilde schon erzeugt werden**, damit NPCs nicht über nicht existierende Aufträge reden (.265, .283, .286).

**8. Kampf und Balance.**
- .213: Er wünscht sich eine Aktion "Surrender".
- .265: Monster greifen gezielt den Magier an; das passt nicht zu Monstern.
- .276: "first strike einfach wieder rausnehmen"
- .277: "als mage angriff plus zurückweichen ist zu stark"
- .283: Der Dungeon ist "etwas leer".

**9. UI, CSS und Tempo.**
- .263, .265: CSS-Konsistenz, Party-Box
- .276: "großer Fan der bronze/Goldenen css Stilrichtung"
- .283 zum Tempo: "ausreiser dürfen keine 3 Minuten dauern und durchschnitt sollte sich schon unterhalb von 1 Minute aufhalten"

**10. Positives.**
- .284: "Neue Questfamilien sind cool … die Vielfalt macht spaß"
- .284: Musik und Hintergrundbilder, "weswegen ich auch mal wieder wirklich testen will statt openrouter runs zu beauftragen"

---

## 11. Vergleich mit dem bisherigen LLM-Testspieler (naturtest M3)

Herangezogen wurden vier Läufe mit je etwa 80 Eingaben:

| Lauf | Figur laut Ordnername | Annotation |
|---|---|---|
| M3-W-32063 | Krieger | manuell |
| M3-R-32061-T1 | Schurke | manuell |
| M3-M-32059-T1 | Magier | manuell |
| M3-M-32045 | Magier | nur automatisch, ohne Handlungszählung |

Handlungen und Kategorien wurden nach derselben Regel gezählt (`scripts/annot_llm/`).

| Lauf | Eingaben | Prosa | HUD-Anteil | Zeichen p25 / Median / p75 / p90 | Wörter Median | Aktionen Ø alle / Prosa | Mehrfach-Aktion Prosa | Sternchen | Anführungszeichen | kleiner Anfang | kleines i | Apostroph/Msg |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| M3-W-32063 | 80 | 73 | 16 % | 74 / 114 / 165 / 209.8 | 22 | 1.79 / 1.86 | 67 % | 0 % | 10 % | 0 % | 0 % | 0.32 |
| M3-R-32061-T1 | 78 | 76 | 4 % | 117.8 / 173 / 239.8 / 315 | 33.5 | 2.04 / 2.07 | 79 % | 0 % | 50 % | 0 % | 0 % | 1.83 |
| M3-M-32059-T1 | 80 | 73 | 10 % | 104 / 122 / 164 / 186.8 | 24 | 1.69 / 1.74 | 53 % | 0 % | 23 % | 0 % | 0 % | 0.71 |
| M3-M-32045 (nur automatisch) | 78 | 77 | 0 % | 110 / 141 / 191 / 220.8 | 29 | – | – | 0 % | 48 % | 0 % | 0 % | 0.71 |
| **LLM gepoolt (3 manuell)** | 238 | 222 | 10 % | 98.2 / 139 / 185 / 229 | 26 | 1.84 / 1.89 | 67 % | 0 % | 28 % | 0 % | 0 % | 0.96 |
| **Mensch alle** | 455 | 264 | 35 % | 38 / 54.5 / 81 / 112 | 11 | 1.22 / 1.32 | 28 % | 90 % | 0.4 % | 92 % | 98 % | 0 |
| **Mensch HUD-Ära** | 134 | 55 | 60 % | 29 / 43 / 65.5 / 93.2 | 9 | 1.15 / 1.27 | 27 % | 74 % | 0 % | 87 % | 98 % | 0 |

Kategorienmix in % (LLM gepoolt, 3 manuelle Läufe, gegenüber Mensch):

| | Reise | Info | Handel | Gilde | Quest | Kampf | Erkunden | Rast | Meta | Sonst |
|---|---|---|---|---|---|---|---|---|---|---|
| LLM | 22 | 19 | 14 | 4 | 7 | 10 | 15 | 2 | 6 | 1 |
| Mensch alle | 30 | 5 | 5 | 14 | 9 | 18 | 4 | 2 | 10 | 3 |
| Mensch HUD-Ära | 30 | 4 | 2 | 16 | 12 | 19 | 4 | 1 | 8 | 4 |

**Unterschiede (Befund).**

1. **Länge.** Das LLM schreibt 2,5- bis 3-mal so lang: Median 139 gegen 54,5 Zeichen (HUD-Ära 43), Wörter 26 gegen 11. Das p25 des LLM (98 Zeichen) liegt fast beim p90 des Menschen (112).
2. **Handlungen.**
   - LLM 1,84 gegen 1,22 pro Eingabe. Mehrfachhandlungen in 67 % gegen 28 % der Prosa.
   - Die Verteilung beim LLM ist 1:89, 2:105, 3:38, 4+:6; beim Menschen 1:364, 2:80, 3:7, 4+:2.
   - Der Engine-Planner erfasst beim LLM nur 1,37 der 1,93 manuell gezählten Akte (Übereinstimmung 43 %); beim Menschen sind es 1,01 von 1,25 (72 %).
3. **Schriftbild.**
   - Das LLM schreibt in korrekter Schriftsprache: Großschreibung am Satzanfang, großes "I", Apostrophe (0,96 pro Nachricht), 0 Tippfehler, keine Sternchen.
   - Rede setzt es in Anführungszeichen (28 %, im R-Lauf 50 %).
   - Der Mensch hat in allen diesen Punkten das Gegenteil.
4. **HUD-Nutzung.** Das LLM nutzt das HUD selten (10 %).
   - Wenn, dann meist als HUD-Freitext im Kampf, mit Erzählsatz zur Buttonaktion: "[Heavy Slash → Feral Hog A] I finish the wounded boar with a Heavy Slash."
   - Reise-Buttons nutzt es kaum; Ortswechsel beschreibt es ausführlich in Prosa: "I take the slip and leave the Guild through the north gate, following the road to the culvert by the warden's toll-house. If Harla Ost is about, I ask her when the adder was last seen."
   - Der Mensch drückt in der HUD-Ära 60 % seiner Eingaben als Button, meist ohne Text.
5. **Kategorienmix.**
   - Das LLM redet, handelt und untersucht viel mehr: Info 19 % gegen 5 %, Handel 14 % gegen 5 %, Erkunden 15 % gegen 4 %.
   - Es kämpft und nutzt die Gilde weniger: Kampf 10 % gegen 18 %, Gilde 4 % gegen 14 %.
   - Der R-Lauf ist ein langer Ermittlungsdialog mit mehreren Fragen pro Zug; ein solches Muster kommt beim Menschen nicht vor.
6. **Nebenhaken.** Das LLM folgt Hinweisen und befragt Nebenfiguren. Der Mensch ignoriert sie ausdrücklich und geht zum Auftrag.
7. **Fehlerverhalten.**
   - Das LLM wiederholt bei Ablehnung in Schleifen mit wechselnder Formulierung: 5 Anläufe für eine Bettbuchung im W-Lauf, 4 Verkaufsversuche im M-Lauf, 3× ungültiges `#assign`.
   - Es tippt `#pay` mit internen Entscheidungs-IDs.
   - Im Rollenspieltext verweist es auf die Oberfläche ("trade panel", "quest panel", "rest tab").
   - Der Mensch erwähnt die UI nie im Spieltext. Er teilt auf, wechselt zum HUD oder bricht ab.
8. **Meta.** Der Mensch tippt `#assign` sofort nach jedem Stufenaufstieg. Das LLM beschreibt Punkteverteilung teils in Prosa (W-Lauf M147).

**Deutung.** Der bisherige LLM-Spieler testet eher die Erzähl- und Planner-Robustheit gegen lange, verschachtelte Eingaben. Der Mensch testet den Kernablauf (Gilde → Auftrag → Dungeon → Abgabe) mit kurzen Einzelzügen und Buttons. Ein LLM-Spieler, der den Menschen imitieren soll, müsste vor allem kürzer schreiben, eine Handlung pro Zug machen, Buttons bevorzugen, Nebenhaken liegen lassen und den Schriftstil übernehmen (klein, ohne Apostrophe, Sternchen, Rede ohne Anführungszeichen).

---

## 12. Befunde und Deutungen getrennt

**Befunde** (direkt aus den Daten, reproduzierbar mit `stats.py`):

1. Die Länge ist kurz und eng verteilt; in der HUD-Ära ist sie noch kürzer (Abschnitt 4).
2. Eine Handlung pro Eingabe ist die Regel (80 %).
3. Der Stil ist über alle Builds stabil: klein, ohne Apostrophe, Sternchen, Rede ohne Anführungszeichen (Abschnitte 5 und 6).
4. Das Eröffnungsritual ist in allen 19 Tests gleich (8.1).
5. Ab .276 macht er Reise, Kampf, Annahme und Abgabe fast nur über Buttons. Getippte Reise kommt nur noch zu Orten ohne Button vor, und sie scheiterte dort 4 von 4 Mal (8.4).
6. Nach Ablehnungen formuliert er um, teilt auf, wechselt zum HUD oder bricht ab. Wörtliche Wiederholung ist selten (Abschnitt 9).
7. Nebenhaken lässt er meist liegen; direkte Hilfsbitten und Gruppenangebote nimmt er an (8.9).

**Deutungen** (plausibel, aber nicht direkt messbar):

1. Die Kürze ist teils Gewohnheit (schnelles Tippen), teils gelerntes Engine-Verhalten. Das Feedback stützt die zweite Lesart ("ich schreibe sie einzeln nochmal").
2. Er spielt als Tester mit Ziel "Kernschleife prüfen", nicht als Erzähler. Rollenspiel-Elemente (lächeln, Hand geben, seufzen) sind Würze, nicht Inhalt.
3. Die Formulierungen sind auf die Engine abgestimmt (Meta-Bewusstsein): "look" statt "go look", Zielnamen von der Karte, Preis im Zustimmungssatz.
4. Die niedrige Frustrationsschwelle bei Reisefehlern zeigt, wo für ihn die Grenze des "natürlichen" Spielens liegt. Ein imitierender Spieler sollte diese Stellen genauso treffen, statt sie zu umgehen.
5. Das seltene Erkunden und Gespräch kann auch am Testziel liegen (Kernablauf), nicht an fehlendem Interesse. Wo er ein Feature testen wollte (Handel in .211, Party in .265 bis .277), wird er ausführlicher.

---

## 13. Split-Vorschlag

**Profil (Aufbau):** 16 Tests, User08–User15, User17–User23 und User25.
- 399 Eingaben, 237 Prosa-Nachrichten.
- Davon HUD-Ära: User21, User22, User23 und User25 mit 95 Eingaben und 40 Prosa-Nachrichten.

**Hold-out (Prüfung):** 3 Tests, 56 Eingaben, 27 Prosa-Nachrichten.

| Test | Build | Grund |
|---|---|---|
| **User24** | .283, HUD-Ära | Vollständiger HUD-Zyklus ohne Party: Anmeldung, Brett, HUD-Außenauftrag, HUD-Dungeon mit "leise gehen", Boss, HUD-Abgabe. Danach frei getippte Stadtwege zu Orten ohne Button (Badehaus mit Preisfrage und Zahlung, Laden mit NOT ARRIVED). Er prüft also genau die Mischung aus Buttons und Prosa, die das Profil treffen muss. Der gleiche Build .283 ist mit User23 im Profil, sodass Build-Effekte nicht mit dem Hold-out vermischt sind. |
| **User26** | .286, HUD-Ära | Neuester Build mit Standardzyklus und Suche. Er prüft, ob das Profil auf den aktuellen Stand übertragbar ist. Er ist klein (10 Eingaben) und taugt daher nur als Rauchtest. |
| **User16** | .220, älter | Enthält, was den HUD-Hold-outs fehlt: ein NPC-Informationsgeschäft (Kräutersammler), Schleichen, Kampf mit HUD+Text, Befehlsfehler mit Umformulierung (`#int` → `#assign`) und ein Testende nach zweifachem NOT ARRIVED. Er prüft Gesprächs- und Fehlerreaktionen. |

**Warum diese Tests im Profil bleiben:**
- **User12 und User15** sind die einzigen Quellen für Handel, Gasthaus, Einkauf und die `#item`-Wiederholserie.
- **User18** ist die einzige Quelle für mehrstufige Partyverhandlung und Aufteilen nach Ablehnung.
- **User21 und User22** tragen 14 der 16 HUD+Text-Nachrichten der HUD-Ära (Gruppenansagen im Dungeon).
- **User23** ist der zweite .283-Test und die einzige HUD-Flucht.
- **User25** ist der einzige .284-Test, mit Spurensuche und Abbruch nach Fehler.

**Vergleichbarkeit** (`stats.json`, Pools `profil`, `profil_hud_era`, `holdout`, `holdout_hud_era`):

| Pool | Eingaben / Prosa | HUD-Anteil | Zeichen Median (p25–p75, p90) | Aktionen Ø | Mehrfach-Aktion Prosa | Sternchen |
|---|---|---|---|---|---|---|
| Profil | 399 / 237 | 34 % | 55 (39–81, 113,6) | 1,22 | 28 % | 90 % |
| Profil, HUD-Ära | 95 / 40 | 62 % | 43,5 (29–69, 98) | 1,16 | 25 % | 68 % |
| Hold-out | 56 / 27 | 45 % | 50 (32,5–77,5, 99) | 1,16 | 30 % | 96 % |
| Hold-out, HUD-Ära | 39 / 15 | 56 % | 38 (29–62, 75,4) | 1,13 | 33 % | 93 % |

Grenzen des Hold-outs:
- Der HUD-Ära-Teil (39 Eingaben, 15 Prosa) reicht für grobe Prüfungen: Länge, HUD-Anteil, Handlungen pro Zug, Kategorienmix, Kleinschreibung, Sternchen. Für feine Stilwerte wie die Tippfehlerrate reicht er nicht; im Hold-out liegt sie wegen zweier Fehler in einer User26-Nachricht bei 1,15.
- Im HUD-Ära-Hold-out fehlt Gespräch mit Gruppe; das prüft nur User16 aus der älteren Zeit.
- Few-Shot-Kandidaten stammen ausschließlich aus Profil-Tests (`fewshot_candidates.md`).

---

## 14. Datenlücken und Unsicherheiten

1. **Kleine HUD-Ära-Stichprobe.** 134 Eingaben, davon 55 Prosa, aus 6 Tests. 3 dieser Tests haben 5 oder 6 Prosa-Nachrichten. Perzentile pro Test sind instabil.
2. **Handel in der HUD-Ära** ist nur mit 2 Nachrichten belegt (Badehaus, User24). Wie er den Handels-Tab ab .283 nutzen würde, ist unbekannt; er hat ihn laut Feedback nicht zum Laufen gebracht.
3. **Herkunft von `#rest N` und `#party disband`** ist nicht bestimmbar: 7 Eingaben bleiben `unknown`.
4. **Gelöschte Nachrichten und Antworten** fehlen im Export. Sie sind nur über Feedback und Reviews belegt (z. B. User13, gelöschter HUD-Freitext-Versuch; User12, gelöschte Erzählerantwort). Die Zahl der Swipes und Edits ist deshalb eine Untergrenze.
5. **Fast nur eine Klasse.** 18 von 19 Tests spielen denselben Magier. Die Skillwahl (Flächenzauber zuerst, Zurückweichen) ist klassenspezifisch. Für den Krieger gibt es nur User25 mit einem einzigen Kampfzug, für den Schurken gar keine menschlichen Daten.
6. **Annotation durch eine Person.** Kategorie, Handlungszahl, Ergebnis, Reaktion und Situationszusammenfassung sind manuell und ohne Zweitcodierung. Der Abgleich mit den Planner-Akten (72 % gleich) ist nur eine Plausibilitätsprüfung.
7. **Ergebniscodierung.** Bei "NOT ARRIVED" mit weiterlaufender Erzählung ist die Grenze zwischen S und P eine Ermessensfrage; ich habe P gewählt, wenn die Engine die Handlung nicht gebucht hat.
8. **LLM-Vergleich.** Die Handlungszählung ist nur für 3 Läufe manuell. Die LLM-Läufe haben andere Figuren, andere Startorte und vermutlich andere Spielanweisungen; ein Teil der Kategorienunterschiede liegt am Szenario.
9. **Kein Feedback** für .207 (User09, User10). Für .208 liegt nur ein einzelnes wörtliches Zitat vor.
10. **Denk- und Tippzeit** (`send_date`) ist im Datensatz enthalten, wurde aber nicht ausgewertet.

---

## 15. Reproduktion

```
PROFIL_STAGING=<leeres Arbeitsverzeichnis> python3 -I /home/user/lab/profil/scripts/build.py      # -> messages.jsonl
python3 -I /home/user/lab/profil/scripts/stats.py                                                # -> stats.json
python3 -I /home/user/lab/profil/scripts/fewshot.py                                              # -> fewshot_candidates.md
```

`extract.py` lässt sich einzeln mit einem Arbeitsverzeichnis als Argument aufrufen und schreibt dann `base.json`.

Die Skripte im Überblick:

| Datei | Aufgabe |
|---|---|
| `sources.py` | Quellenliste und Entpacken ins Staging-Verzeichnis |
| `extract.py` | automatische Felder aus den Chats |
| `features.py` | Stilmaße und Tippfehlerliste |
| `annot/*.py` | manuelle Felder pro Test |
| `annot_llm/*.py` | manuelle Felder der LLM-Läufe |
| `build.py` | Zusammenführen; Zählregel im Docstring |
| `stats.py` | Kennzahlen; Split-Liste `HOLDOUT` |
| `fewshot.py` | Few-Shot-Liste |
