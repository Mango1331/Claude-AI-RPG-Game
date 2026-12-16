// Shared loaders for the offline combat measurement (R7). Read-only use of the product code at /home/user/a0/avereth-engine.
import fs from 'node:fs';
import path from 'node:path';
import { gunzipSync } from 'node:zlib';
export const E = process.env.ENGINE || '/home/user/a0/avereth-engine';
export const FIXDIR = '/home/user/a0/avereth-engine/tests/v4/fixtures';
export const IIB = '/home/user/Claude-AI-RPG-Game/testrun_10b/openrouter-20261216-ui-naturtest';
export const host = await import(E + '/src/host.js');
export const runtime = await import(E + '/src/v4/runtime.js');
export const { activeMessage } = await import(E + '/src/v4/revisions.js');
const { loadContentPack } = await import(E + '/src/content.js');
export const content = await loadContentPack(async (f) => JSON.parse(fs.readFileSync(path.join(E, 'content', f), 'utf8')));
export const { read: readRecording, project } = await import('/home/user/a0/avereth-engine/tools/st_live/live/campaign_trace.mjs');
export const { toJsonLines } = await import(E + '/tools/extract_adapter.mjs');

export function readFixture(f) {
    let b = fs.readFileSync(f);
    if (f.endsWith('.gz')) b = gunzipSync(b);
    const t = b.toString();
    if (f.includes('.jsonl')) return t.trim().split('\n').map((l) => JSON.parse(l)).filter((x) => x.mes !== undefined);
    const j = JSON.parse(t);
    const c = Array.isArray(j) ? j : j.chat;
    return c.filter((x) => x && x.mes !== undefined);
}

// generation id -> {cached, reasoning} from the provider receipts (II-B only)
let GEN = null;
export function genInfo(id) {
    if (!GEN) {
        GEN = new Map();
        for (const g of JSON.parse(fs.readFileSync(IIB + '/messung/generationen.json', 'utf8'))) GEN.set(g.id, g);
    }
    return GEN.get(id) || null;
}

export const SOURCES = [
    { name: 'iib.pilot', kind: 'iib', file: IIB + '/kampagnen/pilot.gz' },
    { name: 'iib.mara', kind: 'iib', file: IIB + '/kampagnen/mara.gz' },
    { name: 'iib.linn', kind: 'iib', file: IIB + '/kampagnen/linn.gz' },
    { name: 'iib.ivo', kind: 'iib', file: IIB + '/kampagnen/ivo.gz' },
    { name: 'u20_270', kind: 'fix', file: FIXDIR + '/user20_270.json.gz' },
    { name: 'u21_276', kind: 'fix', file: FIXDIR + '/user21_276_full.jsonl.gz' },
    { name: 'u22_277', kind: 'fix', file: FIXDIR + '/user22_277.jsonl.gz' },
    { name: 'u24_283', kind: 'fix', file: FIXDIR + '/user24_originals.json.gz' },
    { name: 'u26_286', kind: 'fix', file: FIXDIR + '/user26_286_originals.json.gz' },
    { name: 'u28_287', kind: 'fix', file: FIXDIR + '/user28_287_trade.json.gz' },
    { name: 'u29_287', kind: 'fix', file: FIXDIR + '/user29_287.json.gz' },
    { name: 'u30_288', kind: 'fix', file: FIXDIR + '/user30_288.json.gz' },
];

/**
 * Load one source: the final chat, and for II-B the paid calls per player-input index (every paid call of the
 * recordings sits in a step with exactly one input; checked in steps.mjs), plus step wall times.
 */
export function loadSource(src) {
    if (src.kind === 'fix') return { chat: readFixture(src.file), callsByInput: null, stepByInput: null };
    const r = readRecording(src.file);
    let chat = structuredClone(r.head.opening);
    const callsByInput = new Map(), stepByInput = new Map();
    for (const [k, s] of r.steps.entries()) {
        chat = chat.slice(0, s.patch.from).concat(structuredClone(s.patch.tail));
        const paid = s.calls.filter((c) => c.role !== 'player').map((c) => {
            const resp = typeof c.response === 'string' ? JSON.parse(c.response) : c.response || {};
            const g = resp.generation ? genInfo(resp.generation) : null;
            return {
                purpose: c.role, ms: resp.ms ?? null, prompt: resp.input ?? null, completion: resp.output ?? null,
                cached: g?.native_tokens_cached ?? null, reasoning: g?.native_tokens_reasoning ?? null, usd: resp.usd ?? null,
                finish: resp.finish ?? null, text: resp.text ?? null, gen_latency: g?.latency ?? null, gen_time: g?.generation_time ?? null,
            };
        });
        const player = s.calls.find((c) => c.role === 'player');
        const presp = player ? (typeof player.response === 'string' ? JSON.parse(player.response) : player.response) : null;
        if (s.inputs.length) {
            const u = s.inputs[s.inputs.length - 1];
            callsByInput.set(u, [...(callsByInput.get(u) || []), ...paid]);
            stepByInput.set(u, { step: k + 1, ms: s.ms, player_ms: presp?.ms ?? null, action: s.action?.kind, label: (s.action?.label || '').slice(0, 60) });
        }
    }
    return { chat, callsByInput, stepByInput, head: r.head };
}

/** Calls kept in the records of personal fixtures (older builds): user record (planner, board, forge, party) and reply. */
export function recordCallsUser(r) {
    const out = [];
    const take = (arr, fallbackPurpose, fallbackMs) => {
        if (Array.isArray(arr) && arr.length) for (const c of arr) out.push({ purpose: c.purpose || fallbackPurpose, ms: c.ms ?? null, prompt: c.prompt ?? null, completion: c.completion ?? null, cached: c.cached ?? null, reasoning: c.reasoning ?? null, usd: null, error: c.error || undefined });
        else if (Number.isFinite(fallbackMs)) out.push({ purpose: fallbackPurpose, ms: fallbackMs, prompt: null, completion: null, cached: null, usd: null, synthetic: true });
    };
    if (r.plan) take(r.plan.llm, 'plan', r.plan.ms);
    else if (r.interp) take(r.interp.llm, 'interpret', r.interp.ms);
    if (r.board) take(r.board.llm, 'board', r.board.ms);
    if (r.forge) take(r.forge.llm, 'forge', r.forge.ms);
    if (r.party_call) take([r.party_call], 'party_decision');
    if (Array.isArray(r.party_calls)) take(r.party_calls, 'party_decision');
    return out;
}
export function recordCallsReply(r) {
    const out = [];
    if (r?.narration && Number.isFinite(r.narration.ms)) out.push({ purpose: 'narrator', ms: r.narration.ms, prompt: null, completion: null, cached: null, usd: null, ctx_tokens: r.narration.context?.tokens ?? null });
    if (r?.extraction) {
        if (Array.isArray(r.extraction.llm) && r.extraction.llm.length) for (const c of r.extraction.llm) out.push({ purpose: c.purpose === 'extract' ? 'extract' : c.purpose, ms: c.ms ?? null, prompt: c.prompt ?? null, completion: c.completion ?? null, cached: c.cached ?? null, reasoning: c.reasoning ?? null, usd: null });
        else if (Number.isFinite(r.extraction.ms) && r.extraction.ms > 0) out.push({ purpose: 'extract', ms: r.extraction.ms, prompt: null, completion: null, cached: null, usd: null, synthetic: true });
    }
    return out;
}

export const quant = (a, q) => {
    const s = a.filter(Number.isFinite).sort((x, y) => x - y);
    if (!s.length) return null;
    const i = (s.length - 1) * q, lo = Math.floor(i), hi = Math.ceil(i);
    return Math.round(s[lo] + (s[hi] - s[lo]) * (i - lo));
};
export const sum = (a) => a.filter(Number.isFinite).reduce((x, y) => x + y, 0);
export const stats = (a) => {
    const v = a.filter(Number.isFinite);
    return { n: v.length, sum: Math.round(sum(v) * 1e6) / 1e6, median: quant(v, 0.5), p90: quant(v, 0.9), max: v.length ? Math.max(...v) : null };
};
