import { randomId } from '../util.js';
// Physical transport leases, not game state. A local abort never proves remote completion.
export const capacityError = (message = 'Remote completion is unknown. No automatic retry was sent.') =>
    Object.assign(new Error(message), { code: 'LLM_CAPACITY_BLOCKED', retryable: false });

export function createRequestControl({ storage, locks, capacity = 4, changed = () => {} } = {}) {
    const memory = new Map(), running = new Map(), cached = new Map();
    // An operator grant belongs to this tab, provider, chat and failed attempt.
    // Keep the durable lease intact until a replacement is actually dispatched.
    let grant;
    const forget = () => { grant = null; };
    const read = key => {
        const text = storage?.getItem(`avereth.requests.v1:${key}`);
        if (!text) return memory.get(key) || { leases: [], retryUsed: false };
        if (cached.get(key)?.text !== text) cached.set(key, { text, data: JSON.parse(text) });
        return cached.get(key).data;
    };
    const write = (key, value) => {
        // Fail closed if the durable lease cannot be written.
        storage?.setItem(`avereth.requests.v1:${key}`, JSON.stringify(value));
        memory.set(key, value); changed(key, value);
    };
    function status(key, scope) {
        const [lease] = read(key).leases;
        if (!lease) return {};
        const reserved = grant?.key === key && grant.id === lease.id && grant.scope === scope;
        const unknown = lease.status === 'unknown' || !running.has(lease.id);
        return { id: lease.id, reserved, blocked: unknown && !reserved, active: !unknown };
    }
    const blocked = (key,scope) => !!status(key,scope).blocked;
    async function serial(key, fn, signal) {
        if (locks) return locks.request(`avereth.request:${key}`, { ...(signal ? { signal } : {}) }, fn);
        // Node tests / hosts without Web Locks: one instance, no claimed cross-tab protection.
        const previous = running.get(`queue:${key}`) || Promise.resolve();
        const next = previous.catch(() => {}).then(fn);
        running.set(`queue:${key}`, next);
        try { return await next; } finally { if (running.get(`queue:${key}`) === next) running.delete(`queue:${key}`); }
    }
    async function allowOne(key, { id, scope, current = () => true } = {}) {
        const release = () => {
            const s = read(key);
            const [lease] = s.leases;
            if (!current() || s.leases.length !== 1 || running.has(lease.id) || status(key,scope).reserved) return false;
            // A second failure needs a fresh, explicit acknowledgement of its own ID.
            if (id == null ? s.retryUsed : id !== lease.id) return false;
            grant = { key, scope, id: lease.id };
            return true;
        };
        // An active request in another tab must not be mistaken for an abandoned lease.
        return locks ? locks.request(`avereth.request:${key}`, {ifAvailable:true}, lock => lock ? release() : false) : release();
    }
    async function fetchRequest(key, send, { weight = 4, signal, meta = {}, scope, current = () => true, stream = false, inspectStream } = {}) {
        if (!Number.isInteger(weight) || weight < 1 || weight > capacity) throw capacityError('Invalid provider capacity weight');
        const ticket = status(key, scope);
        if (ticket.blocked) throw capacityError();
        const permission = ticket.reserved ? grant : null;
        // The lock spans response consumption, not merely response headers.
        let answer, deliver;
        const delivered = new Promise((resolve, reject) => { deliver = { resolve, reject }; });
        const work = serial(key, async () => {
            if (signal?.aborted || !current()) throw Object.assign(new Error('Cancelled before dispatch'), { name: 'AbortError' });
            if (permission) {
                if (permission !== grant || !status(key, scope).reserved) throw capacityError();
                forget();
            } else if (read(key).leases.length) throw capacityError();
            const id = randomId(); // .281 F0: the shared id with its fallback (src/util.js)
            const previousAttempt = (read(key).attempts || []).findLast(a => a.origin_chat === meta.origin_chat && a.input_id === meta.input_id && a.revision === meta.revision && a.phase === meta.phase);
            const lease = { ...meta, id, request_id:id, capacity_key:key, attempt:(previousAttempt?.attempt || 0)+1, weight, status: 'active' };
            write(key, { ...read(key), retryUsed: !!permission, leases: [lease], attempts:[...(read(key).attempts || []).slice(-31),{...lease,started:Date.now()}] });
            running.set(id, true);
            let terminal = false, rejectedCapacity = false;
            try {
                answer = await send();
                const copy = answer.clone();
                if (stream && answer.ok) {
                    deliver.resolve(answer);
                    if (inspectStream) terminal = await inspectStream(copy);
                    else {
                        const reader = copy.body.getReader(), decoder = new TextDecoder();
                        let pending = '';
                        while (true) {
                            const { done, value } = await reader.read();
                            if (done) break;
                            pending += decoder.decode(value, { stream: true });
                            const lines = pending.split('\n'); pending = lines.pop();
                            for (const line of lines) if (line.trim() === 'data: [DONE]') terminal = true;
                        }
                    }
                } else {
                    const body = await copy.json().catch(() => null);
                    const error = body?.error;
                    rejectedCapacity = answer.status === 429 || /concurrency|too many requests/i.test(JSON.stringify(error || ''));
                    // A generic ST error body (including HTTP 200/500) does not establish whether the
                    // upstream generation stopped. Only a definite request rejection or completed choices do.
                    terminal = !rejectedCapacity && ((!answer.ok && answer.status >= 400 && answer.status < 500)
                        || Array.isArray(body?.choices) && body.choices.length > 0 && body.choices.every(x => x.finish_reason != null));
                    // Return only after classification, so an immediate retry cannot outrun the lease.
                }
            } catch (error) { deliver.reject(error); throw error; }
            finally {
                running.delete(id);
                const s = read(key);
                const attempts=(s.attempts || []).map(a=>a.id===id?{...a,status:terminal?'terminal':'unknown',ended:Date.now()}:a);
                if (s.leases.length === 1 && s.leases[0].id === id) write(key, terminal ? { ...s, attempts, leases: [], retryUsed: false } : {
                    ...s, attempts, leases: [{ ...lease, status: 'unknown', reason: rejectedCapacity ? 'provider_capacity' : 'remote_completion_unknown' }],
                });
            }
            if (!stream || !answer.ok) deliver.resolve(answer);
        }, signal);
        work.catch(error => deliver.reject(error));
        return delivered;
    }
    return { fetchRequest, blocked, allowOne, forget, status, inspect: key => structuredClone(read(key)) };
}
