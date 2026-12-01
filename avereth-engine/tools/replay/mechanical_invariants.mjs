import assert from 'node:assert/strict';

// The mechanical Prüfer of stored records (replay, the modern corpus, tests). Fachplan F §7.2 (.281 F4a): "check, then
// apply". checkRecord checks each event of one record against the running state right before it is applied and then
// applies it to that same state, so a whole chat is one linear pass (checkChat) without a copy of the state per record
// (that copy made the Prüfer 66 s at 5,000 messages, Beleg 07 §7). checkEvents keeps its old form: one record on its own
// copy of the state before it (replay of a single case, tools/replay/modern.mjs).

/** What one record must hold as a whole: each priced purchase, sale and Guild receipt has its own booked change. */
function recordContext(events, id) {
    const closures = new Set(events.filter(e => e.t === 'quest.status' && e.d.to === 'completed').map(e => e.d.id));
    // Match each priced purchase, sale and guild receipt to its own booked change.
    // Other legitimate changes (e.g. an involuntary loss) have their own product paths.
    const booked = events.filter(e => e.t === 'coin.changed' && e.d.id === 'pc').map(e => e.d.delta);
    for (const {t,d} of events) {
        if (t !== 'transaction.completed' || !(d.cp > 0)) continue;
        const signed = d.to === 'pc' ? d.cp : d.offer && d.seller ? -d.cp : null;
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
    if(e.t==='coin.changed' && Number.isInteger(d.delta))assert.equal(d.value,sheet.coin_cp+d.delta,id+' money');
    if(e.t==='xp.changed')assert.equal(d.xp,sheet.xp+d.amount,id+' XP');
    if(e.t === 'transaction.completed' && d.from === 'guild' && d.quest) {
        assert.ok(closures.has(d.quest) && !guildPaid.has(d.quest), id+' guild settlement');
        assert.equal(d.cp, s.quests[d.quest]?.payout_cp, id+' amount of guild payout');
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
    // .281 F0 (ENT-340): a contract is created once; the fold reads a stored repetition as before (with an audit note
    // on the contract, src/v4/domain.js), the checker refuses it
    if (e.t === 'quest.created') assert.ok(!s.quests[d.quest?.id], id+' contract created twice');
    if(e.t === 'object.moved' && d.split) assert.ok(!s.objects[d.split], id+' existing split object');
    if(e.t==='level.up'){
        assert.equal(d.level,sheet.level+1,id+' level');
        assert.equal(d.xp_after,sheet.xp-sheet.level*E.content.rules.progression.xp_to_next_per_level,id+' XP carry');
    }
    if(e.t==='object.moved' && d.qty!=null)assert.ok(d.qty>0 && d.qty<=s.objects[d.id].qty,id+' ownership');
    if(e.t==='quest.status' && d.to==='completed')assert.notEqual(s.quests[d.id]?.status,'completed',id+' repeated settlement');
    if(e.t==='party.claim' && (d.paid||0)>(s.party?.claims?.[d.id]?.paid||0))assert.notEqual(s.entities[d.who]?.status,'dead',id+' deceased creditor');
    // .281 F4a (Fachplan F §7.2 Stufe 1, §7.4): a party claim is paid at most what it is owed; a body is looted once and
    // only an encounter that is running ends (L3); a career source is recorded once (src/v4/feats.js notes a repetition)
    if(e.t==='party.claim')assert.ok(Number.isInteger(d.paid) && d.paid>=0 && d.paid<=d.amount,id+' party claim paid beyond what it is owed');
    if(e.t==='entity.updated' && d.set?.looted)assert.ok(s.entities[d.id] && !s.entities[d.id].looted,id+' looted twice');
    if(e.t==='encounter.ended')assert.ok(s.encounter && s.encounter.id===d.id,id+' encounter ended twice or not running');
    if(e.t==='career.recorded')assert.ok(!s.career?.seen?.[d.source],id+' career source recorded twice');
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
    if(e.t==='proof.checked' && d.ok && d.mode==='dungeon_clear')assert.ok(s.quests[d.quest]?.clear_credit,id+' clear accepted without its credit');
    if(e.rng_to!=null)assert.ok(e.rng_to>=s.rng.n,id+' RNG');
    if(e.t==='party.member'){
        assert.ok(s.entities[d.who],id+' party identity');
        if(d.mode==='wait')assert.ok(s.places[d.at],id+' waiting place');
    }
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
        assert.deepEqual(E.validate.validateState(s,E.content),[],label+'#'+i+' state');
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
