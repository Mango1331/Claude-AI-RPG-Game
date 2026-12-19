# Avereth .318 · Dynamische Munition und Köcher – Umsetzungsbericht

**Stand 19.12.2026** · A0 `experiment/211-openrouter-helper-single-runner` · Build `4.3.0-c.6.6.318`

Commits:
- [`13c6f134`](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/13c6f13417c83e514caaacf8c6ca38dbfc43dfe5) Engine: Profile, Köcher, Kampf, Recovery, Handel
- [`0e7f772c`](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/0e7f772c8a217d4ea0a9a047e41d46fdf3b1267a) Oberfläche: Pfeilleiste, Inventar/Atelier, Einsammeln auf der Belohnungstafel
- [`71655d0d`](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/71655d0d057aeadac66ba59171a08861da9ba18e) Build .318: Version, Loot-Bündel, README
- [`01a87750`](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/01a877507fe7906882a56f63a0aae2167e623f68) Eröffnungsschuss nimmt die gewählte Pfeilsorte (Abschlussstand)

Auftrag: Nutzerauftrag „Dynamische Munition und Köcher“ mit den Ergänzungen „Arrow Recovery“ und „Vereinfachung – Arrow Recovery und Despawn“.

## 1. Ergebnis

Pfeile und Köcher laufen über die bestehende Ausrüstungs-, Handels-, Inventar- und Effektarchitektur. Es gibt kein Parallelsystem.

- **Profil und Name:** Pfeile tragen Rang, Qualität und Effekt im selben Profil- und Warenschlüsselweg wie Ausrüstung (`gearRoll`, `wareKey`, `priceOf`).
- **Der einfache F-Pfeil:** Er bleibt die Inhaltsvorlage `standard_arrow` und kostet weiter 1 Gold bei +0.
- **Buchung:** Alles Neue wird als Ereignis gebucht (`ammo.loaded`, `ammo.conjured`, `ammo.recoverable`, `ammo.recovered`). Reload, Swipe und Rückblättern spielen diese Ereignisse nur ab und würfeln nichts neu.
- **Modellverträge:** unverändert (Planner, Erzählerkarte, Extractor, Deltas). `ammo.load` und `ammo.recover` sind Engine-Schritte des Panelbefehls `#quiver` und gehören nicht zum Planner-Vokabular.

## 2. Pfeile

| Rang | gewöhnlich | fein | überlegen | exzellent |
|---|---|---|---|---|
| F | 1 g · +0 | 3 g · +1 | 6 g · +2 | 12 g · +3 |
| E | 3 g · +1 | 8 g · +3 | 15 g · +5 | 30 g · +6 |

**Ableitung:**

| Größe | Formel |
|---|---|
| Preis | Qualitätspreis (1/1/3/6/12) × Marktfaktor des Rangs. Das sind die bestehenden `market_factors` F 1 und E 2,5; darüber gilt der Gear-Wert (1 + 0,75 R)². |
| Bonus | Qualitätsbonus (0/0/1/2/3) + 1 je Rangstufe, skaliert mit `rank_scaling` 0,75. |
| Effekt | +50 % Preis. Chance wie bei Ausrüstungseffekten: überlegen 25 %, exzellent immer. |

D bis S sind über dieselbe Formel architektonisch abgedeckt. Abgestimmt sind nur F und E.

**Effekte** nutzen ausschließlich bestehende Kampfprimitive und Grenzen (Core #13: gleichnamige Effekte stapeln nicht):

| Effekt | Wirkung F / E | Primitive | Verbraucht? | Recovery |
|---|---|---|---|---|
| Piercing | ignoriert 2 / 4 DEF | Verteidigungsschritt des Treffers | nein | ×1 |
| Frost | Ziel DEF −2 / −4 bis zum Ende des nächsten Zugs des Schützen (ab .319) | `temp_def` | ja, bei Treffer | kommt als einfacher Pfeil gleicher Stufe zurück |
| Barbed | Ziel nimmt +10 / +15 % Schaden, Deckel 25 %, ebenso lange | negative `incoming_damage_reduction` | nein | ×0,5 |

**Gift ist nicht umgesetzt.** Es gibt keine Schaden-über-Zeit-Primitive. Eine neue wäre ein Kampfumbau, den der Auftrag ausschließt. Barbed ist keine Blutung, sondern erhöhter erlittener Schaden ([Korrekturen .319](03_CLAUDE_KORREKTUREN_319.md)).

**Stapeln:** Gleiche Profile bilden eine Sorte und einen Stapel, auch über Kauf, Loot und Recovery. Verschiedene Profile bleiben getrennt.

**Armbrustbolzen:** Die Basis `bolt` (Familie crossbow) ist angelegt, aber nicht freigegeben (`released: false`).

## 3. Köcher

Ein Köcher ist ein Ausrüstungsstück im Slot quiver mit Rang, Qualität, Preis, Kapazität und höchstens einem Effekt.

| F | roh | gewöhnlich | fein | überlegen | exzellent |
|---|---|---|---|---|---|
| Kapazität | 15 | 20 | 25 | 30 | 40 |
| Preis | 10 g | 20 g | 40 g | 90 g | 200 g |

**Kapazität und Preis:** +5 Plätze je Rangstufe. Der Preis folgt dem Marktfaktor; ein E-Köcher kostet also das 2,5-Fache.

**Ohne Köcher** sind 5 Pfeile griffbereit.

**Inhalt und Reserve:**
- Im Kampf ist nur der Köcherinhalt griffbereit. Der Rest liegt als Reserve im Beutel.
- Ein Köcher kann gemischte Sorten aufnehmen.
- Es gibt keinen automatischen Zugriff auf die Reserve.

**Nachfüllen:**
- Außerhalb des Kampfes kostenlos über `#quiver fill`, `load` und `unload` oder die Knöpfe in Inventar und Atelier.
- Auffüllen nimmt die aktive Sorte, dann die bereits geladenen Sorten, dann einfache Pfeile. Spezialpfeile, die der Spieler nicht selbst geladen hat, kommen nie dazu.
- Im Kampf ist Nachfüllen eine Nebenaktion („Refill quiver“, bis 5 Pfeile). Geprüft und umgesetzt.

**Magische Köcher** (Effekt nach Qualität wie bei Ausrüstung):

| Effekt | Wirkung | ab Rang |
|---|---|---|
| Deep Quiver | +10 Plätze, +5 je Rang | F |
| Fletcher's Thrift | 15 % (+5 je Rang, max. 35 %) Chance, dass ein Pfeil nicht verbraucht wird; je Schuss einmal gewürfelt | F |
| Frostbound / Keen Rack | +1 Schaden mit Frost- bzw. Piercing-Pfeilen (skaliert) | F |
| Everfull | ein feiner Pfeil seines Rangs je Spielstunde, solange Platz ist | C |

**Everfull:**
- Der Köcher hängt an der Weltzeit (`syncEvents`) und hat eine Wasserstandsmarke je Stück. Ein neu angelegter Köcher beginnt erst ab dann zu zählen.
- Ein voller Köcher sammelt keine Stunden an. Im Kampf entsteht nichts.
- Reload, Swipe und UI erzeugen nichts doppelt.
- Beschworene Pfeile sind markiert und unverkäuflich (Wirtschaftsschutz).

## 4. Kampf und Oberfläche

**Pfeilleiste:**
- Bogenangriffe auf der Kampfbühne zeigen eine kompakte Pfeilleiste mit Name, Anzahl im Köcher, Bonus und Effekt.
- Die aktive Sorte ist gedrückt. Ein Wechsel ist kostenlos und behält Angriff und Ziel.
- Die zuletzt gewählte Sorte bleibt aktiv, bis eine andere gewählt wird.

**Keine teuren Pfeile ohne Wahl:** Ohne eigene Wahl schießt Alaric einfache Pfeile. Sind nur noch Spezialpfeile im Köcher, fragt die Engine nach („choose which … shoots“).

**Vorschau gleich Kampf:** Vorschau und Treffer rechnen über dieselbe Funktion (`arrowFor`). Der Entwurf nennt Pfeil und Bonus.

**Verbrauch:**
- Mehrfachschuss verbraucht je Schuss einen Pfeil der gewählten Sorte (Twin Shot: 2).
- Auch der Schuss, der einen Kampf eröffnet (Hinterhalt, Erstschlag, Runde 1), nimmt die gewählte Sorte.
- Ein Waffenwechsel lässt den Köcher unberührt.

**Anzeige:**
- Kampfprotokoll, Erzählerkontext und Timeline nennen Pfeilname, Bonus, Effekt am Ziel und vom Köcher behaltene Pfeile.
- Inventar und Heldenatelier zeigen den Köcher mit Inhalt und Reserve, der aktiven Sorte und den Knöpfen Laden, Entladen, Schießen, Auffüllen und Einsammeln.

**Geltungsbereich:** Die Köcherregel gilt für Alaric. NPCs und Begleiter schießen weiter aus ihrem Bestand (Regel B6 je Besitzer, .281).

## 5. Pfeile einsammeln nach dem Kampf

Gemäß „Vereinfachung“ eine bewusst videospielartige Regel:

**Würfel:**
- Beim Kampfende würfelt die Engine einmal je verschossenem Pfeil. Der Schlüssel besteht aus Kampf, Schuss und Pfeil.
- Gebucht wird `ammo.recoverable`. Kein Wurf wird wiederholt.

| Faktor | Wert |
|---|---|
| Grundchance nach Qualität | roh 30 % · gewöhnlich 50 % · fein 60 % · überlegen 70 % · exzellent 80 % |
| Material | +3 Punkte je Rangstufe |
| Fehlschuss | ×0,75 |
| Effekt | Barbed ×0,5 |
| Ort | Wasser, Schlucht, Brücke ×0,4 · Wald, Dickicht ×0,8 |
| Obergrenze | 90 % |

Beispiele: einfacher Pfeil, Treffer 50 %, Fehlschuss 37,5 %, über Wasser 20 %.

**Erhaltene Profile:**
- Zurückgewonnene Pfeile behalten ihr tatsächliches Profil.
- Ein verbrauchter Frosteffekt wird nicht regeneriert; der Pfeil kommt als einfacher Pfeil gleicher Stufe zurück.

**Einsammeln:**
- Eine einzige Aktion sammelt alle Pfeile ein: „Gather N arrows“ auf der Belohnungstafel, im Inventar oder Atelier, oder `#quiver recover`.
- Der Köcher wird zuerst gefüllt, der Überschuss geht in den Beutel.
- Das Kampfende-Panel nennt die einsammelbaren Pfeile.

**Grenzen:**
- Kein Einsammeln während des Kampfes.
- Hat Alaric fliehen müssen oder ist er gefallen, gibt es nichts einzusammeln.
- Beim Verlassen des Ortes (`scene.moved`) verfallen die Pfeile. Es gibt keine Bodenobjekte und keine Rückkehr zum Kampfplatz.
- Ein zweites Einsammeln wird abgelehnt.

## 6. Handel und Loot

**Händler:**
- Jeder Waffenschmied führt einen gewöhnlichen F-Köcher (20 g).
- Pfeilmacher und Bogner führen je Rang ihres Ladens feine (×10), überlegene (×10) und exzellente (×5) Pfeile sowie feine, überlegene und exzellente Köcher zum Richtpreis.

**Buchung:**
- Gekaufte Pfeile stapeln mit gleichen Pfeilen desselben Einkaufspreises.
- Ankauf nur beim Schmied, beschworene Pfeile ausgenommen.

**Loot:**
- Ein gefallener Gegner, der mit Bogen kämpfte, hinterlässt neben seinem Rucksack mit 30 % ein Bündel von 3 bis 6 Pfeilen seines Rangs.
- Qualität: gewöhnlich 50 %, fein 35 %, überlegen 15 %. Eine Elite hat mindestens fein, ein Boss mindestens überlegen.
- Effekte wie oben.
- Der Wurf nutzt eigene Schlüssel; kein bestehender Lootwurf verschiebt sich.

## 7. Spielstände vor .318

**Weiterhin gültig:**
- Bestehende Chats laufen weiter. Ohne Köcherbuchung wandern einfache Pfeile bis zur Kapazität in den Köcher.
- Alte Kampfstände ohne Reserve oder Sorten schießen weiter.

**Verhaltensänderung:** Ohne Köcher sind jetzt nur 5 Pfeile griffbereit, der Rest liegt in der Reserve. Der Test r281 B6 wurde darauf angepasst.

## 8. Prüfung

**Gezielte Tests:**
- `tests/v4/ammo318.test.js`, 15 Fälle: Preis, Bonus, Effekte, Stapel, Kapazität, Laden und Auffüllen, Schusswahl, Vorschau gleich Treffer, Mehrfachschuss, Eröffnungsschuss, gebuchter Kampf mit Nebenaktion, Recovery (Würfel, Reload, Swipe, einmalig, Despawn), Recovery-Raten, Everfull, Handel und Buchung, Händlersortiment, Loot, alte Spielstände.
- `tests/ui/ammo318_ui.test.js`, 5 Fälle: Pfeilleiste, Protokolltext, Inventar und Atelier mit Knöpfen (keine bei Feinden in der Nähe), Belohnungstafel mit Einsammelknopf. Dazu ein echter Composer in Chromium: kostenloser Wechsel, Ziel bleibt, Entwurf trägt und nennt die Sorte.

**Gesamtlauf:**
- Releaseprofil 1.168/1.168 in 170 Dateien auf `01a87750`.
- Isolierte ST-Kampagne 80/80 auf `71655d0d` und auf `01a87750`.
- Der Vokabular-Abgleich (`coverage.test.js`) führt `ammo.load` und `ammo.recover` wie `offer.accept` als Engine-Schritte.

**Paket:** `git archive` von `01a87750` (Ordner `avereth-engine`), 1.148 Dateien, 106.559.016 Bytes, SHA-256 `84224729e82656ebb556061462c85ba640425281409f480aa75b3f1270bcdfce`. Installation: Erweiterungsordner ersetzen, SillyTavern neu laden (README „Von .317 auf .318“).

**Bewusst nicht gemacht:** keine Massensimulation, keine bezahlten Modellaufrufe, keine persönliche Installation.

## 9. Offene Punkte

- Gift braucht eine Schaden-über-Zeit-Primitive. Das wäre eine eigene Entscheidung.
- Die Werte ab Rang D sind formelgerecht, aber noch nicht im Spiel geprüft.
- Armbrust und Bolzen: Content und Waffe fehlen; die Basis ist vorbereitet.
- Die klassische Aktionsleiste außerhalb der Kampfbühne hat keine eigene Pfeilleiste. Dort gilt die aktive Sorte, umschaltbar im Inventar („Shoot these“).
