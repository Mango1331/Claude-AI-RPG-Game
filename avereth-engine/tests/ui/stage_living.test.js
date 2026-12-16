import test from 'node:test';
import assert from 'node:assert/strict';
import {intention} from '../../src/ui/stage/living.js';
import {presentation} from '../../src/ui/stage/presentation.js';

test('Ambient verbs are attempts. Never read a result, a quoted search, a slash command or a negation as success',()=>{
    for(const [mes,expected] of [
        ['I search for wolf tracks','trail'],['Ich suche nach Spuren.','trail'],['Ich erkunde die Höhle','scout'],
        ['*i look at the questboard*','scout'],['I actively track and search for the adult bear','trail'],
        ['I study the markings','study'],['Ich frage Sera','speak'],['„Ich suche …“','speak'],['Raste am Ufer','ease'],
        ['Ich suche nicht',''],['#guild register',''],['/go',''],['There was a trail',''],['I won!','']
    ]){
        assert.equal(intention({mes,is_user:true}),expected,mes);
        assert.equal(intention({mes,is_user:false}),'');
        assert.equal(intention({mes,is_user:true,avereth_unplayed:true}),'');
    }
});
test('Reading, editing an input in place, cancelling or committing a routine action do not leave a running gesture',()=>{
    const s=presentation({replaceChildren(){}},{},{}),chat=[{is_user:true,mes:'Ich lerne'}];
    assert.equal(s.gesture(chat),'');
    s.start(chat,0);
    assert.equal(s.gesture(chat),'study');
    chat[0].mes='Ich frage';
    assert.equal(s.gesture(chat),'');
    s.start(chat,0);s.cancel();
    assert.equal(s.gesture(chat),'');
    s.start(chat,0);s.commit({chat,index:0,narrated:false});
    assert.equal(s.gesture(chat),'');
});
