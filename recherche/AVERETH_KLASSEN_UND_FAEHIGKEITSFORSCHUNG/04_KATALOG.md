# 4 · Katalog für spielbare Entscheidungen

[Übersicht](README.md) · [← Kapitel 3](03_ENTWICKLUNG.md) · [Kapitel 5 →](05_ZUSTAENDE.md)

Alle Namen sind Vorschläge. Der angegebene Rang bezeichnet einen sinnvollen **ersten Versuch**. Ein Fund, eine Lehre und eine persönliche Entwicklung können dieselbe zugelassene Form liefern. Die Techniken bilden keinen Klassenbaum. Die Figuren in [Kapitel 6](06_FIGUREN_UND_FELDSCHLACHT.md) tragen jeweils nur einen Teil davon.

| Kürzel | Was die Engine leisten müsste |
|---|---|
| A | Die Aktivierung lässt sich mit heutigen Regeln spielen. Ein neuer Name ist nur Illustration. |
| B | Das Wirkprinzip existiert. Eine neue geprüfte Definition, Lehrquelle, Bedingung oder Darstellungsregel fehlt. |
| C | Ein neuer mechanischer Baustein ist erforderlich. Das letzte Feld benennt ihn. |
| D+ | Zusätzliche Welt-, Formations- oder Domainregeln nötig. Das Kürzel sagt nichts über den Machtrang aus. |

Soweit nicht ausdrücklich anders genannt, kostet eine aktive Kampftechnik die Hauptaktion und den auf ihre Disziplin entfallenden Einsatz von MP oder STA. Eine vorbereitete Reaktion ist der spätere Vollzug einer bereits bezahlten Aktion. Passive verändern nur den benannten Vorgang. Eine Folge zwischen zwei Techniken belegt die realen Züge beider Beteiligten. Die Beispiele verändern weder die heutigen Slots noch die Starterpools.

## F · Kleine Unterschiede mit sofort lesbarem Ergebnis

| Idee | Handlung, echte Grenze und Antwort | Erwerb und Technik |
|---|---|---|
| **Schritt durch die Lücke** | Evasive Step vor dem Stoß oder danach. Vorher erschließt er ein Ziel, danach entzieht er den Schurken einem Nahkämpfer. Ein Schütze bleibt gefährlich. | A · vorhandene Wahl und Major/Minor. Als Übung die zwei Reihenfolgen an derselben Linie zeigen. |
| **Torwache** | Guard beim erwarteten physischen Schlag. Bei gemischter Bedrohung Deflect wählen, falls bekannt. Die Seite mit dem Zauberer erzwingt eine andere Abwägung. | A · vorhandene Warrior-Techniken. Ein Trainingspartner erklärt das Ergebnis des tatsächlich gebuchten Treffers. |
| **Kreidenaht** | Eine bekannte magische Technik macht ein dafür geeignetes Hindernis über die vorhandene Probe unschädlich. Ein bloßer Fleck in der Kulisse bleibt Dekoration. | A · Nutzung von `ability_world` auf geeignetem Feature. Kein neuer Schlüssel für verschlossene Türen. |
| **Handwärme** | Selbstheilung über Mend zwischen zwei Begegnungen. Der nächste Zauber konkurriert um MP. Bei vollem Vorrat keine sinnlose Buchung. | A · C1-Quelle, LP und vorhandene Selbstheilung. |
| **Kiesel im Handschuh** | Eine vorbereitete Finte verstärkt den nächsten geeigneten Angriff. Der Gegner kann aus der Reichweite gehen oder sich decken. | B · vorhandener `next_attack_buff`, gezielte Schule oder Entwurf fehlt im normalen Composer. |
| **Funkenprobe** | Ein auffällig glühender Docht kann mit einer Handlung gelöscht werden, bevor er am Zugende brennt. Ohne Gegenstand bleibt das Ausdrücken mit der Hand möglich. | C · optionale Lehrszene für genau einen Zustand, ohne Pflichtleiden auf F. Braucht angekündigten Effekt und Löschaktion. |

F darf ein einfaches Gegenmittel zeigen. Den ersten Skillbaum, eine komplette Elementtafel oder einen neuen Bildschirm würde ich hier weglassen.

## E bis C · Zwölf mögliche persönliche Signaturen

Die beiden Antworten jeder Zeile verwenden dieselbe Grundidee. Die **frühe Form** in E kann zunächst ein Übungsziel sein. Kampfwirkung auf Verbündete, Reaktion und Grundkontrolle gehören im empfohlenen Umfang frühestens in die gesondert freizugebende D-Probe. Eine Signatur kann in C ihren Einsatzbereich ändern, ohne beide Alternativen zu stapeln.

| E-Anlass und Herkunft | Erste Antwort | Zweite Antwort | Voraussetzung für den Prototyp |
|---|---|---|---|
| **Mage · ein Ward wurde getroffen.** Unterricht beim Glaser oder selbst durchgeführte Übergabe an einen Übungsträger. | **Leihlicht** · D. Bei Aktivierung den ganzen Ward an einen erreichbaren Beteiligten geben. Die eigene Seite ist offen. Der Gegner kann sein Ziel wechseln. | **Glasbrief** · D. Beim Wirken einen Empfänger und einen getragenen Fokus benennen. Nur vorhandener Rest geht beim Erlöschen über. Jeder Treffer auf den Magier schmälert die Übertragung. | C · Verbündetenziel und gebundene Restmenge. Keine Rückübertragung, kein Kopieren und keine Umwandlung in HP. |
| **Mage · Bandangriff und gezielter Einzelstoß.** Versuche an zwei Zielen neben einer zerbrechlichen Last. | **Brennschrift** · E als Versuch. Die Lanze gibt ihre unmittelbare Spitze für einen sichtbaren Brand am getroffenen Ziel auf. Löschen nimmt den Folgeeffekt. | **Gassenfeuer** · D. Die Welle lässt einen gewählten Gegner absichtlich aus. Nur dessen erster freiwilliger Eintritt in die freigehaltene Gasse löst die vorab bezahlte Flamme aus. Er kann stehen bleiben. | C · Umwandlung eines Wirkanteils, Auslassung und einmaliger Ortsauslöser. Neutrale und Verbündete bleiben geschützt. |
| **Warrior · eine bedrohte Passage gehalten.** Mit Eskorte Absetzen üben. | **Schleusentor** · D. An einer benannten Kante Stellung nehmen. Der erste angekündigte Ansturm kann dort ins Stocken geraten. Eigener Schritt löst die Stellung, Beschuss bleibt möglich. | **Rückholseil** · D. Beim Vorbereiten einen Verbündeten anbinden. Er kann seinen eigenen Rückschritt zur gewählten sicheren Seite hin ausführen, wenn die Leine noch reicht. Der Krieger bleibt am Anker. | C · gerichtete Kante, Wirkungsschwelle, freiwillige Annahme. Der Schritt verbraucht den Minor des Empfängers, keine Gratisbewegung. |
| **Warrior · mit Charge Distanz geschlossen.** Am Pfahl das Abbremsen üben. | **Keiltritt** · D. Die eigene Wucht verbraucht den Angriff für einen Versatz des Gegners. Ein verankerter Gegner hält stand, verliert eventuell nur seine Vorbereitung. | **Scharnier** · D. Den eigenen Ansturm an der Front beenden und die Blickrichtung der Stellung an den nächsten sichtbaren Gegner binden. Der vorbereitete Schutz endet, wenn dieser die andere Seite wählt. | C · gerichteter Versatz bzw. personenbezogene Stellung. Keine Kollision mit automatischem Zusatzschaden. |
| **Rogue · aus einem bedrohten Weg zurückgekehrt.** Mit Spuren am Ufer experimentieren. | **Falsche Fährte** · E außerhalb des Kampfes. Eine nachweislich entdeckbare Spur am Weg gegen eine falsche ersetzen. Beobachter mit direktem Sichtkontakt bleiben informiert. | **Leerstelle** · D. Die verlassene Position wird zum sichtbaren Köder für einen angekündigten, ortsgebundenen Angriff. Ein verfolgtes Einzelziel bleibt gebunden. Der Gegner kann seinen Ansatz aufgeben. | C · zeitlich gebundene Spur bzw. Ortsanker. Kein Löschen fremder Erinnerungen, keine erzwungene NPC-Entscheidung. |
| **Rogue · eine Deckung oder Schwachstelle offengelegt.** Mit jemandem ein Zeichen vereinbaren. | **Nahtleser** · E. Den eigenen folgenden Stoß auf die beobachtete Lücke vorbereiten. Eine neue Stellung beendet die Vorbereitung. Vollständige Deckung bleibt vollständig. | **Stillzeichen** · D. Dieselbe Beobachtung für den nächsten geeigneten Fernangriff eines zustimmenden Gefährten freigeben. Der Schurke kann den Vorteil nicht selbst nutzen. | B für das Ignorieren von Teildeckung, C für befristeten Ortsbezug, Übergabe und Verbrauch. |

**Was die Alternativen unterscheidet.** Leihlicht schützt zuverlässig den benannten Partner und braucht keine frühere Verletzung. Glasbrief ist besser, wenn der erste Angriff dem Magier gilt und der zweite dem Boten. Konzentriertes Feuer kann den ganzen Rest vernichten. In einer Begegnung ohne absehbare zweite Bedrohung ist der gewöhnliche Ward weiterhin sinnvoll. Das sind überprüfbare Szenarien für Preis und Nutzen einer Entscheidung.

## Taktik, Reaktionen und Zusammenarbeit

| Entwurf | Auslöser, Folge, Gegenmittel | Zugang und Datei oder Lücke |
|---|---|---|
| **Nadel durchs Tuch** · E | Nach einer Probe gegen Teildeckung kann ein geeigneter Fernangriff Teildeckung ignorieren. Beim Wechsel in Kontakt ist der Vorteil weitgehend leer. | A · vorhandener Evolutionsschritt `cover` an kompatibler Technik. |
| **Zweiter Saum** · E | Nach einer durchbrochenen Verteidigung wird ein passender zweiter Schutz ergänzt. Anwendbarkeit und zulässige Kombination sind eng. Die Technik belegt weiter den Major. | A · `layered` nach P5 und passenden Kämpfen, nur bei validierbarem Nachfolger. |
| **Klingenpfand** · D | Vorab einen erreichbaren Angreifer und einen Verbündeten festlegen. Beim ersten passenden Einzelangriff dessen Treffer übernehmen. Ein Flächenangriff oder Angriff aus anderer Richtung passiert. | C · Schutzlehre, Umleitung mit erneuter Reichweitenprüfung. Ein Angriff hat höchstens ein neues Ziel. Keine Kette. |
| **Gespanntes Schweigen** · D | Bogenschütze bindet Pfeil und Aktion an eine angekündigte Kanalisierung. Nur eine begonnene passende Kanalisierung löst den Schuss aus. Ein Gegner kann die Vorbereitung verfallen lassen. | C · bei Jagdlehrer, getragener Bogen und reservierte Munition. Keine zweite Abgabe bei manueller Zielwahl. |
| **Aderknoten** · E als Labor | Eine tatsächlich durchgedrungene Schnittverletzung bedroht den nächsten freiwilligen Schritt. Der Betroffene kann abbinden oder trotz Gefahr sofort weg. | C · nach Verwundetenversorgung und Übung an geeigneter Technik. Blutung und tatsächlicher Schritt nötig. |
| **Notverband** · E als Labor | Verbandsmaterial stillt genau eine Wunde. Den letzten Verband vor dem Boss hier einzusetzen kann richtig sein. Ein Gegengift hilft gegen dieselbe Wunde nicht. | C · einfache Arzneilehre, Item und gezielte Reinigung. Eigenhilfe ohne Vorrat bleibt mit Aktionsverzicht möglich. |
| **Hohlklang** · D | Eine markierte Rüstung verrät den Beginn eines vorbereiteten Ansturms durch ihr Geräusch. Bei leisem Vorgehen oder einem nicht gerüsteten Ziel ist die Technik nutzlos. | C · Waffenschmied und Beobachtung eines echten Ansturms. Gibt nur die sichtbare Vorbereitung preis, keine interne KI-Wahl. |
| **Schritt im Takt** · D | Ein Partner kündigt die Räumung seiner Stellung an. Der andere bereitet Schutz für die dann entstehende Lücke vor. Weigert sich der erste oder bleibt er stehen, entsteht keine Deckung. | C · gemeinsame Übung, zwei unabhängige Aktionen, tatsächliche Reihenfolge und freie Annahme. |
| **Weißes Feuer** · C | Eine bestehende Verbrennung an einem gebundenen Siegel kontrolliert ausbrennen lassen, um die fremde Verzauberung zu lösen. Die Flamme endet vor dem nächsten Impuls. Ein gewöhnliches Gift bleibt. | C · seltene Schriftrolle oder geborgene Siegeltechnik. Wandlung mit Verbrauch genau einer Quelle, keine Reinigungsschleife. |

## Passive, die Verhalten ändern

Jedes der folgenden neuen Merkmale würde einen regulären Passivplatz beanspruchen. Es führt keine freie Aktion des PC aus. Ein Hinweis oder eine freigeschaltete Handlungsvariante kann auch ohne zusätzliche Zahlen spielentscheidend sein.

| Passive und Seltenheit | Wirkung und harte Grenze | Erwerb und Aufwand |
|---|---|---|
| **Ruhiger Stand** · Ordinary | Defensive bei Feindkontakt. Der Träger kann die Stellung bewusst aufgeben und verliert dann den Vorteil. | B · heutige Bedingung `foe_engaged` mit DEF. Neuer geprüfter Erwerbsanlass statt automatischer Startgabe. |
| **Splitter zählen** · Ordinary | Nach einem abgefangenen Treffer zeigt die eigene Rune, ob noch ein gleichartiger bereits beobachteter Treffer hineinpassen würde. Keine Vorhersage des nächsten Würfels. | C · Training mit gebrauchtem Fokus. Auswertung sichtbarer Treffer und Rest, Warnung bei geänderter Lage. Basiswerte bleiben für alle sichtbar. |
| **Kalte Finger** · Ordinary | Einen unbenutzten gespannten Pfeil beim Abbruch zurücknehmen, sofern er nie abgeschossen wurde. Der Zug bleibt verloren. | C · Bogenlehre mit tatsächlicher Vorbereitung. Nur sinnvoll, falls reguläre Vorbereitung gebundene Munition sonst beschädigt. Bei generell kostenloser Rückgabe streichen. |
| **Knoten im Gedächtnis** · Ordinary | Bei einer selbst entschärften Falle die bekannte Art beim Wiederbesuch wiedererkennen. Ein neuer Mechanismus verlangt eine neue Probe. | C · verschiedene echte Proben und passendes Merkmal. Kein Aufdecken unentdeckter Fallen. |
| **Unter der Asche** · Rare | Wer den letzten eigenen Brand durch eine Handlung löscht, darf die verbleibende Glut statt einer Schadensquelle als sichtbares Ortssignal hinterlassen. Das verrät auch die eigene Spur. | C · Brandrettung oder autorisierte Quelle. Wahl beim Löschen, kein zusätzliches Feuer. |
| **Stille Hand** · Rare | Bei Annahme einer Schutzübergabe darf der Empfänger deren sichtbaren Glanz unterdrücken. Dafür kann das Licht keinen Weg markieren. | C · gemeinsam bewältigte Flucht und bewusste Übung. Kein Verbergen vor bereits aufmerksamen Zeugen. |
| **Gegengewicht** · Rare | Eine vorbereitete Stellungsbindung kann statt des eigenen Versatzes brechen. Eine anschließende Attacke trifft weiterhin normal. | C · erfolgreich aufrechterhaltene Passage. Umwandlung desselben Versatzes, keine pauschale Standfestigkeit. |
| **Letzter Zeuge** · außergewöhnliche Vorlage | Zerbricht die eigene Signaturrune beim Schutz eines Zeugen, kann ein freiwillig hinterlegtes sichtbares Zeichen am letzten bekannten Ort erhalten bleiben. Es belegt nur den Zeitpunkt des Bruchs. | D+ · autorisierte legendäre Quelle, Einwilligung und bestehender Weltanker. Keine Fernortung, Wiederbelebung oder Erfindung eines Zeugen. |

## Außerhalb des Kampfes und im Feld

| Entwurf | Wofür jemand ihn ernsthaft auswählen würde | Grenze und Architektur |
|---|---|---|
| **Resonanzprobe** · E | Mit demselben Fokus, der Wards trägt, eine Hohlstelle in einer Brücke prüfen. Der Trupp kann einen Umweg wählen. | C · Weltprobe an `hollow` mit Ergebnis „bekannte Schwachstelle“. Kein automatisches Reparieren oder Reisen. |
| **Ausgeklinkt** · E | Eine Falle in nachweislich ungefährlicher Stellung fixieren, um einen Rückweg offen zu halten. Das eigene Werkzeug bleibt eingebaut. | C · echtes Objekt binden und wieder freigeben. Bei Entfernung kehrt das Risiko zurück, sofern die Falle noch besteht. |
| **Lesen im Regen** · E | Ein kundiger Schurke trennt jüngere von älteren bereits bekannten Spuren. Dadurch kann sich die Reihenfolge zweier Rettungen ändern. | C · nur belegte Zeitordnung, keine erfundenen Wege oder exakten Uhrzeiten. Regen kann das Merkmal unlesbar machen. |
| **Glockenwechsel** · D | Der Stoßtrupp ersetzt ein bekanntes feindliches Signal. Das nächste bestätigte Sammeln einer bestimmten Einheit wird erschwert. | D+ · beobachtetes Signal und gestörter Signalgeber. Kurier oder anderes Zeichen wirkt weiter. |
| **Fliegende Naht** · C | Eine Gruppe Verwundeter wechselt unter wanderndem Schutz von einem Deckungspunkt zum nächsten. Die Nachhut bleibt ungeschützt. | D+ · Eskorte, feste Endpunkte, tatsächlich bezahlte Schutzübertragung. Abbruch bei Trennung. |
| **Schiefer Befehl** · C | Wächter können zwei glaubwürdige gegnerische Zeichen als widersprüchlich erkennen. Die Formation muss sich neu verständigen. | D+ · Kenntnis beider Zeichen, kein Zwang zur falschen Bewegung. Ein persönlicher Bote klärt den Befehl. |

**Auswahl für den ersten Test.** Einen vorhandenen Ward, eine angreifende Alternative, eine angekündigte Bedrohung und einen erreichbaren Empfänger nehmen. Danach genau eine neue Bedingung ergänzen. Ein interessantes Ergebnis wäre ein Gegner, gegen den ein gewöhnlicher Stoß, ein geschützter Rückzug und der Verzicht auf den Angriff jeweils in einer erkennbar anderen Lage sinnvoll sind. Weitere Namen liefern vor dieser Probe wenig Erkenntnis.
