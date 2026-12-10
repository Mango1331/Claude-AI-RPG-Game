// HUD-11 (Mechanik-Naturtest 10.12.2026, M3-R-32061 turn 45, Rogue, K12): after a turn whose world takeover stayed
// incomplete he pressed "Erneut übernehmen" (action-retry) with his words. The runner clicked it and sent the words at once;
// the page was running the takeover again (4 s), said "Weltabgleich läuft; Text bleibt als Entwurf erhalten" and kept the
// words (right). His next look (the party tab) found the page still running, and the runner ended the run as an
// unexpected UI state. A takeover or save the page runs itself ends by itself: the runner now waits for it, as a player
// does (at most settleMs), before the next step, the send and a look; a block that does not end, and every other block,
// still stops as before. A stand-in page (no browser): the probes say what the page shows.
import test from 'node:test';
import assert from 'node:assert/strict';
import { EventEmitter } from 'node:events';
import { Driver } from '../../tools/st_live/live/driver.mjs';

const RUNNING = 'Weltabgleich läuft; Text bleibt als Entwurf erhalten';
const UNKNOWN = 'Remoteabschluss unbekannt – kein automatischer neuer Versuch';

// the page: chat length, and how many more probes see it blocked (the takeover running); a send while it is blocked is
// refused (the words stay), a send after it is played (his message and a reply)
function stand(blocked, { status = RUNNING, settleMs = 5000, wait = async () => {} } = {}) {
    const st = { len: 10, blocked, probes: 0, order: [] };
    const page = Object.assign(new EventEmitter(), {
        fill: async () => { st.order.push('type'); },
        waitForTimeout: wait,
        waitForFunction: async () => true,
        evaluate: async (fn, arg) => (Array.isArray(arg) && /^r\d+$/.test(arg[1]) ? { tag: 'div' } : ''),
        locator: () => ({ click: async () => { st.order.push('retry'); st.blocked = blocked; } }),
        click: async () => { st.order.push(st.blocked > 0 ? 'send refused' : 'send'); if (st.blocked <= 0) st.len += 2; },
    });
    const driver = new Driver(page, { quietMs: 0, turnTimeoutMs: 2000, settleMs });
    driver.probe = async () => {
        st.probes += 1;
        const engineBlocked = st.blocked > 0;
        if (st.blocked > 0) st.blocked -= 1;
        return { busy: false, online: true, chatId: 'c', avatar: 'a', len: st.len, lastUser: st.len - 2, extraction: 'applied',
            engineBlocked, engineStatus: engineBlocked ? status : 'Gespeichert', sendEnabled: true, renderedProse: true, sampledReply: st.len - 1 };
    };
    return { driver, st };
}

test('HUD-11 M3-R-32061 #45: "Erneut übernehmen" with his words: the words go once the takeover it started has ended', async () => {
    const { driver, st } = stand(3);
    st.blocked = 0; // the page is ready when he decides; the retry starts the takeover
    const r = await driver.act({ message: 'I walk into the firelight toward the drover and the dog.', hud: ['action-retry'] }, { requireReady: true });
    assert.equal(r.ok, true, JSON.stringify(r));
    assert.deepEqual(st.order, ['type', 'retry', 'send']);
    assert.deepEqual(r.steps, [{ step: 'action-retry', ok: true }]);
    assert.equal(st.len, 12);
});

test('HUD-11: a look while the page still runs the takeover waits for it, then the turn is ready', async () => {
    const { driver, st } = stand(4);
    const r = await driver.ready({ requireReady: true });
    assert.equal(r.ok, true);
    assert.equal(st.probes, 5);
});

test('HUD-11 guard: a takeover that does not end within settleMs, and any other block, still stop as before', async () => {
    const slow = stand(1e9, { settleMs: 30, wait: () => new Promise((ok) => setTimeout(ok, 5)) });
    assert.deepEqual(await slow.driver.ready({ requireReady: true }), { ok: false, problem: RUNNING, ms: 0 });
    const unknown = stand(5, { status: UNKNOWN });
    assert.deepEqual(await unknown.driver.ready({ requireReady: true }), { ok: false, problem: UNKNOWN, ms: 0 });
    assert.equal(unknown.st.probes, 1);
    const plain = stand(5);
    assert.equal((await plain.driver.ready()).ok, true, 'without requireReady nothing waits (send of a scripted turn)');
    assert.equal(plain.st.probes, 1);
});
