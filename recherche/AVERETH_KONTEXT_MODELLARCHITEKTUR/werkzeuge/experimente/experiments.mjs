// The experiment definitions (Phase II). One factor per comparison; the reference is A.
import { narratorSet, extractorSet, plannerSet, shuffle } from './select.mjs';
const T = '/home/user/cma/avereth-engine';
const { contractModules } = await import(`${T}/src/v4/contract_modules.js`);
import { chatAt, historyMessages, withHistory } from './history.mjs';
const { COMPACT } = await import(`${T}/src/v4/extract.js`);
export const ROUTES = {
  ref: ['z-ai/glm-5.3-flash', 'wafer/us'],
  glm53: ['z-ai/glm-5.3', 'wafer/us'],
  dsflash: ['deepseek/deepseek-v4.1-flash-1214', 'featherless/fp8'],
  qwen35: ['qwen/qwen4-35b-a3b', 'deepinfra/fp4'],
  oss120: ['openai/gpt-oss-120b', 'coreweave/fp4'],
  kimi: ['moonshotai/kimi-k3.1-pro', 'wafer/us'],
  gemma31: ['google/gemma-4-31b-it', 'coreweave/fp4'],
  mimo: ['xiaomi/mimo-v2.6-flash', 'featherless/fp8'],
};
const req = (c) => c.request;
function job(t, role, variant, rep, route, { messages, reasoning = 'low', stream = false } = {}) {
  const r = req(t[role === 'narrator' ? 'narr' : role]);
  return { id: `${variant}|${role}|${t.key}|${rep}`, exp: null, role, variant, situation: t.key, rep, route,
    messages: messages || r.messages, max_tokens: r.max_tokens, temperature: r.temperature, ...(r.top_p !== undefined ? { top_p: r.top_p } : {}), reasoning, stream };
}
export const EXPERIMENTS = {
  // C: reasoning of the helper roles
  E1: () => extractorSet().flatMap(t => [1, 2].flatMap(rep => [job(t, 'extract', 'A', rep, 'ref'), job(t, 'extract', 'C0', rep, 'ref', { reasoning: process.env.CMA_C0 || 'none' })])),
  E2: () => plannerSet().flatMap(t => [1, 2].flatMap(rep => [job(t, 'plan', 'A', rep, 'ref'), job(t, 'plan', 'C0', rep, 'ref', { reasoning: process.env.CMA_C0 || 'none' })])),
  // B: situational contract; streamed so the first story text is measured too
  E5: () => narratorSet().flatMap(t => [1, 2].flatMap(rep => [job(t, 'narrator', 'A', rep, 'ref', { stream: true }),
    job(t, 'narrator', 'B', rep, 'ref', { stream: true, messages: contractModules(req(t.narr).messages, 'situational').messages })])),
  // C: narrator reasoning
  E6: () => narratorSet().flatMap(t => [job(t, 'narrator', 'C0', 1, 'ref', { stream: true, reasoning: process.env.CMA_C0 || 'none' }), job(t, 'narrator', 'CH', 1, 'ref', { stream: true, reasoning: 'high' })]),
  // D: other models per role
  E3: () => extractorSet().flatMap(t => ['dsflash', 'qwen35', 'oss120'].map(r => job(t, 'extract', `D-${r}`, 1, r))),
  E4: () => plannerSet().flatMap(t => ['dsflash', 'qwen35'].map(r => job(t, 'plan', `D-${r}`, 1, r))),
  // B (extractor): the product's existing compact-output instruction (extract.js COMPACT), appended as runExtraction does
  E9: () => extractorSet().flatMap(t => [1, 2].map(rep => { const m = req(t.extract).messages; return job(t, 'extract', 'B-compact', rep, 'ref', { messages: [{ ...m[0], content: m[0].content + '\n' + COMPACT }, ...m.slice(1)] }); })),
  // E: verbatim history window 2 and 6 exchanges (A = 4, from E5); everything else as recorded
  E8: () => narratorSet().flatMap(t => [2, 6].map(h => { const [k] = t.key.split(':'); const chat = chatAt(k, t.step.split('/').pop(), t.chatI);
    return job(t, 'narrator', `H${h}`, 1, 'ref', { stream: true, messages: withHistory(req(t.narr).messages, historyMessages(chat, h)) }); })),
  E7: () => narratorSet().slice(0, 12).filter((_, i) => i % 3 !== 2).flatMap(t => ['glm53', 'dsflash', 'kimi', 'gemma31', 'mimo'].map(r => job(t, 'narrator', `D-${r}`, 1, r, { stream: true }))),
  // replication round: reference, high reasoning and DeepSeek flash on all 12 narrator situations, two new repetitions each
  E10: () => narratorSet().flatMap(t => [3, 4].map(rep => job(t, 'narrator', 'A', rep, 'ref', { stream: true }))
    .concat([2, 3].map(rep => job(t, 'narrator', 'CH', rep, 'ref', { stream: true, reasoning: 'high' })))
    .concat([2, 3].map(rep => job(t, 'narrator', 'D-dsflash', rep, 'dsflash', { stream: true })))),
};
export function build(name) {
  const jobs = EXPERIMENTS[name]().map(j => ({ ...j, exp: name, id: `${name}|${j.id}` }));
  return shuffle(jobs, 99); // interleave variants in time
}
