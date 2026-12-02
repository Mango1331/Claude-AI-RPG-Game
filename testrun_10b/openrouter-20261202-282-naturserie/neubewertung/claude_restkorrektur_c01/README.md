# Restkorrektur C01 nach dem GPT-Codegegenreview – eigene Gegenprobe

02.12.2026 · Claude, zu [Serienbericht §16](../../../../recherche/AVERETH_282_NATUERLICHE_OPENROUTER_SPIELTESTSERIE.md#16-restkorrektur-c01-nach-dem-gpt-codegegenreview-claude).

`probes-restkorrektur.json` ist die Ausgabe von GPTs [`probes.mjs`](../gpt_korrekturreview/probes.mjs) am korrigierten Produkt, mit den Originalchats A3/B3/C3 wie dort beschrieben. Eine einzige Zeile ist geändert, sonst nichts:

- Zeile 39: `actions:repeated.outcome.actions` → `actions:repeated.outcome?.actions ?? repeated.command`.
- Grund: Die Kontrolle `acceptOldLodging` (das alte Loftangebot nach dem bezahlten Paket) endet jetzt in der bestehenden Nachfrage-Karte für ein schon bezahltes Bett (`[SYSTEM // CLARIFY]`). Ein Spielerzug mit Karte hat kein `outcome`; die unveränderte Probe bricht dort ab.

Die wichtigsten Werte am korrigierten Stand:

| Prüfung | Ergebnis |
|---|---|
| `package.debit`, `grants` | −4 cp, `lodging` |
| `paidLodging`, `catalogPaid` | Whitlow 4 cp, eine Zeile „paid“ |
| `foldMatches`, `pauseSafety` | true, `safe` |
| `original245OnCorrectedPackage` | 0 cp, `OPEN QUESTION … NOT BOUGHT … is paid already` |
| `acceptOldLodging` | 0 cp, Nachfragekarte |
| `typedControl` | unverändert (−4 cp, bezahlt, `safe`) |
| `registration` | A M7 und B M27 je −20 cp, registriert |
| `settlement.nextPayDebit` | 0 |

```
34d9a78cee248f5fc1295b93cb33f0f569fec3e9125534b4b215a1c26a4ff217  probes-restkorrektur.json
```
