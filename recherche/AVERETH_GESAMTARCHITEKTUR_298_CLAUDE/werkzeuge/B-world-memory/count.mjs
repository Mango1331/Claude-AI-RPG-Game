import fs from 'node:fs';
for (const f of process.argv.slice(2)) {
  const lines = fs.readFileSync(f, 'utf8').split('\n').filter(Boolean);
  const msgs = lines.slice(1).map(l => JSON.parse(l));
  let ev = 0, withRec = 0, turns = 0, build = new Set();
  for (const m of msgs) {
    const r = m.extra?.avereth;
    if (r?.events) { withRec++; ev += r.events.length; turns += r.events.filter(e => e.t === 'turn.begun').length; if (r.build) build.add(r.build); }
  }
  console.log(f.split('/').slice(-3).join('/'), 'msgs', msgs.length, 'recs', withRec, 'events', ev, 'turns', turns, [...build].slice(0,1).join(','), '..', [...build].slice(-1).join(','));
}
