# .334 · Wo das freie Spiel an Vertrauen verliert

P1 bedeutet unmittelbar folgenreich für die Entscheidung des Spielers. P2 betrifft wiederkehrende Reibung oder verpasste Möglichkeiten. T bezeichnet technische Befunde, deren Wirkung auf das normale Spiel gesondert beurteilt werden muss. Die Reihenfolge ist ein Vorschlag aus diesen drei Verläufen. Keiner der Vorschläge ist beschlossen oder implementiert.

Für jeden Fall sind Schritte A/B, Nachricht M oder beide angegeben. Bei Sprechblasen und Menüs ist der sichtbare Screen vor dem nächsten Klick maßgeblich. [Archivschlüssel](README.md#im-archiv-lesen)

## P1 · Eine ausdrücklich gewählte Grenze muss gelten

**WE-01 · Linn A169, M129–130.** [Eingabe](auswertung/Linn/steps.tsv) „i enter on the line as far as the sixth flag“. Die ersten sechs Platten halten. Auf der siebten setzt die Figur weiter auf, auf der neunten bricht sie ein. Der Verlust von acht HP ist gebucht, das Seil fängt sie auf. Das Problem entsteht schon vor dem Ausschmücken durch die Erzählung. Der Plan enthält die Grenze im Feld `approach`, setzt aber `attempt` auf `feat.2` mit `aim: pass`. Der AGI-Wurf 88 gegen 76,92 % gilt dem Passieren des Bereichs hinter den sicheren Schritten. [Events](auswertung/Linn/events.json.gz)

**Vorschlag.** Die Reichweite einer Handlung vor der Probe festhalten. Nur tatsächlich betretene Gefahren auswerten. Am Rand beschreiben, was von dort erkennbar ist. Für diesen Fall wäre der konkrete Nachweis eine gesicherte Figur auf Platte sechs, die selbst entscheidet, ob sie den siebten Schritt riskiert. Das lässt echte Risiken innerhalb des gewählten Bereichs zu.

## P1 · Der Grenzübertritt braucht ein eindeutiges Ergebnis

**WE-02 · Mara B222, B235–244, M269–270.** Valedorn Crown ist im Atlas noch gesperrt. Auf „i cross the stone bridge into valedorn crown“ folgen ein ganzer Wandertag und die Ankunft in Ashbridge, mit einer Rückschau auf vier Tage und eine Grenze. Der Save bleibt bei Minute 3300 auf der Queen’s Road in Duskreach. `time_authority` lehnt die 720 Minuten ab. Der Spieler hatte nur die Brücke gewählt. Die Schutzregel zur Zeit ist plausibel. Das beschriebene Reiseergebnis bleibt trotzdem auf dem Bildschirm. [Verlauf](auswertung/Mara/history.tsv) · [Events](auswertung/Mara/events.json.gz)

**WE-03 · Ivo A135 und A175.** Wachen, Kreidestrich, Grenzhaus und später die benannte Station wirken wie ein echter Wechsel. Beide gespeicherten Orte liegen in Valedorn Crown. Der Name einer Grenzstation allein beweist keine falsche Zuordnung. Zusammen mit Ivos Beobachtung, dass angeblich eine Woche entfernte Ziele in der Bibliothek mit 15 Minuten erscheinen, ist das ein erhebliches Orientierungsproblem. Seine gekaufte Passage A279 blieb bis zum Stopp vor dem angekündigten Abfahrtstag ungetestet. [Route](auswertung/Ivo/route.tsv) · [Notizen](kampagnen/Ivo/Spielbericht.md)

**Vorschlag.** Beim Übergang zwischen Reichen die gewählte Verbindung und den letzten bestätigten Ort im Atlas benennen. Nur die bestätigte Etappe in der Vergangenheitsform abschließen. Für reine Erzählhinweise Herkunft und ungefähre Richtung anzeigen, Reisezeit erst bei einer belastbaren Zuordnung. Bei einer Fahrkarte Abfahrt, Ziel und Rückweg zum Anleger an den Beleg binden. Positives Vorbild ist Linn B80–82. Nach dem Erdrutsch blieben 79 Minuten Weg, ihr Umweg führte nachvollziehbar nach Mirror Weald.

## P1 · Gegenstände und Versorgung müssen dem erzählten Ergebnis entsprechen

**WE-04 · Linn A47–48, A58, A105–108.** Ein eindeutig als Stockerpel mit Schnabel beschriebenes Tier liefert per `object.created` fünf Schuppen und zwei Zähne. Die Ressourcennamen lauten tatsächlich „Mallard Drake Scale“ und „Mallard Drake Tooth“. Eine Fehlzuordnung über das mehrdeutige Wort „drake“ ist denkbar, der Auslöser bleibt ungeklärt. Das Bergen eines Pfeils und das Ausnehmen funktionieren. Nach dem Kauf des Feuerzeugs scheitert der Bratversuch mit „unavailable craft material“. Der Text schildert das Braten und anschließend den Geschmack. Das ausgenommene Tier steht am Ende weiter im Inventar. [Verlauf](auswertung/Linn/history.tsv) · [Endstand](auswertung/Linn/stats.json)

**WE-05 · Ivo A30–34, A65–66 und B33–43.** Das am Feuer verzehrte Kaninchen taucht später als Kadaver an der Kapelle auf. Kein zweiter XP-Ertrag für den Kadaver nachgewiesen. Die Rückkehr ist ein Widerspruch in der Erzählung und kein Beleg für eine Wiederkehr des U40-06-Fehlers. In der Bibliothek wird trotz fehlenden Materials gelesen. Über die eigentliche Lernaktion kommt Ivo dann bis 86/200. Mara erlebt bei der Münzgabe im Stollen ebenfalls eine Differenz zwischen beschriebenem Einsatz und unveränderten 36 Gold.

**Vorschlag.** Beute gegen die festgestellte Tierart prüfen. Für Essen, Bezahlen und Studium das Ergebnis der Handlung an die Erzählung übergeben. Wurde eine Handlung verweigert, den konkreten Hinderungsgrund und eine sinnvolle nächste Möglichkeit zeigen. Die Probe auf Erfolg wäre hier ein überprüfbarer Weg vom erlegten Vogel bis zur verbrauchten Mahlzeit oder eine verständliche Unterbrechung vor dem Braten. Keine doppelte Beute für denselben Körper.

## P1 · Personen und taktische Ziele bleiben erkennbar

**WE-06 · Mara B164–199, Linn B58–75.** Bei Mara ist Norris erst Helfer beim Öffnen, dann selbst im Innern zu retten. Die Namen der Vermissten wechseln von Benedek und Tarrant zu Norris und Toma Rooke. Bei Linn scheinen der Mann im Wollmantel und Wystan zeitweise dieselbe Rolle zu übernehmen, bevor beide nebeneinander stehen. Bracken erscheint als „Dog H“. Für die Rückkehr zum Büro war gerade die Frage entscheidend, wem der Hund gehörte. [Maras Personen](auswertung/Mara/actors.tsv) · [Linns Personen](auswertung/Linn/actors.tsv)

**WE-07 · Linn B9–17.** Zwei Bewaffnete sind in der Szene. Die Kampfvorbereitung zeigt zunächst das Opfer „Trapped Man“ als Zuschauer. Nach einem missverstandenen Zuruf lässt die Figur eine Spitzhacke fallen. Erst Bandit B wird anwählbar, nach dem Schuss erscheinen beide im Kampf. Die Formulierung ohne Anführungszeichen ist mehrdeutig. Ob die anfängliche Zielauswahl regelwidrig ist, lässt sich an der bloßen Sichtbarkeit nicht entscheiden. Der Spieler konnte die Einschränkung jedenfalls kaum verstehen. Das war eine freie Szene außerhalb eines bestätigten Dungeons. [Bühnenaufnahme](kampagnen/Linn/b.jsonl.gz)

**Vorschlag.** Bei der Rückkehr bekannte Figuren, Rolle, letzten Aufenthaltsort und offene Fragen knapp erhalten. Bekannte Namen auf der Bühne weiterverwenden. Bei der Kampfvorbereitung die sichtbaren Personen mit verständlichem Grund für eine gesperrte Zielwahl angeben. Ungewisse Wahrnehmung und verdeckte Gegner bleiben möglich.

## P2 · Reiseplanung, Wiederholung und Fortschritt

**WE-08 · Orientierung.** Die öffentliche Gefahreneinschätzung hat tatsächlich Routen verändert. Mara mied den Steinbruch, Ivo wählte Crown’s Tail und später bewusst Schleichreise. Mit wachsender Welt wurden „More (51)“ bei Mara B242 und „More (24)“ bei Ivo B42 mühsam. Die Nähe von Orten mit derselben Zeitangabe ließ sich schwer beurteilen. Zuletzt besucht, neu berichtet und als Ziel markiert getrennt zugänglich machen. Den Bezug zum nächsten bekannten Ort sichtbar lassen. Bei einer Namensgleichheit wie Lantern Edge die bestehende Atlasadresse vor einer Neuanlage prüfen, ohne gleichnamige Orte pauschal zusammenzuführen.

**WE-09 · Wiederbesuche und Dungeons.** Der Weg zur Undercroft Delve und zurück funktionierte als Ortswechsel. Die Erinnerung an Tom und die Verletzung trug die Rückkehr. Der zweite Stollen wiederholte dieselben Motive. Für eine längere Erkundung wären ein wiedererkennbarer Eingang, die zuletzt erreichbare Abzweigung und bleibende Veränderungen besonders wertvoll. Wenn ein Ort nur als Gerücht oder gewöhnlicher Schauplatz vorliegt, diesen Stand kenntlich machen. Eine dauerhaft gespeicherte Raumfolge separat nachweisen. Aus der hier beobachteten Null lässt sich keine allgemeine Fehlerrate für Dungeons ableiten.

**WE-10 · Freie Jagd und Ausrüstung.** In diesen drei Starts gab es rasch lebende Ziele. Eine Maus für 120 XP, ein Erpel für 180 XP und zwei gefährliche Banditen zusammen für 240 XP machen die Entwicklung schwer einschätzbar. Bei Ivo gab es sogar drei Kaninchen zur Wahl. Sein eigentliches Suchziel am Silt Tongue und der schließlich mit Wildfleisch angelockte Räuber waren verschiedene Dinge. U40-05 bleibt offen. Die drei Verläufe messen weder langfristige Wilddichte noch die Häufigkeit leerer Suchen. Sinnvoll wäre eine erkennbare Unterscheidung zwischen Spur, gegenwärtigem Tier und Kadaver mit passender Beute. Regionale Unterschiede und den Nutzen der Vorbereitung erhalten. Ein eigener Jagdknopf bleibt eine Option.

Die erste spürbare Ausrüstungsverbesserung blieb in drei Läufen aus. Vor einer Preisänderung wäre zu prüfen, ob der Verkauf typischer lokaler Beute oder eine anspruchsvolle Rettung einen erreichbaren Zwischenschritt zu einem sichtbaren Angebot eröffnet. Bei nichtkämpferischen Leistungen wären z. B. ein lokaler Kontakt, eine Wegauskunft, Unterricht oder ein günstigerer Ausrüstungszugang nachvollziehbare Folgen. Keine pauschale XP-Prämie pro Ortsname. Ivos Mana-Rückgewinnung nach der Wahl A321 und Linns geringere Ausdauerkosten zeigen, wie gut sofort spürbare Verbesserungen wirken.

## Technische Einordnung

### Zuständigkeit

**T1 · Mara B192, M235–236.** Bei der Suche im Stollen bringt ein `place.reported` über `scene.entered` Norris in die Szene. Der strenge Offline-Lauf beanstandet „Decision Ownership: place.reported wrote scene (scene.entered), which it does not own and has no gate for“. [Regel in .334](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/af46ae90d007f8c9f2d65d8cf49f69744f0efb4c/avereth-engine/src/v4/ownership.js#L267) erlaubt nur `places`. Die Prüfung ist in [world.js](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/af46ae90d007f8c9f2d65d8cf49f69744f0efb4c/avereth-engine/src/v4/world.js#L96) standardmäßig aus und in [tests/helpers.js](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/af46ae90d007f8c9f2d65d8cf49f69744f0efb4c/avereth-engine/tests/helpers.js#L15) an. Bei Browser-Standard stimmt der Zustand genau überein. [Vergleich](auswertung/Mara/ownership.txt)

Empfehlung für die technische Prüfung ist ein isolierter Test mit derselben Ortsmeldung und einem schon bekannten Helfer. Dabei klären, wer den Eintritt autorisieren darf. Die zeitliche Nähe zu WE-06 ist auffällig. Sie belegt keine alleinige Ursache der Namenswechsel. Der Save ließ sich laden.

### Warnungen und Wartezeit

| Messung | Mara | Ivo | Linn |
|---|---:|---:|---:|
| Abgelehnte Deltas im vollständigen Eventexport | 107 | 70 | 92 |
| Vollständige Schritte mit mindestens einer solchen Ablehnung | 57 | 48 | 64 |
| Eingabeschirme mit Hinweis auf unvollständige Übernahme | 32 | 17 | 23 |
| Mit Overreach / Action not possible | 3 / 3 | 7 / 1 | 7 / 2 |
| Gescheiterte Extraktionen im Endchat | 1 | 0 | 1 |
| Median / 90. Perzentil modellgestützter Schritte, s | 49,54 / 95,13 | 46,70 / 72,31 | 49,56 / 83,31 |
| Median Navigation in den ersten → letzten 50 Schritten, s | 2,39 → 13,07 | 2,57 → 11,17 | 2,26 → 12,58 |

**T2.** Die Zählung sichtbarer Texte durchsucht den Screen bei Eingaben. Hinweise können fortbestehen oder gleichzeitig auftreten. Ablehnungen betreffen auch harmlose Nebendetails und berechtigte Schutzentscheidungen. Die Zahlen sind keine Fehlerquote. Bei Mara B135 M152 und Linn B67 M290 enthielt die Extraktorantwort keinen lesbaren JSON-Text. Beide konnten weiterspielen. Hilfreich wäre eine knappe Rückmeldung, welche Folge konkret fehlt und was trotz Warnung gespeichert ist. [Prüfung](auswertung/pruefung.txt)

**T3.** Die Wartezeit ist Schrittdauer abzüglich lokaler Spielerentscheidung. Eingaben mit Modellrollen und Schritte ohne Chatnachricht werden getrennt gemessen. Die drei abgebrochenen Eingaben haben keine abgeschlossene Zeitmessung. Navigation schließt auch wenige Stopps ein. Parallelbetrieb, Browsersteuerung, Prüfungen, Speichern und Serverlast sind enthalten. Die zunehmende Wartezeit ist für diese Testumgebung deutlich. Einen reinen UI- oder Renderingfehler belegt sie nicht. Vor Optimierungen dieselbe kurze Menüfolge bei kleinem und großem Chat in einer einzelnen Instanz messen und UI, Readback und Speicherung getrennt ausweisen.

**T4.** Die offenen Extraktionen und der Unterschied zwischen normalem und schrittweisem Replay sind für die nächste Testserie relevant. Vollständige ST-Metadaten an den benötigten Stellen des Replays erhalten und vor einer Fortsetzung alte Generationskosten getrennt sichern. [Genaue Beleggrenzen](METHODIK.md#was-sich-wiederholen-ließ)
