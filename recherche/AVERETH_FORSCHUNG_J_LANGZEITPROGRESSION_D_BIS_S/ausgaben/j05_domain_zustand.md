# J05 · Domain als gefalteter Zustand (Ausgabe)

13/13 Prüfungen grün.

| Prüfung | Ergebnis |
|---|---|
| Rangschwelle: ein D-Rang kann keine Domain errichten | grün |
| Ankündigung: ohne Vorbereitung im vorigen Zug keine Domain | grün |
| Geschlossene Liste: verbotene Regelstelle wird abgelehnt | grün |
| Errichten nach Ankündigung bucht genau ein Ereignis | grün |
| Nur eine Domain je Inhaber | grün |
| Handlungsfähigkeit: niedrigere Ränge behalten alle Aktionsarten, nur der Bandschritt wird teurer | grün |
| Unterhalt: Ressource wird je Runde gebucht, bei Mangel kollabiert die Domain | grün |
| Kollaps bei Kampfunfähigkeit des Inhabers | grün |
| Zusammenstoß: im gemeinsamen Band gilt keines der beiden Gesetze | grün |
| Replay/Reload: gleiche Ereignisse ergeben denselben Zustand (JSON-identisch) | grün |
| Swipe/Revision: wird der Zug mit der Errichtung ersetzt, bleibt keine Domain zurück, die Vorbereitung schon | grün |
| Reaktion ohne eigene Aktion ist keine freigegebene Regelstelle | grün |
| Gesetzesparameter außerhalb der Grenzen werden abgelehnt | grün |

**Geschlossene Regelstellen (Beispiele):** `band_step_cost` – ein Bandschritt im Feld kostet die Hauptaktion statt der Nebenaktion; `detection` – Verbergen im Feld ist für Beobachter um eine Stufe schwerer (Wahrnehmung des Inhabers); `element_state` – Wesen im Feld erhalten am Zugbeginn einen Elementzustand (z. B. unterkühlt); `aspect_feature` – eigene Techniken des Domainaspekts erhalten ein zusätzliches Budgetmerkmal (z. B. Reichweite); `flee_cost` – Flucht aus dem Feld verlangt eine Probe (Körper gegen Wille des Inhabers).

**Für Gesetze gesperrt:** `time`, `ownership`, `consent`, `quest_state`, `xp`, `loot`, `death`, `player_choice`, `npc_attitude`, `knowledge`, `action_count`, `immunity_all`, `damage_multiplier_unbounded`.
