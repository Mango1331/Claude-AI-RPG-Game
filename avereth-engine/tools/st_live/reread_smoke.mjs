// Arch-P5 (Paket 5 §7; Fachplan §13.7.4 (4)): "Erneut übernehmen" in the real host. A reply whose report has no usable
// line (the read and its one emergency retry unreadable) keeps the engine's results of the turn and is marked incomplete;
// the action area offers "Erneut übernehmen" (a user action, never automatic). The click reads that reply once more with
// the full contract, through the guarded path, and replaces its record as a whole: no planner or narrator call, no new
// turn. Save and reload keep the result. Original User02 prefix through a real ST host; the model answers are scripted.
import fs from 'node:fs';
import zlib from 'node:zlib';
import { foldChat } from '../../src/host.js';
// ADAPTED MOCK: the User02 recording predates the area model of Arch-Paket 3 (its hunting contracts have no hunting area);
// it is carried over as in the tests (tests/helpers/area_model.js areaChat)
import { areaChat } from '../../tests/helpers/area_model.js';

const chat = zlib.gunzipSync(fs.readFileSync(new URL('../../tests/v4/fixtures/user02_157.jsonl.gz', import.meta.url))).toString().trim().split('\n').map(JSON.parse).slice(1);
const SCRIBE = 'Ilsa Varn';
export const rereadTurns = [
    { key: 'reread_scribe', player: 'I ask Tam Ostler what the academy pays for venom glands.', plan: { commands: [] },
        reply: `Tam Ostler leans on the counter and thinks it over. A young scribe named ${SCRIBE} sets a ledger down beside him and nods to Alaric.` },
];
let reads = 0;
/** The scripted extractor: two unreadable answers (the read and its emergency retry), then the report of the scribe. */
export function rereadAnswer(t) {
    if (t?.key !== 'reread_scribe') return null;
    reads++;
    return reads <= 2 ? 'The scribe is new here, I think.' : JSON.stringify({ type: 'person', ref: 'scribe', name: SCRIBE, role: 'scribe', here: true });
}

export async function rereadSmoke({ page, send, idle, calls, driver, onReload }) {
    await page.evaluate(async (prefix) => { const c = SillyTavern.getContext(); c.chat.splice(0, c.chat.length, ...prefix); await c.saveChat(); await c.reloadCurrentChat(); }, areaChat(chat.slice(0, 55), (c) => foldChat(c)));
    onReload();
    const snapshot = () => page.evaluate(async (name) => {
        const { foldChat } = await import('/scripts/extensions/third-party/avereth-engine/src/host.js');
        const c = SillyTavern.getContext(), f = foldChat(c.chat), m = c.chat.at(-1), x = m?.extra?.avereth?.extraction || null;
        const scribe = Object.values(f.state.entities).find((e) => e.name === name) || null;
        const retry = document.querySelector('#avereth-action-retry');
        return { errors: f.errors.map(String), user: !!m?.is_user, extraction: x && { status: x.status, incomplete: !!x.incomplete, emergency: !!x.emergency },
            scribe: scribe?.id || null, present: f.state.scene.present, status: document.querySelector('#avereth-action-status')?.textContent || '',
            retry: retry && !retry.hidden ? retry.textContent : null, shown: document.querySelector('#chat .last_mes')?.innerText || '' };
    }, SCRIBE);
    const poll = { polling: 250, timeout: 30000 };
    const checks = {};
    const n = calls.length;
    await send(rereadTurns[0].player);
    await idle();
    const failed = await snapshot();
    const turnCalls = calls.slice(n).map((c) => c.purpose);
    checks.unreadableKeptIncomplete = !failed.user && failed.extraction?.status === 'failed' && failed.extraction.incomplete && failed.extraction.emergency
        && !failed.scribe && !failed.errors.length;
    checks.turnReadTwice = turnCalls.filter((p) => p === 'extract').length === 2;
    await page.waitForFunction(() => document.querySelector('#avereth-action-retry')?.textContent === 'Erneut übernehmen', null, poll).catch(() => {});
    const offered = await snapshot();
    checks.offerShown = offered.retry === 'Erneut übernehmen' && offered.status.startsWith('Weltübernahme unvollständig');
    checks.hintOnReply = /WORLD TAKEOVER INCOMPLETE/.test(offered.shown);
    const before = calls.length;
    await page.click('#avereth-action-retry');
    await page.waitForFunction(() => document.querySelector('#avereth-action-status')?.textContent === 'Gespeichert', null, poll).catch(() => {});
    await idle();
    const reread = await snapshot();
    const again = calls.slice(before).map((c) => c.purpose);
    checks.rereadApplied = reread.extraction?.status === 'applied' && !reread.extraction.incomplete && !!reread.scribe && reread.present.includes(reread.scribe) && !reread.errors.length;
    checks.rereadOneCallOnly = again.length === 1 && again[0] === 'extract';
    checks.offerGone = reread.retry === null && reread.status === 'Gespeichert';
    const saved = await driver().verifySaved(await driver().chat(), { complete: true });
    await page.evaluate(async () => { await SillyTavern.getContext().reloadCurrentChat(); });
    onReload();
    await page.waitForTimeout(800);
    const loaded = await snapshot();
    checks.rereadSaveReload = !!saved && loaded.extraction?.status === 'applied' && loaded.scribe === reread.scribe && loaded.present.includes(reread.scribe) && !loaded.errors.length;
    return checks;
}
