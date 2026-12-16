// V2: Voll-Fold-Zeit echter Spielstände (Median aus 15) und Anzahl Folds je Messung
import fs from 'node:fs';
const host = await import('/home/user/a0/avereth-engine/src/host.js');
for (const file of process.argv.slice(2)) {
  const chat = fs.readFileSync(file, 'utf8').split('\n').filter(Boolean).map(JSON.parse).slice(1);
  const t = []; let r;
  for (let i = 0; i < 15; i++) { const t0 = performance.now(); r = host.foldChat(chat); t.push(performance.now() - t0); }
  t.sort((a, b) => a - b);
  console.log(file.split('/').pop(), 'msgs', chat.length, 'fold median', t[7].toFixed(1), 'min', t[0].toFixed(1), 'failures', r.failures.length, 'stateKB', (JSON.stringify(r.state).length / 1024).toFixed(0));
}
