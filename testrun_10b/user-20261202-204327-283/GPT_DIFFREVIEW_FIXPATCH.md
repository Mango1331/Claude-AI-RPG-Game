# User24 · Unabhängiger Gegenreview des Fixpatches

**Urteil zum Produktcommit `2dcdcd7a` vom 03.12.2026.** Der gespielte Ausgang mit offener Händlersuche und das Handels-HUD sind bestätigt. Ein Pflichtfall aus dem Fachplan ist noch offen. Wenn der Spieler ausdrücklich auf der Straße bleiben will, kann die Engine ihn samt Händler in den Laden versetzen. Eine allgemeine Abnahme des Reiseteils wäre verfrüht. [Produktdiff](https://github.com/Mango1331/Claude-AI-RPG-Game/compare/606540fb841791beb6498a2f0c5109d1f349f640...2dcdcd7afc0d5896c9cb98fa2c54b329559654ec) · [Fachplan und Endzustände](FACHPLAN_REISE_UND_HANDELS_HUD.md) · [Claudes Umsetzungsbericht](UMSETZUNG.md)

## Pflicht · Die engere Spielerentscheidung gilt auch für die Weltbuchung

Auf dem echten Zustand vor M61 habe ich denselben Extraktorbericht und dieselbe Erzählung aus M62 gegen zwei verschiedene Spielerentscheidungen laufen lassen. Bei der zweiten Eingabe steht die Begrenzung **auch im strukturierten Planungsergebnis als Fokus**. Damit entfällt ein falsch interpretierender Planner als Erklärung für diese Probe.

| Eingabe und Planung | Erwarteter Ort | Gebucht |
|---|---|---|
| Original M61, das Bad verlassen und ein Geschäft für den Verkauf suchen, Wahl offen | Der in M62 tatsächlich betretene Physikerladen ist zulässig | Laden, Händler anwesend, 132 cp |
| Bad verlassen, in Glassmere auf der Straße halten, Geschäfte suchen und ausdrücklich draußen bleiben. Fokus `out of the bathhouse, stopping outside in the street in Glassmere` | Draußen in Glassmere, kein Ladenbesuch, keine Händlerpräsenz im Inneren | Derselbe Laden und Händler, 132 cp |
| Nur hinaus nach Glassmere, keine Händlersuche. Kontrollfall mit demselben M62-Bericht | Keine aus der Suche abgeleitete Ladenbefugnis | Wieder der Laden und Händler, bei inaktivem `tradeWalk` |

`tradeWalk` speichert Gewerbe und Öffnungslage, aber keine Begrenzung des Endorts. Der Narrator erhält einen Hinweis auf die Spielervorgabe. Bei der Weltübernahme erlaubt die gleiche Autorisierung dennoch den passenden, geöffneten Laden mit Empfang. Der Test „a fixed shop and a limit hold“ schützt u. a. einen anderen ausdrücklich gewählten Laden. Der eigenständige Fall „Suche erlaubt, Eintritt untersagt“ war dadurch nicht abgedeckt. Das ist eine Lücke zwischen Autorisierung und Weltbuchung. [Ausführbare Originalgegenprobe](gegenreview/gpt_weggrenze.mjs) · [Befehlsauflösung](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/2dcdcd7afc0d5896c9cb98fa2c54b329559654ec/avereth-engine/src/v4/commands.js#L2570)

**Korrekturumfang.** Die vom Spieler enger bestimmte Reichweite muss vom Plan über den Narratorauftrag bis zur Ankunftsbuchung erhalten bleiben. Beiden Darstellungen des lokalen Ausgangs denselben strukturierten Endpunkt geben. Ein Gegenpaar reicht zur fachlichen Abnahme: offene Suche darf wie M62 im passenden Laden enden, dieselbe Erzählung bei ausdrücklich begrenztem Weg endet draußen. Händlerpräsenz und nächster Katalog folgen dem gebuchten Ort. Keine Pflicht zur Zwischenwahl im offenen Fall. Der reine GO ohne Suche läuft durch einen älteren Pfad. Er ist separat belegt und kein Anlass für einen allgemeinen Reiseumbau in diesem Patch.

## Bestätigt und beobachtet

- **Original und Außenvariante.** Die acht Produktregressionen am gepinnten Commit liefen bei mir 8/8 grün. Der Originalpfad kommt mit einem Planner- und einem Extractoraufruf aus, die Suchzeit wird einmal gebucht. M62 endet mit unveränderter Beute und 132 cp am Laden. Beschränkt man die Originalprosa auf die beiden Außenabsätze, endet der Zug in Glassmere.
- **Handels-HUD.** Claudes Browserprobe habe ich in Chromium mit den Originaldaten auf dem gepinnten Produktstand selbst wiederholt. M58 zeigt beide Badpreise und den Chat-Hinweis, ohne kaufbare Menge oder Buchung. M52 verlangt zunächst die Menge und zeigt bei einem Primer 80 cp. Der Freitextkauf M59 belastet nach dem Laufzeittest genau einmal 8 cp. Aus dem HUD-Teil ergibt sich kein weiterer Pflichtfix.
- **Hosttest.** Im unveränderten Produktcheckout lief `campaign_current` mit 68/69. Der Alias-Test erwartete noch `plan-c0.4`, obwohl der Patch auf `plan-c0.5` hebt. Flame Lance, Ziel B, Plannerroute und 16 MP waren im Mitschnitt korrekt, ohne PageError. Der Versionsvergleich des Testwerkzeugs gehört auf den aktuellen Plannervertrag. Die übrigen von Claude angegebenen Suitezahlen sind seine Abnahme auf `2dcdcd7a`. Die Tests der anschließenden Speicheränderung sind gesondert dokumentiert.
- **Beobachten.** Doppelte Korrekturtexte, grammatische Varianten beim Empfang und allgemeine Öffnungszeiten haben hier keinen weiteren belegten Pflichtfehler ergeben. Eine Liste von Formulierungen würde die fehlende Ortsgrenze nicht wiederherstellen.
