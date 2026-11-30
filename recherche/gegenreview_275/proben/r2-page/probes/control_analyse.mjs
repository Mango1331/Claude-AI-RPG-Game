// Positive controls for the analyser of hostile.mjs: deliberately unescaped producers must be reported.
import { analyse, tail, head } from './hostile.mjs';
const n = 7, payload = `name⟦H${n}⟧${tail(n)}`;
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const cases = {
  'text unescaped': `<span>${payload}</span>`,
  'attr unescaped (double quoted)': `<button data-x="${payload}">ok</button>`,
  'attr escaped only <>&': `<button data-x="${payload.replace(/[&<>]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c]))}">ok</button>`,
  'svg text unescaped': `<svg><text x="1">${payload}</text></svg>`,
  'escaped twice': `<span>${esc(esc(payload))}</span>`,
  'escaped properly (negative control)': `<span title="${esc(payload)}">${esc(payload)}</span>`,
  'head unescaped in attr': `<b title="${head(n)}x">t</b>`,
};
for (const [k, html] of Object.entries(cases)) { const a = analyse(html); console.log(k.padEnd(40), 'findings', a.findings.length, a.findings.slice(0, 3).map((f) => f.kind + ':' + f.detail).join(' | ')); }
