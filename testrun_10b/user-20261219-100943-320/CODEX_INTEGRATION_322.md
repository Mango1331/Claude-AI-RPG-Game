# Avereth .322 – Sechs Startstile und U38-Anschlusskorrekturen

**19.12.2026 · Technischer F/E-Kandidat für den GPT-Gegenreview.** [Auftrag](AUFTRAG_CODEX_INTEGRATION_322.md) · [Kreativentwurf](CODEX_KREATIVE_STARTSTILE.md) · [Startstil-Review](GPT_CODEX_STARTSTILE_GEGENREVIEW.md) · [.321-Review](GPT_CLAUDE_UMSETZUNG_GEGENREVIEW_321.md) · [Ausgangsstand und Übergabe](CLAUDE_U38_UMSETZUNG_321.md)

[A0 .322](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/65b5d6212d204c3098549ac965643cc2df69a528) baut direkt auf [.321](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/76e8846327036e0fe2ad6332daa7114797ba2dd0) auf. Der geprüfte Auftragsstand auf `main` war `1ba9589d960f2c634a2fdb43fdd6f7c8910df4af`. Produktarbeit ausschließlich auf `experiment/211-openrouter-helper-single-runner`. Alle sechs Zwischenpakete wurden einzeln gepusht und am Remote geprüft.

## 1. Was sich im Spiel ändert

Bei einem neuen Charakter wählst du eine Grundklasse, einen Stil und zwei verschiedene Techniken aus seinem Pool. Der Start gewährt einmalig den Basic Attack, beide Techniken auf P1, das ausgerüstete Kit und 50 Gold. Reisekleidung und Beutel bleiben erhalten. Die spätere Entwicklung folgt weiterhin deinen Handlungen. Ein Magier darf einen Bogen benutzen, ein Kämpfer zum Fokus wechseln. Eine gelernte Technik bleibt bei einem Ausrüstungswechsel erhalten.

| Klasse und Stil | Ausgerüstetes Kit mit DEF/MDEF | Frei wählbare Techniken | Paare |
|---|---|---|---:|
| Rogue · Blindside | Dolch ATK 10, leichte Rüstung 2/3 | **Blind Angle**, Twin Fang, Evasive Step, Long Lunge, Guarded Cut, Fan of Blades, Piercing Thrust | 21 |
| Rogue · Reedwatch | Kurzbogen ATK 10, leichte Rüstung 2/3, getragener Köcher mit 20 Standardpfeilen | **Reedline Shot**, Evasive Step, Power Shot, Twin Shot, Feint | 10 |
| Warrior · Bell Ward | Arming Sword ATK 8, Ring Mail 4/2, Schild 3/2 | **Bell Catch**, Heavy Slash, Guard, Cleave, Charge, Deflect, Storm Step | 21 |
| Warrior · Long Measure | Langschwert ATK 10, leichte Rüstung 2/3, Nebenhand frei | **Wake Cut**, Storm Step, Quick Slash, Heavy Slash, Cleave, Deflect | 15 |
| Mage · Waybinder | Runenbuch MATK 10, Roben 2/3 | **Folded Road**, Arcane Wave, Arcane Bolt, Flame Lance, Focused Ward, Thunderstone | 15 |
| Mage · Kiln Walker | Stab MATK 10, Roben 2/3 | **Forked Ember**, Thunderstone, Blink, Arcane Ward, Arcane Wave, Arcane Bolt | 15 |

Alle Kits und Pools wurden einschließlich Reihenfolge gegen [kits.json](STARTSTILE_CODEX/kits.json) abgeglichen. Die sechs Namen stehen im Menü. Die neue Wahl gilt bei der Erstellung und vergibt in bestehenden Spielständen kein zweites Kit. Die bisherigen Ausrüstungsnamen funktionieren als Aliase im Freitext. Bei sechs Warrior- und drei Mage-Paaren passen beide Kits. Ohne Stil fragt die Engine nach und wartet mit der Vergabe. Insgesamt **97 stilgebundene Paare** aus 37 Poolplätzen mit 29 unterschiedlichen Techniken.

### Sechs neue Techniken

Alle sechs sind F/C1-Hauptaktionen. Die folgenden Werte gelten vor Modifikatoren. Die vollständige Rechentabelle steht in Abschnitt 4.

- **Blind Angle** kostet 7 STA und verlangt einen Dolch. Du wechselst ein Band und bereitest +30 % Modified Power für den nächsten Angriff bis Ende des Folgezuges vor. Überraschung entsteht dadurch nicht.
- **Reedline Shot** kostet 8 STA und einen Pfeil aus dem Bogen. Der Schuss reicht bis MEDIUM und ignoriert Teildeckung. Volle Deckung blockiert ihn. Der eigene Kritwert beträgt 10 % bei ×1,5, mit Vorbereitung kommen 10 Prozentpunkte hinzu. PER, Ausrüstung und Obergrenze gelten weiterhin.
- **Bell Catch** kostet 8 STA und verlangt Schild plus Schwert oder Dolch. MDEF steigt bis zum nächsten eigenen Zug. Der nächste Angriff bis Ende dieses Zuges erhält +25 % Modified Power, auch ohne gegnerischen Treffer.
- **Wake Cut** kostet 8 STA und verlangt Schwert plus freie Nebenhand. Der Schlag reicht ohne Aufschließen bis SHORT. Danach gelten auf P1 +2 DEF bis zum nächsten Zug. Teildeckung wirkt auf Distanz.
- **Folded Road** kostet 10 MP und verlangt einen Fokus. Du wechselst ein Band und erhältst eine Barriere bis zur Erschöpfung oder zum nächsten eigenen Zug. Die Bewegung verbraucht die Hauptaktion.
- **Forked Ember** kostet 7 MP und verlangt einen Fokus. Zwei magische Treffer bis SHORT greifen dasselbe Ziel an. Jeder nutzt die halbe MATK und trifft einzeln auf MDEF. Bei Niederlage endet die Folge. Der Name fügt keinen Feueraspekt hinzu.

Stab und Runenbuch verwenden beide die Waffenfamilie `focus`. Das Buch bleibt ein ausrüstbarer Gegenstand. Es wird beim Lernen weder als Quelle angeboten noch verbraucht.

## 2. Zuordnung der sieben Befunde

| Befund | Produktänderung und Nachweis |
|---|---|
| CS-01 · Bindungen | `derived.js` wertet Waffenfamilie und Nebenhand aus. `handsOf` erkennt Starter- und Instanzschilde an den Ausrüstungsdaten. Kampf und Weltaktionen, HUD, Aktionsauswahl, Waffenwechsel, NPC-Aktionen, Praxis, Lernen, Anprobe und Händlervergleich benutzen dieselbe Prüfung. Die Gegenprobe entfernt einen Schild in der Anprobe und projiziert einen marktüblichen Schild am Tresen. Bell Catch und Wake Cut wechseln entgegengesetzt die Verfügbarkeit, ohne die echte Ausrüstung anzutasten. |
| CS-02 · Konkrete Quellen | Zwölf einzelne F-Handbücher im regulären arkanen Handel in Stadt und Kleinstadt. Ein zugelassener Katalogschlüssel bindet Angebot, Ware, Quelle, Lernziel und Vergabe an die konkrete Technik. Gleichnamige freie Texte lehren nichts. Tests prüfen Kauf, verlorene und vertauschte Quelle, gleichwertige Kopie, falschen Rang, Ausrüstung und Wiedererwerb nach Entwicklung. |
| CS-03 · Start- und Bogendaten | Die sechs Pools werden explizit geladen. Keine automatische Erweiterung durch `fieldTechniques`. Die drei Laufzeitkarten bleiben in `field_techniques.js`. Alle 32 Start- und ergänzenden Bogentechniken wurden einzeln bis zur angenommenen E-Entwicklung geprüft. |
| CS-04 · Sichtbare Wahl | Die Mehrdeutigkeitsregel aus .321 bleibt erhalten. Alle 97 Paare durchlaufen die echte Erstellung. Browserproben prüfen die Stilnamen, Formeln, Bedingungen, Wahl und Buchung. Leere Slots zeigen „Empty“ mit neutralem Symbol. „Negotiate“ bleibt zusammen. Die öffentlich bekannte Rolle „Fletcher“ ersetzt die interne Schmiedebezeichnung am Tresen. |
| U38-GPT-321-01 · Selbstpraxis | `selfPractice` in `v4/growth.js` erkennt eine bekannte Technik ohne Lehrer oder Material in `train` und `study`. Planner und System greifen auf dieselben Regeln für Sicherheit, Ausrüstung, Zeit, Tageslimit und PULSE zurück. Beide Umgehungen mit 60 Minuten und +18 PP waren auf .321 reproduzierbar. Mit Bogen und Fan of Blades bzw. mit Aimed Shot neben dem wachsamen Keiler werden weder Zeit noch PP gebucht. Geschützte Praxis, Unterbrechung, Lehrer, Material, neue Ziele und gemischte Weltaktionen sind separat geprüft. |
| U38-GPT-321-02 · P5 → E | Die Rangprüfung erfasste sechs fehlende Entwicklungen. Die gezielten C2- und Vererbungsentscheidungen stehen in Abschnitt 3. Zusätzlich wurden drei Kollisionen bei parallel entwickelten Techniken behoben. Zwei echte qualifizierende Kämpfe pro neuer Technik erzeugten die Belege für Angebot und Annahme. |
| U38-GPT-321-03 · generisches `shot` | Planner und Befehlskontext kennen die Schusstechnik. Das Angebot „Precision Shot“ nutzt den bestehenden Baukasten mit Bogen und Pfeil. Regulärer Kauf bis zum Einsatz ist geprüft, ebenso die Lehrerbedingungen mit und ohne Ausbildung, Bogen und Zusage. |

### Lernweg und Anschluss an die übrige Engine

Die sechs neuen Techniken sowie Aimed Shot, Quick Shot, Focus Aim, Power Shot, Twin Shot und der aus dem Startpool entnommene Razor Cut haben jeweils ein eigenes Handbuch. Der F-Grundwert beträgt 120 Gold, der Tresen berechnet den tatsächlichen Preis. Der Kauf gibt dir das Buch. In „Study & practice“ arbeitest du am Lernziel. Für diese Handbücher gelten 100 LP bei C1 bzw. 200 LP bei C2. Die Quelle und die benötigten Hände werden auch bei der abschließenden Vergabe geprüft. Gelernte oder weiterentwickelte Techniken sind gegen erneute Vergabe geschützt.

Das generische „Precision Shot“ hat eine eigene Warenidentität. Es bleibt dem regulären F/E-Angebot für Handbücher und Steine mit Orts- und Rangprüfung unterworfen. Eine passende Lehrperson braucht die fachliche Voraussetzung und eine Lehrzusage. Es gibt keinen `form_*`-Lernweg und keinen importierten Laboradapter.

## 3. Entscheidungen zur Entwicklung

- Aimed Shot, Power Shot und Twin Shot verwenden **C2 mit 75 statt 50 PP je Stufe**. Aimed Shot hat zwei Merkmale, LONG und Teildeckung ignorieren. Seine Kosten steigen von 7 auf 8 STA bis zur Untergrenze des Bandes. Power Shot braucht Raum für E-Basis 24. Twin Shot passt mit zwei Treffern und 11 STA in dasselbe Band. Quick Shot und Focus Aim bleiben C1. Focus Aim ist als Vorbereitung frei nutzbar und wirkt auf den nächsten Fernangriff.
- Twin Fang, Storm Step und Thunderstone nutzen ebenfalls C2 mit 75 statt 50 PP. Damit bleiben Trefferzahl, Kosten und Stärke der Laufzeitkarten erhalten. Twin Fang benötigt einen Dolch, Storm Step eine Nahkampfwaffe. Thunderstone berechnet physischen Schaden mit MATK gegen DEF. Der E-Nachfolger behält diese Kombination.
- Evasive Step behält 35 % Reduktion und seine Nebenaktion. Der Validator erlaubt die übernommene Ausprägung nur an der passenden Herkunft und Wirkung. Für frei erzeugte Reduktionen bleibt das Limit 25 %. Auch die MDEF nach Storm Step bleibt an die geprüfte Vorlage gebunden.
- Bei Entwicklung, Durchbruch und Kombination übernimmt der Komponist die Voraussetzungen der Basistechnik. Der Katalogursprung `base_skill` hält die Zuordnung auch über weitere Schritte fest. Die Prüfung umfasst Waffenfamilie, Nebenhand, Munition und Schadenstyp. Reedline Shot behält sein eigenes Kritprofil. Flächenform, Kampfsymbolik und Effektdetails bleiben in der aufgelösten Karte sichtbar.
- Ähnliche Tags und Effektarten ließen Quick Slash und Heavy Slash, Arcane Ward und Focused Ward sowie Feint und Focus Aim jeweils um denselben E-Platz konkurrieren. Die E-Prüfung berücksichtigt nun auch die Katalogherkunft. Die drei Paare lassen sich gemeinsam anbieten und annehmen. Die Duplikatprüfung generischer Formen bleibt bestehen.

## 4. Geladene Werte und Rangschritt

Direkt aus `loadProductContent` nach Anwendung des F/E-Profils, `promotionPp`, `combatSlot` und `developSkill`. Die letzten vier Zeilen ergänzen die 29 Starttechniken um weitere Handbücher. Kosten und Formeln sind Basiswerte vor Übungs-, Ausrüstungs- und Kampfmodifikatoren. Für zwei Treffer gilt die Formel je Treffer. Die E-Spalte gibt nur Änderungen der Grundwerte an. „Gleich“ bedeutet gleicher Zahlenwert bei neuem Rang. Der allgemeine E-Kostenrahmen hebt Forked Ember auf 8 MP. „Zusatzband“ setzt das Aufschließen bis ENGAGED voraus.

| Technik | C / PP | Kosten F | Reichweite | Rohwert und Effekt F | Änderung E |
|---|---:|---:|---|---|---|
| Bell Catch | C1 / 50 | 8 STA | Selbst | MDEF 3 + ⌊VIT×0,5⌋ · nächster Angriff +25 % | MDEF 4 + ⌊VIT×0,5⌋ |
| Heavy Slash | C1 / 50 | 7 STA | ENGAGED | 10 + STR×1,5 + ATK | Basis 15 |
| Guard | C1 / 50 | 8 STA | Selbst · Nebenaktion | DEF 3 + ⌊VIT×0,375⌋ | DEF 4 + ⌊VIT×0,375⌋ |
| Cleave | C2 / 75 | 10 STA | ENGAGED | 8 + STR×1,25 + ATK · Nahbereich | Basis 12 |
| Charge | C1 / 50 | 8 STA | ENGAGED | 8 + STR×1,25 + AGI×0,375 + ATK · Zusatzband | Basis 12 |
| Deflect | C1 / 50 | 6 STA | Selbst | −25 % Schaden | gleich |
| Storm Step | C2 / 75 | 13 STA | ENGAGED | 8 + STR×1,125 + WIL×0,5 + ATK · Zusatzband · danach +8 MDEF | Basis 12 |
| Wake Cut | C1 / 50 | 8 STA | SHORT | 7 + STR×0,75 + AGI×0,875 + ATK · danach +2 DEF | Basis 10 |
| Quick Slash | C1 / 50 | 5 STA | ENGAGED | 6 + STR×0,875 + AGI×0,625 + ATK | Basis 9 |
| Folded Road | C1 / 50 | 10 MP | Selbst | Barriere 4 + ⌊WIL×1⌋ · 1 Band | Barriere 6 + ⌊WIL×1⌋ |
| Arcane Wave | C2 / 75 | 14 MP | MEDIUM | 8 + INT×1,25 + MATK · Zielband | Basis 12 |
| Arcane Bolt | C1 / 50 | 10 MP | MEDIUM | 10 + INT×1,875 + MATK | Basis 15 |
| Flame Lance | C2 / 75 | 16 MP | LONG | 16 + INT×2,375 + MATK | Basis 24 |
| Focused Ward | C2 / 75 | 14 MP | Selbst | Barriere 10 + WIL×2 | Barriere 15 + WIL×2 |
| Thunderstone | C2 / 75 | 12 MP | SHORT | 12 + INT×1,375 + WIL×1 + MATK | Basis 18 |
| Forked Ember | C1 / 50 | 7 MP | SHORT | 2 × (6 + INT×0,875 + ½ MATK) | Basis 9 · 8 MP |
| Blink | C1 / 50 | 8 MP | Selbst · Nebenaktion | 1 Band | gleich |
| Arcane Ward | C1 / 50 | 10 MP | Selbst | Barriere 6 + WIL×1,5 | Barriere 9 + WIL×1,5 |
| Blind Angle | C1 / 50 | 7 STA | Selbst | 1 Band · nächster Angriff +30 % | gleich |
| Twin Fang | C2 / 75 | 12 STA | ENGAGED | 2 × (6 + AGI×0,5 + PER×0,625 + ½ ATK) | Basis 9 |
| Evasive Step | C1 / 50 | 5 STA | Selbst · Nebenaktion | 1 Band · −35 % Schaden | gleich |
| Long Lunge | C1 / 50 | 8 STA | ENGAGED | 8 + AGI×1,5 + ATK · Zusatzband | Basis 12 |
| Guarded Cut | C1 / 50 | 8 STA | ENGAGED | 6 + AGI×1,375 + ATK · danach +4 DEF | Basis 9 |
| Fan of Blades | C2 / 75 | 10 STA | SHORT | 6 + AGI×1,125 + ATK · Zielband | Basis 9 |
| Piercing Thrust | C1 / 50 | 9 STA | ENGAGED | 11 + AGI×0,75 + PER×1 + ATK · ignoriert Teildeckung | Basis 16 |
| Reedline Shot | C1 / 50 | 8 STA | MEDIUM | 9 + PER×1,125 + AGI×0,5 + ATK · ignoriert Teildeckung · 1 Pfeil | Basis 13 |
| Power Shot | C2 / 75 | 12 STA | LONG | 16 + AGI×1,875 + ATK · 1 Pfeil | Basis 24 |
| Twin Shot | C2 / 75 | 11 STA | MEDIUM | 2 × (4 + AGI×0,875 + ½ ATK) · 2 Pfeile | Basis 6 |
| Feint | C1 / 50 | 5 STA | Selbst | nächster Angriff +35 % | gleich |
| Aimed Shot | C2 / 75 | 8 STA | LONG | 10 + AGI×1,75 + ATK · ignoriert Teildeckung · 1 Pfeil | Basis 15 |
| Quick Shot | C1 / 50 | 5 STA | MEDIUM | 6 + AGI×1,5 + ATK · 1 Pfeil | Basis 9 |
| Focus Aim | C1 / 50 | 5 STA | Selbst | nächster Fernangriff +35 % | gleich |
| Razor Cut | C1 / 50 | 5 STA | ENGAGED | 6 + AGI×1,5 + ATK | Basis 9 |

## 5. Technische Abnahme

### Gezielte Gegenproben während der Entwicklung

Zuerst wurde pro Filter die Dateiliste mit `npm run test:quick -- … --list` kontrolliert. Die Zahlen sind überlappende Zwischenläufe und werden nicht zur Releasezahl addiert.

| Prüfung | Beobachtung und Ergebnis |
|---|---|
| Selbstpraxis | Zwei rote Originalmuster auf .321. Nach gemeinsamer Prüfung 21/21 mit `u38_practice u38_chains pulse_ii`. Tageslimit, geschützter Ort und Unterbrechung einer offenen Pause sind enthalten. |
| Rang und Ausrüstung | Vor der Korrektur fehlten die E-Angebote für Storm Step, Thunderstone, Evasive Step, Twin Fang, Aimed Shot und Power Shot. Danach 72/72 mit `u38 cp318_review ammo318 mv317_combat`, einschließlich Munitionsregressionen. |
| Quellen | Das erste reale Angebot enthielt nur Ice Bolt, Earth Ward, Light Mend und Wind Strike. Nach Anschluss des Katalogs und des generischen Schusses wurden gleiche Quellen mit fehlendem Aspekt vereinheitlicht und der Lehrertest mit tatsächlicher Ausbildung eingerichtet. Die korrigierten Erwerbs- und Schutzfälle bestanden. |
| Erstellung und Kampf | Die erste breite Testauswahl deckte eine Lücke im Nebenhand-Schema, ungültige alte Skillpaare und Annahmen über die bisherige Startausrüstung auf. Nach Anpassung 56/56 gezielt. F-Kampf mit jedem echten Kit, Verweigerung mit falschen Händen in Kampf, Welt, Anzeige und Praxis, danach 26/26 in den gezielten Anschlussfällen. |
| Gemeinsame E-Angebote | Die zweite Karte des Slash-Paars fehlte zunächst. Nach Korrektur 29/29 mit `u38_bow_growth u38_chains`, einschließlich aller drei kollidierenden Paare, Schildvergleich und zwölf Rangkämpfe. |
| Werkzeuge | Zwei alte Werkzeugtests setzten Razor Cut als Startskill voraus. Die aktiven Startvorgaben verwenden jetzt Guarded Cut. Kein neues Simulationsarchiv und keine neue Balancekampagne. Letzter gezielter Satz 44/44 einschließlich `tests/sim/combat.test.js` und der Kampagnenprüfung. |

**Was die Prüfungen abdecken**

- `tests/v4/u38_start_styles.test.js` prüft je Paar die tatsächliche Wahl, den Basic, zwei Skills, Gold, Kit, genau einen Abschluss, Rekonstruktion aus dem Ereignislog und Wiederholungsversuch. Hinzu kommen Wahl ohne Stil, falscher Stil und gemischte Paare.
- `tests/v4/u38_chains.test.js` führt zehn Erwerbsketten durch. Ein Mage erlernt die beiden Rogue-Techniken, ein Rogue die vier Warrior- und Mage-Techniken, die drei zusätzlichen Bogenlektionen und den generischen Schuss. Der Händler, ausreichendes Gold, Tage und Wechselgear sind Testvorgaben. Angebot, Preis, Bestätigung, Kauf, Lernen, Grant, Refold und Kampfeinsatz laufen durch den Produktcode. Quellenverlust und Austausch am Vergabezeitpunkt ergeben keinen Grant. Die Startklasse bleibt bestehen.
- `tests/v4/u38_bow_growth.test.js` setzt für die vollständige Matrix Stufe 15, P5 und zwei Kampfbelege und prüft Evidenz, Angebot, Annahme und die aufgelöste E-Karte. Zusätzlich spielt `u38_chains` alle sechs neuen Techniken ab einem vorbereiteten P5-Charakter auf Stufe 15 gegen jeweils zwei Gegner auf Stufe 13. Diese zwölf Kämpfe erzeugen ihre Belege selbst. P5 bleibt erhalten. Der Versuch eines erneuten Lernens aus dem F-Handbuch wird abgelehnt. Kein Durchspielen des gesamten Levelaufstiegs.
- `tests/ui/stage_recipes.test.js` deckt die Zuordnung der Kampfanimationen aller Poolplätze ab. Die Bühne verwendet die Effekte der aktuellen Karte für Bewegung, Treffer und Barriere. Die Anprobe berücksichtigt beide Hände. Bei der vorhandenen Kostümprobe wird der nun standardmäßig getragene Schild ausdrücklich vor der Leerprobe abgenommen.

### Chromium mit echter Produktbühne

`tests/ui/u38_stage_browser.test.js` lädt den Produktcode in Chromium über den Bühnen-Testaufbau und bucht die gesendeten Aktionen in der Engine. Die erste Prüfung bei 760 Pixeln deckte eine über dem geöffneten Buch liegende Eingabeleiste auf. Nach der Korrektur des Stapelkontexts bestand der gezielte Browsersatz mit Kostümprobe **10/10**. Alle Browserfälle sind auch im finalen Release enthalten.

| Interaktion | 1440 × 900 | 760 × 900 |
|---|---|---|
| Alle sechs Stile, jeweils zwei Skills gewählt und Start bestätigt, neue Technik im Spellbook geöffnet | 6/6 | 6/6 |
| Bedingungen, Kosten, Wirkung und bei Angriffen Rohformel in der Auswahl | bestanden | bestanden |
| Reedwatch, Praxis mit Reedline Shot | 60 Minuten, +18 PP | 60 Minuten, +18 PP |
| Original i57, gekauften Köcher anlegen und ablegen | 5+3 → 8+0 → 5+3 | 5+3 → 8+0 → 5+3 |
| Original i54, Fletcher, Menge, Warenkorb, Kauf mit Testbudget | einmal 40 Pfeile, 200 → 160 Gold | einmal 40 Pfeile, 200 → 160 Gold |

Die geprüften Container hatten keinen horizontalen Überlauf. Keine gemeldeten Seiten- oder Avereth-Fehler. Die Browserprobe lädt die Produktbühne lokal und sendet Aktionen an die Engine. Die separate Hostprüfung unten testet die Einbindung in SillyTavern.


### Abnahme von .322

Der Produktcode blieb ab `4a7e0f27` unverändert. Zwischen Release und finalem Hostlauf änderte sich nur die Erwartung im ST-Prüfskript `tools/st_live/run_c.mjs`. Das bestätigen der Git-Diff und ein Vergleich beider ZIPs. Die Releaseprüfung lief einmal.

| Lauf | Ergebnis |
|---|---|
| `npm run test:release` | `4a7e0f27` · **1.238/1.238** aus 179 Dateien in 117,2 s. Null Fehler, Abbrüche, Skips oder TODOs. |
| `npm run smoke:st:isolated` | `65b5d621` · **81/81**, 0 Seitenfehler, 167 s, `campaign_current`. |

Die erste isolierte Kampagne auf `4a7e0f27` meldete 80/81. Bei „flame lnace“ enthielt die Systemrückfrage Basic Attack, Arcane Wave und Flame Lance in der neuen Poolreihenfolge. Der Test `typoAsks` erwartete Flame Lance vor Arcane Wave. Die MP blieben bei 56. Es gab keine Buchung. Die korrigierte Prüfung verlangt alle drei Optionen genau einmal, lässt beide Reihenfolgen zu und prüft weiterhin Rückfrage, MP, Ereignisse und ausbleibenden Erzähleraufruf. Gegenproben mit fehlender, fremder oder doppelter Option scheitern wie vorgesehen. Für die geänderte Hostprüfung wurde der isolierte Lauf wiederholt.

Die isolierte Kampagne bestätigte Speichern, Laden und Fortsetzung, Swipe und Rückkehr zum gleichen Zustand, Regenerate ohne zweite Planung, Bearbeiten und erneutes Laden. SillyTavern protokollierte beim Verarbeiten von Nachrichten Warnungen zu leeren Swipes und ergänzte fehlende `swipe_info`. Die Zustands- und Wiederholungsprüfungen bestanden. `#practice mage.arcane_wave 60` buchte im Testchat genau eine Stunde und +18 PP ohne Modellaufruf. Nach dem Neuladen blieben Minute 676 und 18 PP bei erfolgreicher Integritätsprüfung erhalten.

Node 24.22.1, Chromium 156.0.8078.79 aus `/usr/bin/chromium`, SillyTavern 1.19.1 in der markierten Sandbox mit Mock-Provider. Die sechs Starts und der Pfeilkauf wurden in der Bühne geprüft, die zehn Erwerbsketten in der Engine. Die isolierte Hostkampagne ist ein eigener Durchlauf und bildet keine sechs vollständigen Kampagnen ab.

### Grenzen und nächster Prüfschritt

**U38 i120 bleibt begründet offen.** Die Geschichte enthielt seinerzeit zusätzliche Münzen, Rüstung und fliehende Goblins. Die zwei `object.new`- und die eine `creature.new`-Abweichung wurden verworfen. Es entstand kein zusätzlicher persistenter Bestand und kein neuer Gegner. Der bestehende Erzählervertrag bleibt auf Revision .295. Ein Mock-Test bewertet keine kreative Erzähltreue.

Die Arbeit blieb auf F/E und den bestehenden Ausrüstungsplätzen. Es gab keine neue Kreativforschung, keine Massensimulation und keine Erweiterung um Schlachtfelder. Keine Bezahlaufrufe. Die Hostprüfung nutzte ausschließlich den Testchat in der Sandbox. Persönliche Installation und laufende Chats blieben unangetastet. Die technische Abnahme trifft keine abschließende Aussage zum Spielgefühl oder zur Balance. Vor dem persönlichen Test folgt das unabhängige GPT-Gegenreview. Keine Nutzer- oder Beta-Freigabe.

## 6. Commits und Update-ZIP

| A0 | Paket |
|---|---|
| [968635a1](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/968635a10e6ed75d8abd402fee775b79e45fbf6d) | P1 · Praxis, Sicherheit und PULSE |
| [b60111a8](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/b60111a8f018f1af651d1edcaca6cdb7c3736e48) | P2 · Hände, Vererbung und Entwicklung |
| [d9fe1724](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/d9fe1724b1d1b3103b86fd57f634feb31a82bb4e) | P3 · Karten, Runenbuch, Handbücher und Vergabe |
| [11f5efab](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/11f5efab4e3ed6f600bf7db75ff63bd83e9c8df8) | P4 · Startstile, Erstellung und F-Kampf |
| [1f4369a5](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/1f4369a5a4aa958f33ce11e390fd43e1b69f8d2b) | P5 · Bühne, Vorschau, Browser und Hostprüfung |
| [15f7adf0](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/15f7adf0ec9e5a236b182fa47cbb1a5b7e9fce94) | P6 · Gemeinsame E-Angebote, Kampfnachweise und gültige Teststarts |
| [4a7e0f27](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/4a7e0f27959cc3f007c11700fbfb244694b6ccf6) | Manifest, Paket und ENGINE_VERSION auf `4.3.0-c.6.6.322` |
| [65b5d621](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/65b5d6212d204c3098549ac965643cc2df69a528) | Nur ST-Prüfung der exakten Auswahlmenge · finaler A0-HEAD |

`Avereth-Engine-322.zip` enthält nur den Ordner `avereth-engine/` aus dem finalen A0-Commit. **106.754.878 Byte, 1.159 Dateien**. ZIP-Kommentar, Pfadliste, Dateiinhalte und Prüfsumme geprüft. Alle Dateien stimmen bytegenau mit dem sauberen Checkout überein. Das ZIP wird separat bereitgestellt, da es die GitHub-Dateigrenze von 100 MiB übersteigt.

Aus dem Repository-Stamm mit verfügbarem A0-Commit reproduzierbar.

```sh
git archive --format=zip -o Avereth-Engine-322.zip 65b5d6212d204c3098549ac965643cc2df69a528 avereth-engine
sha256sum Avereth-Engine-322.zip
```

```text
cce007c96c1195f39622901871b82782f8e4e98f724a9e946f55e80311ef87e9  Avereth-Engine-322.zip
```
