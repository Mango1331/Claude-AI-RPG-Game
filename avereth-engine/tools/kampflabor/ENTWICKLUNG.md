# Der vermeintliche Preis des Schutzes

Im GD5-Angebot für Long Lunge kauft man mit zwei zusätzlichen Ausdauerpunkten **auch erheblich mehr Angriff**. Wer Guarded wählt, erhält bis zum Beginn des nächsten eigenen Zugs physische Abwehr. Zugleich erhöht sich der Grundwert von 12 auf 20 und der AGI-Faktor von 1,5 auf 2. Beides gilt auch gegen Zauberer. Die Bezeichnung legt nahe, dass der Hauptunterschied in der Abwehr liegt. Die Wahl ist in dieser Form schwer einzuschätzen.

[Skillangebot](../../src/v4/skill_growth.js#L228-L242) · [Komposition](../../src/skill_composer.js) · [Prüfprogramm](evolution.mjs) · [Summen](evolution.csv)

## Was tatsächlich verglichen wurde

Rogue L18, Dolch, Common E, Evasive Step und Long Lunge, Mobility-Klassenweg, Legitimierung wie in der Matrix synthetisch. P5 und zwei qualifizierende Quellmarken werden gesetzt. Die Engine bietet daraufhin die echte Entscheidung an. Je Durchgang wird genau ein Angebot angenommen. Der Versuch prüft die Ablösung des Vorgängers, erhaltene Proficiency, doppelte Einlösung und den neuen Zustand. Die Engine führt den dynamisch erzeugten Angriff aus. Für den dritten Arm ändern wir im Labor vor der Annahme ausschließlich das Angriffsfeld des zweiten Angebots auf das des ersten. Beide behalten ihre eigenen Komplexitäten, Preise und Effekte. Bei einem verworfenen Vorversuch wurde die Rohdefinition zu spät eingesetzt und dadurch der Waffenanteil ausgelassen. Jetzt erzeugt die Engine für alle drei Fälle die Laufzeitdefinition. Das Skript prüft ATK, Waffenanteil, Basis und Skalierung ausdrücklich.

Je 64 Seeds 9300–9363 in fünf E-Lagen der Matrix und gegen zwei L18-Schamanen im Nahkontakt. Gleiche offensive Grundwahl mit Reaktion auf die Ansage, erste Haltung Sprung, bei Bossen danach Hieb. Schamanen haben kein Signal. Sobald ein Skill zu teuer ist, gelten wie in der Matrix die übrigen bezahlbaren Möglichkeiten. Voller Vorrat und separat ein Start mit 24 STA. Die beiden Ressourcenstände sind kontrollierte Eingriffe. Je Zeile 384 Starts, **2.304 vollständige Kämpfe**.

| Angebot | Kosten P5 | Siege voll | STA gesamt voll | Siege bei 24 STA | STA gesamt bei 24 |
|---|---:|---:|---:|---:|---:|
| Ascendant | 6 | 234 | 10.722 | 197 | 8.778 |
| Guarded wie in GD5 | 8 | 345 | 13.344 | 269 | 8.704 |
| Guarded mit gleichem Angriff | 8 | 289 | 15.112 | 194 | 9.168 |

Bei voller Ausdauer gewinnt die bestehende Guarded-Variante 111 Paare allein, Ascendant keines. Bei 24 STA sind es 72 zu null. Selbst der gesamte Ausdauerverbrauch ist bei knappem Vorrat geringfügig niedriger. Manche Kämpfe enden früher. Über alle Starts mitteln heißt zugleich, dass ein früher Tod die Ausgaben begrenzt.

## Wo die Entscheidung interessant wird

- **Gegen die Schamanen** gewinnen bei vollem Vorrat alle. Die beiden offensiv gleichgestellten Varianten erreichen dieselben HP in jedem Paar. Der Schutz kostet 508 STA zusätzlich über die 64 Kämpfe. Der ursprüngliche Guarded-Angriff lässt dagegen in neun Paaren mehr HP übrig. Wem man das als Wirkung der Abwehr erklärt, dem bringt man die falsche Regel bei.
- **Gegen sechs Wölfe** gewinnen bei vollem Vorrat die sparsame Version 1/64, die gleichgestellte Abwehrversion 43/64 und der GD5-Stil 46/64. Viele physische Angriffe im selben Schutzfenster machen sogar kleine Abwehrwerte wertvoll. Bei 24 STA sterben alle drei Versionen in jedem Versuch.
- **Gegen Schlange und Elitebär** hilft der gleichgestellte Schutz bei voller Ausdauer mit 53 statt 40 Siegen. Mit 24 STA gewinnt er nur noch einmal gegenüber vier Siegen der sparsamen Variante. **Gegen den Boss-Eber** führt derselbe Engpass zu 47 statt 64 Siegen. Das ist der Preis, den ein Spieler über mehrere Begegnungen spüren könnte.

Eine Angleichung auf den schwächeren Wert kostet in dieser Auswahl viel Kampfkraft. Für die nächste Planung deshalb zuerst zwei Varianten mit **gleichem offensivem Budget** gegen die derzeitige Entwicklung testen, dann den gemeinsamen Wert an vergleichbaren E-Skills prüfen. Die Vorschau sollte Kosten nach P5, Schaden mit aktueller Waffe und Dauer des DEF-Effekts zusammen zeigen. Weder eine pauschale Absenkung noch die Übertragung auf sämtliche dynamischen Skills ist belegt. Andere Waffen und E-Wege, echte Freischaltung im Spielverlauf und ein Angriff mit gemischten Schadensarten bleiben zu prüfen.

Reproduktion aus diesem Ordner mit `node evolution.mjs | cmp - evolution.csv`. In der CSV vergleicht `exclusive` für die beiden regulären Stile den jeweiligen anderen, für Matched Guard die sparsame Variante. `moreHPonCommonWins` nutzt nur gemeinsam gewonnene Paare.
