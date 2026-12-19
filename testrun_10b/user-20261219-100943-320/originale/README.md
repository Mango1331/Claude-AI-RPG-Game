# U38 – Originalarchive, persönlicher Rogue/Bogen-Run .320

Chat- und Eventexport sind nach Entpacken byte-identisch mit den bereitgestellten Originaldateien. Feedback ist byte-identisch. Der UTF-16-ST-Log wurde ausschließlich um einen lokalen Windows-Benutzernamen bereinigt; die Prüfsummen vor und nach dieser Redaktion stehen im Manifest.

Die Git-Blobs und SHA-256-Prüfsummen jedes Teils sind in [MANIFEST.json](MANIFEST.json) festgehalten. Für den ST-Log zuerst die acht Teile in aufsteigender Nummerierung binär zusammenfügen, danach gzip entpacken. Keine Provideraufrufe und keine Produktänderungen.

```sh
cat ST_2026-12-19_10-09-02.redacted.txt.gz.part* > ST_2026-12-19_10-09-02.redacted.txt.gz
gzip -dc ST_2026-12-19_10-09-02.redacted.txt.gz > ST_2026-12-19_10-09-02.redacted.txt
gzip -dc chat.original.jsonl.gz > chat.jsonl
gzip -dc events.original.json.gz > events.json
```
