# Avereth – GPT-Abschlussprüfung des Fachplans V3 (R1–R4)

**03.12.2026 · Prüfobjekt:** [Fachplan V3 `d74a2871`](AVERETH_FACHPLAN_EINHEITLICHE_REISE_ORT_SZENE.md), Git-Blob `c9c9824583aeb2c7618993d66ab620b63391c05c` · **Vergleich:** [GPT-Restreview V2](AVERETH_FACHPLAN_EINHEITLICHE_REISE_ORT_SZENE_GPT_RESTREVIEW.md) · **Produktpin:** [`.284 / 0fe1ba53`](https://github.com/Mango1331/Claude-AI-RPG-Game/tree/0fe1ba5371028100da6ed72fd8d30c2206f669a5/avereth-engine).

**Prüfumfang:** Korrekturfassung und Änderungsdifferenz V2→V3 vollständig gelesen, die vier Aufträge R1–R4 gegen die tatsächlichen Planstellen, Originalfälle und relevante `.284`-Codepfade abgeglichen. **Statische Prüfung; keine eigenen Node-/ST-/Providerläufe. Keine Produktänderung.**

## Ergebnis

**Architektur-GO und grundsätzlich fachplanreif.** Die vier Korrekturen sind aufgenommen. **Zwei eng begrenzte Präzisierungen vor dem jeweiligen Implementierungsschritt erforderlich.** Kein weiterer Grundsatzentwurf, keine neue Planvollprüfung nötig.

| Auftrag | Ergebnis | Begründung |
|---|---|---|
| **R1 Händlersuche** | **weitgehend erledigt; Präzisierung nötig** | Aus dem Gebäude ohne eigenen Ausgangsbefehl ist jetzt ausdrücklich ein einziger `exit + search`-Schritt zulässig; aus der Stadtstraße `local.search`. Früherer `FINDS`-Rücksprung und die Widerspruchszeile sind behandelt. **Aber:** Der Betriebserkennungsmaßstab ist noch zu eng und die FINDS-Zeile widerspricht ihm teilweise. |
| **R2 mehrere Bewegungen** | **weitgehend erledigt; Präzisierung nötig** | Keine automatische Gutschrift des frühesten offenen Schritts. `arrive.step`, Quittungen, Anker und Bedingungen sind positive Belege. Bei gleicher Ortsberechtigung aller Kandidaten bleibt ein sicherer gemeinsamer Endort möglich. **Aber:** Die pauschale Mitnahme von Begleitern und Zeit ist ohne ermittelten Schritt nicht stets eindeutig. |
| **R3 neue Ersatzorte bei Annäherung** | **erledigt, mit Schutzprüfung bei E1** | Ungebundene Erstentdeckung nur bei Suche oder ausdrücklich gewähltem Ziel, eine reine Standpunkt-Annäherung bindet keinen fremden neuen Ort. Der zulässige eindeutige Anker als Fallback ist für User25 wichtig, darf aber nie einen ausdrücklich anderen Fokus übersteuern. |
| **R4 mehrere neue Orte** | **erledigt** | Je Schritt höchstens ein neu erzeugter ungebundener Endort; weitere tatsächlich erreichte Wegpunkte nur bekannte oder gebundene Orte; Negativfall T13 vorhanden. |

### Präzisierung P1 zu R1 – Betriebserkennung und übereinstimmende Narratorzeilen

Fachplan §3.2 verwendet `placeTrade` als Nachweis, dass der erreichte Ort ein Betrieb ist. [`settlement.js:118–131`](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/0fe1ba5371028100da6ed72fd8d30c2206f669a5/avereth-engine/src/v4/settlement.js#L118) bezeichnet diese Funktion selbst als **Anzeige-/Hintergrundfunktion, keine Spielregel**. Sie erkennt nur einen Gewerbezweig aus `rules.settlements.trades[].words`. Ein neu eingeführter NPC mit generischer Rolle `merchant` oder `trader` ist damit **nicht verlässlich erkannt**, denn diese generischen Begriffe sind in `shop_words`, nicht in allen Gewerbe-Regex enthalten. Zudem sieht der bisherige `tradeWalkEnd` bei seiner Ankunftsprüfung nur den bis dahin aufgebauten Zustand; eine erst *danach* in der Antwort kommende `person.new` ist noch nicht darin. Die Formulierung „wie heute tradeWalkEnd“ ist insoweit nicht belegt.

**Präzisieren:** `placeTrade` darf ein **positives** Zeichen für einen Betrieb sein, nicht der ausschließliche Zutrittsnachweis. Die neue Auflösung muss auch eindeutig etablierte Händler-/Verkaufsrollen oder tatsächlich im Bericht belegtes Geschäft anhand der gesamten aktuellen Antwort ohne neue Wortlisten berücksichtigen, ohne eine beliebige Privatwohnung freizugeben. Eine neue `person.new.role=merchant` darf nicht daran scheitern, dass der Laden „The Copper Lantern“ heißt und keiner Handelsfamilie zugeordnet ist. Vor der Ortsanlage nötige Berichtssignale müssen aus dem **strukturierten X-Bericht vorab geprüft**, nicht aus noch nicht gefalteten Personen im World-Zustand gelesen werden.

Die neue `FINDS`-Zeile in §3.7 enthält weiterhin „**open and fits**“. Das widerspricht N2/§3.2, wonach ein **anderer Warenzweig** akzeptabel ist. Auf „open business“ bzw. „open and reachable“ angleichen, keine Passungspflicht einführen.

**Gezielter Test T10 ergänzen:** generisch benannter neuer Laden + nachfolgende `person.new` mit `role: merchant` → Ankunft zulässig und Händler anwesend; beliebiges Privathaus ohne Geschäftshinweis → nicht gebucht. Händler eines anderen Warenzweigs bleibt zulässig.

### Präzisierung P2 zu R2 – Mehrdeutige Ankunft und Begleiter/Zeit

§4.2 Schritt 6 erlaubt die Positionsbuchung, sobald alle infrage kommenden Schritte den Ort zulassen, nennt dabei aber ausdrücklich **„Begleiter, Zeit des lokalen Wegs“**. Zwei alternative Schritte können jedoch verschiedene `with`/`solo`-Begrenzungen, PULSE- oder Zeitvoraussetzungen besitzen. Die gleiche erlaubte Orts-ID belegt **nicht**, welche Begleiter mitgingen oder welche Strecke/Zeit autorisiert war.

**Präzisieren:** Ohne eindeutige Schrittzuordnung dürfen nur diejenigen Folgen gebucht werden, die **allen** verbleibenden Schritten gemeinsam und jeweils durch die Erzählung belegt sind. Ortsankunft kann bei identischer Ortsberechtigung zulässig sein; Begleiter, Zeit-/PULSE-Folgen, Sperrprüfung, Bedingung, Zielgutschrift und andere schrittgebundene Folgen dürfen nicht beliebig von einem Kandidaten übernommen werden. Ist die gemeinsame Autorität für eine zwingende Voraussetzung nicht nachweisbar, bleibt die betroffene Folge ungebucht; kein zusätzlicher Standard-Provideraufruf. Dies ist eine Erweiterung von T11, keine neue Testserie.

**Gezielter Test T11 ergänzen:** zwei erlaubte lokale Schritte zum gleichen Ort, einer `solo`, einer mit Begleiter; kein `arrive.step` → keine unbelegte Begleiterankunft oder doppelte Zeit, keine falsche Schrittgutschrift.

### R3-Restbeobachtung (kein zusätzlicher Planblocker)

Die „genau ein offener Anker“-Eindeutigkeit in §3.2 ist ein bewusstes Kompatibilitätsmittel für das archivierte User25-M21-Command ohne explizites `mark`. Sie muss die ausdrückliche **andere** Wahl des Spielers respektieren: ein vorhandener einzelner Wolfsspuren-Anker ist keine Erlaubnis, aus einer Annäherung an den Tresen zum Bau zu reisen. Das ist innerhalb des E1-T12-Negativfalls zu prüfen. Nach E3 soll die explizite Mark-Bindung solche Unklarheiten vermeiden.

## Freigabe und praktische Fortsetzung

- Die Kernrichtung (gebundene Bewegung vor N, verbindlicher Endpunkt nach X, ein Schreiber, sichere Schwellen und örtlich korrekte Folgedeltas) ist bestätigt.
- **P1 und P2** sind vor Umsetzung ihres jeweiligen Anwendungsfalls zu präzisieren; R3-T12 als Schutzprobe, R4 ohne neue Auflage.
- Nutzerentscheidungen **N1** (plausible Standardzeiten) und **N2** (aktive Suche darf ins Geschäft; Frage bewegt nicht) bleiben unverändert.
- Kein weiterer vollständiger Forschungs-/Review-Zyklus. Präzisierungen in den bestehenden Fachplan integrieren oder unmittelbar als bindende Ergänzung in E0/E1/E2 vorsehen. Danach Etappenimplementierung nur auf ausdrücklichen Auftrag; technische Abnahme und unabhängiger Diffreview wie üblich. Keine neue Modellserie allein für die Planfreigabe.

**Grenze:** Der Review beweist keine Laufzeitverbesserung. Parser, PULSE, Ortsidentität, Anwesenheit, Revision und Vollpfad müssen die geplanten Tests erst bestehen.
