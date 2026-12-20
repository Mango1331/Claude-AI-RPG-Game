# U40 – persönliche Originalquellen .333
Chat und Eventexport sind gzip-komprimiert, nach Entpacken byte-identisch mit den bereitgestellten Originaldateien; Feedback unverändert. Originalnamen, Rohgrößen, SHA-256, Archivgrößen und Git-Blobs siehe [Manifest](MANIFEST.json).

```sh
gzip -dc chat.original.jsonl.gz > chat.jsonl
gzip -dc events.original.json.gz > events.json
```

Kein ST-Konsolenlog oder Bühnenbild bereitgestellt. Kein Modellaufruf.
