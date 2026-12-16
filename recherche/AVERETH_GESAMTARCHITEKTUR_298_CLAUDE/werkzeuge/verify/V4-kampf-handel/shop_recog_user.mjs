// How often would the .291 counter recognise a narrated seller as a shop (shopKind + venue) in recorded natural play?
import fs from 'node:fs'; import { execFileSync } from 'node:child_process'; import path from 'node:path';
const { loadProductContent } = await import('/home/user/a0/avereth-engine/tests/helpers.js');
const { shopKind, ordinaryOffer } = await import('/home/user/a0/avereth-engine/src/v4/counter.js');
const content = await loadProductContent();
const root = '/home/user/Claude-AI-RPG-Game/testrun_10b';
const files = ['user-20261212-025145-287/originals/chat_02.jsonl','user-20261212-092111-287/originals/chat_02.jsonl','user-20261213-083903-288/snapshot_03/originals/chat.jsonl','user-20261214-180151-290/snapshot_02/Avereth Engine Test v4 - 2026-12-14@18h01m51s270ms (1).jsonl','user-20261215-024428-290/Avereth Engine Test v4 - 2026-12-15@02h44m28s303ms.jsonl'].map(f=>root+'/'+f);
const venueRe = /\b(shop|workshop|forge|smithy|armou?ry|apothecary|alchemy|store|market|marketplace|stall|bazaar|emporium|outfitter|trading post|exchange|trader|merchant|vendor|laden|markt|stand|apotheke|kontor|schmiede)\b/i;
const tagged = place => (Array.isArray(place?.tags) ? place.tags : []).filter(t => typeof t === 'string' && t.startsWith('trade:'));
const trades = { monster_parts:'loot', smith:'smith', general:'goods', apothecary:'herbs', arcane:'arcane', leather:'armor' };
let sellers = new Map(); const ord = { yes: 0, no: 0, reasons: {} }; const stats = { offers: 0, sellers: 0, kind: 0, venue: 0, both: 0, noRole: 0 }; const missRoles = new Map(); const kinds = {};
for (const f of files) {
  let txt = fs.readFileSync(f,'utf8');
  const s = { places: {}, facts: {}, entities: {}, scene: { at: null, present: [] } };
  const seen = new Set();
  for (const line of txt.split('\n')) {
    if (!line.trim()) continue; let m; try { m = JSON.parse(line); } catch { continue; }
    const a = m?.extra?.avereth; if (!a?.events) continue;
    for (const e of a.events) {
      const d = e.d || {};
      if (e.t === 'place.created') s.places[d.place.id] = d.place;
      else if (e.t === 'place.updated' && s.places[d.id]) Object.assign(s.places[d.id], d.set || {});
      else if (e.t === 'entity.created') s.entities[d.entity.id] = d.entity;
      else if (e.t === 'fact.asserted' && d.fact) s.facts[d.fact.id || Math.random()] = d.fact;
      else if (e.t === 'offer.created' && !m.is_user) {
        const o = d.offer; if (!o || o.canon || o.gate || !o.lines?.some(l => (l.kind || 'goods') === 'goods')) continue;
        const key = f + '|' + o.seller + '|' + o.at; stats.offers++;
        { const st2 = { ...s, meta:{ruleset:2}, decisions: [], party: null, offers: {}, clock:{minute:0}, mode: 'story', scene: { at: o.at, present: ['pc', o.seller], threats: [], awareness: {} }, entities: { ...s.entities, pc: { sheet: { hp: 10, gold: 0 } } } }; let ok=false; try { ok = ordinaryOffer(st2, content, { status:'open', ...o }); } catch (err) { ord.reasons[err.message.slice(0,40)] = (ord.reasons[err.message.slice(0,40)]||0)+1; } ok ? ord.yes++ : ord.no++; }
        if (seen.has(key)) continue; seen.add(key); stats.sellers++;
        const st = { ...s, scene: { at: o.at, present: [o.seller] }, mode: 'story' };
        let k = null; try { k = shopKind(st, o.seller, content); } catch (err) { k = 'ERR'; }
        const place = s.places[o.at];
        const venue = !!(tagged(place).length || trades[place?.sub] || ['shop','market','workshop','store','stall'].includes(place?.kind) || venueRe.test(place?.name || ''));
        const role = Object.values(s.facts).find(x => x.s === o.seller && x.p === 'occupation')?.o || null;
        if (!role) stats.noRole++;
        if (k) { stats.kind++; kinds[k] = (kinds[k] || 0) + 1; }
        if (venue) stats.venue++;
        if (k && venue) stats.both++;
        else { const r = (role || '(keine Rolle)') + ' @ ' + (place?.name || o.at) + ' [' + o.lines.map(l => l.what).slice(0,2).join('; ') + ']'; missRoles.set(r, (missRoles.get(r) || 0) + 1); }
      }
    }
  }
}
console.log(stats, kinds, 'ordinaryOffer', ord);
console.log('Beispiele nicht erkannt:'); [...missRoles.entries()].slice(0, 25).forEach(([r, n]) => console.log(' ', n, r.slice(0, 160)));
