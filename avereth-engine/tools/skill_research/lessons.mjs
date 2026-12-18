// Design experiment. Each witness stands for an already adjudicated, distinct cause.
// No parser, no inference from words, no imitation of the game's ownership checks.
import assert from 'node:assert/strict';

const designs = [
    // Required discipline, demonstrated result, practice, two mutually exclusive applications.
    ['Arcane','absorb','transfer',['Leihlicht','Glasbrief']],
    ['Arcane','break-line','focus',['Brennschrift','Gassenfeuer']],
    ['Martial','hold','brace',['Schleusentor','Rückholseil']],
    ['Martial','close','brake',['Keiltritt','Scharnier']],
    ['Precision','escape','decoy',['Falsche Fährte','Leerstelle']],
    ['Precision','expose','signal',['Nahtleser','Stillzeichen']]
];
function draft(s) {
    if (!s.eligible || !s.safe || s.bound || s.pending) return [];
    const result=[];
    for (const [discipline,outcome,lesson,choices] of designs) {
        const proof=s.facts.find(p=>p.kind==='played' && p.owner===s.id && p.outcome===outcome &&
            p.discipline===discipline && p.effective && s.known.includes(p.skill) &&
            !s.spent.includes(p.root));
        if (!proof) continue;
        const study=s.facts.find(q=>q.owner===s.id && q.kind==='practice' && q.complete &&
            q.lesson===lesson && q.skill===proof.skill && q.root!==proof.root && !s.spent.includes(q.root) &&
            ['mentor','experiment','manual'].includes(q.path));
        if (study) result.push({source:proof.skill,roots:[proof.root,study.root],choices});
    }
    return result;
}
function choose(s, offer, choice) {
    // Abstract slot for this fork only. No ordinary skill limit is implied.
    if (!offer || !draft(s).some(x=>JSON.stringify(x)===JSON.stringify(offer)) ||
        !offer.choices.includes(choice)) return s;
    return {...s,spent:s.spent.concat(offer.roots),bound:{source:offer.source,choice}};
}
const examples=[];
for (const [discipline,outcome,lesson,choices] of designs) {
    const skill='example.'+outcome;
    const play={owner:'pc',root:'enc1',kind:'played',effective:true,skill,discipline,outcome};
    const training={owner:'pc',root:'study1',kind:'practice',complete:true,lesson,skill,path:'mentor'};
    const state={id:'pc',known:[skill],spent:[],eligible:true,safe:true,facts:[play,training]};
    const [offer]=draft(state);
    assert.deepEqual(offer.choices,choices);
    for(const path of ['manual','experiment']) assert.deepEqual(draft({...state,facts:[play,{...training,path}]}),[offer]);
    for(const facts of [Array(99).fill(play),[training],[play,{...training,root:play.root}],
        [play,{...training,path:'rumor'}],[play,{...training,complete:false}],
        [{...play,owner:'friend'},training],[{...play,effective:false},training]]) {
        assert.deepEqual(draft({...state,facts}),[]);
    }
    for (const changes of [{known:[]},{eligible:false},{safe:false},{pending:true},{spent:[play.root]}]) {
        assert.deepEqual(draft({...state,...changes}),[]);
    }
    const a=choose(state,offer,choices[0]), b=choose(state,offer,choices[1]);
    assert.notDeepEqual(a.bound,b.bound);
    assert.equal(choose(a,offer,choices[1]),a);
    assert.equal(choose({...state,facts:[play]},offer,choices[1]).bound,undefined);
    assert.deepEqual(draft({...a,bound:null}),[]);
    examples.push({outcome,lesson,alternatives:[a.bound.choice,b.bound.choice]});
}
console.log(JSON.stringify(examples,null,2));
