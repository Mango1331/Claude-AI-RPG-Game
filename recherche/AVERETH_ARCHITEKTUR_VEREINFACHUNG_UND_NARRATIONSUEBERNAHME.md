# Avereth · Architekturvereinfachung und Übernahme der Narration

**Ergebnisoffene Architekturuntersuchung vom 8. Dezember 2026 (Claude).** Das ist eine Empfehlung mit Entwicklungsplan. Ich habe nichts am Produkt implementiert, keine Tests gestartet, keine Provider aufgerufen und keine Kanon- oder Registerentscheidung getroffen. Umgesetzt wird erst nach gesonderter Nutzerfreigabe.

> **Maßgeblich für die Umsetzung ist allein [Abschnitt 13 · Abschlussfassung des Architekturfachplans](#13--abschlussfassung-des-architekturfachplans)** (8. Dezember 2026, nach dem GPT-Gegenreview zu Abschnitt 12). Die Abschnitte 0–12 bleiben als historische Begründung stehen. Wo sie abweichen, gilt Abschnitt 13; die Ersetzungstabelle in §13.0 nennt jeden betroffenen Vorschlag. Insbesondere zurückgenommen sind: Anwesenheit über die Heimat (§12.8), Einrasten von P-Referenzen (§12.9), Entfernen von `position`/`aware` (§12.10), Übernahme von K1 `personWords` (§12.3.2), Questobjekte über die allgemeine Herstellung (§12.8) sowie Phasenplan, Testumfang und Entscheidungen aus §12.12–§12.14.
>
> *Historisch:* Abschnitt 12 hatte zuvor §5.2, §5.3, §5.7, §5.8, §6 und §8–§11 ersetzt.

| Rolle | Commit | Verwendung hier |
|---|---|---|
| A0 · reguläre .287 | `851f6278` | statisch gelesener Produktcode (`avereth-engine/src`, `content`) |
| K0 · Codex-Konsolidierung | `2d12cdd2` | aus dem Konsolidierungsbericht |
| K3 · integrierter Experimentstand | `ac67d8aa` | aus dem Konsolidierungsbericht und dem Codex-Gegenreview |
| B3 · schrittgebundene Architektur | `e4215721` | aus dem B-Abschluss und dem A/B-Vergleich |
| main vor diesem Bericht | `0d02f601` | unverändert übernommen, nur diese Datei und eine Indexzeile kommen hinzu |

Wissensgrundlage sind der [Konsolidierungsbericht K0–K3 samt GPT- und Codex-Gegenreview](AVERETH_CODEX_REGULAERE_ARCHITEKTUR_KONSOLIDIERUNG.md), der [natürliche A/B-Vergleich](AVERETH_CODEX_AB_ARCHITEKTURVERGLEICH.md), der [B-Abschluss](AVERETH_REISE_SZENE_CODEX_EXPERIMENT_ABSCHLUSS.md), [ABC](AVERETH_ABC_OPENROUTER_REISEARCHITEKTUR.md), [ABC2](AVERETH_ABC2_OPENROUTER_LANGLAUF.md), [OPT](AVERETH_OPT_REISEKONTINUITAET.md), die Abnahmen [.286](AVERETH_286_REISEKONSOLIDIERUNG_ABNAHME.md) und [.287](AVERETH_287_USER26_KORREKTUREN_ABNAHME.md), die [Analyse .200 „weniger Formalismus, mehr Narratorfreiheit“](ANALYSE_200_VEREINFACHUNG_UND_NARRATORFREIHEIT_2026-11-17.md), das [Archiv der verworfenen Architekturversuche](ARCHITEKTUR_EXPERIMENTE_ARCHIV_2026-11-17.md) und der [Designkanon](../02_DESIGN_KANON.md) §§0–3 und §10. Eine neue historische Vollinventur habe ich bewusst nicht gemacht. Zahlen ohne eigene Quellenangabe stammen aus diesen Berichten. Codeangaben habe ich am A0-Checkout selbst gezählt.

---

## 0 · Kurzfassung

**Antwort auf die Kernfrage: Ja.** Die Entwicklung hat sich vom ursprünglichen Spielziel entfernt. Das Problem ist nicht ein einzelner Mechanismus, sondern eine Grundhaltung: **Eine Narration gilt als unbewiesene Behauptung, die sich vor ihrer Übernahme über immer feinere Belegregeln ausweisen muss.** Diese Haltung ist richtig für Geld, Besitz, Kampf, Fortschritt und Verträge. Für gewöhnliche Weltfolgen ist sie falsch. Dort ist die Ablehnung einer plausiblen Erzählung der teure Fehler: Der abgelehnte Text bleibt im Chatverlauf stehen, und Erzähler wie Spieler spielen mit ihm weiter. So entstehen die langen Fehlerketten.

**Empfehlung: Richtung D, „geschützter Kern, offene Welt“.** Die bestehende Engine bleibt erhalten, mit Eventlog, Fold, Revision, Kampf, Handel, Quests, Gilde, Dungeons und UI. Ihre Zuständigkeit wird aber in zwei Schichten mit entgegengesetzter Beweislast geteilt:

1. **Geschützter Kern (P).** Geld, Besitz, Kampf und Lebenspunkte, Progression, verbindliche Questschritte, Mitgliedschaft, Dungeonstruktur, Spielerhoheit und Zustimmung. Hier ändert nur eine autorisierte Engineaktion den Zustand. Die Strenge bleibt wie heute.
2. **Offene Welt (N).** Wer und was da ist, wohin die gewöhnliche Reise geführt hat, neue Personen, Kreaturen, Gegenstände, Orte, Fakten, Haltungen und Erinnerungen. Was die angenommene Antwort erzählt, wird übernommen, sofern es keine P-Änderung ist. Es wird weder per Satzheuristik belegt noch kaskadierend abgelehnt. Im Konfliktfall wird es auf den nächsten zulässigen Zustand eingerastet statt verworfen.

Drei Mechanismen tragen diese Trennung:

- **Vorab buchen statt nachträglich rekonstruieren.** Was die Engine vor der Erzählung entscheiden kann, bucht sie selbst und gibt es dem Erzähler vor: Ankunft einer gewählten Reise, Begegnungen samt Werten, Suchergebnis, Questobjekt.
- **Materialisieren bei Bedarf.** Will der Spieler im nächsten Zug etwas angreifen, ansprechen, nehmen oder aufsuchen, das die letzte Erzählung zeigt, das aber nicht im Zustand steht, legt die Engine es in diesem Moment an, mit Werten aus Katalog und Rang. Ein Extraktionsfehler kostet dann höchstens einen Zug.
- **Fehler lokal halten.** Der Extractor liefert eine Zeile je Folge. Fehlerhafte Zeilen werden einzeln verworfen, nie die ganze Antwort. Es gibt keine Abhängigkeitskaskaden mehr. Eine erfundene P-Änderung zeigt einen sichtbaren Swipe-Hinweis statt einer stillen Korrekturzeile.

Die Richtung ist kein Neubau. Sie greift die Richtung wieder auf, die die Analyse .200 empfohlen hat („Der Narrator soll alltägliche Szenenwechsel, NPC-Initiative und neue nichtmechanische Weltfakten verbindlich etablieren dürfen“) und die der Kanon mit der Gewichtung ab .265 und der offenen Bewegungsautorität ab .286 teilweise übernommen hat. Dazu kommt die Integritätsregel des Kanons §2 („Mechanisch gültige Handlungen dürfen nicht dauerhaft an falscher Identität, Anwesenheits- oder Inventarauflösung scheitern“). **Neu ist, dass diese Richtung strukturell abgesichert wird.** Eine neue Ablehnungsregel für die offene Welt soll technisch nicht mehr möglich sein. Sonst wird die Richtung erneut durch Einzelkorrekturen ausgehöhlt, wie zwischen .200 und .287 geschehen.

Am Ende steht eine messbare Endbedingung mit festem Abbruchkriterium (§8, §9) und kein weiterer offener Forschungszyklus.

---

## 1 · Was die bisherigen Daten tatsächlich zeigen

### 1.1 Die natürliche Spielbarkeit bewegt sich trotz vieler Korrekturen nicht

| Stand | Natürliche Läufe | Voll spielbar (Zweitlesung, ohne Erschaffung) |
|---|---|---|
| A0 · .287 | 4 | 175/248 = **71 %** |
| K1 | 5 | 191/318 = **60 %** |
| K2 | 4 | 196/258 = **76 %** |
| K3 | 9 | 204/302 = **68 %** |

Die Werte stammen aus dem Konsolidierungsbericht, §8 der Claude-Fortsetzung. Je Lauf streuen sie von 41 % bis 100 %. Der A/B-Vergleich mit B0 sowie ABC, ABC2 und OPT zeigen dasselbe Bild. Jeder Kandidat behebt seine nachgewiesenen Klassen, aber **keiner verschiebt die natürliche Rate messbar**. Die großen Verlustblöcke stammen in allen Armen aus vorbestehenden Klassen, die jeder Stand anders auslöst. Codex und Claude kommen unabhängig zu diesem Urteil.

Hinter diesem Muster steht kein Pech, sondern Struktur. Wenn dreißig gut belegte Einzelkorrekturen die Grundrate nicht bewegen, liegt die Fehlerquelle nicht in den einzelnen Klassen. Sie liegt im Mechanismus, der aus jeder neuen Modellabweichung eine neue Klasse macht.

### 1.2 Die großen Verluste haben eine gemeinsame Form

Laut Konsolidierungsbericht haben die größten natürlichen Schäden diese Ursachen:

| Verlustklasse | Beispiel | Gemeinsame Form |
|---|---|---|
| Jagdort-Einschluss / Brett-Ortsidentität | K1-24046: 16 `population`- und 23 `creature_continuity`-Ablehnungen von E23 bis E79 | Erzählte Kreatur wird abgelehnt und bleibt erzählt |
| Erzählte Dungeongegner ohne Bestand | K3-24042b: 21 Eingaben lang eine nicht vorhandene Brüterin, sechs abgewiesene Zielwahlen | Abgelehnte Erzählung bleibt im Verlauf; die Korrekturzeile verliert gegen die Prosa |
| Verworfene Ankunft geplanter Reisen | 13 Züge mit GO und verworfener Ankunft, alle Arme | Der Spieler wollte reisen, die Prosa ist gereist, der Zustand nicht |
| Gildenniederlassung | K1-24049: Schreiberin sichtbar, Niederlassung erst vier Eingaben später zufällig | Satzheuristik (Verneinung, Titelwort) entscheidet über Weltexistenz |
| Extractor-JSON | A0-24041, K3-24049b: Lauf endet | Ein Syntaxfehler verwirft alle Weltfolgen der Antwort |
| Planner-Auslassung, Objektwahl | A0-24041 E7 Wolfvertrag | Echte Grenze der Absichtserkennung (P-Schicht, bleibt) |

Fünf der sechs Klassen haben dieselbe Form. **Die Engine lehnt eine plausible gewöhnliche Weltfolge ab, und die Erzählung bleibt trotzdem stehen.** Nur die letzte Klasse betrifft geschützte Spielerentscheidungen.

### 1.3 Was gut funktioniert

- Der geschützte Kern hält weitgehend. K3-24046b zeigt fünf Gildenaufträge mit fünf korrekten Auszahlungen, Aufstieg und Schutz vor Doppelzahlung. Die beiden vom Codex-Gegenreview benannten P-Fehler, ein natürlich beobachteter Brotkauf ohne ausreichende Spielerentscheidung und das falsche Gildenentgelt als K1-Regression, liegen im Handels- und Zahlungspfad. Sie bleiben dort einzeln zu korrigieren und sind keine Folge der N-Strenge.
- Eventlog, Fold, Revision, Swipe, Reload und ST-Host tragen: ST-Standard 72/72, beide Replaykorpora ohne offene Abweichung.
- Die K0-Richtung, eine Entscheidung dort zu treffen, wo der Sachverhalt verbindlich wird, und bekannte Tatsachen dem Modell vorzugeben statt sie zurückzufordern (`witnessedOccupants`, reservierte Objekt-ID, `quarry`), ist richtig. Ich übernehme sie verallgemeinert als „vorab buchen“.

---

## 2 · Welche grundlegenden Fehler erkenne ich in der bisherigen Richtung? (Frage 1)

### F1 · Umgekehrte Beweislast für gewöhnliche Welt

Der Extractorvertrag (`content/deltas.json`, 80 KB, **38 Deltatypen, 48 Regeln**) und die Weltverarbeitung (`src/v4/world.js`, 5.629 Zeilen, **199 `reject(`-Stellen**, dazu `firewall.js`) behandeln jede gemeldete Folge als Antrag. Die häufigsten Ablehnungsgründe in `world.js` sind `passage` (13 Stellen), `world_rule` (10), `quest` (8), `offer` (8), `place` (6), `object` (5), `npc_presence`, `population` und `creature_continuity`. Viele davon schützen keine Spielregel aus §6 des Auftrags. Sie schützen eine räumliche oder referenzielle Exaktheit, die das Spiel nicht braucht.

Die Kosten sind ungleich verteilt:

| Fehlerart bei gewöhnlicher Welt | Spielerische Folge | Kosten |
|---|---|---|
| Falsch übernommen (z. B. ein Hund am leicht falschen Ort) | Kaum sichtbar, später korrigierbar | gering, lokal |
| Falsch abgelehnt (der erzählte Hund existiert nicht) | Angriff unmöglich, Erzähler beschreibt ihn weiter, Spieler versucht es erneut | hoch, Kette |

Die bisherige Entwicklung hat diese Asymmetrie für P-Folgen richtig und für N-Folgen umgekehrt gewichtet.

### F2 · Zwei Zustandsbanken, von denen die stärkere nicht kontrolliert wird

Der Kanon verbietet eine „zweite Zustandsbank“. Tatsächlich gibt es sie: **den Chatverlauf**. Der Erzähler liest seine eigene frühere Prosa vollständig. Eine Ablehnung erreicht ihn nur als gekappte Seitennotiz im nächsten Zug (`CORRECTIONS (the previous reply conflicted with the engine; keep the engine's version)`, `context.js` L1374, begrenzt auf `CORRECTION_LINES`). Günstige Modelle gewichten die Prosa stärker als diese Notiz, so wie die Brüterin über 21 Eingaben. Jede Ablehnung einer erzählten Tatsache erzeugt also eine dauerhafte Abweichung zwischen den beiden Banken. Je mehr die Engine ablehnt, desto mehr Abweichungen hält sie offen.

### F3 · Mehrfache Rekonstruktion derselben Information

In einem normalen Zug wird dieselbe Weltinformation bis zu viermal gewonnen:

1. Der **Planner** liest Spielertext und Katalog und bestimmt Absicht und Ziel.
2. Die **Engine** entscheidet Reise, Kosten und Wurf und kennt damit bereits Ziel und Ergebnis.
3. Der **Extractor** liest die Prosa des Erzählers und soll daraus Ankunft, Anwesende, Reihenfolge (`seq`), Orte und Quellen wieder herauslesen, darunter vieles, was die Engine in Schritt 2 selbst entschieden hat.
4. Die **Weltvalidierung** liest dieselbe Prosa ein viertes Mal mit Regex-Heuristiken, um die Meldung des Extractors zu belegen: `namingClauses`, `narratedPresence`, Verneinungserkennung, `personWords`, Todesbefund, Titelwörter.

Jede Stufe hat ihre eigene Fehlerrate, und die Fehler multiplizieren sich. Die vierte Stufe ist dabei besonders problematisch. Sie ist Sprachverständnis per Wortliste, und genau dafür ist ein LLM da. K2 liefert das Beispiel: „The clerk watched the count without pretense that she wasn't“ wurde als verneint gelesen, und die Gilde existierte vier Züge lang nicht.

### F4 · Alles oder nichts bei Modellfehlern

`applyExtraction` (`runtime.js` L1418 ff.) verwirft bei einem ungültigen Extractor-JSON **alle** Weltfolgen der Antwort. Die Folge ist `continuation: world_not_applied`. Ankunft, neue Personen und Gegenstände gehen gemeinsam verloren, die Prosa bleibt. Bei 3.728 archivierten Extraktionsaufrufen ist der Fall selten (sieben Züge). Er beendet aber Läufe. Eine zweite Reparaturrunde hat laut Codex keinen Nettonutzen. Zusätzlich lässt die Weltverarbeitung abhängige Meldungen gemeinsam scheitern („Bei einem abgelehnten Eintritt scheitern die davon abhängigen Behauptungen gemeinsam“; `creature_continuity`: „dependent claim about a creature this reply could not book“). Ein einzelner Fehler wird so absichtlich verbreitert.

### F5 · Korrektur je Beobachtung statt Korrektur der Haltung

Jeder natürliche Fehlschlag führte zu einer neuen, eng begründeten Regel mit Rot/Grün-Test und Schutzprobe. Jede Regel ist für sich vernünftig. In der Summe entstehen aber neue Ablehnungsflächen, die das nächste Modell auf neue Weise verfehlt: K1-Präsenzregel, K2 `namingClauses` und K3 `attributeVariant` tragen jeweils eine eigene neue Fehlerfläche, wie die Berichte selbst festhalten. Inzwischen sichern 4.299 Tests auch viele dieser Ablehnungen ab. Der Kanon ist auf 91 KB gewachsen und besteht zu großen Teilen aus build-datierten Einzelregeln („seit .282 GPT-282-R2: alle Wörter des einen Namens im anderen …“). **Die .200-Richtung zur Lockerung wurde nie ausdrücklich verworfen, aber Fix für Fix überschrieben.**

### F6 · Geografie genauer modelliert, als das Spiel sie braucht

Ortsbuch, Umfang statt Ziel, Tor statt Innenraum, Habitat-Einschluss, Attributvarianten, Besuchsnummern und Wahrnehmung je Aufenthalt sind präzise Antworten auf eine Frage, die der Spieler nie stellt. Das Spiel braucht nur vier Dinge: *Wo bin ich? Wer und was ist hier? Wohin kann ich gehen, und wie lange dauert es ungefähr? Wo ist ein Dungeon und welcher Abschnitt?* Alles darüber hinaus ist nur nötig, weil die Engine erzählte Ortsangaben ablehnen will. Ohne diese Absicht entfällt der Bedarf.

### F7 · Der Modellvertrag setzt Spitzenmodelle voraus

38 Deltatypen, Reihenfolgenummern, Quellenbelege, Überreach-Abgrenzung, Erwartungsschlüssel und Anker bilden einen Vertrag, den ein günstiges Flash-Modell nur teilweise erfüllt. Die B-Besuchsnummer kam in den B0-Kampagnen **kein einziges Mal** vor. Jede zusätzliche Pflichtangabe erhöht die Ausfallrate auf genau den Modellen, die tatsächlich gespielt werden.

### F8 · Ein Untersuchungsverfahren ohne Endbedingung

Seit .285 folgte jeder Architekturfrage ein Experiment, jedem Experiment ein natürlicher Vergleich mit n = 1 je Zelle, darauf ein Gegenreview mit neuen Pflichtprüfungen und dann ein weiterer Kandidat. Es gab nie ein vorher festgelegtes Kriterium, wann eine Richtung angenommen oder verworfen wird. So endet keine Untersuchung.

---

## 3 · Welche Erkenntnisse bleiben wertvoll? (Frage 2)

| Erkenntnis | Quelle | Verwendung in D |
|---|---|---|
| Entscheidung dort treffen, wo sie verbindlich wird; bekannte Tatsachen vorgeben statt zurückfordern | K0 | Grundlage für „vorab buchen“ (§5.2) |
| Bekannte Dungeonbelegung bei Rückkehr wieder anbieten (`witnessedOccupants`) | K0 | bleibt, in die Belegungsliste der Szene integriert |
| Reservierte Quest-Objekt-ID mit Fundort statt Namensgleichheit | K0 A | vereinfacht: Questobjekt wird an der Fundstelle vorab gebucht (§5.2) |
| Zahlungsempfänger als Person feststellen, nicht über Engine-Label | K1 GPT-K-04 | bleibt (P-Schicht), Fallback über die Planner-Ziel-ID |
| Eine Zeitregel für dieselbe Jagd (`huntOwed`); kein Gratiswurf; keine erfundene Fundmeldung | K1 GPT-K-02 | bleibt, wird durch vorab gewürfeltes Suchergebnis einfacher |
| Zusätzliche Modellfelder werden von günstigen Modellen nicht genutzt | B0, B-Besuchsnummer | Leitregel: kein neues Pflichtfeld im Modellvertrag |
| Strenge Referenzprüfung eines Gesamtvorschlags scheitert an neu eingeführten Subjekten („speech speaker not present“) | Dynamischer GM, 17.11. | gleiche Krankheit wie F1 → bestätigt die Diagnose |
| Zusätzliche Ankunftsbelege behindern freie Bewegung und Suche nach unbekannten Zielen | ABC, ABC2, OPT | Ankunft der gewählten Reise wird vorab gebucht, nicht belegt |
| Zweite JSON-Reparaturrunde ohne Nettonutzen | Codex-Gegenreview | keine zusätzliche Reparatur; zeilenweise Teilübernahme |
| Vor mehr Verbotsprosa prüfen, welche Ziele HUD und Folgeprompt tatsächlich anbieten | Codex zu K3-24042b | Grundlage für „materialisieren bei Bedarf“ |
| Geschützte Domänen halten im natürlichen Spiel | alle Läufe | P-Schicht bleibt unverändert streng |
| Revision, Swipe und Reload über Eventlog und Fold | Kanon §0, ST 72/72 | unverändert |

---

## 4 · Lösungsrichtungen im Vergleich

| | A · weiter klassenweise korrigieren (K3-Pfad) | B · schrittgebunden, Engine bestimmt mehr (B3) | C · ein LLM-Spielleiter mit Werkzeugen (archivierte GM-Alpha) | **D · geschützter Kern, offene Welt** | E · ohne Extractor, Inline-Markup des Erzählers |
|---|---|---|---|---|---|
| Kern | Neue Regel je beobachteter Klasse | Besuchsnummer und Schrittzuordnung im Vertrag | Ein Modell schlägt Weltänderungen strukturiert vor | Beweislast je Schicht; vorab buchen, bei Bedarf materialisieren | Erzähler kennzeichnet Folgen selbst |
| Natürlicher Beleg | Rate flach bei 60–76 % | B0 weniger Verluste, Feld nie genutzt | Erster natürlicher Gilden-GO scheiterte an Referenzprüfung | Noch keiner; Ursachenanalyse deckt 5 von 6 Hauptklassen | keiner |
| Günstige Modelle | Vertrag wächst weiter | verlangt mehr Felder | Tool-Calls und Strenge sind fragil | Vertrag schrumpft deutlich | verschlechtert Prosa, Tags unzuverlässig |
| Aufwand | gering je Schritt, unbegrenzt in der Summe | hoch | Neubau, Verlust der UI | mittel, überwiegend Rückbau | hoch, riskant |
| Endet die Entwicklung? | nein | unklar | nein | ja, mit Abbruchkriterium | unklar |

**Empfehlung: D.** A ist durch die eigenen Daten widerlegt. B und C verschärfen F1 und F7. E ist eine spätere Option, falls D den Extractor ohnehin auf eine Restaufgabe reduziert, aber kein jetziger Schritt.

---

## 5 · Die empfohlene Architektur D

### 5.1 Zwei Schichten mit entgegengesetzter Beweislast

**P · geschützter Kern. Änderung nur über eine autorisierte Engineaktion, unverändert streng.**

| Bereich | Wer ändert | Was die Engine selbst bestimmt |
|---|---|---|
| Geld, Preise, Zahlungen | Spieleraktion (Planner/HUD) + Zustimmung des Gegenübers | Betrag, Empfänger, Doppelbuchungsschutz |
| Besitz des PC, Erwerb, Abgabe | Spieleraktion; NPC-Geschenke über die bestehende Geschenkregel | Identität, Menge, Verbrauch |
| Kampf, HP, Tod von Kämpfern, Killcredit, XP, Beute | Kampfengine | alle Zahlen und Ergebnisse |
| Skills, Stats, Klasse, Rang | Engine und Befehle | alles |
| Quest: Annahme, Zählfortschritt, Abgabe, Auszahlung | Spieleraktion + Engine | Status, Zähler, Belohnung |
| Gildenmitgliedschaft, Registrierung | Spieleraktion + Gebühr | Status |
| Dungeon: Etagen, Abschnittsfolge, Hindernisse, Kapazität, Gebühren | Engine | Struktur und Zugang |
| Zeit (Reisedauer, Rast) | Engine | Dauer |
| Freiwillige PC-Entscheidungen (Bewegung, Worte, Zustimmung, Angriff) | nur der Spieler | – |

**N · offene Welt. Übernahme wird vermutet, Einrasten statt Ablehnen.**

| Bereich | Regel |
|---|---|
| Anwesenheit von Personen und Kreaturen in der Szene | Was die Antwort am aktuellen Ort zeigt, ist da. Wer erzählt geht, ist weg. |
| Neue Personen, Kreaturen, Gegenstände (nicht im Besitz des PC) | Werden angelegt. Kreaturen erhalten Werte aus Monsterkatalog und Rang der Region (Engine), nicht aus der Prosa. |
| Neue Orte | Werden als Kind des aktuellen Orts, der Siedlung oder Region angelegt. Keine Ankunftsprüfung für Erwähnungen. |
| Ort des PC nach einer gewählten Bewegung | Vorab gebucht (§5.2). Weicht die Prosa ab, gilt der erzählte Endort, sofern er gewöhnlich erreichbar ist, sonst der nächste zulässige Punkt (§5.4). |
| Fakten, Haltungen, Erinnerungen, Gerüchte, Namenswissen | Werden übernommen. Bei Widerspruch gewinnt die jüngere Erzählung. |
| Tote Nichtkämpfer, gefundene Leichen | Werden als `dead` angelegt bzw. markiert. Daraus folgen nie Killcredit, XP oder Questzählung, denn diese kommen ausschließlich aus Kampfereignissen. Der Konflikt bei Osmund (`alive` und öffentlicher Fakt `dead` zugleich) entfällt. |
| Stimmung, Wetter, Beschreibung | nicht gebucht |

**Die Grenzregel ist einfach und vollständig:** Eine gemeldete Folge, die eine P-Größe ändern würde, wird nicht gebucht. Sie wird als Überreach behandelt (§5.5). Alle anderen Folgen werden übernommen. Für N gibt es nur noch strukturelle Prüfungen, also gültiges Format und auflösbare oder neu anzulegende Referenz. **Belegprüfungen am Prosatext gibt es für N nicht mehr.**

### 5.2 Vorab buchen: Die Engine entscheidet vor der Erzählung, was sie entscheiden kann

| Vorgang | Heute | In D |
|---|---|---|
| Gewählte gewöhnliche Reise (GO) | Extractor muss `arrive` melden, die Welt prüft Endpunkt, Weg, Umfang und Reihenfolge. 13 verworfene Ankünfte | Die Engine bucht die Ankunft am gewählten Ziel beim Autorisieren. Der Erzähler erhält „he arrives at X“. Ausnahmen sind der PULSE-Halt (Kanon .181/.278: der Halt wird gebucht, nicht das Ziel), Dungeoninneres und echte Hindernisse; sie entscheidet ebenfalls die Engine vorab. |
| Begegnung aus PULSE oder Dungeon | teils vorab, teils über `creature.new` | Immer vorab: Individuen mit ID und Werten. Der Erzähler erhält die Liste. |
| Suche und Jagd | Wurf vorab, Fund über Extractor plus Belegregeln (`quarry`, `huntOwed`) | Wurf und Ergebnis vorab: ein Tier mit ID, eine Spur oder nichts. Der Erzähler schildert das Ergebnis. Der Extractor wird dafür nicht gebraucht. |
| Questobjekt | reservierte ID plus Fundbedingung plus Belegsatz | Wird die Fundstelle erreicht oder die Suche dort bestanden, legt die Engine das Objekt mit seiner reservierten ID am Ort ab und meldet es dem Erzähler. Aufheben bleibt eine Spieleraktion (P). |
| Bekannte Anwesende | Erzähler kennt sie aus dem Kontext, Extractor meldet sie zurück | Unverändert vorgegeben; ihre Rückmeldung entfällt. |

So bleibt dem Extractor nur, was wirklich neu aus der Erzählung kommt.

### 5.3 Materialisieren bei Bedarf: das Sicherheitsnetz gegen verpasste Extraktion

Ein Extraktionsfehler schadet dem Spiel nur, wenn der Spieler auf die verpasste Sache zugreift. Genau dieser Zugriff ist der beste Reparaturzeitpunkt.

1. Der Planner liefert wie heute ein Ziel. Findet er im Katalog keine passende ID, gibt er zusätzlich `new_ref: {kind, name}` aus. Das ist eine kleine, optionale Ergänzung und kein Pflichtfeld.
2. Die Engine prüft deterministisch, ob der Name, sein Kopf-Nomen oder eine Rollenbezeichnung in den letzten zwei Erzählerantworten **am aktuellen Ort** vorkommt. Eine Belegsatzprüfung findet nicht statt, nur ein Wortvorkommen.
3. Trifft das zu, legt die Engine das Subjekt im Spielerzug an: eine Kreatur mit Katalogwerten nach Rang und Region (bei mehreren gleichnamigen erzählten Tieren die erzählte Zahl, gedeckelt), eine Person ansprechbar, einen Gegenstand am Boden, einen Ort als Kind der Siedlung. Danach wird die Aktion ausgeführt.
4. Das Anlegeereignis hängt am Spielerzug und ist damit revisions- und swipefest.
5. Trifft es nicht zu, folgt die heutige Rückfrage.

Damit werden die ersten beiden Nutzerbeschwerden („erzählte Gegner nicht angreifbar“, „erzählte Personen nicht ansprechbar“) direkt und allgemein beantwortet, ohne dass der Extractor besser werden muss. P-Schutz bleibt gewahrt, weil eine materialisierte Kreatur nur über den normalen Kampf Beute und XP liefert und ein materialisierter Gegenstand nur über TAKE in den Besitz kommt.

### 5.4 Einrasten statt Ablehnen

Wo eine N-Meldung mit einer P-Struktur kollidiert, wird sie auf den nächsten zulässigen Zustand gesetzt:

- Erzählte Ankunft im Dungeoninneren ohne Zugang → PC am Tor.
- Erzählter Endort hinter einem PULSE-Halt → PC am Halt (heutige Regel).
- Person, die laut Meldung an einem anderen als dem aktuellen Ort ist → an diesen Ort gebucht, nicht verworfen.
- Kreatur am „falschen“ Unterort einer Region → Population der Region zählt, die Kreatur ist am aktuellen Ort.
- Neue Ortsangabe, die nicht auflösbar ist → neuer Ort im aktuellen Umfang.

**Abhängige Meldungen scheitern nie gemeinsam.** Kann ein Ort nicht gebucht werden, hängen die Personen dieses Orts am aktuellen Ort.

### 5.5 Überreach und Divergenz sichtbar machen statt still korrigieren

Erfindet der Erzähler eine P-Änderung (bezahlt, gekauft, angenommen, getötet außerhalb des Kampfes, eigenständige Reise des PC), wird sie wie heute nicht gebucht. Zusätzlich gilt:

- Unter der Antwort erscheint ein kurzer sichtbarer Hinweis, etwa „Nicht gebucht: Zahlung von 2 Silber · Swipe oder weiter“. Der Nutzer akzeptiert gelegentliche Swipes ausdrücklich.
- Optional per Einstellung: einmalige automatische Neuerzeugung mit derselben Engine-Vorgabe, wenn keine Streaming-Ausgabe angezeigt wurde. Das ist ein zusätzlicher Erzähleraufruf, nur im Überreachfall.
- Die Korrekturzeile im nächsten Zug bleibt, ist aber nicht mehr das einzige Mittel.

Weil N-Folgen nicht mehr abgelehnt werden, wird Überreach der einzige regelmäßige Divergenzfall, und der ist selten und für den Spieler sichtbar.

### 5.6 Fehler lokal halten

| Fehler | Heute | In D |
|---|---|---|
| Extractor liefert ungültiges JSON | ganze Antwort verworfen, `world_not_applied`, Lauf endet | **JSON-Zeilen-Format** (eine Folge je Zeile). Ungültige Zeilen entfallen einzeln. Vorab Gebuchtes ist ohnehin gebucht. Bei vollständigem Ausfall fehlen nur N-Neuheiten, und das Materialisieren bei Bedarf fängt den Zugriff darauf ab. |
| Extractor lässt etwas aus | Subjekt fehlt dauerhaft | wird beim ersten Zugriff angelegt |
| Extractor halluziniert eine N-Folge | meist abgelehnt | übernommen; geringe Kosten, mit der nächsten Erzählung korrigierbar |
| Extractor halluziniert eine P-Folge | abgelehnt | abgelehnt (unverändert) |
| Planner verfehlt eine Absicht | Rückfrage oder falsche Aktion | unverändert; das ist eine echte Grenze, und eine zusätzliche Spielernachricht ist akzeptiert |
| Provider- oder Transportfehler | Wiederholung | unverändert |
| Defekter Fold | kein autoritativer Zug | unverändert (Kanon §2) |

Eine Kette wird damit strukturell kurz. Jede N-Abweichung ist entweder übernommen, beim nächsten Zugriff repariert oder sichtbar als Swipe-Hinweis markiert.

### 5.7 Geografie: so wenig wie nötig

- **Ort** ist ein Knoten mit Name, Typ (Region, Siedlung, Stätte, Wildnis, Straße, Dungeon), Elternknoten und optionalen Aliasnamen.
- **Reise** führt zwischen bekannten Knoten. Die Dauer kommt grob aus dem Regionsgraphen, Hindernisse und PULSE wie heute.
- **Population, Jagd und Beute** hängen an der **Region bzw. Wildnisfläche**, nicht am exakten Unterort. Das beseitigt die Klasse „Jagdort-Einschluss“ und den Brett-Ortsabgleich als Fehlerquelle; K3 `attributeVariant` wird dann unnötig.
- **Namensauflösung** löst exakt, als Alias oder als Variante innerhalb des aktuellen Umfangs auf, sonst wird ein neuer Ort angelegt. Doppelte Orte sind tolerierbar und werden beim nächsten Alias zusammengeführt.
- **Dungeons** bleiben voll strukturiert (P).

### 5.8 Kleinerer Extractorvertrag

Ziel ist ein Vertrag mit etwa 10 bis 12 Zeilentypen statt 38, ohne Reihenfolgenummern, Besuchsbindung oder Quellenbelege:

`here` (Person oder Kreatur erscheint am aktuellen Ort) · `gone` (verlässt die Szene) · `dead` (Nichtkämpfer tot oder Leiche gefunden) · `object` (liegt hier oder hält jemand) · `place` (neu erwähnter Ort) · `fact` · `attitude` · `learn` (Name oder Wissen) · `offer` (Angebot oder Preis eines NPC; P-Eingang für den Handel) · `quest_offer` (NPC bietet privaten Auftrag an) · `gift` (NPC übergibt etwas) · `overreach`.

`offer`, `quest_offer` und `gift` speisen weiterhin die P-Pfade, die dort unverändert prüfen. Alles Übrige ist N.

---

## 6 · Erhalten, vereinfachen, ersetzen, entfernen (Frage 4)

Die Pfade beziehen sich auf A0 `851f6278`, `avereth-engine/`.

| Mechanismus / Pfad | Entscheidung | Begründung |
|---|---|---|
| `src/state.js`, Eventlog, Fold, `v4/revisions.js`, `v4/action_persistence.js` | **erhalten** | Kern von Save, Reload und Revision |
| `src/combat.js`, `v4/combat_truth.js`, `v4/group_combat.js`, `v4/growth.js`, `skills.js`, `v4/class_growth.js`, `v4/passive_growth.js` | **erhalten** | P |
| `v4/trade.js`, `v4/native_pay.js`, `v4/finance_evidence.js`, `v4/ownership.js`, `v4/items.js` | **erhalten**, nur die Zahlungsempfänger-Regel aus K1 übernehmen | P; Handel funktioniert natürlich |
| `v4/guild.js`, `v4/objectives.js`, `v4/delivery.js`, `v4/special_rewards.js` | **erhalten**; Gildenniederlassung **vereinfachen**: Halle existiert, wenn Lore oder Erzählung sie an der Siedlung nennt; Personal ist jede anwesende Person mit Schalterrolle | Mitgliedschaft und Auszahlung sind P, die Existenz der Halle ist N |
| `v4/dungeon.js`, `v4/population.js` (Dungeonteil) | **erhalten** | P |
| `v4/planner.js`, `v4/interpret.js`, `v4/intents.js`, `v4/agency.js` | **erhalten**, plus optionales `new_ref` | Absicht und Spielerhoheit |
| `v4/pulse.js` (Halt, Unterwegsereignis, Rast) | **erhalten**, Halt bleibt vorab entschieden | P (Zeit, Hindernis) |
| `v4/movement.js`, `v4/travel_continuation.js`, `v4/known_routes.js`, `v4/travel_options.js` | **vereinfachen**: Ankunft des gewählten GO beim Autorisieren buchen; die Endpunktprüfung gegen Extractormeldungen entfällt | F1, ABC/ABC2/OPT |
| `v4/world.js` (5.629 Zeilen) | **teilen**: P-Annahme (Angebote, Geschenke, Quests, Überreach) bleibt; N-Annahme wird ein neuer, kleiner Übernahmepfad ohne Belegprüfungen. Ablehnungsgründe `passage` (soweit nicht Dungeon/Halt), `place`, `area`, `elsewhere`, `npc_presence`, `population` (außerhalb Dungeon), `creature_continuity`, `identity_subject`, `object_identity` (außer Questobjekt), `scene_context`, `world_canon`, `knowledge_source`, `entity_fact` entfallen oder werden zu Einrasten | F1, F4 |
| `v4/firewall.js` | **verkleinern** auf P-Schutz (offizielle Brettaufträge, Geld, Besitz, Überreach) | F1 |
| `v4/narration_evidence.js`, Satzheuristiken (`namingClauses`, `narratedPresence`, Verneinungs- und Todesbefund, Titelwörter, `run9_evidence.js`) | **für N entfernen**; nur behalten, wo ein P-Pfad sie zwingend braucht, mit Nachweis | F3 |
| `v4/scene_handles.js`, Besuchs- und Wahrnehmungsmengen (`seeing`, `perceive`, `parted`) | **vereinfachen**: anwesend ist, wer hier erzählt wird; Unbemerktheit nur bei einer Stealth-Aktion des Spielers | F6 |
| `v4/place_book.js`, `v4/place_refs.js`, `v4/known.js` | **vereinfachen** nach §5.7 | F6 |
| `v4/extract.js`, `content/deltas.json`, `src/delta.js`, `src/validate.js` | **ersetzen** durch JSON-Zeilen-Vertrag nach §5.8 mit zeilenweiser Teilübernahme | F4, F7 |
| Zweite Reparaturrunde, `narrator_recovery.js` (soweit nur für Extraktion) | **entfernen** | ohne Nettonutzen |
| `src/context.js` Korrekturblock | **erhalten**, plus Belegungs- und Ergebnisliste aus der Vorabbuchung | F2 |
| UI (`src/ui/`, `hud.js`, `action_composer.js`) | **erhalten**, plus sichtbarer Überreach-Hinweis mit Swipe | §5.5 |
| K0/K1-Teile: `witnessedOccupants`, reservierte Objekt-ID, `huntOwed`, Empfänger-Identität | **übernehmen** in vereinfachter Form | §3 |
| K1-Präsenzregel, K2 `namingClauses`, K3 `attributeVariant` | **nicht übernehmen**; durch N-Übernahme und Regionspopulation gegenstandslos | F5 |
| B-Besuchsnummer, `stop` | **nicht übernehmen** | F7 |

Ich schätze den Umfang als **Netto-Rückbau**. Erwartet ist ein deutlich kleinerer `world.js`/`firewall.js` und ein Extractorvertrag unter einem Viertel des heutigen Umfangs. Ich habe das nicht gezählt; Phase 0 misst es.

---

## 7 · Wie verhält sich D mit unseren günstigen Modellen? (Frage 7)

| Rolle | Aufgabe heute | Aufgabe in D | Erwartung bei GLM-Flash-Klasse, Featherless-Modellen |
|---|---|---|---|
| Planner | Absicht, Ziel, Parameter | unverändert, optional `new_ref` | gleich; `new_ref` ist ein Wiedergeben, kein Regelwerk |
| Erzähler | Prosa innerhalb vieler Verbotszeilen | Prosa zu vorgegebenen Ergebnissen und Anwesenden, weniger Verbote | eher besser; Ergebnisse vorgeben ist leichter als Ergebnisse vermeiden |
| Extractor | 38 Typen, 48 Regeln, Reihenfolge, Belege, ein JSON-Objekt | ~12 Zeilentypen, erkennen statt beweisen, eine Zeile je Folge | **deutlich robuster**: weniger Pflicht, Teilfehler lokal, Auslassungen werden beim Zugriff aufgefangen |
| Engine | prüft Prosa per Heuristik | prüft nur P und Struktur | deterministisch, modellunabhängig |

**Modellaufrufe.** Normal bleiben es drei Aufrufe (Planner, Erzähler, Extractor), weniger Reparaturen und optional ein Erzähler-Neuaufruf nur bei Überreach. Kosten und Latenz bleiben im heutigen Bereich (0,002 USD je Eingabe auf GLM-Flash). Der Extractorprompt wird kürzer, was Kosten und Latenz eher senkt.

**Erwartete neue Fehler.** Doppelte Personen oder Orte, gelegentlich ein Tier am leicht falschen Unterort, ein Gerücht als Fakt und Erzählungen, die mehr Gegner einführen als geplant. Gegen letzteres deckelt die Engine Werte und Anzahl über das Begegnungsbudget der Region. Alle diese Fehler sind sichtbar, lokal und ohne Blockade, und sie fallen unter die vom Nutzer akzeptierten Ungenauigkeiten.

**Nicht erwartet** sind zusätzliche Geld-, Besitz-, Kampf-, XP- oder Questfehler, weil die P-Pfade unverändert bleiben und N-Folgen keine P-Größen berühren können. Die bestehenden P-Fehler (Brotkauf, Gildenentgelt) werden unabhängig davon nach Schritt 1 des Codex-Gegenreviews behoben.

---

## 8 · Wie beweisen wir die Verbesserung ohne neue Endlosschleife? (Frage 8)

### 8.1 Messgrößen, festgelegt vor der Umsetzung

| Kennzahl | Definition | Zielwert für D |
|---|---|---|
| **Blockade** | Eingabe, bei der eine plausible, durch die bisherige Erzählung gedeckte Spielerabsicht wegen eines Weltzustands nicht ausführbar ist, der der Erzählung widerspricht | ≤ 50 % von A0 auf denselben Läufen |
| **Kettenlänge** | Folge von Eingaben mit derselben Blockadeursache | max. 3 |
| **Kampagnenabbruch** | Lauf, der wegen des Produkts nicht weitergespielt werden kann (`world_not_applied` und Ähnliches) | 0 |
| **P-Verletzung** | Geld, Besitz, Kampf, XP, Quest, Mitgliedschaft oder Spielerhoheit falsch gebucht | 0 auf dem Schutzkorpus; natürlich höchstens so viele wie A0 |
| Voll spielbar | wie bisherige Zweitlesung | ≥ 85 %, informativ |

Die Blockade ist die Leitgröße, weil sie genau die Nutzerbeschwerde misst. Die bisherige F/P/L/O-Lesung bleibt informativ.

### 8.2 Drei Nachweise, kostenfrei bis auf den letzten

1. **Blockadekorpus (kostenlos).** 30 bis 40 gespeicherte Ausgangspunkte aus vorhandenen Originalen (A0-, B-, K-Läufe, User25/26), je mit Originalantwort und dem tatsächlichen nächsten Spielerzug. Dazu gehören: nicht angreifbare erzählte Gegner, nicht ansprechbare Personen, verworfene Ankunft, Jagdort, Brüterin, Gildenhalle, Questtasche, Extractor-JSON-Fehler und Leiche. Kriterium: Der nächste Zug ist ausführbar, der Zustand nach Reload ist gleich. A0 wird zuerst gemessen.
2. **Schutzkorpus (kostenlos).** Die bestehenden P-Schutztests (Handel, Geld, Besitz, Kampf, Quest, Überreach, Spielerhoheit) bleiben unverändert grün. Ich schätze, dass das die Mehrheit der 4.299 Tests ist; Phase 0 bestimmt die genaue Zahl.
3. **Ein natürlicher Vergleich (bezahlt, ≈ 1 USD).** Vier Seedpaare A0/D auf derselben Route (`z-ai/glm-5.3-flash`), 80 Eingaben, dieselbe Anleitung, abwechselnde Armfolge. Dazu **ein persönlicher Nutzertest** auf D. Gezählt werden die Kennzahlen aus §8.1 nach vorher gehashtem Plan.

### 8.3 Entscheidungsregel, vorab bindend

- **Annahme von D:** Blockadekorpus ≥ 80 % ausführbar (A0-Wert als Vergleich), Schutzkorpus 100 %, natürlich Blockaden ≤ 50 % von A0, kein Kampagnenabbruch, keine neue P-Verletzung, persönlicher Test ohne Kette > 3.
- **Höchstens zwei Korrekturrunden** zwischen Messung und Entscheidung, jede nur für Kennzahlverfehlungen, die in mindestens **zwei unabhängigen Läufen** auftreten. Einzelbeobachtungen werden notiert, aber nicht gepatcht.
- **Verfehlt D nach zwei Runden die Annahme**, bleibt A0 regulär, und die offenen Fragen gehen an den Nutzer. Es gibt keinen dritten Kandidaten ohne neue Nutzerentscheidung.

### 8.4 Testpolitik

Tests werden nach Schicht klassifiziert. **P-Tests bleiben unverändert.** N-Tests, die eine Ablehnung festschreiben (z. B. „Hund am falschen Unterort wird verworfen“), werden **gelöscht oder in Übernahmetests umgeschrieben**. Abweichungen in den Replaykorpora werden für N **je Kategorie** freigegeben, nicht je Fall. Für P bleibt die Einzelbindung. Ohne diese Regel erzeugt der Rückbau Hunderte Einzelfreigaben und damit genau die Schleife, die beendet werden soll.

---

## 9 · Realistische Endbedingung der Entwicklung

Avereth gilt als **architektonisch fertig für die Beta**, wenn auf dem tatsächlich gespielten günstigen Modell gilt:

1. In 80-Eingaben-Kampagnen und im persönlichen Spiel sind **≥ 90 % der Eingaben ohne Blockade**.
2. **Keine Kette ist länger als 3 Eingaben.** Jede Blockade lässt sich mit einem Swipe oder einer zusätzlichen Nachricht lösen.
3. Es gibt **keinen produktbedingten Kampagnenabbruch**.
4. **P-Fehler** (Geld, Besitz, Kampf, XP, Quest, Spielerhoheit) sind praktisch null und werden einzeln behandelt.
5. Save, Reload, Swipe und Regenerate funktionieren innerhalb des Builds.

Danach wird die Architektur eingefroren. Ein Patch braucht entweder eine **P-Verletzung** oder eine **Blockade, die in mindestens zwei unabhängigen Kampagnen wiederkehrt**. N-Ungenauigkeiten werden protokolliert und gesammelt betrachtet, aber nicht einzeln korrigiert. **Neue Ablehnungsregeln für N-Folgen sind ausgeschlossen.** Wer eine neue Ablehnung vorschlägt, muss belegen, dass sie eine P-Größe schützt, und ihren Einrastpunkt angeben.

Fehlerfreiheit ist ausdrücklich kein Ziel. Doppelte Nebenfiguren, ungenaue Unterorte und gelegentlich ein Swipe gehören zum akzeptierten Rest.

---

## 10 · Entwicklungsplan

Basis ist A0 `851f6278` auf einem neuen Experimentbranch, z. B. `experiment/288-offene-welt`. Alles läuft über ein Schalterpaar `worldMode: 'strict' | 'open'`, bis die Annahme entschieden ist. A0 und K3 bleiben unverändert.

| Phase | Inhalt | Ergebnis / Abnahme | Betroffene Pfade |
|---|---|---|---|
| **0 · Vorbereitung** (kostenlos) | Alle 38 Deltatypen und alle `reject`-Gründe in P oder N einordnen; Testsuite nach P/N klassifizieren; Blockadekorpus aus Originalen bauen; A0 darauf messen | Klassifikationstabelle, Korpus mit A0-Wert, Liste der zu löschenden oder umzuschreibenden Tests | `world.js`, `firewall.js`, `deltas.json`, `tests/` |
| **1 · N-Übernahme** | Neuer Übernahmepfad für N ohne Belegprüfung; Einrasten statt Ablehnen; keine Kaskaden | Korpusfälle „Gegner/Person/Brüterin/Jagdort/Gilde“ ausführbar; P-Tests grün | `world.js` (Teilung), `firewall.js`, `scene_handles.js`, `guild.js` (Niederlassung) |
| **2 · Vorab buchen** | Ankunft der gewählten Reise beim Autorisieren; Begegnungs-, Such- und Questobjekt-Ergebnis vorab; Belegungsliste an den Erzähler | Korpusfälle „verworfene Ankunft, Questtasche, Jagd“ ausführbar; PULSE-Halt-Tests grün | `movement.js`, `pulse.js`, `commands.js` (Suche), `objectives.js`, `context.js` |
| **3 · Materialisieren bei Bedarf** | `new_ref` im Planner; Wortvorkommensprüfung in den letzten zwei Antworten; Anlegen im Spielerzug | Korpusfälle mit ausgelassener Extraktion ausführbar; Swipe- und Reload-Test für Anlageereignisse | `planner.js`, `interpret.js`, `commands.js`, `catalog.js`, `revisions.js` |
| **4 · Extractorvertrag** | JSON-Zeilen, ~12 Typen, zeilenweise Teilübernahme; zweite Reparaturrunde entfernen; Vertragsversion neu vergeben | Korpusfall „Extractor-JSON“ ohne Abbruch; Prompt deutlich kürzer | `extract.js`, `deltas.json`, `delta.js`, `validate.js`, `runtime.js` (`applyExtraction`) |
| **5 · Geografie** | Population an Region/Wildnis; Ortsauflösung nach §5.7 | Jagdort- und Brett-Ortsklasse im Korpus gelöst | `place_book.js`, `place_refs.js`, `population.js`, `guild.js` (Brett) |
| **6 · Überreach sichtbar** | Hinweis unter der Antwort mit Swipe; optional einmalige Neuerzeugung | Host-Probe im isolierten ST | `hud.js`, `display.js`, `runtime.js` |
| **7 · Rückbau** | Tote Heuristiken und ihre Tests entfernen; Kanon §§1–2 durch eine kurze P/N-Tabelle ersetzen, ältere Einzelregeln ins Archiv | Release grün, Codeumfang gemessen | `narration_evidence.js`, `run9_evidence.js`, Teile von `world.js`, `02_DESIGN_KANON.md` (nach Nutzerentscheidung) |
| **8 · Abnahme** | §8.2 Nachweis 3 und persönlicher Test; Entscheidung nach §8.3 | Annahme oder Rückfall auf A0 | – |

Die Reihenfolge ist so gewählt, dass jede Phase für sich messbaren Nutzen am Korpus bringt. Phasen 1 bis 3 lösen den größten Teil der Nutzerbeschwerden. Reicht das Kontingent nicht für alles, haben 0, 1, 2 und 3 Vorrang.

### Risiken

| Risiko | Gegenmaßnahme |
|---|---|
| Erzähler überflutet Szenen mit Gegnern | Begegnungsbudget je Region und Rang deckelt Anzahl und Werte; Werte stammen immer aus dem Katalog |
| Falsche Identitätszusammenführung (zwei Schreiber) | Im Zweifel neu anlegen; Dubletten sind N-Fehler und tolerierbar |
| Erzähler versetzt den PC ohne Spielerentscheidung | P-Regel bleibt: kein Ortswechsel ohne eigenen Schritt → Überreach-Hinweis |
| Vorab gebuchte Ankunft, aber die Prosa erzählt einen Halt | PULSE-Halt ist vorab entschieden; ein frei erzählter Halt ohne PULSE wird als Ankunft am Ziel behandelt (Spielfluss vor Exaktheit, Kanon §1 .265) |
| Materialisieren nimmt ein nur erwähntes, abwesendes Subjekt an | Prüfung „am aktuellen Ort in den letzten zwei Antworten“; Fehlgriff ist N und kostet höchstens eine Begegnung |
| Großer Testumbau verdeckt echte P-Regressionen | P-Tests werden zuerst klassifiziert und dürfen sich nicht ändern |
| Rückbau wird wieder zur offenen Schleife | Entscheidungsregel §8.3, höchstens zwei Korrekturrunden, Patchschwelle §9 |
| Kanonkonflikte (.181, .190, .245, .286 Bewegungsregeln) | Kanonänderung erst nach Nutzerentscheidung; bis dahin nur im Experimentmodus `open` |

---

## 11 · Offene Entscheidungen für den Nutzer

1. **Grundsatz:** Soll für gewöhnliche Weltfolgen künftig die Übernahme vermutet werden (P/N-Trennung)? Wenn ja, wird das als verbindlicher Kanongrundsatz aufgenommen, der neuen N-Ablehnungen vorgeht.
2. **Reise:** Darf die Ankunft einer gewählten gewöhnlichen Reise bereits vor der Erzählung gebucht werden, außer bei PULSE-Halt, Hindernis und Dungeon?
3. **Überreach:** Nur Hinweis mit Swipe, oder zusätzlich eine optionale automatische Neuerzeugung (ein zusätzlicher Aufruf)?
4. **Geografie:** Dürfen Jagd und Population an der Region statt am exakten Ort hängen?
5. **Testpolitik:** Sollen N-Ablehnungstests gelöscht bzw. umgeschrieben und Replayabweichungen für N kategorieweise freigegeben werden?
6. **Endbedingung und Abbruchregel** nach §8.3 und §9 bestätigen, insbesondere „höchstens zwei Korrekturrunden“ und „Patch nur bei P-Verletzung oder wiederkehrender Blockade“.
7. **Budget** für den einen natürlichen Vergleich (≈ 1 USD) und den persönlichen Test.

Die Implementierung beginnt erst nach diesen Entscheidungen und einer gesonderten Freigabe.


---

## 12 · Vertiefung: dauerhaftes Weltgedächtnis und Rückbau der Kleingeografie

**Abschließende Architekturplanung vom 8. Dezember 2026 (Claude).** Keine Produktänderung, keine Versionsvergabe, keine Provideraufrufe, keine Kanonänderung. Geprüfte Remote-Stände vor dem Schreiben: `main` `99020a98`, regulärer Entwicklungsbranch `experiment/211-openrouter-helper-single-runner` `851f6278`, K-Branch `experiment/287-codex-ab-control-optimisation` `ac67d8aa`, B3 `e4215721` unverändert. Alle Codeangaben beruhen auf eigener statischer Lektüre von `851f6278`. Mengenangaben zum Rückbau sind Schätzungen; Phase 0 misst sie.

Grundlage ist die am 8. Dezember 2026 als verbindliche Entwicklungsrichtung aufgenommene Nutzerentscheidung [ENT-409/410](../02_DESIGN_KANON.md#neue-architekturrichtung--mechanik-und-weltgedächtnis). Dieser Abschnitt beantwortet die dort als **[OFFEN · Fachplanung]** genannten Punkte: Reise- und Haltpfad, Populations- und Lebensraummodell, Wiederherstellung fehlender Entitäten, Umfang des festen Weltbestands, Extractorformat, konkrete Rückbauten, Abnahmekennzahlen und Testpolitik. Die Schutzabgrenzung des Kanons (Kampfreichweite, Zustimmung, Besitz, verbindliche Abreden, Questidentität, Dungeonstruktur, Save, Fold und Revision; ein NPC-Blick löst keine Ortsbewegung aus) gilt unverändert.

### 12.0 · Ergebnis in einem Absatz

Die neue Nutzerentscheidung macht die Architektur nicht nur toleranter, sondern **deutlich kleiner**. Wenn gewöhnliche Unterorte keine mechanische Identität mehr brauchen, entfallen mit ihnen die fachlichen Verantwortungen, die bisher die meisten Weltablehnungen erzeugt haben:

- lokale Ankünfte und Ankunftsnachweise;
- Unterort- und Elternketten;
- Populationszugehörigkeit über exakte Ortsketten;
- Positions-, Cluster- und Wahrnehmungsbuchung außerhalb des Kampfes;
- Räume in gewöhnlichen Gebäuden;
- die Satzheuristiken, die all das belegen sollten.

Übrig bleibt ein **flaches Weltmodell mit drei Ebenen**:

- **Gerüst:** Reich, Gebiet, Siedlung, Weg.
- **Dauerhafter Ort:** benannt oder mit Funktion.
- **Szene:** reine Narration ohne ID.

Dazu kommen **Personen mit dauerhafter Heimat** und **Jagd über Gebiete statt Orte**. Reise ist eine Standardbuchung, die nur durch eine gemeldete Unterbrechung abgeändert wird. Fehlende Weltfolgen werden im nächsten Spielerzug über das Urteil des Planners plus eine einfache Identitätsprüfung hergestellt. Ein größerer fester Weltbestand ist technisch ohne größeren Prompt möglich, wenn er als unveränderlicher Atlas neben dem Spielstand liegt statt im Startereignis. Ich empfehle das hybride Weltmodell C, aber in einer schlanken Form, die zunächst nur das Gerüst festlegt.

### 12.1 · Bewertung der ergänzenden Nutzerentscheidungen

| Entscheidung | Bewertung | Architekturfolge |
|---|---|---|
| Gewöhnliche Unterorte werden nicht mechanisch verwaltet | **Wichtigste Vereinfachung des ganzen Projekts.** Die Verlustklassen Jagdort-Einschluss, Brett-Ortsidentität, verworfene Ankunft und Präsenz am falschen Unterort gehen direkt auf diese Verantwortung zurück. | Interior-, Unterort- und Raumorte außerhalb echter Dungeons, `arrive`, `position`, `aware`, `passage`, `area` und die Populationsketten entfallen (§12.10). |
| Dauerhafte, erneut besuchbare Orte | Notwendig und mit dem bestehenden Ortsbuch gut lösbar. Das Ortsbuch trennt bereits Existenz, Wissen, Katalog und Erreichbarkeit (`place_book.js`). | Ortsbuch bleibt, wird flach (§12.5). |
| Wiedererkennbare NPCs mit Identität, Zugehörigkeit, Eigenschaften und Erinnerungen | Richtig priorisiert. Heute fehlt ein eigenes Zugehörigkeitsmerkmal: `knownAt` (`catalog.js` L57) nutzt `entity.at`, also den Ort, an dem Alaric die Person zuletzt verlassen hat. Damit sind Zugehörigkeit und letzte Sichtung vermischt, und Unterorte zerstreuen die Personen eines Hauses. | Neues Feld `home` (dauerhaft) getrennt von der Anwesenheit (§12.4). |
| Freie Narration, hohe Erfolgsquote, Fortsetzbarkeit | stimmt mit Richtung D überein | unverändert |
| Spielzeit bleibt gespeichert | richtig; die Zeit hängt an Handlung und Reise, nicht an Unterorten | Zeit pro Handlungstyp und Reisekante (§12.6) |

### 12.2 · Bewertung der GPT-Gegenprüfung

| GPT-Einwand | Urteil | Änderung gegenüber §5 |
|---|---|---|
| Endgültig vorab gebuchte Ankunft schränkt Begegnungen, Unterbrechungen und NPC-Initiative ein | **Berechtigt.** | Die Ankunft ist jetzt ein *Standardergebnis*, das eine gemeldete Unterbrechung (`halt`) abändern kann. Ohne Meldung oder bei Extractorausfall gilt die Ankunft (§12.6). |
| Offene Weltfolgen können indirekt geschützte Folgen ermöglichen | **Berechtigt.** Die Trennung der Schreibzugriffe genügt nicht. | Neue, einfache Grenzregel „Gelegenheit ja, Buchung nein; Werte nur aus der Engine“ (§12.3.2). |
| Wortvorkommen in den letzten zwei Antworten ist kein Anwesenheitsnachweis | **Berechtigt.** | Die Anwesenheit beurteilt der Planner im ohnehin laufenden Aufruf. Die Engine prüft nur Identität, Tod und Heimat (§12.8). |
| Zwölf Deltatypen sind kein Ziel | **Einverstanden.** Die P-Eingänge (Angebote, Gebote, Geldgeschenke, Questmeldungen, Party) bleiben vollständig. | Etwa 31 Zeilentypen statt 38; der Rückbau betrifft vor allem Felder und Ortsmeldungen (§12.9). |
| Experimentbranch statt dauerhafter Strict/Open-Schalter | **Einverstanden.** Ein paralleler Modus verdoppelt Test- und Promptfläche und hält gerade die Verantwortungen am Leben, die entfallen sollen. | Eigener Branch, A0 als fester Vergleichsstand (§12.12). |
| Zielwerte 95 % / 99 % | Im Grundsatz übernehmbar, aber nur auf **gezielten Ausschnitten mit klarer Zähldefinition**. Auf langen Zufallsläufen schwanken die Werte je Lauf um 40 Prozentpunkte (§1.1) und sind als Abnahmeschwelle ungeeignet. | Definitionen und Nenner in §12.13 |
| P-Fehler bei Preiswille und Zahlungsempfänger nicht verdecken | **Berechtigt und vorrangig.** | Eigene Phase 1 vor jedem Rückbau (§12.12) |

### 12.3 · Empfehlung zur Weltarchitektur

#### 12.3.1 · Schichten

| Schicht | Inhalt | Wer schreibt | Regel |
|---|---|---|---|
| **P · geschützter Kern** | Geld, Besitz, Kampf/HP/XP/Beute, Skills, Questannahme/-zählung/-abgabe, Mitgliedschaft, Dungeonstruktur, Zeit, Spielerhoheit, Zustimmung | nur Engine nach Spieleraktion bzw. Engineentscheidung | unverändert streng |
| **D · dauerhaftes Weltgedächtnis** | Identität von Orten und Personen, Heimat, Rolle, gelerntes Wissen, Erinnerungen, Verpflichtungen (`thread`) | Engine aus Extractorzeilen | anlegen und ergänzen ja; ersetzen nein |
| **V · veränderlicher Weltzustand** | Haltung, Tätigkeit, Zustand, Beschreibung eines Ortes, aktuelle Anwesenheit | Engine aus Extractorzeilen | die jüngste Erzählung gilt |
| **S · Szene** | Tische, Treppen, Felsen, Tierbauten, Jagdstellen, Wegbiegungen, Positionen | nur Narration | nicht gebucht |

Gegenüber §5.1 ist neu, dass die alte N-Schicht in D und V geteilt wird. Das beantwortet die Anforderung, dass Identitäten nicht überschrieben werden dürfen, ohne neue Belegprüfung (§12.4.3).

#### 12.3.2 · Die einfache Grenze gegen indirekte P-Wirkung

Vier Regeln genügen. Keine davon verlangt eine sprachliche Prüfung der Narration.

1. **Gelegenheit ja, Buchung nein.** Eine offene Weltfolge kann eine Handlungsmöglichkeit schaffen, also ein Ziel, einen Gesprächspartner oder einen Gegenstand am Boden. Gebucht wird erst über eine eigene Spieleraktion, und die prüft ihre eigenen Voraussetzungen am Zustand: Zustimmung, Preis, Besitz, Rang, Questbindung.
2. **Werte nur aus der Engine.** Eine Kreatur aus Erzählung oder Herstellung erhält Stufe, Werte und Beutetabelle aus dem Gebiet und dem Monsterkatalog, nie aus der Prosa. Ein erzählter Gegenstand ist wertlos oder gewöhnlich, sofern er nicht eindeutig einem Katalogeintrag entspricht. Ausrüstung ab E behält ihr Engineprofil. Damit bringt eine fälschlich erzeugte Kreatur nur, was eine reguläre Zufallsbegegnung bringen würde. Ein dupliziertes gewöhnliches Objekt ist bedeutungslos.
3. **Questwert nur über reservierte Identität.** Questobjekte und Jagdziele zählen nur über die von der Engine reservierte Objekt-ID (K0) bzw. Art, Stufenfenster und Gebiet (§12.7). Ein gleichnamiges Duplikat erfüllt nichts.
4. **Vertrag und Zahlung nur an eine bestimmte Person.** Der Planner wählt die Personen-ID aus dem Katalog. Ist sie mehrdeutig, folgt eine Rückfrage statt einer Vermutung. Der Empfänger wird über die eigenen Rollen- und Erscheinungswörter der Person bestimmt (K1 `personWords`). Preiswille und Preisgrenzen bleiben wie im Kanon. Eine irrtümlich anwesende Person kann daher bestenfalls angesprochen werden. Bezahlt man sie, ist das eine bewusste Spielerentscheidung über einen erzählten Gesprächspartner und keine ungewählte Buchung.

Die nachgewiesenen P-Fehler (Brotkauf ohne ausreichende Kaufentscheidung, falsches Gildenentgelt) betreffen Regel 4 und den Handelspfad. Sie werden in Phase 1 **vor** jeder Lockerung behoben und bleiben im Schutzkorpus.

#### 12.3.3 · Weltmodell A / B / C

| Kriterium | A · dynamisch | B · großer fester Bestand | C · festes Gerüst + dynamische Ausgestaltung |
|---|---|---|---|
| Wiedererkennbarkeit in der Kampagne | gut, wenn das Weltgedächtnis zuverlässig speichert | sehr gut | sehr gut |
| … zwischen Kampagnen | keine | sehr gut | gut für das Gerüst, Lokales neu |
| Geografische Kontinuität | schwach: Lagebeziehungen entstehen zufällig | stark | stark auf Gerüstebene |
| Freiheit des Narrators | maximal | eingeschränkt durch Vorgaben | hoch innerhalb des Gerüsts |
| Organischer Wissenserwerb | natürlich | gut: bekannte Welt wird entdeckt | gut |
| Welterkundung | ohne Ziel | sehr gut | sehr gut |
| Reisen | Reisezeiten geschätzt, inkonsistent | konsistent | konsistent |
| Gilden- und Questgenerierung | Brett erfindet Orte, Quelle der Ortsidentitätsfehler | Brett wählt aus Bestand | Brett wählt Gebiete und Siedlungen aus dem Gerüst und erfindet nur lokale Stellen |
| Jagd und Begegnungen | Populationen müssen erzählt werden | Populationen je Gebiet vorab | Populationen je Gebiet vorab |
| Promptumfang | klein | klein, nur bei gestufter Auswahl | klein, nur bei gestufter Auswahl |
| Spielstandgröße | wächst mit dem Spiel | heute: wächst mit dem Bestand (Startereignis) | wie B; mit Atlas-Overlay klein |
| Fold/Laden | schnell | heute: proportional zum Bestand | mit Overlay unabhängig vom Bestand |
| Wartbarkeit | einfach | Inhaltspflege nötig | moderat |
| Redaktioneller Aufwand | keiner | hoch (Hunderte Orte mit Lore) | mittel (Gerüst, Gebiete, Wege, Populationen) |
| Günstige Modelle | müssen viel erfinden und melden | müssen IDs aus Listen wählen | wählen wenige Gerüst-IDs, melden nur Lokales |

**Empfehlung: C, schlank begonnen.** Das feste Gerüst trägt genau die Informationen, die der Engine heute fehlen und deren Ersatz durch Erzählung Fehler erzeugt hat: Gebiete mit Gefahrenstufe und Populationen, Siedlungen und Wege mit Reisezeit, Dungeons. Lokale dauerhafte Orte (Tavernen, Läden, Hütten, Questorte) und alle NPCs entstehen weiter in der Narration. Gegen B spricht der redaktionelle Aufwand und dass gerade die lokale Ebene vom Erzähler am glaubwürdigsten gestaltet wird. Gegen A spricht, dass Jagd, Reise und Brett ein Gerüst brauchen, das heute zufällig aus Brettantworten entsteht.

Der aktuelle feste Bestand ist klein: `content/lore.json` hat 8 Siedlungen, 6 Fraktionen bzw. Reiche und 3 Dungeons. Dazu kommt `lorebook/Avereth_World_Lore_v0.15.json` als SillyTavern-Weltinfo für erzählerische Lore. Für den Umbau genügt zunächst eine **Gebietsebene**: je Siedlung ein Umland und wenige benannte Landschaften je Reich, mit Gefahrenfenster und Populationen. Das ist eine kleine Inhaltsergänzung und keine Weltausarbeitung. Eine umfangreiche Erweiterung ist ein späterer, getrennter Inhaltsauftrag (§12.11).

### 12.4 · Dauerhaftes Weltgedächtnis und Wiederverwendung etablierter NPCs

#### 12.4.1 · Die fünf Aspekte einer Person

| Aspekt | Speicherung | Quelle | Änderung |
|---|---|---|---|
| 1 · Identität | `entities[id]`: Name, Art, Rolle, Merkmale (heute vorhanden) | Extractorzeile `person` | Ergänzen (Name erfahren, Rolle präzisiert). Ersetzen nie. |
| 2 · Zugehörigkeit | **neu: `home`**, ein dauerhafter Ort oder eine Siedlung | beim Anlegen: der dauerhafte Ort, an dem die Person mit ortsgebundener Rolle auftritt (Wirt, Händler, Schreiber, Bewohner). Reisende und Begleiter ohne `home` oder mit ihrer Siedlung | nur durch ausdrückliche Zeile (`person … home:`), wenn das bisherige `home` leer ist oder die Erzählung einen Umzug bzw. Stellenwechsel nennt; Tod beendet die Zugehörigkeit |
| 3 · Eigenschaften, Beziehungen, Erinnerungen | vorhanden: `knowledge.js`, `living.js`, gemeinsame Geschichte, Namenswissen | `fact`, `learn`, `attitude`, `memory` | Erinnerungen und Wissen wachsen nur (append-only), Haltung gilt jeweils jüngste |
| 4 · Anwesenheit | `scene.present` (vorhanden) | `person … here`, `gone`; Herstellung bei Ansprache (§12.8) | je Szene; beim Ortswechsel des PC neu |
| 5 · Verhalten | Narration; vorhandene NPC-Autonomie (`living.js`, PULSE) | – | keine Tagesablaufsimulation |

`entity.at` bleibt als „zuletzt gesehen“ bestehen und wird nur noch für Hinweise genutzt. Bei Personen, die vor dem Umbau angelegt wurden, gibt es keine Migration; neue Kampagnen starten mit `home`.

#### 12.4.2 · Rückkehr: wie die Engine die Etablierten in den Kontext bringt

Die bestehenden Bausteine reichen. Sie werden nur auf `home` umgestellt:

- **Bei der Ankunft** an einem dauerhaften Ort wird das vorhandene Verzeichnis `npc_arrival` (≤ 2 Karten, 450 Token; `context.js` L1092: „people known there … present only if the story shows them“) zur Liste **„PEOPLE OF <Ort>“**. Sie enthält bis zu 4 Kurzzeilen (ID, Name, Rolle, eine prägende Erinnerung) aus `home == Ort`, geordnet nach gemeinsamer Geschichte und letzter Begegnung. Dazu kommt eine volle Karte für die angesprochene Person.
- **Auf Siedlungsebene** (auf der Straße, am Markt) gibt es keine Liste. Personen werden über ihren Namen gefunden, und das Verzeichnis `named` der bisher genannten Abwesenden bleibt.
- **Der Extractor** erhält dieselbe Liste mit IDs. Er kann „the innkeeper“ dadurch auf Hal abbilden, statt eine neue Person anzulegen.
- **Erzählerregel**, eine Zeile: „People of this place are the ones listed; reuse them. Whether they are here now is yours to tell.“

So entscheidet der Erzähler die Anwesenheit frei, die Identität aber nicht neu.

#### 12.4.3 · Identität nicht ersetzen, ohne Belegprüfung

- Meldet der Extractor eine neue Person mit derselben Rolle am selben Ort wie eine lebende etablierte Person, gilt: **ohne eigenen Namen** wird die Meldung an die Etablierte gebunden; **mit anderem Namen** entsteht eine zweite Person (ein zweiter Schankknecht ist plausibel). Die Etablierte bleibt mit ihrem `home` bestehen. Ein Ersetzen ist strukturell unmöglich, weil es dafür keinen Schreibweg gibt.
- Tod, Umzug und Stellenwechsel erfordern ausdrückliche Zeilen (`dead`, `person … home`). Mehr braucht es nicht.

#### 12.4.4 · Dauerhafte Tatsachen und veränderliche Narration

| Klasse | Beispiele | Regel |
|---|---|---|
| Dauerhaft (D) | Identität, Heimat, gelerntes Wissen, Erinnerungen, Verpflichtungen, Ortsexistenz und -funktion | anlegen, ergänzen, nie stillschweigend überschreiben; Widerspruch → neue Tatsache mit Zeit, ältere bleibt Geschichte |
| Veränderlich (V) | Haltung, Tätigkeit, Zustand, Ortsbeschreibung, offene NPC-Preise ohne Buchung | jüngste gilt |
| Anwesenheit | wer ist jetzt hier | je Szene |
| Erzähldetail (S) | Möbel, Licht, Position, Kleidung im Moment | nicht gespeichert |
| Geschützt (P) | Geld, Besitz, Quests usw. | nur Engine |

Alles läuft weiter über Ereignisse im bestehenden Log; es entsteht keine zweite Datenbank. Die Unterscheidung steckt im **Zeilentyp** des Extractors und nicht in einer Textanalyse: `fact` und `memory` sind D, `attitude` ist V, `here` und `gone` sind Anwesenheit.

### 12.5 · Vereinfachte Orts- und Szenenstruktur

#### 12.5.1 · Das flache Ortsmodell

| Ebene | Arten | Elternteil | Herkunft |
|---|---|---|---|
| Gerüst | Reich · Gebiet (Umland, benannte Landschaft, Gewässer, Gebirge) · Siedlung | Reich oder nichts | Inhalt (Atlas); benannte Landschaften auch aus Narration |
| Dauerhafter Ort | Lokal (Taverne, Laden, Schmiede, Halle, Tempel, Haus) · Landmarke · Questort · Dungeon | **genau eine** Siedlung oder **genau ein** Gebiet | Narration (`place`), Brett, Inhalt |
| Dungeonabschnitt | Etage, Raum | Dungeon | Engine-Generator |

Es gibt keine weitere Schachtelung. Ein Lokal liegt nicht in einem Stadtteil und hat keine Räume. Ein Gebiet liegt in einem Reich, nicht in einem anderen Gebiet.

**Die Regel für Spieler und Modell, ein Satz:** *Was einen Namen hat oder wohin man zurückkehren will (ein Lokal, ein Händler, eine Halle, eine besondere Hütte, eine Landmarke, ein Questort, ein Dungeon), ist ein Ort. Alles andere ist Szene.*

Die Engine klassifiziert keine Beschreibungen. Der Extractor meldet einen Ort nur in einem dieser Fälle: Die Antwort führt ihn mit Namen oder Funktion ein, Alaric betritt ihn, oder er erfährt von ihm. Was gemeldet wird, wird angelegt. Ein unnötig angelegter Ort (etwa „die alte Eiche“) schadet nicht: Er ist ein Name im Ortsbuch, dessen Verzeichnis nach Rang und Kappe auswählt.

#### 12.5.2 · Wo Alaric ist

`scene.at` ist immer ein Gerüstknoten, ein dauerhafter Ort, ein Dungeonabschnitt oder der vorhandene Straßenzustand „unterwegs nach X“ (.181). In der Taverne ist `at` die Taverne, auf dem Marktplatz die Siedlung, im Wald das Gebiet. Ob er am Tresen, im Hinterzimmer, am Bach oder hinter dem Felsen steht, weiß die Engine nicht und braucht es nicht zu wissen.

#### 12.5.3 · Wirklich notwendige Ausnahmen

| Fall | Brauchte bisher | Künftig |
|---|---|---|
| Dungeonetagen und -räume | Raumorte | **bleibt** (Engine, P) |
| Echte Hindernisse | `feature` an Unterorten, `passage` | Hindernis am dauerhaften Ort, auf einem Weg (PULSE) oder im Dungeon; nur Hindernisse mit Probe oder Schaden |
| Gemietetes Zimmer, Unterkunft | Interior-Ort, `LODGING_WORDS`, Teilbewegung D3 | **Status** am Lokal: `lodging {at: Taverne, bis}`. Schlafen dort ist eine Rast am Ort |
| Gesicherter Raum, Tresor, Questversteck | Unterort | Hindernis bzw. Verwahrung am Questort (reservierte Objekt-ID mit Hindernis, K0) |
| Ruinen, Höhlen, Türme ohne Dungeonstatus | Räume über `passage` | dauerhafter Ort mit erzähltem Inneren; soll es mechanisch erkundet werden, ist es ein echter Dungeon des Generators |
| Gildenhalle | `site` mit Tag `guild_hall` | dauerhafter Ort (Lokal) mit Funktion Gilde |

Weitere Ausnahmen habe ich nicht gefunden, die das Spiel tatsächlich braucht.

#### 12.5.4 · Weniger geografischer Modellkontext als heute

Heute zeigen Planner und Extractor das Ortsverzeichnis mit 24 Einträgen plus geschützten Einträgen, darunter Geschwister und Kinder des aktuellen Ortes. Dem Extractor wird zusätzlich **PLACE ANCESTRY** mit weiteren 24 Einträgen ausschließlich für Populationen gezeigt (`context_sources.js` L223–228, `catalog.js` L579 ff.). Dazu kommen `world_area`, `world_populations`, `features` sowie Positions- und Bandzeilen im Roster.

Nach dem Rückbau gilt:

- PLACE ANCESTRY entfällt ganz.
- Geschwister und Kinder entfallen mangels Unterorten.
- `world_populations` wird eine Zeile „HUNTING GROUND: <Gebiet> – wolves, boars (Stufe 2–4)“.
- Positionszeilen entfallen außerhalb des Kampfes.

Bei gleicher Kappe von 24 fallen mehr Plätze auf tatsächlich wiederbesuchbare Orte, und die Kappe könnte sogar sinken. Ich erwarte deshalb **weniger** geografischen Kontext als heute. Die genaue Messung liefert Phase 0 an denselben Ausgangszuständen.

### 12.6 · Reise, gewöhnliche Bewegung und Spielzeit

| Bewegungsart | Spielerseite | Engine | Extractor | Zeit |
|---|---|---|---|---|
| **Reise zwischen Gerüstknoten oder zu einem dauerhaften Ort einer anderen Siedlung bzw. eines anderen Gebiets** | GO mit Ziel (Planner/HUD) | Weg und Dauer; PULSE-Fenster wie heute beim Autorisieren; **Standardergebnis = Ankunft** | nur `halt`, wenn die Erzählung die Reise vor dem Ziel beendet | Reisedauer bzw. anteilig bei Halt |
| **Lokale Bewegung zu einem bekannten dauerhaften Ort derselben Siedlung bzw. desselben Gebiets** | GO lokal | Standardergebnis = Ankunft, kurze Pauschalzeit | nur `halt` | Pauschale (z. B. 10 min) |
| **Lokale Suche nach einem neuen Ort** („ich suche eine Taverne“) | Such- bzw. GO-Absicht ohne bekannte ID | keine Vorabbuchung | `place … alaric_here`: angenommen, wenn die Spieleraktion dieses Zuges Bewegung oder Suche in derselben Siedlung bzw. demselben Gebiet war | Pauschale |
| **Bewegung innerhalb eines Ortes oder Gebiets** (Tresen, Bach, Bau, Lichtung) | beliebig | **nichts** | nichts | Handlungszeit |
| **Tatsächliche Reiseunterbrechung** | – | PULSE-Halt vorab (unverändert) oder `halt` aus Erzählung → Zustand „unterwegs nach X“, Fortsetzung über vorhandene `travel_continuation` | `halt` | anteilig |
| **Freiwillige Begegnung unterwegs** | nächster Spielerzug („ich halte an“) | vom Halt aus normal | – | – |
| **Relevante Hindernisse** | – | nur Engine-bekannte (Weg gesperrt durch PULSE, Dungeontor, Gebühr, Kapazität) sperren | – | – |
| **Dungeonübergänge** | GO bzw. Abschnittsschritt | unverändert P (Tor, Abschnittsfolge, Kapazität) | – | – |

Die Ankunft ist damit **weder vorab endgültig noch nachträglich zu beweisen**. Erzählt der Narrator unterwegs eine Begegnung, die die Reise beendet, meldet der Extractor `halt`. Erzählt er sie im Vorbeigehen, gilt die Ankunft. Fällt die Extraktion ganz aus, gilt die Ankunft ebenfalls: Der Spieler hat sie gewählt, und eine Kette entsteht so nicht.

**Keine Teleportation:** Ohne eigene Bewegungsentscheidung wechselt der PC nie in eine andere Siedlung oder ein anderes Gebiet (Kanon: kein Ortswechsel ohne eigenen Schritt). Erzählt die Antwort trotzdem einen solchen Wechsel, wird er nicht gebucht, und der Überreach-Hinweis erscheint. Innerhalb einer Siedlung ist der Wechsel zwischen Straße und Lokal geringwertig. Er wird angenommen, wenn der Zug eine Bewegung oder Suche enthielt, sonst ignoriert, ohne Hinweis.

**Begleiter:** Partymitglieder reisen mit (Partymechanik). Andere NPCs erscheinen am Ziel über `person … here`.

**Was entfällt:**

- `arrive` mit `evidence`, `after`, `at`, `forced_by`, `with`, `open`, `realizes` und `step`;
- Endpunktprüfungen (Umfang statt Ziel, Tor statt Innen außerhalb von Dungeons, Ort auf dem Weg, neuer Ort im Umfang);
- Ankunftschronologie und `seq` für Orte;
- lokaler Szenenfokus (.277 R2-08) und Teilbewegung D3;
- `enter`/`leave` des PC;
- Zwischenorte als Orts-IDs;
- K0 `scene_effects` und die Schrittzuordnung.

Erhalten bleiben PULSE-Halt und Unterwegsereignis (.181/.278), Reisezeit, Dungeonregeln und die Spielerhoheit.

### 12.7 · Jagd, Populationen und Lebensräume

**Heutige Kopplung:**

- Populationen sind Eigenschaften einzelner Orte (`places[id].population`).
- Eine erzählte Kreatur muss im Extractor eine `population`-ID aus der Ortskette ihres Ereignisortes angeben (`population.js` `creatureContract`, Pflichtfeld außerhalb von Dungeons, sonst Reparaturanfrage bzw. Ablehnung).
- Jagdverträge zählen nur Kreaturen mit `population_at === q.hunt.at` (`guild.js` L311, L340).
- Das Brett ordnet den Jagdort über exakte Namen zu (`habitatPlace`).

Ein Wolf „an der Weidenbiegung“ statt „am Straßenrand“ fällt damit aus der Kette. Das ist die Klasse mit 16 + 23 Ablehnungen in K1-24046.

**Was Avereth tatsächlich braucht:**

1. Welche Arten in einem **Gebiet** vorkommen, mit Körperbau (`anchor`) und Stufenfenster; das bestimmt Gefahr, Werte und Beute.
2. Für einen Jagdvertrag: Art bzw. Körperbau, Anzahl, Stufenfenster, **Jagdgebiet**.
3. Für die Zählung: dass eine passende Kreatur **im Kampf** getötet wurde, während Alaric im Jagdgebiet war.

**Was nicht gebraucht wird:** konkrete Jagdstellen, Bauten, Unterorte, Elternketten, Populationszugehörigkeit als Modellfeld, Lebensphase als Pflichtfeld.

**Künftiger Ablauf:**

- **Gebiet als Lebensraum.** Jede Siedlung hat ein Umland-Gebiet, dazu kommen benannte Landschaften. Populationen stehen im Atlas oder entstehen beim ersten Brettauftrag für dieses Gebiet, wie heute über die Brettangaben, aber am Gebiet statt am erfundenen Ort.
- **Kreaturen** erhalten von der Engine `habitat = aktuelles Gebiet` (bzw. das Gebiet der aktuellen Siedlung oder des Ortes). Die Art meldet der Extractor (`creature species, count, desc`). Gehört die Art zum Gebiet, kommen die Werte aus dessen Fenster, sonst aus dem Gebietsfenster als unabhängige Kreatur. „young“ und Ähnliches ist eine optionale Angabe, Standard ist adult.
- **Jagd- und Suchhandlung** (vorhandenes `quarry`, vereinfacht): Der Wurf erfolgt vorab. Bei Erfolg erzeugt die Engine ein Tier der gesuchten Art mit ID und Werten im Gebiet oder eine Spur. Der Erzähler schildert Ort und Umstände frei.
- **Zählung:** Ein Kampftod einer Kreatur mit passender Art bzw. passendem Körperbau, Stufe im Fenster und `habitat` = Jagdgebiet nach Annahme des Vertrags zählt. Leichenfund, Fremdtötung und erzählter Tod außerhalb des Kampfes zählen nicht (unverändert).
- **Brett:** Der Jagdort eines Aushangs wird über den Namen auf ein **Gebiet** aufgelöst: exakt, Alias, sonst neues benanntes Gebiet im Reich der Halle. Damit entfallen die Brett-Ortsidentität (K3) und der doppelte Jagdort.

**Weiterhin notwendige mechanische Grenzen:** Rangfenster des Gebiets, Stufenfenster der Population, Gruppengrößen je Rang, Beutetabellen, XP nur aus dem Kampf, Zählung nur aus Kampftod, Zeit je Jagd (`huntOwed`, K1), kein Gratiswurf, keine Fundmeldung ohne Wurf.

**Was entfällt:**

- `creatureContract` mit Pflichtfeldern `population` und `life_stage` und der zugehörigen Reparaturrunde;
- `populationsAt`/`lineage` für Kreaturen;
- `population_at` als Ortskettenwert;
- `habitatPlace` über exakte Ortsnamen;
- K3 `attributeVariant`;
- PLACE ANCESTRY;
- die Ablehnungen `population` und `creature_continuity`;
- das `area`-Delta (das Gefahrenfenster kommt aus dem Gebiet);
- 13 der 18 Felder von `creature.new`.

### 12.8 · Allgemeine Wiederherstellung fehlender Weltfolgen

Es gibt drei Stufen. Keine braucht eine neue Sprachbeweisführung und keine einen regelmäßigen Zusatzaufruf.

**Stufe 1 · Zeilenweise Übernahme.** Ein Syntax- oder Referenzfehler kostet genau eine Zeile (§12.9).

**Stufe 2 · Wiederaufnahme bei vollständigem Ausfall.** Liefert der Extractor gar nichts Verwertbares, wird **dieselbe Extraktion einmal auf derselben Antwortrevision** wiederholt, mit einem kurzen **Notfallvertrag**, der nur `person`, `creature`, `object`, `place`, `halt` und `dead` abfragt. Das geschieht im Hintergrund, bevor der nächste Zug geplant wird. Bei 3.728 archivierten Extraktionen trat der vollständige Ausfall siebenmal auf. Die Zusatzkosten sind also vernachlässigbar. Scheitert auch das, gelten die Standardergebnisse (Ankunft, Zeit, vorab gebuchte Begegnung bzw. Suche). Unter der Antwort erscheint „Weltübernahme unvollständig · erneut übernehmen · Swipe“. **Der nächste Zug ist nie gesperrt**, auch der Status `world_not_applied` beendet nichts mehr.

**Stufe 3 · Herstellung im nächsten Spielerzug.**

1. Findet der Planner für das Ziel der Spieleraktion keine Katalog-ID, liefert er `unlisted: {kind: person|creature|object|place, name, here: true|false}`. Ob etwas hier und jetzt da ist, beurteilt **das Sprachmodell im ohnehin laufenden Planneraufruf**. Es kennt das Ende der letzten Antwort (`recentText`, heute 600 Zeichen; Vorschlag 1.000), also gerade die aktuelle Szene.
2. Die Engine prüft nur Zustand und Identität:

| Fall | Engine | Ergebnis |
|---|---|---|
| Name oder Rolle passt zu einer **bestehenden** Entität | diese verwenden | – |
| … sie ist tot | Ablehnung mit klarer Zeile | „X ist tot“ |
| … sie ist mit Heimat **hier** und lebt | anwesend setzen | Handlung läuft |
| … sie ist nachweislich anderswo (Party abwesend, eigene Reise) | Ablehnung | „X ist nicht hier“; Spieler entscheidet neu |
| … sie ist eine bekannte Person ohne Heimat hier, `here: true` | anwesend setzen | Handlung läuft |
| **Keine** bestehende Entität, `here: true`, und das Kopfnomen kommt in der letzten Antwort vor (Schutz gegen erfundene Ziele, kein Anwesenheitsbeweis) | anlegen: Kreatur mit Gebietswerten, Person, gewöhnlicher Gegenstand am Boden (ist am Ort ein reserviertes Questobjekt passender Art verwahrt, dann dieses), Ort im aktuellen Gebiet bzw. in der aktuellen Siedlung | Handlung läuft im selben Zug |
| `here: false` oder kein Vorkommen | Rückfrage | „Nicht in der Szene. Beschreibe genauer oder swipe die letzte Antwort.“ |

Das Herstellungsereignis hängt am Spielerzug. Es ist damit swipe-, edit- und reloadfest.

**Die vier Beispiele des Auftrags:**

- **Wolf vergessen, Spieler greift an:** Der Planner liefert `unlisted creature wolf here`, die Engine legt den Wolf mit Gebietswerten an, und der Kampf beginnt im selben Zug.
- **Händler eingeführt, Spieler spricht ihn an:** wird angelegt, das Gespräch läuft. Die Heimat ist das aktuelle Lokal.
- **Gegenstand beschrieben, Spieler hebt ihn auf:** wird angelegt, TAKE läuft. Ist es das reservierte Questobjekt dieses Ortes, gilt dessen ID.
- **Etablierte Person bei Rückkehr nicht verfügbar:** Heimat hier, lebt, also wird sie anwesend gesetzt.

**Grenzen:**

- Eine nur erwähnte entfernte Person beurteilt der Planner als `here: false`. Irrt er, entsteht ein Gespräch mit einer erzählten Person. Das ist ein V-Fehler, und der Erzähler kann ihn im nächsten Satz auflösen.
- Eine tote oder bereits existierende Person wird nie neu angelegt.
- Ein Leichenfund (`dead`) bleibt eine Leiche.

### 12.9 · Überarbeiteter Extractor- und Weltübernahmevertrag

#### 12.9.1 · Formatvergleich

| Format | Robustheit bei Teilfehlern | Für günstige Modelle | Typisierte Felder, Wiederverwendung des Parsers | Atomare P-Bündel |
|---|---|---|---|---|
| Heutiges JSON-Objekt, vereinfacht | ein Fehler = alles verloren | mittel | ja | ja |
| **JSON Lines (ein Objekt je Zeile)** | Fehler kostet eine Zeile | gut, kurze flache Objekte | ja | ja, ein Bündel = eine Zeile |
| Feste Textzeilen `TYPE \| a \| b` | sehr gut | sehr gut | neuer Parser, Quoting-Probleme bei Preisen und Listen | schwierig für Angebote mit Positionen |
| Freier Text plus Engine-Parsing | – | – | Rückfall in Satzheuristiken | nein |

**Empfehlung: JSON Lines.** Jede Zeile ist eine unabhängige Weltfolge. Was mechanisch zusammengehört, steht in **einer** Zeile: ein Angebot mit seinen Positionen, ein Questangebot mit Bedingungen, eine Geldübergabe mit ganzzahligem Betrag und eindeutiger Referenz (§13.2.3). Damit gilt die Anforderung „unabhängig getrennt, abhängig gemeinsam“ ohne Abhängigkeitslogik in der Engine. Zeilen, die auf eine in derselben Antwort neu eingeführte Person verweisen, nutzen deren `ref`; ist die Person-Zeile defekt, wird der Verweis auf eine neue namenlose Person der Szene eingerastet statt verworfen.

> *Historisch, nicht maßgeblich.* Für die Umsetzung gelten §13.7 und §13.2.3. Insbesondere wird eine Referenz für Zahlung, Handel, Zustimmung, Besitzübergabe oder Vertrag **nie** eingerastet; die Buchung bleibt offen (§13.2.1 Regel 4, §13.7.3).

#### 12.9.2 · Zeilentypen

| Heute (38) | Künftig | Begründung |
|---|---|---|
| `person.new`, `person.named`, `enter` | **`person`** (`id` oder `ref`, Name?, Rolle, Merkmale, `here`, `home`?) | eine Meldung für Auftreten, Benennung, Anwesenheit |
| `leave` | **`gone`** | Anwesenheit |
| `creature.new` (18 Felder) | **`creature`** (`ref`, Art, Anzahl, Beschreibung, `young`?) | Population, Ortsbindung, Bänder, Cluster entfallen (§12.7) |
| – (K0 `found_dead`) | **`dead`** (Person oder Kreatur außerhalb des Kampfes tot bzw. aufgefunden) | einfacher Lebenszustand, nie Killcredit |
| `object.new`, `object.move`, `object.mark` | **`object`**, **`object_moved`** (Markierung als Feld) | – |
| `place.reported`, (lokales) `arrive`, `dungeon` | **`place`** (Name, Art, `known: here\|told`, `alaric_here`?) · `dungeon` bleibt (Generator) | ein Weg für dauerhafte Orte |
| `arrive` (Reise) | **`halt`** (Reise vor dem Ziel beendet, Grund) | §12.6 |
| `time`, `fact`, `learn`, `attitude`, `memory`, `thread`, `intent`, `recover`, `party`, `hostile`, `overreach` | bleiben; Belegfelder außerhalb von P optional bzw. entfernt | – |
| `offer`, `bid`, `coin.gift`, `coerce`, `quest.offer`, `quest.detail`, `quest.progress`, `quest.ready`, `quest.close`, `listing.gone` | **bleiben unverändert** (P-Eingänge) | Handels- und Questschutz |
| `feature` | **vereinfacht**: nur Hindernis oder Gefahr mit Probe bzw. Schaden am aktuellen Ort | §12.5.3 |
| `position`, `aware`, `passage` (außer Dungeon), `area`, `guild.branch` | **entfallen** | Kleingeografie, Wahrnehmungsmengen, Gebiet aus Atlas, Halle als `place` |

Das ergibt 31 Zeilentypen statt 38. Wichtiger als die Zahl ist der Inhalt:

- Es gibt keine Reihenfolgenummern mehr für Orte und keine Besuchs- oder Schrittbindung.
- Belegfelder gibt es nur noch in P-Zeilen, und auch dort nur, wo der bestehende Handelspfad sie wirklich liest.
- Es gibt keine Pflichtfelder für Population und Lebensphase.

Die heutigen 22 KB Regeltext (`deltas.json` `rules`, 48 Regeln) verlieren alle Orts-, Ankunfts-, Reihenfolge-, Wahrnehmungs- und Populationsregeln. Ich schätze den Vertrag insgesamt auf deutlich unter die Hälfte von heute; Phase 0 misst das.

#### 12.9.3 · Weltübernahme

1. Jede Zeile wird **einzeln** geparst, geprüft und angewandt. P-Zeilen laufen durch die bestehenden P-Pfade.
2. **D- und V-Zeilen** werden angenommen. Geprüft wird nur die Struktur: Typ bekannt, Referenz auflösbar oder neu.
3. Bei einem Konflikt mit P-Struktur wird **eingerastet** (§5.4) statt abgelehnt.
4. **Keine abhängigen Ablehnungen** von N-Zeilen.
5. Ablehnungen gibt es nur noch für P (mit Begründung im Korrekturblock und im sichtbaren Hinweis).

### 12.10 · Übersicht der entbehrlichen und verbleibenden Mechanismen

Die Pfade beziehen sich auf `851f6278`, `avereth-engine/`. ✔ markiert die Entscheidung.

| Mechanismus (Pfad) | Erhalten | Vereinfachen | Entfernen | Ersetzen | Begründung |
|---|:-:|:-:|:-:|:-:|---|
| Eventlog, Fold, Revision, Speichern (`state.js`, `revisions.js`, `action_persistence.js`) | ✔ | | | | Kern |
| Kampf, Progression, Skills (`combat.js`, `combat_truth.js`, `group_combat.js`, `growth.js`, `skills.js`, …) | ✔ | | | | P |
| Handel, Zahlung, Besitz (`trade.js`, `native_pay.js`, `finance_evidence.js`, `ownership.js`, `items.js`) | ✔ | | | | P; Phase 1 korrigiert Preiswille und Empfänger |
| Gilde, Quests, Brett (`guild.js`, `objectives.js`, `delivery.js`) | ✔ | ✔ | | | Mitgliedschaft und Auszahlung P; Brett-Jagdort → Gebiet |
| Dungeon (`dungeon.js`, Räume, Etagen, Tor, Kapazität, `witnessedOccupants` K0) | ✔ | | | | P |
| PULSE-Halt und Unterwegsereignis (`pulse.js`) | ✔ | | | | Reiseunterbrechung |
| Planner, Spielerhoheit, Überreach (`planner.js`, `interpret.js`, `agency.js`) | ✔ | | | | + `unlisted` |
| Ortsbuch, vier Fragen (`place_book.js`) | ✔ | ✔ | | | Konzept bleibt; Auflösung nur in Siedlung bzw. Gebiet, keine Präfix- oder Teilregeln |
| Gestuftes Ortsverzeichnis (`catalog.js` `placeCandidates`, `shownPlaces`, `namedPlaces`) | ✔ | ✔ | | | eignet sich für große Welten; Geschwister- und Kindergruppen entfallen |
| Interior-Orte, Unterorte, Elternketten außerhalb des Gerüsts | | | ✔ | | Nutzerentscheidung |
| Räume gewöhnlicher Gebäude (`passage`, `rooms` ohne Dungeon) | | | ✔ | | wie oben |
| Unterkunft als Interior (`LODGING_WORDS`, `complexOf`, Teilbewegung D3; `world.js` L170 ff.) | | | | ✔ | Unterkunftsstatus am Lokal |
| `arrive` mit Endpunkt-, Umfang-, Tor- und Chronologieprüfung (`movement.js`, `world.js` `passage`-Ablehnungen, `opensEnd`, `refusedArrival`) | | | ✔ | ✔ | Standardergebnis + `halt` |
| Lokale GO-Schritte zu Mikroorten, Szenenfokus (.277 R2-08) | | | ✔ | | keine Mikroorte |
| Reisefortsetzung (`travel_continuation.js`, `travel_options.js`, `known_routes.js`) | ✔ | ✔ | | | „unterwegs nach X“ bleibt |
| Schrittzuordnung örtlicher Folgen (K0 `scene_effects`), B-Besuchsnummer | | | ✔ | | keine Unterorte, keine Besuche |
| Positionen, Cluster, Bänder außerhalb des Kampfes (`scene_handles.js`, `position`) | | ✔ | ✔ | | Kampfreichweiten bleiben im Kampfmodul |
| Wahrnehmungsmengen `aware`/`seeing`/`perceive`/`parted` (inkl. K1-Wahrnehmung, K1-Präsenzregel) | | | ✔ | | Schleichen nur als Spieleraktion gegen Anwesende (Engineprobe) |
| Populationen an Orten, `lineage`, `populationsAt`, `creatureContract` (`population.js`, `domain.js` `populationAt`) | | | | ✔ | Gebietspopulation |
| `habitatPlace` exakt, K3 `attributeVariant`, PLACE ANCESTRY | | | ✔ | | Gebietsauflösung |
| `area`-Delta, `world_area` aus Antworten | | | | ✔ | Gebietsfenster aus Atlas bzw. Brett |
| `quarry` (K0), `huntOwed`, `unreceived` (K1) | ✔ | ✔ | | | Vorabwurf im Gebiet |
| Reservierte Questobjekt-ID mit Verwahrung (K0) | ✔ | ✔ | | | Questwert nur über ID |
| Empfänger über eigene Personenwörter (K1 `personWords`) | ✔ | | | | P |
| Gildenniederlassung über Titelwort- und Satzprüfung, `guild.branch`, K2 `namingClauses` | | | ✔ | ✔ | Halle = dauerhafter Ort mit Funktion; Inhalt bestimmt Gildensiedlungen |
| Sprachliche Belegprüfungen für N (`narration_evidence.js`, `run9_evidence.js`, `narratedPresence`, Verneinungs- und Todesbefund) | | | ✔ | | F3; nur dort behalten, wo ein P-Pfad sie nachweislich liest |
| Abhängige Ablehnungen (`creature_continuity`, „dependent claims“) | | | ✔ | | F4 |
| N-Ablehnungen `place`, `area`, `elsewhere`, `npc_presence`, `scene_context`, `world_canon`, `identity_subject`, `object_identity` (außer Questobjekt), `entity_fact` | | | ✔ | ✔ | Einrasten |
| Namenswissen-Quellenmodell (.277/.279) | | ✔ | | | `learn` annehmen; keine Ablehnung, Anzeige bleibt |
| Leichenpfad K0 `found_dead` | | | | ✔ | Zeile `dead` |
| `entity.at` als Zugehörigkeit (`knownAt`) | | | | ✔ | `home`; `at` = zuletzt gesehen |
| Extractor-JSON-Objekt, zweite Reparatur, Recovery mit 6.000 Token (`extract.js`, `runtime.js` L1380 ff.) | | | | ✔ | JSON Lines + eine Wiederaufnahme mit Notfallvertrag |
| `world_not_applied` als Laufende | | | ✔ | | nie Blockade |
| Korrekturblock (`context.js` L1374) | ✔ | ✔ | | | nur noch P-Korrekturen |
| Startereignis mit allen Inhaltsorten (`engine.js` L75, `campaign.started.d.places`) | | | | ✔ | Atlas-Overlay (§12.11), Voraussetzung für einen großen Bestand |
| Strict/Open-Schalter | | | ✔ | | nicht einführen |
| Tests nach Patch- und Runnamen für N-Geografie (`tests/v4/*patch*`, `r281_*`, `r282_*`, `continuity211_*`, …, soweit Orts-, Ankunfts-, Populations- oder Belegablehnung) | | | ✔ | ✔ | sichern aufgegebene Restriktionen; durch Zielkorpus ersetzen |
| P-Tests (Handel, Geld, Kampf, Quest, Überreach, Dungeon, Save/Reload) | ✔ | | | | Schutzkorpus |
| Replaykorpora Batch und Modern als Einzelfreigabe | | ✔ | | ✔ | P-Fälle einzeln, N kategorieweise; neuer kleiner Zielkorpus |
| Kanon-Abschnitte .190 Bewegungsnachweis, .245, .277 Fokus, .286-Endprüfungen | | | | ✔ | nach Nutzerentscheidung durch die kurze P/D/V/S-Tabelle |

**Wegfallende fachliche Verantwortungen nach der Nutzerentscheidung:**

1. Die Engine muss nicht mehr wissen, wo innerhalb eines Ortes jemand steht.
2. Sie muss nicht mehr prüfen, ob eine Ankunft belegt ist.
3. Sie muss nicht mehr wissen, zu welcher Ortskette eine Kreatur gehört.
4. Sie muss nicht mehr prüfen, ob ein Satz eine Person wirklich zeigt.
5. Sie muss nicht mehr ordnen, in welcher Reihenfolge Orte einer Antwort betreten wurden.

Diese fünf Verantwortungen erzeugen heute den größten Teil der N-Ablehnungen.

### 12.11 · Spätere erhebliche Erweiterung des festen Weltbestands

**Was schon trägt:**

- Das Ortsbuch findet unbekannte Weltorte über ihren Namen, sobald Spieler oder Erzählung sie nennen (E1-B, `place_book.js`, `catalog.js` L135 ff.).
- Das Verzeichnis zeigt nur geschützte und nach Besuch bzw. Gruppe gereihte Einträge bis zur Kappe (`shownPlaces`).
- Schemata werden nicht an den Provider gesendet (`schema.js` L4), also wächst auch die Referenzliste `valid_places` nur lokal.
- Die SillyTavern-Weltinfo aktiviert Lore schon heute über Schlüsselwörter.

**Der Promptumfang ist damit bereits jetzt von der Weltgröße unabhängig.**

**Was für Hunderte bis Tausende Orte fehlt:**

1. **Atlas-Overlay statt Kopie.** Heute schreibt `seedPlaces` jeden Inhaltsort in das Startereignis (`engine.js` L75 → `campaign.started.d.places`). Spielstand, Fold und Laden wachsen damit linear mit dem Bestand. Stattdessen sollte ein **unveränderlicher, versionierter Atlas** zur Laufzeit aus `content/` geladen werden. Der Zustand speichert nur, was das Spiel verändert hat: Wissen, Besuch, Entdeckungen, Antwortorte. Der Fold liest Atlas plus Overlay. Ohne Save-Migrationspflicht vor der Beta ist das einfach. Die Atlasversion steht im Startereignis.
2. **Namensindex.** Eine Map vom normalisierten Namen bzw. Alias auf IDs, damit die Auflösung bei Tausenden Orten nicht jedes Mal alle Orte durchsucht. Die heutigen O(n)-Durchläufe in `placeCandidates` sind bis in die Tausende unkritisch; der Index ist eine einfache Ergänzung und kein Retrieval-System.
3. **Nachbarschaft.** Wege als Kanten mit Reisezeit (Graph) liefern „was liegt nahe“ für die Reise und eine kurze Zeile NEARBY (≤ 4 Nachbarn) für den Erzähler.
4. **Trennung von Mechanik und Lore.** Der Atlas enthält Name, Art, Elternteil, Kanten, Rang bzw. Gefahr, Populationen und eine Charakterzeile. Ausführliche Lore bleibt in der Weltinfo bzw. im Lorebook. So bleiben Atlas und Prompt klein.

**Eine neue Retrieval-Infrastruktur ist nicht nötig.** Das gestufte Verzeichnis, die Namensauflösung und die Weltinfo sind bereits ein relevanzgesteuertes Abrufsystem. Der redaktionelle Aufwand von B bzw. C ist der eigentliche Engpass, nicht die Technik.

### 12.12 · Aktualisierter Entwicklungsplan

**Basis:** reguläre .287 `851f6278` auf einem neuen Experimentbranch, z. B. `experiment/288-weltgedaechtnis`.

- **Feste Vergleichsstände:** A0 `851f6278`, K3 `ac67d8aa`, B3 `e4215721`.
- **Kein Strict/Open-Schalter.** K3 wird nicht übernommen. Aus K0/K1 werden gezielt übernommen: `witnessedOccupants`, reservierte Questobjekt-ID, `quarry` (vereinfacht), `huntOwed`, `unreceived`, `personWords`.
- **Keine Save-Migration** zwischen Experimentbuilds.
- **Version:** Engine- und Vertragsversionen werden experimentell gekennzeichnet, ohne reguläre Versionsnummer.

| Phase | Inhalt | Abnahme der Phase | Wichtigste Pfade |
|---|---|---|---|
| **0 · Inventur und Zielkorpus** (kostenlos) | Deltatypen, `reject`-Gründe und Tests nach P/D/V/S und „Geografie entfällt“ klassifizieren; Promptumfang an festen Zuständen messen; Zielkorpus aus Originalen bauen (§12.13); A0 darauf messen | Klassifikationsliste, A0-Basiswerte, Liste zu löschender Tests | `world.js`, `firewall.js`, `deltas.json`, `tests/` |
| **1 · P-Vorbedingungen** | Preiswille (Brotkauf) und Zahlungsempfänger bzw. Gildenentgelt nach Codex-Entscheidung Schritt 1; `personWords` | beide Originale und ihre Gegenfälle grün, Reload | `trade.js`, `native_pay.js`, `interpret.js`, `guild.js` |
| **2 · Flaches Ortsmodell und Weltgedächtnis** | Ortsarten und genau ein Elternteil; Interior- und Raumorte außerhalb von Dungeons entfernen; Unterkunftsstatus; Umland-Gebiet je Siedlung im Inhalt; `home` an Personen; PEOPLE OF in Kontext und Extractorkatalog; Identitätsregel §12.4.3 | Rückkehr-Fälle des Korpus: Wirt wiedererkannt; P-Tests grün | `place_book.js`, `domain.js`, `catalog.js`, `context.js`, `context_sources.js`, `world.js`, `content/lore.json` |
| **3 · Reise und Bewegung** | Standardergebnis-Ankunft, `halt`, lokale Pauschalzeit, `arrive`/Endpunktprüfungen und Szenenfokus entfernen | Reise-, Halt-, Ausfall- und Dungeon-Fälle des Korpus | `movement.js`, `pulse.js`, `travel_continuation.js`, `world.js`, `commands.js` |
| **4 · Gebiete und Jagd** | Gebietspopulationen; Kreatur-`habitat`; Zählung nach Art, Fenster und Gebiet; Brett-Jagdort → Gebiet; `quarry` vereinfachen; `creatureContract`, PLACE ANCESTRY und `area` entfernen | Jagdort-, Brett- und Zählfälle; kein Killcredit aus Leiche | `population.js`, `guild.js`, `living.js`, `commands.js`, `catalog.js` |
| **5 · Extractorvertrag und Übernahme** | JSON Lines, Zeilentypen §12.9; zeilenweise Übernahme; Einrasten; keine Kaskaden; Belegheuristiken für N entfernen; Wiederaufnahme mit Notfallvertrag; `world_not_applied` beendet nichts | Extractorfehlerfälle (auch injiziert) ohne Blockade | `extract.js`, `deltas.json`, `delta.js`, `validate.js`, `runtime.js`, `world.js`, `firewall.js`, `narration_evidence.js` |
| **6 · Herstellung im nächsten Zug** | `unlisted` im Planner; Engine-Tabelle §12.8; `recentText` 1.000 Zeichen | vier Beispielklassen des Auftrags; Swipe und Reload nach Herstellung | `planner.js`, `interpret.js`, `commands.js`, `catalog.js` |
| **7 · Sichtbare Hinweise** | Überreach- und „Weltübernahme unvollständig“-Hinweis mit Swipe bzw. erneut übernehmen | isolierter ST-Hosttest | `hud.js`, `display.js`, `runtime.js` |
| **8 · Rückbau und Bereinigung** | tote Pfade und N-Restriktionstests löschen; Replay-Referenz neu; Kanon-Entwurf P/D/V/S zur Nutzerentscheidung | Release grün, Umfang gemessen | gesamt |
| **9 · Abnahme** | §12.13 | Entscheidung | – |
| *später, getrennt* | Atlas-Overlay und Namensindex; dann Inhaltserweiterung | eigener Auftrag | `engine.js`, `domain.js`, `content/` |

**Reihenfolge:** Phase 1 schützt P, bevor gelockert wird. Phase 2 legt das Modell fest, auf dem Reise (3), Jagd (4) und Vertrag (5) aufbauen. Phase 6 setzt den neuen Katalog voraus. Reicht das Kontingent nicht, sind 0–5 der Kern.

**Risiken (Ergänzung zu §10):**

| Risiko | Gegenmaßnahme |
|---|---|
| Zu viele unnötige dauerhafte Orte | schadet nicht; Verzeichnis reiht und kappt |
| Personen bekommen eine falsche Heimat | V-Fehler, durch Umzugszeile korrigierbar; Kontext zeigt sie nur als „may be here“ |
| Standardankunft trotz erzählter Umkehr | `halt`; ein vergessenes `halt` ist ein seltener V-Fehler, ein Swipe genügt |
| Planner beurteilt `here` falsch | Schutz durch Tod, Identität und Kopfnomen; Folge höchstens ein erzähltes Gespräch oder eine Begegnung mit Gebietswerten |
| Jagd zählt ein Tier eines Nachbargebiets nicht | Gebiet = Umland der Siedlung bzw. benannte Landschaft; eine Unschärfe zwischen benachbarten Gebieten ist ein V-Fehler und keine Blockade (neues Tier im richtigen Gebiet ist stets herstellbar) |
| Rückbau entfernt versehentlich P-Schutz | Phase 0 klassifiziert zuerst; P-Tests dürfen sich nicht ändern |

### 12.13 · Abnahmestrategie und verbindliche Endbedingungen

#### 12.13.1 · Zähldefinitionen

- **Gewöhnliche Handlung:** ein Spielerzug, dessen gewählte Handlung keine P-Ablehnung aus legitimem Grund erfährt (fehlendes Geld, Weigerung des NPC und Ähnliches zählen als Erfolg, weil die Mechanik korrekt arbeitet).
- **Unmittelbar erfolgreich:** Die Handlung ist im selben Zug ausführbar, ihre Folgen sind gebucht oder sind S, und der Zustand nach Reload ist gleich.
- **Fortsetzung:** Nach höchstens einem Swipe oder einer zusätzlichen Spielernachricht ist die beabsichtigte Handlung ausführbar.
- **Kette:** zwei oder mehr aufeinanderfolgende nicht erfolgreiche Züge mit derselben Ursache.
- **Ungewählte Buchung:** jede P-Änderung ohne eigene Spielerentscheidung bzw. Engineentscheidung.

#### 12.13.2 · Prüfstufen

| Stufe | Inhalt | Kosten |
|---|---|---|
| 1 · Zielkorpus aus Originalen | etwa 40 gespeicherte Ausgangspunkte mit Originalantwort und Originalfolgezug: nicht angreifbare Gegner, nicht ansprechbare Personen, verworfene Ankunft, Jagdort und Brettort, Brüterin, Gildenhalle, Questtasche, Leiche, Dungeonrückkehr, Extractor-JSON-Ausfall. Zusätzlich je Klasse ein **Folgezug** auf dem neu berechneten Zustand. A0 und neuer Stand | kostenlos |
| 2 · Schutzkorpus P | bestehende P-Tests und die beiden Codex-P-Originale mit Gegenfällen | kostenlos |
| 3 · Fehlerinjektion | ausgefallene, abgeschnittene und teilweise defekte Extraktion; Planner ohne Ziel; Transportfehler | kostenlos |
| 4 · Host | isolierter ST: Speichern, Laden, Edit, Swipe, Regenerate nach Herstellung, Halt, Unterkunft, Rückkehr | kostenlos |
| 5 · Gezielte natürliche Ausschnitte | acht gespeicherte Startlagen mit jeweils einer klaren Beobachtungsgelegenheit: (a) Rückkehr in eine Taverne mit etabliertem Wirt nach Spielstunden, (b) freie Bewegung in einer Stadt mit Lokalen, (c) gewöhnliche Reise mit PULSE-Fenster, (d) natürliche Jagd mit Vertrag, (e) Dungeonrückkehr, (f) Handel und Gildenanmeldung, (g) Suche nach Questobjekt, (h) Begegnung unterwegs. Je 12–15 Eingaben × 2 Seeds auf der Spielroute (GLM-Flash über OpenRouter) und auf einem Featherless-Modell | ≈ 250 Eingaben, < 1 USD |
| 6 · Persönlicher Spieltest | eine freie Kampagne des Nutzers | – |

#### 12.13.3 · Zielwerte und Entscheidung

| Kennzahl | Zielwert | Gemessen auf |
|---|---|---|
| Unmittelbar erfolgreiche gewöhnliche Handlungen | **≥ 95 %** | Stufe 5 (alle Ausschnitte zusammen) |
| Fortsetzung nach ≤ 1 Swipe bzw. Zusatznachricht | **≥ 99 %** | Stufe 5 |
| Ketten > 2 Züge | **keine wiederkehrende** (höchstens eine Einzelkette in Stufe 5) | Stufe 5, 6 |
| Produktbedingter Kampagnenabbruch | **0** | Stufe 3, 5, 6 |
| Ungewählte P-Buchung | **0** | Stufe 2, 5, 6 |
| Wiederverwendung etablierter NPCs bei Rückkehr | **≥ 90 %** der Fälle ohne Namensvetter | Stufe 1, 5a |
| Zielkorpus ausführbar | **≥ 90 %** (A0-Wert als Vergleich) | Stufe 1 |
| Save, Reload, Edit, Swipe, Regenerate | 100 % | Stufe 4 |

**Annahme**, wenn alle Werte erreicht sind und der persönliche Test keine wiederkehrende Blockade zeigt.

**Höchstens zwei Korrekturrunden.** Eine Korrektur ist nur zulässig für eine Zielverfehlung, die in mindestens zwei unabhängigen Ausschnitten oder Originalen auftritt, oder für jede P-Verletzung. Kosmetische Ungenauigkeiten (Dubletten, ungenaue Beschreibung, Unschärfe zwischen benachbarten Gebieten) lösen keine Architekturkorrektur aus. **Nach zwei Runden ohne Annahme** bleibt A0 regulär, und die Befunde gehen zur Entscheidung an den Nutzer.

#### 12.13.4 · Endbedingung der Entwicklung

Die Architektur ist abgeschlossen, wenn die Annahme nach §12.13.3 erfolgt ist. Danach gilt:

- Patches nur für P-Verletzungen oder für Blockaden, die in zwei unabhängigen Kampagnen wiederkehren.
- **Keine neue Ablehnungsregel für D-, V- oder S-Folgen.** Eine vorgeschlagene Ablehnung muss eine P-Größe nennen und ihren Einrastpunkt angeben.
- Kein neuer Unterorttyp ohne mechanische Notwendigkeit nach §12.5.3.
- Neue Weltinhalte (Atlas) sind Inhaltsarbeit und keine Architekturänderung.

### 12.14 · Erforderliche Nutzerentscheidungen mit Empfehlung

| # | Entscheidung | Empfehlung |
|---|---|---|
| 1 | P/D/V/S-Trennung mit „anlegen und ergänzen ja, ersetzen nein“ für Identitäten als Kanongrundsatz | **ja** |
| 2 | Flaches Ortsmodell: Gerüst, dauerhafter Ort mit genau einem Elternteil, Szene; Raumorte nur in Dungeons; Unterkunft als Status | **ja** |
| 3 | Regel „Was einen Namen hat oder wohin man zurückkehren will, ist ein Ort“ als einzige Ortsklassifikation | **ja** |
| 4 | Reise: Standardergebnis Ankunft, abänderbar nur durch `halt` bzw. PULSE-Halt; Ausfall → Ankunft gilt | **ja** |
| 5 | Personen erhalten `home`; bei Rückkehr PEOPLE OF mit bis zu 4 Kurzzeilen; Anwesenheit bleibt Sache des Erzählers | **ja** |
| 6 | Jagd und Populationen über Gebiete (Umland je Siedlung, benannte Landschaften); Zählung nach Art, Stufenfenster, Gebiet und Kampftod | **ja** |
| 7 | Herstellung im nächsten Zug über das Plannerurteil `unlisted … here` plus Identitäts-, Tod- und Heimatprüfung | **ja** |
| 8 | Extractor als JSON Lines; eine automatische Wiederaufnahme mit Notfallvertrag bei vollständigem Ausfall; Ausfall sperrt nie | **ja** |
| 9 | Weltmodell C, schlank: zunächst nur Gebietsebene im Inhalt; Atlas-Overlay und größere Inhalte als späterer getrennter Auftrag | **ja**; Umfang einer späteren Welterweiterung offen |
| 10 | Experimentbranch ab `851f6278` ohne Strict/Open-Schalter; K3 nicht übernehmen, einzelne K0/K1-Teile ja | **ja** |
| 11 | Tests, die aufgegebene N-Restriktionen absichern, löschen bzw. ersetzen; Replay-N-Abweichungen kategorieweise freigeben | **ja** |
| 12 | Zielwerte §12.13.3, höchstens zwei Korrekturrunden, Endbedingung §12.13.4 | **ja** |
| 13 | Budget < 1 USD für Stufe 5 und persönlicher Abschlusstest | **ja**, nach Phase 8 |
| 14 | Kanontext: Ersetzung der Bewegungs- und Ortsabschnitte (.190, .245, .277, .286) durch die kurze P/D/V/S-Tabelle, erst nach Annahme | Entwurf in Phase 8, Entscheidung danach |

Die Implementierung beginnt erst nach dem Zurücksetzen des Kontingents und einer gesonderten Freigabe.


---

## 13 · Abschlussfassung des Architekturfachplans

**Konsolidierte, allein maßgebliche Planfassung vom 8. Dezember 2026 (Claude), nach dem GPT-Gegenreview zu Abschnitt 12 (GPT-D-01 bis GPT-D-05).** Keine Produktänderung, keine Version, keine Branchoperation, keine Providerkosten, keine Kanonänderung.

Geprüfte Remote-Stände vor dem Schreiben:
- `main` `7f772441`;
- regulärer Entwicklungsbranch `experiment/211-openrouter-helper-single-runner` `851f6278`;
- `experiment/287-codex-ab-control-optimisation` `ac67d8aa`;
- B3 `e4215721`.

Codeangaben beruhen auf eigener statischer Lektüre von `851f6278`. Aussagen über Wirkung und Skalierung sind **Erwartungen**, keine Messungen, sofern nicht ausdrücklich eine Quelle genannt ist.

### 13.0 · Geltung und ersetzte Fassungen

**Für die Umsetzung gilt ausschließlich Abschnitt 13.** Die Abschnitte 0–12 bleiben als historische Begründung stehen. Weichen sie von Abschnitt 13 ab, gilt Abschnitt 13. Der Implementierer muss keine älteren Planfassungen zusammenführen.

| Älterer Vorschlag | Status | Ersetzt durch |
|---|---|---|
| §1–§4 Diagnose, Fehlerklassen F1–F8, Richtungsvergleich | **gilt weiter als Begründung** | – |
| §5.1 P/N-Schichten | ersetzt | §13.1 (P/D/V/S) |
| §5.2 vorab endgültig gebuchte Ankunft; §12.6 Reisetabelle | ersetzt | §13.4 (Standardankunft, offene und gekoppelte Reise) |
| §5.3 Materialisierung per Wortvorkommen; §12.8 Herstellungstabelle | ersetzt | §13.6 |
| §5.4 Einrasten | präzisiert | §13.7.3 (Einrasten nie für P-Referenzen) |
| §5.5 Überreach-Hinweis | übernommen | §13.7.5 |
| §5.6 Fehlerlokalisierung; §12.8 Stufe 2 | ersetzt | §13.7.4 (revisionssichere Wiederaufnahme) |
| §5.7, §12.5 Geografie | ersetzt | §13.3 |
| §5.8, §12.9 Extractorvertrag | ersetzt | §13.7 |
| §6, §12.10 Rückbautabellen | ersetzt | §13.8 |
| §7 Modellverhalten | gilt weiter als Erwartung | – |
| §8–§11, §12.12–§12.14 Plan, Abnahme, Endbedingung, Entscheidungen | ersetzt | §13.9–§13.11 |
| §12.3.2 Grenzregel 4 (K1 `personWords` übernehmen) | **zurückgenommen** | §13.2.2 |
| §12.4 NPC-Zugehörigkeit | präzisiert | §13.5 (Heimat ≠ Anwesenheit) |
| §12.7 Jagd | präzisiert | §13.4.5 (Questbedingungen unverändert) |
| §12.10 „`position`/`aware` entfernen“ | **zurückgenommen** | §13.4.6 (Kampfausgangslage bleibt) |
| §12.11 Atlas-Overlay, Namensindex | **ausgegliedert** | §13.3.4: eigener späterer Auftrag, kein Teil des Umbaus |
| §13.11 offene Entscheidungen | **entschieden** am 08.12.2026 | §14 (ENT-411–417); die verbindlichen Präzisierungen daraus sind in §13 eingearbeitet (Nachpflege, siehe unten) |

**Verbindliche Grundlage** ist ENT-409/410 im [Design-Kanon](../02_DESIGN_KANON.md#neue-architekturrichtung--mechanik-und-weltgedächtnis): Mechanik = Engine plus Narrator für erzählerische Details; Szenen = Narrator plus Engine als dauerhafter Speicher und Wiederaufruf. Diese Fassung setzt ENT-409/410 technisch um und stellt sie nicht erneut zur Entscheidung.

**Nachpflege nach den Nutzerentscheidungen (§14, ENT-411–417).** Damit §13 die einzige technische Planfassung bleibt, sind die Präzisierungen aus §14 und die Ergänzungen zu ENT-417 hier eingearbeitet: Empfängerbedingung bei institutionellen Leistungen (§13.2.2 b), Einheitswährung mit konsistenter Weltlore, eindeutigen Geldangaben, vom Kaufpreis unabhängigen Gegenstandswerten und geschützter Zustimmung zum Enginepreis (§13.2.3), keine doppelte Zeitbuchung (§13.4.4), Wiederherstellung bei bekannter ID (§13.6) und die Reihenfolge innerhalb von Paket 1 (§13.9). §14 dokumentiert die Freigabe; bei Abweichungen gilt der Text in §13.

### 13.1 · Zuständigkeiten im gemeinsamen Spielzustand

Alle Klassen liegen im **selben** Eventlog und Fold. Es gibt keine parallele Datenbank. Die Klasse ergibt sich aus dem **Ereignis- bzw. Zeilentyp**, nicht aus einer Textanalyse.

| Klasse | Inhalt | Wer schreibt | Änderungsregel |
|---|---|---|---|
| **P · geschützte Mechanik** | Zeit, Würfe, Kampf (inkl. Kampfausgangslage), HP/XP/Beute, Skills, Geld, Besitz, Handel, Zustimmung, verbindliche Abreden, Quest­annahme/-zählung/-abgabe, Mitgliedschaft, Dungeonstruktur und -zugang | Engine, nach Spieleraktion oder Engineentscheidung | unverändert streng; Narrator erzählt die Details, schreibt sie nicht um |
| **D · dauerhaftes Weltgedächtnis** | Identität von Personen, dauerhaften Orten und Questobjekten; Heimat; gelerntes Wissen; Erinnerungen; offene Abreden (`thread`) | Engine aus Extractorzeilen | anlegen und ergänzen; **nie ersetzen**; Widerspruch wird als neue datierte Tatsache ergänzt |
| **V · veränderlicher Weltzustand** | Haltung, Tätigkeit, Zustand, Ortsbeschreibung, aktuelle Anwesenheit, gemeldete Abwesenheit, Szenen-Momentaufnahme für den Kampf (§13.4.6) | Engine aus Extractorzeilen | jüngste Erzählung gilt |
| **S · Szene** | Möbel, Unterräume, Felsen, Bäche, Tierbauten, Wegbiegungen, Standpunkte | nur Narration | nicht gebucht |

### 13.2 · Grenze gegen indirekte P-Wirkung und die bekannten P-Fehler

#### 13.2.1 · Vier Grenzregeln

1. **Gelegenheit ja, Buchung nein.** D- und V-Folgen schaffen Handlungsmöglichkeiten. Jede P-Buchung braucht eine eigene Spieleraktion bzw. Engineentscheidung und prüft ihre Voraussetzungen am Zustand.
2. **Werte nur aus der Engine.** Kreaturen erhalten Stufe, Werte und Beutetabelle aus Gebiet und Monsterkatalog. Erzählte Gegenstände sind gewöhnlich, sofern sie nicht eindeutig einem Katalogeintrag entsprechen. Ausrüstung ab E behält ihr Engineprofil.
3. **Questwert nur über Engine-Identität.** Ein Questobjekt zählt nur mit seiner reservierten ID. Eine Jagdkreatur zählt nur nach den Vertragsbedingungen in §13.4.5. Ähnlichkeit, Typ oder Name erfüllen nichts.
4. **P-Referenzen werden nie geraten oder eingerastet.** Kann eine für Zahlung, Handel, Zustimmung, Besitzübergabe oder Vertrag nötige Identität nicht eindeutig aufgelöst werden, **bleibt diese Buchung offen**. Es folgt eine Rückfrage oder ein sichtbarer Hinweis. Unabhängige Weltfolgen desselben Zuges werden trotzdem übernommen.

#### 13.2.2 · Die beiden nachgewiesenen Codex-P-Fehler

**(a) Planner-Reparatur erweitert den Preiswillen** (K3-24042 E26; auf A0 und K3 reproduziert). Die Regel lautet: **Eine Reparatur oder Nachnormalisierung darf Spielerautorität nur einengen, nie erweitern.** `max_cp` und `any_price` des ersten gültigen Plans bzw. des Spielerzitats sind Obergrenzen, und eine Reparatur, die sie lockert, wird auf den engeren Wert zurückgesetzt. Ein Gebot, das sich nicht in ganze Einheiten der Einheitswährung (§13.2.3) darstellen lässt, wird nicht gebucht: Der Verkäufer nennt ein bepreistes Gegenangebot, und der Spieler entscheidet im nächsten Zug. Das entspricht dem Codex-Vorschlag und braucht weder Bruchgeld noch eine weitere Modellrunde. Pfade: `planner.js` (Reparatur), `interpret.js`, `trade.js`, Kaufpfad in `commands.js`.

**(b) Ein Rollenwort autorisiert den falschen Empfänger** (Gegenprobe „the clerk's assistant“). **K1 `personWords` wird nicht übernommen.** Stattdessen gibt es zwei einfache Wege:

- **Institutionelle Leistungen ohne Personenempfänger.** Registrierung, Gildengebühr, engine-bepreiste Unterkunft und andere Dienste, deren Gegenpartei die Einrichtung ist, verlangen nur: Leistung gewählt, Preis bekannt, Personal der Einrichtung anwesend. Nennt der Spieler **keinen** bestimmten Empfänger („I pay the fee“, „I pay the clerk“ bei genau einem anwesenden Schreiber), ist die Person, die kassiert, Erzähldetail. **Nennt er ausdrücklich einen bestimmten Empfänger oder eine Empfängerbedingung** („to the clerk's assistant“, „only to the guildmaster himself“), gilt diese Bedingung auch hier: Die genannte Person muss eindeutig aufgelöst werden, anwesend sein und zur Einrichtung gehören, sonst folgt eine Rückfrage ohne Buchung (ENT-413). Der Codex-Gegenfall „the clerk's assistant“ ohne anwesenden Assistenten bucht damit nichts. Der Original-Fall K0-24042 E4 („I pay the clerk two silver to register“) wird so ohne Wortauflösung gebucht. Zugleich wird die bekannte gegenseitige Wartelage aufgelöst (K3-24042 E4: Zahlung wartet per `needs` auf die Registrierung, die auf die Gebühr wartet). Eine ausdrücklich gewählte Gebühr wird nicht durch den Schritt blockiert, der genau auf diese Gebühr wartet. Ohne gewählte Zahlung gibt es weiterhin keine automatische Zahlung.
- **Zahlungen an eine Person.** Der Empfänger ist die vom Planner gewählte anwesende Personen-ID. Die Engine bucht nur, wenn das Spielerzitat diese Person **eindeutig** bezeichnet: über ihren Namen, oder über ihre vollständige Katalogbezeichnung als eigenes Bezugswort und nicht als Besitzer bzw. Bestimmungswort („clerk's …“, „… of the clerk“). Zudem darf keine weitere anwesende Person dieselbe Bezeichnung tragen. Andernfalls folgt eine Rückfrage. Freie Zahlungen bleiben wie im Kanon über Karte bzw. `#pay <ID>` eindeutig. Das ist eine einzelne, eng begrenzte Prüfung im bestehenden Zahlungspfad (`finance_evidence.js`, `native_pay.js`) und kein allgemeiner Sprachvalidator.

Beide Originale und ihre Gegenfälle gehören in den Schutzkorpus (§13.10).

#### 13.2.3 · Einheitswährung und kreative Handelsangebote

**Nutzerentscheidung 08.12.2026 · ENT-417 · verbindliche Planergänzung, noch nicht implementiert.** Diese Entscheidung ersetzt die bisher offene Währungsdiskussion zu Wahl 3 A. Der Grundsatz des Gegenangebots statt ungewählter Buchung oder Rundung sowie die institutionelle Gebührenregel bleiben erhalten.

- **Eine Währung:** Gold (G) als einzige erzählte Münzsorte; intern ein abstraktes, nicht negatives ganzzahliges Guthaben je tatsächlich geldführender Entität. Keine Stückelung, Wechselgeld, Kupfer-/Silber-/Gold-Umrechnung, Bruchbeträge oder regionalen Währungen. Münzen und Geldbeutel bleiben erzählerisch möglich. Die bisherige kleinste Werteinheit ist die Ausgangsskala (1 bisheriges cp = 1 neue Einheit); bestehende Preise, Startgeld, Löhne, Questbelohnungen und sonstige Werte wertgleich übertragen, keine Neubalance. Beispielpreise aus der Diskussion sind nicht verbindlich.
- **Standardwaren:** vorhandene Engineprofile und verbindliche Enginepreise weiterverwenden, keine zweite Preisquelle. Der Narrator entscheidet über glaubwürdiges Sortiment und Beschreibung.
- **Kreative Waren:** Der Narrator darf individuelle Gegenstände, besondere Ausrüstung und andere Nichtstandardangebote frei gestalten. Der Extractor erfasst das konkrete Angebot einmal mit eindeutig auflösbarem Anbieter, Gegenstand/Leistung, Menge und ganzzahligem Preis bzw. vereinbarter Endsumme. Die Engine speichert eine stabile Angebots-/Positionsidentität und bestimmt nötige mechanische Profile gemäß den bestehenden Rang-, Gegenstands- und Balanceregeln. Kein willkürlicher mechanischer Vorteil durch erzählte Eigenschaften. Angebote müssen nicht im Standardkatalog existieren.
- **Ein gemeinsamer Kaufpfad:** Standard- und kreative Angebote erscheinen im vorhandenen Handels-HUD; native Auswahl per Angebots-/Positions-ID und Freitext sind gleichwertig. Freitext bleibt frei, der Planner identifiziert gewählte Positionen und Mengen, nicht erneut deren Preis. Engine berechnet die Summe aus dem verbindlich gespeicherten Angebot und bucht Geld und Besitz atomar bei eindeutigem Kaufwillen, ausreichendem Guthaben und tatsächlich verfügbaren Waren. Keine stillen Teilkäufe, keine zusätzliche unbestellte Ware, keine doppelte Zahlung; vereinbarte Pakete bleiben atomar. Bei fehlender eindeutiger Auswahl Rückfrage, bei nicht darstellbarem Gebot Gegenangebot ohne Rundung. Bereits gespeicherte Angebote werden nicht erneut erzeugt, nur weil der Spieler kauft. Preise bleiben gemäß bestehender Begegnungs-/Angebotsregeln verbindlich; Feilschen darf einen neuen vereinbarten Preis erzeugen, die Auswahl eines alten Preises darf nicht heimlich teurer werden. Ausdrückliche Preisgrenzen werden nie durch Reparatur erweitert.
- **Individuelle Dienstleistungen:** Der Narrator darf z. B. Maßanfertigungen, Führung, Information oder Unterricht anbieten. Dasselbe Angebots-HUD unterstützt solche Leistungen. Engine speichert Leistungsidentität, Preis, Zustimmung und Zahlung; Erbringung bleibt gesonderte Weltfolge, mechanische Vorteile nur nach geltender Mechanik. Bezahlte Führung ist keine automatische Ankunft, Unterricht kein automatischer Skillgewinn. Vorhandene bezahlte Leistungsansprüche schützen gegen erneute Abbuchung; eine tatsächlich neu gewählte Leistung bleibt möglich. Institutionelle Gebühren nach §13.2.2 (b), persönliche freie Zahlungen weiterhin eindeutig an Empfänger gebunden.
- **Rückbau:** vorhandene Angebots-, Handels-, Inventar- und HUD-Pfade nutzen. Münzumrechnungen, doppelte Preisinterpretationen und überholte Münzfelder/Tests im betroffenen Umfang entfernen/ersetzen. Keine zusätzliche feste Engine-Shop-Architektur, simulierte Lagerwirtschaft, Nachlieferung oder neue Preisbalance (HANDEL-01/06 bleiben zurückgestellt). Relevante Angebotsidentitäten bleiben im gemeinsamen Event-/Fold-Zustand samt Save/Reload/Revision erhalten.
- **Andere Münzwörter (GPT-W-03):** Gold ist die einzige Währung. Kupfer und Silber dürfen als Metalle, Materialien oder rein bildhafte Ausdrücke vorkommen, nicht als weitere gültige Zahlungsmittel. Mechanisch relevante Preis-, Gebots-, Lohn-, Belohnungs- und Zahlungsangaben in anderen Münzeinheiten werden nicht still umgerechnet, umbenannt oder als gleichlautende Goldbeträge gebucht. Insbesondere macht der Extractor aus „ten silver“ nicht „10 Gold“. Unklare oder widersprüchliche Geldfolgen bleiben offen; eine eindeutige Goldangabe bzw. ein Gegenangebot oder kurzer Hinweis ermöglicht die Fortsetzung. Ein schon eindeutig gebundenes Angebot behält seinen gespeicherten Goldpreis, und eine falsche Erzählung allein ändert weder diesen Preis noch den Preiswillen. Nennt der Spieler eine andere Münzeinheit als Bedingung, ist eine Klärung erforderlich. Keine allgemeine Wortliste für Metallbegriffe, keine zusätzliche Standard-Modellrunde.
- **Währung als verbindliche Weltlore:** Die Umstellung muss erzählerisch ebenso konsequent wie mechanisch erfolgen. Die gemeinsame Währung Avereths sind Goldmünzen (Gold/G); alle Geldbeträge, auch kleine Alltagskäufe, Löhne, Gebühren und Belohnungen, werden in ganzen Gold-Einheiten ausgedrückt. Keine weiteren Münzsorten, Teilmünzen oder Wechselkurse; Geldbeutel und physische Münzen dürfen natürlich beschrieben werden. Im bestehenden Lorebook `lorebook/Avereth_World_Lore_v0.15.json` den Eintrag „WORLD — Currency and everyday economy“ (bisher triggerabhängig, ausdrücklich 10 Copper = 1 Silver und 10 Silver = 1 Gold) inhaltlich ersetzen und andere aktuelle Lore-Einträge auf widersprüchliche Währungsangaben prüfen. Kontextabhängige Preise und die bestehenden Welt-/Wohlstandsregeln bleiben. Eine knappe, widerspruchsfreie Gold-Grundregel muss im regulären Narrator-Grundkontext verfügbar sein, auch wenn kein Wirtschafts-Trigger anschlägt; ebenso eindeutige Einheit in Planner, Extractor, Brett-/anderen betroffenen Generatoren und Regeldaten. Detail-Lore darf triggerabhängig bleiben; vorhandene Lorebook-Budgets und Scan-Tiefe beibehalten, keine unnötigen konstanten Doppeltexte. Aktive Inhalte, Karten, Presets, Prompts, Beispiele, HUD, Startertexte und Preise auf alte Münzeinheiten prüfen und wertgleich umstellen; insbesondere `content/narrator.json`, `rules.json`, `rules_text.json`, `commands.json`, `deltas.json`, `lore.json`. Historische Originale/Referenzen unverändert erhalten. Produktkanon Core #22 und Lore #15 nach ENT-415 erst mit Annahme der Umsetzung anpassen. Ziel: Der Narrator verwendet Gold selbstverständlich auch bei spontanen Angeboten, ohne dass der Spieler erst nach der Währung fragen muss. Gezielt natürliche Alltags-, Handels-, Gilden- und Belohnungsszenen sowie tatsächlich gesendete Modellkontexte auf widerspruchsfreie Verwendung prüfen (kostenpflichtig nur im später freigegebenen Testumfang). Gelegentliche Modellfehler lokal behandeln statt die freie Narration durch neue Validatoren zu belasten.
- **Preis und Wert kreativer Waren (GPT-W-01):** Mechanische Gegenstandswerte werden einmal anhand der vorhandenen Engineprofile, des Grundtyps, Rangs und der Qualität bestimmt und bleiben unabhängig vom tatsächlich vereinbarten Kauf- oder Verkaufspreis erhalten. Ein höherer Preis, besondere Materialien oder kreative Beschreibung allein gewähren keine zusätzlichen Werte oder Ränge; ein Rabatt, Feilschen, Verkauf oder Geschenk senkt die Werte nicht. Bestehende Rang-, Qualitäts- und Balanceregeln bleiben, ebenso die bisherige Rolle von `gear.json` `instances.value` als Plausibilitäts-/Richtwert (bei variablen Angeboten kein Preisminimum und keine neue Kopplung von Preis und Werten). Standardpreise bleiben nach den bestehenden Regeln verbindlich; keine neue Ausrüstungs- oder Preisbalance.
- **Vorrang des Enginepreises bei Standardwaren (GPT-W-02):** Für Standardwaren und engine-bepreiste Leistungen ist der Enginepreis gemäß den bestehenden fachlichen Regeln verbindlich; erlaubte Verhandlungen bleiben im bisherigen Umfang möglich. Ein falsch erzählter Preis wird im Angebot/HUD korrigiert und gegebenenfalls mit einem kurzen Hinweis kenntlich gemacht. Ein Kauf zum korrigierten Preis erfolgt ausschließlich, wenn der konkrete Preis durch die tatsächliche Spielerzustimmung oder eine wirksame ausdrückliche Preisgrenze gedeckt ist; eine Zustimmung zum billigeren Preis ist keine Zustimmung zum teureren. Sonst bleibt der Kauf offen, das korrekte Angebot wird angezeigt und der Spieler entscheidet. Kein automatischer Preiswechsel, keine Abbuchung allein aufgrund eines Enginepreises, kein Reparaturpfad erweitert den Preiswillen.
- **Abnahme:** einheitliche Beträge durch alle Preis-, Geld-, Belohnungs- und Zahlungspfade; Standard- und frei erfundene Ware im HUD und Freitext, kombinierte Bestellung, verhandelter Preis, individueller Dienst, bestehende Gebühr, persönliche Zahlung, fehlende Referenz, unzureichendes Guthaben, Preisgrenze, doppelte Zahlung und Revision. Keine zusätzlichen regelmäßigen Modellaufrufe und keine separate allgemeine Testserie. Beabsichtigte Änderung der Münzdarstellung von tatsächlichen Wert-/Besitzabweichungen trennen. Zusätzlich: unverändertes Gegenstandsprofil bei Rabatt, Wiederverkauf und Geschenk; falscher erzählter Standardpreis mit und ohne ausreichende Zustimmung; andere Münzwörter in Preis-/Zahlungsangaben gegenüber legitimen Materialbeschreibungen; Gold in spontanen Angeboten, Gebühren und Belohnungen auch ohne Lorebook-Trigger.

### 13.3 · Weltmodell und Orte

#### 13.3.1 · Ebenen

| Ebene | Arten | Elternteil | Herkunft |
|---|---|---|---|
| Gerüst | Reich · Gebiet (Umland einer Siedlung, benannte Landschaft) · Siedlung | Reich bzw. keiner | Inhalt; benannte Landschaften auch aus Narration bzw. Brett |
| Dauerhafter Ort | Lokal (Taverne, Laden, Schmiede, Halle, Tempel, Haus) · Landmarke · Questort · Dungeon | **genau eine** Siedlung oder **genau ein** Gebiet | Narration, Brett, Inhalt |
| Dungeonabschnitt | Etage, Raum | Dungeon | Engine-Generator |

`scene.at` ist ein Gerüstknoten, ein dauerhafter Ort, ein Dungeonabschnitt oder „unterwegs nach X“.

#### 13.3.2 · Wann etwas ein dauerhafter Ort wird

Entscheidend ist der **Wiederkehr- oder Mechaniknutzen**, nicht der Name. Ein Ort entsteht, wenn mindestens eines davon zutrifft:

- Alaric betritt ihn als Lokal oder Einrichtung;
- dort lebt oder arbeitet eine Person, die eine Heimat bekommt;
- er ist Ziel eines Vertrags oder einer Suche;
- er ist ein Dungeon;
- Alaric erfährt von ihm als Ziel, zu dem man gehen kann.

Ein benannter Baum, Felsen oder Brunnen bleibt Szene. Die Regel steht als **ein Satz im Extractorvertrag**, und die Engine klassifiziert nichts. Meldet der Extractor zu viel, entsteht ein harmloser Ortseintrag. Meldet er zu wenig, wird der Ort beim ersten Zugriff hergestellt (§13.6). Deshalb darf der Extractor **zurückhaltend** melden.

#### 13.3.3 · Notwendige mechanische Ausnahmen

Mechanische Identität unterhalb eines dauerhaften Ortes gibt es nur hier:

- **Dungeonetagen und -räume** (unverändert);
- **echte Hindernisse mit Probe oder Schaden** am dauerhaften Ort, auf einem Weg (PULSE) oder im Dungeon;
- **Verwahrung eines Questobjekts** mit Fundbedingung (K0);
- **Unterkunft** als Status am Lokal (`lodging {at, until}`) statt als Raumort.

Ruinen, Höhlen und Türme ohne Dungeonstatus sind dauerhafte Orte mit erzähltem Inneren.

#### 13.3.4 · Weltbestand und Kontext

**Weltmodell:** schlankes hybrides Modell (C). Für den Umbau wird nur die **Gebietsebene** ergänzt: je Siedlung ein Umland mit Gefahrenfenster und Populationen, die aus vorhandenen Regeln bzw. dem Brett abgeleitet werden. Benannte Landschaften entstehen wie bisher über Brett und Narration. Atlas-Overlay, Namensindex und ein großer redaktioneller Bestand sind **eigene spätere Aufträge** und nicht Teil dieses Umbaus.

**Skalierung.** Erwartet, nicht gemessen:
- Der Prompt bleibt durch das gestufte Verzeichnis (`catalog.js` `placeCandidates`/`shownPlaces`) und die Namensauflösung begrenzt.
- **Geschützte Einträge** (aktive Quests, Routen, genannte Orte und Personen) sind von der Kappe ausgenommen und wachsen mit dem Spiel.
- Promptformatierung, Katalogaufbau und Fold durchlaufen alle Orte und Entitäten linear.
- Das Startereignis enthält heute den ganzen Inhaltsbestand (`engine.js` L75).

Für den jetzigen Umfang ist das unkritisch. Für Tausende Orte muss es vor einer Inhaltserweiterung gemessen werden. Paket 1 misst den geografischen Promptanteil an festen Zuständen vor und nach dem Umbau; erst danach darf „weniger Kontext als heute“ behauptet werden.

### 13.4 · Reise, lokale Bewegung, Jagd und Kampfausgangslage

#### 13.4.1 · Offene Reise

Die offene Reise ist die gewählte Reise ohne abhängige P-Folgeschritte in derselben Nachricht.

- Die Engine bestimmt Weg, Dauer und PULSE-Fenster beim Autorisieren (unverändert).
- **Standardergebnis ist die Ankunft.** Erzählt die Antwort eine Unterbrechung vor dem Ziel, meldet der Extractor `halt`. Alaric ist dann „unterwegs nach X“, die Zeit wird anteilig gebucht, und die Fortsetzung läuft über den vorhandenen Reisefortsetzungspfad.
- Fehlt `halt`, obwohl erzählt (Extractorfehler oder Ausfall), bleibt die Standardankunft. Das ist ein V-Fehler und korrigierbar: Der nächste Zug kann „ich bin noch unterwegs“ sagen, ein Swipe genügt, und ein sichtbarer Hinweis erscheint nur bei Extractorausfall (§13.7.5).
- Es gibt keine Ankunftsnachweise, Endpunktprüfungen oder Ankunftschronologie.

#### 13.4.2 · Gekoppelte Reise

Eine gekoppelte Reise liegt vor, wenn die Nachricht nach dem GO **abhängige P-Schritte** enthält (Zahlung oder Kauf am Ziel, Questabgabe, Dungeonzutritt, Aufnahme eines Gegenstands am Ziel). Der Planner kennzeichnet sie bereits heute mit `needs` (`planner.js` `ORDER_RULES`).

- Die Engine führt die Schritte **in ihrer Reihenfolge vor der Erzählung** aus, wie heute. Die Ankunft ist für diesen Zug eine **mechanische Tatsache**, und der Erzähler erhält „he arrives at X, then …“. Unterbrechungen entscheidet hier allein PULSE beim Autorisieren. Ein PULSE-Halt lässt alle abhängigen Schritte als NOT DONE stehen, wie heute.
- Erzählt der Narrator trotzdem eine Unterbrechung, bleiben die P-Buchungen, weil sie mit der gebuchten Ankunft übereinstimmen. Der Widerspruch wird wie Überreach als **sichtbarer Hinweis mit Swipe** angezeigt. Ungewählte oder unerfüllbare P-Folgen entstehen so nicht, weil jeder P-Schritt seine eigenen Voraussetzungen am gebuchten Zustand geprüft hat.
- Hängt die Reise von **Zustimmung oder Begleitung eines Nicht-Party-NPC** ab („nur wenn Merrick mitkommt“), ist sie eine offene Reise. Die Begleitung folgt der Erzählung (`person … here` am Ziel). Ist die Bedingung erzählt verfehlt, meldet der Extractor `halt` mit Grund. Fehlt die Meldung, ist das ein V-Fehler. Davon abhängige P-Schritte am Ziel macht die Engine in diesem Fall nicht vorab, sondern lässt sie als eigene Spielerentscheidung für den nächsten Zug offen.

Die Reihenfolge mehrerer gewählter abhängiger Handlungen bleibt damit über `seq`/`needs` vollständig erhalten. Gewöhnliche Szenenbewegungen werden dafür nicht rekonstruiert.

#### 13.4.3 · Lokale Bewegung

- **Zu einem bekannten dauerhaften Ort derselben Siedlung bzw. desselben Gebiets:** lokales GO mit Standardankunft und Pauschalzeit; `halt` wie oben.
- **Suche nach einem neuen Lokal oder Ort:** Der Extractor meldet den Ort mit `alaric_here`. Das wird angenommen, wenn die Spieleraktion des Zuges eine Bewegung oder Suche in derselben Siedlung bzw. demselben Gebiet war.
- **Innerhalb eines Ortes oder Gebiets:** nichts gebucht, nur Handlungszeit.
- **Wechsel in eine andere Siedlung bzw. ein anderes Gebiet ohne eigenen Schritt:** nie gebucht; Überreach-Hinweis.

#### 13.4.4 · Zeit

Die Engine bucht Reisezeit je Kante und Handlungszeit je Typ (unverändert). **Reise- und erzählte Zeit werden nie doppelt gebucht:**

- Eine erzählte Zeitspanne (`time`) wird zuerst auf die in diesem Zug bereits gebuchte Reise- und Handlungszeit angerechnet. Das entspricht der heutigen Anrechnung (`world.js`, `bookedLeft`). Nur ein darüber hinausgehender Rest kommt hinzu, gedeckelt wie heute.
- In einem Reisezug ersetzt die Engine-Reisezeit die erzählte Wegzeit. Zusätzlich gebucht wird nur ein ausdrücklich gesondertes Ereignis unterwegs (Rast, Lager, Kampf) innerhalb der Deckelung.
- Bei einem Halt gilt nur die anteilige Reisezeit bis zum Haltpunkt, höchstens die gebuchte Strecke. Erzählte Wegzeit kommt nicht noch einmal hinzu.
- Die Wiederaufnahme der Extraktion (§13.7.4) bucht keine Zeit; Zeit stammt aus dem Spielerzug.
- Entfallen ist nur die heutige Zuordnung von Zeitzeilen zu Ankunftsschritten und Reiseetappen (`reportedArrivals`, `lastRoadLeg`), weil es diese Schritte nicht mehr gibt.

#### 13.4.5 · Jagd und Questbedingungen

**Geografische Vereinfachung (geändert):**
- Populationen hängen am **Gebiet**, nicht an Orten oder Ortsketten.
- Kreaturen erhalten von der Engine `habitat` = aktuelles Gebiet.
- Der Extractor meldet keine Populations-ID.
- Das Brett löst Jagdorte auf ein Gebiet auf. Ein ausdrücklich genannter Elternort (Siedlung) hat Vorrang vor ähnlich benannten Orten anderswo; das ist die Lehre aus der Codex-Gegenprobe zum Zollhaus.

**Questmechanik (unverändert).** Ein Kampftod zählt nur, wenn alle Bedingungen erfüllt sind:

- **Art:** gleiche Art wie die Vertragspopulation (bestehendes `sameSpecies`), nicht bloß gleicher Körperbau.
- **Lebensphase:** wie im Vertrag. Engine-erzeugte Jagdtiere tragen sie von der Engine. Bei erzählten Tieren gilt die Angabe `young`, Standard ist adult. Die Unschärfe ist ein bewusster V-Rest.
- **Stufe:** im Stufen- bzw. Rangfenster.
- **Gebiet:** `habitat` = Jagdgebiet.
- **Zeitpunkt:** Kampftod nach Vertragsannahme, mit anrechenbarer Kampfleistung nach den bestehenden Regeln.
- **Töten oder Vertreiben:** nach den bestehenden Vertragsregeln.
- **Je Entität höchstens einmal.**

Leichenfund, Fremdtötung und erzählter Tod außerhalb des Kampfes zählen nie.

**Jagdhandlung:** Wurf vor der Erzählung (vorhandenes `quarry`, vereinfacht). Bei Erfolg erzeugt die Engine ein Tier der gesuchten Art mit ID im Gebiet oder eine Spur. Erhalten bleiben `huntOwed` (eine Zeitregel) und die Übernahme eines nie empfangenen Erfolgs ohne neuen Wurf (`unreceived`, K1).

#### 13.4.6 · Kampfausgangslage

`initEncounter` (`combat.js` L175 ff.) liest `scene.positions` (Reichweite `band`, Deckung `cover`; Standard MEDIUM/none), `scene.awareness` (nur ein tatsächlich unaufmerksames Ziel gewährt den Hinterhalt, Core #24 im Code) und `scene.concealed` (Hinterhalt gegen Alaric). `group_combat.js` nutzt die Unaufmerksamkeit für den späteren Kampfeintritt. **Diese Informationen bleiben erhalten**, umgedeutet als V-Momentaufnahme der aktuellen Szene:

- `position` meldet nur `band` und `cover` einer **anwesenden** Entität am aktuellen Ort. `cluster`, `scope` und Belegfelder entfallen.
- `aware` meldet nur die Aufmerksamkeit einer **anwesenden** Entität. **Wahrnehmung ändert nie einen Aufenthaltsort.** Codex-Gegenprobe 3: Der Blick des Diebes durch die Tür hatte ihn versetzt.
- Die Momentaufnahme wird beim Ortswechsel des PC verworfen. Wahrnehmungsmengen über Besuche (`seeing`, `perceive`, `parted`, K1-Wahrnehmung und -Präsenzregel) entfallen.
- **Schleichen bzw. Detection:** unverändert als Spieleraktion mit Engineprobe gegen die Anwesenden. Das Ergebnis setzt `concealed` bzw. `awareness`.
- **Fehlen** die Zeilen, gelten die heutigen Standardwerte. Kein Hinterhalt ohne gebuchte Unaufmerksamkeit (unverändert).
- **Kampfbeteiligung:** wie heute aus Anwesenheit und Seite.

So ändern sich Reichweite, Deckung, Hinterhalt, Schleichen und Beteiligung fachlich nicht. Entfernt wird nur die ortsübergreifende Wahrnehmungsbuchhaltung.

### 13.5 · Weltgedächtnis und etablierte NPCs

| Aspekt | Speicherung | Regel |
|---|---|---|
| Identität | `entities[id]` (vorhanden) | anlegen und ergänzen, nie ersetzen |
| **Heimat** | neues Feld `home` (dauerhafter Ort oder Siedlung) | wird beim Anlegen einer Person mit ortsgebundener Rolle gesetzt. Ändert sich nur durch eine ausdrückliche Zeile (Umzug, Stellenwechsel), wenn die alte Heimat leer ist, oder durch Tod. **Dient der Identitätsauflösung und Kontextauswahl, nie der Anwesenheit.** |
| Eigenschaften, Beziehungen, Erinnerungen | vorhanden (`knowledge.js`, `living.js`) | Wissen und Erinnerungen werden nur ergänzt, Haltung jeweils jüngste |
| Anwesenheit | `scene.present` | folgt der Erzählung (`person … here`, `gone`) |
| Gemeldete Abwesenheit | V-Zustand `away {where?, since}` aus `gone` bzw. `person … away` | bleibt, bis die Erzählung die Person wieder zeigt |
| Verhalten | Narration; vorhandene NPC-Autonomie | keine Tagesablaufsimulation |

`entity.at` bleibt als „zuletzt gesehen“.

**Wiederaufruf bei Rückkehr:** Aus `npc_arrival`/`knownAt` wird „PEOPLE OF <Ort>“.

- **Gewöhnliches Budget:** bis zu 4 Kurzzeilen (ID, Name, Rolle, eine prägende Erinnerung) der Personen mit `home` = Ort, geordnet nach gemeinsamer Geschichte und letzter Begegnung, jeweils mit dem Hinweis „may or may not be here now“. Eine gemeldete Abwesenheit wird mitgeführt („last seen at the market“).
- **Nicht von der Kappe begrenzt:** Ausdrücklich genannte oder gesuchte Personen und für den laufenden Vorgang relevante etablierte NPCs (Auftraggeber, Handelspartner, Begleiter) sind wie genannte Orte geschützte Einträge. Unabhängig davon bleibt **jede bekannte Person über ihren Namen auflösbar**.
- **Extractor:** erhält dieselbe Liste mit IDs, damit „the innkeeper“ an Hal gebunden wird.
- **Identitätsschutz:** Eine neue Person mit derselben Rolle am selben Ort wie eine lebende Etablierte wird **ohne eigenen Namen** an diese gebunden, aber nur, wenn es genau eine solche Etablierte gibt. **Mit anderem Namen** entsteht eine zweite Person. Ein Ersetzen ist strukturell unmöglich.

### 13.6 · Wiederherstellung fehlender Handlungsmöglichkeiten

Gilt im normalen nächsten Spielerzug, ohne zusätzlichen Modellaufruf. Findet der Planner für das Ziel der Spieleraktion keine Katalog-ID, liefert er `unlisted {kind, name, here: true|false}`. Ob etwas **gerade in der Szene** ist, beurteilt das Modell im ohnehin laufenden Planneraufruf anhand des Endes der letzten Antwort (`recentText`, heute 600 Zeichen; Vorschlag 1.000). Die Engine prüft nur Zustand und Identität:

| Fall | Ergebnis |
|---|---|
| Ein bestehender Kandidat (Name, oder Rolle bei genau einem passenden bekannten Kandidaten) **und** `here: true` | anwesend setzen, Handlung läuft im selben Zug |
| Bestehender Kandidat **tot** | „X ist tot“, keine Neuanlage |
| Bestehender Kandidat mit **gemeldeter Abwesenheit**, **Partyabwesenheit** oder **eigener Reise** und `here: false` | „X ist nicht hier (zuletzt: …)“. Die Heimat ändert daran nichts. |
| Bestehender Kandidat mit gemeldeter Abwesenheit, aber `here: true` | anwesend setzen. Die jüngere Erzählung zeigt ihn wieder, die Abwesenheit endet. |
| **Mehrere** bestehende Kandidaten derselben Rolle, Spieler nennt nur die Rolle | Rückfrage mit Namen, keine beliebige Auswahl |
| Kein bestehender Kandidat, `here: true`, und das Kopfnomen kommt in der letzten Antwort vor (Schutz gegen frei erfundene Ziele, kein Anwesenheitsbeweis) | anlegen: Kreatur mit Gebietswerten · Person (Heimat = aktueller dauerhafter Ort, falls ortsgebundene Rolle) · **gewöhnlicher** Gegenstand am Boden · Ort im aktuellen Gebiet bzw. in der aktuellen Siedlung |
| `here: false` bzw. nicht vorkommend | Rückfrage bzw. Hinweis „Nicht in der Szene. Beschreibe genauer oder swipe die letzte Antwort.“ |

Das gilt für alle Fälle:

- **Die Wiederherstellung gilt auch für bekannte IDs**, nicht nur für neue Ziele: Wählt der Planner eine bekannte Person oder Kreatur, die nicht als anwesend geführt ist, gelten dieselben Zeilen der Tabelle.
- **Eine ausdrücklich anderswo befindliche Person** (gemeldete Abwesenheit, eigene Reise, Partymitglied mit Auftrag zu warten) wird nie versetzt, solange die jüngste Erzählung sie nicht ausdrücklich wieder in der Szene zeigt.
- **Die Heimat allein setzt nie Anwesenheit.**
- **Questobjekte entstehen nie über `unlisted`.** Ist die Fundbedingung eines verwahrten Questobjekts erfüllt (Ort erreicht, Suche bestanden, Hindernis geöffnet), steht es mit seiner reservierten ID im Katalog. Der Planner wählt dann diese ID, und es ist kein „unlisted“ nötig. Ist die Bedingung nicht erfüllt, gibt es weder Herstellung noch Ersatz.
- Das Herstellungsereignis hängt am Spielerzug und ist damit swipe-, edit- und reloadfest.

### 13.7 · Extractor- und Weltübernahmevertrag

#### 13.7.1 · Format

**JSON Lines:** ein Objekt je Zeile, jede Zeile einzeln geparst und angewandt. Was mechanisch zusammengehört, steht in **einer** Zeile: ein Angebot mit Positionen, ein Questangebot mit Bedingungen, eine Geldübergabe mit ganzzahligem Goldbetrag und eindeutiger Referenz (§13.2.3). Keine Münzart oder Währungsumrechnung. Damit bleibt eine Zeile atomar, während unabhängige Folgen getrennt bleiben, ohne Abhängigkeitslogik in der Engine.

Die Zahl der Typen ist kein Ziel. Maßgeblich sind:
- deutlich weniger Pflichtangaben;
- keine Orts-, Besuchs- oder Reihenfolgebindung für D, V und S;
- keine Populations- oder Lebensphasenpflicht;
- Belegfelder nur dort, wo ein P-Pfad sie nachweislich liest.

#### 13.7.2 · Inhalt gegenüber heute

| Bereich | Künftig |
|---|---|
| Personen | `person` (Auftreten, Benennung, `here`/`away`, `home`?); `gone` |
| Kreaturen | `creature` (Art, Anzahl, Beschreibung, `young`?); `dead` (außerhalb des Kampfes tot bzw. aufgefunden, nie Killcredit) |
| Gegenstände | `object`, `object_moved` |
| Orte | `place` (Name, Art, `known: here|told`, `alaric_here`?); `dungeon` (Generator) |
| Reise | `halt` |
| Kampfausgangslage | `position` (nur `band`/`cover`), `aware` (nur Aufmerksamkeit), `hostile`, `intent` |
| Gedächtnis | `fact`, `learn`, `attitude`, `memory`, `thread` |
| Sonstiges | `time`, `recover`, `party`, `overreach`, `feature` (nur Hindernis bzw. Gefahr mit Probe oder Schaden) |
| P-Eingänge, unverändert | `offer`, `bid`, `coin.gift`, `coerce`, `quest.offer`, `quest.detail`, `quest.progress`, `quest.ready`, `quest.close`, `listing.gone` |
| Entfällt | `arrive`, `enter` (in `person`), `person.named` (in `person`), `passage` außerhalb von Dungeons, `area`, `guild.branch` (Halle = `place` mit Funktion), Populations- und Bandfelder von `creature.new` |

#### 13.7.3 · Übernahme

- P-Zeilen laufen durch die bestehenden P-Pfade. **Unauflösbare P-Referenz → Buchung bleibt offen** (§13.2.1 Regel 4).
- D-, V- und S-nahe Zeilen werden angenommen, wenn sie strukturell gültig sind. Bei einem Konflikt mit P-Struktur wird **eingerastet**: Dungeoninneres ohne Zugang → Tor; Ort jenseits eines PULSE-Halts → Halt; Person mit fremder Ortsangabe → aktueller Ort.
- Verweist eine gewöhnliche Zeile auf eine defekte Personenzeile derselben Antwort, rastet sie auf eine namenlose Person der Szene ein. **Für P-Zeilen nie.**
- Es gibt keine abhängigen Ablehnungen und keine sprachlichen Belegprüfungen für D, V und S.

#### 13.7.4 · Wiederaufnahme bei vollständigem Ausfall

Revisionssicher und auf einen Durchgang begrenzt. Liefert die Extraktion keine einzige verwertbare Zeile:

1. **Einmal** wird dieselbe Extraktion mit einem verkürzten **Notfallvertrag** (`person`, `creature`, `object`, `place`, `halt`, `dead`) wiederholt, und zwar **bevor** der nächste Spielerzug geplant wird.
2. Angewandt wird nur unter den bestehenden Schutzbedingungen von `applyExtraction`/`runtime.js`:
   - dieselbe aktive Nachricht;
   - unveränderter `text_hash` der ausgewählten Antwortrevision;
   - Status noch `pending` bzw. `failed`;
   - **kein späterer Zug** (`laterTurns`);
   - Fold nicht blockiert.

   Nach Swipe, Edit oder Folgezug wird das Ergebnis verworfen.
3. Die Wiederaufnahme **würfelt nie**: Würfe liegen vor der Erzählung und sind gespeichert. Sie bucht nur Zeilen der Nachricht, deren Record als Ganzes ersetzt wird, deshalb gibt es keine doppelte Zeit-, Gegenstands- oder Geldbuchung. Zeit und Standardankunft stammen aus dem Spielerzug, nicht aus der Extraktion.
4. Scheitert auch das, bleiben die Standardergebnisse. Der Zug ist **fortsetzbar**, `world_not_applied` beendet nichts. Der Hinweis lautet „Weltübernahme unvollständig · erneut übernehmen · Swipe“. „Erneut übernehmen“ ist eine Nutzeraktion über denselben geschützten Pfad und keine automatische Schleife.
5. **Integritätsfehler** von Eventlog oder Fold bleiben davon getrennt und stoppen autoritative Züge wie heute.

Die heutige zweite Reparaturrunde und die Wiederherstellung mit 6.000 Token entfallen.

#### 13.7.5 · Sichtbare Hinweise

Ein Hinweis unter der Antwort mit Swipe erscheint bei:
- Überreach (erfundene P-Änderung);
- Widerspruch zu einer gekoppelten Reise (§13.4.2);
- unvollständiger Weltübernahme;
- offen gebliebener P-Buchung wegen unklarer Identität.

Der Korrekturblock im nächsten Erzählerkontext bleibt, nur noch für P.

### 13.8 · Rückbau

Pfade beziehen sich auf `851f6278`, `avereth-engine/`.

| Mechanismus | Erhalten | Vereinfachen | Entfernen | Ersetzen |
|---|:-:|:-:|:-:|:-:|
| Eventlog, Fold, Revision, Save (`state.js`, `revisions.js`, `action_persistence.js`) | ✔ | | | |
| Kampf und Progression (`combat.js`, `combat_truth.js`, `group_combat.js`, `growth.js`, `skills.js`) | ✔ | | | |
| Kampfausgangslage `scene.positions`/`awareness`/`concealed` | ✔ | ✔ nur aktuelle Szene, keine Ortswirkung | | |
| Handel und Geld (`trade.js`, `native_pay.js`, `finance_evidence.js`, `ownership.js`, `items.js`, `economy.js`, Handels-HUD) | | ✔ | | Empfängerregel §13.2.2, Einheitswährung und gemeinsame Angebotspfade §13.2.3; geschützte Buchung bleibt |
| Planner-Reparatur | | ✔ nur einengend | | |
| Gilde, Quests, Brett (`guild.js`, `objectives.js`, `delivery.js`, `contract_terms.js`) | ✔ | ✔ Jagdort → Gebiet, Elternort-Vorrang | | |
| Dungeon, `witnessedOccupants` (K0) | ✔ | | | |
| PULSE (`pulse.js`) | ✔ | | | |
| Planner, `seq`/`needs`, Spielerhoheit (`planner.js`, `interpret.js`, `agency.js`) | ✔ | | | + `unlisted` |
| Ortsbuch (`place_book.js`) | ✔ | ✔ flach, Auflösung in Siedlung bzw. Gebiet | | |
| Gestuftes Verzeichnis (`catalog.js`, `context_sources.js`) | ✔ | ✔ ohne Geschwister/Kinder; PEOPLE OF über `home` | | |
| Interior- und Unterorte, Elternketten unterhalb dauerhafter Orte, Räume gewöhnlicher Gebäude (`passage`) | | | ✔ | |
| Unterkunft als Interior (`LODGING_WORDS`, `complexOf`, Teilbewegung D3) | | | | ✔ Status |
| `arrive` mit Endpunkt-, Umfang-, Tor- und Chronologieprüfung (`movement.js`, `world.js` `passage`-Ablehnungen, `opensEnd`, `refusedArrival`) | | | ✔ | ✔ Standardankunft + `halt` |
| Szenenfokus .277, lokale GO zu Mikroorten | | | ✔ | |
| Reisefortsetzung (`travel_continuation.js`, `travel_options.js`, `known_routes.js`) | ✔ | ✔ | | |
| K0 `scene_effects`, B-Besuchsnummer | | | ✔ | |
| Wahrnehmungsmengen über Besuche (`seeing`, `perceive`, `parted`, K1-Wahrnehmung, K1-Präsenzregel), `cluster` | | | ✔ | |
| Populationen an Ortsketten (`population.js` `creatureContract`/`populationsAt`, `domain.js` `populationAt`/`lineage` für Kreaturen, `population_at`) | | | | ✔ Gebiet |
| `habitatPlace` exakt, K3 `attributeVariant`, PLACE ANCESTRY, `area`-Delta | | | ✔ | |
| `quarry`, `huntOwed`, `unreceived` | ✔ | ✔ | | |
| Reservierte Questobjekt-ID mit Verwahrung (K0) | ✔ | | | |
| K1 `personWords` | | | ✔ nicht übernehmen | |
| K2 `namingClauses`, `guild.branch`, Titelwort-Personalprüfung | | | ✔ | ✔ Halle als `place` mit Funktion |
| Sprachliche Belegprüfungen für D, V und S (`narration_evidence.js`, `run9_evidence.js`, `narratedPresence`, Verneinungs- und Todesbefund) | | | ✔ | |
| Abhängige Ablehnungen (`creature_continuity` u. a.) und N-Ablehnungen `place`, `area`, `elsewhere`, `npc_presence`, `scene_context`, `world_canon`, `identity_subject`, `object_identity` (außer Questobjekt), `entity_fact` | | | ✔ | ✔ Einrasten |
| Namenswissen-Quellenmodell (.277/.279) | | ✔ `learn` annehmen | | |
| K0 `found_dead` | | | | ✔ `dead` |
| `entity.at` als Zugehörigkeit | | | | ✔ `home` |
| Extractor-JSON-Objekt, zweite Reparatur, Recovery mit 6.000 Token | | | | ✔ JSON Lines + §13.7.4 |
| `world_not_applied` als Laufende | | | ✔ | |
| Strict/Open-Schalter | | | ✔ nicht einführen | |
| Tests, die aufgegebene Restriktionen sichern (Orts-, Ankunfts-, Populations-, Wahrnehmungs-, Belegablehnungen) | | | ✔ | ✔ Zielkorpus |
| P-Schutztests, Kampf-, Schleich- und Hinterhalttests | ✔ | | | |
| Replaykorpora | | ✔ P-Fälle einzeln, D/V/S kategorieweise | | |

**Wegfallende fachliche Verantwortungen:**
- Standpunkte innerhalb eines Ortes;
- Ankunftsbelege;
- Ortsketten von Kreaturen;
- Personenbeleg per Satzanalyse;
- Ortsreihenfolge innerhalb einer Antwort;
- ortsübergreifende Wahrnehmung.

**Bleibende Verantwortungen:** alles unter P, Identität und Heimat (D), Kampfausgangslage der aktuellen Szene (V).

### 13.9 · Entwicklungsreihenfolge in fünf Arbeitspaketen

**Basis:** eigener Experimentbranch ab `851f6278`.

- **Feste Vergleichsstände:** A0 `851f6278`, K3 `ac67d8aa`, B3 `e4215721`.
- **Kein Strict/Open-Schalter, keine K3-Gesamtübernahme.**
- **Übernommen werden nur:** K0 `witnessedOccupants`, die reservierte Questobjekt-ID mit Verwahrung, `quarry` (vereinfacht) sowie K1 `huntOwed`/`unreceived`.
- **Keine Save-Migration** zwischen Experimentbuilds.
- **Versionierung:** Vertragsrevisionen werden experimentell gekennzeichnet, ohne reguläre Version.

| Paket | Inhalt | Abhängigkeit | Abschluss des Pakets |
|---|---|---|---|
| **1 · Vorbereitung und geschützte Mechanik** | in dieser Reihenfolge: (1) Zielkorpus aus Originalen bauen und **A0 im alten Münzsystem messen**, geografischen Promptanteil an festen Zuständen messen; (2) Deltatypen, Ablehnungsgründe und Tests nach P/D/V/S klassifizieren; (3) §13.2.2 (a) und (b) im alten Münzsystem umsetzen und an den Originalen prüfen; (4) **danach** als eigener Schritt Einheitswährung, Weltlore/Modellkontexte und Handelsangebote §13.2.3 umstellen, mit eigenen Korpusfällen; Korpusfälle mit Münzwörtern werden für den neuen Stand neu annotiert, damit Währungs- und Architekturwirkung getrennt messbar bleiben. Extraktor-/HUD-Vertrag in Paket 4 konsistent abschließen. Umfang laut `851f6278`: Münzlogik in 17 Quelldateien, rund 70 Münzwörter in `content/`, 228 von 474 Testdateien enthalten „silver“ oder „copper“ | – | beide P-Originale und Gegenfälle sowie K3-24042 E4 grün; P-Schutztests und betroffene Handels-/Geldtests grün; Klassifikationsliste |
| **2 · Weltgedächtnis und flache Geografie** | flaches Ortsmodell; Unterorte und Räume außerhalb von Dungeons entfernen; Unterkunftsstatus; Umland-Gebiete; `home`, `away`, PEOPLE OF mit geschützten Einträgen; Identitätsschutz; Kampfausgangslage auf aktuelle Szene begrenzen | 1 | Korpusfälle Rückkehr, NPC-Wiedererkennung, Abwesenheit; Kampf-, Schleich- und Hinterhalttests unverändert grün |
| **3 · Reise und Jagd** | offene und gekoppelte Reise, `halt`, lokale Bewegung; Gebietspopulationen, `habitat`, Zählbedingungen §13.4.5; Brett-Jagdort mit Elternort-Vorrang; Entfernen von `arrive`-Prüfungen, Ortsketten-Populationen, PLACE ANCESTRY, `area` | 2 | Korpusfälle Reise, Halt, gekoppelte Reise, Jagdort, Zählung, Leiche, Dungeonzutritt |
| **4 · Narrationsübernahme und Fehlertoleranz** | JSON-Lines-Vertrag §13.7; zeilenweise Übernahme, Einrasten, offene P-Buchungen; Entfernen der Belegheuristiken und Kaskaden; `unlisted`-Herstellung §13.6; Wiederaufnahme §13.7.4; sichtbare Hinweise | 2, 3 (Zeilentypen hängen von Ort, Reise und Jagd ab) | Korpusfälle Extractorausfall (auch injiziert), vergessene Entitäten, Revision nach Swipe, Edit und Folgezug |
| **5 · Rückbau und Abnahme** | tote Pfade und Restriktionstests entfernen; Replay-Referenz neu; **eine** zusammenhängende technische Abnahme (§13.10 Stufen 1–4); Kanonentwurf P/D/V/S; danach nach Budgetfreigabe Stufe 5 und persönlicher Spieltest | 1–4 | §13.10 |

Innerhalb der Pakete 1–4 laufen nur der P-Schutzkorpus, die betroffenen Korpusfälle und die betroffenen Unit-Tests. **Release-Profil, Hostlauf und Gegenreview gibt es nur einmal in Paket 5.** Rückbau geschieht bereits in dem Paket, das die Verantwortung ersetzt. Paket 5 räumt nur Reste auf. Reicht das Kontingent nicht, sind die Pakete 1–4 der Kern; Paket 5 kann in einer eigenen Sitzung folgen.

### 13.10 · Abnahme

#### 13.10.1 · Zähldefinitionen

- **Gewöhnliche Handlung:** ein gewählter Spielerzug außerhalb der Erschaffung.
- **Legitime Handlung:** Ihre Voraussetzungen sind im tatsächlichen Zustand erfüllt.
- **Unzulässige Handlung:** Eine P-Voraussetzung fehlt (Geld, Zustimmung, Rang, Zugang usw.).
- **Unmittelbar erfolgreich:** Eine legitime Handlung wird im selben Zug ausgeführt. Ihre P-, D- und V-Folgen sind korrekt gebucht oder S, und der Zustand ist nach Reload gleich.
- **Korrekte Ablehnung:** Eine unzulässige Handlung wird abgelehnt, mit verständlicher Folge. Sie wird **getrennt** gezählt und erhöht die Erfolgsquote nicht.
- **Falsche Ablehnung:** Eine legitime Handlung wird nicht ausgeführt. Sie ist ein Fehler.
- **Fehlbuchung:** P-Folge falsch oder ungewählt.
- **Wiederherstellungsgelegenheit:** jeder Zug, in dem eine legitime Handlung nicht unmittelbar erfolgreich war, und jeder Zug mit Hinweis auf unvollständige Übernahme.
- **Wiederhergestellt:** Nach höchstens einem Swipe oder einer zusätzlichen Spielernachricht ist die beabsichtigte Handlung ausgeführt.
- **Kette:** mindestens zwei aufeinanderfolgende Wiederherstellungsgelegenheiten mit derselben Ursache.

#### 13.10.2 · Zielwerte

| Kennzahl | Zielwert | Nenner |
|---|---|---|
| Unmittelbar erfolgreich | **≥ 95 %** | legitime gewöhnliche Handlungen |
| Wiederhergestellt | **≥ 99 %** | **nur** Wiederherstellungsgelegenheiten |
| Korrekte Ablehnung | **100 %** im Schutzkorpus, natürlich gesondert berichtet | unzulässige Handlungen |
| Ketten > 2 Züge | **keine wiederkehrende** (höchstens eine Einzelkette in Stufe 5) | – |
| Produktbedingter Kampagnenabbruch | **0** | – |
| Ungewählte oder falsche P-Buchung | **0** | – |
| Korrekte Wiederverwendung etablierter NPCs | **≥ 90 %** | Rückkehrfälle mit etablierter Person |
| Save, Reload, Edit, Swipe, Regenerate | **100 %** | Hostfälle |

#### 13.10.3 · Prüfstufen

| Stufe | Inhalt | Kosten |
|---|---|---|
| 1 · Zielkorpus | etwa 40 Originalausgangspunkte mit Originalantwort und Folgezug je Fehlerklasse (Gegner, Personen, Ankunft, Halt, gekoppelte Reise, Jagdort, Zählung, Brüterin, Gilde, Questobjekt, Leiche, Dungeonrückkehr, Extractorausfall, Rückkehr zu etabliertem NPC, Abwesenheit) plus ein Folgezug auf dem neuen Zustand; A0 als Basis | kostenlos |
| 2 · Schutzkorpus | P-Tests, Kampf/Schleichen/Hinterhalt, beide Codex-P-Originale mit Gegenfällen, Revisionsfälle der Wiederaufnahme | kostenlos |
| 3 · Fehlerinjektion | Extractor leer, abgeschnitten, teilweise defekt; Planner ohne Ziel; Transportfehler; Swipe bzw. Edit während der Wiederaufnahme | kostenlos |
| 4 · Host | isolierter ST: Save, Reload, Edit, Swipe, Regenerate nach Herstellung, Halt, Unterkunft, Rückkehr | kostenlos |
| 5 · Gezielte natürliche Ausschnitte | acht Startlagen: Tavernenrückkehr, Stadtbewegung, Reise mit PULSE, Jagd mit Vertrag, Dungeonrückkehr, Handel und Gilde, Questobjektsuche, Begegnung unterwegs | **nur nach Budgetfreigabe** |
| 6 · Persönlicher Spieltest | freie Kampagne | – |

**Umfang von Stufe 5, nachgerechnet:**

| Teil | Rechnung | Eingaben |
|---|---|---|
| 5a · OpenRouter-Spielroute (GLM-Flash) | 8 Startlagen × 2 Seeds × 15 Eingaben | 240 |
| 5b · Featherless-Spielmodell | 8 Startlagen × 1 Seed × 15 Eingaben | 120 |
| Vollständig mit 2 Seeds je Modell | 8 × 2 × 2 × 15 | 480 |

Grundlage der Schätzung ist die K-Serie: A0 bis K3 kosteten laut Wächter-Ledger 0,0020–0,0023 USD je Eingabe auf der GLM-Route ([Konsolidierungsbericht, Abschnitt Claude-Fortsetzung](AVERETH_CODEX_REGULAERE_ARCHITEKTUR_KONSOLIDIERUNG.md#claude-fortsetzung-k1k3-technische-abnahme-und-natürlicher-abschlussvergleich)). Die Summe der vier Arme (2,435 USD) entspricht bis auf die gesondert ausgewiesene JSON-Probe dem gesamten Ledger der Studie. Der Testspieler ist in diesen Werten also bereits enthalten. Daraus folgen die Schätzungen:

- **5a:** etwa 0,50–0,55 USD.
- **5b:** Die Kosten hängen vom Featherless-Tarif ab und sind vor der Freigabe zu bestätigen. Laufen Testspieler oder Hilfsrollen dabei über OpenRouter, kommen dafür höchstens etwa 0,25 USD hinzu.
- **Vollständig auf zahlungspflichtiger Route:** etwa 1,0–1,1 USD.

Mit Reserve empfehle ich **eine Obergrenze von 1,0 USD für 5a + 5b** und keine Durchführung der vollständigen 480 Eingaben ohne Bedarf.

#### 13.10.4 · Entscheidung und Endbedingung

- **Annahme:** alle Zielwerte erreicht, und der persönliche Test zeigt keine wiederkehrende Blockade. Danach entscheidet der Nutzer ausdrücklich über die Übernahme als regulären Produktpfad.
- **Höchstens zwei Korrekturrunden.** Eine Korrektur ist nur zulässig für eine Zielverfehlung in mindestens zwei unabhängigen Fällen oder für jede P-Fehlbuchung. Kosmetische Einzelbeobachtungen (Dubletten, ungenaue Beschreibungen, Gebietsunschärfe, Lebensphase einer erzählten Kreatur) lösen keine Architekturkorrektur aus. Nach zwei Runden ohne Annahme bleibt A0 regulär, und die Befunde gehen zur Nutzerentscheidung.
- **Endbedingung nach Annahme:**
  - Patches nur noch für P-Fehlbuchungen oder für in zwei unabhängigen Kampagnen wiederkehrende Blockaden;
  - **keine neue Ablehnungsregel für D-, V- oder S-Folgen** (wer eine vorschlägt, muss die geschützte P-Größe und den Einrastpunkt nennen);
  - kein neuer Unterorttyp ohne Bedarf nach §13.3.3;
  - Welterweiterung ist Inhaltsarbeit.

### 13.11 · Nutzerentscheidungen (entschieden)

> **Entschieden am 08.12.2026, siehe [§14](#14--nutzerentscheidungen-zur-abschlussfassung) und ENT-411–417.** Die Tabelle unten ist die damalige Vorlage mit Empfehlung und bleibt nur zur Nachvollziehbarkeit stehen. Abweichend von der Vorlage gilt: Featherless-Modell (7) und Budget (8) werden erst vor bzw. nach der technischen Abnahme festgelegt, 1 USD ist kein genehmigter Betrag; Punkt 3 ist durch die Einheitswährung (ENT-417, §13.2.3) erweitert. **Offen sind nur noch:** Featherless-Testmodell, Budgetfreigabe und die Freigabe der Implementierung.

ENT-409/410 und die von GPT bestätigten Grundsätze (P/D/V/S, flaches Ortsmodell, NPC-Heimat, schlankes Hybridmodell, Gebietsjagd, Standardankunft, Herstellung beim Zugriff, zeilenweiser Extractor, Rückbau, begrenzte Korrekturrunden) werden nicht erneut gefragt.

| # | Entscheidung | Empfehlung |
|---|---|---|
| 1 | Freigabe dieser Abschlussfassung (§13) als technische Grundlage der Umstrukturierung | **freigeben** |
| 2 | **Gekoppelte Reise:** Enthält eine Nachricht nach der Reise abhängige P-Schritte, ist die Ankunft in diesem Zug mechanische Tatsache, und nur PULSE unterbricht. Eine trotzdem erzählte Unterbrechung führt zu einem Hinweis mit Swipe. | **ja**. Erhält den bestehenden Ein-Zug-Ablauf („zur Gilde gehen und den Auftrag annehmen“) ohne Ankunftsnachweis. |
| 3 | **Nicht darstellbares Gebot** (½ cp): bepreistes Gegenangebot statt Buchung; Reparaturen engen Preiswillen nur ein | **ja** |
| 4 | **Institutionelle Gebühren** (Registrierung, Gildengebühr, engine-bepreiste Unterkunft) ohne Personenempfänger, nur mit anwesendem Personal; Personenzahlungen nur bei eindeutiger Bezeichnung, sonst Rückfrage; K1 `personWords` entfällt | **ja** |
| 5 | **Lebensphase erzählter Kreaturen:** Standard adult, nur ausdrückliches `young` zählt als Jungtier. Eine seltene Fehlzählung bei unerwähnten Jungtieren wird als V-Rest akzeptiert. | **ja**. Die Alternative wäre ein Pflichtfeld, das sich als Fehlerquelle erwiesen hat. |
| 6 | **Testpolitik:** Tests, die aufgegebene Restriktionen sichern, werden entfernt bzw. durch Korpusfälle ersetzt; Replayabweichungen für D/V/S werden kategorieweise, für P einzeln freigegeben | **ja** |
| 7 | **Featherless-Modell für Stufe 5b:** welches Modell tatsächlich gespielt wird | Nutzer benennt das Modell |
| 8 | **Budget Stufe 5** (5a + 5b, Obergrenze 1,0 USD) nach Abschluss von Paket 5 | **freigeben, sobald die technische Abnahme bestanden ist** |
| 9 | **Kanontext:** Nach der Annahme werden die alten Bewegungs-, Orts- und Belegabschnitte (.190, .245, .277, .286) durch die P/D/V/S-Tabelle und §13.3–§13.4 ersetzt | **ja, erst nach Annahme** |
| 10 | **Spätere Aufträge, außerhalb dieses Umbaus:** Atlas-Overlay mit Namensindex und eine größere Welterweiterung | **zurückstellen**, nach der Abnahme gesondert entscheiden |

Die Implementierung beginnt erst nach dem Zurücksetzen des Kontingents und einer gesonderten Freigabe.

---

<a id="14--nutzerentscheidungen-zur-abschlussfassung"></a>

## 14 · Nutzerentscheidungen zur Abschlussfassung

**08.12.2026 · Fachplan freigegeben, keine Produktimplementierung freigegeben.** Nutzerentscheidungen 1–10 nach der GPT-Abschlussprüfung von §13 (Commit `c9733165`); Optionen A/B/C beziehen sich auf die dem Nutzer erläuterten Wahlmöglichkeiten. §13 bleibt die einzige technische Planfassung; dieser Abschnitt dokumentiert die Freigabe und verbindliche Präzisierungen. ENT-409/410 bleiben Grundlage, ENT-411–417 führen die Entscheidungen fort.

| Nr. | Wahl | Entscheidung und Abgrenzung |
|---|---|---|
| 1 | A | §13 einschließlich der letzten GPT-Leitplanken als maßgeblichen Fachplan freigeben; keine weitere allgemeine Architekturforschung. Keine Freigabe zur Implementierung, zum Branchanlegen, Merge oder Spieltest. |
| 2 | B | Hybrid nach Claude: offene Reise mit Standardankunft und erzähltem Halt; gekoppelte, ausdrücklich gewählte Handlungsfolge mechanisch vorab, PULSE und echte Voraussetzungen bleiben verbindlich. Keine Umgehung erforderlicher NPC-Zustimmung, Begleitung, Zugang oder anderer Bedingungen. |
| 3 | A | Im bisherigen Geldsystem: nicht darstellbares Gebot führt zum Gegenangebot, keine Rundung oder Buchung; Planner-Reparatur erweitert nie den Preiswillen. Die zunächst offen gelassene Währungs-, Angebots- und Zahlungsvereinfachung ist inzwischen durch ENT-417 (§13.2.3) als Planentscheidung geklärt; keine Produktimplementierung freigegeben. |
| 4 | A | Institutionelle Gebühren als Leistungen der Einrichtung vereinfachen; persönliche Zahlungen bleiben an eindeutige Empfänger gebunden, ausdrücklich gewählte Empfängerbedingungen gelten auch bei institutionellen Leistungen. |
| 5 | A | Ausgewachsen als Standard bei fehlender Lebensphasenangabe; ausdrücklich erzählte Jungtiere entsprechend behandeln. Questbedingungen, anrechenbare Kampfleistung und Schutz vor Doppelzählung erhalten. |
| 6 | A | Überholte technische Restriktionstests gezielt entfernen bzw. ersetzen, fachliche Schutztests beibehalten; erwartete D/V/S-Replayabweichungen begründet kategorienweise, geschützte mechanische Abweichungen einzeln prüfen. |
| 7 | C | Featherless-Spielmodell erst vor der natürlichen Abnahme festlegen. Kein zusätzlicher allgemeiner Modellvergleich. |
| 8 | B | Testbudget erst nach bestandener technischer Abnahme entscheiden; derzeit keine neue Providerfreigabe. 1 USD bleibt Empfehlung des Fachplans, kein genehmigter Betrag. |
| 9 | B | Aktiven Kanon nach erfolgreicher Umsetzung und Annahme konsolidieren; historische Entscheidungen und Belege erhalten. Bis dahin bestehender Produktkanon plus neue Entwicklungsrichtung. |
| 10 | B | Schlankes hybrides Gerüst im Architekturumbau, großer Atlas/Namensindex und umfangreiche Welterweiterung erst nach Architekturabnahme gesondert entscheiden. |

**Leitplanken aus der GPT-Abschlussprüfung:** Wiederherstellung gilt auch bei bekannter ID und fehlender Anwesenheit; keine ausdrücklich anderswo befindliche Person oder wartenden Begleiter versetzen. Jagdfortschritt aus tatsächlich anrechenbaren Kampfereignissen, nicht bloß Todesstatus; Reise- und erzählte Zeit nicht doppelt buchen. Fachliche Zustimmung und tatsächliche Voraussetzungen bleiben bei gekoppelten Reisen und institutionellen Gebühren wirksam. Diese Leitplanken konkretisieren §13, kein Auftrag für zusätzliche allgemeine Validatoren.

**Ergänzende Nutzerentscheidung (ENT-417):** Eine einzige Münzsorte Gold mit ganzzahligem abstraktem Guthaben, Standardwaren und kreative Narrator-Angebote einschließlich Dienstleistungen im gemeinsamen HUD/Freitext-Kaufpfad nach §13.2.3. Kein Preis- oder Balanceumbau, keine Lagerwirtschaft. Nach GPT-Nachprüfung ausdrücklich bestätigt: Gegenstandswerte unabhängig vom Handelspreis, Enginepreis nie ohne gedeckte Zustimmung abbuchen, andere Münzwörter in mechanisch relevanten Angaben nicht still übernehmen; Gold als einzige Währung konsequent in Weltlore und Modellkontexten verankern (§13.2.3, GPT-W-01–03). Damit ist die Wirtschaftsdiskussion zu Punkt 3 abgeschlossen. **Noch offen:** tatsächliches Featherless-Testmodell, spätere Budgetfreigabe und Implementierungsfreigabe. Die fünf Pakete aus §13.9 und begrenzte Abnahme aus §13.10 sind die freigegebene Planungsgrundlage. Keine weitere Architekturplanungsrunde notwendig; kein Beginn der Implementierung aus diesem Dokument allein.
