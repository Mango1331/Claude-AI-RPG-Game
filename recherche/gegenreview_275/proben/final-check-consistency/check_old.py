import sys
p='/tmp/claude-0/-home-user-Claude-AI-RPG-Game/03cc9e30-4747-5268-b433-1a213f9614d1/scratchpad/r275/agents/lead/BERICHT_final.md'
t=open(p,encoding='utf-8').read()
olds = [
"Abgabe und Kauf (etwa jeder zwölfte Zug)",
"- **Wirkung im Spiel:** Etwa jeder zwölfte Zug.",
"Widerlegt: 19 Handelsauswahlen gleich auf .270 und .275; Mengen beim Geben korrekt; Zahlkarte genau einmal; Einladung bleibt Entscheidung der Person; Münz- und Gegenstandsbuch in 17 Abläufen ausgeglichen.",
"- zwei Randregeln der Engine.",
"in der Zugkarte und in zwei Randregeln der Engine.",
"Klick, `#go` und Freitext buchen bei der Reise in 1 495 von 1 495 Vergleichen dasselbe.",
"Widerlegt: `#go`, getippte Wahl und geplanter Freitext buchen in 1 495 von 1 495 Vergleichen dieselben Ereignisse (132 echte Stände, 4 533 Züge); Unterschied nur im hostseitigen Torfeld der „Zum Tor“-Karten.",
"In 1 495 Vergleichen buchen die drei Wege dasselbe.",
"Freitext-Prompts sind für 4 183 archivierte Züge bytegleich.",
"4 183 Spielerzüge und 3 400 Antworten mit bytegleichen Prompts;",
"Planner-, Narrator- und Extraktor-Prompts sind für 4 183 archivierte Spielerzüge und 3 400 Antworten bytegleich mit .270.",
"Planner-, Narrator- und Extraktor-Prompts sind für 4 183 archivierte Züge bytegleich.",
"Davon fielen 21 von 28 auf „Wege & Ziele“ (eine Reisekarte) und 6 von 28 auf „Party“ (immer „Entfernen · …“).",
"Der Status sagt, ob eine Planregel erfüllt ist; die Einstufung R1–R4 in Abschnitt 4 bewertet die Wirkung im Spiel.",
"Für B1 und B2 liegen erprobte Richtungen vor; B1 ist in einer Scratch-Kopie mit drei Zeilen gezeigt, alle UI-Tests bleiben grün.",
]
for o in olds:
    print(t.count(o), '|', o[:90])
