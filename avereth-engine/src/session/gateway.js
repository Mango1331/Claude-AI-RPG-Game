// LLM gateway for hosts that are not SillyTavern. One object serves the two kinds of calls a session makes:
//   call(req)     structured calls of the runtime (planner, extractor, Forge, party decision, commentary):
//                 the exact contract of src/v4/runtime.js (llm({messages, purpose, temperature, maxTokens, signal})
//                 -> {content, finish_reason, usage}, failures thrown with the runtime's error codes)
//   narrate(req)  the narrator: streamed prose, {messages, sampling, signal, onDelta} -> {content, finish_reason, usage}
//
// openAiGateway talks to any OpenAI-compatible chat-completions endpoint: OpenRouter directly, or the local proxy of
// client/serve.mjs, which keeps the API key out of the browser. Each role can use its own model.
import { providerResponseError } from '../v4/narrator_recovery.js';

export const ROLES = ['planner', 'narrator', 'extractor', 'forge', 'comment'];

/** The role a runtime call purpose belongs to (plan, plan_repair, extract_emergency, forge_skill, party_decision, comment ...). */
export function roleOf(purpose = '') {
    const p = String(purpose);
    if (p.startsWith('plan') || p.startsWith('party')) return 'planner';
    if (p.startsWith('extract') || p.startsWith('negotiat')) return 'extractor';
    if (p.startsWith('forge') || p.includes('forge')) return 'forge';
    if (p.startsWith('comment')) return 'comment';
    return 'planner';
}

const coded = (message, code, extra = {}) => Object.assign(new Error(message), { code, ...extra });

/** Server-sent events of a streamed chat completion -> text deltas; returns the final {content, finish_reason, usage}. */
export async function readStream(body, onDelta = () => {}) {
    const reader = body.getReader();
    const decoder = new TextDecoder();
    let buffer = '', content = '', finish = null, usage = null;
    for (;;) {
        const { done, value } = await reader.read();
        if (done) break;
        buffer += decoder.decode(value, { stream: true });
        let nl;
        while ((nl = buffer.indexOf('\n')) >= 0) {
            const line = buffer.slice(0, nl).trim();
            buffer = buffer.slice(nl + 1);
            if (!line.startsWith('data:')) continue;
            const data = line.slice(5).trim();
            if (data === '[DONE]') continue;
            let json;
            try { json = JSON.parse(data); } catch { continue; }
            if (json.error) throw providerResponseError(200, json);
            const choice = json.choices?.[0];
            const delta = choice?.delta?.content;
            if (typeof delta === 'string' && delta) { content += delta; onDelta(delta, content); }
            if (choice?.finish_reason) finish = choice.finish_reason;
            if (json.usage) usage = json.usage;
        }
    }
    return { content, finish_reason: finish, usage };
}

/**
 * @param {object} o
 * @param {string} o.endpoint chat-completions URL (e.g. https://openrouter.ai/api/v1/chat/completions or /llm/chat/completions)
 * @param {string} [o.apiKey] bearer key; omit when a local proxy adds it
 * @param {object} o.models model id per role ({planner, narrator, extractor, forge?, comment?}); `default` fills gaps
 * @param {object} [o.extraBody] merged into every request body (e.g. {reasoning: {effort: 'low'}} for OpenRouter)
 * @param {number} [o.timeoutMs] per request
 * @param {Function} [o.fetch] injectable fetch (tests)
 */
export function openAiGateway({ endpoint, apiKey = '', models = {}, extraBody = {}, timeoutMs = 120000, fetch: doFetch = globalThis.fetch, headers = {} }) {
    const model = (role) => models[role] || models.default || models.narrator || models.planner;
    async function post(body, { signal, stream = false }) {
        const ctl = new AbortController();
        let timedOut = false;
        const relay = () => ctl.abort();
        if (signal?.aborted) ctl.abort(); else signal?.addEventListener('abort', relay, { once: true });
        const timer = setTimeout(() => { timedOut = true; ctl.abort(); }, timeoutMs);
        try {
            let res;
            try {
                res = await doFetch(endpoint, {
                    method: 'POST', signal: ctl.signal,
                    headers: { 'Content-Type': 'application/json', ...(apiKey ? { Authorization: `Bearer ${apiKey}` } : {}), ...headers },
                    body: JSON.stringify({ ...extraBody, ...body, stream }),
                });
            } catch (error) {
                if (timedOut) throw coded(`LLM request timed out after ${timeoutMs} ms`, 'LLM_TIMEOUT');
                if (signal?.aborted) throw coded('LLM request cancelled by caller', 'LLM_CANCELLED');
                throw coded(String(error?.message || error), 'LLM_TRANSPORT', { phase: 'fetch', settled: true });
            }
            if (!res.ok) throw providerResponseError(res.status, await res.json().catch(() => null));
            if (stream) return { res, done: () => { clearTimeout(timer); signal?.removeEventListener('abort', relay); } };
            const json = await res.json().catch(() => null);
            if (!json || json.error || !json.choices) throw providerResponseError(res.status, json);
            const m = json.choices[0]?.message || {};
            const text = typeof m.content === 'string' ? m.content : Array.isArray(m.content) ? m.content.map((x) => x?.text || '').join('') : '';
            return { content: text, finish_reason: json.choices[0]?.finish_reason ?? null, usage: json.usage ?? null };
        } catch (error) {
            if (timedOut && !error.code) throw coded(`LLM request timed out after ${timeoutMs} ms`, 'LLM_TIMEOUT');
            throw error;
        } finally {
            if (!stream) { clearTimeout(timer); signal?.removeEventListener('abort', relay); }
        }
    }
    return {
        name: 'openai-compatible',
        offline: false,
        models,
        async call({ messages, purpose = 'structured', temperature = 0.1, maxTokens = 2500, signal = null }) {
            return post({ model: model(roleOf(purpose)), messages, temperature, max_tokens: maxTokens }, { signal });
        },
        async narrate({ messages, sampling = {}, signal = null, onDelta = () => {} }) {
            const { reasoning_effort, ...rest } = sampling;
            const body = { model: model('narrator'), messages, ...rest, ...(reasoning_effort ? { reasoning: { effort: reasoning_effort } } : {}) };
            const { res, done } = await post(body, { signal, stream: true });
            try {
                return await readStream(res.body, onDelta);
            } catch (error) {
                if (signal?.aborted) throw coded('narration stopped', 'LLM_CANCELLED');
                throw error;
            } finally { done(); }
        },
    };
}

/**
 * A gateway answered by functions instead of a provider: the Node tests, the browser smoke test and the offline mode
 * (src/session/offline.js) use it. `structured(req)` returns a string or {content}; `narrator(req)` returns prose.
 * Narration is streamed word by word through onDelta so the client exercises the same streaming path.
 */
export function scriptedGateway({ structured, narrator, name = 'scripted', offline = true, delayMs = 0 }) {
    const wait = (ms) => (ms > 0 ? new Promise((r) => setTimeout(r, ms)) : Promise.resolve());
    return {
        name,
        offline,
        models: {},
        async call(req) {
            await wait(delayMs);
            const a = await structured(req);
            return a && typeof a === 'object' ? a : { content: a ?? null, finish_reason: 'stop', usage: null };
        },
        async narrate(req) {
            const text = String(await narrator(req) ?? '');
            let acc = '';
            for (const part of text.split(/(?<=\s)/)) {
                if (req.signal?.aborted) throw coded('narration stopped', 'LLM_CANCELLED');
                acc += part;
                req.onDelta?.(part, acc);
                if (delayMs) await wait(Math.min(delayMs, 12));
            }
            return { content: text, finish_reason: 'stop', usage: null };
        },
    };
}
