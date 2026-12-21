import {watchWindows} from './objectives.js';
import { campaignStart, parseBuild, compareBuilds } from './campaign_start.js';
export { campaignStart, parseBuild, compareBuilds };
import { knownRouteTarget, explicitJourneyClause } from './known_routes.js';
import { travelById, travelCommands } from './travel_options.js';
import {SurrenderTransferError} from './commands.js';
import {negotiationExtraction,readReaction,reactionError,describeTerms} from './surrender.js';
import {extractJsonObject} from './json.js';
import { activeMessage, bindGeneratedReply, previousRevision, reconcileRevisions, rememberRevision } from './revisions.js';
import { linkText } from './links.js';
import { plannedNegotiation, actionInputOf, actionInputHash, actionPrefix, validateActionSelection, reconcileHudPlan, hostGuided, hudConflict } from '../action_input.js';
import { hasPartyTerms, ordinaryEqualSplit } from '../party.js';
import { partyControl } from './party_actions.js';
import { tradeDraft } from '../trade_input.js';
import { localTradePanel, tradeLocalOf, untoldTrade } from './counter.js';
import { huntComment } from './quarry.js';
import { guildRoutine, localGuildPanel, readArrivalBoard } from './guild_routine.js';
import {localPressure} from './local_danger.js';
import { localTravel } from './local_travel.js';
import { nativeAction } from './native_actions.js';
import { localApproach } from './travel_continuation.js';
// Runtime V4 on a chat transcript (docs/RUNTIME_V4_PLAN.md §3): the host side of a V4 campaign. The same message
// records as V3 (src/host.js): the events of a player message on that message, the events of a reply on its swipe. The
// LLM calls are the host's; this module gets them as an injected function, so the whole flow runs in the Node tests
// with scripted answers exactly as in SillyTavern (index.js passes a generateRaw-like call):
//
//   llm({messages, purpose, temperature, maxTokens}) -> Promise<string | {content, finish_reason?, usage?}>
//                                                       (throws or returns null on failure; Patch 8.2: the object form
//                                                       carries what the provider reported, kept as telemetry: callMeta)
//
//   before the narrator   prepareGenerationAsync: interpreter -> agency guard -> (Board generator) -> command handlers
//   after the reply       processReplyV4 (prose only, extraction pending) -> runExtraction (extractor, firewall, world)
//   barrier               the host waits for the current extraction/repair before starting the next normal turn.
//                         closeLatePending remains a safety net for reloads/out-of-band calls that bypass that host job.
//
// index.js lets no other campaign protocol reach this module (campaignSupport); a chat without a campaign starts one on
// its greeting (host.js startOnGreeting).
import {
    rec, setRec, foldChat, foldBlock, hasCampaign, hudSelectionLine, lastUserIndex, lastPlayerIndex, lastReplyIndex, startOnGreeting,
    turnBlock, laterTurns, showPanel, isPlayerCommand, showPlayerCommand, syncSwipe, messageEvents, foldStats, inputRecordError, lastToldIndex,
} from '../host.js';
import { combatObjectives, negotiationReaction, playerTurn } from '../engine.js';
import { travelTargetLines } from './movement.js';
import { recordLine, loreKeys } from '../context.js';
import { entityLabel } from '../knowledge.js';
import { extractReport } from '../delta.js';
import { renderHud, boardView, targetChoices, hudMode } from '../hud.js';
import { worldPanel } from '../display.js';
import { applyEvent } from '../state.js';
import { scanChat } from '../validate.js';
import { hash32, clone, stripReasoning, stripTrackerBlocks } from '../util.js';
import { engineGrantGroups, engineGrants } from './loot.js';
import { storySequence, replyTurnV4 } from './turn.js';
import { readTurn, irRecord, IR_VERSION } from '../ir.js';
import { buildCatalog, extractorCatalog, guardContext, recentReferences } from './catalog.js';
import { guardCommands } from './agency.js';
import { readingOrder } from './report_brief.js';
import { COMPACT, extractorRequest, parseExtraction, EXTRACTOR_VERSION, OPTIONAL_ANSWERS } from './extract.js';
import { postBoard, BOARD_VERSION } from './guild.js';
import { planBoard, familiesOf } from './quests/index.js';
import { extractionFailedEvents } from './world.js';
import { hallOf, settlementOf, sameSettlement, membership, boardKey, today, sameDay, listingsOf, listedToday, supportedRanks } from './domain.js';
import { finalizeGrowth, growthDrafts, activationsOf, after } from './growth.js';
import { FORGE_VERSION, forgeRequest, parseForge, passiveForgeRequest, parsePassiveForge } from './forge.js';
import { passiveDrafts, offerPassives, deedEvidence } from './passive_growth.js';
import { skillDrafts, offerSkills, skillEvidence } from './skill_growth.js';
import { classDrafts, offerClass } from './class_growth.js';
import { developmentFeats } from './feats.js';
import { classForgeRequest, parseClassForge } from './forge.js';
import { PLANNER_VERSION, MECH_TYPES, planContext, withContentSkills, plannerRequest, parsePlan, mapPlan, recentText, announcedAbandon, ineffectiveMoves } from './planner.js';
import { unlistedIntent } from './unlisted.js';
import { crowdCount, personWords, bystanderEvents } from './settlement.js';
import { combatChronicle, chronicleLine } from './combat_truth.js';
import { narratorProse } from './narrator_stream.js';
import { ownWords, combatNarration, combatCue, localCombatPanel, localTurnEnd, combatClock, worldLines, untoldRounds, untoldGrants, grantSnapshot, commentRequest, commentText, proseTail, DIRECTOR_VERSION, COMMENT_TIMEOUT_MS } from './combat_director.js';
import { specialTurn, panelTurn } from './turn_kind.js';
import { skillOf } from '../content.js';
import { incompleteOf } from './reply_hints.js';

export const RECORD_V4 = 3;
// 4.3.0-c.6.6.51 (live 23.10.2026 11:07): the planner's reasoning used up its 900 tokens on a message of three steps, in
// the first call and in its repair (no answer left: no story turn); the extractor its 2500 once. The Forge, at 900 as the
// planner, gets room as well. A repair asks with the budget of its call (ask below)
export const LLM = {
    extract: { temperature: 0.1, maxTokens: 6400 },
    plan: { temperature: 0.1, maxTokens: 2000 },
    forge: { temperature: 0.6, maxTokens: 1500 },
    // Kampfregie: the short commentary of a local fight round (30–80 words asked; room for a model that runs long)
    comment: { temperature: 0.8, maxTokens: 220 },
};
export const LATE_CORRECTION = 'The engine could not record what your last reply established (it was not read in time): nothing of it changed the game state. The state above is authoritative.';
// Patch 8.2: the System line under a reply that arrived without story text (no cause is claimed: generateRaw and the
// narrator's own generation report none)
export const EMPTY_REPLY_NOTICE = 'NO STORY TEXT — the narrator\'s reply arrived empty, so nothing was read from it. The engine\'s results of this turn stand as shown above. Swipe or regenerate the reply for the story.';

/** The runtime a chat's campaign started with ('v4' or 'v3'); null without a campaign. */
export function campaignRuntime(chat) {
    for (const m of chat) {
        const e = messageEvents(m).find((x) => x.t === 'campaign.started');
        if (e) return e.d.runtime || 'v3';
    }
    return null;
}

/**
 * The minimum start build of a continued campaign. .305 (code consolidation, pre-beta decision: no save migration) is a
 * clean campaign restart: it plays only the one protocol (Runtime V4, path C, Ruleset 2, no formal private quests), and
 * an earlier campaign is refused, never silently reinterpreted.
 */
export const CONTRACT_SINCE = '4.3.0-c.6.6.305';

/** null when the chat holds no campaign yet or a supported one; else why not, and the notice the host shows. */
export function campaignSupport(chat) {
    const d = campaignStart(chat);
    if (!d) return null;
    const build = parseBuild(d.engine_version);
    const why = !build ? 'its start build is missing or unreadable'
        : compareBuilds(build, parseBuild(CONTRACT_SINCE)) < 0 ? `it was started before build ${CONTRACT_SINCE} (the consolidated campaign protocol)`
            : (d.runtime !== 'v4' || d.path !== 'c' || d.ruleset !== 2 || d.private_quests !== false) ? 'it plays another campaign protocol'
                : null;
    if (!why) return null;
    return {
        reason: why,
        notice: `UNSUPPORTED CAMPAIGN — ${why} (start build ${d.engine_version || 'unknown'}). This build continues only campaigns of`
            + ' the current V4-C / Ruleset 2 protocol. Nothing was booked, saved or sent to a model. Start a new chat for a new'
            + ' campaign, or finish this one on the build it was started with.',
    };
}

/**
 * Patch 8.2 (live 21.10.2026 13:33: the extractor's median went from 4 s to 23 s with prompts 1.6 % longer): one LLM
 * call as the record keeps it (plan, interp, board, extraction: technical telemetry, never a game event): its purpose,
 * its time, and what the provider reported of it — why it ended and the tokens it counted. Nothing is estimated: a
 * plain string answer (SillyTavern's generateRaw, the tests' scripted calls) carries no more than purpose and time.
 */
export function callMeta(purpose, ms, answer = null) {
    const call = { purpose, ms };
    if (!answer || typeof answer !== 'object') return call;
    if (typeof answer.finish_reason === 'string') call.finish = answer.finish_reason;
    const u = answer.usage && typeof answer.usage === 'object' ? answer.usage : {};
    const count = {
        prompt: u.prompt_tokens, cached: u.prompt_tokens_details?.cached_tokens ?? u.cached_tokens,
        completion: u.completion_tokens, reasoning: u.completion_tokens_details?.reasoning_tokens,
    };
    for (const [k, v] of Object.entries(count)) if (Number.isFinite(v)) call[k] = v;
    return call;
}

/**
 * One LLM call. The host's call answers a string, or (Patch 8.2, index.js v4Llm on a custom endpoint) an object
 * {content, finish_reason, usage}; both are read the same way, and `call` keeps what was reported (callMeta).
 */
async function ask(llm, messages, purpose, overrides = {}) {
    const t0 = Date.now();
    try {
        const base = purpose.replace(/_(?:repair|recovery|emergency)$/, '');
        const answer = await llm({ messages, purpose, ...(LLM[base] || {}), ...overrides });
        const text = answer && typeof answer === 'object' ? answer.content : answer;
        const call = callMeta(purpose, Date.now() - t0, answer);
        if (text === null || text === undefined) return { ok: false, retryable: true, error: 'no answer', ms: call.ms, call };
        return { ok: true, content: String(text), ms: call.ms, call };
    } catch (err) {
        const ms = Date.now() - t0;
        // A settled browser-fetch rejection before Planner execution is known nonexecution, not an arbitrary
        // TypeError. The adapter supplies this provenance; a matching message alone never grants continuation.
        const fetchFailure = /^plan(?:_|$)/.test(purpose) && err?.code === 'LLM_TRANSPORT'
            && err.phase === 'fetch' && err.settled === true;
        const kind = ({ LLM_TIMEOUT: 'timeout', LLM_CANCELLED: 'cancelled', LLM_PROVIDER: 'provider', LLM_CAPACITY_BLOCKED:'remote_unknown' })[err?.code]
            || (err?.name === 'AbortError' ? 'aborted' : 'transport');
        const status = Number(err?.status) || null;
        const retryable = err?.code !== 'LLM_CAPACITY_BLOCKED' && !['cancelled', 'aborted'].includes(kind) && (kind !== 'provider' || (typeof err?.retryable === 'boolean' ? err.retryable : status === 408 || status === 429 || status >= 500));
        return { ok: false, retryable, error: String(err?.message || err).slice(0, 200), ms, call: { purpose, ms, error: true, error_kind: kind, ...(kind === 'provider' ? { provider_retryable: retryable, ...(err.provider_code ? { provider_code: err.provider_code } : {}), ...(err.provider_type ? { provider_type: err.provider_type } : {}) } : {}), ...(fetchFailure ? { transport_phase: 'fetch', transport_settled: true } : {}), ...(!fetchFailure && !['LLM_TIMEOUT','LLM_PROVIDER','LLM_CANCELLED','LLM_CAPACITY_BLOCKED'].includes(err?.code) && err?.name !== 'AbortError' ? {unclassified:true} : {}), ...(status ? { status } : {}) } };
    }
}

// ------------------------------------------------------------------------------------------------ planner (prototype C)
export const PLAN_RAN_OUT = 'Your previous answer was empty: it ran out of room before the JSON. Answer the PLAYER MESSAGE now with the JSON object alone, at once and short: {"commands":[...]} with every mechanical action he takes in this message, {"commands":[]} only when he takes none. Do not deliberate; no prose.';

/** The planner call (src/v4/planner.js) with its one repair. */
export async function planMessage(llm, content, ctx, text, { recent = '', isCurrent = () => true, moveHints = null } = {}) {
    const vocab = content.commandVocab;
    const req = plannerRequest(vocab, ctx, text, { recent });
    const first = await ask(llm, req.messages, 'plan');
    let ms = first.ms;
    const calls = [first.call];
    if (!first.ok) {
        if (!first.retryable) return { commands: null, failed: true, error: first.error, ms, repaired: false, raw: [], calls };
        // 10B-4c.4: unlike a malformed JSON answer, a transport failure has
        // supplied no Planner evidence. Give the same untouched request just
        // ONE more chance. No normal repair after that retry, no fourth call.
        // Swipes/chat changes must not spawn a doomed extra provider request.
        if (!isCurrent()) return { commands: null, failed: true, error: 'stale request', ms, repaired: false, raw: [], calls };
        const second = await ask(llm, req.messages, 'plan_recovery');
        ms += second.ms;
        calls.push(second.call);
        if (!second.ok) return { commands: null, failed: true, error: second.error, ms, repaired: true, recovery: 'transport', raw: [], calls };
        const p2 = parsePlan(second.content, vocab, ctx, text);
        const raw = [String(second.content).slice(0, 2000)];
        return p2.commands
            ? { travel_frame:p2.travel_frame, hud_binding:p2.hud_binding, hud_normalized:p2.hud_normalized, hud_conflict:p2.hud_conflict, commands: p2.commands, failed: false, error: null, ms, repaired: true, recovery: 'transport', raw, calls }
            : { commands: null, failed: true, error: (p2.errors || []).join('; ').slice(0, 200) || 'invalid answer', ms, repaired: true, recovery: 'transport', raw, calls };
    }
    const raw = [String(first.content).slice(0, 2000)];
    let p = parsePlan(first.content, vocab, ctx, text);
    let repaired = false;
    let recovery = null;
    if (!p.commands) {
        if (!isCurrent()) return { commands: null, failed: true, error: 'stale request', ms, repaired: false, raw, calls };
        // .187 (P1f; natural batch 14.11.2026: 16 of 192 first plans were empty at the 2000-token cap, the budget spent on
        // reasoning; prompt size does not tell them apart): an answer that ran out of room before any JSON is told so,
        // not that its JSON was invalid, and asked for the short object at once – the same retry as the extractor's for
        // an empty answer. Same call, same budget; the bounded recovery below is unchanged
        const ranOut = !String(first.content).trim() && first.call?.finish === 'length';
        const rep = ranOut ? { messages: [...plannerRequest(vocab, ctx, text, { recent }).messages, { role: 'user', content: PLAN_RAN_OUT }] }
            : plannerRequest(vocab, ctx, text, { recent, previous: first.content, errors: p.errors });
        const second = await ask(llm, rep.messages, 'plan_repair');
        ms += second.ms;
        calls.push(second.call);
        repaired = true;
        if (second.ok) {
            raw.push(String(second.content).slice(0, 2000));
            p = parsePlan(second.content, vocab, ctx, text);
        }
        // 10B-4a: two reasoning-only/empty answers can exhaust the usual 2000-token
        // budget without returning any JSON. Make one fresh, bounded attempt with
        // more output room. Never manufacture commands or replay the player's turn.
        if (!p.commands && !first.content.trim() && second.ok && !second.content.trim()) {
            const fresh = plannerRequest(vocab, ctx, text, { recent });
            const messages = [...fresh.messages, { role: 'user', content:
                'Both previous attempts returned no JSON text. Answer the PLAYER MESSAGE now with exactly one short JSON object {"commands":[...]}. If the player takes no action, return {"commands":[]}. Return no prose.' }];
            recovery = 'empty';
            if (!isCurrent()) return { commands: null, failed: true, error: 'stale request', ms, repaired, raw, calls };
            const third = await ask(llm, messages, 'plan_recovery', { maxTokens: 4000 });
            ms += third.ms;
            calls.push(third.call);
            if (third.ok) {
                raw.push(String(third.content).slice(0, 2000));
                p = parsePlan(third.content, vocab, ctx, text);
            }
        }
    }
    // Build .142 (§4.4): a valid plan that leaves a named price or coin without its evidence gets the same one repair as
    // a hint; the first valid plan stands if the repair brings none (no further call)
    // .190 (4B): and a move that moves him relative to nobody (ineffectiveMoves) gets the same one repair
    if (p.commands && !repaired && moveHints) { const mh = moveHints(p.commands); if (mh.length) p = { ...p, hints: [...(p.hints || []), ...mh] }; }
    if (p.commands && p.hints?.length && !repaired) {
        if (!isCurrent()) return { commands: null, failed: true, error: 'stale request', ms, repaired, raw, calls };
        const rep = plannerRequest(vocab, ctx, text, { recent, previous: first.content, errors: p.hints });
        const second = await ask(llm, rep.messages, 'plan_repair');
        ms += second.ms;
        calls.push(second.call);
        repaired = true;
        if (second.ok) {
            raw.push(String(second.content).slice(0, 2000));
            const q = parsePlan(second.content, vocab, ctx, text);
            if (q.commands) p = q;
        }
    }
    return p.commands ? { travel_frame:p.travel_frame, hud_binding:p.hud_binding, hud_normalized:p.hud_normalized, hud_conflict:p.hud_conflict, commands: p.commands, failed: false, error: null, ms, repaired, raw, calls, ...(recovery ? { recovery } : {}) } : { commands: null, failed: true, error: (p.errors || []).join('; ').slice(0, 200) || 'invalid answer', ms, repaired, raw, calls, ...(recovery ? { recovery } : {}) };
}

/**
 * Prototype C: one free-text message read by the planner (settings.planner on). The result goes to the engine's
 * existing inputs (src/v4/planner.js mapPlan); the record has the same shape as A's, plus `plan`, so swipes and
 * regenerations reuse it exactly as they reuse the interpreter's (nothing is planned again for the same message).
 */
// A single GO may contain two explicit decisions. Split the organisational prefix only when
// the remainder is itself a chosen movement, so its agency proof quotes the actual traveller.
function splitPartyDeparture(state, input, commands) {
    if (commands.length !== 1 || commands[0].type !== 'go' || commands[0].needs != null ||
        /[?]|\b(?:if|unless|might|would|tomorrow)\b/i.test(input)) return commands;
    const parts = input.trim().match(/^(.+?)(?:,?\s+and\s+|[.;]\s*)((?:I|we|let(?:['’]s| us))\s+(?:go|walk|head|return|travel|set out)\b[^.!?]+)[.!]?$/i);
    if (!parts) return commands;
    const [, prefix, departure] = parts;
    let act, who;
    const follow = /^([^,]+),\s*(?:please\s+)?(?:follow me|come (?:along )?with me)(?: again)?$/i.exec(prefix);
    if (follow) {
        const matches = Object.values(state.party?.members || {}).filter(m => m.mode !== 'left' &&
            state.scene.present.includes(m.who) && state.entities[m.who]?.name?.toLowerCase() === follow[1].trim().toLowerCase());
        if (matches.length !== 1) return commands;
        act = 'follow';
        who = matches[0].who;
    } else if (/^I disband (?:my|our|the) party$/i.test(prefix)) {
        act = 'disband';
    } else return commands;
    return [{type:'party', seq:1, act, who, quote:prefix}, {...commands[0], seq:2, quote:departure}];
}

async function plannedTurn(chat, content, { u, before, ir, inputHash, llm, previous = null, isCurrent = () => true, settings = {} }) {
    const msg = chat[u];
    const p = lastReplyIndex(chat, u);
    const recent = p >= 0 ? recentText(chat[p].mes) : '';
    // .281 Etappe 9 Teil B (F5b): the tiered directories (switch "Verzeichniskappen", settings.catalogCaps, on unless
    // false); the known names of his message and of the last reply come into their protected tiers
    const catalog = buildCatalog(before, content, { known: true, c: true, caps: settings.catalogCaps !== false,
        mentions: [msg.mes, p >= 0 ? chat[p].mes : ''].join('\n'), player: msg.mes });
    const ctx = withContentSkills(planContext(before, content, catalog), content, before);
    const actionInput=actionInputOf(msg);
    if(actionInput)ctx.actionInput=actionInput;
    const priorBinding = actionInput && previous?.plan?.raw?.length ? parsePlan(previous.plan.raw.at(-1),content.commandVocab,ctx,msg.mes) : null;
    const reuse = previous?.plan && previous.interp?.commands ? {travel_frame:previous.plan.travel_frame, hud_binding:previous.plan.hud_binding || priorBinding?.hud_binding, hud_normalized:previous.plan.hud_normalized || priorBinding?.hud_normalized, commands: previous.interp.commands, failed: false, error: null, ms: 0, repaired: !!previous.interp.repaired, raw: previous.plan.raw || [], calls: previous.plan.llm, recovery: previous.plan.recovery || null } : null;
    const moveHints = commands => {
        const hints = ineffectiveMoves(before, ctx, commands);
        if (actionInput || ctx.fight) return hints;
        const missing = !commands.length;
        const localOnly = commands.length === 1 && commands[0].type === 'go' && commands[0].to?.scene;
        if ((missing || (localOnly && !knownRouteTarget(before,commands[0].to.scene).length)) && explicitJourneyClause(msg.mes))
            hints.push("Recheck the player's stated destination and the actual scene. Preserve their chosen journey toward an unvisited place or back along a route. A destination elsewhere is not a standpoint here. Preserve obstacles and leave arrival for the world report.");
        return hints;
    };
    const pl = reuse || await planMessage(llm, content, ctx, msg.mes, { recent, isCurrent, moveHints });
    if (!reuse && !pl.failed && !ctx.fight && !actionInput && pl.commands?.length === 0 &&
        (!pl.travel_frame || pl.travel_frame === 'local')) {
        const go = localApproach(before,msg.mes,p >= 0 ? chat[p].mes : '');
        if (go) pl.commands = [go];
    }
    const plan = {
        ...(pl.travel_frame ? {travel_frame:pl.travel_frame} : {}),
        ...(actionInput ? {hud_binding:pl.hud_binding,hud_normalized:!!pl.hud_normalized} : {}),
        version: PLANNER_VERSION, mode: ctx.fight ? 'fight' : 'story', ms: pl.ms, repaired: pl.repaired, failed: pl.failed,
        ...(pl.error ? { error: pl.error } : {}), raw: pl.raw, ...(pl.calls?.length ? { llm: pl.calls } : {}),
        ...(pl.recovery ? { recovery: pl.recovery } : {}),
        a0: { route: ir.route, kind: ir.intent?.kind ?? null, skill: ir.intent?.skill ?? null, target: ir.intent?.target ?? null },
    };
    const interp = { version: PLANNER_VERSION, ms: pl.ms, failed: !!pl.failed, repaired: !!pl.repaired, commands: pl.commands, ...(pl.error ? { error: pl.error } : {}) };
    if (pl.failed && before.encounter?.negotiation)
        return actionRefused(inputHash,'Unclear negotiations. Retry or select a response.',{plan,interp});
    if (pl.failed) return { v: RECORD_V4, input_hash: inputHash, route: 'v4', ir: { v: IR_VERSION, route: 'v4', reason: 'planner', links: ir.links, acts: [] }, plan, interp, events: [], command: null };
    const hud=actionInput ? reconcileHudPlan(actionInput,pl.commands,pl.hud_binding,{state:before,content}) : null;
    // Nutzertest D6 (ENT-433): the player reads why and how to correct it; the internal reason stays in the plan record
    if(hud && !hud.ok)return actionRefused(inputHash,hud.reason,{plan:{...plan,hud_conflict:hud.code},interp});
    // D6: words that only restate the selection planned no step of their own; the selection's own steps are the plan
    if(hud?.filled)pl.commands=hud.commands;
    const pending=before.encounter?.negotiation;
    if (pending && !pl.commands.some(c=>c.type==='negotiation_answer')) {
        if (pending.stage==='offered')
            return actionRefused(inputHash,'Offer still open. Use Apply again to read the reply. Ending negotiations resumes combat.',{plan,interp});
        return executeMappedTurn(chat,content,{u,before,inputHash,llm,previous,plan,interp,typed:true,
            m:{route:'v3',intent:{kind:'negotiation_answer',accept:false}},irRec:{v:IR_VERSION,route:'v3',reason:'counteroffer declined',links:[],acts:[]}});
    }
    const negotiated=plannedNegotiation(pl.commands,actionInput,hud,before,content,msg.mes);
    if (negotiated) {
        if (!negotiated.ok) return actionRefused(inputHash,negotiated.reason,{plan,interp});
        return executeMappedTurn(chat,content,{u,before,m:negotiated.mapped,inputHash,llm,previous,plan,interp,typed:true,
            irRec:{v:IR_VERSION,route:'v3',reason:actionInput?'hud':'planner',links:[],acts:pl.commands}});
    }
    const combatChoice = hud?.phase || (actionInput?.selection.link ? actionInput.selection : null) || (actionInput?.selection.kind === 'phase' ? actionInput.selection : null);
    if (combatChoice) {
        const supplementary = pl.commands.filter(c=>!hud.bound.includes(c.seq));
        const guard = guardCommands(msg.mes,supplementary,guardContext(before,content,catalog));
        if (guard.dropped.length) {
            const extra=guard.dropped[0]?.command;
            const r=hudConflict(actionInput,{code:'Extra combat action unauthorized.',view:{state:before,content},
                why:'your message adds an action that does not fit this turn',
                said:extra?.quote ? `„${String(extra.quote).slice(0,140)}“` : null,fix:['send the extra action next turn']});
            return actionRefused(inputHash,r.reason,{plan:{...plan,hud_conflict:r.code},interp});
        }
        const valid = validateActionSelection(combatChoice,before,content);
        if (!valid.ok) return actionRefused(inputHash,valid.reason,{plan,interp});
        return executeMappedTurn(chat,content,{u,before,m:valid.mapped,inputHash,llm,previous,plan,interp,typed:true,
            irRec:{v:IR_VERSION,route:'v3',reason:'hud',links:[],acts:(combatChoice.steps || [combatChoice]).map(s=>({...s,source:'player'}))}});
    }
    if (!actionInput) pl.commands = splitPartyDeparture(before, msg.mes, pl.commands);
    const guarded = guardCommands(msg.mes, pl.commands.filter(c=>!hud?.bound.includes(c.seq)), guardContext(before, content, catalog));
    if (ctx.fight && guarded.dropped.some(x=>x.command.type==='secure')) {
        // Do not play half of a disputed turn or silently substitute a hold.
        plan.dropped=guarded.dropped.map(x=>({type:x.command.type,rule:x.rule,quote:x.command.quote}));
        return actionRefused(inputHash,'No turn spent. State your action directly, or select it in combat.',{plan,interp});
    }
    if(hud)guarded.kept=[...guarded.kept,...pl.commands.filter(c=>hud.bound.includes(c.seq))].sort((a,b)=>a.seq-b.seq);
    const partySteps = guarded.kept.filter(c=>c.type==='party');
    const pc = !actionInput && !guarded.dropped.length && partySteps.length===1 && partySteps[0];
    const rest = guarded.kept.filter(c=>c!==pc);
    let organisation;

    // User29 P06 (Fachplan §6 P06 item 7): his request in words that a person here help him in this fight: their own
    // decision through the existing call, once; in a fight it is his Turn (the hold of a tactical request)
    if (pc?.type==='party' && pc.act==='help' && rest.every(c=>c.type==='other')) {
        const local=await partyControl(before,content,{act:'help',ref:pc.who,source:msg.mes,revision:actionPrefix(chat,u),quote:pc.quote},
            messages=>ask(llm,messages,'party_decision',{maxTokens:200,temperature:0.3}));
        if (!local.combatRequest) return {v:RECORD_V4,input_hash:inputHash,route:'v4',ir:irRecord(ir),plan,interp,...local};
        const turn=await executeMappedTurn(chat,content,{u,before:after(before,local.events),m:{route:'v3',intent:{kind:'hold'}},
            inputHash,llm,previous:null,plan,interp,typed:true,irRec:{v:IR_VERSION,route:'v3',reason:'planner',links:ir.links,acts:[{...pc,act:'party',source:'planner'}].map(({type,...a})=>a)}});
        if (turn.action_error) return turn;
        turn.events.unshift(...local.events);
        turn.events.findLast(e=>e.t==='outcome.recorded').d.outcome.party_answer=local.combatRequest;
        if (local.party_call) turn.party_call=local.party_call;
        return turn;
    }
    // User29 P06: his request before a fight, beside what he does then ("Hild, help me!" and his attack): their answer first
    // (the same single call), then the rest of his message on the state with it, as an invitation goes before a departure
    const helpAsked=pc?.type==='party' && pc.act==='help' && !before.encounter && pc.needs==null;
    if (helpAsked) {
        guarded.kept=rest.map(c=>c.needs===pc.seq ? {...c,needs:null} : c);
        // A targeting question suspends the entire opening, including the helper's decision.
        if (mapPlan(guarded.kept, ctx, content, msg.mes, before, { orderedTurn: true }).route !== 'panel') {
            organisation=await partyControl(before,content,{act:'help',ref:pc.who,source:msg.mes,revision:actionPrefix(chat,u),quote:pc.quote},
                messages=>ask(llm,messages,'party_decision',{maxTokens:200,temperature:0.3}));
            before=after(before,organisation.events);
        }
    }
    const recruitment=pc?.type==='party' && (pc.act==='invite' || pc.act==='offer' && !pc.agreement &&
        (!before.party?.members[pc.who] || before.party.members[pc.who].mode==='left'));
    if(pc?.type==='party' && (!recruitment || rest.every(c=>c.seq>pc.seq)) && pc.needs==null && rest.every(c=>['go','other'].includes(c.type)) && (recruitment || pc.act === 'disband' || ['wait','follow','leave'].includes(pc.act) && before.party?.members[pc.who] && before.party.members[pc.who].mode!=='left')){
        const local=await partyControl(before,content,{act:recruitment?'invite':pc.act==='leave'?'remove':pc.act,ref:pc.who,source:msg.mes,revision:actionPrefix(chat,u),quote:pc.quote,
            // .279 (K2.2): the ordinary equal share with one partner ("split fifty-fifty and we can team up") is the
            // ordinary invitation, no special term; GPT-279-01: judged on his own quote of the step first
            // .280 (Fable R7): fifty-fifty planned as an offer is the ordinary invitation too (no special terms to book)
            proposal:recruitment && (pc.act==='offer' || hasPartyTerms(msg.mes,content,pc)) && !ordinaryEqualSplit(before,msg.mes,pc.who,pc.quote) ? pc : null},
            messages=>ask(llm,messages,'party_decision',{maxTokens:200,temperature:0.3}));
        const receipt={v:RECORD_V4,input_hash:inputHash,route:'v4',ir:irRecord(ir),plan,interp,...local};
        if (!rest.length) return receipt;
        const organised=clone(before);
        for(const event of local.events) applyEvent(organised,event);
        const desired=pc.act==='wait'?'wait':pc.act==='leave'?'left':'follow';
        const ready=pc.act === 'disband' ? !Object.values(organised.party?.members || {}).some(m=>m.mode!=='left') : organised.party?.members[pc.who]?.mode===desired;
        const joint=rest.some(c=>c.needs===pc.seq || c.type==='go' && /\b(?:together|let(?:['’]s| us)|only if)\b/i.test(c.quote)) ||
            /\bonly if\b/i.test(msg.mes);
        if (!ready && (joint || !recruitment)) return receipt;
        before=organised;
        guarded.kept=rest.map(c=>c.needs===pc.seq ? {...c,needs:null} : c);
        organisation=local;
    }
    // a contract given up only in words for later is no act now (live run 03.10.2026)
    const announced = announcedAbandon(msg.mes, guarded.kept, before);
    guarded.kept = announced.kept;
    guarded.dropped = [...guarded.dropped, ...announced.dropped];
    // The request is informational: route it through the normal board command, including booking and reuse.
    const boardRead = implicitBoardRead(before, guarded.kept, msg.mes);
    if (boardRead) guarded.kept = [...guarded.kept.filter(x => x.seq !== boardRead.seq), boardRead].sort((a,b) => a.seq-b.seq);
    const m = mapPlan(guarded.kept, ctx, content, msg.mes, before,{hudSeqs:hud?.bound || [],orderedTurn:!actionInput});
    if(hud){
        const valid=validateActionSelection(actionInput.selection,before,content);
        if(!valid.ok)return actionRefused(inputHash,valid.reason,{plan,interp});
        const chosen=valid.mapped;
        // The planner only anchors the selection in its sequence. Quantities, price and
        // quote-only authority always come from the host, including in a mixed turn. UI-1: one place for every
        // host-guided type (trade.*, go): the host puts its own checked command back, keeping only seq and needs, so
        // destination, gate, entry and stealth stay the player's choice
        if (m.route === 'v4' && hostGuided(actionInput.selection.kind)) {
            if (!hud.bound.every(seq => m.commands.some(c => c.seq === seq)))
                return actionRefused(inputHash,actionInput.selection.kind.startsWith('trade.') ? 'Incomplete trade selection.' : actionInput.selection.kind==='go' ? 'Incomplete route selection.' : 'Incomplete action selection.',{plan,interp});
            m.commands = m.commands.map(c => {
                const i = hud.bound.indexOf(c.seq);
                return i < 0 ? c : { ...chosen.commands[i], seq:c.seq, ...(c.needs != null ? {needs:c.needs} : {}) };
            });
        }
        // Combat's existing mapper has no command dependency executor. Only the selected, prevalidated
        // approach+attack pair is atomic here; never erase an external condition while lowering it.
        if(m.route==='v3' && pl.commands.some(c=>hud.bound.includes(c.seq) && c.needs!=null && !hud.bound.includes(c.needs)))
            return actionRefused(inputHash,'Check the unresolved combat condition',{plan,interp});

        const kept=chosen.route===m.route && (m.route==='v3'
            ? Object.entries(chosen.intent).filter(([k])=>!['target_how','expected_band'].includes(k)).every(([k,v])=>(m.intent[k]??null)===(v??null))
            : m.commands?.some(c=>hud.bound.includes(c.seq)));
        if(!kept) {
            // D6: which part of the chosen action the plan of his words did not keep, said in the player's terms
            const diff=m.route==='v3' && chosen.route==='v3' ? Object.entries(chosen.intent).filter(([k])=>!['target_how','expected_band'].includes(k))
                .filter(([k,v])=>(m.intent[k]??null)!==(v??null)).map(([k])=>k) : [];
            const r=hudConflict(actionInput,{code:'Action or condition missing from plan',view:{state:before,content},
                why:diff.length ? `your message describes another action (difference ${diff.map(k=>({kind:'Action type',skill:'Skill',target:'Target',move:'Move',move_target:'Movement target',item:'Item',dir:'Direction'})[k] || k).join(', ')})`
                    : 'the plan changed your selected action',
                fix:[]});
            return actionRefused(inputHash,r.reason,{plan:{...plan,hud_conflict:r.code},interp});
        }
        // .281 (GPT-280-05, ENT-308): the planner names no band; the band he chose stays bound in the planned turn too
        if(m.route==='v3' && chosen.intent.expected_band)m.intent.expected_band=chosen.intent.expected_band;
    }
    plan.dropped = guarded.dropped.map((x) => ({ type: x.command?.type ?? null, rule: x.rule, quote: x.command?.quote ?? null }));
    plan.notes = m.notes;
    if (m.free?.length) plan.free = m.free;
    if (m.hint) plan.hint = m.hint;
    plan.mapped = m.route === 'v3' ? m.intent : m.route;
    const acts = [
        ...guarded.kept.map((c) => ({ ...c, act: c.type, source: 'planner' })),
        ...guarded.dropped.map((x) => ({ act: x.command?.type ?? null, seq: x.command?.seq ?? null, quote: x.command?.quote ?? null, source: 'planner', dropped: x.rule })),
    ].map(({ type, ...a }) => a);
    const irRec = { v: IR_VERSION, route: m.route === 'v4' ? 'v4' : 'v3', reason: 'planner', links: ir.links, acts };
    const turn=await executeMappedTurn(chat,content,{u,before,m,guarded,inputHash,llm,previous,plan,interp,irRec,typed:!!actionInput,isCurrent,hintSlot:settings.hintSlot !== false});
    if (organisation && !turn.action_error) {
        turn.events=[...organisation.events,...turn.events];
        const outcome=turn.events.findLast(e=>e.t==='outcome.recorded')?.d.outcome;
        if (outcome?.actions && (recruitment || helpAsked)) outcome.actions.unshift(organisation.command.panels[0].replace('[SYSTEM // PARTY]\n','PARTY — '));
        if (organisation.party_call) turn.party_call=organisation.party_call;
    }
    return turn;
}
function actionRefused(inputHash,reason,extra={}) {
    return {v:RECORD_V4,input_hash:inputHash,route:'v4',events:[],command:null,action_error:reason,...extra};
}
async function nativePartyControl(before,content,input,ask,isCurrent) {
    if (input.act!=='invite' || !input.ref?.includes(',')) return partyControl(before,content,input,ask);
    const events=[], calls=[], lines=[];
    const state=clone(before);
    for (const ref of new Set(input.ref.split(',').map(id=>id.trim()).filter(Boolean))) {
        if (!isCurrent()) break;
        const receipt=await partyControl(state,content,{...input,ref},ask);
        for (const event of receipt.events) { applyEvent(state,event); events.push(event); }
        lines.push(receipt.command.panels[0].split('\n').slice(1).join('\n'));
        if (receipt.party_call) calls.push(receipt.party_call);
    }
    return {events,party_calls:calls,command:{panels:['[SYSTEM // PARTY]\n'+lines.join('\n')],llm:null}};
}

async function executeMappedTurn(chat,content,{u,before,m,guarded={dropped:[]},inputHash,llm,previous,plan,interp,irRec,typed=false,isCurrent=()=>true,hintSlot=true,routine=null}) {
    const msg=chat[u],pl={ms:interp?.ms || 0,repaired:interp?.repaired};
    // Arch-Paket 4 (§13.6): the end of the last reply, as the planner read it (unlisted.js: the guard against invented targets)
    const lastReply = lastReplyIndex(chat, u);
    const recent = lastReply >= 0 ? recentText(chat[lastReply].mes) : '';
    if (m.refused) return actionRefused(inputHash,m.panel,{plan,interp});
    if (m.route === 'panel') return { v: RECORD_V4, input_hash: inputHash, route: 'v3', ir: irRec, plan, interp, events: [], command: { panels: [m.panel], llm: null } };
    if (m.route === 'v3') {
        // 4.3.0-c.6.6.5: a fight among the crowd of a settlement's street makes people of it first (the passer-by he
        // names, the people closest to an area attack), in this turn's record; nobody in a crowd is out of reach
        const crowd = typed ? null : crowdIntent(before, content, m.intent, msg.mes);
        // Arch-Paket 4 (§13.6): an unlisted target the street's crowd does not supply: restored (present, or created as the
        // last reply shows it) in this turn's record before the attack, or the System's answer (src/v4/unlisted.js)
        const found = typed || crowd ? null : unlistedIntent(before, content, m.intent, { recent });
        if (found?.panel) return { v: RECORD_V4, input_hash: inputHash, route: 'v3', ir: irRec, plan, interp, events: [], command: { panels: [found.panel], llm: null } };
        const made = crowd || found;
        const at = made ? clone(before) : before;
        if (made) for (const e of made.events) applyEvent(at, e);
        let t;
        try {
            t=playerTurn(at,content,msg.mes,{msg:u,intent:made ? made.intent : m.intent,c:true});
        } catch (error) {
            if (!(error instanceof SurrenderTransferError)) throw error;
            return actionRefused(inputHash,error.message,{plan,interp});
        }
        if (m.intent.phase && t.outcome?.illegal && !t.outcome.records?.length)
            return actionRefused(inputHash,t.outcome.illegal,{plan,interp});
        const ownPhaseRefused = !!m.intent.phase && t.outcome?.kind==='combat' && !t.outcome.records?.some(r=>r.actor==='pc');
        const recorded = t.events.findLast(e => e.t === 'outcome.recorded');
        if (m.intent.job && recorded && recorded.d.outcome.kind === 'combat') {
            recorded.d.outcome.job = { job: m.intent.job, seq: m.intent.job_seq, type: 'use_skill', quote: m.intent.job_quote };
            applyEvent(t.state, recorded);
        }
        const growth = await withGrowth(t, content, llm, previous);
        return { v: RECORD_V4, input_hash: inputHash, route: 'v3', ir: irRec, plan, interp, ...(ownPhaseRefused ? {own_phase_refused:true} : {}), ...growth, ...(m.intent.kind === 'ambiguous_target' ? {target_question:m.intent.candidates} : {}), events: [...(made && t.events.length ? made.events : []), ...growth.events], command: t.command ? { panels: t.command.panels, llm: t.command.llm } : null };
    }
    // research 09: the board a reading needs is the engine's, made before the story (no model call)
    const need = boardFor(before, content, m.commands, { c: true });
    const board = need ? engineBoard(before, content, need) : null;
    // .281 Etappe 10 (Fachplan B 2F): the hint slot's switch (settings.hintSlot, on unless false; the caller's)
    const sequence = storySequence(before, content, msg.mes, {
        invitations:true, panelUnlessOpen:!!routine, msg: u, commands: m.commands, dropped: guarded.dropped.filter((x) => !MECH_TYPES.includes(x.command?.type)), board, c: true, hintSlot, recent,
        interp: { travel_frame:plan?.travel_frame, version: PLANNER_VERSION, ms: pl.ms, source: pl.repaired ? 'json_repaired' : 'json', failed: false, error: null },
    });
    const calls = [];
    let step = sequence.next();
    while (!step.done) {
        if (!isCurrent()) return actionRefused(inputHash,'Input changed.');
        const {state,command} = step.value;
        const receipt = await partyControl(state,content,{act:'invite',ref:command.who,source:msg.mes,quote:command.quote,
            revision:actionPrefix(chat,u),proposal:(command.act==='offer' || hasPartyTerms(msg.mes,content,command)) && !ordinaryEqualSplit(state,msg.mes,command.who,command.quote) ? command : null},
            messages=>ask(llm,messages,'party_decision',{maxTokens:200,temperature:0.3}));
        if (receipt.party_call) calls.push(receipt.party_call);
        step = sequence.next(receipt);
    }
    const t = step.value;
    // .287 (QUEST-06): the day's board of the hall his way leads to is up before the story tells his arrival; GPT-287-01:
    // where that day was not certain, before the story goes on in the hall he reached (arrivalBoard)
    const arrival = !routine && !board && !t.command && t.state ? arrivalBoard(t.state, content, t.outcome) : null;
    const posted = arrival ? engineBoard(t.state, content, arrival) : null;
    if (!isCurrent()) return actionRefused(inputHash,'Input changed.');
    if (posted) postArrival(t, content, posted);
    const growth = await withGrowth(t, content, llm, previous);
    const local = routine && !t.command ? (routine.kind === 'trade.accept' ? localTradePanel(routine, t, growth) : localGuildPanel(routine, t, growth, content)) : null;
    if (local) t.command = local;
    // Handel Stufe 1.7 (Fachplan Handel 11 §5.1, V1): a trade booked with a local receipt keeps what it booked with its
    // record, for the next told reply (untoldTrade: extractor, firewall, the block trade_since)
    const tradeLocal = local && routine.kind === 'trade.accept' ? tradeLocalOf(t.state, growth.events, routine.party) : null;
    return {
        v: RECORD_V4, input_hash: inputHash, route: 'v4', ir: irRec, plan, interp,
        ...(tradeLocal ? { trade_local: tradeLocal } : {}),
        board: boardRecord(board || posted),
        ...(calls.length ? {party_calls:calls} : {}),
        ...growth, command: t.command ? { panels: t.command.panels, llm: null } : null,
    };
}


/**
 * Patch 9C-1: the shared finalization of a regular planned turn (both routes): every learning goal that is ready in the
 * state the turn left, whenever it became ready (a session, a fight, a fight a reply opened), becomes its Skill
 * (src/v4/growth.js finalizeGrowth: checked on a private copy, all or nothing per goal). Its events join the turn's
 * record before the outcome, which names what he learned. A question, a panel or a running fight books none.
 */
async function withGrowth(t, content, llm, previous) {
    if (!t?.state || t.command || !t.events.length) return { events: t.events };
    // Patch 9C-2b: the Skill Stones this turn activated join the same drafts, Forge and grant
    const activations = activationsOf(t.outcome);
    const drafts = growthDrafts(t.state, content, activations);
    // Pre-Forge records (.42) already booked deterministic names. Board retry must retain those too.
    const cached = { entries: { ...previous?.forge?.entries } };
    for (const d of drafts) {
        const close = previous?.events?.find((e) => e.t === 'growth.closed' && e.d.goal === d.key);
        const skill = close && previous.events.find((e) => e.t === 'skill.defined' && e.d.skill.id === close.d.skill)?.d.skill;
        if (skill && !cached.entries[d.key]) cached.entries[d.key] = { hash: d.hash, name: skill.name, ...(skill.flavor ? { flavor: skill.flavor } : {}) };
    }
    let forge = drafts.length ? await generateForge(llm, t.state, content, drafts, cached) : null;
    const f = finalizeGrowth(t.state, content, forge?.entries, activations);
    // Patch 9C-2c: the developments this safe turn offers (src/v4/passive_growth.js): every pending evidence, the one an
    // ordinary goal just completed in it too, named by its own Forge request (the same reuse by key and hash)
    let s2 = null;
    try { s2 = after(t.state, f.events); } catch { s2 = null; }
    const career = s2 ? developmentFeats(t.state, content, t.events) : [];
    if (career.length) { f.events.push(...career); s2 = after(s2, career); }
    // 9C completion: the Ordinary evidence of what he did (successful checks the engine rolled), found at a safe turn
    const deeds = s2 && !s2.encounter && !(s2.pending_combat || []).length ? deedEvidence(s2, content) : [];
    if (deeds.length) {
        f.events.push(...deeds);
        try { s2 = after(s2, deeds); } catch { s2 = null; }
    }
    const pdrafts = s2 ? passiveDrafts(s2, content) : [];
    const pforge = pdrafts.length ? await generateForge(llm, s2, content, pdrafts, cached, { request: passiveForgeRequest, parse: parsePassiveForge }) : null;
    const offered = pdrafts.length ? offerPassives(s2, content, pdrafts, pforge?.entries) : { events: [], offers: [] };
    f.events.push(...offered.events);
    if (pforge) forge = forge ? { ...forge, entries: { ...forge.entries, ...pforge.entries }, ms: forge.ms + pforge.ms, llm: [...forge.llm, ...pforge.llm], repaired: forge.repaired || pforge.repaired } : pforge;
    // 9C completion (src/v4/skill_growth.js): the Skill developments this safe turn offers, within the room the Passive
    // offers left (one Forge request of their own, the same reuse by key and hash)
    let s3 = null;
    if (s2) { try { s3 = after(s2, offered.events); } catch { s3 = null; } }
    if (s3 && !s3.encounter && !(s3.pending_combat || []).length) {
        const evidence = skillEvidence(s3, content);
        f.events.push(...evidence);
        s3 = after(s3, evidence);
    }
    const sdrafts = s3 ? skillDrafts(s3, content) : [];
    const sforge = sdrafts.length ? await generateForge(llm, s3, content, sdrafts, cached) : null;
    const skilled = sdrafts.length ? offerSkills(s3, content, sdrafts, sforge?.entries) : { events: [], offers: [] };
    f.events.push(...skilled.events);
    if (sforge) forge = forge ? { ...forge, entries: { ...forge.entries, ...sforge.entries }, ms: forge.ms + sforge.ms, llm: [...forge.llm, ...sforge.llm], repaired: forge.repaired || sforge.repaired } : sforge;
    let s4 = s3 ? after(s3, skilled.events) : null;
    const cdrafts = s4 ? classDrafts(s4, content) : [];
    const cforge = cdrafts.length ? await generateForge(llm, s4, content, cdrafts, cached, { request: classForgeRequest, parse: parseClassForge }) : null;
    const classified = cdrafts.length ? offerClass(s4, content, cdrafts, cforge?.entries) : { events: [], offers: [] };
    f.events.push(...classified.events);
    if (cforge) forge = forge ? { ...forge, entries: { ...forge.entries, ...cforge.entries }, ms: forge.ms + cforge.ms, llm: [...forge.llm, ...cforge.llm], repaired: forge.repaired || cforge.repaired } : cforge;
    if (forge) {
        // Patch 9C-2c: and the name an offer actually holds (its fallback, when the Forge's was not free at the offer)
        for (const o of [...offered.offers, ...skilled.offers, ...classified.offers]) {
            const entry = forge.entries[o.key];
            if (entry && entry.name !== o.name) forge.entries[o.key] = { hash: entry.hash, name: o.name, fallback: true };
        }
        // Record the name actually booked, including a late collision's deterministic fallback.
        for (const e of f.events.filter((e) => e.t === 'skill.defined')) {
            const def = e.d.skill;
            const learned = f.learned.find((l) => l.skill === def.id);
            const entry = learned && forge.entries[learned.key];
            if (entry && entry.name !== def.name) forge.entries[learned.key] = { hash: entry.hash, name: def.name, fallback: true };
        }
    }
    const meta = forge ? { forge } : {};
    if (!f.events.length && !f.failed.length) return { events: t.events, ...meta };
    const passiveOffered = offered.offers;
    const skillOffered = skilled.offers;
    const i = t.events.findLastIndex((e) => e.t === 'outcome.recorded');
    if (i < 0) return { events: [...t.events, ...f.events], ...meta };
    const rec = t.events[i];
    // Review of 9C-2b (R2): a goal kept from its grant (its manual not in hand) is told in the turn that worked on it,
    // not again in every later turn
    const touched = new Set(t.events.filter((e) => e.t === 'growth.session' || e.t === 'growth.progress').map((e) => e.d.goal));
    const failed = f.failed.map((x) => ((x.source === 'material' || x.source === 'practice') && touched.has(x.goal) ? { ...x, notice: true } : x));
    const outcome = rec.d.outcome ? { ...rec.d.outcome, ...(f.learned.length ? { learned: f.learned } : {}), ...(failed.length ? { learn_failed: failed } : {}), ...(passiveOffered.length ? { passive_offers: passiveOffered } : {}), ...(skillOffered.length ? { skill_offers: skillOffered } : {}), ...(classified.offers.length ? { class_offers: classified.offers } : {}) } : rec.d.outcome;
    return { events: [...t.events.slice(0, i), ...f.events, { ...rec, d: { ...rec.d, outcome } }, ...t.events.slice(i + 1)], ...meta };
}

/** One batched prose request and at most one repair. Valid siblings and recorded fallbacks are final. */
export async function generateForge(llm, state, content, drafts, previous = null, { request = forgeRequest, parse = parseForge } = {}) {
    const entries = {};
    for (const d of drafts) if (previous?.entries?.[d.key]?.hash === d.hash) entries[d.key] = { ...previous.entries[d.key] };
    const reused = Object.keys(entries).length;
    const calls = [];
    let ms = 0;
    let errors = [];
    let last = '';
    for (let attempt = 0; attempt < 2; attempt++) {
        const missing = drafts.filter((d) => !entries[d.key]);
        if (!missing.length) break;
        const messages = request(missing);
        if (attempt) messages.push({ role: 'assistant', content: last.slice(0, 3000) }, { role: 'user', content: `Repair only these entries. Errors: ${errors.join('; ').slice(0, 1000)}. Already reserved names: ${Object.values(entries).map((e) => e.name).join(', ')}. Return JSON only.` });
        const a = await ask(llm, messages, attempt ? 'forge_repair' : 'forge');
        ms += a.ms;
        calls.push(a.call);
        if (!a.ok) { errors = [a.error]; continue; }
        last = a.content;
        const p = parse(a.content, missing, content, state, Object.values(entries).map((e) => e.name));
        Object.assign(entries, p.entries);
        errors = p.errors;
    }
    for (const d of drafts) if (!entries[d.key]) entries[d.key] = { hash: d.hash, name: d.def.name, fallback: true };
    return { version: FORGE_VERSION, entries, ms, llm: calls, repaired: calls.some((c) => c.purpose === 'forge_repair'), ...(reused ? { reused } : {}) };
}

/**
 * Prototype C (4.3.0-c.6.6.5): an attack that found no one in the street of a busy settlement (live 15.10.2026 review:
 * "the fishmonger" was no valid target in a crowded market): the one he names, if a person, or for an area attack the
 * people standing closest, become people of the scene, and the attack goes to them. null when there is no crowd here,
 * the attack named no person, or a fight is running.
 */
export function crowdIntent(state, content, intent, message = '') {
    if (!intent || intent.kind !== 'no_target' || state.encounter) return null;
    const people = crowdCount(state, content);
    const def = skillOf(content, intent.skill, state);
    if (!people || !def?.attack) return null;
    const area = (def.effects || []).some((e) => e.kind === 'area');
    if (intent.ref && !personWords(intent.ref)) return null;
    if (!intent.ref && (!area || !personWords(message))) return null;
    const made = intent.ref ? bystanderEvents(state, content, { ref: intent.ref }) : bystanderEvents(state, content, { count: people });
    const { ref, ...rest } = intent;
    return { events: made.events, intent: { ...rest, kind: 'attack', target: made.ids[0], target_how: area ? 'area' : 'planner', move: null, move_target: null, ...(area ? { field: made.ids, crowd: true } : {}) } };
}

// ------------------------------------------------------------------------------------------------ board
/**
 * The board a message reads (board.read), before the narrator describes it: in the Guild hall he is in, or in the one
 * an earlier go of the same message leads to; rank as named, else his rank after an earlier registration in the message.
 */
function implicitBoardRead(state, commands, input = '') {
    if (!hallOf(state, state.scene.at) || commands.some(x => x.type === 'board.read')) return null;
    const asks = text => /\b(?:what|any|available|looking for|show|read|check|browse|look at)\b.{0,70}\b(?:work|jobs|contracts|board|quests|notices)\b/i.test(text)
        && !/\b(?:not|never|don't|do not|yesterday|would|might|later)\b/i.test(text);
    const inquiry = commands.find(x => x.type === 'other' && asks(x.quote || ''));
    if (!inquiry && (commands.length || !asks(input))) return null;
    return { seq: inquiry?.seq ?? 1, type: 'board.read', rank: null, quote: inquiry?.quote || input };
}

/**
 * The board a message reads (board.read) needs: the hall he is in or the one an earlier GO of the message leads to.
 */
export function boardFor(state, content, commands, { c = false } = {}) {
    const read = commands.find((c) => c.type === 'board.read') || (c ? implicitBoardRead(state, commands) : null);
    if (!read) return null;
    let hall = hallOf(state, state.scene.at);
    if (!hall) {
        const gos = commands.filter((x) => x.type === 'go' && x.seq < read.seq && typeof x.to === 'string');
        hall = gos.map((x) => hallOf(state, x.to)).filter(Boolean).at(-1) || null;
        // .287 (GPT-287-01): a way there that may pass midnight (the caps its GO handler gives these ways) reads the board
        // of the day he gets there, unknown before his arrival is confirmed: none of the day he sets out (commands.js
        // board.read), no call for it
        const t = content.rules.time;
        const cap = Math.max(t.default_cap_min, ...gos.map((x) => !state.places?.[x.to] ? t.unknown_place_cap_min : sameSettlement(state, x.to, state.scene.at) ? t.default_cap_min : t.travel_cap_min));
        if (hall && c && !sameDay(state, cap)) return null;
    }
    if (!hall) return null;
    return boardNeed(state, content, hall, read.rank || membership(state)?.rank || 'Novice', { c });
}

/**
 * .287 (QUEST-06, GPT-U26-01/04): the day's board of the Guild hall this turn's authorized way leads to, posted before
 * the arrival is told – whatever way he goes there (his words, the HUD, #go, a goal he continues: the GO handler's own
 * resolution, outcome.auth.gos), never for a premises not yet a branch (guild_candidate). The day is the day he arrives:
 * only where nothing this reply may tell (its time cap) passes midnight.
 * .287 (GPT-287-01): otherwise his confirmed arrival decides – the hall he stands in at this turn (an arrival an earlier
 * reply confirmed, over midnight or at a hall known only once he got there, or a day that turned while he was there)
 * gets the board of the day before the story goes on there, unless this turn's way leads him out of it. No reading needed,
 * none shown. One board at most, and none where this turn posts a board anyway or today's stands.
 * @param s the state after this turn's engine steps (a registration in the same message counts)
 */
export function arrivalBoard(s, content, outcome) {
    if (!outcome) return null;
    const rank = membership(s)?.rank || 'Novice';
    const here = hallOf(s, s.scene.at);
    const gos = outcome.auth?.gos || [];
    const go = gos.filter((g) => g.hall && typeof g.to === 'string' && hallOf(s, g.to)).at(-1);
    const hall = go ? hallOf(s, go.to) : null;
    if (hall && hall !== here) {
        const cap = Number.isFinite(outcome.auth?.timeCap) ? outcome.auth.timeCap : content.rules.time.default_cap_min;
        const need = sameDay(s, cap) ? boardNeed(s, content, hall, rank, { c: true }) : null;
        return need ? { ...need, arrival: true } : null;
    }
    if (!here || gos.some((g) => typeof g.to !== 'string' || hallOf(s, g.to) !== here)) return null;
    const need = boardNeed(s, content, here, rank, { c: true });
    return need ? { ...need, arrival: true, standing: true } : null;
}

/**
 * The need of a hall's board of one rank (research 09 §4.4), or null where today's is posted (or the rank has none
 * here): the notices that still hang today (have) and how many new ones fill it to about rules guild.board.size
 * (missing). The day's turnover takes down what no longer hangs (guild.js postBoard).
 */
function boardNeed(state, content, hall, rank, { c = false } = {}) {
    const branch = settlementOf(state, hall);
    if (!supportedRanks(state, content, branch).includes(rank)) return null;
    const board = state.guild.boards[boardKey(branch, rank)];
    if (board && board.day >= today(state)) return null;
    const size = content.rules.guild.board?.size ?? 5;
    const have = listingsOf(state, branch, rank).filter((q) => listedToday(state, q)).map((q) => q.id);
    return { branch, rank, day: today(state), missing: Math.max(0, size - have.length), have, ...(c ? { c: true } : {}) };
}

/**
 * The engine's board (research 09 §4.3): the offers of the registered quest families the hall's world allows, chosen
 * by weight, booked when the board is posted (guild.js postBoard). No model call; the same state, day and seed give the
 * same board (swipe, regenerate and edit alike).
 */
export function engineBoard(state, content, need) {
    const plan = planBoard(state, content, need, familiesOf(content));
    return { ...need, offers: plan.offers, pool: plan.pool, ms: Math.round(plan.ms * 10) / 10, version: BOARD_VERSION };
}

/** A board's entry in the player turn's record: for whom, how many notices of how large a pool, how long it took. */
function boardRecord(board) {
    if (!board) return undefined;
    return { branch: board.branch, rank: board.rank, ms: board.ms, listings: board.offers.length, pool: board.pool, version: board.version,
        ...(board.arrival ? { arrival: true } : {}), ...(board.standing ? { standing: true } : {}) };
}

/** .287 (QUEST-06): the board posted on his way to its hall joins this turn's record before its outcome (postBoard). */
function postArrival(t, content, board) {
    const events = [];
    const emit = (e) => { applyEvent(t.state, e); events.push(e); };
    postBoard(t.state, content, board, emit);
    const at = t.events.findLastIndex((e) => e.t === 'outcome.recorded');
    t.events.splice(at < 0 ? t.events.length : at, 0, ...events);
}

// The combat clock is appended by the host. A departure may already be
// several rounds old. Advance only through that same booked minute.
export function appendClock(before,content,events,clock) {
    events.push(clock);
    if(!Object.values(before.rescues || {}).some(r=>r.phase==='travelling') && !events.some(e=>e.t==='rescue.departed'))return;
    const s=after(before,events);
    const start=events.length;
    const emit=e=>{applyEvent(s,e);events.push(e);};
    watchWindows(s,content,emit)(clock);
    // The host clock follows the last combat action. An independent
    // arrival on this minute still belongs to this record and its party.
    if(events.slice(start).some(e=>e.t==='rescue.arrived'))combatObjectives(s,content,events,emit);
}

// ------------------------------------------------------------------------------------------------ before the narrator
/**
 * The previous reply's extraction still pending when the next player turn is resolved: a gap (plan §3.4). Its record
 * says so, and its correction reaches the next engine block; an answer that comes later is dropped (laterTurns).
 */
function closeLatePending(chat, u) {
    const p = lastReplyIndex(chat, u);
    const r = p >= 0 ? rec(chat[p]) : null;
    if (!r || r.extraction?.status !== 'pending' || r.text_hash !== hash32(chat[p].mes)) return false;
    setRec(chat[p], { ...r, events: extractionFailedEvents('late: the next turn began before the reply was read'), extraction: { ...r.extraction, status: 'late' }, corrections: [LATE_CORRECTION] });
    return true;
}

/**
 * Patch 8.2: the local cost of resolving a player message, kept with its record (telemetry, never a game event): the
 * time it waited for the previous reply's extraction (index.js, the barrier), the engine's own time without its LLM
 * calls, and how often and how long the chat was folded meanwhile.
 */
function turnPerf(r, t0, f0, waited) {
    const llm = (r.plan ? r.plan.ms || 0 : r.interp?.ms || 0) + (r.board?.ms || 0) + (r.forge?.ms || 0) + (r.party_call?.ms || 0) + (r.party_calls || []).reduce((a,x)=>a+(x.ms || 0),0);
    const f = foldStats();
    return {
        ...(Number.isFinite(waited) ? { wait_ms: waited } : {}),
        engine_ms: Math.max(0, Date.now() - t0 - llm), folds: f.calls - f0.calls, fold_ms: Math.round(f.ms - f0.ms),
    };
}

/**
 * Before a generation: the latest player message is resolved once (stored on it, so swipes and regenerations reuse
 * the plan, the board and the dice): '#' commands, character creation and a dead PC through the deterministic control
 * route (engine.js playerTurn), every other message through the planner and the handlers (plannedTurn).
 * @returns {{action: 'none'|'clear'|'abort'|'panels'|'context'|'not_executed'|'fold_blocked', dirty: boolean, panels?: string[], context?: object, index?: number}}
 */
export async function prepareGenerationAsync(chat, content, { type = 'normal', settings = {}, llm = null, waited = null, isCurrent = () => true } = {}) {
    const stale = () => ({ action: 'abort', dirty: false, stale: true });
    if (!isCurrent()) return stale();
    if (type === 'quiet' || type === 'impersonate') return { action: 'clear', dirty: false };
    if (!hasCampaign(chat)) return { action: 'none', dirty: false };
    refreshRevisionDisplay(chat);
    const t0 = Date.now();
    const f0 = foldStats();
    const u = lastPlayerIndex(chat);
    if (u < 0) return { action: 'none', dirty: false };
    const msg = chat[u];
    const originalRecord = rec(msg);
    let dirty = false;
    let r = rec(msg);
    const inputHash = hash32(msg.mes);
    const actionInput=actionInputOf(msg), actionHash=actionInputHash(actionInput);
    if(r?.events?.length && r.action_input_hash!=null && (r.action_input_hash!==actionHash || r.input_hash!==inputHash))
        return {action:'abort',dirty:false,notice:'Already resolved. Editing does not reroll this action.'};
    // A native regenerate can target the protected payment source itself; folding only its
    // predecessor would otherwise bypass the failed, still unreconciled confirmation.
    if (msg.avereth_protected_edit) {
        const blocked = foldBlock(foldChat(chat,u+1));
        if (blocked) return {action:'fold_blocked',dirty:false,index:u,block:blocked,notice:blocked.notice};
    }
    // an interpretation that failed is not cached: Regenerate asks again (plan §3.4)
    if (type !== 'continue' && (!r || r.input_hash !== inputHash || r.action_input_hash!=null && r.action_input_hash!==actionHash || r.interp?.failed)) {
        const history = historyKey(chat, u);
        const current = () => isCurrent() && chat[u] === msg && lastPlayerIndex(chat) === u && hash32(msg.mes) === inputHash && actionInputHash(actionInputOf(msg))===actionHash && rec(msg) === originalRecord && historyKey(chat, u) === history;
        // Stage a missed extraction's gap too: a stale async request must leave every record untouched.
        const p = lastReplyIndex(chat, u);
        const staged = [...chat];
        if (p >= 0) staged[p] = clone(chat[p]);
        const late = closeLatePending(staged, u);
        const commit = () => {
            if (msg.avereth_unplayed && msg.extra) delete msg.extra.display_text;
            delete msg.avereth_unplayed;
            if (late) setRec(chat[p], rec(staged[p]));
            if(actionInput){r.action_input=clone(actionInput);r.action_input_hash=actionHash;}
            setRec(msg, r);
        };
        const fold = foldChat(staged, u);
        // Architecture patch A (.127): no planner call, payment, fight round or record from a fold that is not whole
        const blocked = foldBlock(fold);
        if (blocked) return { action: 'fold_blocked', dirty: false, index: u, block: blocked, notice: blocked.notice };
        const before = fold.state;
        // the message read once (Gen 3.5 Intent IR): its route, its links, the parsed act the V3 engine resolves
        const ir = readTurn(msg.mes, before, content);
        // prototype C: the planner reads every free-text message; '#' commands, character creation and a dead PC stay
        // the deterministic control channels they are in A
        const control = ir.reason === 'creation' || ir.reason === 'dead' || ir.intent?.kind === 'command';
        if (before.encounter?.negotiation && control && !/^#(?:system|status|sheet|inventory|help)\b/i.test(msg.mes.trim())) {
            r=actionRefused(inputHash,'Respond or end negotiations first.');commit();
            return {action:'not_executed',dirty:true,index:u,notice:r.action_error};
        }
        let routine = guildRoutine(actionInput, before, content);
        if(actionInput){
            const valid=validateActionSelection(actionInput.selection,before,content);
            if (actionInput.selection?.kind === 'trade.accept' && valid.ok) {
                const trade = tradeDraft(before, content, actionInput.selection);
                if (actionInput.tradeRoutine === true && trade.routine && trade.label === actionInput.text) {
                    routine = actionInput.selection;
                } else if (trade.issued || trade.issues || actionInput.tradeRoutine) {
                    r=actionRefused(inputHash,'Confirm goods and price at the counter again.');commit();
                    return {action:'not_executed',dirty:true,index:u,notice:r.action_error};
                }
            }
            if (actionInput.selection?.kind === 'guild.register' && !routine) {
                r=actionRefused(inputHash,'Confirm registration at the guild desk.');commit();
                return {action:'not_executed',dirty:true,index:u,notice:r.action_error};
            }
            const reason=actionInput.text!==msg.mes?'Saved selection and text differ. Review your input.':control?'Commands cannot include HUD actions':actionInput.base_revision!==actionPrefix(chat,u)?'The world has changed since your selection':!['hud_roleplay','hud_free'].includes(actionInput.mode)?'Unknown input mode':!valid.ok?valid.reason:null;
            if (actionInput.selection?.kind === 'trade.accept' && actionInput.mode !== 'hud_roleplay') {
                r=actionRefused(inputHash,'Confirm price and quantity or use a free trade draft.');commit();
                return {action:'not_executed',dirty:true,index:u,notice:r.action_error};
            }
            if(reason){r=actionRefused(inputHash,reason);commit();return {action:'not_executed',dirty:true,index:u,notice:reason};}
        }
        const management = /^#party\s+(invite|tactic|wait|follow|remove|disband|accept|pay|help)(?:\s+(.+))?$/i.exec(msg.mes.trim());
        // User29 P06: a request for help in this fight is a party act in a fight too (his Turn there, as a tactical request)
        const partyMode = before.mode==='story' || (before.mode==='combat' && ['tactic','help'].includes(management?.[1].toLowerCase()));
        const native = management && !actionInput && partyMode
            ? await nativePartyControl(before,content,{act:management[1].toLowerCase(),ref:management[2]?.trim(),source:msg.mes,revision:actionPrefix(chat,u)},
                messages=>ask(llm,messages,'party_decision',{maxTokens:200,temperature:0.3}),current)
            : !actionInput && (ir.intent?.kind === 'command' || /^#field\b/i.test(msg.mes.trim())) && before.mode === 'story'
            ? nativeAction(before,content,msg.mes,u,{hintSlot:settings.hintSlot !== false}) : null;
        const spokenChoice=!actionInput && !control && (ir.intent?.kind==='secure' ?
            {id:'secure.'+u,...ir.intent} : linkText(before,content,msg.mes));
        const dest = !actionInput && before.mode==='story' && /^#go\s+(\S+)$/i.exec(msg.mes.trim());
        if (dest) {
            // D4 (UI-1): every allowed known destination of "Wege & Ziele" by its id, also one the panel folds under
            // "Mehr", with the step form of its option (outside a Dungeon its gate, at the gate going in); the GO handler
            // decides everything else exactly as for the panel or the planner
            const choice = before.entities.pc?.status!=='dead' ? travelById(before, content, dest[1]) : null;
            r = choice
                ? await executeMappedTurn(chat,content,{u,before,m:{route:'v4',commands:travelCommands(choice,{quote:msg.mes})},inputHash,llm,previous:null,typed:true,irRec:irRecord(ir),hintSlot:settings.hintSlot !== false})
                : actionRefused(inputHash,'Destination unavailable from here.');
        } else if (native?.combatRequest) {
            // A standalone coordination request already uses the PC's hold in battle.
            r=await executeMappedTurn(chat,content,{u,before:after(before,native.events),m:{route:'v3',intent:{kind:'hold'}},
                inputHash,llm,previous:null,typed:true,irRec:irRecord(ir)});
            r.events.unshift(...native.events);
            r.events.findLast(e=>e.t==='outcome.recorded').d.outcome.party_answer=native.combatRequest;
            r.party_call=native.party_call;
            const clock=combatClock(r.events.findLast(e=>e.t==='outcome.recorded').d.outcome);
            if(clock)appendClock(before,content,r.events,clock);
        } else if (native) {
            r = {v:RECORD_V4,input_hash:inputHash,route:'v4',ir:irRecord(ir),events:native.events,command:native.command,...(native.party_call?{party_call:native.party_call}:{}),...(native.party_calls?{party_calls:native.party_calls}:{})};
        } else if(actionInput?.mode==='hud_roleplay' || spokenChoice) {
            const selection=spokenChoice || actionInput.selection;
            const valid=selection.refuse ? {reason:selection.refuse} : validateActionSelection(selection,before,content);
            if (!valid.ok) {
                r=actionRefused(inputHash,valid.reason);
                commit();
                return {action:'not_executed',dirty:true,index:u,notice:r.action_error};
            }
            const m=valid.mapped;
            r=await executeMappedTurn(chat,content,{u,before,m,inputHash,llm,previous:null,typed:true,isCurrent:current,routine,hintSlot:settings.hintSlot !== false,
                irRec:{v:IR_VERSION,route:m.route,reason:'hud',links:[],acts:[{...selection,source:spokenChoice?'player':'hud'}]}});
            // Kampfregie (.303): a HUD round without own words may stay local (no N, no X):
            // a System panel and the stage; its records reach the next told turn (combat_director.js combatSinceBlock)
            // (a round of a fight only; the classic view without the stage: settings.combatStage false)
            const mode = combatNarration(settings);
            const outcome = r.events.findLast((e) => e.t === 'outcome.recorded')?.d?.outcome;
            // a fight this round ended took its time, in every mode (one fight time whatever the narration; the extractor
            // books none for a fight turn, world.js)
            const clock = !r.action_error && outcome?.kind === 'combat' && !specialTurn(r) ? combatClock(outcome) : null;
            if (clock) appendClock(before,content,r.events,clock);
            if (['adaptive','mechanical'].includes(mode) && !r.command && !r.action_error && !specialTurn(r) &&
                !ownWords(actionInput) && actionInput?.generated && actionInput.selection?.kind==='hunt.search' && outcome?.search_checks?.length) {
                const state=after(before,r.events);
                const line=huntComment(state,outcome,content);
                if (line) {
                    // A short search on a known trail costs ten minutes via the normal activity clock.
                    const end=localTurnEnd(state,content,{1:{done:true,minutes:10}});
                    if (!end.opened && !end.corrections.length && !end.rejected.length) {
                        r.events.push(...end.events);
                        r.command={panels:[[line,...worldLines(end.state,end)].join('\n')],llm:null};
                    }
                }
            }
            // A plain HUD step is a scene command, never an encounter round. Preserve PULSE and
            // actual story reactions, including newly alerted people. Never charge a fight clock.
            if (['adaptive','mechanical'].includes(mode) && !ownWords(actionInput) && !specialTurn(r) &&
                !before.encounter && !before.pending_combat?.length && !outcome?.auth?.pulse?.open &&
                outcome?.resolutions?.length === 1 && outcome.resolutions[0].type === 'move' &&
                outcome.resolutions[0].status === 'resolved' && r.events.some(e => e.t === 'scene.position') &&
                !outcome.auth?.localInitiative && !localPressure(before) &&
                !r.events.some(e => e.t === 'scene.awareness' && (before.entities[e.d.id]?.kind === 'npc' || before.entities[e.d.id]?.profile?.sapient))) {
                const end = localTurnEnd(after(before, r.events), content);
                if (!end.opened && !end.corrections.length && !end.rejected.length) {
                    r.events.push(...end.events);
                    const lines = [...(outcome.engine_lines || []), ...r.events.filter(e => e.t === "scene.awareness" && e.d.level === "aware").map(e => (end.state.entities[e.d.id]?.name || end.state.entities[e.d.id]?.species || "An observer") + " has spotted you."), ...worldLines(end.state,end)];
                    r.command = { panels: [lines.join('\n')], llm: null };
                }
            }
            if (!specialTurn(r)) localTravel({ before, r, outcome, settings, content, input:actionInput });
            if (mode !== 'narrated' && !r.action_error && outcome?.kind === 'combat') {
                const t1 = Date.now();
                const done = after(before, r.events);
                const args = { before, after: done, record: r, input: actionInput, mode, stage: settings.combatStage, content };
                let cue = combatCue(args);
                // the turn end a reply would run (seals, a Dungeon level, perception, a committed fight): a local round runs it
                // itself; a fight it opens or a word it has for the story makes the round a told one (beat 'world'), and the
                // reply runs it as always (this one is dropped)
                const end = cue.local ? localTurnEnd(done, content) : null;
                if (end && (end.opened || end.corrections.length || end.rejected.length)) cue = combatCue({ ...args, end });
                if (cue.local) {
                    r.events.push(...end.events);
                    const seen = (cue.seen || []).filter((b) => b.weight !== 'scope');
                    const world = worldLines(end.state, end);
                    // what this fight end granted, as booked: the next told reply's extractor and turn end treat it as the
                    // engine's, also when it is spent or sold before that reply (combat_director.js grantSnapshot)
                    const grants = outcome.ended ? grantSnapshot(end.state, r.events) : [];
                    r.command = { panels: [localCombatPanel(end.state, content, cue, { stage: settings.combatStage !== false, world, clock })], llm: null };
                    // Fold each local round through the visibility it had when resolved.
                    const concealed=done.scene.concealed?.filter(id=>id!=='pc' && (before.encounter?.combatants[id] || done.encounter?.combatants[id]));
                    r.combat_local = { v: DIRECTOR_VERSION, ...(concealed?.length ? {concealed} : {}), mode, reason: cue.reason, ...(seen.length ? { beats: seen } : {}), ...(world.length ? { world } : {}),
                        ...(grants.length ? { grants } : {}), ...(clock ? { minutes: clock.d.minutes } : {}), ...(cue.voice === 'comment' ? { voice: 'comment' } : {}), end_ms: end.ms, ms: Date.now() - t1 };
                } else if (cue.beats.length) r.combat_cue = { v: DIRECTOR_VERSION, mode, reason: cue.reason, beats: cue.beats };
            }
        } else
        if (!control) {
            if (typeof llm !== 'function') throw new Error('Runtime V4 needs an LLM call for the planner');
            r = await plannedTurn(chat, content, { u, before, ir, inputHash, llm, previous: null, isCurrent: current, settings });
            if (!current()) return stale();
            r.perf = turnPerf(r, t0, f0, waited);
            if(r.action_error){commit();return {action:'not_executed',dirty:true,index:u,notice:r.action_error};}
            // a fight his typed step ended took its time, as a HUD round's does (combat_director.js combatClock), in every mode
            if (!r.interp?.failed && !specialTurn(r)) {
                const clock = combatClock(r.events.findLast((e) => e.t === 'outcome.recorded')?.d?.outcome);
                if (clock) appendClock(before,content,r.events,clock);
            }
            if (r.interp?.failed) {
                const hard = (r.plan?.llm || []).some(x => x.error && (x.unclassified || ['unknown','remote_unknown','cancelled','aborted'].includes(x.error_kind) || (x.error_kind === 'provider' && (x.provider_retryable === false || (x.provider_retryable !== true && x.status < 500 && ![408,429].includes(x.status))))));
                if (!hard) r.continuation = {kind:'planner_not_executed', reason:'model'};
                commit();
                return {
                    action: hard ? 'abort' : 'not_executed', dirty: true, index:u,
                    notice: `NOT EXECUTED — planner failed${notExecutedCause(r) ? ` (${notExecutedCause(r)})` : ''}: the engine could not safely understand this input. No action, time or combat round was booked. Decide again or regenerate this input.`,
                };
            }
            dirty = true;
        } else if (ir.route === 'v3') {
            const t = playerTurn(before, content, msg.mes, { msg: u, intent: ir.intent, auditLog: () => ({ problems: scanChat(chat, { eventsOf: messageEvents, recordOf: rec }, u), notes: reasoningNotes(chat, u) }) });
            // GPT-HU-01: a card "#pay" paid (purchase, sale, receipt, fee, payment) keeps what it booked with its record as a
            // local trade does, for the same reader and firewall of the next told reply (untoldTrade); its narrator line
            // stays paidCardFacts
            const paid = t.command ? t.events.find((e) => e.t === 'decision.closed' && e.d?.expect) : null;
            const tradeLocal = paid ? tradeLocalOf(t.state, t.events, paid.d.expect.seller) : null;
            r = { v: RECORD_V4, input_hash: inputHash, route: 'v3', ir: irRecord(ir), ...(tradeLocal ? { trade_local: tradeLocal } : {}), events: t.events, command: t.command ? { panels: t.command.panels, llm: t.command.llm } : null };
        }
        if (!current()) return stale();
        if (!r.perf) r.perf = turnPerf(r, t0, f0, waited);
        commit();
        dirty = true;
    }
    // .127 review: a record resolved earlier (swipe, regenerate, a command panel not yet posted) is reused only on a whole
    // fold including its own events; a new resolution above was checked before it was resolved
    if (!dirty) {
        const reused = foldBlock(foldChat(chat, u + 1)); // the reused record's own events included
        if (reused) return { action: 'fold_blocked', dirty, index: u, block: reused, notice: reused.notice };
    }
    if(r?.action_error)return {action:'not_executed',dirty,index:u,notice:r.action_error};
    if (r?.route === 'v4' && r.interp?.failed) {
        return {
            action: 'abort', dirty,
            notice: `Avereth Engine: ${r.plan ? 'planner' : 'interpreter'} failed${r.interp.error ? ` (${r.interp.error})` : ''}. Regenerate or send the message again; no story turn was generated.`,
        };
    }
    if (panelTurn(r)) {
        // Kampfregie: ST's Regenerate deletes a local round's panel (the last non-user message) before it asks; the round
        // stays booked, so its panel is posted again instead of a silent abort (a swipe or continue keeps the panel: abort)
        const lostPanel = !!r.combat_local && r.command.posted && u === chat.length - 1;
        if (r.command.posted && !lostPanel) return { action: 'abort', dirty };
        r.command.posted = true;
        setRec(msg, r);
        // Kampfregie: a local round with a commentary asks for it after this answer (commentRound), while the
        // stage plays; a regenerate asks for a new one (the round stays booked)
        const comment = r.combat_local?.voice === 'comment';
        // .281 Etappe 7 (ENT-356): a learning goal given up by #abandon leaves the Charakter pane at once
        const updateHud = !!r.combat_local || r.events.some(e => ['scene.position','stat.assigned','growth.closed','item.equipped','resource.changed','time.advanced','party.member','party.agreement'].includes(e.t));
        return { action: 'panels', panels: r.command.panels, index: u, dirty: true, ...(comment ? { comment: true } : {}),
            ...(r.target_question?.length ? {hud:targetChoices(foldChat(chat).state,content,r.target_question,u)} : updateHud ? {hud:renderHud(foldChat(chat).state,content,hudMode(settings),{showFreePoints:true})} : {}) };
    }
    const { state, errors, failures, context } = turnBlock(chat, u, content, settings);
    // .127: a reused record (swipe, regenerate, continue) is narrated only from a whole state as well
    const blocked = foldBlock({ failures });
    if (blocked) return { action: 'fold_blocked', dirty, index: u, block: blocked, notice: blocked.notice };
    return { action: 'context', context, loreKeys: loreKeys(state, content), dirty, errors };
}

/**
 * Build .107 (audit of .106: the NOT EXECUTED notice gave no reason, so the player said the same again): the cause the
 * planner's own validation recorded, in a few player-facing words; null when none of these was found (never a guess,
 * never provider details).
 */
export function notExecutedCause(r) {
    const text = String(r?.plan?.error || r?.interp?.error || '');
    if (/is not what his words .* say|ambiguous price or quantity/.test(text)) return 'price or quantity unclear';
    if (/quote .* is not in the message|quote must be his exact words|must copy the counterparty/.test(text)) return 'the action could not be matched to the exact words';
    if (/target must be an id|is a creature or person: use use_skill/.test(text)) return 'the target is unclear';
    const calls = r?.plan?.llm || r?.interp?.llm || [];
    if (calls.length && calls.every((x) => x.error)) return 'the planner received no answer';
    return null;
}

/**
 * Kampfregie: the commentary of local round u (its record's combat_local.voice 'comment'): one short call with the
 * round's facts only (combat_director.js commentRequest), kept in the record as combat_local.comment
 * {text, words, ms, call, flags?} or {error, ms, call} (fail-soft: the round stays a mechanical one). No extraction, no
 * event, no reply: the prose binds nothing. A regenerate calls it again and replaces it. Returns the kept comment, or
 * null (no such round, or the chat moved on: nothing is written then).
 * @param opts.timeoutMs the longest the receipt waits (COMMENT_TIMEOUT_MS): then the round keeps {error: 'timeout'} and a
 *        later answer is dropped; the request runs out on its own (a local abort would hold the provider's lease)
 */
export async function commentRound(chat, u, content, llm, { isCurrent = () => true, timeoutMs = COMMENT_TIMEOUT_MS } = {}) {
    const msg = chat[u];
    const r = msg?.is_user ? rec(msg) : null;
    if (r?.combat_local?.voice !== 'comment') return null;
    const events = messageEvents(msg);
    const outcome = events.findLast((e) => e.t === 'outcome.recorded')?.d?.outcome;
    if (outcome?.kind !== 'combat') return null;
    const key = JSON.stringify(events);
    const before = foldChat(chat, u).state, after = foldChat(chat, u + 1).state;
    const p = lastToldIndex(chat, u);
    const previous = untoldRounds(chat, p, u, rec, messageEvents).map((x) => x.local?.comment?.text).filter(Boolean).at(-1) || null;
    const { messages } = commentRequest(before, after, outcome, content, { previous, lastProse: p >= 0 ? proseTail(chat[p].mes) : null });
    let timer = null;
    const late = new Promise((done) => { timer = setTimeout(() => done({ ok: false, timeout: true, error: 'timeout', ms: timeoutMs, call: { purpose: 'comment', ms: timeoutMs, error: true, error_kind: 'timeout' } }), timeoutMs); });
    const a = await Promise.race([ask(llm, messages, 'comment'), late]).finally(() => clearTimeout(timer));
    // the chat moved on, or this input is no longer the round that was asked about (edited, swiped away): keep nothing
    const cur = chat[u] === msg ? rec(msg) : null;
    if (!isCurrent() || !cur?.combat_local || JSON.stringify(messageEvents(msg)) !== key) return null;
    const said = a.ok ? commentText(narratorProse(a.content)) : null;
    const kept = said?.text ? { ...said, ms: a.ms, call: a.call } : { error: a.ok ? 'empty' : a.error, ms: a.ms, call: a.call };
    cur.combat_local = { ...cur.combat_local, comment: kept };
    setRec(chat[u], cur);
    return kept;
}

// Include event payloads, not just their count: a swipe or an extraction can replace an equal-sized record.
function historyKey(chat, end) {
    return hash32(JSON.stringify(chat.slice(0, end).filter(m => activeMessage(m) && !m.avereth_unplayed).map((m) => [!!m.is_user, !!m.is_system, m.mes, messageEvents(m), rec(m)?.extraction?.status, actionInputHash(actionInputOf(m))])));
}

// ------------------------------------------------------------------------------------------------ after the reply
function display(msg, content, before, reply, hud) {
    const panel = worldPanel(before, content, reply);
    const view = boardView(reply.state || before, content, before.last?.outcome?.board) + renderHud(reply.state || before, content, hud);
    showPanel(msg, panel, view, { playerFacing: true });
    const recipe = { mode: hud, eventCount: reply.events?.length ?? null };
    if (reply.opened) recipe.opened = reply.opened;
    if (reply.failed) recipe.failed = reply.failed;
    if (!reply.events && reply.system?.length) recipe.system = reply.system;
    return { panel: panel || undefined, hud: view || undefined, ...(panel || view ? {reply_view: recipe} : {}) };
}

/** Restore only an actually visible (or newly selected) reply. No job, event, save or model call. */
export function restoreStoredReply(chat, id, content, projection) {
    if (campaignSupport(chat)) return false; // a refused campaign stays untouched
    const msg = chat[id], r = rec(msg), recipe = r?.reply_view;
    if (msg?.is_user) return showPlayerCommand(msg, content);
    if (!recipe || r.panel || r.hud || !activeMessage(msg) || msg.avereth_unplayed || r.text_hash !== hash32(msg.mes)) return false;
    const before = projection.before(chat, id);
    if (before.errors.length) return false;
    const after = recipe.eventCount === null ? before : projection.before(chat, id + 1);
    if (after.errors.length) return false;
    const reply = {state: after.state, system: recipe.system || r.system, rejected: r.rejected, opened: recipe.opened, failed: recipe.failed, incomplete: incompleteOf(r.extraction), ...(r.end ? {end: r.end} : {})};
    if (recipe.eventCount !== null) reply.events = r.events.slice(0, recipe.eventCount);
    const target = { mes: msg.mes, extra: {} };
    const view = display(target, content, before.state, reply, recipe.mode);
    if (view.panel) r.panel = view.panel;
    if (view.hud) r.hud = view.hud;
    if (msg.extra.display_text == null && target.extra.display_text) msg.extra.display_text = target.extra.display_text;
    return !!(view.panel || view.hud);
}

/** User29 P35: #audit's notes on reasoning markup removed from the active replies before message end. */
export function reasoningNotes(chat, end = chat.length) {
    const notes = [];
    for (let i = 0; i < Math.min(end, chat.length); i++) {
        const msg = chat[i], removed = msg?.extra?.avereth_removed_reasoning;
        if (!activeMessage(msg) || msg.is_user || !Array.isArray(removed) || !removed.length) continue;
        const chars = removed.reduce((n, r) => n + String(r.text || '').length, 0);
        const shown = removed.map(r => JSON.stringify(String(r.text).length > 40 ? String(r.text).slice(0, 37) + '…' : String(r.text))).join(', ');
        notes.push(`message ${i}: reasoning markup removed from the narrator's reply (${removed.length} piece${removed.length > 1 ? 's' : ''}, ${chars} characters: ${shown}); the original is kept with the reply`);
    }
    return notes;
}

/**
 * A reply was received (a chat's greeting starts its campaign: host.js startOnGreeting). The reply is prose only (a stray
 * <avereth> block or tracker is removed) and its world waits for the extractor: extraction 'pending'.
 * @returns {{changed: boolean, extract?: boolean, result?: object}}
 */
export function processReplyAny(chat, id, content, opts = {}) {
    if (campaignRuntime(chat) !== 'v4') return startOnGreeting(chat, id, content, opts);
    const msg = chat[id];
    if (bindGeneratedReply(chat, id, opts.generatedFrom)) {
        delete msg.extra.avereth;
        delete msg.extra.display_text;
        delete msg.extra.avereth_removed_reasoning;
        delete msg.avereth_prior_display;
    }
    refreshRevisionDisplay(chat);
    if (!activeMessage(msg) || msg.is_user || msg.is_system) return { changed: false };
    const r = rec(msg);
    if (r && r.text_hash === hash32(msg.mes)) {
        // A real regeneration may produce identical prose with a different Engine context.
        // Refresh telemetry only; never repeat already committed world events.
        if (opts.narratorContext) {
            setRec(msg, { ...r, narration: { ...(r.narration || {}), ...(Number.isFinite(opts.narrationMs) ? { ms: opts.narrationMs } : {}), context: opts.narratorContext } });
            return { changed: true };
        }
        return { changed: false };
    }
    const u = lastUserIndex(chat, id);
    if (u < 0) return { changed: false };
    // .127: a reply after a broken record is neither cleaned, recorded (not even as a system answer), shown with a HUD of
    // a partial state nor queued for extraction
    const fold = foldChat(chat, id);
    const blocked = foldBlock(fold);
    if (blocked) return { changed: false, foldBlocked: blocked };
    const clean = extractReport(narratorProse(msg.mes)).clean;
    // V4 prose is also the extractor's evidence. Post-generation word swaps can corrupt canonical names/content
    // (live 28.09.: "Deliver a Ledger" became "Deliver a Register"). Keep V4 text byte-faithful apart from retired blocks
    // and (User29 P35, #22) reasoning markup: <think>…</think> blocks and lone tags. What that removes stays with the
    // reply (extra.avereth_removed_reasoning, offsets in the cleaned text; util.restoreReasoning rebuilds the original);
    // display, extraction and text_hash read the cleaned prose. Each swipe has its own extra, so its own list.
    const reasoning = stripReasoning(opts.stripTrackers === false ? clean : stripTrackerBlocks(clean));
    msg.mes = reasoning.text;
    if (typeof msg.swipes?.[msg.swipe_id] === "string" && narratorProse(msg.swipes[msg.swipe_id]) !== msg.swipes[msg.swipe_id])
        msg.swipes[msg.swipe_id] = msg.mes;
    msg.extra ??= {};
    if (reasoning.removed.length) msg.extra.avereth_removed_reasoning = reasoning.removed;
    else delete msg.extra.avereth_removed_reasoning;
    rememberRevision(msg);
    if (rec(chat[u])?.command?.llm) {
        setRec(msg, { v: RECORD_V4, events: [], system_answer: true, text_hash: hash32(msg.mes) });
        return { changed: true };
    }
    const { state } = fold;
    // Patch 8.2: the narrator's time (index.js: engine block handed over → reply received), telemetry with the record
    const narration = Number.isFinite(opts.narrationMs) || opts.narratorContext ? { ...(Number.isFinite(opts.narrationMs) ? { ms: opts.narrationMs } : {}), ...(opts.narratorContext ? { context: opts.narratorContext } : {}) } : null;
    // Patch 8.2 (live 21.10.2026 13:33, message 36: the narrator's 4,096 tokens went to its reasoning, the reply was
    // empty, and the extractor still read it for 17.6 s, 0 deltas, while the next turn waited for it): a reply without
    // story text has nothing to read. No extraction runs; the engine's results of the turn stand on the player's
    // message, untouched; the System block says so; a swipe or a regeneration brings a reply that is read as usual.
    if (!msg.mes.trim()) {
        const view = display(msg, content, state, { state, system: [EMPTY_REPLY_NOTICE] }, opts.hud || 'closed');
        setRec(msg, { v: RECORD_V4, events: [], text_hash: hash32(msg.mes), extraction: { status: 'skipped', reason: 'empty reply', version: EXTRACTOR_VERSION }, narration: { ...(narration || {}), empty: true }, corrections: [], ...view });
        return { changed: true, empty: true };
    }
    // Soft-world V4: the player reads the narrator immediately. Extraction is persistence/bookkeeping and may take
    // tens of seconds; it must not hide ordinary story prose. The next-turn barrier still waits for the commit.
    // When extraction finishes, showPanel refreshes this same reply with newly recorded state (including creature HP).
    const view = display(msg, content, state, { pending: true, state }, opts.hud || 'closed');
    setRec(msg, { v: RECORD_V4, events: [], text_hash: hash32(msg.mes), extraction: { status: 'pending', version: EXTRACTOR_VERSION }, ...(narration ? { narration } : {}), corrections: [], ...view });
    return { changed: true, extract: true };
}

/** The extractor's request for reply id, or null when there is nothing to read (not pending, changed, too late). */
export function extractionRequest(chat, id, content, { catalogCaps = true } = {}) {
    const msg = chat[id];
    const r = rec(msg);
    if (!activeMessage(msg) || !r || r.extraction?.status !== 'pending' || r.text_hash !== hash32(msg.mes) || laterTurns(chat, id)) return null;
    const fold = foldChat(chat, id);
    if (foldBlock(fold)) return null; // .127: no model request from a broken record (runExtraction reports the block)
    const { state } = fold;
    if (state.encounter?.negotiation?.stage==='offered') return {
        negotiation:true,state,hash:r.text_hash,expectedKeys:{},messages:negotiationExtraction(state,content,msg.mes),
    };
    const o = state.last?.outcome || {};
    const gos = (o.auth?.gos || []).map((g) => g.to).filter(Boolean);
    // Prototype C (4.3.0-c.5): the contracts he read on a board, by id, also for a contract or board taken on arrival
    const player = rec(chat[lastUserIndex(chat,id)])?.own_phase_refused ? null : state.last?.input || null;
    const cat = extractorCatalog(state, content, {
        extraPlaces: gos, known: !!(o.auth?.c || o.c), c: !!(o.auth?.c || o.c),
        input: [player, msg.mes].filter(Boolean).join('\n'),
        // .281 Etappe 9 Teil B (F5b): the tiered directories (switch "Verzeichniskappen"); his own words and the booked
        // outcome decide the full GEAR MARKET as for the narrator (K3, F-P7/ENT-325)
        caps: catalogCaps !== false, player: player || '', outcome: o,
    });
    const recent = chat.slice(Math.max(0,id-10),id).filter(m => activeMessage(m) && !m.avereth_unplayed).flatMap(m => messageEvents(m));
    cat.text += recentReferences(state, content, recent, cat.text);
    cat.text += '\n' + readingOrder(state, o.auth?.gos || []);
    // Kampfregie: the fight time the engine booked with this round (combat_director.js combatClock) is the fight's own
    const fightMin = (rec(chat[lastUserIndex(chat, id)])?.events || []).filter((e) => e.t === 'time.advanced' && e.d?.why === 'combat').reduce((n, e) => n + e.d.minutes, 0);
    let actions = o.kind === 'v4' ? [...o.actions, ...(o.extra || [])].join('\n')
        : o.kind === 'combat' ? `COMBAT — the engine resolved this round (attacks, damage, movement) and keeps the fight's time${fightMin ? ` (booked at its end: ${fightMin} min)` : ' (booked when it ends)'}: report no time for this turn; report only what else the reply established.`
            : o.kind === 'check' ? `CHECK — the engine resolved: ${o.check?.label || 'a check'}, ${o.check?.success ? 'success' : 'failure'}.`
                : 'NOTHING TO BOOK — Alaric decided nothing the engine resolves.';
    // Arch-Paket 3 (§13.4.1): a step that waits for a prerequisite or a guide arrives by default like any way of his; the report
    // stops it only with its halt
    for (const g of (o.auth?.gos || []).filter((x) => (x.after || x.guide) && !x.booked))
        actions += `\nStep ${g.seq} waits for ${[g.after ? `"${g.after}"` : null, g.guide ? `${g.guide} to lead him` : null].filter(Boolean).join(' and ')}: when the reply does not show him get there, report halt with step ${g.seq}.`;
    // Mechanikrunde N7 A (ENT-423, Paket 4): the report hints KR2-10 and KR2-14 ("the engine cannot book this arrival … report
    // that place as a place line") are gone: the engine makes the ordinary place of his way to a place not known yet and books
    // its arrival where the report is silent (world.js madeDestination); the report only halts it
    for (const line of travelTargetLines(state,content,o)) actions += '\n'+line;
    for (const go of o.auth?.gos || []) {
        if (!go.section) continue;
        const {id, from, name} = go.section;
        actions += '\nGO '+go.seq+' from '+from+' to '+name+': the engine room ID "'+id+'" is where he is when he gets there (the final scene may use it); if he is still at the departure point, report halt with step '+go.seq+'.';
    }
    // User29 P27 (Fachplan §6 P27): the HUD choice as recorded (its label with the machine context it carried) where the message
    // was his natural sentence: in the engine's lines, never as his words (host.js hudSelectionLine)
    { const hud = hudSelectionLine(rec(chat[lastUserIndex(chat, id)])?.action_input).trim(); if (hud) actions += '\n' + hud; }
    if (o.booked?.registration) actions += '\nThe measuring stone is part of the completed in-hall service. Report no arrival or escort for its routine movements; separate authorized travel still uses normal arrivals.';
    if (o.auth?.roam && o.search_checks?.some(check => check.success)) {
        // .286 (OPT D2): a search held for the place his way goes to began there (review K4, finding 9). .287 (V1): only then;
        // a search where he stands needs no line (local deltas without scene belong to his current stop, FORMAT_RULES)
        const began = o.search_checks.find((check) => check.success)?.at;
        if (began && began !== state.scene.at) actions += `\nSearch began at ${began}. Set scene on evidence observed there before an arrival.`;
    }
    if (o.kind==='combat') {
        const records=o.records || [];
        const impacts=records.flatMap(r=>r.kind==='steal' ? [r.fieldImpact] : (r.strikes || []).map(h=>h.fieldImpact))
            .filter(i=>i?.spent);
        if (impacts.length || records.some(r=>r.kind==='secure')) {
            const stock=impacts.at(-1)?.after ?? state.encounter?.field?.stock;
            actions+='\nWAGON · '+(stock==null?'':stock+(stock===1?' dose remains. ':' doses remain. '))+
                'The engine booked the rope, intercepted hits, any theft and healing. Report no item creation, transfer, healing or delivery for those steps.';
        }
        if (records.some(r=>r.departure || state.rescues?.[r.actor] && r.escaped))
            actions+='\nThe engine tracks the attempted escape and the separate journey. An announcement or a breakout cannot establish arrival or receipt.';
        if (records.some(r=>r.protection || r.link)) actions+='\nProtection, linked attacks, their costs, targets and effects already belong to this round. No new skill or permanent effect.';
    }
    if (state.encounter || o.kind === 'combat') actions += `\n${chronicleLine(combatChronicle(chat.slice(0, id), messageEvents))}`;
    // User29 P33 (#136): what the engine's fight end created this turn, by id and holder: its telling is no new find
    // Kampfregie: and what the fight ends of local rounds since the last told reply created (combat_director.js untoldGrants)
    const untold = untoldOf(chat, id);
    // Handel Stufe 1.7 (Vertrag V3): and what local trades since then booked (bought, given up, coin)
    const traded = untoldTradeOf(chat, id);
    // Kampfregie: a fight that ended in those rounds was timed by the engine; this reply tells it, it books it no more
    const pastFight = o.kind === 'combat' ? 0 : untoldFightMin(chat, id);
    if (pastFight) actions += `\nFIGHT TIME: the fight that ended since the last reply (already shown, no recap) took ${pastFight} min, already booked by the engine: report no time for that fight; report a time only for what Alaric does after it.`;
    const granted = engineGrantGroups(engineGrants(state, untold));
    const tradeIds = new Set(traded.grants.map((g) => g.id));
    const since = [untold.some((g) => !tradeIds.has(g.id)) && 'IN A FIGHT END', tradeIds.size && 'IN A LOCAL TRADE'].filter(Boolean).join(' OR ');
    if (granted.length) actions += `\nENGINE GRANTED THIS TURN${since ? ` OR ${since} SINCE THE LAST REPLY` : ''} (the engine created these; already in Alaric's pack or with the one it names, not lying in the scene): ${granted.map((g) => `${g.qty > 1 ? `${g.qty}× ` : ''}${g.name} (${g.ids.join(', ')})${g.gone ? ' — used up or handed on since' : ''}`).join('; ')}. The reply showing them is no new find: write no object line for them; if you do write one for such a thing, give its id as same_as. Other, additional things the reply shows are reported as usual, without same_as.`;
    const gone = traded.gone.map((x) => state.objects?.[x]).filter(Boolean);
    if (gone.length || traded.coin.length) actions += `\nLOCAL TRADE SINCE THE LAST REPLY (booked by the engine with a receipt, already in effect)${gone.length ? `: Alaric no longer has ${gone.map((o) => `${(o.qty ?? 1) > 1 ? `${o.qty}× ` : ''}${o.name} (${o.id}, now with ${entityLabel(state, o.holder?.entity) || 'its buyer'})`).join('; ')}` : ''}${traded.coin.length ? `; coin already booked: ${traded.coin.map((c) => `${c.delta > 0 ? '+' : '−'}${Math.abs(c.delta)} gold (${String(c.why || '').slice(0, 60)})`).join(', ')}` : ''}. The reply telling this trade books nothing again: no object line for these things (if you write one, give its id as same_as), no coin line for this coin.`;
    const expectedKeys = o.expected_keys || {};
    const vocab = content.deltaVocab;
    const req = extractorRequest(vocab, { catalog: cat.text, actions, player, expectedKeys, reply: msg.mes, guild: cat.quests.length > 0 });
    return { ...req, vocab, hash: r.text_hash, expectedKeys, state, startScene: state.scene.at, sceneRequired: !!(o.c || o.auth?.c), ids: { places: cat.places, quests: cat.quests, objects: cat.objects }, catalog: cat.text, actions, player };
}

/**
 * Arch-Paket 4 (§13.7.4): the usable lines of an extractor answer (the line parser's count, else the deltas and the
 * answered steps of the answer) and the lines it dropped.
 */
export function usableLines(p) {
    const v = p?.value;
    if (!v) return 0;
    if (Number.isInteger(p.usable)) return p.usable;
    return (Array.isArray(v.deltas) ? v.deltas.length : 0) + Object.keys(v.expected && typeof v.expected === 'object' ? v.expected : {}).length;
}
const droppedLines = (p) => (Number.isInteger(p?.dropped) ? p.dropped : (p?.rejected?.length || 0));
/**
 * Can an answer be applied? At least one usable line; or a clean report of nothing (its one line {"type":"nothing"},
 * nothing dropped). Without any usable line (empty, unreadable, nothing left of it) it cannot.
 * Arch-P5 fix (GPT-P34-06): until then an answer without any line counted as a clean empty report whenever no step asked
 * an answer line – an empty, failed or cut-off model answer and a report of nothing were the same; now only the
 * explicit line is a report of nothing, and an empty answer gets the one emergency retry (§13.7.4).
 */
export function readableAnswer(p, { negotiation = false } = {}) {
    if (!p?.value) return false;
    if (negotiation) return !!p.valid;
    return usableLines(p) > 0 || (p.nothing === true && p.valid !== false && !droppedLines(p));
}

/** The emergency contract's request (§13.7.4: person, creature, object, place, halt, dead); the full one where the
 * extractor offers none. ranOut: the first answer ran out of room before any line (runExtraction); it carries
 * extract.js's nudge for an empty previous answer ("… Do not deliberate."), as the planner's retry carries PLAN_RAN_OUT. */
function emergencyMessages(req, reply, first) {
    const {ranOut}=first;
    if (req.negotiation) {
        // Only parser diagnostics belong in the prompt. Never echo a provider exception or model output.
        const why=first.kind==='transport' ? 'No answer received.' : ranOut ? 'The answer ran out of room.' : first.error;
        return [...req.messages,{role:'user',content:'Previous reading failed: '+why+
            ' Return one short JSON object now. Copy only the shortest complete decision and its speaker verbatim from the reply. Use the same literal quote for the speaker in members. Check the whole reply for conflicting decisions and changed terms. If uncertain return {"choice":"unclear"}.'}];
    }
    try {
        return extractorRequest(req.vocab, { catalog: req.catalog, actions: req.actions, player: req.player, expectedKeys: req.expectedKeys, reply, guild: req.ids.quests.length > 0, startScene: req.startScene }, { emergency: true, ...(ranOut ? { previous: '', errors: ['ran out of room'] } : {}) })?.messages || req.messages;
    } catch {
        return req.messages;
    }
}
// Online run 19.12.2026 (BERICHT.md 5.7): every extractor call of the browser run ended at finish 'length' with all of its
// 4000 tokens spent on reasoning and no text; the emergency retry went out with the same budget and no word of it and ran
// out the same way. A retry after such an answer gets the nudge and this room (the planner's recovery, planMessage)
export const EXTRACT_RAN_OUT_TOKENS = 8000;

/**
 * Arch-Paket 4 (§13.7.4): read reply id with the extractor – one call with the full contract. An answer with at least one
 * usable line is applied; the lines it dropped mark the record partial. An answer without any (empty, unreadable, a
 * transport error) gets exactly ONE emergency retry with the shortened emergency contract, at once (before the next turn is
 * planned) and under the same guards; failing that too, the engine's standard results of the turn are booked
 * (applyExtraction without a line) and the turn goes on. No repair round, no further retry, no roll: a reply that changed
 * meanwhile (swipe, edit), a later turn or a broken fold discards the answer.
 * @returns {{changed: boolean, applied?: boolean, failed?: string, incomplete?: boolean, late?: boolean}}
 */
export async function runExtraction(chat, id, content, llm, { hud = 'closed', compactOutput = false, isCurrent = () => true, commit = null, catalogCaps = true, readGuildOnArrival = false } = {}) {
    if (!isCurrent()) return { changed: false, cancelled: true };
    // .127: a broken record stops here, before any provider request; the pending record stays untouched (a plain
    // result, no exception: the host's failure path would book extract.failed)
    const blockedAt = () => {
        const r = rec(chat[id]);
        return r?.extraction?.status === 'pending' ? foldBlock(foldChat(chat, id)) : null;
    };
    const blocked = blockedAt();
    if (blocked) return { changed: false, foldBlocked: blocked };
    const req = extractionRequest(chat, id, content, { catalogCaps });
    if (!req) return { changed: false };
    // A provider failure may be caused by a swipe, edit, or newer Engine turn.
    // Do not spend another LLM call when the original reply is no longer current.
    const source = chat[id], pending = rec(source)?.extraction;
    const offerHistory=historyKey(chat,id);
    const current = () => {
        if (!isCurrent()) return false;
        const msg = chat[id];
        const r = rec(msg);
        return historyKey(chat,id)===offerHistory && msg === source && r?.extraction === pending && activeMessage(msg) && r?.extraction?.status === 'pending' && r.text_hash === req.hash
            && hash32(msg.mes) === req.hash && !laterTurns(chat, id);
    };
    const stale = () => {
        const blocked = foldBlock(foldChat(chat,id));
        return {changed:false,...(blocked ? {foldBlocked:blocked} : laterTurns(chat,id) ? {late:true} : {})};
    };
    const calls = [];
    let ms = 0;
    // one call: {parsed} with a usable answer, else {error, retryable, kind} (kind: what the emergency retry recovers from,
    // kept as the record's recovery for the runner's observation: transport, empty, invalid)
    const read = async (messages, purpose, overrides = {}) => {
        const outgoing = compactOutput
            ? [{ ...messages[0], content: messages[0].content + '\n' + COMPACT }, ...messages.slice(1)]
            : messages;
        const response = await ask(llm, outgoing, purpose, overrides);
        calls.push(response.call);
        ms += response.ms;
        if (!response.ok && response.error !== 'no answer') return { error: response.error, retryable: !!response.retryable, kind: 'transport' };
        // Arch-P5 fix (GPT-P34-06): an empty answer is never a report (a report of nothing is its explicit line, extract.js
        // NOTHING_LINE): it has no usable line, the emergency retry's case (§13.7.4), whatever the steps ask
        // (online run 19.12.2026, BERICHT.md 5.7: one that stopped at its length limit ran out of room, ranOut)
        if (!response.content?.trim())
            return { error: 'no JSON text in extractor response', retryable: true, kind: 'empty', ...(response.call?.finish === 'length' ? { ranOut: true } : {}) };
        const p = req.negotiation ? parseNegotiation(req.state,content,response.content,chat[id].mes)
            : parseExtraction(response.content, req.vocab, req.ids, req.expectedKeys,
                { sceneRequired: req.sceneRequired, startScene: req.startScene, state: req.state, content, explicitArrivals: req.sceneRequired, reply: chat[id].mes });
        if (p.discardedRoot) response.call.discarded_root = p.discardedRoot;
        // Arch-P5 fix (GPT-P34-06): an answer the call stopped at its length limit may not be all of the report
        if (response.call?.finish === 'length') p.cut = true;
        if (readableAnswer(p, { negotiation: !!req.negotiation })) return { parsed: p };
        return { error: [...(p.errors || []), ...(p.issues || []).map((x) => x.why)].join('; ').slice(0, 200) || 'no usable line', retryable: true, kind: 'invalid', dropped: p.rejected || [] };
    };
    if (!current()) return stale();
    let got = await read(req.messages, 'extract');
    if (!current()) return stale();
    let emergency = false, recovery = null;
    // §13.7.4: no usable line – the one emergency retry (never after a refused or cancelled transport: the host allows no
    // automatic new request there), on a fold that is still whole
    if (!got.parsed && got.retryable) {
        const broke = blockedAt();
        if (broke) return { changed: false, foldBlocked: broke };
        emergency = true;
        recovery = got.kind;
        const first = got;
        // online run 19.12.2026 (BERICHT.md 5.7): an empty first answer that ran out of room gets the nudge and more room
        // (EXTRACT_RAN_OUT_TOKENS). A semantic rejection keeps the normal budget.
        got = await read(emergencyMessages(req, chat[id].mes, first), 'extract_emergency', first.ranOut ? { maxTokens: EXTRACT_RAN_OUT_TOKENS } : {});
        if (!current()) return stale();
        if (!got.parsed && !got.error) got.error = first.error;
        if (!got.parsed && !got.dropped?.length && first.dropped?.length) got.dropped = first.dropped;
    }

    if (!isCurrent()) return { changed: false, cancelled: true };
    const hard = calls.some(x => x.error && (x.unclassified || ['unknown','remote_unknown','cancelled','aborted'].includes(x.error_kind) || (x.error_kind === 'provider' && (x.provider_retryable === false || (x.provider_retryable !== true && x.status < 500 && ![408,429].includes(x.status))))));
    // Host serialization must call this synchronously after its final save/ownership check.
    // An await between that check and mutation would reopen the native-snapshot race.
    const apply = () => current() ? applyExtraction(chat, id, content, got.parsed || null, { hash: req.hash, readGuildOnArrival, ms, emergency, recovery, error: got.parsed ? null : got.error, invalid: got.dropped || [], hud, calls, errorKind:hard ? 'provider' : 'model' }) : stale();
    return commit ? commit(apply) : apply();
}

function parseNegotiation(state,content,text,prose) {
    const parsed=extractJsonObject(text);
    if (parsed.error) return {valid:false,errors:['Expected a single JSON object.']};
    const {value,error}=readReaction(state,content,parsed.value,prose);
    return {valid:!error,errors:error?[error]:[],value};
}

/** The steps of the player's message whose answer the reply left open (never a way: it arrives by default, Arch-P3). */
const leftOpen = (keys) => `Your last reply left open what happened to: ${keys.map((k) => `action ${k}`).join(', ')}; the engine treats it as not done.`;
/**
 * Online run 19.12.2026 (BERICHT.md 5.7): the steps a failed world reading left unbooked (failedExtraction). The reader
 * failed, not the reply (browser run msg 18: the told hunt had shown the search, and "your last reply left open" blamed
 * it); each step is named with the head of its action line, so the narrator knows which one it was.
 */
const unread = (steps) => `The world reading of the last reply failed: its ${steps.map(({ k, label }) => `action ${k}${label ? ` (${label})` : ''}`).join(', ')} ${steps.length > 1 ? 'are' : 'is'} not booked; the engine treats ${steps.length > 1 ? 'them' : 'it'} as not done.`;
/** The head of step k's action line in an outcome (its verb and object: "SEARCHES lantern mouse for a while"), or null. */
function stepLabel(outcome, k) {
    const line = (outcome?.actions || []).find((l) => String(l).startsWith(`${k}. `));
    const head = line ? String(line).split('\n')[0].replace(/^\d+\.\s*/, '').split(/[.:;]\s|\s\(/)[0].trim() : '';
    return head.length > 60 ? `${head.slice(0, 60).replace(/\s+\S*$/, '')} …` : head || null;
}

/** Kampfregie: what the fight ends of local rounds between the last told reply and reply id granted (grantSnapshot). */
// Handel Stufe 1.7 (Vertrag V5, one reader): and what local trades since then brought him (trade_local.grants, the same
// snapshot): untoldGrants reads both, one entry per object
function untoldOf(chat, id) {
    const p = lastToldIndex(chat, id);
    return untoldGrants([...untoldRounds(chat, p, id, rec, messageEvents), { local: { grants: untoldTrade(chat, p, id, rec).grants } }]);
}

/** Handel Stufe 1.7 (Vertrag V1, V4): the local trades between the last told reply and reply id (counter.js untoldTrade). */
function untoldTradeOf(chat, id) {
    return untoldTrade(chat, lastToldIndex(chat, id), id, rec);
}

/** Kampfregie: the minutes the engine booked for fights that ended in local rounds since the last told reply. */
function untoldFightMin(chat, id) {
    return untoldRounds(chat, lastToldIndex(chat, id), id, rec, messageEvents)
        .flatMap((x) => messageEvents(chat[x.index])).filter((e) => e.t === 'time.advanced' && e.d?.why === 'combat').reduce((n, e) => n + (Number(e.d.minutes) || 0), 0);
}

/** The world of reply id from an answer: replyTurnV4 with the commands of the player's message (Fachplan §4.9, E1). */
function replyWorld(chat, id, content, state, answer, { ms = null, repaired = false, invalid = [], moves = null } = {}) {
    // Fachplan Reise/Ort/Szene §4.9 (E1): the commands of the player's message, for the turn end's goals of the ways the
    // engine refused before the reply (their goal is the command's, not the resolution's)
    const player = chat.slice(0, id).findLast((m) => activeMessage(m) && m.is_user);
    const planned = rec(player)?.events?.findLast((e) => e.t === 'cmd.interpreted')?.d?.commands || [];
    // T2 (Mechanikrunde, ENT-421): the bands the engine booked with his message (his step, his approach): the reply tells them
    const booked = (rec(player)?.events || []).filter((e) => e.t === 'scene.position').map((e) => ({ id: e.d.id, band: e.d.band }));
    return replyTurnV4(state, content, answer, { msg: id, prose: chat[id].mes, ms, repaired, invalid, planned, moves, booked, untold: untoldOf(chat, id), untoldTrade: untoldTradeOf(chat, id), untoldFightMin: untoldFightMin(chat, id), chronicle: state.encounter || state.last?.outcome?.kind === 'combat' ? combatChronicle(chat.slice(0, id), messageEvents) : null });
}

/**
 * Arch-Paket 4 (§13.7.4 (4)): no usable line, also after the emergency retry. The standard results of the turn stay: the
 * world application runs with no line (default arrival, PULSE stop, travel floor, the command phase's results, exactly as
 * for an empty report), the record says failed and incomplete, and the turn goes on (nothing is blocked; the hint offers
 * "Erneut übernehmen" and the swipe). An offer's reaction (negotiation) has no standard result: the offer stands.
 */
function failedExtraction(chat, id, content, state, r, { hash, ms, error, hud, calls, errorKind, emergency, recovery, negotiation, invalid = [] }) {
    const msg = chat[id];
    const why = String(error || 'no usable line');
    // the lines the last answer had and the parser dropped are audited as refused (schema), as in an applied report
    const dropped = Array.isArray(invalid) ? invalid.length : 0;
    const extraction = { status: 'failed', incomplete: true, error_kind: errorKind, version: EXTRACTOR_VERSION, ms, repaired: false, ...(emergency ? { emergency: true } : {}), ...(recovery ? { recovery } : {}), ...(dropped ? { dropped } : {}), error: why.slice(0, 200), ...(calls.length ? { llm: calls } : {}) };
    const narration = r.narration ? { narration: r.narration } : {};
    if (negotiation) extraction.negotiation=true;
    const incomplete = incompleteOf(extraction);
    let res = null;
    if (!negotiation) {
        try {
            res = replyWorld(chat, id, content, state, { expected: {}, deltas: [] }, { ms, invalid: dropped ? invalid : [] });
        } catch (err) {
            // the engine's own error (index.js failed path): nothing of the reply is booked, the turn still goes on
            if (errorKind !== 'engine') throw err;
        }
    }
    if (!res) {
        const view = errorKind === 'engine' ? {} : display(msg, content, state, { state, incomplete }, hud);
        setRec(msg, { v: RECORD_V4, events: extractionFailedEvents(why, ms), text_hash: hash, corrections: [], extraction, ...narration, ...view });
        return { changed: true, applied: false, failed: why, incomplete: true };
    }
    // the summary of an applied report is replaced by the failure (state.last.extract_error: turn.js unreceived)
    const summary = res.events.findLastIndex((e) => e.t === 'extract.applied');
    const events = [...res.events.filter((_, i) => i !== summary), ...extractionFailedEvents(why, ms)];
    const corrections = [...res.corrections];
    const keys = state.last?.outcome?.expected_keys || {};
    const open = Object.keys(keys).filter((k) => keys[k] !== 'go' && !OPTIONAL_ANSWERS.has(keys[k]));
    if (open.length) corrections.push(unread(open.map((k) => ({ k, label: stepLabel(state.last.outcome, k) }))));
    const view = display(msg, content, state, { ...res, events, incomplete }, hud);
    setRec(msg, {
        v: RECORD_V4, events, text_hash: hash, corrections, extraction, ...narration,
        rejected: res.rejected.length ? res.rejected : undefined, system: res.system.length ? res.system : undefined,
        ...(res.end ? { end: res.end } : {}), ...view,
    });
    return { changed: true, applied: false, failed: why, incomplete: true };
}

export function applyExtraction(chat, id, content, parsed, { hash, ms = null, repaired = false, recovery = null, error = null, invalid = [], hud = 'closed', calls = [], errorKind = 'model', emergency = false, readGuildOnArrival = false } = {}) {
    const msg = chat[id];
    const r = rec(msg);
    if (!activeMessage(msg) || !r || r.extraction?.status !== 'pending' || r.text_hash !== hash || hash32(msg.mes) !== hash) return { changed: false };
    if (laterTurns(chat, id)) return { changed: false, late: true };
    const fold = foldChat(chat, id);
    // .127: checked after the extractor's answer and on the host's failure path alike: no replyTurnV4, no setRec, no
    // extract.failed replacement record from a broken fold; the reply stays pending
    const blocked = foldBlock(fold);
    if (blocked) return { changed: false, foldBlocked: blocked };
    const { state } = fold;
    const negotiation = state.encounter?.negotiation?.stage === 'offered';
    const fail = (why) => failedExtraction(chat, id, content, state, r, { hash, ms, error: why, hud, calls, errorKind, emergency, recovery, negotiation, invalid });
    if (!readableAnswer(parsed, { negotiation })) return fail(error || 'no valid answer');
    if (negotiation) {
        const reaction=parsed.value;
        const invalid=reactionError(state,content,reaction,msg.mes);
        if (invalid) return fail(invalid);
        let res;
        try {
            res=negotiationReaction(state,content,reaction);
        } catch (error) {
            if (!(error instanceof SurrenderTransferError)) throw error;
            return fail(error.message);
        }
        const labels=Object.fromEntries(Object.values(state.encounter.combatants).map(c=>[c.id,c.label || c.name]));
        const system=[reaction.choice==='counter'?'COUNTEROFFER — '+reaction.evidence+' ('+describeTerms(reaction.terms)+')':res.outcome.note,
            ...(res.outcome?.records || []).map(r=>recordLine(res.state,r,id=>labels[id] || id,content))];
        if (res.outcome?.ended) system.push('COMBAT END — '+(res.outcome.ended.reason || (res.outcome.ended.pc_dead?'Alaric defeated':'resolved')));
        const view=display(msg,content,state,{...res,system},hud);
        setRec(msg,{...r,...view,events:[...res.events,{t:'extract.applied',d:{version:EXTRACTOR_VERSION,ms,repaired,deltas:0,rejected:0}}],
            system,extraction:{status:'applied',version:EXTRACTOR_VERSION,ms,repaired,...(emergency ? { emergency: true } : {}),...(recovery ? { recovery } : {}),raw:reaction,llm:calls}});
        return {changed:true,applied:true};
    }
    const res = replyWorld(chat, id, content, state, parsed.value, { ms, repaired, invalid: parsed.rejected, moves: parsed.moves || null });
    if (readGuildOnArrival) readArrivalBoard(state, res, content);
    const corrections = [...res.corrections];
    // Nutzertest Phase 1 (N1-G-41001-T1 #8/#12, N1-B-41003 #24): a way he took asks no answer line (below); the line for the
    // next narrator named it as "not done" although its arrival was booked. Only the steps that owe an answer are named
    const goKeys = state.last?.outcome?.expected_keys || {};
    const notDone = (parsed.missing || []).filter((k) => goKeys[k] !== 'go');
    if (!parsed.complete && notDone.length) corrections.push(leftOpen(notDone));
    // §13.7.4/§13.7.5: lines the parser dropped (or an answer of the emergency contract) leave the takeover incomplete.
    // Arch-P5 fix (GPT-P34-06): so does an answer line a step asks that the answer left out, and an answer the call stopped
    // at its length limit; a clean empty report (nothing asked, nothing cut) stays complete. No further call for either.
    // A go asks no answer line (Arch-Paket 3: his ways arrive by default; failedExtraction leaves it out of leftOpen too)
    const dropped = droppedLines(parsed);
    const asked = state.last?.outcome?.expected_keys || {};
    const owed = (parsed.missing || []).filter((k) => asked[k] !== 'go');
    const missing = owed.length ? owed : null;
    const cut = parsed.cut === true;
    const partial = dropped > 0 || parsed.valid === false || emergency || !!missing || cut;
    const view = display(msg, content, state, { ...res, ...(partial ? { incomplete: { dropped, total: false, ...(missing ? { missing } : {}), ...(cut ? { cut } : {}) } } : {}) }, hud);
    setRec(msg, {
        v: RECORD_V4, events: res.events, text_hash: hash, corrections,
        extraction: { status: 'applied', version: EXTRACTOR_VERSION, ms, repaired, ...(partial ? { partial: true, dropped } : {}), ...(cut ? { cut } : {}), ...(emergency ? { emergency: true } : {}), ...(recovery ? { recovery } : {}), deltas: (parsed.value.deltas || []).length, missing: parsed.missing?.length ? parsed.missing : undefined, raw: parsed.value, ...(calls.length ? { llm: calls } : {}) },
        ...(r.narration ? { narration: r.narration } : {}),
        rejected: res.rejected.length ? res.rejected : undefined, system: res.system.length ? res.system : undefined,
        // Fachplan Reise/Ort/Szene §4.9 (E1): the turn end, the one source of the player's line, the next WHERE and the history
        ...(res.end ? { end: res.end } : {}), ...view,
    });
    return { changed: true, applied: true, ...(partial ? { partial: true } : {}) };
}

/**
 * Arch-Paket 4 (§13.7.4 (4)): "Erneut übernehmen" – the player asks to read reply id again with the full contract, through
 * the same guarded path (runExtraction, started by the host). Only an active reply whose takeover was incomplete (partial or
 * failed), unchanged since, with no later turn and a whole fold. Its record goes back to pending as a whole – no event of
 * it stays – so the new reading books the turn's standard results once (time, items, gold, arrival never twice) and rolls
 * nothing. One request per click, never a loop. Books no time of its own.
 * @returns {boolean} the reply waits for its reading again
 */
export function reopenExtraction(chat, id, content, { hud = 'closed' } = {}) {
    const msg = chat[id], r = rec(msg);
    if (!msg || !activeMessage(msg) || msg.is_user || msg.is_system || !r || r.system_answer || r.text_hash !== hash32(msg.mes) || laterTurns(chat, id)) return false;
    if (!incompleteOf(r.extraction)) return false;
    const fold = foldChat(chat, id);
    if (foldBlock(fold)) return false;
    const view = display(msg, content, fold.state, { pending: true, state: fold.state }, hud);
    setRec(msg, { v: RECORD_V4, events: [], text_hash: r.text_hash, extraction: { status: 'pending', version: EXTRACTOR_VERSION, reread: true }, ...(r.narration ? { narration: r.narration } : {}), corrections: [], ...view });
    return true;
}

/** The latest reply whose takeover "Erneut übernehmen" may read again (reopenExtraction), or -1. */
export function rereadableReply(chat) {
    const id = lastReplyIndex(chat, chat.length);
    const r = id >= 0 ? rec(chat[id]) : null;
    return r && !r.system_answer && incompleteOf(r.extraction) && r.text_hash === hash32(chat[id].mes) && !laterTurns(chat, id) ? id : -1;
}

/**
 * Patch 8.2: the latest turn's times for the status line (index.js renderDebug), from the records' telemetry only:
 * the wait for the previous extraction, the engine's own time, the planner (or interpreter), the Board generator, the
 * narrator and the extractor, each call's end where the provider reported it ("length"). Null without a V4 turn.
 */
export function perfSummary(chat) {
    const u = lastUserIndex(chat);
    const r = u >= 0 ? rec(chat[u]) : null;
    if (!r?.perf) return null;
    const reply = chat.slice(u + 1).find((m) => activeMessage(m) && !m.is_user && !m.is_system);
    const x = reply ? rec(reply) : null;
    const sec = (ms) => `${(ms / 1000).toFixed(1)} s`;
    const ends = (calls) => (calls || []).map((c) => c.finish).filter((f) => f && f !== 'stop');
    const llm = (label, part) => {
        if (!part || !Number.isFinite(part.ms)) return null;
        const odd = ends(part.llm);
        // Arch-Paket 4 (§13.7.4): an extraction that needed its one emergency retry says so, as a repaired call did
        return `${label} ${sec(part.ms)}${part.repaired ? ' (repaired)' : part.emergency ? ' (emergency retry)' : ''}${odd.length ? ` [${odd.join(', ')}]` : ''}`;
    };
    const bits = [
        Number.isFinite(r.perf.wait_ms) && r.perf.wait_ms > 0 ? `waited ${sec(r.perf.wait_ms)}` : null,
        `engine ${sec(r.perf.engine_ms)} (${r.perf.folds} folds, ${r.perf.fold_ms} ms)`,
        llm(r.plan ? 'planner' : 'interpreter', r.plan || r.interp),
        llm('board', r.board),
        llm('forge', r.forge),
        x?.narration ? `narrator ${Number.isFinite(x.narration.ms) ? sec(x.narration.ms) : '?'}${x.narration.empty ? ' (empty)' : ''}` : null,
        x?.extraction && x.extraction.status !== 'skipped' ? (llm('extractor', x.extraction) || `extractor ${x.extraction.status}`) : null,
    ];
    return bits.filter(Boolean).join(' · ');
}

/** The reply whose extraction a reload or a chat switch cut off (index.js resumes it), or -1. */
export function pendingExtraction(chat) {
    const id = lastReplyIndex(chat, chat.length);
    const r = id >= 0 ? rec(chat[id]) : null;
    if (r && r.extraction?.status === 'pending' && r.text_hash === hash32(chat[id].mes) && !laterTurns(chat, id)) return id;
    return -1;
}

// Re-render only rows whose ancestry changed. Their original prose, inputs and records remain
// available in the transcript and export, including the original system panel in the record.
export function refreshRevisionDisplay(chat, id = -1, prior = null) {
    if (campaignSupport(chat)) return []; // a refused campaign stays untouched: no revision marks, no display rewrite
    const changed = reconcileRevisions(chat, id, prior);
    for (const index of changed) {
        const msg = chat[index];
        const r = rec(msg);
        if (!activeMessage(msg)) {
            msg.extra ??= {};
            if (msg.extra.display_text && !r?.hud && !r?.panel) msg.avereth_prior_display = msg.extra.display_text;
            msg.extra.display_text = '[AVERETH · Inactive revision]\n\n' + msg.mes;
        } else {
            if (msg.extra) delete msg.extra.display_text;
            if (msg.avereth_prior_display) {
                (msg.extra ??= {}).display_text = msg.avereth_prior_display;
                delete msg.avereth_prior_display;
            } else if (r?.panel || r?.hud) showPanel(msg, r.panel, r.hud, { playerFacing: true });
        }
    }
    return changed;
}

export function onSwipedV4(chat, id) {
    const msg = chat[id], prior = msg && previousRevision(msg);
    const changed = prior && (prior.text !== msg.mes || prior.swipe !== (msg.swipe_id ?? 0));
    return refreshRevisionDisplay(chat, id, changed && id + 1 < chat.length ? prior : null);
}

// ST's built-in Translate extension can clear display_text during MESSAGE_UPDATED,
// even with translation disabled. Rebuild this view from the currently selected record.
export function restoreEditedView(chat, id, content, hud = 'closed') {
    const msg = chat[id], r = rec(msg);
    if (!msg || !r) return;
    if (isPlayerCommand(msg)) { showPlayerCommand(msg, content); return; }
    if (!activeMessage(msg)) {
        (msg.extra ??= {}).display_text = '[AVERETH · Inactive revision]\n\n' + msg.mes;
    } else if (msg.avereth_unplayed && !msg.avereth_protected_edit && content) {
        const prefix = foldChat(chat, id);
        if (!foldBlock(prefix))
            showPanel(msg, 'Edited input · pending', renderHud(prefix.state, content, hud), { playerFacing: true });
    } else if (r.panel || r.hud) showPanel(msg, r.panel, r.hud, { playerFacing: true });
}

// Native edit replaces this swipe's prose in place. Preserve its old record and attach new
// world effects only after the edited prose passes the normal extractor and save barrier.
export function onEditedV4(chat, id, content, opts = {}) {
    const msg = chat[id];
    const r = rec(msg);
    if (!msg || !r) return { changed: false };
    const hash = hash32(msg.mes);
    if (!msg.is_user && !r.extraction) {
        setRec(msg, { ...r, text_hash: hash });
        if (r.panel || r.hud) showPanel(msg, r.panel, r.hud, { playerFacing: true });
        return { changed: true, text: !!(r.panel || r.hud) };
    }
    const swipe = msg.swipe_id ?? 0;
    const bookedHash = msg.is_user ? r.input_hash : r.text_hash;
    const seen = previousRevision(msg);
    const prior = seen || { hash: bookedHash, swipe };
    const invalid = msg.is_user && inputRecordError(msg, id);
    if (invalid || msg.avereth_protected_edit) {
        const changedRows = refreshRevisionDisplay(chat, id, prior);
        if (invalid) {
            msg.avereth_protected_edit = invalid.error;
            msg.avereth_unplayed = true;
        } else {
            delete msg.avereth_protected_edit;
            delete msg.avereth_unplayed;
        }
        return { changed: true, changedRows, ...(invalid ? {refused:invalid.error} : {}) };
    }
    if (prior.hash === hash && bookedHash === hash && !msg.avereth_unplayed)
        return { changed: false };
    const archive = msg.avereth_edits ??= [];
    if (bookedHash && !archive.some(x => x.swipe === swipe && x.hash === bookedHash))
        archive.push({ swipe, hash: bookedHash, ...(seen?.hash === bookedHash ? { text: seen.text } : {}), record: r });
    const changedRows = refreshRevisionDisplay(chat, id, prior);
    const saved = archive.find(x => x.swipe === swipe && x.hash === hash && (x.text === undefined || x.text === msg.mes));
    if (r.extraction?.status === 'incomplete') {
        // An edit cannot turn an unconfirmed native generation into an extraction receipt.
        setRec(msg, { ...r, events: [], text_hash: hash });
        if (activeMessage(msg)) showPanel(msg, r.panel, r.hud, { playerFacing: true });
    } else if (saved) {
        if (msg.avereth_unplayed && msg.extra) {
            if (msg.avereth_edit_display) msg.extra.display_text = msg.avereth_edit_display;
            else delete msg.extra.display_text;
            delete msg.avereth_edit_display;
        }
        delete msg.avereth_unplayed;
        msg.extra.avereth = saved.record; // restore the recorded build and audit unchanged
        syncSwipe(msg);
        if (activeMessage(msg)) showPanel(msg, saved.record.panel, saved.record.hud, { playerFacing: true });
    } else if (msg.is_user) {
        if (!msg.avereth_unplayed && msg.extra?.display_text) msg.avereth_edit_display = msg.extra.display_text;
        msg.avereth_unplayed = true;
        restoreEditedView(chat,id,content,opts.hud);
    } else if (content && activeMessage(msg)) {
        processReplyAny(chat, id, content, opts);
    } else {
        // An edit inside an archived branch may become active much later upon a swipe back.
        // Keep this text unread until its ancestors are selected and the normal world job can run.
        const status = msg.mes.trim() ? 'pending' : 'skipped';
        setRec(msg, { v: RECORD_V4, text_hash: hash, events: [], extraction: {status,version:EXTRACTOR_VERSION} });
    }
    rememberRevision(msg);
    return { changed: true, text: true, changedRows };
}
