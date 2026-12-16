const E='/home/user/a0/avereth-engine/';
const { loadContent } = await import(E+'tests/helpers.js');
const { Chat4 } = await import(E+'tests/v4/harness.js');
const R = await import(E+'src/v4/runtime.js');
const content = await loadContent();
const g = new Chat4(content);
console.log('campaignPath', R.campaignPath(g.chat, undefined), 'campaignSupport', R.campaignSupport(g.chat)?.reason);
await g.player('I walk over to the stall and look around.', []);
console.log('purposes', g.calls.map(c=>c.purpose));
