## 0. Kurzfassung

> **Zwischenstand.** Der Bericht ist vollständig gegliedert und geschrieben, die Prototypen laufen. Eine abschließende Prüfung über alle Kapitel hat 94 Befunde ergeben. Die Prototyp-Befunde mit Wissenslecks sind behoben, die meisten Textbefunde noch nicht eingearbeitet (Kapitel 9.6, Liste in `ARBEITSSTAND_FORTSETZUNG.md`). Einige Aussagen unten sind daher zu absolut oder in Zahlen ungenau. Die Kernaussagen, Empfehlungen und offenen Entscheidungen bleiben davon unberührt.

**Was du bekommst.** Zu diesem Bericht gehören bedienbare Prototypen, die du im Browser öffnest: `AVERETH_UI_UX_DESIGNFORSCHUNG_PHASE2_EXPERIMENTE_CLAUDE/prototypen/index.html`. Sie laufen auf der echten Engine .289 und auf echten Zügen aus User30, ohne Modellaufruf, ohne Server und ohne Installation. Du kannst eine Kampfbühne bedienen, handeln, rasten, aufbrechen, aufsteigen, einen Charakter erstellen und in Büchern blättern. Jede Anzeige ist markiert: Engine, Prototypzug, Fixture oder Demo.

**GPT-Review (Kapitel 1).** Alle zehn technischen Punkte habe ich unabhängig nachgeprüft. Alle zehn stimmen, an drei Stellen ist das Review sogar zu milde. Ein Beispiel: Die Reisezeit ist nicht einmal eine Mindestzeit, sondern eine Pauschale, die für den Nachbarort wie für eine ferne Hauptstadt gilt. Die gestalterische Richtung des Reviews habe ich gebaut und ausprobiert. Sie trägt. In einem Punkt widerspreche ich: Eine anklickbare Kampfbühne ist keine „parallele Kampfsteuerung“, solange alle Einstiege in denselben einen Entwurf und dieselbe Engine-Prüfung münden. Meine Phase-1-Empfehlung „zuerst A+ produktiv“ ziehe ich zurück.

**Register (Kapitel 2).** Alle 205 Einträge und 110 historische Entscheidungen sind neu bewertet und adversarial geprüft. Mit einer großen Oberfläche gewinnen 41 Einträge an Bedeutung, vor allem Welt- und Personenwissen, das die Engine längst hat und der Spieler nirgends sieht. 22 werden einfacher, 7 würden durch ein neues Konzept ersetzt, einer ist in heutiger Form nicht mehr nötig. Automatisch erfüllt wird nichts. Neun Entscheidungen, darunter D1, F3, ENT-310 und ENT-40, würde ich dir zur Neufassung vorlegen, falls du dich für einen Spielrahmen entscheidest. Die übrigen 405 Registerentscheidungen habe ich zusätzlich sichten und gegenprüfen lassen (2.8). 229 davon sind für die Oberfläche wichtig, keine wird durch sie gegenstandslos. Besonders die 31 verworfenen oder ausgeschlossenen ziehen klare Grenzen gegen Scheinmechanik: keine Siegchancen in Prozent, keine Beziehungsbalken, keine Absichtssymbole in jedem Zug, keine Ankunft vor der Erzählung. Sichtung und Prüfer haben 23 Stellen in Bericht und Prototyp gemeldet. Zwei davon waren keine echten Konflikte, die übrigen 21 sind behoben. **Alle Entscheidungen bleiben verbindlich, das Register ist unverändert.**

**Visionen (Kapitel 4).** Vier Entwürfe sind entstanden: Hybrid-Rahmen, Visual-Novel-Bühne, lebendes Diorama und JRPG-Modusbildschirme. Eine Jury mit drei Rollen hat sie bewertet: Spieler, Architektur und Kunst. Meine Synthese nenne ich **„Avereth-Proszenium“**. Ein fester Rahmen mit fünf Konstanten umfasst eine Wechselbühne und eine feste Lesespalte. Rechts steht ein Fokusflügel, der alles, was die Bühne zeigt, auch als Liste führt. Dazu kommen Bücher für Charakter, Inventar, Personen, Chronik und Atlas. Die Erzählung wird zur Stimme, nicht zur Landkarte: Was gilt, zeigt die Bühne. Man liest die Prosa, weil sie das Spiel lebendig macht, nicht um herauszufinden, was passiert ist. Eine Faktenprüfung hat 45 Angaben der Entwürfe an Engine und User30 nachgeprüft. Ein Befund betrifft alle Bühnenideen: In deinem Profil ist Streaming aus. Die Erzählung erscheint im Median erst rund 27 s nach dem Senden. Genau diese Wartezeit kann die Bühne mit Ergebnissen füllen, die schon gebucht sind.

**Experimente (Kapitel 5).** 22 Experimente, davon vier gescheitert und eines nur eingeschränkt brauchbar:
- Freitext ohne Planer funktioniert nicht.
- Die Reisezeit als „Untergrenze“ war falsch.
- Ein Atlas mit allen Wegen gleichzeitig wird als Geografie missverstanden.
- Das Visual-Novel-Leseband zerhackt die Prosa.
- 760 px Breite reichen nur als Rückfall.

Im eigenen Prototyp habe ich außerdem Wissenslecks gefunden und behoben. Das ist der beste Beleg dafür, wie leicht eine neue Fläche Verborgenes verrät. Die späteren Prüfungen fanden dort noch gut ein Dutzend kleinerer eigener Fehler, darunter erfundene Rastdauern, ein Schleichhaken, der nach dem Aufbruch gesetzt blieb, ein Pflichtklick nach dem Sieg und Personen, die verborgen hätten bleiben müssen. Außerdem fehlte der Kampfbühne die Nebenaktion, die der Kanon jedem Zug erlaubt. Alles ist behoben und in Kapitel 5 als Nachtrag beschrieben.

**Empfehlungen (Kapitel 7).**
1. Zielbild ist das Proszenium, ohne Umweg über A+. Ein Rahmen um das echte ST-Chatfenster ist technisch machbar.
2. Die Kampfbühne ist der größte Hebel. Fast alle Daten liefert die Engine schon.
3. Vor jeder neuen Fläche braucht es eigene Spielersicht-Modelle mit Whitelist und Tests.
4. Die Zugphasen gehören sichtbar in den Rahmen, sonst wirkt jede verspätete Buchung wie ein Fehler.
5. Als Nächstes: eine zweite isolierte Prototyprunde mit echten Zeiten und einem Stiltest der Figuren, dann ein Rahmen-Experiment in der ST-Sandbox.

**Gefunden, nicht behoben.** Das heutige HUD zeigt unter „Visible · not in the fight yet“ auch verdeckte Gegner (`hud.js` 326–334). Die Personenkarten (`peopleModel`) filtern verborgene Personen ebenfalls nicht. Die Rollenregel ist in vier Dateien uneinheitlich. Alle drei betreffen Spielerwissen und sind klein; die letzten beiden kamen in User30 nicht vor (Kapitel 7.4).

**Deine Entscheidungen (Kapitel 8).** Die wichtigsten sind E1 (Spielrahmen statt nur Layout A) und E2 (Kampfbühne als Kampfsteuerung). Am besten beantwortest du sie, nachdem du die Prototypen ausprobiert hast.
