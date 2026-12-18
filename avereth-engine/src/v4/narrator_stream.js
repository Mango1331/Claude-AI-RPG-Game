// ST 1.19 decodes SSE frames; the native processor independently decides whether it consumed them successfully.
// Keep the transport receipt separate from the primary choice's regular stop.
export async function readNarratorFrames(frames, finish) {
    const reader = frames.getReader();
    let done = false, stopped = false, valid = true;
    let terminal = null;
    try {
        for (;;) {
            const frame = await reader.read();
            if (frame.done) break;
            if (done) continue; // ST stops decoding at the first [DONE].
            const data = frame.value.data;
            if (frame.value.type === 'error') valid = false;
            if (data === '[DONE]') {
                done = true;
                finish(valid && stopped);
            } else {
                try {
                    const packet = JSON.parse(data);
                    const choice = packet?.choices?.find(c => (c.index ?? 0) === 0);
                    // Wafer repeats the empty primary stop on its final usage receipt.
                    // It must belong to the same generation and carry no new output.
                    const receipt = stopped && terminal && packet.usage && packet.choices?.length === 1
                        && packet.id === terminal.id && packet.model === terminal.model && packet.provider === terminal.provider
                        && choice?.finish_reason === 'stop' && choice.native_finish_reason === terminal.native_finish_reason
                        && choice.delta && Object.entries(choice.delta).every(([k,v]) =>
                            k === 'role' ? v === 'assistant' : ['content','reasoning'].includes(k) && (v === '' || v === null))
                        && !choice.message && !packet.error;
                    if (receipt) { terminal = null; continue; }
                    if (packet?.error || (stopped && choice)) valid = false;
                    if (choice?.finish_reason != null) {
                        stopped = choice.finish_reason === 'stop';
                        if (!stopped) valid = false;
                        if (stopped && packet.id && packet.model && packet.provider) terminal = {
                            id:packet.id, model:packet.model, provider:packet.provider, native_finish_reason:choice.native_finish_reason
                        };
                    }
                } catch { valid = false; }
            }
        }
        return done;
    } finally {
        if (!done) finish(false);
        reader.releaseLock();
    }
}

// A processor instance belongs to exactly one native generation. Capture both sides of an async receipt.
export function streamReply(owner, ctx, epoch) {
    const processor = ctx.streamingProcessor;
    const msg = ctx.chat[processor?.messageId];
    if (!owner || processor !== owner.processor || ctx.chat !== owner.chat || ctx.getCurrentChatId() !== owner.chatId ||
        ctx.characterId !== owner.characterId || owner.epoch !== epoch || ctx.chat[owner.index] !== owner.user ||
        owner.user.mes !== owner.input || owner.user.extra?.avereth_action_input?.id !== owner.inputId ||
        owner.user.extra?.avereth_action_input?.revision !== owner.revision ||
        processor.messageId <= owner.index || !msg || msg.is_user || msg.is_system || msg !== ctx.chat.at(-1)) return null;
    if (owner.reply && (msg !== owner.reply || (msg.swipe_id ?? 0) !== owner.swipe)) return null;
    return msg;
}

// Literal chat-template boundaries only. Dialogue, including "User:" and ordinary angle brackets, is prose.
const roles = ['user','assistant','system','tool','end','endoftext','im_start','im_end'].map(r => '<|' + r + '|>');
export function narratorProse(text) {
    return text.slice(0, Math.min(text.length, ...roles.map(r => text.indexOf(r)).filter(i => i >= 0)));
}

// ST renders SSE deltas before MESSAGE_RECEIVED. Hold only a possible split marker. The independent
// provider receipt still drains the unmodified response through [DONE], even after a role switch.
export function guardNarratorStream(response) {
    if (!response.ok || !response.body) return response;
    const tails = new Map();
    let buffer = '';
    function filter(line) {
        if (!line.startsWith('data:')) return line;
        let packet;
        try { packet = JSON.parse(line.slice(5)); } catch { return line; }
        if (!Array.isArray(packet?.choices)) return line;
        for (const choice of packet.choices) {
            const id = choice.index ?? 0;
            const prev = tails.get(id);
            if (prev === null) {
                if (choice.delta?.content) choice.delta.content = '';
                continue;
            }
            if (typeof choice.delta?.content !== 'string' && !(prev && choice.finish_reason)) continue;
            const full = (prev || '') + (choice.delta?.content || '');
            const safe = narratorProse(full);
            const start = safe.lastIndexOf('<');
            const tail = !choice.finish_reason && start >= 0 && roles.some(r => r.startsWith(safe.slice(start))) ? safe.slice(start) : '';
            tails.set(id, safe.length < full.length ? null : tail);
            choice.delta ??= {};
            choice.delta.content = safe.slice(0, safe.length - tail.length);
        }
        return 'data: ' + JSON.stringify(packet) + (line.endsWith('\r') ? '\r' : '');
    }
    const body = response.body.pipeThrough(new TextDecoderStream()).pipeThrough(new TransformStream({
        transform(chunk, controller) {
            const lines = (buffer + chunk).split('\n');
            buffer = lines.pop();
            if (lines.length) controller.enqueue(lines.map(filter).join('\n') + '\n');
        },
        flush(controller) { if (buffer) controller.enqueue(filter(buffer)); },
    })).pipeThrough(new TextEncoderStream());
    return new Response(body, response);
}
