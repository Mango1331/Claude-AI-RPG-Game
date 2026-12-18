import { coinMove } from './v4/cash.js';
import { splitPool } from './progression.js';
import { isV2 } from './v4/contract_terms.js';

export function workAgreement(s,who,quest) {
    const m=s.party?.members[who];
    const current=s.party?.agreements[m?.agreement];
    return current?.terms.quest===quest ? current : s.party?.agreements[m?.quest_agreements?.[quest]];
}
/**
 * The fee an agreement for this quest names. `pool`: the Guild's actual payout of this settlement (.281 Etappe 12 Teil C,
 * D1a; Fachplan D §10.2, ENT-121 O5-C: a half share is half of what was actually paid, also of a partial settlement T1);
 * the notice's payout where no settlement is meant (an agreement's terms, its display).
 */
export function questFee(quest, terms, pool = quest?.payout_gold || 0) {
    return terms.half ? Math.floor((pool || 0)/2) : terms.gold || 0;
}
/**
 * .277 (User21 R2-01, canon "Dauerhafte Party"): the one classification of a worker's coin for this quest. Only an
 * accepted agreement for this very quest that names its own pay (half, a fixed fee, an installment of one) is a special
 * claim, settled before the rest. An agreement for the quest without such pay (joining the work, an even split, a share
 * of goods) leaves the worker an ordinary share of the Guild's payout: goods and coin are separate (E2), and the
 * existing terms cannot say that goods replace the coin, so they never do.
 */
export function feeAgreement(s, who, quest) {
    const a = workAgreement(s, who, quest);
    return a?.phase === 'accepted' && a.terms.quest === quest && (a.terms.half || a.terms.gold > 0 || a.terms.installment > 0) ? a : null;
}

/**
 * Naturtest .307 N1: the beings a contract is about (BRING's ward: the sick gatherer carried to the hall, the stray brought
 * in) are its subject, never its workers, whichever way they joined the party: invited as a companion as well as taken
 * along by the field action (duty). They earn no share of its payout and no Quest XP. Read from the contract's anchors.
 */
export function contractWards(s, quest) {
    return new Set(Object.values(quest?.anchors || {}).map((id) => s.anchors?.[id])
        .filter((a) => a?.kind === 'being').map((a) => a.bound?.self?.ref).filter(Boolean));
}

export function recordWork(s, emit, quest, source, members) {
    if (!quest || quest.status !== 'active' || !members.length || quest.party_work?.[source]) return;
    // A traveller under protection goes with the party but does not earn its contract shares; nor does the contract's ward.
    const wards=contractWards(s,quest);
    const workers=[...new Set(members)].filter(id => !s.party?.members[id]?.duty && !wards.has(id));
    if (!workers.length) return;
    const standard=workers.filter(id=>id!=='pc' && s.party?.members[id] && !feeAgreement(s,id,quest.id));
    emit({t:'quest.party_work', d:{id:quest.id, source, members:workers,...(standard.length?{standard}: {})}});
    for (const who of workers) {
        const a = workAgreement(s,who,quest.id);
        if (a?.phase === 'accepted' && a.terms.quest === quest.id && a.terms.due === 'partial')
            claim(s,emit,a,quest.id,a.terms.installment ?? a.terms.gold);
    }
}

export function vestQuest(s, emit, quest, pool = quest?.payout_gold || 0) {
    if (!quest?.party_work) return;
    const wards = contractWards(s, quest);
    const worked = new Set(Object.values(quest.party_work).flat().filter((id) => !wards.has(id)));
    for (const m of Object.values(s.party?.members || {})) {
        const a = feeAgreement(s,m.who,quest.id);
        if (!worked.has(m.who) || m.mode === 'left' || !a) continue;
        const amount = questFee(quest,a.terms,pool);
        if (amount) claim(s, emit, a, quest.id, amount);
    }
}

/**
 * .280 (Fable F19, FV1, ENT-305/315): the one booking of what is earned when a member leaves, for a narrated leave and
 * the HUD's "remove" alike: every active contract with party work that is ready to turn in vests its special claims
 * now (half, a fixed fee; idempotent, nothing twice), whichever agreement is the member's current one. A contract not
 * ready yet leaves the special condition unfulfilled: settleQuest gives the work done its ordinary share. Of a contract v2
 * a half vested here (at the notice's payout) is fixed at its settlement to half of what the Guild actually paid
 * (settleQuest; .281 Gegenreview 2, ENT-121 O5-C).
 */
export function vestOnLeave(s, content, emit, contractReady) {
    for (const q of Object.values(s.quests || {}).filter((x) => x.status === 'active' && x.party_work))
        if (contractReady(s, content, q, { c: true }).ok) vestQuest(s, emit, q);
}

/**
 * OR282-C03: the shares the engine paid out of a recent Guild payout (its credit within the last turns), for every later
 * reader of that same settlement – the planner's catalog, a payment card – so that a share already paid is never
 * presented as still due. Read from the claims and credits as they stand; nothing new is booked.
 */
export function settledShares(s, { who = null, within = 3 } = {}) {
    const recent = new Set((s.credits || []).filter((c) => c.quest && Number.isInteger(c.turn) && s.turn - c.turn <= within).map((c) => c.quest));
    return Object.values(s.party?.claims || {}).filter((r) => recent.has(r.source) && r.paid > 0 && r.paid >= r.amount && (!who || r.who === who))
        .map((r) => ({ who: r.who, source: r.source, title: s.quests?.[r.source]?.title || r.source, paid: r.paid }));
}

/**
 * User29 P12 (Fachplan §6 P12, E6/F7; GPT-FP05; §16.2): the part of a claim the Guild holds for an absent companion
 * (custody) and what is still owed by Alaric: the effective open rest = amount − paid − held, never negative. A held part
 * is no debt of his: payClaim, every reader of open claims and the reconciliation read the open rest; only its pickup
 * (custodyPickups) turns exactly the held amount into paid.
 */
export const heldOf = (r) => (Number.isSafeInteger(r?.custody?.amount) && r.custody.amount > 0 ? r.custody.amount : 0);
export const openOf = (r) => Math.max(0, (r?.amount || 0) - (r?.paid || 0) - heldOf(r));

export function questEntitlement(rows) {
    return Math.max(0,...rows.map(r=>r.entitlement ?? r.amount),rows.reduce((n,r)=>n+r.paid,0));
}

export function claim(s, emit, agreement, source, amount, {amend=false}={}) {
    // A payout belongs to one worker on one quest. Actual sales keep their independent sale IDs.
    const quest=source===agreement.terms.quest && !!s.quests[source];
    const prior=quest ? Object.values(s.party.claims).filter(r=>r.source===source && r.who===agreement.who) : [];
    const id=prior[0]?.id || (quest ? source+'/'+agreement.who : agreement.id+'/'+source);
    const existing=s.party.claims[id];
    if (prior.length) {
        // .217 could create several versions for one fee. Preserve every payment and ID.
        const total=amend ? Math.max(amount,prior.reduce((n,row)=>n+row.paid,0)) : Math.max(amount,questEntitlement(prior));
        const vested=total-prior.slice(1).reduce((n,r)=>n+r.paid,0);
        for (const row of prior) {
            const due=row.id===id ? Math.max(vested,row.paid+heldOf(row)) : row.paid+heldOf(row);
            const combined=row.id===id && prior.length>1;
            if (row.amount!==due || combined && row.entitlement!==total)
                emit({t:'party.claim',d:{...row,amount:due,...combined?{entitlement:total}:{},agreement:agreement.id,previous:row.revision}});
        }
        return s.party.claims[id];
    }
    if (!existing) emit({t:'party.claim',d:{id,who:agreement.who,agreement:agreement.id,
        source,amount,paid:0,previous:0}});
    return s.party.claims[id];
}

export function payClaim(s, emit, row, gold) {
    if (!row || row.revision !== s.party?.claims[row.id]?.revision || !Number.isSafeInteger(gold) || gold <= 0 || gold > openOf(row) ||
        !s.scene.present.includes(row.who) || s.entities[row.who]?.status === 'dead' ||
        !s.entities[row.who]?.sheet || s.entities.pc.sheet.gold < gold) return false;
    const same=s.quests[row.source] ? Object.values(s.party.claims).filter(r=>r.source===row.source && r.who===row.who) : [];
    if (same.length && same.reduce((n,r)=>n+r.paid+heldOf(r),gold)>questEntitlement(same)) return false;
    const why = row.agreement ? 'Party agreement ' + row.agreement : 'Shared quest reward '+row.source;
    for (const [id,delta] of [['pc',-gold],[row.who,gold]])
        emit(coinMove(s,{id,delta,why,base:s.entities[id].sheet.gold}));
    emit({t:'transaction.completed',d:{from:'pc',to:row.who,gold,for:why,at:s.scene.at,claim:row.id}});
    emit({t:'party.claim',d:{...row,paid:row.paid + gold,previous:row.revision}});
    if (same.length>1) claim(s,emit,s.party.agreements[row.agreement],row.source,questEntitlement(same));
    return true;
}

/**
 * The Guild's payout of a quest shared out (K1.1): special claims first, the rest in ordinary shares. `pool`: what the
 * Guild actually paid (.281 Etappe 12 Teil C, D1a; Fachplan D §3.4, §10.2: a partial settlement T1 shares its partial
 * amount, never the notice's full payout; a fixed fee stays as agreed, ENT-121 O5-C); the notice's payout by default.
 */
export function settleQuest(s, emit, q, pool = q.payout_gold || 0) {
    // .281 Gegenreview 2 (Fachplan D §10.2, ENT-121 O5-C): of a contract v2 a half agreement is half of what the Guild
    // actually paid, also where it vested before the settlement at the notice's payout (a member who left while its full
    // goal was met, vestOnLeave; the full goal can be lost again: RECOVER is read at the turn-in). Fixed here once the
    // amount is known; never below what was paid already. A fixed fee or an installment stays as agreed; a contract v1
    // as before
    if (isV2(q)) {
        for (const who of new Set(Object.values(s.party?.claims || {}).filter((r) => r.source === q.id && r.agreement).map((r) => r.who))) {
            const row = Object.values(s.party.claims).find((r) => r.source === q.id && r.who === who && r.agreement);
            const a = s.party.agreements[row.agreement];
            if (a?.terms.half && a.terms.quest === q.id) claim(s, emit, a, q.id, questFee(q, a.terms, pool), { amend: true });
        }
    }
    vestQuest(s, emit, q, pool);
    const rows=Object.values(s.party?.claims || {}).filter(r=>r.source===q.id);
    const reserved=new Set(rows.filter(r=>r.agreement).map(r=>r.who));
    const earned=[...reserved].reduce((n,id)=>n+questEntitlement(rows.filter(r=>r.who===id)),0);
    // Ordinary workers: the recorded standard workers, and every member who worked on it under an agreement for this
    // quest without pay of its own (before .277 such a partner was left out of the standard list: User21 R2-01).
    const partners=[...new Set(Object.values(q.party_work || {}).flat())].filter(id=>id!=='pc' && s.party?.members[id] && workAgreement(s,id,q.id));
    // .280 (Fable F18, FV1): one rule for both kinds of share: a member who left before the contract was ready keeps the
    // ordinary share of the work done (as an ordinary worker who left does); the special pay of a fee or half agreement
    // was earned only where it vested (the contract ready when they left), never in full for a condition not met
    const leftEarly=(id)=>s.party?.members[id]?.mode==='left';
    // Naturtest .307 N1: a ward recorded as a worker before (an older save) still earns no ordinary share
    const wards=contractWards(s,q);
    const ordinary=[...new Set([...(q.standard_workers || []),...partners])].filter(id=>!reserved.has(id) && !wards.has(id) && (!feeAgreement(s,id,q.id) || leftEarly(id)));
    const shares=splitPool(Math.max(0,(pool || 0)-earned),['pc',...ordinary]);
    for(const who of ordinary) {
        const id=q.id+'/'+who;
        if(shares[who] && !s.party.claims[id]) emit({t:'party.claim',d:{id,who,source:q.id,
            agreement:null,amount:shares[who],paid:0,previous:0}});
    }
    const workers=new Set(Object.values(s.party?.claims || {}).filter(r=>r.source===q.id).map(r=>r.who));
    let direct=0;
    for (const who of workers) {
        const row=Object.values(s.party.claims).find(r=>r.who===who && r.source===q.id);
        // Also reconcile an older vested fee when its owner has already left.
        const due=row.agreement ? claim(s,emit,s.party.agreements[row.agreement],q.id,row.amount) : row;
        if (payClaim(s,emit,due,openOf(due))) direct+=openOf(due);
    }
    // User29 P12 (E6): the Guild keeps the open share of every absent, living companion with a profile and holds it for
    // them (pickup at any Guild hall, custodyPickups): booked after the reconciliation, from the payout Alaric just got
    // (its gross record stays), at most what the payout covers beyond the shares paid directly now; a rest it does not
    // cover (a fixed fee above the payout) stays his debt under the existing rule. Nothing twice, no coin made.
    let cover=Math.max(0,(pool || 0)-direct);
    for (const who of workers) {
        const row=Object.values(s.party.claims).find(r=>r.who===who && r.source===q.id);
        const open=openOf(row);
        if (!open || s.scene.present.includes(who) || s.entities[who]?.status==='dead' || !s.entities[who]?.sheet) continue;
        const gold=Math.min(open,cover,s.entities.pc.sheet.gold);
        if (gold<=0) continue;
        cover-=gold;
        const why='Guild custody: '+(q.title || q.id);
        emit(coinMove(s,{id:'pc',delta:-gold,why,base:s.entities.pc.sheet.gold}));
        emit({t:'transaction.completed',d:{from:'pc',to:'guild',gold,for:why,at:s.scene.at,claim:row.id,custody:true}});
        emit({t:'party.claim',d:{...row,custody:{amount:heldOf(row)+gold,by:q.source?.branch || null,since:{turn:s.turn,minute:s.clock?.minute ?? 0}},previous:row.revision}});
    }
}

/**
 * User29 P12 (F7): a companion the Guild holds a share for collects it at any Guild hall where they stand in Alaric's
 * scene: exactly the held amount turns into paid, by the claim's own id, once (the engine knows presence only from his
 * scene: the next shared visit of a hall). Another person of the same name collects nothing: only the claim's own id.
 * @returns {{who: string, gold: number, source: string}[]}
 */
export function custodyPickups(s, emit, inHall) {
    const out=[];
    if (!inHall) return out;
    for (const row of Object.values(s.party?.claims || {})) {
        const gold=heldOf(row);
        if (!gold || !s.scene.present.includes(row.who) || s.entities[row.who]?.status==='dead' || !s.entities[row.who]?.sheet) continue;
        const why='Guild custody: '+(s.quests?.[row.source]?.title || row.source);
        emit(coinMove(s,{id:row.who,delta:gold,why,base:s.entities[row.who].sheet.gold}));
        emit({t:'transaction.completed',d:{from:'guild',to:row.who,gold,for:why,at:s.scene.at,claim:row.id,custody:true}});
        const { custody: _held, ...rest } = row;
        emit({t:'party.claim',d:{...rest,paid:row.paid+gold,previous:row.revision}});
        out.push({who:row.who,gold,source:row.source});
    }
    return out;
}
