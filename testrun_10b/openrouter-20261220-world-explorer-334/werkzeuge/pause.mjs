// Test harness only. Let a short-lived speech bubble expire before the next snapshot.
// No UI, tape, request, player or game data is rewritten.
import {Tape} from '/workspace/game/avereth-engine/tools/st_live/live/campaign_calls.mjs';
const begin=Tape.prototype.begin;
Tape.prototype.begin=function(id,expected){
 const step=Number(id.split('/').at(-1));
 if ((process.env.WAIT_BEFORE||'').split(',').map(Number).includes(step)){
  console.error('waiting before UI snapshot',step);
  Atomics.wait(new Int32Array(new SharedArrayBuffer(4)),0,0,7500);
 }
 return begin.call(this,id,expected);
};
