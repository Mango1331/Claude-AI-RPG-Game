// Probe 4 (E8 point 8 and catalog §3.6/§3.7): the counter-probes the stage sheet names and e8_growth does not pin:
// full Passive slots with the Passive given up, the class choice postponed, the tab's attention mark, a rank refusal.
import { content, SC, foldChat, rec, typed, planned, booked, events, types, outcome, out, actionPrefix, prepareGenerationAsync, scripted } from './lib.mjs';
import { campaign, say, inject } from '../engine/tests/v4/patch8_lib.js';
import { definePassive, gainPassive } from '../engine/src/passives.js';
import { engineEvidence, passiveOffers } from '../engine/src/v4/passive_growth.js';
import { validateActionSelection } from '../engine/src/action_input.js';
import { growthModel } from '../engine/src/ui/model/growth.js';
import { sheetModel } from '../engine/src/ui/model/panes.js';
import { sheetHtml, tabStates } from '../engine/src/ui/view/hub.js';
import { statusModel } from '../engine/src/ui/model/status.js';

const ACT = (kind, more = {}) => ({ type: 'activity', kind, what: null, minutes: null, until: null, learn: null, teacher: null, tags: null, aspects: null, material: null, ...more });
const ORIGIN = { kind: 'training', note: 'a test precondition' };
const unrated = (id, name, effects, more = {}) => ({ id, name, description: 'A test Passive.', origin: ORIGIN, rank: 'F', scope: 'always', effects, ...more });
const FOUR = [
    unrated('dyn.passive_iron_hide', 'Iron Hide', [{ kind: 'stat_bonus', stat: 'DEF', value: 2 }]),
    unrated('dyn.passive_deep_wells', 'Deep Wells', [{ kind: 'max_bonus', resource: 'mp', value: 10 }]),
    unrated('dyn.passive_keen_edge', 'Keen Edge', [{ kind: 'stat_bonus', stat: 'MATK', value: 2 }]),
    { ...unrated('dyn.passive_quiet_mind', 'Quiet Mind', [{ kind: 'core_stat_bonus', stat: 'WIL', value: 2 }]), quality: 'ordinary' },
];
const CROWN = { key: 'test.crown_relic', quality: 'legendary', why: 'the crown relic of a test fixture, opened by the engine', effects: [{ kind: 'core_stat_bonus', stat: 'INT', value: 4 }, { kind: 'max_bonus', resource: 'mp', value: 50 }, { kind: 'resist', damage_type: 'magical', pct: 15 }] };
const named = (q, name, flavor = 'x') => JSON.stringify({ skills: JSON.parse(q.messages[1].content).drafts.map((d) => ({ key: d.key, name, flavor })) });

// (1) four slots held and a legendary offer: the pane's model, the typed accept with and without the Passive given up
{
    const g = await campaign(content, { cls: 'Mage', skills: 'Arcane Bolt + Arcane Ward' });
    for (const def of FOUR) { const d = definePassive(g.state(), content, def); inject(g, d.events); inject(g, gainPassive(g.state(), content, 'pc', def.id, 'test').events); }
    inject(g, engineEvidence(g.state(), content, CROWN).events);
    const base = g.llm; g.llm = async (q) => (q.purpose.startsWith('forge') ? named(q, 'Crown of Embers') : base(q));
    await say(g, '*i rest for ten minutes*', ACT('rest', { minutes: 10, quote: 'i rest for ten minutes' }));
    await g.reply('He rests.', { expected: {}, deltas: [] });
    const s = g.state(), offer = passiveOffers(s)[0];
    out('\n(1) offer', [offer.id, offer.quality, offer.passive.name]);
    const gm = growthModel(s, content), o = gm.offers.find((x) => x.id === offer.id);
    out('  pane model offer', { kind: o.kind, replace: o.replace?.map((p) => p.name), blocked: o.blocked });
    const html = sheetHtml(sheetModel(s, content), gm, { confirm: { kind: 'accept', id: offer.id } });
    out('  confirm row names the Passive given up', [/Dafür gibt er dieses Passiv für immer auf/.test(html), /data-av-replace=/.test(html)]);
    out('  typed accept without replace', validateActionSelection({ id: 'x', kind: 'development.accept', offer: offer.id }, s, content));
    const ok = validateActionSelection({ id: 'x', kind: 'development.accept', offer: offer.id, replace: 'dyn.passive_iron_hide' }, s, content);
    out('  typed accept with replace: ok', [ok.ok, (ok.preview?.line || ok.reason || '').slice(0, 150)]);
    out('  typed accept naming a Passive he does not hold', validateActionSelection({ id: 'x', kind: 'development.accept', offer: offer.id, replace: 'dyn.passive_none' }, s, content).reason?.slice(0, 160));
    // equality: typed development.accept {offer, replace} against the planned passive.accept {offer, replace}
    const a = structuredClone(g.chat), b = structuredClone(g.chat);
    const ta = await typed(a, { kind: 'development.accept', offer: offer.id, replace: 'dyn.passive_iron_hide' }, { text: 'Annehmen: Crown of Embers' });
    const tb = await planned(b, { type: 'passive.accept', offer: offer.id, replace: 'dyn.passive_iron_hide' }, 'I give up my Iron Hide for it. I accept it.');
    out('  typed calls / planned calls', [ta.calls, tb.calls]);
    out('  typed event types', booked(a).map((e) => e.t));
    out('  equal booking typed vs planned', JSON.stringify(booked(a)) === JSON.stringify(booked(b)));
    out('  passives after', Object.keys(foldChat(a).state.entities.pc.sheet.passives));
    // decline (final)
    const c = structuredClone(g.chat), d = structuredClone(g.chat);
    await typed(c, { kind: 'development.decline', offer: offer.id }, { text: 'Ablehnen: Crown of Embers' });
    await planned(d, { type: 'passive.decline', offer: offer.id }, 'No. I let it pass.');
    out('  decline: typed event types', booked(c).map((e) => e.t));
    out('  decline equal typed vs planned', JSON.stringify(booked(c)) === JSON.stringify(booked(d)));
}
// (2) the class choice postponed ("Später"): what the typed turn books
{
    const CHAR = SC.s10_charakter.chat, chat = structuredClone(CHAR.slice(0, 83)), s = foldChat(chat).state;
    const cls = (s.decisions || []).find((x) => x.kind === 'class');
    out('\n(2) class decision', [cls?.id, cls?.state, (cls?.options || []).map((x) => x.id)]);
    const t = await typed(chat, { kind: 'development.decline', offer: cls.id }, { text: 'Ablehnen: Klassenwahl' });
    out('  action', t.r.action);
    out('  booked events of "Später"', booked(chat).map((e) => e.t));
    out('  outcome line', outcome(chat)?.actions?.[0]?.slice(0, 160));
    const after = foldChat(chat).state;
    out('  the class offer after it', (after.decisions || []).filter((x) => x.kind === 'class').map((x) => [x.id, x.state]));
    out('  state equal apart from turn/last', JSON.stringify({ ...after, turn: 0, last: 0, log: 0 }) === JSON.stringify({ ...s, turn: 0, last: 0, log: 0 }));
    // (3) the Charakter tab's attention mark and the status bar's count after every offer is answered and the points spent
    const done = structuredClone(CHAR.slice(0, 83));
    await typed(done, { kind: 'development.accept', offer: 'dec.skill.evo_mage_flame_lance_rank_enc_t33_enc_t36' }, { text: 'a' });
    const s1 = foldChat(done).state;
    out('\n(3) after accepting the evolution: decisions', (s1.decisions || []).map((d) => [d.kind, d.id.slice(0, 30), d.state]));
    out('  status offers / tab attn / free', [statusModel(s1, content).offers, tabStates(s1, content).sheet.attn, s1.entities.pc.sheet.free_points]);
}
