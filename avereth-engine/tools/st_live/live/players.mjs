// The players of a run (docs/LIVE_RUNNER.md §6). A player is {name, describe(), decide(view, turn)}: it gets the
// screen as a player sees it (driver.mjs view(): the chat's visible text, the HUD under the newest reply, the notices),
// the guide and its own notes, and answers one decision:
//   {message, milestone, intent, stop, stop_reason, observations}
// It never gets the engine's state, events or records (those are for the evaluation, evaluator.mjs).
//   - llm: a language model plays by the guide's milestones, in its own words and tactics (an OpenAI-compatible
//     endpoint called from here, not through SillyTavern: its calls are kept apart from the game's, in player.jsonl);
//   - scripted: fixed steps from the guide (reproducible comparison runs; the selftest).
// Mechanikrunde N10 B (ENT-426): the screen also lists the HUD's controls with their keys (hud.mjs), and a decision may
// name HUD steps ("hud") instead of or with its message; the driver performs them in the page (driver.mjs act).
import fs from 'node:fs';
import path from 'node:path';
import { clip, LIVE } from './lib.mjs';
import { hudText, parseStep, HUD_HOWTO } from './hud.mjs';

export const DECISION_KEYS = ['message', 'hud', 'milestone', 'intent', 'stop', 'stop_reason', 'observations'];
export const MAX_HUD_STEPS = 8;

/** The decision in a model's answer: the first JSON object (fences and text around it allowed), checked. */
/**
 * HUD-04: the words of a player's turn in an answer whose JSON is missing or broken ("I keep downwind … Wolf G.\n\n\"intent\":…"):
 * the text before the first JSON fragment ({, a quoted key, a fence), one short turn of plain words; null otherwise.
 */
export function salvagedMessage(text) {
    const s = String(text ?? '').replace(/^\uFEFF/, '');
    const cut = s.search(/```|\{|"\s*[a-z_]+"\s*:/i);
    const words = (cut < 0 ? s : s.slice(0, cut)).trim();
    if (!words || words.length > LONG_MESSAGE || /^#/.test(words) || !/[a-z]{2}/i.test(words)) return null;
    return words;
}

export function parseDecision(text) {
    const s = String(text ?? '').replace(/^﻿/, '');
    const fenced = /```(?:json)?\s*([\s\S]*?)```/i.exec(s);
    const body = fenced ? fenced[1] : s;
    const start = body.indexOf('{');
    if (start < 0) return { ok: false, error: 'no JSON object in the answer' };
    let depth = 0;
    let quote = false;
    let end = -1;
    for (let i = start; i < body.length; i++) {
        const ch = body[i];
        if (quote) { if (ch === '\\') i += 1; else if (ch === '"') quote = false; continue; }
        if (ch === '"') quote = true;
        else if (ch === '{') depth += 1;
        else if (ch === '}') { depth -= 1; if (depth === 0) { end = i; break; } }
    }
    if (end < 0) return { ok: false, error: 'the JSON object is not closed' };
    let d;
    try { d = JSON.parse(body.slice(start, end + 1)); } catch (e) { return { ok: false, error: `not valid JSON: ${e.message}` }; }
    const errors = [];
    const stop = d.stop === true;
    // N10 B: HUD steps, each a key the screen lists (a value after "=" for a choice or a field)
    const hud = d.hud == null || (Array.isArray(d.hud) && !d.hud.length) ? null : d.hud;
    if (hud && (!Array.isArray(hud) || hud.length > MAX_HUD_STEPS || hud.some((x) => !parseStep(x))))
        errors.push(`"hud" must be a list of at most ${MAX_HUD_STEPS} control keys from the screen (strings, "key" or "key=value")`);
    if (!stop && !hud && (typeof d.message !== 'string' || !d.message.trim())) errors.push('"message" must be the player\'s next message (a non-empty string) unless "stop" is true or "hud" names controls');
    if (stop && (typeof d.stop_reason !== 'string' || !d.stop_reason.trim())) errors.push('"stop_reason" must say why you stop');
    if (d.milestone != null && typeof d.milestone !== 'string') errors.push('"milestone" must be a milestone id');
    if (errors.length) return { ok: false, error: errors.join('; ') };
    return {
        ok: true,
        decision: {
            message: typeof d.message === 'string' ? d.message.trim() : '',
            ...(hud && !stop ? { hud: hud.map((x) => String(x).trim()) } : {}),
            milestone: d.milestone || null, intent: typeof d.intent === 'string' ? d.intent : null,
            stop, stop_reason: stop ? d.stop_reason.trim() : null, observations: typeof d.observations === 'string' ? d.observations : null,
        },
    };
}

/**
 * The screen as text for the player: one block per message, the newest at the bottom, then the newest HUD on screen
 * (driver.mjs view: its character and world panels, once, not repeated with every message), then the notices.
 */
export function screenText(view, { maxChars = 4000, hudChars = 3000 } = {}) {
    const who = (m) => (m.user ? 'YOU' : m.system ? `SYSTEM${m.name ? ` (${m.name})` : ''}` : `NARRATOR${m.name ? ` (${m.name})` : ''}`);
    const parts = view.messages.flatMap((m) => [
        ...(m.engine ? [`[ENGINE RESULT]\n${clip(m.engine, maxChars)}`] : []),
        ...((m.text || !m.engine) ? [`[${who(m)}]\n${clip(m.text, maxChars) || '(no text)'}`] : []),
    ]);
    // Patch 8.4.2: a HUD older than the System answer below it is said to be so (that answer is the newer state)
    if (view.hud) parts.push(`${view.hudStale ? '[YOUR CHARACTER AND THE WORLD — the HUD of an EARLIER reply, NOT updated since: the System answer above is newer and what it says counts]' : '[YOUR CHARACTER AND THE WORLD — the HUD under the newest reply]'}\n${clip(view.hud, hudChars)}`);
    // P6: the status bar over the input (always on screen: level, HP, MP, STA, XP, coin, place, time)
    if (view.statusBar) parts.push(`[STATUS BAR — always on screen over the input]\n${clip(view.statusBar, 800)}`);
    // N10 B (P6): the tab he opened, as it shows (his character's HP, MP, STA and stats are in "Charakter")
    if (view.hudPane) parts.push(`[OPEN TAB — ${view.hudPane.name || 'tab'}]\n${clip(view.hudPane.text, hudChars)}`);
    // HUD-02: what his last HUD steps did when they sent nothing
    if (view.lookNote) parts.push(`[YOUR LAST HUD STEPS]\n${clip(view.lookNote, 400)}`);
    if (view.toasts?.length) parts.push(`[NOTICES ON SCREEN]\n${view.toasts.map((t) => `- (${t.kind}) ${clip(t.text, 400)}`).join('\n')}`);
    // N10 B: the controls he can use, with their keys, and the draft's status line
    // (the rules of their use stand here, with the controls, not in the system prompt: only when there are any)
    if (view.hudActions?.length) parts.push(`[HUD — CONTROLS YOU CAN USE (key — label)]\n${HUD_HOWTO}\n${hudText(view.hudActions)}${view.hudChip ? `\nyour HUD choice: ${clip(view.hudChip, 400)}` : ''}${view.hudStatus ? `\nstatus under the input: ${clip(view.hudStatus, 300)}` : ''}`);
    return parts.join('\n\n');
}

// Patch 8.4.1 (live 22.10.2026 05:43: the player's messages grew from 98 to almost 1,000 characters of story, his notes
// to 1,000 per turn, and his prompt from 1.6k to 6.9k tokens): the player is the player character, not the narrator
export const PLAYER_ROLE = [
    'Your entire response is one JSON object. Only the value of "message" is sent to the game. Examples below illustrate that value.',
    'YOUR MESSAGE to the game says only:',
    '- what {name} does now, concretely: I cast Flame Lance at the closest skeleton.',
    '- what {name} says to someone: "I\'m looking for a dungeon contract suitable for a novice mage. What do you have available?"',
    '- several actions only where they belong together: I examine the doorway for traps. If I find nothing suspicious, I carefully open it.',
    '- a System command, when a game mechanic needs one (below).',
    'It never holds: inner thoughts, reflections or feelings; descriptions of the place, the mood or the scene; what an action does or will do; what other characters say, do or decide; things, skills or successes the screen has not confirmed; out-of-character requests to the narrator.',
    'Say what you try. Whether it works and what follows is for the game to decide.',
    'Write in English, in the first person. If an action fails, read the reason and fix the missing condition; rephrase only when the action itself was misunderstood. Never ask for a new reply.',
    'LENGTH: usually one short sentence or one short line of speech. Longer only when a combined action or a conversation needs it. Never a paragraph of story.',
    'Not like this: I steady my breathing, remembering everything that brought me here. My fingers tighten around my staff as I consider the danger ahead…',
].join('\n');
export const PLAYER_COMMANDS = [
    'SYSTEM COMMANDS are real game mechanics. A command is a message of its own: only the command, nothing else in it.',
    '- Free Stat Points are spent only with #assign (several stats at once: #assign WIL 2 INT 2 VIT 1); a PAYMENT CARD (tip, gift, debt; NOT PAID) only with #pay <its id>, if you want exactly it. Words change neither. Check the System answer or HUD afterwards.',
    '- When unsure of possessions, equipment, values, contracts or skills: #bag, #equipment, #status, #quests, #quest <title>, #skills, #skill <name>. #audit explains recorded changes; #help lists commands.',
    '- Use panels when they help, not before every small step. Use confirmed possessions; a combined purchase and use must be conditional on the purchase succeeding.',
].join('\n');

export const PLAYER_MECHANICS = [
    'AVERETH PLAYING CONVENTIONS — choose your own adventures and natural wording:',
    '- The newest System result, including ENGINE RESULT, is authoritative for actions, location, money, inventory, quests and growth. An older HUD does not override it. Narration suggests opportunities; it cannot confirm purchase, reward, arrival or unlock against that result. If unclear, inspect a relevant panel once.',
    '- State what you do now, naming the intended destination, person, item or current combat target clearly. A city is not its Guild hall or shop. Reach the required place; travel and a related interaction on arrival may share one message, conditional on arrival.',
    '- Trade with a present, identified merchant: name goods and quantities, then accept the confirmed offer and total price you can afford. Sell only held surplus. "No open offer" means obtain an offer, not assert payment. Perform each new purchase explicitly; earlier consent is not permanent. Check recorded purchases and equipping before relying on them.',
    '- To recover overnight, obtain lodging if required, then actually sleep until morning. Looking for a bed or saying you wake at dawn does not perform sleep. Check time and HP/MP if the result is doubtful.',
    '- Choose Guild contracts from the engine board or quest panel. For count hunts, use the recorded count/READY, then turn in at a Guild hall; narrated extra proof is not a new condition. Check skills and development offers before buying training; improving a known skill differs from learning a new one.',
    '- After fixing a missing prerequisite, explicitly perform the previously refused action again. Guild registration does not automatically accept a contract; verify that it is ACTIVE before travelling for it.',
    '- Allowed, pending, conditional or announced actions are not completed actions. When travel narration conflicts with the System, use the confirmed current location.',
    '- After a refusal, address its stated cause: place, presence, offer, price, ownership, target or timing. If the same cause persists without changed conditions, check once or try another sensible opportunity. Record contradictions in observations and continue when possible; three failed attempts at one optional purchase are not a campaign blocker.',
].join('\n');

const NEXT_DECISION = 'NEXT DECISION: use the newest System result; do not assume an unconfirmed success. Return decision JSON, with your action only in "message" (and, if you use the HUD, its keys in "hud").';

const PLAYER_SHOPPING = 'GEAR CHECK: Early and on town returns with new income/loot, sell surplus and visit a weapons/armour merchant for an upgrade offer. Buy/equip useful affordable gear; reserve recovery money. If none, note it and continue. Recheck only with substantially more money, a new merchant or confirmed stock changes.';

// Preparation is required for the three Guild profiles; decisions and actual purchases remain the player's.
function gearPreparation(guide) {
    if (!guide.openRun || !/^guild-(warrior|mage|rogue)$/.test(guide.scenario?.id || '')) return null;
    const cls = guide.scenario.baseClass;
    const shops = cls === 'Mage'
        ? 'a mage shop, staffmaker or wandmaker for a magical staff/focus, and a light armour merchant for suitable robes/light armour; visit separate shops if needed'
        : cls === 'Rogue'
            ? 'a smith or weapons merchant for light weapons compatible with your skills, and light armour; one smith may offer both, otherwise visit separate shops'
            : 'a blacksmith, weaponsmith or armourer for a compatible weapon and armour';
    return {
        prompt: `GEAR — required preparation: At a safe town/village visit with at least 100 gold, sell surplus loot and actually enter ${shops}. Check BOTH gear types against System stats/prices and skill compatibility. Buy/equip useful affordable upgrades, keeping at least 20 gold for recovery. Prepare before optional hunts, after danger/recovery; keep this goal across visits. Supplies/repairs do not replace it. Choose freely. If inaccessible or no useful affordable gear, note why and continue. Recheck only with new income/merchants/stock; never loop on unchanged refusals.`,
        reminder: `GEAR PRIORITY: Safe settlement and 100+ gold: check ${cls === 'Mage' ? 'a focus/staff seller AND light armour' : cls === 'Rogue' ? 'light weapons AND light armour' : 'a smith for weapon AND armour'} before another optional hunt; buy/equip useful affordable upgrades, keep 20 gold. Separate shops if needed. Already checked and unchanged? Continue.`,
    };
}

export function playerSystemPrompt(guide, { username, persona }) {
    const ms = guide.milestones.map((m, i) => `${i + 1}. ${m.id}: ${m.goal}${m.required === false ? ' (if it comes within reach)' : ''}`).join('\n');
    const focus = guide.focus?.length ? `\nWHAT THIS TEST LOOKS AT (watch for it):\n${guide.focus.map((f) => `- ${f}`).join('\n')}` : '';
    return [
        `You are a test player of "Avereth", a text RPG played in SillyTavern. You are ${username}, the player character: never the narrator, never the game master.`,
        'WHAT YOU KNOW: only what the screen shows you: the narrator\'s replies, the System panels, the HUD and the notices. You do not know the game\'s internals.',
        '',
        PLAYER_ROLE.replace(/\{name\}/g, username),
        '',
        PLAYER_COMMANDS,
        PLAYER_MECHANICS,
        guide.openRun && guide.shopping !== false ? (gearPreparation(guide)?.prompt || PLAYER_SHOPPING) : '',
        '',
        `THE TEST: ${guide.brief}`,
        '',
        `MILESTONES (in this order; the words, skills, targets and tactics are yours):\n${ms}`,
        focus,
        persona ? `\nYOUR STYLE THIS RUN (a player's style, never a writer's): ${persona}` : '',
        '',
        `STOP only when a real blocker makes the rest of the test meaningless: the game cannot go on, the same failure ${guide.limits.sameFailure} times in a row prevents any meaningful play despite alternatives, or ${username} is dead. Small problems (an odd reply, a misunderstanding, a detour) are no reason to stop: work around them and note them. When the last milestone is done, stop with stop_reason "done".`,
        '',
        'DECIDE QUICKLY: read the newest message and the HUD, take the next step toward your milestone, answer. Do not plan far ahead or weigh many options.',
        'Example only: choose your own action and current milestone. Notes: intent is one sentence; observations are new oddities or contradictions, at most two short sentences; "" when nothing new; no thoughts, no repetition.',
        // the example's milestone: the guide's own (exampleMilestone), else the historical one every other guide keeps
        `{"message":"I offer the merchant two wolf pelts and ask his price.","milestone":"${guide.exampleMilestone || 'open_run_level'}","intent":"Sell surplus loot","stop":false,"stop_reason":null,"observations":""}`,
    ].filter((x) => x !== '').join('\n');
}

// ------------------------------------------------------------------------------------------- the user-oriented player
// Nutzertest 11.12.2026 (§4): a guide with "profile" plays as the user plays (player_profiles/<id>.json: his style, his
// habits, how he takes setbacks, neutral examples from his own tests). The player knows only the screen, the public
// commands, his own play and the profile: none of the conventions above (PLAYER_MECHANICS, the gear and shopping goals,
// the guide's focus) reach his prompt, nothing of the engine's weaknesses, and no fee, price, place or quest solution
// the screen has not shown. The HUD is his to use or not (no quota). The first words stay those of every test player,
// so the meter and the queue know his calls ("You are a test player of \"Avereth\"").
export const PLAYER_PROFILES = path.join(LIVE, 'player_profiles');

/** A player profile by id (player_profiles/<id>.json) or path, checked. */
export function loadPlayerProfile(ref, dir = PLAYER_PROFILES) {
    const file = fs.existsSync(ref) && fs.statSync(ref).isFile() ? ref : path.join(dir, `${ref}.json`);
    if (!fs.existsSync(file)) throw new Error(`no player profile "${ref}"`);
    const p = JSON.parse(fs.readFileSync(file, 'utf8'));
    const errors = [];
    if (!p.id) errors.push('id missing');
    for (const k of ['style', 'habits', 'setbacks']) if (!Array.isArray(p[k]) || !p[k].length || p[k].some((x) => typeof x !== 'string')) errors.push(`${k} must be a list of sentences`);
    if (!Array.isArray(p.examples) || p.examples.some((x) => !x.situation || typeof x.message !== 'string')) errors.push('examples must be {situation, message}');
    if (errors.length) throw new Error(`player profile ${ref}: ${errors.join('; ')}`);
    return { ...p, file: path.resolve(file), maxChars: Number.isInteger(p.maxChars) ? p.maxChars : 220 };
}

const PROFILE_NEXT = 'NEXT: your next input. Answer with the JSON object: your typed words only in "message", the controls you press only in "hud".';

export function profileSystemPrompt(guide, profile, { username, persona }) {
    const ms = guide.milestones.map((m, i) => `${i + 1}. ${m.id}: ${m.goal}`).join('\n');
    const ex = profile.examples.map((x) => `- ${x.situation} → ${x.message ? x.message : '(no words)'}${x.note ? ` [${x.note}]` : ''}`).join('\n');
    return [
        `You are a test player of "Avereth", a text RPG played in SillyTavern: a human player at the keyboard. You are ${username}, the player character, never the narrator.`,
        'WHAT YOU KNOW: only what the screen shows you (the narrator, the System answers, the HUD, the notices), the game commands below, and what you yourself saw earlier in this game. Nothing else: no prices, fees, places, people, quest solutions or enemies before the screen shows them.',
        '',
        'HOW YOU WRITE:',
        ...profile.style.map((x) => `- ${x}`),
        '',
        'HOW YOU PLAY:',
        ...profile.habits.map((x) => `- ${x}`),
        '',
        'WHEN SOMETHING GOES WRONG:',
        ...profile.setbacks.map((x) => `- ${x}`),
        '',
        profile.commands || '',
        '',
        `EXAMPLES OF YOUR INPUTS (situation → what you typed; <...> stands for what the screen showed you at that moment; never copy a word the screen has not shown):\n${ex}`,
        '',
        `THIS GAME: ${guide.brief}`,
        `STAGES (in this order): \n${ms}`,
        persona ? `\nYOUR CHARACTER THIS GAME: ${persona}` : '',
        '',
        `Stop only when the game cannot go on, the same failure ${guide.limits.sameFailure} times in a row leaves you nothing sensible to do, or ${username} is dead. When the last stage is done, stop with stop_reason "done".`,
        '',
        'Your whole answer is one JSON object; only "message" is typed into the game, "hud" lists the controls you press (keys exactly as the screen lists them). intent: a few words; observations: anything odd you noticed, one short sentence, "" if nothing.',
        `{"message":"*i look for a smith*","milestone":"${guide.exampleMilestone || guide.milestones.at(-1).id}","intent":"sell loot","stop":false,"stop_reason":null,"observations":""}`,
        // Nutzertest Phase 1 (N1-G-41001-T1 #7 "*i press accept on the ring contract*" with the board's accept control on
        // screen): pressing a control is its key in "hud"; words that say a press press nothing
        'Pressing a control: put its key, exactly as the screen lists it, into "hud" (words are optional); writing that you press something presses nothing.',
        `{"message":"","hud":["<key of the control as the screen lists it>"],"milestone":"${guide.exampleMilestone || guide.milestones.at(-1).id}","intent":"take the job","stop":false,"stop_reason":null,"observations":""}`,
    ].filter((x) => x !== '').join('\n');
}

/** His notes: the last turns in short, the earlier ones only as the milestones they worked on and when. */
export function notesText(notes, { recent = 6 } = {}) {
    if (!notes.length) return '(none yet)';
    const old = notes.slice(0, Math.max(0, notes.length - recent));
    const spans = [];
    for (const n of old) {
        const last = spans.at(-1);
        if (last && last.milestone === (n.milestone || '?')) last.to = n.turn; else spans.push({ milestone: n.milestone || '?', from: n.turn, to: n.turn });
    }
    const earlier = spans.length ? `earlier: ${spans.map((x) => `${x.milestone} (turn${x.from === x.to ? ` ${x.from}` : `s ${x.from}–${x.to}`})`).join(', ')}\n` : '';
    return earlier + notes.slice(-recent).map((n) => `${n.turn}. you wrote: ${JSON.stringify(clip(n.message, 160))} — ${n.milestone || '?'}: ${clip(n.intent || '', 120)}${n.observations ? ` — noted: ${clip(n.observations, 160)}` : ''}`).join('\n');
}

export function playerTurnPrompt(view, notes, { turn, maxTurns, recent = 6, shoppingReminder = null, milestoneReminder = null, next = NEXT_DECISION } = {}) {
    return `TURN ${turn} of at most ${maxTurns}.\n\nYOUR NOTES SO FAR:\n${notesText(notes, { recent })}\n\nTHE SCREEN NOW (the newest at the bottom):\n\n${screenText(view)}\n\n${shoppingReminder ? `${shoppingReminder}\n\n` : ''}${milestoneReminder ? `${milestoneReminder}\n\n` : ''}${next}`;
}

/** The smallest prompt: the newest messages and the HUD, the milestone at hand, the last notes (after a reasoning loop). */
function shortTurnPrompt(view, notes, { turn, maxTurns, milestone, minimal = false, shoppingReminder = null, milestoneReminder = null, next = NEXT_DECISION }) {
    const newest = { ...view, messages: view.messages.slice(minimal ? -1 : -2) };
    return [
        `TURN ${turn} of at most ${maxTurns}. Answer at once with the JSON object: no deliberation.`,
        milestone ? `YOUR MILESTONE NOW: ${milestone}` : '',
        minimal ? '' : `YOUR LAST NOTES:\n${notesText(notes, { recent: 3 })}`,
        `THE SCREEN NOW:\n\n${screenText(newest, { maxChars: minimal ? 1500 : 3000, hudChars: minimal ? 1200 : 2500 })}`,
        shoppingReminder,
        milestoneReminder,
        next,
    ].filter(Boolean).join('\n\n');
}

export const LONG_MESSAGE = 600; // characters: a player's turn, not a paragraph of story (commands aside)

/**
 * The LLM player. url/model/key: an OpenAI-compatible Chat Completions endpoint. body: the request fields that steer its
 * reasoning (players.mjs playerReasoning: the profile's own for the game's endpoint and model), sent with every call.
 * record(entry) receives every call (strategy, prompt size, answer, finish, tokens, cause; never the key).
 */
export function llmPlayer({ guide, username, persona, url, model, key, temperature = 0.8, maxTokens = 3000, body = null, extraBody = null, timeoutMs = 180000, record = () => {}, fetchImpl = fetch, hud = true }) {
    const notes = [];
    // Nutzertest §4: the user-oriented player (guide.profile); without it the comparison and stress player as before
    const profile = guide.profile ? loadPlayerProfile(guide.profile) : null;
    const system = profile ? profileSystemPrompt(guide, profile, { username, persona }) : playerSystemPrompt(guide, { username, persona });
    const shoppingReminder = profile ? null : gearPreparation(guide)?.reminder || null;
    const next = profile ? PROFILE_NEXT : NEXT_DECISION;
    const longMessage = profile ? profile.maxChars : LONG_MESSAGE;
    const endpoint = `${String(url).replace(/\/+$/, '')}/chat/completions`;
    const steer = { ...(body || {}), ...(extraBody || {}) };
    async function call(messages, temp) {
        const t0 = Date.now();
        const ctl = new AbortController();
        const timer = setTimeout(() => ctl.abort(), timeoutMs);
        try {
            const res = await fetchImpl(endpoint, {
                method: 'POST', signal: ctl.signal,
                headers: { 'content-type': 'application/json', ...(key ? { authorization: `Bearer ${key}` } : {}) },
                body: JSON.stringify({ model, messages, temperature: temp, max_tokens: maxTokens, stream: false, ...steer }),
            });
            const json = await res.json().catch(() => null);
            const ms = Date.now() - t0;
            const status = res.status;
            if (!res.ok) {
                const rejected = status >= 400 && status < 500 && ![408, 429].includes(status);
                return {ok:false, ms, status, completion:rejected ? 'rejected' : 'unknown',
                    error:`HTTP ${status}${json?.error?.message ? `: ${clip(json.error.message, 200)}` : ''}`};
            }
            const choice = json?.choices?.[0];
            const finish = choice?.finish_reason;
            if (!finish || finish === 'error')
                return {ok:false, ms, status, finish, completion:'unknown', error:`HTTP ${status}: no terminal player response`};
            const m = choice.message || {};
            return {ok:true, ms, status, completion:'finished', content:typeof m.content === 'string' ? m.content : '',
                reasoning:m.reasoning_content || m.reasoning || null, finish, usage:json.usage ?? null, model:json.model ?? model};
        } catch (e) {
            return {ok:false, ms:Date.now() - t0, completion:'unknown',
                error:String(e?.name === 'AbortError' || ctl.signal.aborted ? 'timeout' : e?.message || e)};
        } finally { clearTimeout(timer); }
    }
    return {
        name: 'llm',
        describe: () => ({ type: 'llm', model, endpoint: new URL(endpoint).host, temperature, maxTokens, persona, reasoning: steer, hud, ...(profile ? { profile: profile.id } : {}) }),
        notes,
        async decide(view, { turn, maxTurns, milestone: confirmedMilestone = null }) {
            const classStage = confirmedMilestone === 'class_accepted' && guide.openRun?.targetLevel;
            const milestoneReminder = classStage
                ? `CURRENT GOAL: The Engine has confirmed Level ${guide.openRun.targetLevel}. Finish immediate danger, then inspect #class and the displayed E-class offers; freely choose one or postpone. No further level grinding is needed for this stage.` : null;
            // the milestone he last said he works on (his own note), else the first: for the shorter prompts
            const at = guide.milestones.find((x) => x.id === (classStage ? confirmedMilestone : notes.at(-1)?.milestone)) || guide.milestones[0];
            const milestone = at ? `${at.id}: ${at.goal}` : null;
            const full = [{ role: 'system', content: system }, { role: 'user', content: playerTurnPrompt(view, notes, { turn, maxTurns, shoppingReminder, milestoneReminder, next }) }];
            let messages = full;
            let strategy = 'full';
            let temp = temperature;
            const causes = [];
            let lastAnswer = null;
            for (let attempt = 0; attempt < 3; attempt++) {
                const r = await call(messages, temp);
                lastAnswer = r.ok ? r.content : null;
                // the reasoning took the whole budget and left no answer: the same request again would do the same
                const exhausted = r.ok && r.finish === 'length' && !String(r.content || '').trim();
                let parsed = r.ok && !exhausted ? parseDecision(r.content) : { ok: false, error: r.ok ? 'the reasoning used the whole token budget and left no answer (finish_reason length)' : r.error };
                // a story instead of a player's turn: once, asked for the turn only
                const long = parsed.ok && !parsed.decision.stop && !/^\s*#/.test(parsed.decision.message) && parsed.decision.message.length > longMessage;
                const cause = exhausted ? 'reasoning_exhausted' : !r.ok ? (r.completion === 'unknown' ? 'remote_unknown' : 'provider_rejected') : !parsed.ok ? 'invalid_json' : long ? 'long_message' : null;
                record({ turn, attempt, strategy, ms: r.ms, ok: r.ok, status:r.status, completion:r.completion, model: r.model, finish: r.finish, usage: r.usage, prompt_chars: messages.reduce((a, m) => a + m.content.length, 0), answer: r.content ?? null, reasoning_chars: r.reasoning ? r.reasoning.length : 0, cause, error: parsed.ok ? null : parsed.error, decision: parsed.ok ? parsed.decision : null });
                if (cause) causes.push(cause);
                if (parsed.ok && (!long || strategy === 'shorten' || attempt === 2)) {
                    notes.push({ turn, ...parsed.decision });
                    return parsed.decision;
                }
                if (long) {
                    strategy = 'shorten';
                    messages = [...full, { role: 'assistant', content: r.content }, { role: 'user', content: profile ? `Your message is ${parsed.decision.message.length} characters. You type short: one thing, usually under 15 words. Answer with the JSON object again.` : `Your message is ${parsed.decision.message.length} characters of story, not a player's turn. Write only what ${username} does or says now, usually one short sentence, and answer with the JSON object again.` }];
                    continue;
                }
                if (exhausted) {
                    // a smaller prompt and a cooler temperature, then the smallest one
                    strategy = attempt === 0 ? 'short' : 'minimal';
                    temp = Math.min(temperature, attempt === 0 ? 0.4 : 0.2);
                    messages = [{ role: 'system', content: system }, { role: 'user', content: shortTurnPrompt(view, notes, { turn, maxTurns, milestone, minimal: strategy === 'minimal', shoppingReminder, milestoneReminder, next }) }];
                    continue;
                }
                if (!r.ok) {
                    const why = r.completion === 'unknown' ? 'remote completion unknown' : 'provider rejected the request';
                    return {message:'', stop:true, harness:true, causes,
                        stop_reason:`player failure: ${why} (${r.error}). No retry sent.`};
                }
                strategy = 'repair';
                messages = [...full, ...(r.content ? [{ role: 'assistant', content: r.content }] : []), { role: 'user', content: `That answer could not be used: ${parsed.error}. Answer again with only the JSON object.` }];
            }
            // Mechanik-Naturtest HUD-04 (M3-W-32041 turn 43: three answers "I keep to the wind's advantage and open the fight on the
            // unaware Wolf G …", the JSON frame lost or broken each time, and a 42-turn campaign ended as a harness failure): after
            // three invalid answers, the words of his turn in the last one (the text before any JSON fragment, one short player's
            // turn) are what he sends, marked as salvaged; nothing else of the decision (no HUD step, no stop) is guessed
            const words = causes.length === 3 && causes.every((c) => c === 'invalid_json') ? salvagedMessage(lastAnswer) : null;
            if (words) {
                const decision = { message: words, milestone: null, intent: null, stop: false, stop_reason: null, observations: null, salvaged: true };
                record({ turn, attempt: 3, strategy: 'salvage', ok: true, cause: null, answer: lastAnswer, decision });
                notes.push({ turn, ...decision });
                return decision;
            }
            const why = causes.every((c) => c === 'reasoning_exhausted')
                ? `the model spent its whole budget (${maxTokens} tokens) on reasoning in all 3 attempts (finish_reason length, no answer), also with the shorter prompts`
                : `no usable decision after 3 attempts (${causes.join(', ')})`;
            return { message: '', milestone: null, intent: null, stop: true, stop_reason: `player failure: ${why}`, observations: null, harness: true, causes };
        },
    };
}

// ------------------------------------------------------------------------------------------------ reasoning settings
// the request fields that steer a model's reasoning, as SillyTavern's custom source sends them from the profile
// (custom_include_body, and the preset's reasoning_effort); nothing else of the include body is taken for the player
export const REASONING_KEYS = ['reasoning_effort', 'clear_thinking', 'thinking', 'enable_thinking', 'reasoning', 'include_reasoning', 'chat_template_kwargs'];

/** A YAML include body as SillyTavern keeps it ("key: value" lines, one level of nesting), as an object. */
export function parseIncludeBody(text) {
    const out = {};
    let parent = null;
    const value = (v) => {
        const t = v.trim();
        if (/^(true|false)$/i.test(t)) return t.toLowerCase() === 'true';
        if (/^null$/i.test(t) || t === '~') return null;
        if (/^-?\d+(\.\d+)?$/.test(t)) return Number(t);
        return t.replace(/^(["'])(.*)\1$/, '$2');
    };
    for (const raw of String(text || '').split(/\r?\n/)) {
        if (!raw.trim() || raw.trim().startsWith('#')) continue;
        const m = /^(\s*)([A-Za-z0-9_.-]+)\s*:\s*(.*)$/.exec(raw);
        if (!m) continue;
        const [, indent, k, v] = m;
        if (indent.length && parent) { out[parent] = { ...(typeof out[parent] === 'object' && out[parent] ? out[parent] : {}), [k]: value(v) }; continue; }
        if (!v.trim()) { parent = k; out[k] = {}; continue; }
        parent = null;
        out[k] = value(v);
    }
    return out;
}

/**
 * The player's reasoning fields. setting: "profile" (default: the fields the game's own requests carry, taken only when
 * the player calls the game's endpoint with the game's model, where they are known to work), "none", or an object.
 * Returns {body, source, keys, note}; never a key or a header.
 */
export function playerReasoning(imp, player = {}) {
    const setting = player.reasoning ?? 'profile';
    if (setting && typeof setting === 'object') return { body: { ...setting }, source: 'config', keys: Object.keys(setting), note: 'player.reasoning in live.config.json' };
    if (setting === 'none') return { body: {}, source: 'none', keys: [], note: 'player.reasoning "none"' };
    const route = imp?.route?.runner || {};
    const same = (!player.url || player.url === route.url) && (!player.model || player.model === route.model);
    if (!same) return { body: {}, source: 'none', keys: [], note: 'the player uses another endpoint or model than the game: the profile\'s reasoning fields are not sent to it (set player.reasoning to send some)' };
    const body = {};
    const gen = imp?.generation?.reasoning_effort;
    if (imp?.source === 'custom' && gen && gen !== 'auto') body.reasoning_effort = gen;
    const include = parseIncludeBody(imp?.connection?.custom_include_body || '');
    for (const k of REASONING_KEYS) if (include[k] !== undefined) body[k] = include[k];
    const keys = Object.keys(body);
    return { body, source: keys.length ? 'profile' : 'none', keys, note: keys.length ? 'as the game\'s own requests carry them (custom_include_body and the preset\'s reasoning_effort), same endpoint and model' : 'the profile sends no reasoning fields' };
}

/**
 * The scripted player: the guide's steps in order. A step {say, until, max, milestone} says its text (a list: one after
 * the other, the last again); with `until` (a regular expression over the newest messages' visible text) it stays on
 * the step until the screen shows it, at most `max` times, then the run stops as blocked. N10 B: a step {hud: [keys],
 * say?} uses the HUD's controls (with its words, if any); a step that only opens a tab is a look at the screen.
 */
export function scriptedPlayer({ steps }) {
    let i = 0;
    let n = 0;
    const notes = [];
    const lastText = (view) => view.messages.filter((m) => !m.user).slice(-3).map((m) => m.text).join('\n');
    return {
        name: 'scripted',
        describe: () => ({ type: 'scripted', steps: steps.length }),
        notes,
        async decide(view, { turn }) {
            while (i < steps.length) {
                const st = steps[i];
                if (n > 0 && (!st.until || new RegExp(st.until, 'i').test(lastText(view)))) { i += 1; n = 0; continue; }
                if (n >= (st.until ? st.max ?? 6 : 1)) return { message: '', milestone: st.milestone || null, intent: null, stop: true, stop_reason: `blocked: step ${i + 1} (${st.milestone || 'no milestone'}) did not reach /${st.until}/ in ${n} tries`, observations: null };
                const says = Array.isArray(st.say) ? st.say : [st.say];
                const message = says[Math.min(n, says.length - 1)] ?? '';
                n += 1;
                // N10 B: "~prefix" names the first open control on the screen whose key starts with it (a destination, a
                // payment card: keys the page makes), "~prefix=value" with its value; a step without such a control stays as written
                const pick = (k) => {
                    if (!k.startsWith('~')) return k;
                    const [want, value] = k.slice(1).split(/=(.*)/s);
                    const hit = (view.hudActions || []).find((a) => a.key.startsWith(want) && !a.closed);
                    return `${hit ? hit.key : want}${value !== undefined ? `=${value}` : ''}`;
                };
                const d = { message, ...(st.hud?.length ? { hud: st.hud.map(pick) } : {}), milestone: st.milestone || null, intent: st.intent || null, stop: false, stop_reason: null, observations: null };
                notes.push({ turn, ...d });
                return d;
            }
            return { message: '', milestone: null, intent: null, stop: true, stop_reason: 'done', observations: null };
        },
    };
}
