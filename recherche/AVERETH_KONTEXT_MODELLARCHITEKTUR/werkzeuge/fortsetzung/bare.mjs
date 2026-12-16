import { turns, sections } from './sections.mjs';
const t = turns(); let ep = 0, bare = 0, turnsBare = 0, withEp = 0; const pat = {};
for (const r of t) {
  const rel = sections(r.next).find(s => s.head === 'RELEVANT'); if (!rel) continue; let b = 0, e = 0;
  for (const l of rel.text.split('\n').slice(1)) {
    if (!/^- \[Day \d+, \d\d:\d\d\] /.test(l)) continue;
    if (/ — killed\.|Fight at| vs /.test(l)) continue;
    e++;
    const q = (l.match(/Alaric: "(.*)"$/) || [])[1]; if (!q) continue;
    const p = q.replace(/[A-Z][\w’'\-]*(?:[ ,]+[A-Z][\w’'\-]*)*/g, 'X'); pat[p] = (pat[p] || 0) + 1;
    if (/^I (?:head for|go to|travel to|return to) [^.]{0,80}\.$/.test(q)) b++;
  }
  ep += e; bare += b; if (b) turnsBare++; if (e) withEp++;
}
console.log({ episodeLines: ep, bare, turnsBare, withEp });
console.log(Object.entries(pat).sort((a, b) => b[1] - a[1]).slice(0, 12));
