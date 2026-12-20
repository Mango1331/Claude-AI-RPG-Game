import { detach } from './loader.mjs';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { gunzipSync } from 'node:zlib';
import { join } from 'node:path';
import { Chat4 } from '../../../../tests/v4/harness.js';
import { ALDERWATCH, inject } from '../../../../tests/v4/patch8_lib.js';
import { content, whole } from '../../../../tests/v4/chain_lib.js';
import { playHud } from '../../../../tests/v4/walk_route.js';
import { validateActionSelection, registrationClerks } from '../../../../src/action_input.js';
import { tradeDraft, counterOffers } from '../../../../src/trade_input.js';
import { fieldChoices } from '../../../../src/v4/field_action.js';
import { worldView } from '../../../../src/v4/quests/index.js';
import { today, listedToday } from '../../../../src/v4/domain.js';
import { goalState } from '../../../../src/v4/objectives.js';
import { promotion, goalText } from '../../../../src/v4/guild.js';
import { questsModel } from '../../../../src/ui/model/panes.js';
import { trial, onward, linkSource, cue } from './caravan.mjs';
detach();

const settings = { combatStage: true, combatNarration: 'adaptive', travelNarration: 'visited' };
const kit = {
    Mage: 'Waybinder: Flame Lance + Arcane Wave',
    Rogue: 'Bow: Reedline Shot + Twin Shot',
    Warrior: 'Bell Ward: Heavy Slash + Guard',
};
const clone = x => JSON.parse(JSON.stringify(x));
const snapshot = s => {
    const p = s.entities.pc.sheet;
    return { level: p.level, xp: p.xp, hp: p.hp, gold: p.gold, minute: s.clock.minute,
        completed: Object.values(s.quests).filter(q => q.status === 'completed' && q.result === 'full'
            && q.rank === s.guild.membership.rank).length };
};
const terms = q => JSON.stringify([q.terms_v, q.tiers, q.settle, q.objectives, q.caravan]);
const boardIds = s => Object.values(s.quests).filter(q => listedToday(s, q)).map(q => q.id);

export async function play({ version, seed, cls, level, history, mode = 'local', prefix = null, after = false, maxMornings = 0, saveBefore = false, saveAfter = false }) {
    const c = trial(content, version);
    const g = new Chat4(c, { seed, greeting: ALDERWATCH, organicPlaces: true });
    const rank = level < 15 ? 'Novice' : 'Proven';
    g.start = 50;
    let s = g.state();
    const log = [];
    const go = to => ({ kind: 'go', move: 'go', to });
    const allowed = sel => validateActionSelection({ id: 'check', ...sel }, s, c);
    async function turn(sel, overrides = {}) {
        const { state, record, result } = await playHud(g.chat, c, settings, sel, overrides);
        s = state;
        const pulse = record.events.find(e => e.t === 'pulse.rolled')?.d;
        log.push({ action: sel.kind, minutes: s.clock.minute, at: s.scene.at, panel: result.action === 'panels',
            ...(pulse?.open ? { pulse: pulse.kind, halt: pulse.halt } : {}) });
        assert.ok(!s.encounter && !s.pending_combat?.length && s.entities.pc.status !== 'dead');
        return record.events;
    }
    const walk = async to => {
        await turn(go(to));
        for (let i = 0; i < 3 && s.scene.at !== to; i++) {
            await turn(allowed(go(to)).ok ? go(to) : { kind: 'go', move: 'continue' });
        }
        assert.equal(s.scene.at, to);
    };
    const native = async text => {
        const r = await g.player(text);
        if (r.action === 'context') await g.reply('He rests.');
        else assert.equal(r.action, 'panels');
        s = g.state();
        log.push({ action: text, minutes: s.clock.minute, at: s.scene.at, panel: r.action === 'panels' });
    };
    const readDay = async () => {
        const day = today(s);
        await native('#rest until morning');
        assert.equal(today(s), day + 1);
        await turn({ kind: 'board.read', rank });
    };
    if (prefix) {
        g.chat = clone(prefix);
        s = g.state();
    } else if (history) {
        const run = join(history, 'testrun_10b/user-20261218-221805-315/continuation-01/chat.original.jsonl.gz');
        g.chat = gunzipSync(readFileSync(run)).toString().trim().split('\n').slice(1, 204).map(JSON.parse);
        s = g.state();
    } else {
        await g.player(cls);
        await g.player(kit[cls]);
        s = g.state();
        assert.equal(s.mode, 'story');
        await walk('loc.alderwatch.guild_hall');
        const [clerk] = registrationClerks(s, c);
        assert.ok(clerk);
        await turn({ kind: 'guild.register', clerk, fee: 20 });
        if (level > 1) {
            // Fixed checkpoints for the paired tests. Never counted as a played level or promotion.
            inject(g, [
                { t: 'level.up', d: { id: 'pc', level, xp_after: 0, favored: [], free_points: (level - 1) * 5 } },
                ...(rank === 'Proven' ? [{ t: 'guild.promoted', d: { rank, from: 'Novice' } }] : []),
            ]);
            s = g.state();
        }
        await turn({ kind: 'board.read', rank });
    }
    const hall = s.scene.at;
    const listed = family => Object.values(s.quests).find(q => q.family === family && q.rank === rank && q.shown && listedToday(s, q));
    assert.equal(s.guild.membership.rank, rank);
    assert.equal(s.entities.pc.sheet.level, level);
    const start = snapshot(s);
    const pre = log.length;
    const family = after ? 'caravan_road' : mode === 'catch' ? 'capture' : 'supply';
    const days = after ? 7 : history ? 3 : maxMornings;
    for (let i = 0; !listed(family) && i < days; i++) await readDay();
    const q = listed(family);
    if (!q) {
        whole(g, 'board');
        return { status: 'not listed', version, mode, seed, cls, level, days, wait: s.clock.minute - start.minute };
    }
    if (saveBefore) return { continuation: clone(g.chat), tariff: q.settle };
    const buy = async qty => {
        const town = s.places[s.guild.membership.branch].name;
        const store = Object.values(s.places).find(p => p.tags?.includes('trade:general') && p.name.includes(town));
        await walk(store.id);
        const party = s.scene.present.find(x => x !== 'pc' && counterOffers(s, c, x).length);
        const offer = counterOffers(s, c, party).find(o => o.lines.some(l => l.what === 'Travel Rations'));
        const line = offer.lines.find(l => l.what === 'Travel Rations');
        const input = { kind: 'trade.accept', party, offer: offer.id, rows: [{ id: line.id, units: qty }] };
        // Isolated affordability check with one coin missing, never used to advance a campaign.
        const poor = structuredClone(s);
        poor.entities.pc.sheet.gold = qty - 1;
        assert.match(tradeDraft(poor, c, input).reason, /balance/);
        const draft = tradeDraft(s, c, input);
        assert.ok(draft.routine, draft.reason);
        const gold = s.entities.pc.sheet.gold;
        const paid = await turn(draft.selection, { text: draft.label, label: draft.label, tradeRoutine: true });
        assert.equal(paid.filter(e => e.t === 'transaction.completed').length, 1);
        assert.equal(s.entities.pc.sheet.gold, gold - qty);
        if (mode !== 'clear') await walk(hall);
    };
    if (mode === 'stock') await buy(q.objectives[0].qty);
    const before = snapshot(s);
    const origin = log.length;
    const closed = { kind: 'quest.turn_in', quest: q.id };
    const part = { ...closed, partial: true };
    const savedTerms = terms(q);
    const notice = goalText(s, c, q, { board: true });
    const accept = { kind: 'quest.accept', quest: q.id };
    const feature = q.objectives.find(o => o.block === 'DISABLE');
    const ward = q.objectives.find(o => o.block === 'BRING');
    const supply = q.objectives.find(o => o.block === 'SUPPLY');
    const qty = supply?.qty ?? 0;
    const book = { version, seed: s.rng.seed, cls: s.entities.pc.sheet.class, level, rank, mode,
        profile: s.creation?.style || s.entities.pc.sheet.equipment.weapon, factor: s.meta?.xp_multiplier ?? 1,
        history: !!history, before, setupInputs: origin - pre, wait: before.minute - start.minute,
        title: q.title, options: q.tiers, tariff: q.settle, notice,
        cue: version === 'current' || mode === 'catch' ? null : cue(q) };
    if (mode === 'decline') {
        while (listedToday(s, q)) await readDay();
        assert.equal(allowed(accept).ok, false);
        assert.equal(snapshot(s).completed, before.completed);
        assert.ok(!linkSource(worldView(s, c, { branch: q.source.branch, rank })));
        assert.equal(Object.values(s.quests).filter(x => x.caravan?.parent === q.caravan.parent).length, 1);
        whole(g, 'decline');
        return { ...book, status: 'passed', after: snapshot(s), inputs: log.length - origin };
    }
    await turn(accept);
    assert.equal(s.quests[q.id].status, 'active');
    assert.equal(allowed(accept).ok, false);
    if (mode !== 'stock') assert.equal(allowed(closed).ok, false);
    if (supply && mode !== 'stock') await buy(qty);
    const task = act => fieldChoices(s).find(x => x.act === act && q.objectives.some(o => o.id === x.o.id && o.work === x.o.work));
    if (mode === 'abandon') {
        await turn({ kind: 'quest.abandon', quest: q.id });
        assert.equal(s.quests[q.id].status, 'abandoned');
        assert.ok(!allowed(accept).ok && !allowed(closed).ok);
        assert.equal(s.entities.pc.sheet.gold, before.gold - qty);
        assert.equal(snapshot(s).completed, before.completed);
        assert.equal(snapshot(s).xp, before.xp);
        assert.ok(!linkSource(worldView(s, c, { branch: q.source.branch, rank })));
        whole(g, 'abandon');
        return { ...book, status: 'abandoned', after: snapshot(s), inputs: log.length - origin };
    }
    if (mode === 'catch') {
        await walk(ward.from);
        let attempts = 0;
        while (task('catch') && attempts < 10) {
            await native(task('catch').command);
            attempts++;
        }
        assert.ok(attempts && !task('catch'));
        book.attempts = attempts;
        await walk(hall);
    }
    if (mode === 'guide' || mode === 'both') {
        assert.ok(ward && feature && q.caravan.choice);
        await native(task('guide').command);
        await walk(ward.to);
        assert.ok(goalState(s, c, s.quests[q.id]).ready);
        if (mode === 'guide') await walk(hall);
    }
    if (mode === 'clear' || mode === 'both') {
        assert.ok(feature, 'No road at this desk');
        if (mode === 'clear') await walk(feature.site);
        assert.equal(goalState(s, c, s.quests[q.id]).ready, mode === 'both');
        await native(task('clear').command);
        assert.ok(goalState(s, c, s.quests[q.id]).ready);
        await walk(hall);
    }
    const partial = mode === 'local' && version === 'bundle';
    const selected = partial ? part : closed;
    const preview = allowed(selected);
    assert.ok(preview.ok, preview.reason);
    if (partial) {
        assert.ok(!allowed(closed).ok);
        assert.ok(questsModel(s, c).find(p => p.id === q.id).partial.claim.ok);
    } else assert.ok(!allowed(part).ok);
    const events = await turn(selected);
    const final = s.quests[q.id];
    assert.equal(final.result, partial ? 'partial' : 'full');
    assert.equal(terms(final), savedTerms);
    assert.equal(events.filter(e => e.t === 'transaction.completed' && e.d.quest === q.id).length, 1);
    const xp = events.filter(e => e.t === 'xp.changed' && e.d.quest === q.id).reduce((a, e) => a + e.d.amount, 0);
    const paid = q.settle[final.result];
    assert.equal(xp, paid.xp);
    assert.equal(preview.preview.xp, xp);
    assert.equal(preview.preview.pay, paid.pay_gold);
    assert.equal(s.entities.pc.sheet.gold, before.gold + paid.pay_gold - (mode === 'stock' ? 0 : qty));
    assert.equal(events.filter(e => e.t === 'object.consumed' && e.d.by === 'guild')
        .reduce((a, e) => a + e.d.qty, 0), qty);
    assert.ok(!allowed(closed).ok && !allowed(part).ok);
    const end = snapshot(s);
    assert.equal(end.completed - before.completed, partial ? 0 : 1);
    if (feature) {
        book.feature = s.features[feature.feature].status;
        assert.equal(book.feature, ['clear', 'both'].includes(mode) ? 'disabled' : 'active');
    }
    if (ward) {
        const id = s.anchors[q.anchors[ward.anchor]].bound.self.ref;
        if (mode === 'catch') assert.equal(s.entities[id].custody, 'guild');
        else {
            book.scout = s.entities[id].at;
            assert.equal(book.scout, mode === 'clear' ? hall : ward.to);
        }
        assert.ok(!s.party?.members?.[id] || s.party.members[id].mode === 'left');
    }
    whole(g, 'settlement');
    const row = { ...book, status: final.result, after: end, xp, qty, net: end.gold - before.gold,
        minutes: end.minute - before.minute, inputs: log.length - origin, advancement: promotion(s, c).text, log: log.slice(origin) };
    if (version === 'split' && supply && q.caravan) {
        const world = state => worldView(state, c, { branch: q.source.branch, rank });
        const source = linkSource(world(s));
        row.completionFact = !!s.facts['f.pc.completed.' + q.id];
        if (source) {
            assert.equal(source.parent, q.id, 'missing witness');
            const unseen = structuredClone(s);
            delete unseen.knowledge[source.clerk][source.fact];
            assert.deepEqual(onward(world(unseen)), []);
            const secret = structuredClone(s);
            secret.facts[source.fact].visibility = 'secret';
            assert.deepEqual(onward(world(secret)), []);
            const late = structuredClone(s);
            late.clock.minute += 7 * 1440 + 1;
            assert.deepEqual(onward(world(late)), []);
        } else {
            // setFactEvents keeps one same-title completion. Do not copy its witness to a later contract.
            const repeated = Object.values(s.quests).some(x => x.status === 'completed' && x.id !== q.id && x.title === q.title);
            if (!row.completionFact) assert.ok(repeated && !onward(world(s)).length);
            else assert.ok(Object.values(s.quests).some(x => x.family === 'caravan_road' && listedToday(s, x)));
        }
        const previous = boardIds(s);
        const continuation = clone(g.chat);
        await turn({ kind: 'board.read', rank });
        assert.deepEqual(boardIds(s), previous);
        if (source) assert.ok(!listed('caravan_road'));
        return { ...row, continuation, eligibility: onward(world(s)).length };
    }
    if (after) {
        assert.ok(!linkSource(worldView(s, c, { branch: q.source.branch, rank })));
        assert.equal(Object.values(s.quests).filter(x => x.caravan?.parent === q.caravan.parent).length, 1);
    }
    if (version === 'split' && supply && !q.caravan)
        assert.ok(!linkSource(worldView(s, c, { branch: q.source.branch, rank })));
    if (saveAfter) return { ...row, continuation: clone(g.chat) };
    return row;
}
