# Build .289 (Experiment) · User31-Mini-Patch U31-01 und U31-02, Prüfung U31-04

Grundlage: der persönliche Run User31 (`testrun_10b/user-20261214-061727-289/` auf main, GPT-Reviews 01 und 02, Nutzerfeedback) und der Auftrag „Mini-Korrekturpatch User31 und technischer Architekturabschluss“. Die Engineversion bleibt `4.3.0-c.6.6.289`. Verträge (Planner, Extractor, Deltas, Erzählerkarte) sind unverändert. Die Originalexporte von User31 lagen der Umsetzung nicht vor; die Fälle sind auf der User30-Kampagne (`tests/v4/fixtures/user30_288.json.gz`, Rotte M111/M112) und auf dem Schleich-Fixture `user01_stealth.json.gz` nachgebaut. Ausführlicher Bericht: `testrun_10b/user-20261214-061727-289/MINIPATCH_UMSETZUNG_UND_ABNAHME.md` auf main.

## Was sich im Spiel ändert

**U31-01 – Flächenangriff auf friedliches Wild.** Kreaturen, die die Erzählung als „keine Gefahr“ markiert (`threat: false`), waren für Flächenangriffe neutral: Das HUD bot kein Band an („Kein erreichbares Angriffsband“), ein Flächenangriff über Freitext traf nur das genannte Tier, und dieses ging als neutraler Zuschauer in den Kampf (kein XP für den Abschuss). Flame Lance auf dasselbe Tier eröffnete dagegen einen normalen Kampf.

- Neu ist der Begriff **Wild** (`scene_handles.js quarryOf`): eine Kreatur der Population ihres Habitats, als „keine Gefahr“ markiert, nicht verbündet, nicht in seiner Gruppe. Packpferd, Ziege, Haustier (keine Population) und Personen sind nie Wild.
- Das HUD bietet die Bänder von Wild an (nach den Bändern echter Gegner). Vorschau, Treffer und Kampferöffnung folgen einer Regel (`quarryKin`, `aimedSide`): Ein bewusst auf Wild gezielter Flächenangriff trifft das Wild dieser Population im gewählten Band, und es geht als Gegner in den Kampf, wie beim Einzelangriff.
- Unverändert: Wird auf einen Gegner gezielt, bleibt friedliches Wild daneben verschont (.148). Auf das Packpferd gezielt weicht es weiter nur aus (c.6.6.7 G). Ein fehlendes Band wird nie mit Wild gefüllt (`uniqueAreaAim`). Keine Reichweiten-, Kosten- oder Balanceänderung.

**U31-02 – Identität unmittelbar verfolgter Kreaturen.** „i run after the ones that scattered“ wurde als Weg zu einem neuen Ort „after the scattered boar“ geplant. Die Engine legte diesen Ort an, und die Sau, die die Erzählung als die geflohene beschrieb, war dort ein neues Tier mit anderen HP.

- Ein Weg, dessen Ziel eine Verfolgung von Kreaturen ist, die ihm hier in diesem oder seinem letzten Zug entkommen sind („after / behind / chasing / on the trail of“ und ihre Art, oder „them“ bei einer Art), ist kein neuer Ort (`world.js pursued`, in `madeDestination`). Die Jagd wird an Ort und Stelle erzählt, und das Tier, das die Erzählung dort zeigt, ist eines der geflohenen (Patch-5-Rückkehr), mit Profil und HP.
- Kehren weniger zurück, als geflohen sind, wird zuerst die Altersstufe der Erzählung beachtet (ausgewachsen, außer sie sagt jung), wenn genug dieser Stufe flohen; sonst wie bisher (BACK-01).
- Unverändert: gewöhnliche Wege zu neuen Orten, Verfolgung erst Züge später, „another boar“ (more) als neues Tier, Populationen, Gruppen und Jagdsuche.

**U31-04 – Stealth bei schleichender Erstanreise: keine Änderung.** Geprüft und als regelkonform bestätigt; die Frage ist eine Designentscheidung (siehe Bericht auf main). Ein vorbereiteter Ansatz wurde gegen `fix155_sneak_movement` („155 mixed awareness: existing aware observer becomes suspicious on success, never a free true Ambush“) geprüft und zurückgenommen.

## Tests

`tests/v4/user31_minipatch.test.js` (5 Tests, alle rot am Stand `9bef629d`):

- U31-01: HUD-Band, Vorschau, Treffer, Seiten und XP-Profil auf der User30-Rotte; derselbe Weg über den Chat mit HUD-Eingabe und Neuladen (M184-Form: zwei im Band, zwei außer Reichweite); Gegenproben Packpferd und Person im Band, Feind im Band (.148), Wild in zwei Bändern, `uniqueAreaAim`, Flame Lance. Die Gegenproben-Datei ist am alten Stand rot, weil `quarryOf` dort fehlt.
- U31-02: Verfolgung ohne neuen Ort, die zurückkehrende Sau ist `sounder_3` mit unverändertem Profil, Neuladen; Gegenproben gewöhnlicher neuer Ort, „after the tinker“, „another“ (more), junge Sau (`young`), Verfolgung zwei Züge später. Am alten Stand ist die Gegenprobendatei wegen des Jungtier-Falls rot.

## Abnahme

- `npm run test:release`: **4898/4898** Tests in 538 Dateien (4893 + 5 neue), nichts übersprungen. Die Korpusvergleiche melden weiter FEHLER, ausschließlich wegen der bestehenden offenen Fälle gegen die Referenz `b4abc8ab`.
- Batch-Replay: 2235 Fälle, 704 verschieden, 447 angenommen, 257 offen (`state:mechanical` 163, `protocol` 62, `diagnostic` 32), Replayfehler 0. Alle 257 offenen Zeilen sind zeichengleich mit `9bef629d`.
- Modern-Replay: Ausgabe zeilengleich mit `9bef629d` (19 offen plus bekannter Fehlerfall `vale-242#34`). Im Audit ist **0 von 298** Fällen in Ausgabe, Welt oder Ereignissen verschieden.
- Damit keine neue Abweichung im Korpus: In keinem aufgezeichneten Fall ändern die neuen Pfade das Ergebnis. Die historischen Abweichungen sind unverändert die von `9bef629d`.
- SillyTavern isoliert (Sandbox, keine persönlichen Daten): `campaign_current` 77/77, `hud_matrix` 98/98.

## Restkorrektur GPT-U31-REST-01 (nach GPT-Mini-Patch-Review)

Im Original nannte M152 die Sau mit einem anderen Wort ihrer Art als die geflohene Rotte („wild boar sow“ zu „wild boar“, `threat:true`, `more:null`). Sie wurde über ihre Familie derselben Population zugeordnet, behielt aber ihren Namen. Die Rückkehrpfade verglichen den Artnamen exakt, deshalb entstand trotz U31-02 ein neues Tier.

- `world.js`: Die Verfolgung merkt sich die verfolgten Tiere (`chased`, in `madeDestination`). Nur diese dürfen unter einem anderen Namen ihrer Art zurückkehren, und nur, wenn die Erzählung das Tier über seine Familie genau dieser Population zuordnet (`chasedKin`). Das gilt im Einzelpfad (`leftHere`) und im Gruppenpfad (`back`); die Altersstufe wird wie bisher beachtet.
- Unverändert: ohne Verfolgung, bei `more:true`, für tote Tiere und für andere Populationen bleibt der exakte Namensvergleich. Es gibt keine allgemeine Lockerung.
- Tests in `user31_minipatch.test.js`: Originalfall (rot am Stand `fbe79bee`, grün danach; `sounder_3` mit unveränderter Population, Altersstufe, Profil und HP, Neuladen gleich) und Gegenproben (ohne Verfolgung, „another“). Ausgeführt wurde nur diese Datei: 7/7. Volle Suiten, Replays und ST folgen bei der technischen Konsolidierung.
