// Probe I (Q6): giving up at the desk (s01_stadt@15) and on the road (@17): the slip, the pane texts, and what the pane
// says about the slip afterwards.
import { ROOT, content, SC, foldChat, rec, typed, booked, resolved, outcome, AI } from './h.mjs';
const { questsModel, inventoryModel } = await import(`${ROOT}/src/ui/model/panes.js`);
const { questsHtml } = await import(`${ROOT}/src/ui/view/hub.js`);
const out = {};
for (const n of [15, 17]) {
  const a = structuredClone(SC.s01_stadt.chat.slice(0, n)), s = foldChat(a).state;
  const q = Object.values(s.quests).find((x) => x.kind === 'guild_contract' && x.status === 'active');
  const slipsBefore = Object.values(s.objects).filter((o) => (o.for_quests || []).includes(q.id)).map((o) => [o.id, o.kind, o.holder?.entity || o.holder?.loc]);
  const v = AI.validateActionSelection({ id: 'x', kind: 'quest.abandon', quest: q.id }, s, content);
  const confirmText = (questsHtml(questsModel(s, content), { confirm: q.id }).match(/Wirklich aufgeben\?[^<]*/) || [''])[0];
  await typed(a, { kind: 'quest.abandon', quest: q.id }, { text: `Aufgeben: ${q.title}` });
  const t = foldChat(a).state;
  const slipsAfter = Object.values(t.objects).filter((o) => (o.for_quests || []).includes(q.id)).map((o) => [o.id, o.kind, o.holder?.entity || o.holder?.loc]);
  const inv = inventoryModel(t, content, { usable: [] });
  const slipRow = inv.groups.flatMap((g) => g.items).find((i) => slipsAfter.some((x) => x[0] === i.id));
  out[n] = { at: s.scene.at, preview: v.preview, confirmText, resolved: resolved(a), line: outcome(a)?.actions?.[0]?.slice(0, 200), status: t.quests[q.id].status, slipsBefore, slipsAfter, slipRowAfter: slipRow ? { quest: slipRow.quest ?? null, drop: slipRow.drop ?? null, keys: Object.keys(slipRow) } : null };
}
console.log(JSON.stringify(out, null, 1));
