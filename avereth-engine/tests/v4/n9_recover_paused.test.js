// N9-04 (Abschlusskorrektur N9, 11.12.2026): recover contracts (Bergung) are paused on new Guild boards until they are
// reworked (D4, E2, E6 the basis; content rules guild.board.variable.families.recover.paused). The variable slot offers
// reach alone – prompt, shape and check – and a recover answer gives its slot to the fallback hunt; hunts, clearances and
// reach contracts as before; a recover contract already listed or taken keeps its rules (no migration, no deletion);
// removing the flag offers it again. The recover mechanics themselves stay tested (tests/helpers.js offeringRecover).
import test from 'node:test';
import assert from 'node:assert/strict';
import { loadProductContent, offeringRecover } from '../helpers.js';
import { campaign, say, hero, inject, GO } from './patch8_lib.js';
import { today } from '../../src/v4/domain.js';
import * as Guild from '../../src/v4/guild.js';
// (removed with the Board generator: VARIABLE_BOARD_PROFILE)

const content = await loadProductContent();
const HALL = 'loc.alderwatch.guild_hall';
const hunt = (i, more = {}) => ({ title: `Cull the wolf at Farm ${i}`, client: `Farmer ${i}`, rank: 'Novice', level: 1, qtype: 'minor', payout_gold: 30, task: `Cull one wolf at Farm ${i}.`, desired_end_state: `The wolf at Farm ${i} is defeated.`, objectives: [{ verb: 'DEFEAT', what: 'wolf', qty: 1, unit: null, where: `Farm ${i}` }], proof: [], habitat: { species: 'wolf', anchor: 'wolf', min_level: 1, max_level: 1 }, ...more });
const CLEAR = { title: 'Skeletons in the Upper Galleries', client: 'Temple Wardens of Alderwatch', rank: 'Novice', level: 1, qtype: 'minor', payout_gold: 60, task: 'Clear level 1 of the Old Crown Catacombs.', desired_end_state: 'Level 1 of the Old Crown Catacombs is clear.', objectives: [{ verb: 'DEFEAT', what: 'restless skeletons', qty: null, unit: null, where: 'Old Crown Catacombs, level 1' }], proof: [] };
const site = (name, parent = null) => ({ key: 'a1', kind: 'site', name, parent, desc: null, scope: null });
const SEAL = { family: 'recover', title: 'The Lost Survey Seal', client: 'Alderwatch Survey Office', rank: 'Novice', level: 3, qtype: 'standard', payout_gold: 90,
    task: 'Recover the brass survey seal lost in the collapsed tally hut.', desired_end_state: 'The survey seal is back with the Survey Office.',
    anchors: [site('the collapsed tally hut'), { key: 'a2', kind: 'object', name: 'brass survey seal', desc: 'a palm-sized brass seal with the Office crest', parent: null, scope: ['a1'] }],
    objectives: [{ id: 'o1', block: 'RECOVER', anchor: 'a2' }, { id: 'o2', block: 'REACH', anchor: 'a1' }], partial: { name: 'the hut reached', needs: ['o2'] } };
const STONE = { family: 'reach', title: 'The Boundary Stone', client: 'Alderwatch Survey Office', rank: 'Novice', level: 2, qtype: 'minor', payout_gold: 40,
    task: 'Go to the boundary stone at the hollow way and see whether it still stands.', desired_end_state: 'Someone of the Guild has been at the boundary stone.',
    anchors: [site('the boundary stone')], objectives: [{ id: 'o1', block: 'REACH', anchor: 'a1' }], partial: null };
const board = (variable, fallback = hunt(4), listings = [hunt(1), hunt(2), hunt(3), CLEAR]) => ({ listings, variable, fallback_hunt: fallback });

/** A registered, strong Alaric whose Board generator answers g.boardAnswer (precondition ends at g.from). */
async function member(answer, pack = content) {
    const g = await campaign(pack);
    inject(g, [{ t: 'guild.registered', d: { rank: 'Novice', branch: 'loc.alderwatch', power_rank: 'F' } }]);
    hero(g);
    g.from = g.chat.length - 1;
    g.boardAnswer = answer;
    const ask = g.llm;
    g.llm = async (req) => {
        if (req.purpose !== 'board') return ask(req);
        g.calls.push({ purpose: 'board', messages: req.messages });
        return JSON.stringify(g.boardAnswer);
    };
    return g;
}
const readBoard = (g) => say(g, '*I go to the Guild hall and read the board*', GO(HALL, 'I go to the Guild hall'), { type: 'board.read', rank: null, quote: 'read the board' });
const atHall = (g, prose = 'He reads the board.') => g.reply(prose, { expected: { 1: { arrived: true, at: HALL, with: null } }, deltas: [] });
const v2Of = (g) => Object.values(g.state().quests).find((q) => q.terms_v === 2 && !!q.anchors?.site);
const recoverIn = (s) => Object.values(s.quests || {}).filter((q) => (q.objectives || []).some((o) => o.block === 'RECOVER'));
