# Nachprüfung · Erinnerung nach einem misslungenen Rückzug

Ausgangsstand `82df5df7`, Korrektur `74484f2f` auf `experiment/avereth-open-world-gameplay`. Diese Prüfung ergänzt den früheren [Teilbericht](README.md) zu Flint. Alle Versuche liefen offline.

Bei gleicher Prosa und gleichem Fluchtergebnis schützte die vorherige Prüfung nur die Reihenfolge `person → memory`. Sowohl `memory → person` als auch `memory` allein ließen die Falscherinnerung durch. Beide neuen Dole-Tests [scheiterten vorher](trennung-vorher.log). Seit der Korrektur prüft die Engine die aufgelösten Teilnehmer einer Erinnerung anhand von `separatedThisTurn(s)`. Damit hängt die Entscheidung allein vom gespeicherten Trennungszustand im laufenden Zug ab. [Alle sieben Gruppentests](trennung-nachher.log) und [alle 136 Tests der gezielten Auswahl](trennung-suite.log) bestehen.

Alarics eigene Erinnerung daran, dass Dole zurückblieb, und der Kampfbericht bleiben erhalten. Entkommen beide, dürfen sie eine gemeinsame Erinnerung an die Flucht teilen. Die Prüfung wertet keine Satzmuster aus. Eine Erinnerung, die den Abgehängten als Teilnehmer dieses Augenblicks führt, wird auch bei sachlich richtiger Prosa zurückgewiesen. Eine ausschließlich dem Spieler zugeordnete Erinnerung wird durch diese Prüfung inhaltlich nicht geprüft.

Für [Flint M104](trennung-flint.jsonl) wurde M103 aus dem Originalstand nach M102 als gemeinsame Flucht neu ausgeführt. Danach durchliefen das Originaldelta-Paket, dasselbe Paket mit vorgezogener Erinnerung und die Erinnerung allein jeweils die Weltübernahme. Bei beiden Varianten wurde die Sequenz neu nummeriert. In allen drei Fällen blieb Osric abwesend, die gespeicherten Erinnerungen unverändert, das Ergebnis nach erneutem Einspielen der Ereignisse identisch und die Zustandsvalidierung fehlerfrei.

## Reproduktion aus `avereth-engine`

```bash
node --test tests/v4/party_return.test.js
node --test --test-concurrency=2 tests/v4/{party_return,r280_party,arch4_people,arch4_names,arch4_unlisted,arch4_snapping,arch4_lines,k4_rescue,k4_protection,kampfregie*,r281_dungeon_lifecycle,memory_way_commands}.test.js
```

<details>
<summary>Zusatzprobe mit dem unveränderten W3-Archiv unter $W3</summary>

```bash
node --input-type=module - "$W3/kampagnen" <<'JS'
import {readFileSync} from 'node:fs';
import {gunzipSync} from 'node:zlib';
import assert from 'node:assert/strict';
import {loadProductContent} from './tests/helpers.js';
import {foldChat} from './src/host.js';
import {playerTurn} from './src/engine.js';
import {applyWorld} from './src/v4/world.js';
import {validateState} from './src/validate.js';
import {applyEvent} from './src/state.js';
const c=await loadProductContent();
const f=gunzipSync(readFileSync(process.argv[2]+'/Flint/tape.jsonl.gz.raw.jsonl.gz')).toString().trim().split('\n').slice(1).map(l=>JSON.parse(l));
const b=foldChat(f.slice(0,103)).state;
const r=playerTurn(b,c,f[103].mes,{intent:{kind:'flee',together:true},c:true});
const s=r.state, friend='npc.foray.22';
assert.deepEqual(r.outcome.ended.escaped,['pc']);
assert.equal(s.party.members[friend].lastContact.escaped,false);
assert.deepEqual(validateState(s,c),[]);
const raw=f[104].extra.avereth.extraction.raw;
const orig=raw.deltas, m=orig.find(d=>d.type==='memory');
const special=orig.filter(d=>d.type!=='memory');
const choices={'original':orig,'memory zuerst':[m,...special],'nur memory':[m]};
for (const [label,ds] of Object.entries(choices)) {
  const deltas=ds.map((d,i)=>({...d,seq:i+1}));
  const x=applyWorld(s,c,{...raw,deltas},{msg:104,prose:f[104].mes});
  const refold=JSON.parse(JSON.stringify(s));
  for (const e of JSON.parse(JSON.stringify(x.events))) applyEvent(refold,e);
  assert.deepEqual(refold,JSON.parse(JSON.stringify(x.state)));
  const errors=validateState(refold,c);
  assert.deepEqual(errors,[]);
  assert.deepEqual(refold.memories,JSON.parse(JSON.stringify(s.memories)));
  assert.ok(!refold.scene.present.includes(friend));
  const memory=x.rejected.find(e=>e.type==='memory');
  assert.equal(memory.rule,'engine_owned_combat');
  console.log(JSON.stringify({Flint:104,label,types:deltas.map(d=>d.type),reply:memory,osricPresent:refold.scene.present.includes(friend),newMemories:refold.memories.length-s.memories.length,refoldMatches:true,errors}));
}
JS
```
</details>
