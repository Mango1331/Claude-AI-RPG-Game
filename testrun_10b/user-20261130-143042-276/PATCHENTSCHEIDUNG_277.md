# User21 – bestätigte Patchentscheidung .277 nach GPT-/Claude-Gegenreview

**30.11.2026 · Zielumfang beschlossen; Claude-Implementierungsauftrag im GPT-Chat vorbereitet, nicht gestartet oder umgesetzt.** Produktbasis .276 `d2a4ba58`, Entwicklungs-HEAD `572fc297`. Keine neue Spielfreigabe. Kein Eingriff in Produktcode, persönliche Kampagne oder aktuell geltenden Produktkanon. Statuspflege beim Etappenabschluss ausschließlich im zentralen Register.

[GPT-Erstreview](REVIEW.md) · [Unabhängiger Gegenreview](CODEX_GEGENREVIEW.md) · [Spielerfeedback](originals/feedback.txt) · [Gegenproben](gegenreview/probes_out.txt).

## Bestätigung des Nutzers (Wortlaut)

> Meine Designentscheidungen zu User21 und .277:
> E1: B – Organische Entdeckung
> E2: B – Gewöhnlicher Anteil bleibt
> E3: B – Nach erzählten Zügen schließen
> E4: C – Redundante HUDs ausblenden, Weltwissen erhalten
> Übernehme auch die zugehörigen GPT-Präzisierungen und bereite den Implementierungsauftrag für Claude vor.

<a name="e1"></a>

### E1-B – Organische Ortsentdeckung statt allgemeinem Regionswissen

Alaric kennt zunächst seinen tatsächlichen Standort, die in der Begrüßung genannte Startstadt und das Reich. Die örtliche Gilde ist ohne verpflichtende Suchzüge öffentlich auffindbar. Andere Ziele erst durch belegten Bericht, Gespräch, Karte, Gildeninformation oder Erkundung bekannt. Weltbestand, Spielerwissen, Narratorwissen und Erreichbarkeit getrennt; gemeinsame Wissensgrundlage für HUD, Freitext, #go und typisierte Auswahl. Keine doppelten Ortsidentitäten oder neuen Pflichtzüge; Ortswissen revisionssicher. K3 nur bei überschaubarem Eingriff in .277, sonst Ursache und Fachentscheidung gesondert vorlegen.

Register: [ENT-69](../../ideenregister/REGISTER.md#ent-69).

<a name="e2"></a>

### E2-B – Gewöhnlicher Geldanteil trotz reiner Sachbeutevereinbarung

Gildenvergütung und Sachbeute sind getrennt. Questbezogene Abrede ohne finanziellen Sonderanspruch zählt bei tatsächlicher Arbeit gewöhnlich. Nur ausdrücklich angenommene, belegte abweichende Vergütung verändert den Geldanspruch; eine ausschließlich als Bezahlung vereinbarte Sachbeute kann ihn ausschließen, aber niemals stillschweigend. Keine neue Vertragsarchitektur, wenn die Ausnahme nicht sicher im bestehenden Modell ausdrückbar ist. Abwesenheit, Tod, Austritt, erworbene Ansprüche und frühere Zahlung bewahren.

Register: [ENT-70](../../ideenregister/REGISTER.md#ent-70).

<a name="e3"></a>

### E3-B – Aktionsreiter beim Start erzählter Züge schließen

Nach erfolgreichem Start eines erzählten Zuges schließen, nicht erst nach Narration/Extraktion. Systemaktionen und Verwaltungsketten, Entwürfe, noch ausstehende Bestätigung und Fehlversuche lassen Reiter offen. Doppelklick-, Tastatur- und Generierungsschutz bewahren.

Register: [ENT-71](../../ideenregister/REGISTER.md#ent-71).

<a name="e4"></a>

### E4-C – Redundante alte HUDs ausblenden, Weltwissen erhalten

Redundante alte Charakter- und Party-HUDs standardmäßig ausblenden, gespeicherte historische Zustände nicht löschen. Optionale vollständige Wiederanzeige möglich. Einzigartige Weltinformationen zugänglich halten; vorher tatsächliche Felder vergleichen. Kampf-/Systemmeldungen, Kampfsteuerung, Zugkarte und nötiger Status bleiben. Charakterreiter auf Attribute/Kampfwerte, kompakte aufklappbare Fähigkeiten, Passive/Effekte konzentrieren; Verteilfläche entfernen, freie Punkte und #assign bleiben (ENT-40).

Register: [ENT-72](../../ideenregister/REGISTER.md#ent-72).

<a name="pakete"></a>

## Patchumfang und Abnahme

**K1 – Mechanik:** R2-01 Anteilsklasse bei Arbeit und Abrechnung (User21: 5 × 10 cp); Sachbeute nach E2. R2-02 legitimer Namenswissenserwerb und Teilnamen im Extractor und Engine-Modell; Identitätszeile nicht abschwächen, `memoryText()` und weitere Verbraucher verwenden bekanntes Etikett; keine Namenslecks. R2-03 eigene Begleiter nicht als Beobachter, Awareness unverändert; `scene.concealed` darf keine falsche Unsichtbarkeit gegenüber kooperierenden Gefährten erzeugen. R2-04 gemeinsame Eintrittsgruppe inklusive UI, Gate, Gebühren und Ankunft; keine Doppelzählung. Keine Reparatur des vorhandenen User21-Saves.

**K2 – UI:** Bestehendes Bronze-/Gold-Design und Balken unverändert; Orts- und Dungeonbeschriftungen kürzen, Charakterreiter entdoppeln (Werte, Kampfwerte, aufklappbare Skills, Passive/Effekte bleiben), schematische Karte ohne überlaufenden Text oder Linien unter Text, Kampfabschluss nur PC-Fortschritt; Begleiterdaten vollständig gebucht und im Partybereich zugänglich. Keine fremden #assign-Zeilen. Attributverteilfläche entfernen, #assign und Punktestand/Hinweis bleiben (ENT-40). Entwurfs- und Bestätigungsaktionen unterscheiden, responsive Checkboxen, E3 und E4. Systemmeldungen, Kampfbedienung, Zugkarte und Schutz gegen unbeabsichtigtes Senden erhalten.

**K3 – Ortswissen:** E1 wie oben; keine nur kosmetische Filterung. Bei größerem Eingriff K1/K2 sichern und K3 gesondert zur Entscheidung stellen. Kein unnötiger Ortsarchitekturumbau.

**Ausgeschlossen:** Dungeon-/Kampfbalance, Gruppenschleichen, Gruppenbeitritt, NPC-Beziehungsausbau, separat entschiedene Forschung B, D/F, E11/G1/R3a, Save-Migration, keine neuen Providerrequests. Keine Änderung des persönlichen ST-Profils. Kein Produktmerge oder neuer Remote-Branch. Mehrfacheinladung ist bereits Besitzstand; User21 UI-06/UI-02/UI-11 keine neuen Pflichtkorrekturen.

**Prüfung:** gezielte Rot-/Grün-Regressionen mit User21-Präfixen und Schutzfällen, volle reguläre Node-Suite am finalen Stand, gezielte isolierte ST-1.19.1-Smokes, neue Mock-Kampagne mit Start/Ortsentdeckung/Party/Dungeon, Save/Reload, Fortsetzung und Revision. Keine pauschale historische Vollprüfung. Natürliche Anwendung der Namensregel erst im nächsten persönlichen Test. Teilpakete auf dem vorhandenen Branch sichern und pushen; finale Produkt- und Vertragsversion konsistent, Abnahmebericht und konkrete Installationsänderungen auf main. Unabhängiger GPT-Diffreview und ausdrückliche persönliche Freigabe bleiben getrennt.

**Evidenz:** Claude-Gegenreview berichtet 9/9 Offline-Gegenproben. GPT prüfte Bericht, Ausgabe und relevante Produktpfade statisch, ohne die Proben erneut auszuführen. Zusätzliche GPT-Prüfpunkte: Erinnerungen mit tatsächlichem bekannten Namensetikett und `scene.concealed`-Darstellung gegenüber eigenen Gefährten. Kein neuer Laufzeitnachweis.

**Vorgesehene Claude-Einstellungen:** Opus 5.5, Extra hoch, Ultracode aus, Schnellmodus aus; bestehende User21-Gegenreview-Sitzung.
