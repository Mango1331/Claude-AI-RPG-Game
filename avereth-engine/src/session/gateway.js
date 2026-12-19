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

/**
 * Server-sent events of a streamed chat completion -> text deltas; returns the final {content, finish_reason, usage}.
 * `onChunk` is called for every network chunk (the gateway's idle timer).
 */
export async function readStream(body, onDelta = () => {}, onChunk = () => {}) {
    const reader = body.getReader();
    const decoder = new TextDecoder();
    let buffer = '', content = '', finish = null, usage = null;
    const line = (raw) => {
        const l = raw.trim();
        if (!l.startsWith('data:')) return;
        const data = l.slice(5).trim();
        if (data === '[DONE]') return;
        let json;
        try { json = JSON.parse(data); } catch { return; }
        if (json.error) throw providerResponseError(200, json);
        const choice = json.choices?.[0];
        const delta = choice?.delta?.content;
        if (typeof delta === 'string' && delta) { content += delta; onDelta(delta, content); }
        if (choice?.finish_reason) finish = choice.finish_reason;
        if (json.usage) usage = json.usage;
    };
    for (;;) {
        const { done, value } = await reader.read();
        if (done) break;
        onChunk();
        buffer += decoder.decode(value, { stream: true });
        let nl;
        while ((nl = buffer.indexOf('\n')) >= 0) { line(buffer.slice(0, nl)); buffer = buffer.slice(nl + 1); }
    }
    buffer += decoder.decode();
    if (buffer.trim()) line(buffer);
    return { content, finish_reason: finish, usage };
}

/**
 * @param {object} o
 * @param {string} o.endpoint chat-completions URL (e.g. https://openrouter.ai/api/v1/chat/completions or /api/llm of the local server)
 * @param {string} [o.apiKey] bearer key; omit when a local proxy adds it
 * @param {object} o.models model id per role ({planner, narrator, extractor, forge?, comment?}); `default` fills gaps
 * @param {object} [o.extraBody] merged into every request body (e.g. {provider: {...}} for OpenRouter)
 * @param {object} [o.roleBody] merged into the body of one role only ({narrator: {reasoning: {effort: 'low'}}})
 * @param {number} [o.timeoutMs] a structured call as a whole; a stream until its first chunk
 * @param {number} [o.idleMs] a stream between two chunks (a long narration that keeps arriving never times out)
 * @param {number} [o.retries] narrator retries after a transient provider error before any text arrived (as ST's
 *   narrator_recovery.js: one)
 * @param {Function} [o.fetch] injectable fetch (tests)
 */
export function openAiGateway({ endpoint, apiKey = '', models = {}, extraBody = {}, roleBody = {}, timeoutMs = 120000, idleMs = 45000, retries = 1, fetch: doFetch = globalThis.fetch, headers = {} }) {
    const model = (role) => models[role] || models.default || models.narrator || models.planner;
    async function post(body, { signal, stream = false }) {
        const ctl = new AbortController();
        let timedOut = false, timer = null;
        const arm = (ms) => { clearTimeout(timer); timer = setTimeout(() => { timedOut = true; ctl.abort(); }, ms); };
        const relay = () => ctl.abort();
        if (signal?.aborted) ctl.abort(); else signal?.addEventListener('abort', relay, { once: true });
        const release = () => { clearTimeout(timer); signal?.removeEventListener('abort', relay); };
        // which side ended it: the caller (stop) or the clock
        const ended = (error) => {
            if (signal?.aborted) return coded('LLM request cancelled by caller', 'LLM_CANCELLED');
            if (timedOut) return coded(`LLM request timed out (${stream ? 'no data for' : 'after'} ${stream ? idleMs : timeoutMs} ms)`, 'LLM_TIMEOUT');
            return error;
        };
        arm(timeoutMs);
        let res;
        try {
            res = await doFetch(endpoint, {
                method: 'POST', signal: ctl.signal,
                headers: { 'Content-Type': 'application/json', ...(apiKey ? { Authorization: `Bearer ${apiKey}` } : {}), ...headers },
                body: JSON.stringify({ ...extraBody, ...body, stream }),
            });
        } catch (error) {
            release();
            const e = ended(null);
            throw e || coded(String(error?.message || error), 'LLM_TRANSPORT', { phase: 'fetch', settled: true });
        }
        if (!res.ok) { const json = await res.json().catch(() => null); release(); throw providerResponseError(res.status, json); }
        if (stream) {
            arm(idleMs);
            return { res, touch: () => arm(idleMs), ended, release };
        }
        try {
            const json = await res.json().catch(() => null);
            if (!json || json.error || !json.choices) throw providerResponseError(res.status, json);
            const m = json.choices[0]?.message || {};
            const text = typeof m.content === 'string' ? m.content : Array.isArray(m.content) ? m.content.map((x) => x?.text || '').join('') : '';
            return { content: text, finish_reason: json.choices[0]?.finish_reason ?? null, usage: json.usage ?? null };
        } catch (error) { throw ended(error); }
        finally { release(); }
    }
    async function narrateOnce({ messages, sampling, signal, onDelta }) {
        const { reasoning_effort, ...rest } = sampling;
        const body = { model: model('narrator'), messages, ...rest, ...(reasoning_effort ? { reasoning: { effort: reasoning_effort } } : {}), ...(roleBody.narrator || {}) };
        const { res, touch, ended, release } = await post(body, { signal, stream: true });
        try { return await readStream(res.body, onDelta, touch); }
        catch (error) { throw ended(error); }
        finally { release(); }
    }
    return {
        name: 'openai-compatible',
        offline: false,
        models,
        async call({ messages, purpose = 'structured', temperature = 0.1, maxTokens = 2500, signal = null }) {
            const role = roleOf(purpose);
            return post({ model: model(role), messages, temperature, max_tokens: maxTokens, ...(roleBody[role] || {}) }, { signal });
        },
        async narrate({ messages, sampling = {}, signal = null, onDelta = () => {} }) {
            let told = false;
            const tell = (d, acc) => { told = true; onDelta(d, acc); };
            for (let attempt = 0; ; attempt++) {
                try { return await narrateOnce({ messages, sampling, signal, onDelta: tell }); }
                catch (error) {
                    // one more try only for a transient provider answer before any word arrived (nothing to throw away)
                    if (told || attempt >= retries || signal?.aborted || !(error?.code === 'LLM_PROVIDER' && error.retryable)) throw error;
                }
            }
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
