import { U20, content, foldChat, rec, prepareGenerationAsync } from './lib.mjs';
for (const to of ['loc.alderwatch.market_square', 'loc.alderwatch.verge']) {
  const chat = structuredClone(U20.chat.slice(0, 51));
  const answers = structuredClone(U20.answers['49']);
  const q = 'then go on to the market';
  const p = JSON.parse(answers[0].content); p.commands[2] = { seq: 3, type: 'go', to, quote: q }; answers[0].content = JSON.stringify(p);
  chat[49].mes = chat[49].mes.replace('turn the quest in', q);
  delete chat[49].extra.avereth;
  const seen = [];
  const r = await prepareGenerationAsync(chat, content, { type: 'normal', llm: async ({ purpose, messages }) => { seen.push(purpose + ':' + String(messages?.at?.(-1)?.content || '').slice(-300).replace(/\s+/g, ' ')); return answers.shift()?.content ?? '{}'; } });
  console.log(to, 'action', r.action, '|', (r.notice || '').slice(0, 80));
  for (const s of seen) console.log('   call', s.slice(0, 300));
}
