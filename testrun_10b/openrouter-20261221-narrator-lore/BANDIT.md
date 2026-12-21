# Ford und River, M8 · Was verhindert den Angriff?

**In beiden Fällen bleibt die Bedrohung bespielbar. Ein passendes Template allein eröffnet in keinem der beiden Fälle einen Kampf.** Beide Narrator-Anfragen enthalten „Cast — 1 × bandit“ und „Leave him free to retreat, negotiate or fight.“ Beide Antworten setzen einen falschen Hilferuf in Szene. Die Figuren bleiben mit `scene.tactical.threat=true` anwesend. Der nächste Spielerbildschirm zeigt „Bandit“ bzw. „Poacher“.

| Fall | Übernahme im Original | Gegenprobe mit einzigem Eingriff bei der Template-Wahl |
|---|---|---|
| Ford S13 M8, Reise | `npc.bandit_road_1`, Beruf `bandit`, Waffe `long knife`, Template `laborer`. `hostile` Nr. 4 scheitert an `road`. Die Reise hält nach 7 von 15 Minuten. | `bandit`, Stufe 3. Nun scheitert `hostile` an `attack_commitment`. „Purse on the stone there“ und der geänderte Messergriff belegen keinen unmittelbaren Angriff. Halt und separate Ablehnung `met_without_arrival` bleiben. |
| River S12 M8, Szene | `npc.hooded_poacher`, Beruf `poacher`, Template `hunter`. `intent attack` Nr. 3 scheitert an `pulse`. Ein Bedrohungsfaden bleibt. | Hypothetisch `bandit`, Stufe 3. `combat.intent` setzt `pending_intents[id]=attack`. Kein `combat.pending`, kein laufender Kampf. Der Beruf bleibt `poacher`. |

**Wie Ford zum Arbeiter wird.** `src/v4/world.js:2227,1452–1458` setzt die explizite Extract-Rolle vor die Beschreibungen. `src/delta.js:425–446` durchsucht sie zusammen mit Referenz und Merkmalen. `templateFor` wählt aus der nach Wortlänge absteigend sortierten Liste den ersten Treffer. Der Apostroph in „woodsman's coat“ gilt als Wortgrenze. So schlägt `woodsman` (8) die Rolle `bandit` (6), obwohl die Rolle allein richtig träfe. Siehe `src/content.js:95–99,322–325,358–365`, `content/npc_templates.json:38–39,46–47,63–64`. Auch bei späterer Kampfausstattung hat ein gespeichertes Template außer `commoner` Vorrang vor dem Beruf (`src/engine.js:603–609`).

**River hat eine andere Ursache.** Aus dem Vergleich „the way a poacher covers it“ meldet Extract bereits die Rolle `poacher`. Dafür ist `hunter` vorgesehen. Ein Vorrang der Rolle würde nur Ford helfen. In einer getrennten Funktionsprobe genügt „the way a poacher covers it, silent and fast, angling to come at them“ mit dem Alias `poacher` für `attackCommitted`. Im Volltext wechselt das Ergebnis bei Ersetzung von „come at“ durch „approach“ auf falsch. Die Heuristik erkennt hier bereits das Annähern als Angriffsbeleg (`src/v4/envelope.js:193–226`).

**Welche Prüfung greift.** Jeweils nur eine Person wird als potenzieller Angreifer geprüft, die erlaubte Gruppengröße ist eins. `fitsDanger` fordert exakte Template-Gleichheit. Daher in beiden Originalen „outside the local group or its size“. Mit dem passenden Template wechselt `pulse.outcome.persisted.rejected_pulse` von 1 auf 0, `fight` bleibt falsch. Stufenvergabe, Angriffsnachweis und Absicht sind eigene Schritte (`src/v4/pulse_encounter.js:185–192`, `src/v4/world.js:892–945,1535–1543,2458–2497`, `src/state.js:621–633`).

**Belege und Wiederholung.** Je Lauf `tape.jsonl.gz.raw.jsonl` M7/M8 und zugehörige `.receipts` Zeilen 16–18. Mit Node 24 und der untersuchten Engine ausführen, Pfade bei Bedarf anpassen.

```sh
node werkzeuge/bandit.mjs --root kampagnen --engine "$D/avereth-engine"
```

Das Skript liest auch beide Dateien mit zusätzlichem `.gz`. Es setzt M8 in einer Kopie auf „pending“, vergleicht die rekonstruierten Extract-Nachrichten mit dem Versand und parst die gespeicherte Antwort. Ford 16 und River 17 Ereignisse sowie alle Ablehnungen stimmen im Originaldurchlauf vollständig überein. Anschließend bekommt nur der vollständige Beschreibungstext der jeweiligen Figur im Arbeitsspeicher den vorrangigen Treffer `bandit`. Keine Änderung an Prosa oder Extract für diese Durchläufe. Keine Aussage über spätere Spielentscheidungen.
