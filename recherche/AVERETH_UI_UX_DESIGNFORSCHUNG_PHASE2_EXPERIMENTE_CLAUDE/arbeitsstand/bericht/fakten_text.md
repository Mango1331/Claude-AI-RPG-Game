**Faktenprüfung.** Ein vierter Agent hat 45 Zahlen- und Funktionsangaben aus den vier Entwürfen nachgeprüft: an der Engine .289, am Medienkatalog und an User30, mit eigenen Zählskripten, nur lesend. 27 Angaben sind bestätigt, 13 teilweise richtig, 5 falsch.

- **Bestätigt sind alle Zählungen aus User30**, auf die sich V4 und die Jury stützen. Sie gelten für den Zwischenstand bis Nachricht 198 (99 Eingaben). Der ganze Lauf ging bis Nachricht 264.
  - 31 Ankünfte, alle im Antwort-Record, also erst nach der Erzählung gebucht.
  - 13 Kämpfe, alle im Spielerzug gebucht. 10 davon beginnen und enden im selben Zug.
  - Stufenaufstiege nur im Spielerzug.
  - 3 Rasten, alle als Systemfenster ohne Erzählung.
  - 5 von 7 Nachrichten mit neuem Angebot sind Antworten, also Weltabgleich.
  - Auch das Medienpaket stimmt: 97 Hintergründe, davon 85 verschiedene Bilder, 15 Musikstücke, 11 Umgebungsklänge.
- **Die Zeiten stimmen nur zum Teil.**
  - **„4–6 s bis zum ersten Token“ ist falsch.** Der Wert ist eine Hypothese aus dem .283-Bericht und wurde nie gemessen. In deinem Profil ist Streaming aus, in User30 liefen alle 208 Modellanfragen ohne Stream. Die Erzählung erscheint deshalb als Ganzes, im Median rund 27 s nach dem Senden.
  - Der Weltabgleich dauerte in User30 im Median 15 s, bei Ankünften 17 s. Die oft zitierten 23,5 s stammen aus User20.
  - Vom Senden bis zur gebuchten Ankunft vergehen im Median 49 s.
- **Echte Fehler in den Entwürfen:**
  - `place.visited` enthält nur den ersten Besuch und fehlt an den meisten Orten. Ein „zuletzt hier: Tag 6“ lässt sich daraus nicht lesen.
  - V1 bis V3 lassen bei Reisen Tintenspur, Sonnenbogen oder Wanderband schon vor der Erzählung zur Ankunft laufen. Ankunft und Reisezeit bucht aber erst der Weltabgleich.
  - V1 nennt die Rast einen erzählten Zug. Über das HUD ist sie eine Systemaktion und wird nur erzählt, wenn sich ein PULSE-Fenster öffnet.
  - V2 nennt als Rastdauern die Lerndauern. Die echten Voreinstellungen sind 30 min, 1 h, 2 h, bis Tagesanbruch (06:00), bis zum Morgen (08:00) und eine eigene Dauer.
  - `atmosphereSituation` verspricht nur eng, nichts Verborgenes zu lesen, und wird nur auf Reinheit getestet. `combatSituation` liest den Boss-Typ aus verborgenen Kampfdaten. Für die Musik ist das so gewollt. Als Bühnenweiche oder Boss-Titelkarte bräuchte es eine eigene Wissensprüfung.
- **Widerspruch zu den gebauten Prototypen.** V2 und V3 wählen Figuren nach Monsteranker, Körperbau oder Beruf aus den Wahrheitsdaten. Genau diese Quellen hatte ich im Prototyp als Wissensleck entfernt (X22). Körperbau-Kategorien wie „Vierbeiner“ gibt es in der Engine nicht.

**Was ich daraufhin geändert habe:**
- Alle Aussagen über einen „Vorlauf bis zum ersten Token“ beziehen sich jetzt auf die tatsächliche Wartezeit bis zur Erzählung (3.2, 4.4, 4.5, 7.3). Die Frage E10 empfiehlt deshalb „Bühne sofort“ als Standard, solange Streaming aus ist.
- Die Reisezeile in 4.6 zeigt während der Reise nur das gewählte Ziel. Ankunft und Spur kommen erst nach dem Weltabgleich.
- Die Tintenspur in 3.3 ist als abzuleitende Funktion markiert.
- Die V4-Zahlen in 4.2, 7.5 und bei E20 und E25 nennen die nachgezählten Werte.
- Im Prototyp hatte ich selbst Rastdauern erfunden („4 Stunden“). Er nutzt jetzt dieselben Voreinstellungen wie das Produkt, Bild 17 ist neu aufgenommen.
- Die Ergebnisse der Faktenprüfung stehen vollständig in `daten/faktenpruefung_visionen.json`.
