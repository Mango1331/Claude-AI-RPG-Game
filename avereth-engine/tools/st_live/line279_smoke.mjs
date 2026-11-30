// .279 (K4): the combat line and "Taktik anfragen" in the action draft in SillyTavern 1.19.1 (isolated sandbox, mock
// provider), on the real User22 fight with the Palisade Chief (tests/v4/fixtures/user22_277.jsonl.gz: to M42, then his
// HUD action of M43 played by this build):
//  - K3 live: the turn of M43 played by this build: round 2 the Chief strikes Dole beside him;
//  - K4.1: the line in the active combat panel (wide: the line, B; narrow: folded, the table is the list, D); the host's
//    sanitizer keeps its classes (custom-) and data; a figure is a target button: choosing it marks it in the line and
//    the table and writes the band to it under every other band (C); choosing an attack marks its reach;
//  - K4.2: the dialog in the draft: the party tab's requests; with an attack drafted the request is his turn instead
//    (the attack is not carried out), the engine books a hold and the companion's own answer (accept and decline),
//    nothing claims an agreement before it; save and reload keep it.
// Mock answers only; no provider. Writes line279_desktop.png, line279_phone.png and line279_notes.json next to the run.
import fs from 'node:fs';
import path from 'node:path';
import { gunzipSync } from 'node:zlib';

const CHIEF = 'mon.mossback_warrens_c1_l1_e3', DOLE = 'npc.dole';
let replies = null;
export const line279Response = (purpose, request) => (typeof replies?.[purpose] === 'function' ? replies[purpose](request) : replies?.[purpose]);

export async function line279Smoke({ page, idle, calls, out, onReload }) {
    const base = '/scripts/extensions/third-party/avereth-engine/';
    const chat = gunzipSync(fs.readFileSync(new URL('../../tests/v4/fixtures/user22_277.jsonl.gz', import.meta.url))).toString().split('\n').filter(Boolean).slice(1).map((l) => JSON.parse(l));
    const checks = {}, notes = {};
    async function seed(messages) {
        await page.evaluate(async (messages) => {
            const c = SillyTavern.getContext(); c.chat.splice(0, c.chat.length, ...messages);
            delete c.chatMetadata.pending_action_input; await c.saveChat(); await c.reloadCurrentChat();
        }, messages);
        onReload(); await idle();
    }
    // the fight as this build plays it: the chat to M42, then his HUD action of M43 (Flame Lance on the Chief, then a
    // step back) without its old record, played now (no planner: a HUD action), narrated and extracted by the mock
    async function playM43() {
        const own = structuredClone(chat[43]);
        delete own.extra.avereth;
        await seed([...chat.slice(0, 43), own]);
        replies = { narrator: chat[44].mes, extract: '{"scene":"here","expected":{},"deltas":[]}' };
        const from = calls.length;
        await page.evaluate(async () => { await SillyTavern.getContext().generate('normal'); });
        await idle();
        return calls.slice(from).map((c) => c.purpose);
    }
    const snap = () => page.evaluate(async (base) => {
        const c = SillyTavern.getContext(), { foldChat } = await import(base + 'src/host.js'), f = foldChat(c.chat);
        const last = c.chat.findLast((m) => m.is_user);
        const outcome = (last?.extra?.avereth?.events || []).findLast((e) => e.t === 'outcome.recorded')?.d.outcome || null;
        return { length: c.chat.length, errors: (f.errors || []).length, failures: (f.failures || []).length, member: f.state.party?.members?.['npc.dole'] || null, round: f.state.encounter?.round ?? null,
            lastUser: last?.mes, outcome: outcome && { party_answer: outcome.party_answer || null, records: (outcome.records || []).map((r) => ({ actor: r.actor, kind: r.kind })) } };
    }, base);
    // the active panel: the last combat HUD of the chat (the composer's own panel)
    const panel = () => page.locator('#chat :is(.avereth-combat-hud,.custom-avereth-combat-hud)').last();
    const look = () => page.evaluate(() => {
        const p = [...document.querySelectorAll('#chat :is(.avereth-combat-hud,.custom-avereth-combat-hud)')].at(-1);
        const line = p?.querySelector('[data-line-bands]');
        const grid = p?.querySelector(':is(.avereth-line-grid,.custom-avereth-line-grid)');
        const fig = (id) => [...(p?.querySelectorAll(`[data-avereth-select-target="${id}"]`) || [])];
        const ask = document.querySelector('#avereth-tactic-ask');
        let bands = null; try { bands = JSON.parse(line?.dataset.lineBands || 'null'); } catch { bands = 'invalid'; }
        return {
            classes: line?.className || null, cells: p?.querySelectorAll('[data-line-reach]').length || 0,
            figures: grid?.querySelectorAll('button[data-avereth-select-target]').length || 0, ghosts: grid?.querySelectorAll(':is(.avereth-line-ghost,.custom-avereth-line-ghost)').length || 0,
            moves: p?.querySelector(':is(.avereth-line-moves,.custom-avereth-line-moves)')?.innerText || '', bands,
            gridShown: !!grid && getComputedStyle(grid).display !== 'none', tableShown: !!p?.querySelector('[class*="avereth-combat-table"]')?.checkVisibility?.(),
            range: line?.dataset.lineRange ?? null, pressed: Object.fromEntries(['mon.mossback_warrens_c1_l1_e3', 'npc.dole'].map((id) => [id, fig(id).map((b) => b.getAttribute('aria-pressed'))])),
            toDole: p?.querySelector('[data-line-of="npc.dole"]')?.textContent || '', toChief: p?.querySelector('[data-line-of="mon.mossback_warrens_c1_l1_e3"]')?.textContent || '',
            longCell: (() => { const c = p?.querySelector('[data-line-reach="3"]'); return c ? getComputedStyle(c).backgroundColor : null; })(),
            ask: ask && { hidden: ask.hidden, inPanel: !!p?.contains(ask), summary: ask.querySelector('summary')?.textContent, button: ask.querySelector('#avereth-tactic-send')?.textContent,
                note: ask.querySelector('#avereth-tactic-note')?.textContent, options: [...ask.querySelectorAll('option')].map((o) => [o.value, o.textContent]) },
            sendRow: !document.querySelector('#avereth-action-send-row')?.hidden, status: document.querySelector('#avereth-action-status')?.textContent || '',
        };
    });
    const created = await page.evaluate(() => structuredClone(SillyTavern.getContext().chat));
    try {
        await page.setViewportSize({ width: 1280, height: 900 });
        const played = await playM43();
        const seeded = await snap(), c0 = calls.length;
        notes.played = { purposes: played, records: seeded.outcome?.records };
        // K3 live: round 2 the Chief strikes Dole beside him (the original walked after the mage)
        const fight = await page.evaluate(async (base) => { const { foldChat } = await import(base + 'src/host.js'); const e = foldChat(SillyTavern.getContext().chat).state.encounter;
            return e && { x: e.line.x, r2: e.log.filter((r) => r.round === 2 && r.actor === 'mon.mossback_warrens_c1_l1_e3').map((r) => ({ kind: r.kind, targets: (r.strikes || []).map((k) => k.target) })) }; }, base);
        notes.fight = fight;
        checks.playedLive = played.join('/') === 'narrator/extract' && seeded.length === 45 && seeded.errors === 0;
        checks.reachLive = !!fight && fight.r2.some((r) => r.targets.includes(DOLE)) && !fight.r2.some((r) => r.kind === 'move');
        let v = await look();
        notes.seeded = v;
        // K4.1 B: the line, its seven points, Dole and the Chief stacked as buttons, where Alaric stood before his step
        checks.lineRendered = v.cells === 7 && v.figures === 2 && v.ghosts >= 1 && v.bands?.[DOLE]?.[CHIEF] === 'ENGAGED' && v.bands?.pc?.[DOLE] === v.bands?.pc?.[CHIEF];
        checks.sanitizedKept = /(^|\s)(custom-)?avereth-line(\s|$)/.test(v.classes || '');
        checks.wideShowsLine = v.gridShown && v.tableShown;
        // C: choose the Chief in the line, then the Flame Lance
        const before = v.longCell;
        await panel().locator(`:is(.avereth-line-grid,.custom-avereth-line-grid) [data-avereth-select-target="${CHIEF}"]`).click();
        await panel().locator('[data-avereth-select-skill="mage.flame_lance"]').click();
        await page.waitForTimeout(200);
        v = await look();
        notes.marked = v;
        checks.targetMarked = v.pressed[CHIEF].length === 2 && v.pressed[CHIEF].every((x) => x === 'true') && v.pressed[DOLE].every((x) => x !== 'true');
        checks.toTarget = v.toDole === 'to Palisade Chief: ENGAGED' && v.toChief === '';
        checks.reachMarked = v.range === '3' && v.longCell !== before;
        checks.draftMade = v.sendRow;
        checks.noCallsForMarking = calls.length === c0 && JSON.stringify(await snap()) === JSON.stringify(seeded);
        const shoot = async (name, sel) => { const el = panel().locator(sel).first(); await el.evaluate((n) => n.scrollIntoView({ block: 'center' })); await page.waitForTimeout(150); await el.screenshot({ path: path.join(out, name) }); };
        await shoot('line279_desktop.png', '[data-line-bands]');
        // D: narrow, the line folds away and the table is the list (with the band to the chosen target)
        await page.setViewportSize({ width: 390, height: 860 });
        await page.waitForTimeout(300);
        v = await look();
        notes.narrow = v;
        checks.narrowList = !v.gridShown && v.tableShown && v.toDole === 'to Palisade Chief: ENGAGED';
        await shoot('line279_phone.png', '[class*="avereth-combat-table"]');
        await page.setViewportSize({ width: 1280, height: 900 });
        await page.waitForTimeout(200);
        // K4.2: the dialog in the draft, his turn instead of the drafted attack
        v = await look();
        checks.askShown = !!v.ask && !v.ask.hidden && v.ask.inPanel && v.ask.summary === 'Taktik an Dole …' && v.ask.button === 'Statt der Aktion fragen'
            && /die gewählte Aktion wird nicht ausgeführt/.test(v.ask.note) && v.ask.options.some(([val, text]) => val === 'npc.dole protect pc' && /fängt keine Angriffe ab/.test(text));
        checks.noClaimBefore = !/agreed|zugestimmt/i.test(v.status + (v.ask?.note || ''));
        replies = { party_decision: (req) => { const { invitation, who } = JSON.parse(req.messages.at(-1).content); return JSON.stringify({ invitation, who, decision: 'accept' }); },
            narrator: 'Dole shifts half a step to keep the Chief\'s spear off Alaric\'s side, axe ready.', extract: '{"scene":"here","expected":{},"deltas":[]}' };
        const c1 = calls.length;
        await page.locator('#avereth-tactic-ask > summary').click();
        await page.locator('#avereth-tactic-ask select').selectOption('npc.dole protect pc');
        await page.locator('#avereth-tactic-send').click();
        await idle();
        const asked = await snap();
        notes.asked = { ...asked, purposes: calls.slice(c1).map((c) => c.purpose) };
        checks.askedAsTurn = asked.lastUser === '#party tactic npc.dole protect pc' && asked.outcome?.records.some((r) => r.actor === 'pc' && r.kind === 'hold')
            && !asked.outcome?.records.some((r) => r.actor === 'pc' && r.kind === 'attack');
        checks.ownDecision = calls.slice(c1).map((c) => c.purpose).join('/') === 'party_decision/narrator/extract' && asked.member?.priority?.kind === 'protect' && asked.member.priority.target === 'pc'
            && /agreed/.test(asked.outcome?.party_answer || '');
        v = await look();
        checks.draftGone = !v.sendRow && v.cells === 7;
        // a decline books nothing
        await playM43();
        replies = { party_decision: (req) => { const { invitation, who } = JSON.parse(req.messages.at(-1).content); return JSON.stringify({ invitation, who, decision: 'decline' }); },
            narrator: 'Dole keeps his eyes on the spear.', extract: '{"scene":"here","expected":{},"deltas":[]}' };
        await page.locator('#avereth-tactic-ask > summary').click();
        await page.locator('#avereth-tactic-ask select').selectOption('npc.dole protect pc');
        await page.locator('#avereth-tactic-send').click();
        await idle();
        const declined = await snap();
        checks.declineBooksNothing = /declined/.test(declined.outcome?.party_answer || '') && !declined.member?.priority;
        // save, reload: the record folds whole and the line is drawn again
        await page.evaluate(async () => { const c = SillyTavern.getContext(); await c.saveChat(); await c.reloadCurrentChat(); }); onReload(); await idle();
        const loaded = await snap();
        v = await look();
        checks.reload = loaded.errors === 0 && loaded.failures === 0 && loaded.length === declined.length && v.cells === 7;
    } catch (error) {
        checks.error = String(error?.stack || error).slice(0, 600);
    } finally {
        replies = null;
        fs.writeFileSync(path.join(out, 'line279_notes.json'), JSON.stringify({ checks, notes }, null, 2));
        // the mock campaign of the base run continues on its own chat
        await page.setViewportSize({ width: 1280, height: 900 }).catch(() => {});
        await page.evaluate(async (chat) => { const c = SillyTavern.getContext(); c.chat.splice(0, c.chat.length, ...chat); await c.saveChat(); await c.reloadCurrentChat(); }, created).catch(() => {});
        onReload();
        await idle().catch(() => {});
    }
    return checks;
}
