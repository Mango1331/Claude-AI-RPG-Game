# Unabhängige GPT-Restabnahme C01 – eigene Belege

02.12.2026. Geprüfter Commit `8e94fc3576ddb5663ca11d08c24c693ff00998d9`. [Review §17](../../../../recherche/AVERETH_282_NATUERLICHE_OPENROUTER_SPIELTESTSERIE.md#17-unabhängige-gpt-restabnahme-c01). Historische §15-Belege bleiben unverändert.

```sh
node c01-probes.mjs /pfad/zum/avereth-engine /pfad/zu/a-b-c
node c01-boundaries.mjs /pfad/zum/avereth-engine
```

Erste Probe wie im benachbarten `gpt_korrekturreview/README.md`, mit den Originalchats A3/B3/C3 unter den Namen `a.jsonl`, `b.jsonl`, `c.jsonl`. Einzige Ausgabeanpassung ist der Zugriff auf die neue Nachfragekarte ohne `outcome`. Die M245-Kontrolle lässt die Zwischenzüge aus. Zweite Probe prüft den Schlaf in der bezahlten Unterkunft und die vier allgemeinen Grenzen der Zuordnung, keine natürlichen Modellantworten.

`c01-tests.txt`: 25/25 grün. `c01-red-test.txt`: neuer C01-Test mit ausschließlich altem `world.js` (`643fc298`), 1/1 rot. Originalausgaben selbst ausgeführt. Die Testquelle des Kandidaten ist am geprüften Commit gepinnt.

## SHA256

```
9e85b143c4875650413dbf95ecd31a5e9d40bb2b56194a29935ca6527c473e49  c01-probes.mjs
34d9a78cee248f5fc1295b93cb33f0f569fec3e9125534b4b215a1c26a4ff217  c01-current.json
df008b893330a3e9e03c29efd52e355a84afcf7a26f3b3992a04a828fa2ab482  c01-boundaries.mjs
a984812bfbdada38cf8ab4e776c33a00769a2fc0628e3d2abd5742912f3dd2e1  c01-boundaries.json
788d9416e886edf8334af00b61deb06645561e5af1af23a21bc9b0070eb6ea96  c01-tests.txt
4a20b9f0cd282d6ef2cb28ffe6cbdca645fc5f0968d2816b5137929d88c44f46  c01-red-test.txt
```
