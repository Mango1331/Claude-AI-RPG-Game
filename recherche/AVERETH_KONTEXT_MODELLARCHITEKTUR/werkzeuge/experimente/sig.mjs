// Mechanical signatures of extractor lines and planner commands (free text ignored). An id the request did not
// contain (a new ref the model coined) counts as NEW, so two runs that name a new thing differently still agree.
const ID = /^(?:npc|loc|obj|mon|cre|quest|thread|clerk|item|place|pc)[._]/;
export function normId(v, known) {
  if (typeof v !== 'string') return v ?? '';
  return ID.test(v) || /\./.test(v) && !/\s/.test(v) ? (known.has(v) ? v : 'NEW') : v.toLowerCase().trim();
}
export function knownIds(messages) {
  const text = messages.map(m => String(m.content)).join('\n');
  return new Set(text.match(/\b[a-z][a-z0-9_]*(?:\.[a-z0-9_]+)+\b/g) || []);
}
const bucket = (m) => m == null ? '' : m <= 15 ? '≤15' : m <= 60 ? '≤60' : m <= 240 ? '≤240' : '>240';
export function extractLines(text) {
  const out = []; let bad = 0;
  for (const l of String(text || '').replace(/```(?:json)?/g, '').split('\n')) { const t = l.trim(); if (!t) continue; try { out.push(JSON.parse(t)); } catch { bad++; } }
  return { lines: out, bad };
}
export function extractSig(j, K) {
  const n = (v) => normId(v, K);
  switch (j.type) {
    case 'answer': return `answer:${j.step}:${j.met ? 'met' : ''}:${j.done ? 'done' : ''}`;
    case 'place': return `place:${n(j.ref)}:${j.known ?? ''}:${!!j.alaric_here}`;
    case 'person': return `person:${n(j.ref)}:${!!j.here}`;
    case 'fact': return `fact:${n(j.s)}`; // its predicate is a free word
    case 'creature': return `creature:${n(j.ref)}:${j.count ?? 1}:${!!j.here}:${!!j.threat}`;
    case 'position': return `position:${n(j.who)}:${j.band}`;
    case 'time': return `time:${j.during}:${bucket(j.minutes)}`;
    case 'learn': return `learn:${n(j.who)}:${j.p}`;
    case 'thread': return `thread:${j.id ? n(j.id) : 'new'}:${j.kind}:${j.status}`;
    case 'quest.detail': case 'quest.ready': return `${j.type}:${n(j.quest)}`;
    case 'quest.progress': return `quest.progress:${n(j.quest)}:${j.status}`;
    case 'aware': return `aware:${n(j.who)}:${j.level}`;
    case 'object': return `object:${j.kind}:${n(j.holder)}`;
    case 'hostile': return `hostile:${[].concat(j.by || []).map(n).sort().join(',')}`;
    case 'intent': return `intent:${n(j.who)}:${j.intent}`;
    case 'gone': return `gone:${n(j.who)}`;
    case 'passage': return `passage:${n(j.from)}:${j.dir}`;
    case 'party': return `party:${j.act}:${n(j.who)}`;
    case 'memory': return `memory:${[].concat(j.who || []).map(n).sort().join(',')}`;
    case 'object_moved': return `object_moved:${n(j.object)}:${n(j.to)}`;
    case 'feature': return `feature:${j.kind}`;
    case 'offer': return `offer:${n(j.seller)}:${(j.lines || []).map(l => `${l.qty ?? 1}x${l.price_gold ?? '?'}`).join(',')}`;
    case 'bid': return `bid:${n(j.buyer)}:${j.price_gold}`;
    case 'overreach': return `overreach:${j.kind}`;
    default: return String(j.type);
  }
}
export function planCommands(text) {
  try { const j = JSON.parse(String(text || '').replace(/^\s*```(?:json)?|```\s*$/g, '')); return { commands: Array.isArray(j.commands) ? j.commands : null }; }
  catch { return { commands: null }; }
}
export function planSig(c, K) {
  const n = (v) => (v && typeof v === 'object' ? (v.new ? 'new' : JSON.stringify(v)) : normId(v, K));
  switch (c.type) {
    case 'go': return `go:${n(c.to)}:${c.mark ? n(c.mark) : ''}:${c.alone ?? ''}`;
    case 'pay': return `pay:${n(c.to)}:${c.amount_gold ?? ''}`;
    case 'give': return `give:${n(c.to)}:${n(c.object)}`;
    case 'activity': return `activity:${c.kind}`;
    case 'use': return `use:${n(c.skill ?? c.item ?? c.what)}:${n(c.target)}`;
    case 'attempt': return `attempt:${c.kind ?? c.stat ?? ''}`;
    default: return String(c.type);
  }
}
/** multiset F1 between two signature lists; 1 when both empty. */
export function f1(a, b) {
  if (!a.length && !b.length) return 1;
  const m = new Map(); for (const x of b) m.set(x, (m.get(x) || 0) + 1);
  let hit = 0; for (const x of a) if (m.get(x) > 0) { hit++; m.set(x, m.get(x) - 1); }
  const p = a.length ? hit / a.length : 0, r = b.length ? hit / b.length : 0;
  return p + r ? 2 * p * r / (p + r) : 0;
}
export const same = (a, b) => f1(a, b) === 1;

// mechanical lines (bookings, positions, answers, trade, quest state) vs. memory lines (facts, threads, memories, notes, persons)
export const MEMORY_TYPES = new Set(['fact', 'thread', 'memory', 'quest.detail', 'person', 'learn']);
export const isCore = (sig) => !MEMORY_TYPES.has(sig.split(':')[0]);
