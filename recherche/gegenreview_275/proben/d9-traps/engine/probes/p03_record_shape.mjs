import { FX } from './lib.mjs';
const r = FX.chat[50].extra.avereth;
console.log(Object.keys(r));
console.log('extraction', JSON.stringify(r.extraction).slice(0, 600));
console.log('events', r.events.map((e) => e.t + (e.t === 'delta.rejected' ? `(${e.d.rule}:${e.d.item?.type})` : '') + (e.d?.src ? `[${JSON.stringify(e.d.src)}]` : '')).join(' | ').slice(0, 2500));
console.log('accepted', JSON.stringify(r.accepted).slice(0, 800));
console.log('report', JSON.stringify(r.report || r.answer || null).slice(0, 800));
console.log(JSON.stringify(r.events.find((e) => e.t === 'scene.moved')).slice(0, 500));
console.log(JSON.stringify(r.events.find((e) => e.t === 'time.advanced')).slice(0, 500));
