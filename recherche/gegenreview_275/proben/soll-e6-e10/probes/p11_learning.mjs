// Probe 11 (E8 point 8, catalog §3.7): study typed against planned; a teacher without a commitment; a rank refusal.
import { content, SC, foldChat, rec, typed, planned, booked, outcome, out } from './lib.mjs';
import { validateActionSelection } from '../engine/src/action_input.js';
import { itemTraits } from '../engine/src/v4/items.js';
import { humanSheet } from '../engine/src/npcgen.js';
import { npcTemplate } from '../engine/src/content.js';
import { growthModel } from '../engine/src/ui/model/growth.js';
const CHAR = SC.s10_charakter.chat;
function withPrimer({ rank = null, teacher = true, commitment = true, level = null } = {}) {
    const chat = structuredClone(CHAR.slice(0, 83)), s = foldChat(chat).state, r = rec(chat.findLast((m) => m.extra?.avereth?.events?.length));
    const name = `${rank === 'E' ? 'E-rank ' : ''}Primer of the Bolt`, teaches = { source: 'manual', fn: 'bolt', tags: ['Arcane'], aspects: null, ...(rank ? { rank } : {}) };
    const ev = [{ t: 'object.created', d: { object: { id: 'obj.primer', name, kind: 'document', stack: false, qty: 1, unit: null, ...itemTraits(content, { name, kind: 'document', teaches }, 0), holder: { entity: 'pc' }, marks: [], for_quests: [], source: { turn: 1, how: 'loot' } } } }];
    if (teacher) ev.push({ t: 'entity.created', d: { entity: { id: 'npc.mira', kind: 'npc', name: 'Mira', descriptors: ['hedge mage'], status: 'alive', location: s.scene.location, at: s.scene.at, template: 'hedge_mage', sheet: humanSheet(npcTemplate(content, 2, 'hedge_mage'), { class: 'mage' }, content) } } },
        { t: 'scene.entered', d: { id: 'npc.mira', band: 'SHORT', cover: 'none' } });
    if (teacher && commitment) ev.push({ t: 'service.granted', d: { service: 'training', what: 'lessons', by: 'npc.mira', at: s.scene.at, turn: s.turn } });
    r.events.splice(-1, 0, ...ev);
    return chat;
}
// (1) equality: the typed study of a manual against the planned study
{
    const a = withPrimer(), b = withPrimer();
    const sel = { kind: 'study', material: 'obj.primer', minutes: 60 };
    out('(1) typed study valid', validateActionSelection({ id: 'x', ...sel }, foldChat(a).state, content).ok);
    const ta = await typed(a, sel, { text: 'Lernen: Primer of the Bolt (1 Stunde)' });
    await planned(b, { type: 'activity', kind: 'study', what: null, minutes: 60, until: null, learn: null, learn_rank: null, teacher: null, tags: null, aspects: null, material: 'obj.primer' }, 'I study the primer for an hour.');
    out('  calls of the typed turn', ta.calls);
    out('  typed booked', booked(a).map((e) => e.t));
    out('  equal typed vs planned', JSON.stringify(booked(a)) === JSON.stringify(booked(b)));
    out('  pane lists the manual / the teacher', [growthModel(foldChat(withPrimer()).state, content).learning.manuals, growthModel(foldChat(withPrimer()).state, content).learning.teachers]);
}
// (2) a teacher here without a commitment: not in the pane, and the typed lesson is refused by the handler
{
    const s = foldChat(withPrimer({ commitment: false })).state;
    out('\n(2) teachers in the pane without a commitment', growthModel(s, content).learning.teachers);
    out('  typed train with that teacher', validateActionSelection({ id: 'x', kind: 'train', learn: 'bolt', teacher: 'npc.mira', minutes: 60 }, s, content).reason?.slice(0, 200));
}
// (3) rank: an E-rank manual in the hands of an F-rank character (the sheet's level lowered on a state copy)
{
    const s = structuredClone(foldChat(withPrimer({ rank: 'E', teacher: false })).state);
    out('\n(3) manual profile', s.objects['obj.primer'].profile || s.objects['obj.primer'].teaches || Object.keys(s.objects['obj.primer']));
    const hi = validateActionSelection({ id: 'x', kind: 'study', material: 'obj.primer', minutes: 60 }, s, content);
    out('  as the archived E character', hi.ok ? 'ok' : hi.reason?.slice(0, 160));
    s.entities.pc.sheet.level = 5;
    const lo = validateActionSelection({ id: 'x', kind: 'study', material: 'obj.primer', minutes: 60 }, s, content);
    out('  as an F character (level 5)', lo.ok ? 'ok' : lo.reason?.slice(0, 220));
    out('  the pane still lists the manual', growthModel(s, content).learning.manuals);
}
