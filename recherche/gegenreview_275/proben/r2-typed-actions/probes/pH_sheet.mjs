// Probe H (Q2): the Charakter pane's two steps for the developments (s10_charakter@83: the evolution and the class choice).
import { ROOT, content, SC, foldChat } from './h.mjs';
const { growthModel } = await import(`${ROOT}/src/ui/model/growth.js`);
const { sheetModel } = await import(`${ROOT}/src/ui/model/panes.js`);
const { sheetHtml } = await import(`${ROOT}/src/ui/view/hub.js`);
const s = foldChat(SC.s10_charakter.chat.slice(0, 83)).state, g = growthModel(s, content), m = sheetModel(s, content);
const EVO = g.offers.find((o) => o.kind === 'skill').id, CLS = g.offers.find((o) => o.kind === 'class');
const yes = (h) => (h.match(/data-av-(accept|decline)-yes="[^"]+"/g) || []);
const txt = (h) => (h.match(/<span class="av-confirm" role="group"><span>([^<]+)<\/span>/g) || []).map((x) => x.replace(/<[^>]+>/g, ''));
const out = {
  first: yes(sheetHtml(m, g, {})),
  acceptEvo: { yes: yes(sheetHtml(m, g, { confirm: { kind: 'accept', id: EVO } })), text: txt(sheetHtml(m, g, { confirm: { kind: 'accept', id: EVO } })) },
  declineEvo: { yes: yes(sheetHtml(m, g, { confirm: { kind: 'decline', id: EVO } })), text: txt(sheetHtml(m, g, { confirm: { kind: 'decline', id: EVO } })) },
  chooseClass: { yes: yes(sheetHtml(m, g, { confirm: { kind: 'accept', id: CLS.options[0].id } })), text: txt(sheetHtml(m, g, { confirm: { kind: 'accept', id: CLS.options[0].id } })) },
  laterClass: { yes: yes(sheetHtml(m, g, { confirm: { kind: 'decline', id: CLS.id } })), text: txt(sheetHtml(m, g, { confirm: { kind: 'decline', id: CLS.id } })) },
  classDecision: { id: CLS.id, what: s.decisions.find((d) => d.id === CLS.id).what ?? null, skill: !!s.decisions.find((d) => d.id === CLS.id).skill, passive: !!s.decisions.find((d) => d.id === CLS.id).passive },
};
// the composer's offerName (action_composer.js:268-269), applied as written to the class decision id
const offerName = (id) => { const d = (s?.decisions || []).find((x) => x.id === id); if (d) return d.skill?.name || d.passive?.name || d.what || id; const o = (s?.decisions || []).find((x) => x.kind === 'class')?.options?.find((x) => x.id === id); return o?.name || id; };
out.draftLabels = { later: `Ablehnen: ${offerName(CLS.id)}`, choose: `Annehmen: ${offerName(CLS.options[0].id)}`, evo: `Annehmen: ${offerName(EVO)}` };
console.log(JSON.stringify(out, null, 1));
