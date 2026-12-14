import { knownHandle, visibleHere } from './ui/model/visibility.js';
import { allyAssets, decisionOf } from './v4/surrender.js';
import { restoreOf, restoreEffect, rankRefusal, freeObjectId, gearProfile, wornPiece, pieceObject, pieceReturn } from './v4/items.js';
import { claim, payClaim, workAgreement, vestQuest, vestOnLeave, questEntitlement, questFee, heldOf, openOf } from './party_rewards.js';
import { deriveCharacter, fullMana } from './derived.js';
import { hash32, normText } from './util.js';
import { regardTurn, ownConcern } from './knowledge.js';
import { goldEvidence, numberRuns } from './economy.js';
import { narratedEvent } from './v4/narration_evidence.js';
import { findQuote, moneyLiteral, sentenceOf, speechPassages, SPEECH_TAG } from './v4/finance_evidence.js';

export function tacticalChange(kind,target=null) {
    if (kind==='watch' || kind==='rest') return {watch:kind==='watch'};
    if (kind==='front' || kind==='rear') return {formation:kind};
    return {priority:{kind,target:target || null}};
}

export const membersOf = s => Object.values(s.party?.members || {});
export const following = s => membersOf(s).filter(m => m.mode === 'follow' && s.scene.present.includes(m.who) && s.entities[m.who]?.status !== 'dead');
export const fighters = s => following(s).filter(m => m.combat && s.entities[m.who].sheet);
export const agreementsOf = s => Object.values(s.party?.agreements || {});
export const claimsOf = s => Object.values(s.party?.claims || {});
/**
 * The situation an invitation of this person is answered in (party.agreement.situation): an identical invitation in the
 * same situation after a decline is not asked again (party_actions.js, sameInvitationSituation).
 * .281 Etappe 11 (C-3, Fachplan C §4.9 step 3.2; ENT-146, ENT-98, GPT-C-05): the person's own relevant change – a shown
 * change of mind about him (knowledge.js regardTurn: a note that overcame its opposite) and their own concern as it
 * stands (ownConcern). A further fight, a new note beside the old ones, a repeated note or a count (fights at his side,
 * days, shares) is none of these and unlocks nothing.
 * .281 Gegenreview 2 (ENT-146, ENT-136, Fachplan C §4.9; user decision S9): only what is relevant to this invitation:
 * the person's status (as their record has it), the shared ventures with them (an active contract they gave him or
 * worked at his side, by the contract's typed giver, party_work and standard_workers; another contract of his is no
 * venture of theirs), the terms he proposes and their own change. Where it is asked (a room, a place: until here
 * scene.at), their level and his contracts without them are no longer part of it: until here the next room, a level-up
 * or any new contract asked the declined invitation again.
 */
export function invitationSituation(s, who, proposal = null) {
    const person = s.entities[who];
    const goals = Object.values(s.quests || {}).filter((q) => q.status === 'active' && sharedVenture(q, who)).map((q) => q.id).sort();
    return situationKey(person?.status, goals, proposal ? [proposal.quest, proposal.amount, proposal.share, proposal.due, proposal.goods] : null, ownChange(s, who));
}
// a contract that is a venture of his with this person: they gave it to him, or worked it at his side
const sharedVenture = (q, who) => q.giver === who || (q.standard_workers || []).includes(who) || Object.values(q.party_work || {}).some((m) => (m || []).includes(who));
const ownChange = (s, who) => {
    const turned = regardTurn(s, who), concern = ownConcern(s, who);
    return turned || concern ? { turned, concern: concern ? normText(concern.o) : null } : null;
};
// the stored form of the key (a JSON object; the keys before were JSON arrays): the same parts give the same string
const situationKey = (status, goals, terms, own) => JSON.stringify({ status: status ?? null, goals, terms: terms ? JSON.parse(JSON.stringify(terms)) : null, own });
/**
 * .281 Gegenreview 2 (no migration): is a booked situation the one an invitation is asked in now? A key of the new form
 * is compared as it is. A key booked before (.280 and Etappe 11: [place, status, level, his active contracts, the five
 * terms when he proposed some, their own change when there was one]) is read by its relevant parts in the same way, so
 * a decline booked then stays locked for the identical invitation, now also in the next room.
 */
export function sameInvitationSituation(s, who, booked, now) {
    if (booked === now) return true;
    let k;
    try { k = JSON.parse(booked); } catch { return false; }
    if (!Array.isArray(k)) return false;
    const [, status, , quests, ...rest] = k;
    const terms = rest.length >= 5 ? rest.slice(0, 5) : null;
    const own = rest.length === 1 || rest.length === 6 ? rest.at(-1) : null;
    const goals = (Array.isArray(quests) ? quests : []).filter((id) => s.quests?.[id] && sharedVenture(s.quests[id], who)).sort();
    return situationKey(status, goals, terms, own) === now;
}
const yes = /^(?:and\s+)?(?:yes|sure|agreed|deal|all right|okay|i accept|i agree|count me in|i(?:'ll| will) (?:come|join|help|go with))\b/i;
const no = /\b(?:no deal|no thanks|i (?:refuse|decline|won't|will not|cannot|can't)|not (?:coming|going|joining)|instead|but only|on condition)\b/i;
const qualified = /\b(?:unless|if|except|provided that|instead|on condition|only if)\b/i;
const negated = /\b(?:not|never|no deal|cannot|\w+n['’]t|refuse|decline|reject)\b/i;
const together = /\b(?:together|join|team up|come with|go with|travel with|fight with|help (?:me|you)|two of us|with (?:me|you)|half each|split|share|partner|companion)\b/i;
const escapedName = name => String(name || '').replace(/[.*+?^${}()|[\]\\]/g,'\\$&');
// .279 (K2.3): the narrator calls a person by their given name as well ("Dole said" for Dole Merrow); that word names
// them when no one else here bears it
const nameOf = (s, id) => {
    const full = String(s.entities[id]?.name || '').trim();
    const given = full.split(/\s+/)[0];
    const own = given && given !== full && given.length > 2
        && !s.scene.present.some((x) => x !== id && String(s.entities[x]?.name || '').split(/\s+/)[0].toLowerCase() === given.toLowerCase());
    return full ? (own ? `(?:${escapedName(full)}|${escapedName(given)})` : escapedName(full)) : '';
};
// .281 (GPT-280-07, Fable .279 W3): ONE reading of the share words of a text for every caller: his offer and its
// acceptance (partyDecision, termsFrom, unchangedAnswer), the invitation (invitationShare, party_actions.js) and the
// ordinary equal share and the terms of a proposal (ordinaryEqualSplit, hasPartyTerms, runtime.js). The words are the
// ones of .279/.280, gathered here, not extended; "50:50" is fifty-fifty in digits (the pattern of the odd shares always
// left it out as the equal share). Every match of a clause counts, not only its first one, and a chance, odds or a bet
// leaves out only the match it stands next to, never the rest of its clause (until .280 "The odds are good so I offer
// you 60% of the reward" and "I'm 100 percent with you and want it sixty-forty" named no share at all).
const WORD_TENS = '(?:ten|twenty|thirty|forty|fifty|sixty|seventy|eighty|ninety)';
const FIFTY_FIFTY = 'fifty.fifty|50\\s*[:/]\\s*50';
const SHARE_WORDS = {
    // .279 (K2.2): the ordinary equal share, never a special term with one partner
    equal: `\\b(?:half each|${FIFTY_FIFTY}|split (?:it |the (?:pay|reward|money|take) )?(?:evenly|equally|down the middle)|equal (?:shares?|split|cut)|even (?:split|shares?)|share (?:it |everything )?(?:equally|evenly))\\b`,
    // half of a contract's payout (terms.half)
    half: `\\b(?:half each|halves|half (?:of|the)|${FIFTY_FIFTY}|split (?:it |the (?:pay|reward|money) )?(?:evenly|equally)|equal shares)\\b`,
    // .279 (User22 R3, K2.1): a share the engine cannot book (60:40, sixty-forty, 70 percent, two-thirds, a third): never
    // stored or paid as anything else (until .278 a correctly attributed 60:40 was paid out as the ordinary equal share)
    odd: [
        // a pair of numbers, never fifty-fifty and never a time of day ("at 10:30", "10:30 am")
        '(?<!\\b(?:at|by|until|till|from)\\s)\\b(?!50\\s*[:/]\\s*50\\b)\\d{1,3}\\s*[:/]\\s*\\d{1,3}\\b(?!\\s*(?:am|pm|a\\.m|p\\.m|o.clock|hours?)\\b)',
        `\\b(?!fifty[\\s-]fifty\\b)${WORD_TENS}[\\s-]${WORD_TENS}\\b`,
        '\\b\\d{1,3}\\s*(?:%|percent\\b|per cent\\b)',
        `\\b${WORD_TENS}(?:[\\s-](?:one|two|three|four|five|six|seven|eight|nine))?\\s+(?:percent|per cent)\\b`,
        '\\b(?:two|three|four)[\\s-](?:thirds|quarters|fifths)\\b',
        '\\b(?:a|one)[\\s-](?:third|quarter|fifth)\\s+(?:of|share|cut)\\b',
    ].join('|'),
};
const SHARE_RE = Object.entries(SHARE_WORDS).map(([kind, words]) => [kind, new RegExp(words, 'gi')]);
// .280 (Fable F14): a percentage, a fraction or a number pair is a share only where its clause speaks of the share (the
// pay, the reward, a cut, a split, for me / for you); "I'm 100 percent with you", "a quarter of an hour", "around 6:30"
// are none. A written ratio ("sixty-forty") or a pair that cannot be a time ("60:40") is one. .281: what speaks of the
// share are these words outside the share words themselves ("Around 10:30 we split the pay equally" is the equal share)
const SHARE_CONTEXT = /\b(?:shares?|split|cut|take|takings|payout|pay|paid|reward|loot|spoils|purse|coins?|money|gold|silver|copper|proceeds|bounty|for (?:me|you|us)|to (?:me|you)|mine|yours|each|between us)\b/i;
const SHARE_CONTEXT_ALL = new RegExp(SHARE_CONTEXT.source, 'gi');
// a chance, odds or a bet ("odds are 3:1", "3:1 against us", "a 70 percent chance", "a fifty-fifty chance"): the share
// word it stands next to (no more than two words between, no word of the share nearer, its own words included: "we'd
// likely split it evenly" is the equal share) is no share
const ODDS = /\b(?:odds|chances?|against us|bet|likely)\b/gi;
const CLAUSES = /[.!?;,\n]+|\s[—–]\s/;
const RATIO_WORDS = new RegExp(`^${WORD_TENS}[\\s-]${WORD_TENS}$`, 'i');
const spans = (text, re) => [...text.matchAll(re)].map((m) => ({ text: m[0], start: m.index, end: m.index + m[0].length }));
const earlier = (a, b) => { const i = a.findIndex((x, k) => x !== b[k]); return i >= 0 && a[i] < b[i]; };
const wordsBetween = (text, a, b) => {
    const gap = a.end <= b.start ? text.slice(a.end, b.start) : b.end <= a.start ? text.slice(b.end, a.start) : '';
    return gap.trim() ? gap.trim().split(/\s+/).length : 0;
};
/**
 * The shares a text names: { odd } the first share the engine cannot book (the best-supported one: a ratio or the one
 * nearest its share words before a pair that could be a time of day), { equal } the ordinary equal share, { half } half of
 * a contract's payout (fifty-fifty is both). All empty: none.
 */
export function shareOf(text) {
    const out = { odd: null, equal: false, half: false };
    let best = null;
    String(text || '').split(CLAUSES).forEach((clause, at) => {
        const found = SHARE_RE.flatMap(([kind, re]) => spans(clause, re).map((x) => ({ ...x, kind })));
        if (!found.length) return;
        const outside = (x) => !found.some((f) => x.start < f.end && x.end > f.start);
        const odds = spans(clause, ODDS).filter(outside), context = spans(clause, SHARE_CONTEXT_ALL).filter(outside);
        const nearest = (f, marks) => Math.min(Infinity, ...marks.map((x) => wordsBetween(clause, f, x)));
        for (const f of found) {
            const chance = nearest(f, odds), share = SHARE_CONTEXT.test(f.text) ? 0 : nearest(f, context);
            if (chance <= 2 && chance < share) continue;
            if (f.kind !== 'odd') { out[f.kind] = true; continue; }
            const pair = /^(\d{1,3})\s*[:/]\s*(\d{1,3})$/.exec(f.text.trim());
            const ratio = RATIO_WORDS.test(f.text.trim()) || !!(pair && (Number(pair[1]) > 24 || pair[2].length !== 2 || Number(pair[2]) > 59));
            if (!ratio && !context.length) continue;
            // the order of preference: a ratio, then the share nearest its share words, a pair that could be a time last
            const rank = [pair && !ratio ? 1 : 0, ratio ? 0 : share, at, f.start];
            if (!best || earlier(rank, best.rank)) best = { text: f.text, rank };
        }
    });
    out.odd = best?.text ?? null;
    return out;
}
/** The share his words name that the engine cannot book (60:40, a percentage, two-thirds), or null (shareOf). */
export const unsupportedShare = (words) => shareOf(words).odd;
export const shareTalk = (odd) => `PARTY DISCUSSION — "${odd}" is a share the engine cannot book (only ordinary equal shares, half the contract's payout or a fixed fee); nothing was agreed or booked, the talk stays open and they can agree other terms`;
/**
 * .279 (GPT-279-01): the share his own words of this invitation name, whatever the planner called the step: { odd } for
 * one the engine cannot book (60:40, a percentage: talk), { equal: true } for the ordinary equal share, else null. His
 * quote of the step decides; the whole message only when the quote names no share ("Sixty-forty? No. Fifty-fifty and we
 * team up" with the quote "Fifty-fifty and we team up" is the equal share).
 */
export function invitationShare(quote, message) {
    // .282 K4 (GPT-281-E4-04): his quote is a part of his message; a share his message names after it still conditions it
    // ("Fifty-fifty and we team up, but I want 60% of the loot"): both, talk. What he named before the quote and set aside
    // with it ("Sixty-forty? No. Fifty-fifty") stays behind it, as before
    const q = String(quote || ''), m = String(message || '');
    const at = q && m ? m.toLowerCase().indexOf(q.toLowerCase()) : -1;
    if (at >= 0) {
        const after = shareOf(m.slice(at + q.length));
        const own = shareOf(q);
        if (after.odd && own.equal && !own.odd) return { odd: after.odd, mixed: true };
    }
    for (const words of [quote, message].map((w) => String(w || '')).filter(Boolean)) {
        const { odd, equal } = shareOf(words);
        if (odd && !equal) return { odd };
        if (equal && !odd) return { equal: true };
        // .280 (GPT probe after .279): both in his words: an open question of the share, talk, never the ordinary
        // invitation without terms
        if (odd && equal) return { odd, mixed: true };
    }
    return null;
}
/** Is this the ordinary equal share of a party he and this one partner would form (nothing else named)? */
export function ordinaryEqualSplit(s, words, who, quote = null) {
    const others = Object.values(s.party?.members || {}).filter((m) => m.mode !== 'left' && m.who !== who).length;
    const own = quote && shareOf(quote).equal ? String(quote) : String(words || '');
    return others === 0 && !!invitationShare(quote, words)?.equal
        && !/\b(?:payment|advance|fee|loot|proceeds|wage|copper|silver|gold|coins?)\b/i.test(own);
}

// A quote belongs to one paragraph of dialogue. A named tag or the speaker's
// own introduction establishes identity, never a name addressed in the speech.
function evidenceOf(s, who, source, words, actor, listener) {
    const at = findQuote(source, words);
    if (at.state !== 'found') return null;
    if (actor === 'pc') return source;
    const passage = speechPassages(source).find(p => p.start <= at.start && p.end >= at.end);
    if (passage) {
        // The dialogue tag can identify the addressee independently of "you".
        if (s.scene.present.some(id=>id!==listener && id!==who && s.entities[id]?.name &&
            new RegExp('\\b(?:tells?|asks?|says? to|repl(?:y|ies) to|turns? to)\\s+'+nameOf(s,id)+'\\s*[,.:]?\\s*$','i').test(passage.before))) return null;
        const speakers = s.scene.present.filter(id => {
            const name = nameOf(s, id);
            return name && (new RegExp('\\b'+name+'\\s+(?:'+SPEECH_TAG+'\\b[^.!?]*|:)\\s*$','i').test(passage.before)
                || new RegExp('^\\s*,?\\s*(?:'+name+'\\s+'+SPEECH_TAG+'|'+SPEECH_TAG+'\\s+'+name+')\\b','i').test(passage.after));
        });
        if (speakers.length) return speakers.length === 1 && speakers[0] === who ? source.slice(passage.start,passage.end) : null;
    }
    if (!passage) {
        const scope=sentenceOf(source,at.start,at.end);
        const statement=source.slice(scope.start,scope.end);
        if (new RegExp('^\\s*'+nameOf(s,who)+'\\b','i').test(statement) && narratedEvent(source,words).ok)
            return statement;
    }
    const previous = source.lastIndexOf('\n\n', at.start);
    const next = source.indexOf('\n\n', at.end);
    const paragraph = source.slice(previous < 0 ? 0 : previous + 2, next < 0 ? undefined : next);
    const outside = paragraph.replace(/"[^"]*"|“[^”]*”/g,' ');
    // A self-introduction begins the speaker's utterance ("Name’s …").
    // A possessive description of someone else's name is not an introduction.
    const introduces = name => new RegExp("(?:^|[.!?]\\s*|[\"“])(?:I am|I['’]m|(?:my )?name(?: is|['’]s)) "+escapedName(name)+'\\b','i').test(paragraph);
    const names = s.scene.present.filter(id => {
        const n = nameOf(s, id);
        return n && (new RegExp('\\b'+n+"(?:'s|’s|\\b)",'i').test(outside)
            || introduces(s.entities[id].name));
    });
    // Prefer an explicit speech tag to a name merely mentioned in narration.
    const tagged = names.filter(id => new RegExp('\\b'+nameOf(s,id)+'\\s+(?:said|says|offers?|offered|replied|asks?|agrees?|accepts?|declines?|refuses?|answers?|calls?|tells?)\\b','i').test(outside));
    const introduced = names.filter(id => introduces(s.entities[id].name));
    const owners = tagged.length ? tagged : introduced.length ? introduced : names;
    if (owners.length !== 1 || owners[0] !== who) return null;
    return passage ? source.slice(passage.start,passage.end) : paragraph;
}

function statementOf(words,quote) {
    const at=findQuote(words,quote);
    if (at.state!=='found') return '';
    const {start,end}=sentenceOf(words,at.start,at.end);
    return words.slice(start,end+(words[end]==='?'?1:0)).trim();
}

function addressedTo(s,words,expected) {
    return !s.scene.present.some(id => id!==expected && s.entities[id]?.name &&
        new RegExp('(?:^|[.!?]\\s*)'+nameOf(s,id)+'\\s*[:,]','i').test(words.trim()));
}

function targetsPerson(s,words,target,actor) {
    const name=s.entities[target]?.name;
    if (name && new RegExp('\\b'+escapedName(name)+'\\b','i').test(words)) return true;
    if (actor==='pc' && target!=='pc') return /\byou\b/i.test(words) && s.scene.present.filter(id=>id!=='pc' && s.entities[id]?.kind==='npc').length===1;
    return target==='pc' && (actor==='pc' ? /\bme\b/i : /\byou\b/i).test(words);
}

function withoutAddress(s,words) {
    const comma=words.indexOf(',');
    if (comma<0) return words;
    const label=words.slice(0,comma).trim().toLowerCase();
    return s.scene.present.some(id=>s.entities[id]?.name?.toLowerCase()===label) ? words.slice(comma+1).trim() : words;
}

function recipientOf(s,words,target,actor) {
    const names=[s.entities[target]?.name];
    if (target==='pc' && actor!=='pc' || target!=='pc' && actor==='pc' && targetsPerson(s,'you',target,actor)) names.push('you');
    const receiver=names.filter(Boolean).map(escapedName).join('|');
    return !!receiver && new RegExp('\\b(?:giv(?:e|es)|gave|hand(?:s|ed)?|pass(?:es|ed)?|pay(?:s)?|paid|to)\\s+(?:over\\s+)?(?:'+receiver+')\\b','i').test(words);
}

// A named fee is owed by the contractor to the partner. A reversed
// payment or an explicit third beneficiary cannot be encoded by these terms.
function wrongFeeRecipient(s,words,who,actor) {
    const excluded=[actor==='pc'?'me':'you',escapedName(s.entities.pc.name),
        ...s.scene.present.filter(id=>id!=='pc' && id!==who).map(id=>escapedName(s.entities[id]?.name))];
    const recipient='(?:'+excluded.filter(Boolean).join('|')+')';
    return new RegExp('\\b(?:pay|owe|for|to)\\s+'+recipient+'\\b','i').test(words);
}

function unchangedAnswer(s,content,agreement,words,statement,actor) {
    const terms=agreement.terms;
    statement=withoutAddress(s,statement);
    const restated = terms.half && shareOf(statement).half && statement.split(/[.!]/).some(part =>
        /^(?:fair enough|agreed|deal)$/i.test(part.trim()));
    if (!(yes.test(statement) || decisionOf(statement)==='accept' || restated) || statement.includes('?') ||
        words.split(/[.!?;\n]/).some(part=>decisionOf(part)==='refuse') || no.test(words) || negated.test(words) || qualified.test(words)) return false;
    const fee=terms.installment ?? (s.quests[terms.quest] ? questFee(s.quests[terms.quest],terms) : null);
    const money=goldEvidence(words);
    if (!money.complete || money.sums.some(sum=>sum.gold!==fee)) return false;
    if (/\bhalf\b/i.test(words) && !terms.half && terms.loot?.kind!=='proceeds') return false;
    // A changed fraction, an extra asset or a new obligation is a fresh offer.
    if (/\b(?:third|quarter|percent|thirds|quarters|instead|extra|additional|also give|only)\b|\d\s*[%/]/i.test(words)) return false;
    if (!terms.half && money.sums.length && wrongFeeRecipient(s,words,agreement.who,actor)) return false;
    const names=s.scene.present.filter(id=>id!=='pc' && id!==agreement.who).map(id=>escapedName(s.entities[id]?.name)).filter(Boolean);
    if (money.sums.length && names.some(name=>new RegExp('\\b'+name+'\\b','i').test(words))) return false;
    const goods=terms.loot?.goods;
    for (const clause of words.split(/[.!?;\n]/)) {
        if (!/\b(?:give|keep|owe|hand over|throw in|include|want)\b/i.test(clause)) continue;
        if (goods && clause.toLowerCase().includes(goods)) continue;
        if (fee && goldEvidence(clause).sums.length && targetsPerson(s,clause,agreement.who,actor)) continue;
        return false;
    }
    return true;
}

// Require the owner's present-tense deed, or a completed deed in narration.
// Read the entire source sentence even when X supplies only the verb or object.
function performed(s,source,c,actor,words) {
    const action={
        give:'giv(?:e|es)|gave|hand(?:s|ed)?|pass(?:es|ed)?',
        equip:'equip(?:s|ped)?|wear(?:s)?|wield(?:s|ed)?|put(?:s)? on|read(?:y|ies|ied)',
        use:'drink(?:s)?|drank|consume[sd]?|use[sd]?|take[sn]?|took|swallow(?:s|ed)?',
        pay:'pay(?:s)?|paid|give|hand|settle'
    }[c.act];
    const statement=withoutAddress(s,statementOf(words,c.quote));
    if (!statement || /[?]|\b(?:tomorrow|later|afterwards|when|once)\b/i.test(statement) ||
        qualified.test(statement) || negated.test(statement)) return '';
    const name=escapedName(s.entities[actor]?.name);
    if (actor!=='pc' && new RegExp('\\b'+name+'\\s+(?:'+action+')\\b','i').test(statement) &&
        narratedEvent(source,c.quote).ok) return statement;
    const subject=actor==='pc' ? '(?:I\\s+(?:now\\s+)?)?' : 'I\\s+(?:now\\s+)?';
    const present={give:'give|hand|pass',equip:'equip|wear|wield|put on|ready',use:'drink|consume|use|take|swallow',pay:'pay|give|hand|settle'};
    const own=new RegExp('^[*"]?'+subject+'(?:'+present[c.act]+')\\b','i');
    return own.test(statement) && narratedEvent(statement,statement,{minWords:2}).ok ? statement : '';
}

// In an equal division the explicitly named pot can be the whole quest reward.
function splitPot(text, sum, payout) {
    if (sum.gold !== payout) return false;
    const before = text.slice(0,sum.raw_start), after = text.slice(sum.raw_end);
    return /\b(?:split|divide|share)\s+(?:(?:the|our)\s+)?(?:guild['’]s\s+)?$/i.test(before)
        && /^\s+(?:evenly|equally|in half|half each)\b/i.test(after);
}
// A simple invitation may mention the adventure. The planner cannot import a fee from earlier dialogue.
export function hasPartyTerms(words,content,command) {
    return shareOf(words).half || goldEvidence(words).sums.length>0 ||
        (command.goods && words.toLowerCase().includes(command.goods.toLowerCase())) ||
        /\b(?:payment|advance|fee|loot|proceeds)\b/i.test(words);
}

function termsFrom(s, content, c, words, actor) {
    if (c.quest && s.quests[c.quest]?.status !== 'active') return null;
    const terms = { quest:c.quest || null, combat:c.combat === true, text:c.quote };
    if (terms.combat && !together.test(words) && !/\b(?:fight|battle|guard|protect|defend)\b/i.test(words)) return null;
    const amounts=goldEvidence(words);
    const payout=s.quests[c.quest]?.payout_gold;
    const pot=amounts.sums.find(sum=>splitPot(words,sum,payout));
    const quotedHalf=shareOf(c.quote).half || goldEvidence(c.quote).sums.some(sum=>splitPot(c.quote,sum,payout));
    const half = shareOf(words).half || !!pot;
    if (c.share === 'half' && (!half || !terms.quest)) return null;
    if (half && c.share !== 'half' && !c.loot || c.share==='half' && !quotedHalf) return null;
    const fee=c.share==='half' ? Math.floor(s.quests[c.quest].payout_gold/2) : c.amount;
    if (!amounts.complete || amounts.sums.some(sum=>sum.gold!==fee && !(sum===pot && c.share==='half')) || (c.amount && wrongFeeRecipient(s,words,c.who,actor))) return null;
    if (fee && /\b(?:additional|extra|on top of)\b/i.test(words)) return null;
    if (terms.combat && (actor==='pc' ? /\b(?:follow my (?:lead|orders)|I (?:choose|call) (?:our|the) targets)\b/i :
        /\b(?:follow your (?:lead|orders)|you (?:choose|call) (?:our|the) targets)\b/i).test(words)) terms.tactics=true;
    if (c.share === 'half') terms.half = true;
    if (c.amount != null) {
        const m = moneyLiteral(words, c.money || '', { content, within:findQuote(words,c.quote) });
        if (!c.quest || m.gold !== c.amount || !Number.isSafeInteger(c.amount) || c.amount <= 0 || terms.half) return null;
        terms.gold = c.amount;
    }
    if (c.loot != null) {
        if (!['item','proceeds'].includes(c.loot) || !c.goods?.trim() ||
            !words.toLowerCase().includes(c.goods.toLowerCase())) return null;
        if (c.loot === 'proceeds' && (!half || !/\b(?:sale|sell|proceeds)\b/i.test(words))) return null;
        if (c.loot === 'item' && !/\b(?:keep|take|get|receive|yours|mine|give)\b/i.test(words)) return null;
        const ownWords = actor === 'pc' ? /\b(?:you (?:may |can |will |shall )?(?:keep|take|get|receive|have)|yours|give you|your (?:half|share))\b/i :
            /\b(?:I (?:may |can |will |shall )?(?:keep|take|get|receive|have)|mine|give me|my (?:half|share))\b/i;
        if (!ownWords.test(words) && !(c.loot==='proceeds' && half && /\b(?:split|share|half each)\b/i.test(words))) return null;
        terms.loot = {kind:c.loot, goods:c.goods.trim().toLowerCase()};
    }
    if (c.due != null) {
        if (!terms.gold || !['advance','partial'].includes(c.due) ||
            !(c.due === 'advance' ? /\b(?:advance|up front|upfront)\b/i : /\b(?:partial|even if|part of the work)\b/i).test(words)) return null;
        terms.due = c.due;
    }
    return terms;
}

// Name the already worn individual instance once. Its original stats and training stay on the sheet.
// .281 Etappe 6 (S3, B7; ENT-364): through the one profile path (src/v4/items.js): the object gets the piece's own
// profile (its Rank, never the wearer's), and the piece worn names that object and carries the same snapshot.
export function bindPartyEquipment(s,content,who,emit) {
    const sheet=s.entities[who]?.sheet;
    for(const [slot,gear] of Object.entries(sheet?.equipment || {})) {
        if (!gear || typeof gear!=='object' || gear.object) continue;
        const id=freeObjectId(s,'obj.'+who+'.'+slot);
        const object=pieceObject(content,gear,{id,holder:{entity:who},source:{how:'equipped',from:who}});
        emit({t:'object.created',d:{object}});
        emit({t:'item.equipped',d:{id:who,slot,item:object.profile ? wornPiece(object.profile,{id:gear.id,object:id,name:gear.name}) : {...gear,object:id}}});
    }
}

export function partyDecision(s, content, command, source, actor, emit, contractReady, nativeAccept=false) {
    const c = command, who = c.who, person = s.entities[who];
    const failure = reason => ({status:'clarify',reason,line:'CLARIFY — '+reason});
    if (person?.kind !== 'npc' || person.status === 'dead' || !s.scene.present.includes(who)) return failure('The named living partner must be present.');
    const listener = actor==='pc' ? who : (c.act==='give' ? c.target : 'pc');
    const words = nativeAccept ? source : evidenceOf(s, who, source, c.quote, actor, listener);
    if (!words) return failure('The decision needs words from the identified speaker.');
    const statement = nativeAccept ? source : statementOf(words,c.quote);
    if (!statement || (!nativeAccept && !addressedTo(s,statement,listener))) return failure('Quote the decision addressed to this person.');
    const member = s.party?.members?.[who];
    const open = agreementsOf(s).filter(a => a.who === who && a.phase === 'open');
    let agreement = c.agreement ? s.party?.agreements?.[c.agreement] : open.length === 1 ? open[0] : null;
    const sourceRef = { actor, quote:['accept','decline'].includes(c.act) ? statement : c.quote, turn:s.turn, at:s.scene.at };
    const memberEvent = (mode, extras={}) => emit({t:'party.member',d:{...member,who,mode,at:s.scene.at,source:sourceRef,previous:member?.revision || 0, ...extras}});
    if (c.act === 'offer') {
        const odd = shareOf(statement).odd || shareOf(c.quote).odd;
        if (odd) return { status: 'clarify', code: 'unsupported_share', reason: shareTalk(odd), line: shareTalk(odd) };
        if ((!together.test(c.quote) && !member) || no.test(statement) || negated.test(statement)) return failure('Quote the specific voluntary offer.');
        let terms = termsFrom(s, content, c, words, actor);
        if (!terms) return failure('The work and compensation must match the quoted terms.');
        const id = 'party.'+who+'.'+s.turn+'.'+hash32(JSON.stringify([actor,c.seq,c.quote]));
        if (s.party?.agreements?.[id]) return failure('Offer already recorded.');
        const priorAgreement=workAgreement(s,who,terms.quest) || s.party?.agreements?.[member?.agreement];
        const amends=c.agreement && c.agreement===priorAgreement?.id && terms.quest &&
            terms.quest===priorAgreement.terms.quest && (terms.half || terms.gold) && /\b(?:revise|amend|change|replace)\b/i.test(statement);
        if ((c.agreement || priorAgreement && /\b(?:amend|revise|replace)\b/i.test(statement)) && !amends && agreement?.phase!=='open') return failure('Identify the current agreement being changed.');
        let installmentOn=null;
        if (terms.due && !amends && priorAgreement?.terms.quest===terms.quest &&
            (priorAgreement.terms.half || priorAgreement.terms.gold && (!priorAgreement.terms.due || priorAgreement.terms.installment))) {
            if (terms.gold>questFee(s.quests[terms.quest],priorAgreement.terms)) return failure('An installment exceeds the agreed fee.');
            installmentOn=priorAgreement.id;
            terms={...priorAgreement.terms,installment:terms.gold,due:terms.due,text:terms.text};
        }
        for (const prior of open.filter(a=>a.terms.quest===terms.quest))
            emit({t:'party.agreement',d:{...prior,phase:'superseded',previous:prior.revision}});
        emit({t:'party.agreement',d:{id,who,phase:'open',terms,...(amends?{amends:c.agreement}:{}),...(installmentOn?{installmentOn}:{}),proposer:actor,source:sourceRef,previous:0}});
    } else if (['accept','decline'].includes(c.act)) {
        if (!agreement || agreement.who !== who || agreement.phase !== 'open' || agreement.proposer === actor) return failure('Identify one current offer from the other party.');
        const odd = c.act === 'accept' && (shareOf(agreement.terms?.text).odd || shareOf(statement).odd);
        if (odd) return { status: 'clarify', code: 'unsupported_share', reason: shareTalk(odd), line: shareTalk(odd) };
        const answer=withoutAddress(s,statement);
        if (c.act === 'accept' ? !nativeAccept && !unchangedAnswer(s,content,agreement,words,statement,actor) :
            answer.includes('?') || qualified.test(answer) || !(decisionOf(answer)==='refuse' || /^(?:no thanks|I (?:decline|refuse|won't|will not))\b/i.test(answer)))
            return failure('Quote a definite response to the unchanged terms.');
        const accepts = c.act === 'accept';
        const parent=agreement.amends || agreement.installmentOn;
        if (accepts && parent && workAgreement(s,who,agreement.terms.quest)?.id!==parent) return failure('The agreement being amended has changed.');
        if (accepts && agreement.terms.quest) {
            const q = s.quests[agreement.terms.quest];
            if (!q || q.status !== 'active') return failure('Quest is no longer active.');
            const cost = a => questFee(q,a.terms);
            const reserved=new Map();
            const reserve=(id,amount)=>reserved.set(id,Math.max(reserved.get(id) || 0,amount));
            const vested=claimsOf(s).filter(r=>r.source===q.id);
            for (const id of new Set(vested.map(r=>r.who))) reserve(id,questEntitlement(vested.filter(r=>r.who===id)));
            for (const m of membersOf(s).filter(m=>m.who!==who && m.mode!=='left')) {
                const other=workAgreement(s,m.who,q.id);
                if (other?.terms.quest===q.id) reserve(m.who,cost(other));
            }
            if (agreement.amends) reserved.set(who,vested.filter(r=>r.who===who).reduce((n,r)=>n+r.paid,0));
            reserve(who,cost(agreement));
            if ([...reserved.values()].reduce((n,gold)=>n+gold,0) > q.payout_gold) return failure('The promised shares exceed this reward.');
        }
        if (accepts && agreement.terms.loot && membersOf(s).some(m => m.who !== who && m.mode !== 'left' &&
            s.party.agreements[m.agreement]?.terms.loot?.goods === agreement.terms.loot.goods))
            return failure('This loot has already been promised.');
        emit({t:'party.agreement',d:{...agreement,phase:accepts?'accepted':'declined',answer:sourceRef,previous:agreement.revision}});
        if (accepts) {
            const prior=s.party.agreements[member?.agreement];
            const standardJoin=agreement.standard || (!agreement.terms.quest && !agreement.terms.loot && !member);
            const keep=prior?.phase==='accepted' && prior.terms.quest && prior.terms.quest!==agreement.terms.quest;
            memberEvent(member?.mode==='wait'?'wait':'follow',{...(keep?{quest_agreements:{...member.quest_agreements,[prior.terms.quest]:prior.id}}:{}),agreement:agreement.id,combat:standardJoin || member?.standard || agreement.terms.combat,...(standardJoin?{standard:true}:{})});
            if (agreement.terms.combat) bindPartyEquipment(s,content,who,emit);
            if (agreement.amends && claimsOf(s).some(r=>r.who===who && r.source===agreement.terms.quest)) {
                const amount=questFee(s.quests[agreement.terms.quest],agreement.terms);
                if (amount!=null) claim(s,emit,agreement,agreement.terms.quest,amount,{amend:true});
            }
            if (agreement.terms.due === 'advance') {
                const advance=agreement.terms.installment ?? agreement.terms.gold;
                const row=claim(s,emit,agreement,agreement.terms.quest,advance);
                payClaim(s,emit,row,Math.min(advance,row.amount)-row.paid);
            }
        }
    } else if (['equip','use','give'].includes(c.act)) {
        if (actor !== who || !member || member.mode==='left' || s.encounter || !person.sheet)
            return failure('Personal equipment decisions require the present owner outside combat.');
        const asset=allyAssets(s,content,who).find(a=>a.object===c.object);
        const deed=performed(s,source,c,actor,words);
        const qty=c.qty ?? 1;
        if (!asset || asset.object==='coin' || !Number.isSafeInteger(qty) || qty<=0 || asset.qty<qty ||
            !deed.toLowerCase().includes(asset.name.toLowerCase())) return failure('Quote the actual use of a held item.');
        const bag=asset.ref ? s.objects[asset.ref] : content.items.get(asset.template);
        if (c.act==='equip') {
            // .281 Etappe 6 (S3, I5; ENT-364): the one profile path: the object's own snapshot, a template by its id
            const p=bag ? gearProfile(content,asset.ref ? bag : asset.template) : null;
            if (!['armor','weapon'].includes(p?.slot) ||
                rankRefusal(content,person.sheet.level,p) || qty!==1) return failure('No usable equipment choice.');
            const old=person.sheet.equipment[p.slot];
            if (asset.slot || asset.ref && old?.object===asset.ref) return failure('Already equipped.');
            if (asset.template) emit({t:'item.changed',d:{id:who,item:asset.template,qty:-1,why:'equipped'}});
            for (const e of pieceReturn(s,content,who,p.slot,old)) emit(e);
            let equippedRef=asset.ref;
            if (asset.ref && asset.qty>1) {
                equippedRef=freeObjectId(s,asset.ref+'.equipped');
                emit({t:'object.moved',d:{id:asset.ref,qty:1,split:equippedRef,to:{entity:who}}});
            }
            emit({t:'item.equipped',d:{id:who,slot:p.slot,item:equippedRef ? wornPiece(p,{id:equippedRef,object:equippedRef,name:bag.name}):asset.template}});
        } else if (c.act==='use') {
            if (qty!==1 || asset.slot) return failure('Quote one actual use.');
            const sh=person.sheet,d=deriveCharacter(sh,content),effect=restoreOf(content,bag);
            if (!effect) return failure('This item has no recovery effect.');
            const r=restoreEffect(content,effect,{level:sh.level,current:sh,max:{hp:d.maxHp,mp:d.maxMp,sta:d.maxSta}});
            if (r.refused) return failure(r.refused);
            emit(asset.ref ? {t:'object.consumed',d:{id:asset.ref,qty:1,by:who}} : {t:'item.changed',d:{id:who,item:asset.template,qty:-1,why:'used'}});
            emit({t:'resource.changed',d:{id:who,resource:r.resource,value:r.after,...fullMana(sh,r.resource,r.after,r.max,r.max),why:asset.name}});
        } else {
            const recipient=c.target;
            const other=recipient==='pc'?s.entities.pc:s.scene.present.includes(recipient)?s.entities[recipient]:null;
            if (!other || other.status==='dead' || recipient===who ||
                !recipientOf(s,deed,recipient,actor) ||
                (numberRuns(deed).length ? numberRuns(deed).some(n=>n!==qty) : qty!==1)) return failure('Identify the actual recipient and quantity.');
            if (asset.slot) emit({t:'item.equipped',d:{id:who,slot:asset.slot,item:null}});
            if (asset.ref) emit({t:'object.moved',d:{id:asset.ref,to:{entity:recipient},...(qty<asset.qty?{qty,split:freeObjectId(s,asset.ref+'.part')}:{})}});
            else if ((asset.template || asset.wornTemplate) && other.sheet) {
                if (asset.template) emit({t:'item.changed',d:{id:who,item:asset.template,qty:-qty}});
                emit({t:'item.changed',d:{id:recipient,item:asset.template || asset.wornTemplate,qty}});
            } else {
                // .281 Etappe 6 (S3, I5): a piece or template no object stands behind becomes one of its own profile
                if (asset.template) emit({t:'item.changed',d:{id:who,item:asset.template,qty:-qty}});
                emit({t:'object.created',d:{object:pieceObject(content,asset.wornTemplate || asset.gear || asset.template,
                    {id:freeObjectId(s,'obj.'+who+'.given'),holder:{entity:recipient},qty,source:{how:'given',from:who}})}});
            }
        }
    } else if (c.act === 'pay') {
        const row = s.party?.claims?.[c.claim];
        const deed=performed(s,source,c,actor,words);
        if (actor !== 'pc' || !row || who !== row.who || !recipientOf(s,deed,who,actor) ||
            moneyLiteral(deed,c.money,{content}).gold !== c.amount ||
            !payClaim(s,emit,row,c.amount)) return failure('Identify the due claim, recipient and actual amount to pay.');
    } else if (c.act==='coordinate') {
        if (!member || (!member.combat && !['watch','rest'].includes(c.priority)) || member.mode!=='follow') return failure('Only a present combat partner can coordinate.');
        const kinds={target:/\b(?:target|attack|shoot|take on|focus)\b/i,protect:/\b(?:guard|cover|protect|shield|(?:keep|hold)\b[^.!?]*?\b(?:off|away from)|defend)\b/i,independent:/\b(?:independent|own|your call|freely)\b/i,front:/\b(?:front|point|ahead|lead)\b/i,rear:/\b(?:rear|behind|back)\b/i,watch:/\b(?:watch|lookout|sentry)\b/i,rest:/\b(?:rest|sleep|stand down)\b/i};
        const matchesRequest=actor===who && member.request?.kind===c.priority && member.request?.target===(c.target || null);
        if (matchesRequest && !qualified.test(statement) && !statement.includes('?') &&
            (decisionOf(statement)==='refuse' || /^(?:no thanks|I (?:refuse|decline|will not|won't))\b/i.test(statement))) {
            memberEvent(member.mode,{request:null});
            return {status:'resolved',done:true,line:person.name+' declined the request.'};
        }
        const simpleAnswer=matchesRequest && /^(?:yes|sure|agreed|okay|all right|I agree|I accept)[.!]?$/i.test(words.trim());
        if ((!Object.hasOwn(kinds,c.priority) || actor!== 'pc' && !simpleAnswer && !kinds[c.priority].test(statement)) || no.test(words) || negated.test(statement)) return failure('Quote the tactical request or decision.');
        if (['target','protect'].includes(c.priority) && (c.target!=='pc' && !s.scene.present.includes(c.target))) return failure('Identify the present target.');
        if (c.priority==='target' || c.priority==='protect') {
            const labels=[s.entities[c.target]?.name,s.encounter?.combatants[c.target]?.label,c.target==='pc'?(actor==='pc'?'me':'you'):null].filter(Boolean);
            if (!simpleAnswer && !labels.some(name=>new RegExp('(^|[^a-z])'+escapedName(name)+'(?=$|[^a-z])','i').test(statement)))
                return failure('Quote the identified target of the request.');
        }
        const changes=tacticalChange(c.priority,c.target);
        const delegated=s.party.agreements[member.agreement]?.terms.tactics;
        if (actor==='pc' && !delegated) {
            memberEvent(member.mode,{request:{kind:c.priority,target:c.target || null,quote:c.quote}});
        } else {
            if (actor!==who && !delegated || actor===who && !simpleAnswer && (statement.includes('?') || qualified.test(statement) || !/\b(?:I will|I'll|I’ll|I shall|I am|let me|agreed|yes)\b/i.test(statement)))
                return failure('The partner must decide for themselves.');
            memberEvent(member.mode,{...changes,request:null});
        }
    } else {
        if (!member || member.mode==='left') return failure('No active membership.');
        const travel={wait:'wait|stay|hold here',follow:'follow|come|rejoin|travel together',leave:'leave|quit|part ways|go alone|split up|dismiss|go on my own'};
        const decision=withoutAddress(s,statement);
        const own=actor===who ? "(?:I|we)(?:['’]ll| will)?\\s+" : "(?:please\\s+|(?:let['’]s|we)\\s+|(?:I\\s+(?=dismiss|go alone|go on my own)))?";
        const personalExit = c.act === 'leave' && actor === 'pc' && person.name &&
            new RegExp('^I (?:part ways|split up) with '+escapedName(person.name)+'\\b','i').test(decision);
        const committed=personalExit || (travel[c.act] && new RegExp('^'+own+'(?:'+travel[c.act]+')\\b','i').test(decision));
        if (!committed || decision.includes('?') || negated.test(decision) || qualified.test(decision) || /\b(?:tomorrow|later)\b/i.test(decision))
            return failure('Quote the change of travel arrangement.');
        // .280 (Fable F19): what is earned on leaving, the same booking as the HUD's "remove" (party_rewards.js)
        if (c.act==='leave') vestOnLeave(s,content,emit,contractReady);
        memberEvent({wait:'wait',follow:'follow',leave:'left'}[c.act],member.request ? {request:null}:{});
    }
    const response = c.act === 'offer' && actor === 'pc'
        ? ' The proposal is open. Let the partner answer freely. Put their name with their spoken decision in the same paragraph, so its speaker and terms are clear. No journey or other player action has been chosen by making this offer.'
        // .279 (K2.3): an NPC's offer waits for his answer; their own words keep their name beside them
        : c.act === 'offer' ? ' The proposal is open; Alaric answers it himself. When they speak of it again, put their name with their words in the same paragraph.'
            : '';
    return {status:'resolved',done:true,line:'PARTY — '+person.name+' · '+c.act+' · '+c.quote+response};
}

export function reduceParty(s,t,d) {
    const p = s.party ||= {members:{},agreements:{},claims:{}};
    const store = t==='party.member' ? p.members : t==='party.agreement' ? p.agreements : p.claims;
    const key = t==='party.member' ? d.who : d.id;
    if (!key || (store[key]?.revision || 0)!==d.previous) throw Error('Party decision no longer matches its source revision.');
    if (t !== 'party.member') { store[key] = {...structuredClone(d),revision:d.previous+1}; return; }
    // .278 C-0 (Fachplan C §4.2): the spans of his party a person was in, derived here from the member's own events (no
    // event of its own): one opens when the person comes into the party, it closes when they leave it
    const before = store[key];
    const spans = (before?.spans || []).map((x) => ({ ...x }));
    const was = !!before && before.mode !== 'left', is = !!d.mode && d.mode !== 'left';
    const now = { turn: s.turn ?? 0, minute: s.clock?.minute ?? 0, at: s.scene?.at ?? null };
    if (!was && is) spans.push({ from: now });
    else if (was && !is && spans.length && !spans.at(-1).to) spans.at(-1).to = now;
    const { spans: _ignored, ...rest } = structuredClone(d);
    store[key] = {...rest,revision:d.previous+1,...(spans.length ? { spans } : {})};
}

export function partySummary(s) {
    const lines = membersOf(s).filter(m=>m.mode!=='left').map(m => {
        const e = s.entities[m.who];
        // .279 (User22 M54, K5.3): a member who went off stays a member, never shown as here
        const away = !s.scene.present.includes(m.who)
            ? 'NOT PRESENT'+(m.lastSeen?.at && s.places?.[m.lastSeen.at] ? ' (last seen at '+s.places[m.lastSeen.at].name+')' : '') : null;
        return [m.who,e?.name,m.mode,away,m.combat?'combat ready':'traveller',m.agreement,
            m.request?'asked, awaiting reply: '+m.request.quote:null].filter(Boolean).join(' · ');
    });
    for (const a of agreementsOf(s).filter(a=>a.phase==='open' || (s.party.members[a.who]?.mode!=='left' && s.party.members[a.who]?.agreement===a.id)))
        lines.push(a.id+' · '+a.phase+' · '+a.proposer+' / '+a.who+' · '+a.terms.text+
            (a.installmentOn?' · '+a.terms.installment+' gold on account of '+questFee(s.quests[a.terms.quest],a.terms)+' gold total':''));
    // User29 P12: a share the Guild holds for them is no debt of Alaric's (party_rewards.js openOf)
    for (const r of claimsOf(s).filter(r=>openOf(r)>0)) lines.push(r.id+' · '+openOf(r)+' gold owed to '+r.who);
    for (const r of claimsOf(s).filter(r=>heldOf(r)>0)) lines.push(r.id+' · '+heldOf(r)+' gold held by the Guild for '+r.who+' (not owed by Alaric; collected at a Guild hall)');
    return lines;
}

/** A separated companion discloses only the observed snapshot at separation. */
export function rememberMember(s,id,at) {
    const m=s.party?.members[id], e=s.entities[id];
    if (!m || !e?.sheet) return;
    m.lastSeen={turn:s.turn,minute:s.clock.minute,at,sheet:structuredClone(e.sheet),status:e.status};
}

export function partyView(s,content,compact=false,who=null) {
    const lines=[];
    for (const m of membersOf(s)) {
        if (who && who !== m.who) continue;
        const e=s.entities[m.who];
        const here=visibleHere(s,m.who);
        const sheet=here ? e?.sheet : m.lastSeen?.sheet;
        if (compact && (m.mode==='left' || !here)) continue;
        const known = here ? s.scene.at : m.lastSeen?.at || '?';
        const mode = (here?e?.status:m.lastSeen?.status)==='dead' ? 'dead' : m.mode;
        lines.push([knownHandle(s,content,m.who),mode,here ? '' : 'last seen '+known+' · minute '+(m.lastSeen?.minute ?? '?'),
            sheet ? 'L'+sheet.level+' '+(sheet.class || sheet.training)+' · Rank '+deriveCharacter(sheet,content).rank : 'profile pending'].filter(Boolean).join(' · '));
        if (sheet) {
            const d=deriveCharacter(sheet,content);
            lines.push(`HP ${sheet.hp}/${d.maxHp} · MP ${sheet.mp}/${d.maxMp} · STA ${sheet.sta}/${d.maxSta}`+
                (m.watch?' · on watch':''));
            if(m.formation && !compact) lines.push('Formation · '+m.formation);
            if(m.request) lines.push('Asked · '+m.request.quote);
            if(m.priority) lines.push('Agreed · '+[m.priority.kind,m.priority.target && knownHandle(s,content,m.priority.target)].filter(Boolean).join(' '));
            if (!compact) {
                // .277 (User21 UI-09): a companion's progress lives here, not in the fight's card
                lines.push('XP '+sheet.xp+' · '+Object.entries(sheet.skills || {}).map(([id,k])=>(content.skills.get(id)?.name || id)+' P'+k.prof+(k.prof<5 && k.pp ? ' ('+k.pp+' PP)' : '')).join(', '));
                lines.push(Object.values(sheet.equipment || {}).filter(Boolean).map(g=>g.name || g.id || g).join(', '));
                const pack=Object.entries(sheet.inventory || {}).filter(([,q])=>q>0).map(([id,q])=>(content.items.get(id)?.name || id)+' ×'+q);
                if (here) {
                    const worn=new Set(Object.values(sheet.equipment || {}).map(g=>g?.object).filter(Boolean));
                    pack.push(...Object.values(s.objects || {}).filter(o=>o.holder?.entity===m.who && !worn.has(o.id)).map(o=>o.name+' ×'+(o.qty || 1)));
                }
                lines.push([sheet.gold+' gold',...pack].join(' · '));
            }
        }
    }
    if (!compact) {
        for (const a of agreementsOf(s).filter(a=>!who || a.who===who)) lines.push(a.phase+' · '+knownHandle(s,content,a.who)+' · '+a.terms.text);
        for (const r of claimsOf(s).filter(r=>!who || r.who===who)) lines.push(r.id+' · '+r.paid+'/'+r.amount+' gold paid'+(heldOf(r)?' · '+heldOf(r)+' gold held by the Guild':'')+(openOf(r)>0?' · #party pay '+r.id+' <gold>':'')+
            ((visibleHere(s,r.who) ? s.entities[r.who] : s.party?.members?.[r.who]?.lastSeen)?.status==='dead'?' · payment blocked':''));
    }
    return lines.filter(Boolean);
}
