// D9 helpers (ported from R/agents/d9-traps/engine/probes/lib.mjs onto the ENGINE-parameterised lib.mjs).
import { content, U20, rec, foldChat, prepareGenerationAsync, processReplyAny, runExtraction, BUILD, load } from './lib.mjs';
export { content, rec, foldChat, BUILD, load };
export const S4 = 'loc.old_crown_catacombs.l1_s4', S3 = 'loc.old_crown_catacombs.l1_s3', S2 = 'loc.old_crown_catacombs.l1_s2', S1 = 'loc.old_crown_catacombs.l1_s1';
export const CATA = 'loc.old_crown_catacombs', HALL = 'loc.alderwatch.guild_hall', TOWN = 'loc.alderwatch', VERGE = 'loc.alderwatch.verge', REALM = 'realm.valedorn_crown';
export const QUEST = 'quest.clear_old_crown_catacombs_level_1';
export const NEVER = 1e9, SURE = 0.0001;
export const upTo = (n) => structuredClone(U20.chat.slice(0, n + 1));
export async function scores(set, fn) {
    const was = { ...content.rules.checks.difficulty_scores };
    Object.assign(content.rules.checks.difficulty_scores, set);
    try { return await fn(); } finally { Object.assign(content.rules.checks.difficulty_scores, was); }
}
export function scripted(queue, calls = []) {
    return async ({ purpose }) => {
        calls.push(purpose);
        const next = queue.shift();
        if (!next || next.purpose !== purpose) { calls.push(`UNEXPECTED:${purpose}`); return '{}'; }
        return next.content;
    };
}
export const plan = (commands) => [{ purpose: 'plan', content: JSON.stringify({ commands }) }];
export const extract = (o) => [{ purpose: 'extract', content: JSON.stringify({ scene: 'here', memory: null, ...o }) }];
/** Replace player message i (record removed) or append one, and play it with scripted answers. */
export async function player(chat, i, mes, answers, opts = {}) {
    if (chat[i]) { chat[i].mes = mes ?? chat[i].mes; delete chat[i].extra.avereth; } else chat.push({ mes, is_user: true, is_system: false, extra: opts.extra || {} });
    return prepareGenerationAsync(chat, content, { type: 'normal', llm: scripted(structuredClone(answers || []), opts.calls || []) });
}
/** Replace reply i (record removed) or append one, and process it with a scripted extraction. */
export async function reply(chat, i, mes, answers) {
    if (chat[i]) { if (mes != null) chat[i].mes = mes; delete chat[i].extra.avereth; delete chat[i].extra.display_text; } else chat.push({ mes, is_user: false, is_system: false, extra: {} });
    const r = processReplyAny(chat, i, content, {});
    if (r.extract) await runExtraction(chat, i, content, scripted(structuredClone(answers)));
    return r;
}
export const outcomeOf = (chat, i) => rec(chat[i])?.events?.findLast((e) => e.t === 'outcome.recorded')?.d.outcome;
export const evs = (chat, i, t) => (rec(chat[i])?.events || []).filter((e) => e.t === t);
export const lines = (o) => [...(o?.actions || []), ...(o?.extra || [])];
export function summary(chat, i) {
    const s = foldChat(chat).state;
    const f = (id) => s.features?.[id] ? `${id}:${s.features[id].hidden ? 'hidden' : 'found'}/${s.features[id].status}@${s.features[id].at.split('.').at(-1)}` : `${id}:-`;
    return {
        at: s.scene.at, minute: s.clock.minute, hp: s.entities.pc.sheet.hp,
        features: Object.keys(s.features || {}).map(f).join(' '),
        moved: evs(chat, i, 'scene.moved').map((e) => e.d.at).filter(Boolean),
        checks: evs(chat, i, 'check.recorded').map((e) => `${e.d.feature || e.d.what}:${e.d.roll}:${e.d.success}`),
        time: evs(chat, i, 'time.advanced').map((e) => `${e.d.minutes}(${e.d.why})`),
        rejected: evs(chat, i, 'delta.rejected').map((e) => `${e.d.item?.type}#${e.d.item?.seq}:${e.d.rule}:${String(e.d.why).slice(0, 110)}`),
        expired: evs(chat, i, 'cmd.expired').map((e) => `${e.d.seq}:${e.d.reason}`),
        coin: evs(chat, i, 'coin.changed').map((e) => e.d.delta),
        quest: s.quests?.[QUEST]?.status,
    };
}
export function springs(o) { return (o?.conditionals || []).filter((k) => k.kind === 'spring').map((k) => ({ seq: k.seq, feature: k.feature, at: k.at.split('.').at(-1), success: k.success, passed: !!k.passed, roll: k.record?.roll ?? k.auto })); }
export const trap = (id, at, over = {}) => ({ t: 'feature.set', d: { feature: { id, at, name: over.name || `trap ${id}`, kind: 'hazard', hidden: true, status: 'active', trigger: 'enter', stat: 'AGI', difficulty: 'moderate', harm: 'hp', on: null, since: { turn: 21, minute: 800 }, found: null, history: [], by: 'test', ...over } } });
export const arr = (at, seq = 1, extra = {}) => ({ seq, type: 'arrive', at, with: null, forced_by: null, ...extra });
export const time = (seq, minutes, evidence, during = 'travel') => ({ seq, type: 'time', during, evidence, minutes });
