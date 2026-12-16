// .279 (K4): the combat line and "Taktik anfragen" in the action draft in SillyTavern 1.19.1 (isolated sandbox, mock
// provider), on the real User22 fight with the Palisade Chief (tests/v4/fixtures/user22_277.jsonl.gz: to M42, then his
// HUD action of M43 played by this build):
//  - K3 live: the turn of M43 played by this build: after P05, the Chief closes one step and strikes Alaric in round 2;
//  - K4.1 / GPT-279-06: the line in the active combat panel, a passive overview (markers and names on a thin track, no
//    buttons, no HP), wide and narrow without sideways scrolling; the host's sanitizer keeps its classes (custom-) and
//    data; choosing a target with the table's own button highlights its marker and name in the line and writes the band
//    to it under every other band (C); choosing an attack shades its reach;
//  - K4.2: the dialog in the draft: the party tab's requests; with an attack drafted the request is his turn instead
//    (the attack is not carried out), the engine books a hold and the companion's own answer (accept and decline),
//    nothing claims an agreement before it; save and reload keep it.
// Mock answers only; no provider. Writes line279_desktop.png, line279_split.png and line279_notes.json next to the run.
import fs from 'node:fs';
import path from 'node:path';
import { gunzipSync } from 'node:zlib';
import { actionPrefix } from '../../src/action_input.js';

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
    async function playM43({ lead = false } = {}) {
        const own = structuredClone(chat[43]);
        delete own.extra.avereth;
        // .280 (FV2): Dole's accepted agreement (M19) giving Alaric the tactical lead ("follow your lead": terms.tactics)
        const before = chat.slice(0, 43).map((m, i) => (lead && i === 19 ? (() => { const x = structuredClone(m);
            for (const e of x.extra?.avereth?.events || []) if (e.t === 'party.agreement' && e.d?.who === DOLE) e.d.terms = { ...e.d.terms, tactics: true };
            return x; })() : m));
        // the changed record is a changed world for the stored HUD action: its base revision follows it
        if (lead && own.extra?.avereth_action_input) own.extra.avereth_action_input.base_revision = actionPrefix([...before, own], 43);
        await seed([...before, own]);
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
        const track = p?.querySelector(':is(.avereth-line-track,.custom-avereth-line-track)');
        const fig = (id) => [...(p?.querySelectorAll(`[data-avereth-select-target="${id}"]`) || [])];
        const chosen = (id) => [...(line?.querySelectorAll('[data-line-chosen]') || [])].filter((e) => e.dataset.lineId === id).length;
        const box = (e) => e?.getBoundingClientRect();
        const ask = document.querySelector('#avereth-tactic-ask');
        let bands = null; try { bands = JSON.parse(line?.dataset.lineBands || 'null'); } catch { bands = 'invalid'; }
        return {
            classes: line?.className || null, cells: p?.querySelectorAll('[data-line-reach]').length || 0,
            markers: track?.querySelectorAll(':is(.avereth-line-dot,.custom-avereth-line-dot)[data-line-id]').length || 0, ghosts: track?.querySelectorAll(':is(.avereth-line-ghost,.custom-avereth-line-ghost)').length || 0,
            names: [...(track?.querySelectorAll(':is(.avereth-line-name,.custom-avereth-line-name)') || [])].map((e) => e.textContent.trim()),
            lineButtons: line?.querySelectorAll('button, [data-avereth-select-target]').length ?? null, lineHp: /\d+\/\d+/.test(line?.innerText || ''),
            moves: p?.querySelector(':is(.avereth-line-moves,.custom-avereth-line-moves)')?.innerText || '', bands,
            trackShown: !!track && track.checkVisibility() && box(track).height > 0 && box(track).height < 90, tableShown: !!p?.querySelector('[class*="avereth-combat-table"]')?.checkVisibility?.(),
            sideways: !!track && (track.scrollWidth > track.clientWidth + 1 || box(track).right > box(p).right + 1),
            range: line?.dataset.lineRange ?? null, pressed: Object.fromEntries(['mon.mossback_warrens_c1_l1_e3', 'npc.dole'].map((id) => [id, fig(id).map((b) => b.getAttribute('aria-pressed'))])),
            chosen: { chief: chosen('mon.mossback_warrens_c1_l1_e3'), dole: chosen('npc.dole') },
            toDole: p?.querySelector('[data-line-of="npc.dole"]')?.textContent || '', toChief: p?.querySelector('[data-line-of="mon.mossback_warrens_c1_l1_e3"]')?.textContent || '',
            longCell: (() => { const c = p?.querySelector('[data-line-reach="3"] :is(.avereth-line-dots,.custom-avereth-line-dots)'); return c ? getComputedStyle(c).backgroundImage : null; })(),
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
        // User22 M43 without a formation, also replayed at d53ae656. Since User29 P05
        // Dole starts at -1, the Chief at +2. After the sprint to 0 and Alaric's
        // step back the Chief reaches him in round 2 and attacks in the same turn.
        const fight = await page.evaluate(async (base) => { const { foldChat } = await import(base + 'src/host.js'); const e = foldChat(SillyTavern.getContext().chat).state.encounter;
            const own = e?.log.filter(r => r.actor === 'mon.mossback_warrens_c1_l1_e3') || [];
            return e && { x: e.line.x, sprint: own.find(r => r.round === 1 && r.kind === 'sprint'),
                r2: own.filter(r => r.round === 2).map(r => ({ kind:r.kind, from:r.from, to:r.to, targets:(r.strikes || []).map(k => k.target) })) };
        }, base);
        notes.fight = fight;
        checks.playedLive = played.join('/') === 'narrator/extract' && seeded.length === 45 && seeded.errors === 0;
        checks.reachLive = !!fight && fight.sprint?.from === 2 && fight.sprint.via === 1 && fight.sprint.to === 0
            && fight.r2.length === 2 && fight.r2[0].kind === 'move' && fight.r2[0].from === 0 && fight.r2[0].to === -1
            && fight.r2[1].kind === 'attack' && fight.r2[1].targets.join('|') === 'pc'
            && [CHIEF, DOLE, 'pc'].every(id => fight.x[id] === -1);
        let v = await look();
        notes.seeded = v;
        // K4.1 / GPT-279-06: the line, its seven points, a marker and a name for Alaric, Dole and the Chief (the two
        // companions and their opponent stacked on one point), a faint ring where they stood before; no button and no HP in it
        checks.lineRendered = v.cells === 7 && v.markers === 3 && v.ghosts >= 1 && v.names.join('|') === 'Alaric|Palisade Chief|Dole'
            && v.bands?.[DOLE]?.[CHIEF] === 'ENGAGED' && v.bands?.pc?.[DOLE] === 'ENGAGED' && v.bands?.pc?.[CHIEF] === 'ENGAGED';
        checks.linePassive = v.lineButtons === 0 && !v.lineHp;
        checks.sanitizedKept = /(^|\s)(custom-)?avereth-line(\s|$)/.test(v.classes || '');
        checks.wideShowsLine = v.trackShown && v.tableShown && !v.sideways;
        // C: choose the Chief with the table's own target button, then the Flame Lance
        const before = v.longCell;
        await panel().locator(`[class*="avereth-combat-table"] [data-avereth-select-target="${CHIEF}"]`).click();
        await panel().locator('[data-avereth-select-skill="mage.flame_lance"]').click();
        await page.waitForTimeout(200);
        v = await look();
        notes.marked = v;
        checks.targetMarked = v.pressed[CHIEF].length === 1 && v.pressed[CHIEF][0] === 'true' && v.pressed[DOLE].every((x) => x !== 'true')
            && v.chosen.chief === 2 && v.chosen.dole === 0;
        checks.toTarget = v.toDole === 'to Palisade Chief: ENGAGED' && v.toChief === '';
        checks.reachMarked = v.range === '3' && v.longCell !== before;
        checks.draftMade = v.sendRow;
        checks.noCallsForMarking = calls.length === c0 && JSON.stringify(await snap()) === JSON.stringify(seeded);
        // screenshots at twice the pixel density, of the panel's head: resources, the line, the table
        const shoot = async (name, width, height) => {
            const head = panel().locator('[class*="avereth-combat-resources"]').first(), table = panel().locator('[class*="avereth-combat-table"]').first();
            await head.evaluate((n) => n.scrollIntoView({ block: 'start' })); await page.waitForTimeout(150);
            const a = await head.boundingBox(), b = await table.boundingBox(), p = await panel().boundingBox();
            const cdp = await page.context().newCDPSession(page);
            await cdp.send('Emulation.setDeviceMetricsOverride', { width, height, deviceScaleFactor: 2, mobile: false });
            await page.waitForTimeout(250);
            const shot = await cdp.send('Page.captureScreenshot', { format: 'png', clip: { x: p.x, y: Math.max(0, a.y - 4), width: p.width, height: Math.min(height, b.y + b.height + 4) - Math.max(0, a.y - 4), scale: 1 } });
            fs.writeFileSync(path.join(out, name), Buffer.from(shot.data, 'base64'));
            await cdp.send('Emulation.clearDeviceMetricsOverride'); await cdp.detach();
            await page.setViewportSize({ width, height });
        };
        await shoot('line279_desktop.png', 1280, 900);
        // D: narrow, the same line in smaller type, no sideways scrolling; the table with the band to the chosen target
        await page.setViewportSize({ width: 800, height: 860 });
        await page.waitForTimeout(300);
        v = await look();
        notes.narrow = v;
        checks.narrowLine = v.trackShown && !v.sideways && v.tableShown && v.toDole === 'to Palisade Chief: ENGAGED' && v.chosen.chief === 2;
        await shoot('line279_split.png', 800, 860);
        await page.setViewportSize({ width: 1280, height: 900 });
        await page.waitForTimeout(200);
        // K4.2: the dialog in the draft, his turn instead of the drafted attack
        v = await look();
        checks.askShown = !!v.ask && !v.ask.hidden && v.ask.inPanel && v.ask.summary === 'Taktik an Dole …' && v.ask.button === 'Statt der Aktion fragen'
            && /die gewählte Aktion wird nicht ausgeführt/.test(v.ask.note) && v.ask.options.some(([val]) => val === 'npc.dole protect pc') && /fängt keine Angriffe ab/.test(v.ask.note);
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
        // .280 (FV2, ENT-306): with the tactical lead agreed, the draft's request is an instruction: it holds at once, no
        // party_decision and no turn of his; the drafted attack stays for his own send
        await playM43({ lead: true });
        await panel().locator(`[class*="avereth-combat-table"] [data-avereth-select-target="${CHIEF}"]`).click();
        await panel().locator('[data-avereth-select-skill="mage.flame_lance"]').click();
        await page.waitForTimeout(200);
        v = await look();
        const roundBefore = (await snap()).round, c2 = calls.length;
        notes.lead = { ask: v.ask, sendRow: v.sendRow };
        checks.leadOffered = !!v.ask && !v.ask.hidden && v.ask.summary === 'Anweisung an Dole …' && v.ask.button === 'Anweisen' && /kostet keinen Zug/.test(v.ask.note) && v.sendRow;
        await page.locator('#avereth-tactic-ask > summary').click();
        await page.locator('#avereth-tactic-ask select').selectOption('npc.dole protect pc');
        await page.locator('#avereth-tactic-send').click();
        await idle();
        const led = await snap();
        v = await look();
        notes.lead.after = { purposes: calls.slice(c2).map((c) => c.purpose), member: led.member, lastUser: led.lastUser, round: led.round, roundBefore, sendRow: v.sendRow };
        checks.leadNoCallNoTurn = led.lastUser === '#party tactic npc.dole protect pc' && !calls.slice(c2).some((c) => c.purpose === 'party_decision')
            && led.member?.priority?.kind === 'protect' && led.member.priority.target === 'pc' && led.round === roundBefore && !(led.outcome?.records || []).some((r) => r.actor === 'pc');
        checks.leadKeepsDraft = v.sendRow && !/Die Welt hat sich geändert/.test(v.status);
        notes.lead.status = v.status;
        // the drafted attack is then his own turn, carried out with Dole's new priority (narrated and read by the mock)
        replies = { narrator: 'Alaric looses the lance at the Chief while Dole keeps the spear off him.', extract: '{"scene":"here","expected":{},"deltas":[]}' };
        const c3 = calls.length;
        await page.locator('#avereth-action-send').click();
        await idle();
        const sent = await snap();
        notes.lead.sent = { purposes: calls.slice(c3).map((c) => c.purpose), records: sent.outcome?.records, member: sent.member?.priority };
        checks.leadThenOwnAction = (sent.outcome?.records || []).some((r) => r.actor === 'pc' && r.kind === 'attack') && sent.member?.priority?.kind === 'protect' && !calls.slice(c3).some((c) => c.purpose === 'party_decision');
        // nothing of it left in the composer for the campaign that follows
        if (!(await page.locator('#avereth-action-send-row').isHidden())) await page.locator('#avereth-action-clear').click().catch(() => {});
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
