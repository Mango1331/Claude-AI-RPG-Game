## 8. Offene Entscheidungen für dich

Hier steht, was **nur du** entscheiden kannst. Jede Frage nennt die heute geltende Festlegung, die Optionen und meine Empfehlung. Nichts davon ist vorentschieden. Am besten beantwortest du die Fragen nach dem Ausprobieren der Prototypen.

### 8.1 Grundsatzfragen

| # | Frage | Heute gilt | Optionen | Meine Empfehlung |
|---|---|---|---|---|
| **E1** | Soll Avereth einen **vollflächigen Spielrahmen** bekommen statt nur Layout A? | D1: ausschließlich Layout A (ENT-25) | a) Layout A bleibt · b) A+ als Zwischenstufe · c) Rahmen-Experiment in der ST-Sandbox, danach Entscheidung · d) direkt Rahmen im Produkt | **c)** – erst die Sandbox (Kapitel 7.3, Schritt 2), dann D1 neu fassen |
| **E2** | Soll die **Kampfbühne die Kampfsteuerung** sein (Ziel per Klick auf die Figur)? | F3: Kampfbedienung in der letzten Kampfnachricht; ENT-310: passive Übersicht ohne Zielknöpfe | a) bleibt wie heute · b) Bühne als einzige Kampfsteuerung, Kampfnachricht wird Protokoll · c) beides parallel | **b)** – ein Entwurf, ein Sendepfad, eine Steuerfläche. c) wäre die „parallele Kampfsteuerung“, vor der das GPT-Review zu Recht warnt |
| **E3** | Wo lebt die **Erzählung**? | Chat-Spalte von ST | a) feste Lesespalte neben der Bühne (im Prototyp erprobt) oder darunter (nicht gebaut) · b) VN-Leseband als Standard · c) je Modus ein anderer Platz · d) a) mit zuschaltbarem Kino-Modus und einklappbarer Spalte („Überflieger“) | **d)**, Spalte neben der Bühne. Eingeklappt zeigt sie mindestens den ersten Absatz, weil Such- und Fährtenergebnisse nur in der Prosa stehen (ENT-446) |
| **E4** | Welcher **Figurenstil**? | – (keine Figuren) | a) Scherenschnitt mit Goldkante · b) CSS-Token/Kartenfiguren · c) Pixel-Sprites (CC0) · d) gemalte Porträts | **erst ein Stil-A/B** am selben Kampf (Kapitel 7.3, Schritt 1). Meine Vermutung: a) wirkt über den vorhandenen Hintergründen am geschlossensten |
| **E5** | **Modusbildschirme** oder durchgehender Rahmen? | – | a) durchgehender Rahmen mit Wechselbühne · b) eigene Vollbildschirme je Modus · c) Rahmen, nur Kampf mit eigener großer Bühne | **a)**, mit atmenden Flügeln im Kampf |

### 8.2 Einzelfragen zu bestehenden Festlegungen

| # | Frage | Heute gilt | Meine Empfehlung |
|---|---|---|---|
| **E6** | Soll beim Aufstieg eine **Verteilfläche mit Live-Vorschau** zurückkommen? | ENT-40: nach deinem User21-Feedback entfernt; nur `#assign` | Probier sie im Prototyp (Szene „Stufe 4“). Wenn sie dich nicht umstimmt, bleibt es bei `#assign`. Ich habe keine starke Präferenz. |
| **E7** | **Globale Spieltasten** (1–8, C I J P Q M)? | Masterplan §6.3: keine globalen Kürzel, die ST belegt | Nur bei offenem Spielrahmen und ohne Textfokus, abschaltbar |
| **E8** | **Deckende Flächen** (94–96 %) oder dunkles Glas über Bildern? | Masterplan §6.3 | Glas mit geprüftem Kontrast je Bildmotiv; Lesespalte bleibt deckend |
| **E9** | Dürfen **MessageFormatter** und **Popup-API** von ST genutzt werden? | Masterplan §6.1: nicht genutzt | Ja, für Stichwort-Links und Bücher. Quick Replies, Function Calling und Tracker weiter nicht |
| **E10** | **Spannung vs. Sofortinfo:** Soll die Bühne gebuchte Ergebnisse (Treffer, Fallen) zeigen, bevor die Erzählung sie erzählt? | – | Einstellung „Bühne sofort / mit der Erzählung / erst nach dem Lesen“. Standard „sofort“, solange Streaming aus ist: sonst stünde die Bühne im Median rund 27 s still. Mit Streaming wäre „mit dem ersten Text“ der bessere Standard |
| **E11** | Soll man in der Charaktererstellung den **Namen** wählen können? | `campaign_start.json`: Alaric Red, fest | Kanonfrage, keine UI-Frage. Ich würde den Namen fest lassen |
| **E12** | **Atlas-Form**: radial, Ortspfad mit Listen oder Kartentisch? | – | Ortspfad + Ebenen + Liste mit Quellsiegeln für den Alltag, Kartentisch nur während einer Reise. Der radiale Atlas hat am wenigsten überzeugt |
| **E13** | Soll ein **Entwurf während des Weltabgleichs vorgemerkt** werden können (Senden bleibt gesperrt)? | Sperrregel aus `actionStatusView` | Ja, mit Neuprüfung gegen `base_revision`. Braucht eine fachliche Freigabe |
| **E17** | Wie erscheint eine **HUD-Handlung im Chat**: als kurze Handlungsmarke oder weiter als englischer Spielersatz? | englischer Spielersatz; `extra.display_text` verwaltet die Runtime | Handlungsmarke als reine Anzeige aus `avereth_action_input`, ohne in `display_text` zu schreiben. Der Spielersatz bleibt, was das Modell liest |
| **E18** | **Bewegung und Rituale:** Profil Voll, Ruhig oder Aus als Standard? Titelkarten nur beim Erstbesuch, immer oder nie? | – | Standard „Ruhig“, Titelkarte nur beim Erstbesuch, höchstens ein Ritual je Zug. Jede Animation endet mit jeder Taste und verdeckt nie Text |
| **E19** | **Rechter Flügel:** kompakte Liste aller Anwesenden mit Aktionen (bewusst doppelt zur Bühne) oder nur ein Inspektor nach Auswahl? | Leitregel „nichts doppelt“ | Liste mit Inspektor darüber. Häufige Handlungen bleiben ein Klick; die Liste ist zugleich der Weg ohne Bühne und ohne Maus |
| **E20** | Ist der ehrliche **Reise-Schwellenzustand** (die Ankunft erscheint erst mit dem Weltabgleich; in User30 waren alle 31 Ankünfte in der Antwort gebucht, im Median 49 s nach dem Senden) erträglich? | FP-03: Die Ankunft wird nach der Erzählung gebucht. ENT-24 (verworfen): keine Ankunft vor der Erzählung. ENT-412: nur gekoppelte Wege werden vorab gebucht | Erst am Prototyp spüren. Wenn er stört, nur die Darstellung verbessern: Weg-Banner mit Ziel, Titelkarte bei der Ankunft. Eine frühere Ankunftsbuchung hast du verworfen (ENT-24). Laut Register wird sie nur bei mindestens 3 Verlusten je 100 GO-Schritte wieder geöffnet, also aus Messdaten, nicht aus einem Eindruck am Prototyp |
| **E21** | Ab wann werden die **Alt-HUDs** in den Antworten ausgeblendet, wenn ein Rahmen steht? | F4 und ENT-72: Charakter- und Partypanel ausgeblendet, Weltpanel bleibt | Mit dem Rahmen auch das Weltpanel ausblenden, im Rückfallmodus A wieder zeigen |
| **E22** | Ein **zweites Register** (kühles System-Glas) neben Bronze und Gold? | D2: ein Bronze-/Gold-Designsystem | Als Studie ja (Kapitel 4.4, „Zwei Register“). Erst nach dem Stiltest entscheiden |
| **E23** | Sollen **Hintergründe generischer Orte beim Wiederbesuch** weiter wechseln, oder steht jeder Ort fest auf seinem Bild? | ENT-385 (O1-B): generische Nebenorte rotieren bei bestätigter neuer Ankunft | Auf einer Bühne fällt ein wechselndes Bild stärker auf als heute im Hintergrund. Ich würde es nach dem Stiltest am Prototyp entscheiden, nicht vorher |
| **E24** | **Gesichter:** nur Alaric, Party und von dir selbst besetzte NPCs, generische Rollenporträts oder gar keine Gesichter? | – (keine Porträts außer Alaric) | Alaric und Party mit Porträt, alle anderen als Figur mit Identitätsmarke (Farbe, Initial). Eine Besetzungsliste für wichtige NPCs nur als Option |
| **E25** | Soll ein **Kampf, der im selben Zug endet**, nur einen kurzen Kampfklang über der Ortsmusik bekommen statt voller Kampfmusik? | Musikwahl nach Situation (`audio_select.js`) | Ja, als Klangtupfer im Musikkanal mit kurzem Absenken. Sonst wechselt die Musik bei den meisten Kämpfen (User30: 10 von 13) binnen Sekunden hin und zurück. Ein eigener dritter Kanal für Ereignisklänge widerspräche UI-I7 und ENT-387 (zwei Kanäle) und bräuchte eine eigene Entscheidung |

### 8.3 Register und Produktpflege

| # | Frage | Meine Empfehlung |
|---|---|---|
| **E14** | Soll die **Registerneubewertung** (Kapitel 2, `REGISTER_NEUBEWERTUNG.md`) ins kanonische Register übernommen werden: Kategorien, fehlende Ideen, Prüfvermerke? | Erst nach E1 und E2. Vorher würde sie Entscheidungen vorwegnehmen. Die fehlenden Ideen mit Wert „hoch“ könnten schon jetzt als Forschungseinträge aufgenommen werden. |
| **E15** | Sollen die **Produktbefunde** aus 7.4 (HUD-Leck und Personenkarten-Leck, Rollenregel, Smoke-Modi, `#assign`-Zugkarte) in die nächste Produktrunde? | Ja, zumindest die beiden Lecks und die Rollenregel. Alle drei sind klein und betreffen Spielerwissen. |
| **E16** | Sollen die Prototypen als Werkzeug weiterleben, etwa als Testbühne für neue Engine-Versionen? | Ja. Mit dem Bauskript und der Klickprüfung lassen sie sich für jede Engine-Version neu erzeugen. Sie zeigen sofort, ob die Ansichtsmodelle noch tragen. |
