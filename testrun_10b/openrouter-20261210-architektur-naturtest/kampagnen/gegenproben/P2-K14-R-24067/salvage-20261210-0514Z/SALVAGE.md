# P2-K14-R-24067 · gesicherter Chat nach Containerneustart

Der Container der Sitzung wurde am 10.12.2026 gegen 05:14 UTC neu gestartet. Dabei endeten Runner, SillyTavern-Instanz,
Budgetwächter und Transportwarteschlange ohne eigenes Ende; der Runner schrieb kein run.json, keinen calls.json und
kein player.jsonl. Der letzte Zug (70, Testspielernachricht 05:14:08) war in Arbeit; seine Anfrage steht im Ledger als
"terminated" mit gehaltener Schätzung (unklar, bleibt reserviert).

`chat.jsonl` ist eine unveränderte Kopie (cp -p) der Chatdatei der Laufinstanz
`/tmp/avereth-live-20261210-045542Z-nt_p2_rogue-jv1DsN/data/default-user/chats/Avereth V4/Avereth Live 20261210-045542Z-nt_p2_rogue.jsonl`.
SHA-256: ec1d2b9fb2f0c67a4cc384280bada536c97de7ff20658bb28ada6dda77a839c9

Endgrund: technischer Abbruch (Containerneustart), kein Produkt- und kein Providerende. Keine technische Wiederholung:
das Restbudget reicht für keinen weiteren Lauf. Request- und Antwortkörper aller Aufrufe dieses Laufs liegen im
Budgetwächter-Protokoll `meter/bodies-P2-K14-R-24067.jsonl`.
