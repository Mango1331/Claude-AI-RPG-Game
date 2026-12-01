// Read-only probe (Fachplan F · F3): verschachtelte nullable Felder fehlen gegen null in parseExtraction (offer, bid, person.new, place.reported, arrive, party, hostile, position).
//   node nullprobe2.mjs <checkout>/avereth-engine
import fs from 'node:fs';
import path from 'node:path';
const ENGINE = process.argv[2];
const imp = (p) => import(path.join(ENGINE, p));
const { parseExtraction } = await imp('src/v4/extract.js');
const { loadContentPack } = await imp('src/content.js');
const content = await loadContentPack(async (name) => JSON.parse(fs.readFileSync(path.join(ENGINE, 'content', name), 'utf8')));
const vocab = content.deltaVocab;
const ids = { places: ['loc.a', 'loc.b'], quests: ['quest.x'], objects: ['obj.knife'] };
const run = (label, answer, expectedKeys = {}) => {
  const r = parseExtraction(JSON.stringify(answer), vocab, ids, expectedKeys, {});
  console.log(label.padEnd(50), 'valid', r.valid, 'complete', r.complete, 'rejected', r.rejected.length, (r.errors || []).slice(0, 1).join(' | ').slice(0, 160));
};
run('memory who:null imp 8', { expected: {}, deltas: [{ seq: 1, type: 'memory', text: 't', who: null, imp: 8 }] });
run('memory who missing imp 8', { expected: {}, deltas: [{ seq: 1, type: 'memory', text: 't', imp: 8 }] });
const line = { what: 'bread', kind: 'goods', service: null, qty: 1, price_cp: 2 };
run('offer line minimal + service:null', { expected: {}, deltas: [{ seq: 1, type: 'offer', seller: 'npc.x', lines: [line] }] });
run('offer line minimal, service missing', { expected: {}, deltas: [{ seq: 1, type: 'offer', seller: 'npc.x', lines: [(({ service, ...x }) => x)(line)] }] });
run('bid pricing/said/phase/condition missing', { expected: {}, deltas: [{ seq: 1, type: 'bid', buyer: 'npc.x', lines: [{ object: 'obj.knife', qty: 1 }], price_cp: 5 }] });
run('person.new at new w/o parent', { expected: {}, deltas: [{ seq: 1, type: 'person.new', ref: 'c', role: 'clerk', desc: [], present: true, at: { new: { name: 'Hall', kind: 'site' } } }] });
run('person.new at new parent:null', { expected: {}, deltas: [{ seq: 1, type: 'person.new', ref: 'c', role: 'clerk', desc: [], present: true, at: { new: { name: 'Hall', kind: 'site', parent: null } } }] });
run('place.reported new w/o parent', { expected: {}, deltas: [{ seq: 1, type: 'place.reported', place: { new: { name: 'Fen', kind: 'wilderness' } }, how: 'told' }] });
run('arrive with:null', { expected: {}, deltas: [{ seq: 1, type: 'arrive', at: 'loc.a', with: null }] });
run('arrive with missing', { expected: {}, deltas: [{ seq: 1, type: 'arrive', at: 'loc.a' }] });
run('arrive nested parent new w/o parent', { expected: {}, deltas: [{ seq: 1, type: 'arrive', at: { new: { name: 'Room', kind: 'interior', parent: { new: { name: 'Inn', kind: 'site' } } } } }] });
run('go met:[{who}] malformed', { expected: { 1: { arrived: true, met: [{ who: 'x' }] } }, deltas: [{ seq: 1, type: 'arrive', at: 'loc.a' }] }, { 1: 'go' });
run('party all nullables omitted', { expected: {}, deltas: [{ seq: 1, type: 'party', act: 'offer', who: 'npc.x', quote: 'join me' }] });
run('hostile scope/evidence omitted', { expected: {}, deltas: [{ seq: 1, type: 'hostile', by: ['npc.x'] }] });
run('position cover/cluster/scope/evidence omitted', { expected: {}, deltas: [{ seq: 1, type: 'position', who: 'npc.x', band: 'SHORT' }] });
run('offer line teaches {source} only', { expected: {}, deltas: [{ seq: 1, type: 'offer', seller: 'npc.x', lines: [{ ...line, teaches: { source: 'stone' } }] }] });
run('offer line pricing {basis:total, quote} only', { expected: {}, deltas: [{ seq: 1, type: 'offer', seller: 'npc.x', lines: [{ ...line, pricing: { basis: 'total', quote: 'two copper' } }] }] });
run('offer line pricing {basis:unit}', { expected: {}, deltas: [{ seq: 1, type: 'offer', seller: 'npc.x', lines: [{ ...line, qty: 2, pricing: { basis: 'unit', quote: 'two copper' } }] }] });
