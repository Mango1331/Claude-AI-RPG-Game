# Befunde Naturtest .307 Korrekturkandidat (18.12.2026)

**Notation:** Fundstelle `aufnahme:Schritt`. Die Ereignisse stehen in `kampagnen/<aufnahme>.gz` unter `patch.tail[*].extra.avereth.events`, jeder Schritt mit Zugart und Wartezeit in `auswertung/wartezeiten.tsv`. Die laufenden Notizen stehen in `auswertung/BEOBACHTUNGEN_roh.md`.

**Kategorien:** Produktfehler · Modellfehler · Erzählerische Schwäche · Runner/Werkzeug · Spielerentscheidung.

**Priorität:** hoch = verfälscht Spielstand, Geld oder Progression oder blockiert das Spiel · mittel = merkliche Fehlbedienung oder Widerspruch mit Umweg · niedrig = Kosmetik oder Einzelfall.

## Prüfung der Korrekturen

| Korrektur | Ergebnis | Belege |
|---|---|---|
| **G1** Vergütung nach Aufgabe | **bestanden.**<br>Einfache Arbeit bleibt niedrig: Konvoi-Signal L4 135 g statt L12/475 g in .305, Begleitung L3–4 55–135 g, Fundsache L3–5 45–115 g, Versorgung L2 45 g, Schleim L1 30 g.<br>Kampf- und Dungeonaufträge liegen höher: Kopfgeld L4 145 g, Säuberung 180 g, Reed Serpents L8 275 g.<br>Ausgezahlt wurde jeweils der Brettbetrag. Einzige Ausnahme ist N1 (Gruppenanteil).<br>Ein Proven-Brett wurde nicht erreicht. | `A1-krieger:20`, `A3-magier-r3:39/157`, `A4-ersatz:37/78` |
| **G2** Nahkampfeinstieg im HUD | **bestanden** in 5 natürlichen Fällen.<br>Bei 1 fehlendem Band erscheint „Näher gehen + Angriff“ und bucht Schritt plus Angriff (`A1-krieger:39`, `A2-schurke:78`, Goblins `A2-schurke:101`).<br>Wenn die Fähigkeit selbst schon ein Band annähert (Charge, Long Lunge) und noch ein Band fehlt, nennt der Hinweis „another step closer or a sprint first“. Dann bildet „Bewegung → Näher gehen“ den gültigen Entwurf (`A1-krieger:166`, `A1-krieger-r:194`, `A4-ersatz`).<br>Sprint als ganze Handlung funktioniert (`A1-krieger:34`). | siehe links |
| **G4** Revisionsstempel ohne Zeitfelder | **bestanden live.**<br>– Normalfall: `A1-krieger-r` setzt ein Präfix mit 180 Schritten und 5 lokalen Kampfrunden im frischen Browser fort. Der erste HUD-Zug (S189/190 „Weiter: part 3“) wird gebucht.<br>– Nach Absturz: `A3-magier-r`, `-r2` und `-r3` setzen je ein Präfix mit lokaler Kampfrunde fort; danach folgen 125 weitere Live-Schritte.<br>– Keine Revisionsablehnung.<br>– Der Offline-Engine-Replay weicht weiterhin ab, das ist eine Werkzeuggrenze (R2). | `messung/logs/A1-krieger-r.log`, `A3-magier-r*.log` |
| G5 (optional) dritte Person | 1 Fall ok: „Alaric sits down by the hearth and asks Marta …“ wird als eigene Handlung erzählt und beantwortet. | `A3-magier-r3:159` |

## Produktfehler

| # | Prio | Befund | Belege |
|---|---|---|---|
| N1 | **hoch** | **Rettungsperson erhält Belohnungsanteil.**<br>Bring-Auftrag „Before the fever rises“ (BRING sick gatherer alive, 135 g). Auf der Personenkarte stehen „Ansprechen · Handeln · **Einladen** · Gegenstand geben …“; „Mitnehmen“ war nicht sichtbar, beim A1-Farrier dagegen schon.<br>„Einladen“ erzeugt die Standardvereinbarung „Travel and fight together; equal shares of shared quest work“ (`party_decision` accepted).<br>Bei der Abgabe erhält Alaric 68 g; der kranke Sammler erhält 67 g und 150 XP.<br>Die Gildenzeile meldet nur „68 Gold · 450 XP“ ohne Teilungshinweis. Die Erzählerin zählt im Folgezug „a hundred and thirty-five gold“ aus.<br>Fachlich ist der Gerettete Auftragsgegenstand, kein Mitarbeiter. Er bleibt nach der Abgabe in der Gruppe. | `A3-magier-r3:68` Einladen, `:74` Abgabe, Gruppe → „67/67 gold paid“; Code `src/v4/guild.js` `settleQuest` |
| N2 | **hoch** (Runner) / mittel (Mensch) | **Sieg-Toast verdeckt die Kampfbühne. Ursache von P8/F6 (.305) belegt.**<br>Nach lokalem Kampfende bleibt `#avs-rewards > article.avr-toast.avr-festival` („Sieg +60 XP …“, mit ×) offen und liegt über der Mitte der Figurenschaltflächen.<br>Ein Klick in die Elementmitte trifft das Toast, der Playwright-Klick kommt auch nach 30 s nicht an.<br>3× deterministisch reproduziert, auch im frischen Browser nach Wiederaufnahme (das Toast erscheint beim Wiederaufbau erneut). Diagnose per `elementFromPoint`: `covered:true`.<br>Ein Mensch kann die Namensschilder darunter klicken oder das Toast schließen; das Toast schließt aber nicht von selbst und verdeckt Ziele. | `A3-magier:33`, `A3-magier-r:34`, `A3-magier-r2:35`; `auswertung/diag/diag.jsonl`, `P8-sieg-toast-verdeckt-figuren.png` |
| N3 | mittel | **Bezahlte Überfahrt ohne Reisewirkung.**<br>Der Atlas bietet nach Sandlight nur 275 min Fußweg. Nach einer Freitext-Nachfrage entsteht das Angebot „crossing on Hodge's boat … 2 Gold“.<br>Der Kauf bucht −2 Gold, ändert aber weder Ort noch Reisezeit. Die HUD-Reise kommt nach exakt 270 min an, während die Erzählung „Hour and a half“ per Boot schildert.<br>Eine Reisebuchung beziehungsweise ein Verkehrsmittel fehlt mechanisch. | `A4-ersatz:108` Kauf, anschließende Reise (Ankunft 20:29 = 15:59 + 270 min) |
| N4 | mittel | **Erzählter Preis ≠ Engine-Preis (G3-Muster, von dir zurückgestellt).**<br>– Unterkünfte erzählt 6 / 1 / 3 Gold, die UI verlangt jeweils fest 7 G.<br>– Verkaufsgebote erzählt 32 und 4 Gold, das Paketgebot liegt bei 18 und 2.<br>„Verhandeln“ gleicht die Erzählung jeweils an den Engine-Preis an (`A1-krieger:103`, `A3-magier-r3:98`). Die Buchung war in allen Fällen korrekt; die Abweichung ist erzählerisch. | `A1-krieger:101–105/138`, `A3-magier-r3:50–52/101`, `A4-ersatz:116` |
| N5 | mittel | **Questziel ≠ improvisierte Kreatur.**<br>Ein Freitext-Angriff auf erzählten „Schaum“ erzeugt „Grey-White Curd Raft A/B“. Der Kill zählt nicht für „A river slime“ (0/1).<br>Bei A3 und A4 erschienen über Erkundung echte „River Slime“, deren Kills zählten. | `A2-schurke:66–74` |
| N6 | niedrig–mittel | **Menge im Warennamen.**<br>Das Angebot heißt „two stamina tonics … 2 für 30“. Bei Menge 1 bucht der Kauf 15 g und 1 Stück (korrekt); die Erzählerin übergibt aber „the two clay bottles“. | `A4-ersatz:15` |
| N7 | niedrig | **Leihgabe wird Eigentum.**<br>Der von der Reeve geliehene Karren („Cart's yours“) liegt nach der Rettung als „reeves' handcart“ im Gepäck und wird im Handel als verkaufbar angeboten. | `A3-magier-r3:95` |
| N8 | niedrig | **Reisezeit asymmetrisch.**<br>Alderwatch-Gilde → Green Pennon zeigt im Atlas 395 min; Green Pennon → Gilde zeigt im HUD 60 min. | `A3-magier-r3:58–71` |
| N9 | niedrig | **„Nur Auskunft“ trotz Preis.**<br>Rationen (15 g) sind im ersten Angebot nicht kaufbar. Erst eine zweite Nachfrage liefert einzeln kaufbare Lebensmittel; diese werden dann korrekt als „rations“ angerechnet. | `A4-ersatz:12`, `:58–68` |
| N10 | niedrig (Mechanik) | **Flucht und Dungeon-Härte.**<br>Mossback Warrens L1 (Rang F) mit 3 Goblins (189 HP) gegen einen Solo-Schurken der Stufe 3: −39 HP in R1.<br>„Flucht (ganzer Zug)“ gibt allen Gegnern freie Treffer; der Fluchtwurf von 50 % wird vorher nicht angezeigt (d100 71 > 50 → Tod).<br>Die improvisierte Ablenkung „throw a fistful of coins“ wird als NOT TAKEN abgelehnt, wird erzählerisch aber ehrlich bestätigt.<br>Balance-Beobachtung, keine Änderung vorgeschlagen. | `A2-schurke:101–110` |

## Modellfehler

| # | Prio | Befund | Belege |
|---|---|---|---|
| M1 | mittel | **finish=length.**<br>– comment 3× → Kurzkommentar bricht mitten im Satz ab („…Fragments“, „…unmarred in the“).<br>– extract 2× → „Weltübernahme unvollständig“, einmal mit 0 Zeichen. Die Engine-Ergebnisse bleiben stehen; kein `extract.failed`.<br>Rate: comment 3/18, extract 2/99. | `messung/logs/A1-krieger.log` S161, S176, S179; `A3-magier-r3` |

## Erzählerische Schwächen

| # | Befund | Belege |
|---|---|---|
| E1 | Erzählte Zahlungen oder Gaben ohne Buchung: NPC-Trinkgeld („gold in his palm“, Beutel unverändert) und Brückenzoll auf dem Rückweg („took his copper's worth“). Umgekehrt bucht die Freitext-Zahlung „I hand him a coin“ nichts (ACTION NOT POSSIBLE). Der UI-Weg über Handel funktioniert. | `A2-schurke:22–27/41–43` |
| E2 | Zustandsdrift: Das abgegebene Horn „still rode in the crook of his arm“; „Both of you“, obwohl der Farrier in Fang Light blieb; das Geschlecht der Gildenschreiber wechselt zwischen Zügen. | `A4-ersatz:74`, `A1-krieger:148`, `A3-magier-r3:13–14` |
| E3 | Der Wärter in Teil 3 wird als „had been a warden once“ geschildert, ist aber nicht das Kopfgeldziel (der echte Gallery Warden steht in Teil 4). Mechanisch korrekt, erzählerisch irreführend. | `A3-magier-r3:131–142` |
| E4 | Narrated arrival: Reise nach Alderwatch erzählt bis vor die Gildentür, mechanisch unterbrochen „on the way · 1 present“. | `A3-magier-r3:71` |

## Runner und Werkzeug

| # | Befund | Folge |
|---|---|---|
| R1 | Das × des Sieg-Toasts, „‹ Zurück zum Angebot“ (Handel-Detail) und „erneut übernehmen“ (Weltübernahme) erscheinen im Panel, nicht aber in der Bedienliste der Spielersteuerung. | Umweg „Buch schließen“ und neu öffnen (leert den Warenkorb); N2 führt zum Abbruch. |
| R2 | Der Offline-Modus `engine` erzeugt für HUD-lokale Kampfeingaben (Route `combat_local`) eine leere Ereignisliste und weicht deshalb am ersten lokalen Kampfzug ab: `A1-krieger-r:43`, `A2-schurke:73`, `A3-magier-r3:29`, `A4-ersatz:129`.<br>Damit war die .305-Zuordnung dieser Abweichung allein zu F2 nur teilweise richtig. Der Live-Pfad (Wiederaufnahme) ist durch G4 behoben. | Engine-Replay taugt nur für kampffreie Aufnahmen, bis der Replay den HUD-Pfad nachbildet. |
| R3 | Bedienfehler des Testers: Rastdauer als Label statt Index beziehungsweise veraltete Tastennummer → zwei ungewollte Kurzrasten (korrekt gebucht). `play.py` übersetzt Labels seither in Indizes. Fehlstart A4: Personenname nicht in der festen Runnerliste (0 USD). | ohne Produktfolge |
