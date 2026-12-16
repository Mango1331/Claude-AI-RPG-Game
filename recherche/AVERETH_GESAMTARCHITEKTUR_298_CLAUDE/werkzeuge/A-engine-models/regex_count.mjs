// Heuristic JS lexer: counts regex literals (and those containing English word alternations, i.e. prose readers).
import fs from 'node:fs';
export function lex(src) {
  const regexes = []; let i = 0, prev = ''; const n = src.length;
  const isIdStart = (c) => /[A-Za-z_$]/.test(c), isId = (c) => /[A-Za-z0-9_$]/.test(c);
  const regexAllowedAfterWord = new Set(['return','typeof','case','do','else','in','of','new','delete','void','throw','yield','await','instanceof']);
  while (i < n) {
    const c = src[i];
    if (c === '/' && src[i+1] === '/') { while (i < n && src[i] !== '\n') i++; continue; }
    if (c === '/' && src[i+1] === '*') { i = src.indexOf('*/', i+2); i = i < 0 ? n : i+2; continue; }
    if (c === '"' || c === "'") { i++; while (i < n && src[i] !== c) { if (src[i] === '\\') i++; i++; } i++; prev = 'str'; continue; }
    if (c === '`') { i++; let depth = 0; while (i < n) { if (src[i] === '\\') { i += 2; continue; } if (src[i] === '`' && depth === 0) break; if (src[i] === '$' && src[i+1] === '{') { depth++; i += 2; continue; } if (src[i] === '}' && depth > 0) { depth--; i++; continue; } i++; } i++; prev = 'str'; continue; }
    if (/\s/.test(c)) { i++; continue; }
    if (isIdStart(c)) { let j = i; while (j < n && isId(src[j])) j++; const w = src.slice(i, j); prev = regexAllowedAfterWord.has(w) ? 'op' : 'id'; i = j; continue; }
    if (/[0-9]/.test(c)) { while (i < n && /[0-9a-fA-FxX._n]/.test(src[i])) i++; prev = 'num'; continue; }
    if (c === '/') {
      if (prev === 'id' || prev === 'num' || prev === 'str' || prev === ')' || prev === ']' || prev === '}') { i++; prev = 'op'; continue; }
      // regex literal
      let j = i + 1, cls = false;
      while (j < n) { const d = src[j]; if (d === '\\') { j += 2; continue; } if (d === '[') cls = true; else if (d === ']') cls = false; else if (d === '/' && !cls) break; else if (d === '\n') break; j++; }
      let k = j + 1; while (k < n && /[a-z]/.test(src[k])) k++;
      regexes.push(src.slice(i, k)); i = k; prev = 'str'; continue;
    }
    prev = c === ')' || c === ']' || c === '}' ? c : 'op'; i++;
  }
  return regexes;
}
const files = process.argv.slice(2);
let total = 0, totalWord = 0;
const rows = [];
for (const f of files) {
  const src = fs.readFileSync(f, 'utf8');
  const rx = lex(src);
  // "prose" regex: contains at least two alphabetic words of >=3 letters joined by | or \b around letters
  const word = rx.filter(r => /\\b/.test(r) && /[a-z]{3,}/i.test(r.replace(/\\[a-zA-Z]/g,'')) );
  total += rx.length; totalWord += word.length;
  rows.push([f.replace('/home/user/a0/avereth-engine/',''), rx.length, word.length, src.split('\n').length]);
}
rows.sort((a,b)=>b[2]-a[2]);
for (const r of rows) console.log(`${r[0].padEnd(36)} regex=${String(r[1]).padStart(4)} word-regex=${String(r[2]).padStart(4)} lines=${r[3]}`);
console.log('TOTAL regex', total, 'word-regex', totalWord);
