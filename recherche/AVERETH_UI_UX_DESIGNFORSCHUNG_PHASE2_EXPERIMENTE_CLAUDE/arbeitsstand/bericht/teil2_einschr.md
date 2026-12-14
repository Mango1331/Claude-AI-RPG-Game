Ein Prüfagent hat die 77 Meldungen auf **24 Wurzeln** zurückgeführt. Die Wurzeln fallen in vier Klassen. Die Klasse entscheidet, wer eine Einschränkung aufheben kann:

| Klasse | Wurzeln | Aufheben kann sie … |
|---|---|---|
| **(a) Deine Entscheidungen, unabhängig vom Host** | Masterplan D1 (nur Layout A), F3 (Kampfsteuerung nur in der letzten Kampfnachricht), F4 (Alt-HUDs in den Antworten), ENT-310 und Kanon K4 (Kampflinie passiv), ENT-40 (Verteilfläche entfernt), ENT-71 (Reiter schließen beim Erzählen), Leitregel 2 (ein Hauptpanel, 6–8 Hauptaktionen, offen höchstens 46 % Fensterhöhe), Masterplan §6.1 (kein Popup, kein MessageFormatter, keine Quick Replies) | nur du, unter anderem mit E1, E2, E6, E9 und E21 |
| **(b) ST-Grenzen, die schon ein Overlay aufhebt** | Platz in der Chatspalte (760 px), HUD in `.mes_text` (DOMPurify, Überschreiben bei Edit und Swipe), Hintergrund über `#bg1`, Deckkraft aus dem ST-Theme, Tasten (ST belegt Pfeile und Escape), Lage der Audioleiste | ein Overlay (Stufe 2 aus Phase 1) |
| **(c) ST-Dienste, die erst ein eigener Client ablöst** | Swipe und Edit als einzige Revision, World Info und `setExtensionPrompt`, Begrüßung mit Makros, Character Description, Versionspin 1.19.1, Sendestrecke über `#send_form` | erst ein eigener Client (Stufe 3) |
| **(d) Code ohne bindende Entscheidung** | Brett, Tor und Reise als Einmal-Systemkarten; Handel mit Einzelauswahl; Verhandeln verwirft die Auswahl; verfallende Zahlungskarten; Party und Personen nur als Reiter bzw. nur für Anwesende; Erstellung als Systempanel; Tests an ST-DOM-Selektoren | eine Codeänderung, heute schon. Mehrere typisierte Auswahlen je Nachricht (UI-30) bräuchten zusätzlich eine Engine-Entscheidung |

Am häufigsten genannt wurden Leitregel 2, F3, das HUD in der Nachricht, die Party nur als Reiter und die Engine-Ausgabe als Einmalnachricht (je 5 Meldungen).

**Daraus folgt:** Ein großer Teil der Einschränkungen ist keine Engine-Wahrheit. Er folgt aus D1 und aus dem ST-Host.
- Klasse (d) ließe sich sofort angehen, ohne eine deiner Entscheidungen zu berühren.
- Klasse (b) fällt mit einem Overlay, Klasse (c) erst mit einem eigenen Client.
- Ein Grundsatz bleibt in jeder Form bestehen: „ein Zug = eine Nachricht = ein Record“. Das ist Engine-Architektur, kein Host-Zwang. Ändern kann sich nur seine Darstellung.

**Falsch zitierte Quellen.** Die Prüfung fand in den Meldungen 17 schiefe oder falsche Quellenangaben. Die drei schwersten:
- **AE 67** verkehrt die Quelle: „große Ansichten nur als ST-Popup“. Der Masterplan schließt die Popup-API gerade aus.
- **AE 26** nennt die Auftragsliste „nur als Textpanel per `#quests`“. In .289 gibt es längst den Reiter „Aufträge“.
- **AE 31** sagt, der Partystatus sei nicht gleichzeitig sichtbar. Die Statusleiste zeigt Begleitermarken mit Modus und HP.

Diese Fehlmeldungen sind in der Wurzeltabelle schon berücksichtigt. Zwei Einwände der Meldungen treffen dagegen meinen Phase-1-Bericht (UX-62 und UX-37). Sie stehen jetzt in 1.4.
