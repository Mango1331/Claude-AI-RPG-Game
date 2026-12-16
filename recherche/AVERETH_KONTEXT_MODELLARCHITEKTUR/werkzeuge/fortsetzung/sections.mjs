import fs from 'node:fs'; import zlib from 'node:zlib';
export const turns = () => JSON.parse(zlib.gunzipSync(fs.readFileSync(new URL('./turns.json.gz', import.meta.url))));
// paragraphs separated by blank lines; head = leading capitals up to " — ", ":" or "(".
export function sections(text) {
  return String(text || '').split(/\n\s*\n/).map(p => {
    const first = p.split('\n')[0];
    const m = first.match(/^[•\-\s]*([A-Z][A-Z0-9 '’/&,.\-]{2,60}?)(?:\s+—|\s*:|\s*\(|\s*$)/);
    return { head: m ? m[1].trim() : first.slice(0, 30), text: p };
  });
}
