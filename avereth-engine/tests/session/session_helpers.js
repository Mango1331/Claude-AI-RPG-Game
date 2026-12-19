// Shared fixtures of the session tests: the product narrator assets from disk and a scripted gateway whose planner,
// extractor and narrator answers a test sets per turn.
import fs from 'node:fs';
import path from 'node:path';
import { ROOT, loadProductContent } from '../helpers.js';
import { createSession } from '../../src/session/session.js';
import { scriptedGateway } from '../../src/session/gateway.js';

export function narratorAssets() {
    const read = (rel) => fs.readFileSync(path.join(ROOT, rel), 'utf8');
    return {
        preset: JSON.parse(read('presets/Avereth Narrator V4.json')),
        contract: read('content/narrator/Avereth_Narrator_Contract_v4.txt'),
        lorebook: JSON.parse(read('lorebook/Avereth_World_Lore_v0.15.json')),
    };
}

/**
 * A session over a scripted gateway. `script.commands` (planner), `script.extract` (extractor JSONL) and
 * `script.prose` (narrator) may be values or functions of the request; `calls` records every model call in order.
 */
export async function scriptedSession({ offline = false, delayMs = 0, extractDelayMs = 0, store = null, settings = {} } = {}) {
    const content = await loadProductContent();
    const script = { commands: [], extract: '{"type":"nothing"}', prose: 'The road lay quiet under a pale sky.', fail: null };
    const calls = [];
    const value = (v, req) => (typeof v === 'function' ? v(req) : v);
    const gateway = scriptedGateway({
        offline, delayMs,
        structured: async (req) => {
            calls.push(req.purpose);
            if (req.purpose.startsWith('plan')) {
                const text = [...req.messages].reverse().find((m) => m.role === 'user')?.content || '';
                return JSON.stringify({ commands: (value(script.commands, req) || []).map((c, i) => ({ seq: i + 1, quote: text, ...c })) });
            }
            if (req.purpose.startsWith('extract')) {
                if (extractDelayMs) await new Promise((r) => setTimeout(r, extractDelayMs));
                return value(script.extract, req);
            }
            return null;
        },
        narrator: async (req) => {
            calls.push('narrate');
            if (script.fail) { const f = script.fail; script.fail = null; throw f; }
            return value(script.prose, req);
        },
    });
    const session = createSession({ content, gateway, narrator: narratorAssets(), store, settings });
    return { session, content, script, calls, gateway };
}

/** Start in Glassmere and finish creation as a warrior; returns after both receipts. */
export async function createdHero(o = {}) {
    const t = await scriptedSession(o);
    await t.session.start({ town: 'Glassmere', seed: 11 });
    await t.session.submit('Warrior');
    await t.session.submit('Bell Ward: Heavy Slash + Guard');
    t.calls.length = 0;
    return t;
}

/** A stable fingerprint of the folded state (the reconstruction a load must reproduce exactly). */
export const stateKey = (session) => JSON.stringify(session.fold().state);
