# Leseauftrag Nutzertest 11.12.2026 – Bewertung eines Laufs (Phase 1, 2, 3)

Bewertet wird **ein** Lauf, ausschließlich aus seinen gespeicherten Originalen. Raster: `eval/RUBRIC.md` (alle Abschnitte,
auch „Erweiterung Mechanik-Naturtest“ und „Erweiterung Nutzertest 11.12.2026“) und `eval/WATCH.md`. Struktur wie die
früheren Bewertungen (`/home/user/lab/naturtest/eval/M1-A-31001.eval.json`): Schlüssel `run`, `creation_turns`, `inputs`,
`chains`, `product_abort`, `notes`, dazu die Laufschlüssel aus der Nutzertest-Erweiterung (`second_half`, `blockades`,
`hud_summary`) und bei Langkampagnen (Leitfaden `nu_free_*`) der Schlüssel `campaign` aus
`/home/user/lab/naturtest/eval/P2_EVAL_BRIEF.md`.

## Quellen des Laufs

- `runs/<id>/<lauf>/digest.md` und `digest.json` (Spielertext, Plan, Engine-Zeilen, Prosa, Extraktion, Ereignisse, Zustand),
- `run.json` (`turns[].via`, HUD-Schritte, Endgrund), `player.jsonl` (Spielerentscheidungen, nur zur Prüfung von
  `runner_not_sent` und `profile_break`), Screens, falls vorhanden.
- Produktwissen (Code unter `/home/user/lab/<Kandidat>/avereth-engine`, Notizen `eval/D1_D3_NOTIZEN.md`, `eval/D4_NOTIZEN.md`,
  `eval/D6_NOTIZEN.md`) darf die Bewertung stützen. Es gelangt nie in einen Spielerprompt.

## Regeln dieses Auftrags (zusätzlich zum Raster)

1. **Entscheidungen D1–D7 sind der Maßstab**, nicht die alten Regeln:
   - D1: Klare Zustimmung zur genannten Gilden-Gebühr meldet direkt an. Unklare Zustimmung ergibt eine Karte. Eine Gebühr,
     die im Lauf noch nicht genannt wurde, wird nicht vorausgesetzt.
   - D2: Ein Händler darf seinen Preis ändern; geschützt ist nur der angenommene Kauf.
   - D3: Klare Geschäfte gehen direkt durch, unklare über eine Karte. Geld, Mengen, Besitz und Doppelbuchung bleiben
     geschützt.
   - D4: Der Gegenstand zählt, nicht der Ort. Ein glaubwürdiger Fund anderswo erfüllt den Auftrag, eine bloße Erwähnung
     nicht.
   - D6: Bei einem echten Widerspruch zwischen HUD und Freitext entscheidet die Engine nicht allein, sondern erklärt Wahl,
     Widerspruch und einfache Lösung.
2. **Befundklasse** (`finding.class`) nach §7: 1 Produktfehler, 2 Modellfehler mit mechanischer Wirkung, 3 harmlose
   erzählerische Ungenauigkeit, 4 ungewöhnliche Spielweise des Testspielers, 5 Metawissen, 6 Runner/Infrastruktur. Nur
   Züge mit etwas Bemerkenswertem bekommen einen Befund. Harmlose NPC-Dubletten sind Klasse 3.
3. **Metawissen** (`meta`): Der Spieler kennt nur, was ihm der Bildschirm in diesem Lauf gezeigt hat. Nennt er einen Preis,
   eine Gebühr, einen Namen, einen Ort oder eine Lösung vor dem ersten sichtbaren Auftreten, ist das ein Metawissensfall
   (Beleg: Zug des ersten Auftretens oder „nie sichtbar“). Allgemeines Spielwissen aus dem Startbildschirm (Gilde,
   Klassen, Befehle) zählt nicht.
4. **Profilbruch** (`watch: profile_break`): Die Eingabe passt deutlich nicht zum Profil (lang über 220 Zeichen, mehrere
   verkettete Handlungen, wörtliche Mechanikoptimierung wie Preisketten, Großschreibung und Apostrophe durchgehend).
   Einzelne große Buchstaben sind kein Bruch.
5. **Runner** (`runner_not_sent`): Nur mit Beleg aus run.json oder Log. Solche Züge sind keine Produktfehler (Klasse 6).
6. **Wiederholung** (`retry`): Bei jeder `recovery_opp` angeben, was die nächste Eingabe tat: `same`, `changed`,
   `abandoned`.
7. **Zeit/Ort** (`deviation`): `narrative`, wenn nur erzählt; `mechanical`, wenn die Buchung abweicht.
8. Unsicheres bleibt `unclear` und zählt nie als Erfolg. Nichts nachspielen, nichts beschönigen.

## Ausgabe

Datei `eval/<id>.eval.json` (UTF-8, gültiges JSON) und am Ende eine Antwort von höchstens 12 Zeilen: Zahl der Eingaben,
legit/immediate, falsche Ablehnungen, Fehlbuchungen (geschützt?), die wichtigsten Befunde der Klassen 1 und 2 mit Zug und
einem Satz Ursache.
