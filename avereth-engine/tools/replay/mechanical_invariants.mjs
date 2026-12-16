import assert from 'node:assert/strict';

// The mechanical Prüfer of stored records (replay, the modern corpus, tests). Fachplan F §7.2 (.281 F4a): "check, then
// apply". checkRecord checks each event of one record against the running state right before it is applied and then
// applies it to that same state, so a whole chat is one linear pass (checkChat) without a copy of the state per record
// (that copy made the Prüfer 66 s at 5,000 messages, Beleg 07 §7). checkEvents keeps its old form: one record on its own
// copy of the state before it (replay of a single case, tools/replay/modern.mjs).

/** What one record must hold as a whole: each priced purchase, sale and Guild receipt has its own booked change. */
function recordContext(events, id) {
    // the contracts this record completes, each with its completion (a contract v2 names the tier it is settled by)
    const closures = new Map(events.filter(e => e.t === 'quest.status' && e.d.to === 'completed').map(e => [e.d.id, e.d]));
    // Match each priced purchase, sale and guild receipt to its own booked change.
    // Other legitimate changes (e.g. an involuntary loss) have their own product paths.
    const booked = events.filter(e => e.t === 'coin.changed' && e.d.id === 'pc').map(e => e.d.delta);
    for (const {t,d} of events) {
        if (t !== 'transaction.completed' || !(d.gold > 0)) continue;
        const signed = d.to === 'pc' ? d.gold : d.offer && d.seller ? -d.gold : null;
        if (signed === null) continue;
        const index = booked.indexOf(signed);
        assert.ok(index >= 0, id+' transaction debit/credit');
        booked.splice(index,1);
    }
    return { closures, guildPaid: new Set(), awarded: new Set() };
}

/** One event against the state right before it. Reads only. */
function checkEvent(E,s,e,id,{closures,guildPaid,awarded}){
    const d=e.d||{}, sheet=s.entities[d.id]?.sheet;
    if(e.t==='coin.changed' && Number.isInteger(d.delta))assert.equal(d.value,sheet.gold+d.delta,id+' money');
    // .281 Etappe 5 (Wirtschaftsreview B2/U1/U2, ENT-359, ENT-365): money moves in whole gold (no fraction, nothing
    // rounded), and a handover the story tells is credited once
    if(e.t==='coin.changed')assert.ok(Number.isInteger(d.value) && (d.delta==null || Number.isInteger(d.delta)),id+' whole gold');
    if(e.t==='transaction.completed'){
        assert.ok(Number.isInteger(d.gold) && d.gold>=0,id+' transaction in whole gold');
        if(d.gift?.id)assert.ok(!(s.credits||[]).some(c=>c.gift?.id===d.gift.id),id+' handover credited twice');
    }
    // .281 Etappe 5 (Wirtschaftsreview B5, S4; ENT-354, ENT-360): what is bought, and what is settled of an offer, are
    // open positions of an open offer: a position bought up or priced anew is never bought again. (An offer whose
    // creation a revision removed is not judged here: a later canonical purchase, the Guild's registration, stands alone.)
    const positions=e.t==='offer.closed' && Array.isArray(d.lines) ? [d.id,d.lines]
        : e.t==='transaction.completed' && typeof d.offer==='string' && Array.isArray(d.lines) && !s.offers?.[d.offer]?.bid ? [d.offer,d.lines] : null;
    const offer=positions && s.offers?.[positions[0]];
    if(offer) assert.ok(offer.status==='open' && positions[1].every(l=>(offer.lines||[]).some(x=>x.id===l)),id+' open positions of an open offer');
    if(e.t==='xp.changed')assert.equal(d.xp,sheet.xp+d.amount,id+' XP');
    if(e.t === 'transaction.completed' && d.from === 'guild' && d.quest) {
        assert.ok(closures.has(d.quest) && !guildPaid.has(d.quest), id+' guild settlement');
        // .281 Etappe 12 Teil C (D1a; Fachplan D §3.4): a contract v2 pays the amount of the tier it is settled by, fixed at
        // its publication (the full one is the notice's payout; the partial one T1); every other contract its payout
        const q = s.quests[d.quest], tier = closures.get(d.quest)?.result || 'full';
        assert.equal(d.gold, q?.terms_v === 2 ? q.settle?.[tier]?.pay_gold : q?.payout_gold, id+' amount of guild payout');
        guildPaid.add(d.quest);
    }
    if(e.t === 'xp.changed' && d.quest) {
        const q = s.quests[d.quest], key = d.quest+'/'+d.id;
        const presentAtWork = q?.party_work ? Object.values(q.party_work).flat().includes(d.id) : d.id === 'pc';
        assert.ok(q?.status === 'active' && presentAtWork && closures.has(d.quest) && !awarded.has(key)
            && s.entities[d.id]?.status !== 'dead', id+' eligible quest XP');
        awarded.add(key);
    }
    const holder = e.t === 'object.moved' ? d.to : e.t === 'object.created' ? d.object.holder : null;
    if (holder) assert.ok(!(holder.entity && holder.loc), id+' conflicting holders');
    if (e.t === 'quest.status' && d.from) assert.equal(s.quests[d.id]?.status,d.from,id+' prior quest status');
    // .281 Etappe 12 (Dungeonreview R2; Fachplan D §9.4): a status goes only a step the reducer takes (src/v4/domain.js
    // QUEST_STEPS: a contract ends only from active; the same status again is a repetition the fold ignores)
    if (e.t === 'quest.status' && E.validate.questStepAllowed) assert.ok(E.validate.questStepAllowed(s.quests[d.id], d.to), id+' quest status step '+s.quests[d.id]?.status+' → '+d.to);
    // .281 Etappe 12 (G-M0; Fachplan G §2.5, D §9.4): an anchor is established once; bound once per key, to a thing of the
    // world no other anchor holds; found once per stage, never by a report (the fold reads a repetition as nothing)
    if (e.t === 'anchor.established') assert.ok(!s.anchors?.[d.anchor?.id], id+' anchor established twice');
    if (e.t === 'anchor.bound') {
        const a = s.anchors?.[d.id];
        assert.ok(a && !a.bound?.[d.key || 'self'], id+' anchor bound twice or never established');
        assert.ok(s.objects?.[d.ref] && !Object.values(s.anchors).some((x) => x.id !== d.id && Object.values(x.bound || {}).some((b) => b.ref === d.ref)), id+' anchor bound to no thing or to another anchor\'s');
        // .281 Gegenreview 2 (Fachplan D §6.3): found where he finds it: with him, with a person here, or lying in its
        // search area (a thing the Guild names at its publication is bound as it is: how 'existing')
        if (d.how !== 'existing') {
            const h = s.objects[d.ref].holder || {};
            const up = []; for (let x = h.loc, i = 0; x && s.places?.[x] && i < 16; x = s.places[x].parent, i++) up.push(x);
            // Nutzertest D4 (ENT-431): a contract's thing the story finds (not the engine's search) may lie where he is,
            // anywhere: the search area is a hint (src/v4/anchors.js bindAnchorEvents)
            const anywhere = a.owner?.kind === 'quest' && d.how !== 'search';
            const here = []; for (let x = s.scene?.at, i = 0; x && s.places?.[x] && i < 16; x = s.places[x].parent, i++) here.push(x);
            const lying = !!h.loc && (up.includes(a.place) || (anywhere && (here.includes(h.loc) || up.includes(s.scene?.at))));
            assert.ok(h.entity === 'pc' || (!!h.entity && (s.scene?.present || []).includes(h.entity)) || lying, id+' anchor bound to a thing away from its search area or with someone not there');
        }
    }
    if (e.t === 'anchor.found') assert.ok(s.anchors?.[d.id] && !s.anchors[d.id].found?.[d.key ? `${d.stage}:${d.key}` : d.stage] && d.how !== 'report', id+' anchor found twice, never established, or by a report');
    // .281 Etappe 12 Teil B (D1a; Fachplan D §8.1, §9.4): an objective of a contract v2 latches once, only an objective that
    // latches (REACH), only while the contract is his active one, at an arrival at its place or under it
    if (e.t === 'quest.objective') {
        const q = s.quests?.[d.id];
        const o = (q?.objectives || []).find((x) => x.id === d.objective);
        assert.ok(q?.terms_v === 2 && q.status === 'active' && (q.taker || 'pc') === 'pc' && o?.block === 'REACH' && !q.latched?.[d.objective], id+' objective latched twice, of no active contract v2, or of no objective that latches');
        const place = s.anchors?.[q.anchors?.[o.anchor]]?.place;
        const up = []; for (let x = d.at, i = 0; x && s.places?.[x] && i < 16; x = s.places[x].parent, i++) up.push(x);
        assert.ok(place && up.includes(place), id+' objective latched away from its place');
    }
    // .281 Etappe 12 Teil C (D1a; Fachplan D §8.3, §8.4, §9.4; ENT-120 O4-C): an impossibility is booked once per objective,
    // of an active contract v2 of his, only where that objective cannot be met (the engine's reading of the state); a
    // contract v2 fails only once its goal was found impossible; it is settled partially only with its partial tier, by
    // the amounts fixed at publication, and never paid more than its tier
    if (e.t === 'quest.impossible') {
        const q = s.quests?.[d.id];
        assert.ok(q?.terms_v === 2 && q.status === 'active' && (q.taker || 'pc') === 'pc' && (q.objectives || []).some((x) => x.id === d.objective) && !q.impossible?.[d.objective], id+' impossibility twice, of no active contract v2 or of no objective of it');
        // its cause is in the state right before it: the thing used up by anything but the Guild's taking and his wearing
        // it (.281 Gegenreview 2: worn is his, GPT-D-02), the place false
        const c = d.cause || {};
        const real = c.t === 'object.consumed' ? !!s.objects?.[c.id]?.holder?.consumed && !['guild', 'equipped'].includes(s.objects[c.id].holder.consumed)
            : c.t === 'place.updated' ? s.places?.[c.id]?.known === 'false' : false;
        assert.ok(real, id+' impossibility without its cause in the world');
    }
    if (e.t === 'quest.status' && d.to === 'failed' && s.quests?.[d.id]?.terms_v === 2) assert.ok(Object.keys(s.quests[d.id].impossible || {}).length, id+' contract v2 failed without an impossibility');
    if (e.t === 'quest.status' && d.to === 'completed' && s.quests?.[d.id]?.terms_v === 2) {
        const q = s.quests[d.id];
        assert.ok(['full', 'partial'].includes(d.result) && (d.result === 'full' ? d.tier === 'full' : !!q.tiers?.partial && d.tier === q.tiers.partial.name), id+' contract v2 settled by no tier of its own');
    }
    // .281 F0 (ENT-340): a contract is created once; the fold reads a stored repetition as before (with an audit note
    // on the contract, src/v4/domain.js), the checker refuses it
    if (e.t === 'quest.created') assert.ok(!s.quests[d.quest?.id], id+' contract created twice');
    // .281 Etappe 6 (E1-N1; ENT-107, ENT-170): a person's sheet, and with it their starter gear, is set once, when they
    // are first materialised; a later meeting, a return, a Level gained or a reload never sets a second one
    if (e.t === 'entity.sheet_set') assert.ok(!s.entities[d.id]?.sheet, id+' second sheet');
    if(e.t === 'object.moved' && d.split) assert.ok(!s.objects[d.split], id+' existing split object');
    if(e.t==='level.up'){
        assert.equal(d.level,sheet.level+1,id+' level');
        assert.equal(d.xp_after,sheet.xp-sheet.level*E.content.rules.progression.xp_to_next_per_level,id+' XP carry');
    }
    if(e.t==='object.moved' && d.qty!=null)assert.ok(d.qty>0 && d.qty<=s.objects[d.id].qty,id+' ownership');
    // .281 Etappe 5 (Wirtschaftsreview B13, B6; ENT-358, ENT-362): a thing comes into being in whole units, at least
    // one; what is used up is used up once, never beyond the units it has or the units its holder carries
    if(e.t==='object.created')assert.ok(d.object.qty===undefined || (Number.isInteger(d.object.qty) && d.object.qty>=1),id+' object quantity');
    if(e.t==='object.consumed'){
        const o=s.objects[d.id];
        assert.ok(o && !o.holder?.consumed,id+' object used up twice');
        assert.ok(d.qty==null || (Number.isInteger(d.qty) && d.qty>=1 && d.qty<=(o.qty??1)),id+' object used beyond its units');
    }
    if(e.t==='item.changed' && d.qty<0)assert.ok((s.entities[d.id]?.sheet?.inventory?.[d.item]||0)>=-d.qty,id+' item used beyond what is carried');
    if(e.t==='quest.status' && d.to==='completed')assert.notEqual(s.quests[d.id]?.status,'completed',id+' repeated settlement');
    if(e.t==='party.claim' && (d.paid||0)>(s.party?.claims?.[d.id]?.paid||0))assert.notEqual(s.entities[d.who]?.status,'dead',id+' deceased creditor');
    // .281 F4a (Fachplan F §7.2 Stufe 1, §7.4): a party claim is paid at most what it is owed; a body is looted once and
    // only an encounter that is running ends (L3); a career source is recorded once (src/v4/feats.js notes a repetition)
    if(e.t==='party.claim')assert.ok(Number.isInteger(d.paid) && d.paid>=0 && d.paid<=d.amount,id+' party claim paid beyond what it is owed');
    if(e.t==='entity.updated' && d.set?.looted)assert.ok(s.entities[d.id] && !s.entities[d.id].looted,id+' looted twice');
    if(e.t==='encounter.ended')assert.ok(s.encounter && s.encounter.id===d.id,id+' encounter ended twice or not running');
    if(e.t==='career.recorded')assert.ok(!s.career?.seen?.[d.source],id+' career source recorded twice');
    // .281 Etappe 7 (ENT-356): a learning goal is bound anew only while its bound manual is not his, and only to an equal
    // source that is there (a manual he holds; a teacher of lessons booked for the goal). ENT-357: his Stat Points are
    // not assigned while a fight runs or is about to begin
    if(e.t==='growth.bound'){
        const goal=s.growth?.goals?.[d.goal], held=o=>o?.holder?.entity==='pc' && (o.qty??1)>=1;
        assert.ok(goal?.source?.kind==='material' && !held(s.objects?.[goal.source.object]),id+' a goal bound anew while its manual is his');
        assert.ok(d.source?.kind==='material' ? held(s.objects?.[d.source.object]) : d.source?.kind==='teacher' && !!goal?.teachers?.[d.source.who],id+' a goal bound to a source that is not there');
    }
    if(e.t==='stat.assigned' && d.id==='pc')assert.ok(!s.encounter && !(s.pending_combat||[]).length,id+' Stat Points assigned in a fight');
    if(e.t==='scene.moved' && d.at)assert.ok(s.places[d.at],id+' destination');
    // .281 Etappe 3 (ENT-347): an individual expires once, while it is up and apart from him, when its level instance no
    // longer stands; afterwards it never dies, is looted or enters a scene again (an expiry is no end of a fight)
    if(e.t==='entity.updated' && d.set?.expired){
        const x=s.entities[d.id], run=x?.slot && s.dungeons?.[x.slot.dungeon]?.run?.floors?.[x.slot.floor];
        assert.ok(x?.slot && !x.expired && x.status!=='dead' && !x.fled && !x.surrendered_to && !s.scene.present.includes(d.id)
            && !(run?.slots||[]).some(sl=>sl.entities.includes(d.id)) && Object.keys(d.set).length===1,id+' expiry');
    }
    if((e.t==='entity.status' && d.status==='dead') || (e.t==='entity.updated' && d.set?.looted) || e.t==='scene.entered')
        assert.ok(!s.entities[d.id]?.expired,id+' expired individual acts again');
    // .281 Etappe 3 (ENT-350): a contract to clear a level is accepted as done only by the credit its clear folded on it
    // (src/v4/living.js creditContracts), whatever the record of clears still holds
    // Questarchitektur: every Guild contract is a contract v2, a clear is accepted by its CLEAR objective (mode v2_full)
    if(e.t==='proof.checked' && d.ok && (d.mode==='dungeon_clear' || (d.mode==='v2_full' && (s.quests[d.quest]?.objectives||[]).some(o=>o.block==='CLEAR'))))
        assert.ok(s.quests[d.quest]?.clear_credit,id+' clear accepted without its credit');
    if(e.rng_to!=null)assert.ok(e.rng_to>=s.rng.n,id+' RNG');
    if(e.t==='party.member'){
        assert.ok(s.entities[d.who],id+' party identity');
        if(d.mode==='wait')assert.ok(s.places[d.at],id+' waiting place');
    }
    // .281 Etappe 11 (C-1, ENT-143): a fight stance is booked at the engine's threshold and no further (hostile at most
    // -20, ally at least +20, stand_down back to 0: src/delta.js, src/policy.js STANCE); a regard note is held by one of
    // the people of its memory, toward Alaric
    const stance=e.t==='relation.set' ? {h:d.rel?.history?.at(-1),v:d.rel?.value,prev:0} : e.t==='relation.changed' ? {h:d,v:d.value,prev:s.relations?.[d.id]?.value??0} : null;
    if(stance?.h?.kind)assert.equal(stance.v,stance.h.kind==='hostile' ? Math.min(stance.prev,-20) : stance.h.kind==='ally' ? Math.max(stance.prev,20) : 0,id+' fight stance beyond its threshold');
    if(e.t==='memory.recorded' && d.memory?.regard)assert.ok((d.memory.who||[]).includes(d.memory.regard.holder) && d.memory.regard.toward==='pc',id+' regard note of someone not in its moment');
    // .281 Etappe 11 (C-2, ENT-91, ENT-139): a plan is an intention of people of the record (never Alaric) at a known place,
    // its window a span of minutes; a hint about the people here (C) is about a person here: neither is presence
    if(e.t==='thread.set' && d.thread?.kind==='plan'){
        const t=d.thread;
        assert.ok(s.places?.[t.recall_at] && (t.who||[]).length && !(t.who||[]).includes('pc') && t.who.every(x=>s.entities[x]),id+' plan without its place or people');
        if(t.window)assert.ok(Number.isFinite(t.window.from) && t.window.from<t.window.to,id+' plan window');
    }
    const hint=e.t==='outcome.recorded' ? d.outcome?.auth?.hint : null;
    if(hint?.src==='C' && ['person','regard','agenda'].includes(hint.type))assert.ok(s.scene.present.includes(hint.id),id+' C hint about someone not here');
    // .281 Etappe 11 (C-3, ENT-146): an invitation the person declined is not answered again in the same situation (the
    // situation key of party.js invitationSituation): a new answer under another agreement needs a relevant change
    // .282 K13: a decline booked under the old array form of the key is read by the product's own comparison
    // (party.js sameInvitationSituation), not by string equality alone
    const same=(a,b)=>a===b || !!E.party?.sameInvitationSituation?.(s,d.who,a,b);
    if(e.t==='party.agreement' && d.situation && d.answer)
        assert.ok(!Object.values(s.party?.agreements||{}).some(a=>a.id!==d.id && a.who===d.who && a.phase==='declined' && same(a.situation,d.situation)),id+' invitation asked again unchanged after a decline');
}

/** .281 F4a: one record against the running state s – each event checked, then applied to s (no copy). */
export function checkRecord(E,s,events,id){
    const context=recordContext(events,id);
    const minute=s.clock?.minute;
    for(const e of events){
        checkEvent(E,s,e,id,context);
        E.state.applyEvent(s,e);
    }
    // L1: time never runs backwards (a new campaign's start sets its clock once)
    if(Number.isFinite(minute) && !events.some(e=>e.t==='campaign.started'))assert.ok(s.clock.minute>=minute,id+' clock runs backwards');
}

/** One record on its own copy of the state before it (the form the replay and the modern corpus use). */
export function checkEvents(E,prior,events,id){
    checkRecord(E,structuredClone(prior),events,id);
}

/**
 * .281 F4a (Fachplan F §7.2 Stufe 1, §7.3): a whole stored chat in one linear pass. Only what the fold reads counts
 * (host.js messageEvents: active messages, the active swipe; a copy of a record in another swipe's swipe_info is an
 * alternative). Per message: its stored input still matches (S8, inputRecordError), its keys are new to the log
 * (src/validate.js createLogScan: a key in two active messages is a second booking), then checkRecord. Before each
 * player message whose state changed: validateState (S1–S7 included) and the hints (S3). At the end the running state
 * must be the product's own fold of the chat, byte for byte. Returns the hints and what was checked.
 */
export function checkChat(E,chat,label,{states=true}={}){
    const s=E.state.emptyState(), scan=E.validate.createLogScan(), hints=new Set();
    let records=0, validated=-1, boundaries=0;
    const validate=(i)=>{
        // ADAPTED (Arch-P3, area model): a recording made before the area model keeps its hunts without an area (no
        // migration of old saves); exactly those are excepted, every other problem stands
        const historic=new Set(Object.values(s.quests||{}).filter(q=>q.hunt&&!q.hunt.area).map(q=>`quest ${q.id} has no hunting population`));
        assert.deepEqual(E.validate.validateState(s,E.content).filter(p=>!historic.has(p)),[],label+'#'+i+' state');
        for(const h of E.validate.stateHints(s))hints.add(h);
        validated=records; boundaries++;
    };
    for(const [i,m] of chat.entries()){
        const id=label+'#'+i;
        if(states && m?.is_user && records!==validated)validate(i);
        const events=E.host.messageEvents(m);
        if(!events.length)continue;
        assert.equal(E.host.inputRecordError(m,i),null,id+' stored input');
        const seen=scan.problems.length;
        scan.input(m,E.host.rec(m),events,id);
        scan.events(events,id);
        assert.deepEqual(scan.problems.slice(seen),[],id+' log');
        checkRecord(E,s,events,id);
        records++;
    }
    if(states && records!==validated)validate(chat.length);
    const fold=E.host.foldChat(chat);
    assert.equal(E.host.foldBlock(fold),null,label+' fold');
    assert.equal(JSON.stringify(fold.state),JSON.stringify(s),label+' the linear pass is the fold');
    return {state:s,hints:[...hints],records,boundaries};
}
