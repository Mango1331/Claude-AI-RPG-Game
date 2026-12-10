import test from 'node:test';
import assert from 'node:assert/strict';
import { loadGuide } from '../../tools/st_live/live/guide.mjs';
import { llmPlayer } from '../../tools/st_live/live/players.mjs';

const guide = loadGuide('natural_helper_progression');
const view = { messages: [], hud: '', toasts: [] };

for (const [name, fetchImpl, cause] of [
    ['HTTP 429', async () => Response.json({error:{message:'upstream rate limit'}},{status:429}), 'remote_unknown'],
    ['timeout', async () => { throw new DOMException('Aborted','AbortError'); }, 'remote_unknown'],
    ['HTTP 401', async () => Response.json({error:{message:'unauthorized'}},{status:401}), 'provider_rejected'],
]) {
    test(`LLM player stops after one ${name} request with an empty next input`, async () => {
        let requests = 0;
        const records = [];
        const player = llmPlayer({guide, username:'Alaric', url:'https://example.invalid/v1', model:'mock',
            fetchImpl: async () => { requests++; return fetchImpl(); }, record: row => records.push(row)});
        const result = await player.decide(view,{turn:1,maxTurns:3});
        assert.equal(requests,1);
        assert.equal(result.stop,true);
        assert.equal(result.harness,true);
        assert.equal(result.message,'');
        assert.match(result.stop_reason,new RegExp(name));
        assert.equal(records[0].cause,cause);
        assert.equal(player.notes.length,0);
    });
}

test('a completed malformed decision can be repaired without sending an in-game message', async () => {
    const requests = [];
    const completed = content => Response.json({choices:[{message:{content},finish_reason:'stop'}]});
    const player = llmPlayer({guide, username:'Alaric', url:'https://example.invalid/v1', model:'mock',
        fetchImpl: async (_url, {body}) => {
            requests.push(JSON.parse(body));
            return completed(requests.length === 1 ? 'bad JSON' : '{"message":"I wait.","stop":false}');
        }});
    const result = await player.decide(view,{turn:1,maxTurns:3});
    assert.equal(requests.length,2);
    assert.match(requests[1].messages.at(-1).content,/could not be used/);
    assert.equal(result.message,'I wait.');
});

// Mechanik-Naturtest HUD-04 (M3-W-32041 turn 43): three answers with his turn in plain words and the JSON frame lost
test('three invalid JSON answers: the plain words of his turn in the last one are sent, marked salvaged; nothing else is guessed', async () => {
    const answers = ["I keep downwind and creep toward Wolf G while it's still distracted.\n\n\"intent\":\"Ambush\",\"stop\":false,\"observations\":\"\"}",
        "I keep to the wind's advantage and start the fight on the distracted Wolf G.\n\n\"intent\":\"Ambush\",\"stop\":false}",
        "I keep to the wind's advantage and open the fight on the unaware Wolf G with an ambush thrust."];
    const records = [];
    let n = 0;
    const player = llmPlayer({guide, username:'Alaric', url:'https://example.invalid/v1', model:'mock', record: row => records.push(row),
        fetchImpl: async () => Response.json({choices:[{message:{content:answers[n++]},finish_reason:'stop'}]})});
    const result = await player.decide(view,{turn:43,maxTurns:80});
    assert.equal(n,3);
    assert.equal(result.stop,false);
    assert.equal(result.salvaged,true);
    assert.equal(result.message,"I keep to the wind's advantage and open the fight on the unaware Wolf G with an ambush thrust.");
    assert.equal(result.hud,undefined);
    assert.deepEqual(records.map((r) => r.cause ?? null), ['invalid_json','invalid_json','invalid_json',null]);
    assert.equal(records.at(-1).strategy,'salvage');
    assert.equal(player.notes.at(-1).message,result.message);
});

test('HUD-04 guard: three answers with nothing but a broken JSON object still end the run as a harness failure', async () => {
    const player = llmPlayer({guide, username:'Alaric', url:'https://example.invalid/v1', model:'mock',
        fetchImpl: async () => Response.json({choices:[{message:{content:'{"message": "I wait.", "stop": '},finish_reason:'stop'}]})});
    const result = await player.decide(view,{turn:1,maxTurns:3});
    assert.equal(result.stop,true);
    assert.equal(result.harness,true);
    assert.match(result.stop_reason,/invalid_json, invalid_json, invalid_json/);
});
