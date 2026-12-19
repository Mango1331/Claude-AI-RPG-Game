# Avereth .319 · Korrekturen nach dem GPT-Gegenreview der .318

**Stand 19.12.2026** · A0 `experiment/211-openrouter-helper-single-runner` · Build `4.3.0-c.6.6.319`

- Commit: [`66a0deec`](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/66a0deece3d8e7505f6f1af1c9cfbc84e0c1f973)
- Grundlage: [GPT-Gegenreview](02_GPT_GEGENREVIEW.md) auf `01a87750`, [Umsetzungsbericht .318](01_UMSETZUNGSBERICHT.md)

Alle fünf Befunde wurden auf ihrem tatsächlichen Pfad reproduziert und behoben. Jeder hat einen Regressionstest in `tests/v4/cp318_review.test.js`. Es gibt keine neue Balance, keine neue Architektur und keine Änderung der Modellverträge. Der Standardpfeil bleibt bei 1 Gold.

## Befunde

| Befund | Ursache | Korrektur | Test |
|---|---|---|---|
| **CP318-01** Nachfüllen nur allein | `orderedPhase` kannte `refill` nicht. Die Phasenvorschau zog den Pfeil des Schusses nicht ab. Angeboten wurde nur die aktive oder einfache Sorte. | Siehe unten. | Beide Reihenfolgen bei teilvollem, vollem und leerem Köcher. Gebuchter Zug: 1 Pfeil verschossen, 2 nachgefüllt, Gesamtbestand nur −1, keine Zusatzkosten. Eine abgelehnte Kombination bucht nichts. Spezialsorte. |
| **CP318-02** Hinterhalt verliert die Sorte | Der Sonderpfad „Anschleichen + Angriff“ in `validatePhase` ließ `ammo` beim Absenken weg. `worldUse` gab `active` statt `ammo_active` an `pickSort`. | Die Sorte geht in den abgesenkten Einzelangriff mit. `worldUse` nutzt dieselbe Snapshot-Form wie der Kampf. | Hinterhaltsschuss mit feinem Pfeil: Eröffnung, feine Sorte, kein einfacher Pfeil verbraucht. Schuss auf ein Ding nimmt die aktive Sorte. |
| **CP318-03** Beschworene Pfeile erzählt verkäuflich | Kein mechanischer Ankaufspreis wurde als „frei verhandelbar“ gelesen. `bookSale` prüfte nicht. | `bookSale` lehnt beschworene Pfeile in jedem Verkaufsweg ab: alte, erzählte und gemischte Lose. Das erzählte Gebot wird mit Grund nicht erfasst („BID NOT RECORDED … conjured by his quiver“). | Erzähltes festes Gebot über 30 Gold: kein Gebot, Systemzeile. Direktes `bookSale`: Fehler, die Pfeile bleiben beim Spieler. |
| **CP318-04** Erzählte Pfeile und Köcher ohne Profil | `itemProfile` kannte keine Pfeil- oder Köchernamen. Ein erzähltes Angebot blieb beim genannten Preis. | Siehe unten. | Namen ergeben Profile: E fein 8 g, F exzellent Frost 18 g, F-Köcher fein 40 g. „Frost Arrows“ (gewöhnlich) und „Standard Arrow“ bleiben Vorlage. Everfull erst ab C. Kein Beschwören über den Namen. Erzähltes Angebot zu 1 Gold → 40 g und 16 g mit Preisschild, Kauf 56 Gold, Köcher anlegbar (Kapazität 25). |
| **CP318-05** Frost/Barbed wirkungslos für den nächsten eigenen Treffer | Der Effekt wurde nach allen Treffern gesetzt und lief mit dem Beginn des nächsten Schützenzugs ab. | Siehe unten. | Frost und Barbed sind beim nächsten eigenen Zug noch aktiv. Der nächste Schuss macht messbar mehr Schaden und der Effekt ist danach weg. Der zweite Treffer eines Twin Shot trifft schon auf die Markierung. |

**CP318-01 im Einzelnen:**
- `orderedPhase` akzeptiert `refill`. Die Vorschau zieht die Pfeile des Schusses aus dem projizierten Köcher ab; `attackAction` gibt dafür bei `validateOnly` die Munition zurück.
- In einer Phase entscheidet die geordnete Prüfung, nicht eine Einzelprüfung vorab.
- Es gibt eine Nachfüllaktion je Sorte in der Reserve. Sie erscheint auch bei vollem Köcher, solange ein Schuss Platz schaffen kann.
- Der Composer gibt die Sorte mit, auch als Nebenaktion. Auf der Bühne steht die Aktion unter „Items“.
- Es gibt weiterhin nur eine Neben- und eine Hauptaktion pro Zug.

**CP318-04 im Einzelnen:**
- Neu ist `ammoFromName` im gemeinsamen Profilpfad. Es gilt damit für erzählte Angebote, `object.new`, Funde und Geschenke.
- Ein Effekt wird nur aus dem Engine-Namen gelesen und nur, wenn die Qualität ihn tragen kann.
- Erzählte Angebote erhalten Profil und Richtpreis wie das Regal des Pfeilmachers (gleicher Warenschlüssel). Ein anderer erzählter Betrag wird mit „CONFIRMED PRICE“ gemeldet.
- Ein erzählter Köcher läuft nicht durch die Waffen-Prägung (`mintGear`).

**CP318-05 im Einzelnen:**
- Die Markierung wird nach jedem einzelnen Treffer gesetzt und hält bis zum Ende des nächsten eigenen Zugs (`end_of_source_next_turn`, dieselbe Primitive wie bei vorbereiteten Angriffsbuffs). Sie stapelt nicht.
- Die Beschriftung nennt die Dauer, z. B. „target DEF −2 through your next turn“.
- Frost bleibt eine DEF-Schwächung, Barbed eine Verwundbarkeit. Es gibt keine Bewegungseinschränkung und keine Schaden-über-Zeit-Wirkung.
- **Korrektur zum Bericht .318:** Barbed ist dort als „Blutung“ bezeichnet. Mechanisch ist es keine Blutung, sondern erhöhter erlittener Schaden.

## Designhinweise des Reviews

Diese Punkte waren nicht als Pflichtpakete gefordert:

- **Preise und Ränge:** unverändert. Premiumpfeile sind bewusst Luxusmunition. Erst der persönliche E-Rank-Test soll zeigen, ob Bonus und Effekt den Preis tragen.
- **Recovery-Profil:** Zurückgewonnene Pfeile werden weiterhin aus dem Sortenschlüssel rekonstruiert. Eine Balanceänderung mitten in einem Kampf ist derzeit kein realer Fall. Vorgemerkt.
- **Rang von Munition:** keine Ranggrenze beim Verschießen, weil der Auftrag keine verlangt. Für C/D später bewusst entscheiden.

## Abnahme

- **Gezielt:**
  - `cp318_review` 6/6.
  - `ammo318` 15/15 und `ammo318_ui` 5/5, mit echtem Composer in Chromium.
- **Release:** 1.174/1.174 in 171 Dateien auf `66a0deec`.
- **Isolierte ST-Kampagne:** 80/80 auf `66a0deec`.
- **Paket:** `git archive` von `66a0deec` (Ordner `avereth-engine`).
  - 1.149 Dateien, 106.566.042 Bytes.
  - SHA-256 `c4ee5f325ec95b7b77ed93ac7e7310c8dfe0378a00db9b4e9b2a4715c2e518a7`.

Installation: Erweiterungsordner ersetzen und SillyTavern neu laden. Bestehende Chats laufen weiter. Die persönliche Installation ist unverändert.

## Nächster Schritt

Wie im Review empfohlen: ein persönlicher E-Rank-Lauf als Bogen/Rogue. Darin enthalten sind später ein Wechsel zur Nahkampfwaffe, Köcherfüllung, Jagd, Händlerverhandlung und Loot.
