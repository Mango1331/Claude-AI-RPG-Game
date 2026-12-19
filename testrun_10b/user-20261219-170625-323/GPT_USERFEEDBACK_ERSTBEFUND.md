# .323 – User-Spieltest Glasmere / Waybinder: Erstbefund 19.12.2026

**Stand .323, A0 cd2985d28ce861d1434055a5d26a191f50212e6b. Kein Produktpatch.** Drei Feedbackpunkte, davon zwei mit gemeinsamer Ursache. Originale des kurzen Runs wurden vom Nutzer hier bereitgestellt und lokal gelesen, nicht in diesem Commit als vollständige Rohdateien publiziert.

## Originalbefund (Nachricht 6, Turn 3)

- Neu gestarteter .323-Run, Mage / Waybinder, Flame Lance + Arcane Wave, Starter Runebook, Starter Light Robes. 50 Gold bei Erstellung. Reise über HUD direkt zur Gildenhalle von Glassmere.
- Narrator: „The clerk looked up, finished her stamp, and set it down. ‘Morning. Registering, taking work, or turning something in?’“ Im übrigen Text die Frau hinter dem Schalter und mehrere Gäste.
- Extractor `extract-6.4-sections`, erfolgreich/applied, 2 Deltas, 0 abgelehnt; `raw.expected["1"]={with:null,met:null}`, nur `place.reported` (loc.glassmere.guild_hall, gesehen, alaric_here:true) und `guild.branch`, beide seq 2. Kein person-Delta, keine entity.created/scene.entered für die Clerk, kein bestehender NPC in der Szene. `scene.moved` mit reset_present:true, Reise korrekt gebucht (5 min), Board/5 Listings korrekt gebucht. HUD wörtlich „Present: nobody besides Alaric“.
- Eigene Replay-Probe mit `foldChat(chat)`, `loadProductContent()`, `registrationClerks`, `deskStaff`, `boardHere`, `guild.registration`: at=loc.glassmere.guild_hall, present=["pc"], boardHere=true, membership=null, deskStaff=[], registrationClerks=[], registration(api)=null. Kein UI-Klick oder weiterer Spielzug ausgeführt.

## U39-01 (P1) – Gildenschalter / Registrierung unabhängig vom Extraktionsaussetzer robust machen

Die Figur fehlt NICHT wegen eines nicht ladenden Gelenkmodells: Der Extractor hat die erstmals sichtbare, direkt ansprechende Clerk nicht als Person extrahiert. Folglich ist keine Figur renderbar und der mechanische Register-Shortcut fehlt. `src/action_input.js:registrationClerks` verlangt vorhandenes, sichtbares und erkennbares Desk-Personal, `src/ui/stage/guild.js:registration` verbirgt bei 0 geeigneten NPCs den Shortcut. Diese sinnvolle Sichtbarkeits-/Hoheitsprüfung nicht einfach entfernen oder im UI einen falschen NPC erfinden.

Git-Diff .322 A0 65b5d6212 -> .323 bestätigt: keine Änderungen an Extractor, Guild-Entscheidungsmechanik, action_input.js oder relevanter Welterfassung; ausschließlich Bühne, Tests, Werkzeuge, Versionsdateien. Also keine nachweisliche durch .323 neu eingeführte Registrierungsregression, sondern eine bestehende Architekturabhängigkeit, jetzt im persönlichen Run offengelegt. Im älteren .320-Erstbesuch (User38, Glassmere/entsprechender Guild-Erstbesuch, Nachricht 6) wurde ein person-Delta erfasst, die Registry und die Figur konnten daher funktionieren. Keine neue Modell-/Promptqualitätsschätzung aus zwei Fällen.

Empfehlung: einen kleinen Engine-seitigen Abgleich des öffentlich zugänglichen Gildenschalters bei bestätigter Hallenankunft bzw. bestehender beschriebener Schalterbegegnung schaffen. Engine-besessene Routine und mögliche stabile Personalidentität verwenden; vorhandene öffentlich bekannte Clerk wiederverwenden, neue nur bei tatsächlich verfügbarer Schalterfunktion, keine Duplikate/teleportierenden abwesenden Personen/Enthüllungen, keine versteckte Registrierung. Narrator/Extractor sollen am selben öffentlich sichtbaren Subjekt arbeiten; bei einer fehlenden Person-Extraktion bleibt der mechanisch angebotene Schalter funktionsfähig. Alternativ einen klar bezeichneten, mechanischen Schalter-Desk-Shortcut ohne falschen NPC und eine gesicherte Figurennachführung – Architektur vor Umsetzung prüfen. Kein pauschales Ignorieren der vorhandenen Sichtbarkeit, keine zusätzlichen kostenpflichtigen Modellaufrufe und keine automatische Abbuchung. Nutzer muss explizit registrieren.

Regression: Originalfall mit den zwei exakt vorliegenden Deltas; bestätigte Hallenankunft ohne NPC-Delta → verfügbarer Schalter, Registeraktion und plausible animierte Clerk; normal vollständig extrahierte Person, Wiederbesuch, bereits registrierter PC, kein Hallenbesuch, nicht verfügbarer/verborgener Clerk, doppelte Klicks, exakt eine Gebühr und eine Platte. Auch die nächste freie Interaktion soll einen bereits gespeicherten .323-Spielstand heilen können. Freitext-Workaround für Nutzer: ausdrücklich zur Clerk treten, sich vorstellen und um Registrierung bitten (keine Garantie, dass erneute Extraktion die Person erfasst).

## U39-02 (P2) – Runebook im Alltag, Halte- und Trageanimation

Nutzer bemängelt Halteanimation des Buches. Codeprüfung ergibt einen zusätzlichen konkreten Renderfehler:
- `portrait` auf dem original rekonstruierten State: weapon=focus, book=true, stowed=true (Alltagsbühne frame.js setzt stowed).
- `rig.js` setzt paint.book und paint.stowed gleichzeitig, übergibt die tatsächliche Fokusfamilie. `rig-drawing.js:person` zeichnet bei stowed den Fokus via `propArt(weapon)` (Fokuskristall statt Buch), leert danach weapon, reicht book aber unverändert an die Arme; `arm` zeichnet trotz leerer Waffe via propArt('book') das Buch in der Hand.
- Eigene Probe: `rig(p)` enthält gleichzeitig exakte propArt('book') und propArt('focus'), zwei data-joint="crystal"; `rig({...p,stowed:false})` enthält Buch, aber keinen falschen Fokus. Diese konkrete Doppelanzeige entstand mit der neuen Buchdarstellung (in .322 fehlte paint.book/Book-Arm-Argument), unabhängig von U39-01.
- Held pose nutzt generischen focus-Rest, freie Hand und Pose nicht explizit auf Buch abgestimmt. Das ist eine nachvollziehbare Designlücke, nicht allein anhand der Logs beweisbarer optischer Fehler. Keine eigenständige Live-Animation gesichtet.

Empfehlung: Buch als eigene rein visuelle Requisite und passende Haltepose (auf Unterarm/Hand, kompakt am Körper, stabiler Seitenwinkel; korrekte freie Hand beim Wirken, natürliche Atem-/Tragebewegung, sinnvoll verstaut und kein Fokuskristall). In Alltag, Reise, Gilde, Heldenatelier und Kampf konsistent; nur ein sichtbares Buch bzw. richtige Requisite und eindeutige Anker, dynamische Spellrezepte und Mechanik unverändert. Tests mit Waybinder aus Originalzustand: stowed/held, Gespräch/idle/reise, beide Hände und Buchanker, Zaubern/Verstauen, Waffentausch. Keine neue Balance-Simulation.

## Originalreferenzen

- Avereth Engine Test v4 - 2026-12-19@17h06m25s874ms.jsonl · SHA-256 9ca2cda6c4ef47eccf2e1453e477597c638c35a2def814806b721208bc6e0592
- avereth-events-[_Avereth Engine Test v4.png_,_Avereth Engine Test v4 - 2026-12-19@17h06m25s874ms_].json · SHA-256 386bef18b3d8f76e6f9427b03e2714a90d28fe38c44e1dacfbf7c73424c3ac77
- Userfeedback Spielgefühl(20261219-160902).txt · SHA-256 135e37b52835cc8d96a1e55707cf00398de549084c09a411f9c779fe4efb44c5

**Keine Änderung am Produkt.** Befunde sind gezielt und sollen nicht zu neuer Großüberarbeitung oder Neuanfang des Runs führen.
