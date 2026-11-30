// Q1–Q5: the typed actions of the hub on the real index.js: immediate (when the input is empty), draft, confirmation;
// revision binding (base_revision); the default mode (F5) and where a changed mode is stored; the player's own text.
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { bootHost } from './harness/st.mjs';
import { ui } from './harness/ui.mjs';
import { ENGINE, SC, quietLlm, out, check, done } from './harness/lib.mjs';

const { actionPrefix } = await import(pathToFileURL(path.join(ENGINE, 'src/action_input.js')).href);
const host = await bootHost({ engineDir: ENGINE, chats: { hall: SC.s01_stadt.chat.slice(0, 67), market: SC.s07_kampf.chat.slice(0, 25), growth: SC.s10_charakter.chat.slice(0, 83), town: SC.s01_stadt.chat.slice(0, 74) }, current: 'hall', llm: quietLlm() });
const { snap, delta, click } = ui(host);
const settings = () => host.ctx.extensionSettings.avereth;
const lastInput = () => host.chat.findLast((m) => m.is_user)?.extra?.avereth_action_input || null;

// ---- A: "Abgeben" with own text in the input: a draft waits, nothing is sent, the text stays; mode "nur Rollenspiel"
await host.openPane('quests');
const quest = host.$('[data-av-turnin]').dataset.avTurnin;
host.type('"Here is the proof," Alaric says.');
let a = snap();
out('A click Abgeben', await click(`[data-av-turnin="${quest}"]`));
let b = snap();
out('A', delta(a, b));
check('A own text + immediate action: a draft waits, nothing sent, text kept', b.chip?.startsWith('Abgeben:') && b.input === a.input && b.gens === a.gens);
check('A F5: the pane draft starts as "Text ist nur Rollenspiel"', host.$('#avereth-action-mode').value === 'hud_roleplay');
// a second immediate action while the draft waits: refused, the first draft stays
out('A click board', await click('[data-av-board]'));
check('A a second typed action is refused while a draft waits', /Eine andere Aktion ist bereits gewählt/.test(host.status()) && host.chip() === b.chip, host.status());
// F5: the mixed mode is selectable for this draft and does NOT become the stored default of fight/board drafts
const mode = host.$('#avereth-action-mode');
const stored0 = settings().actionTextMode, saves0 = host.counters.settingsSaves;
mode.value = 'hud_free'; mode.dispatchEvent(new Event('change', { bubbles: true })); await host.settle(5);
check('F5 mixed mode selectable for a pane draft; the stored default (actionTextMode) is untouched', mode.value === 'hud_free' && settings().actionTextMode === stored0 && host.counters.settingsSaves === saves0, `stored=${stored0}`);
mode.value = 'hud_roleplay'; mode.dispatchEvent(new Event('change', { bubbles: true })); await host.settle(5);
// send: his text and the typed selection in one message, bound to the revision before it; no planner call
const base = actionPrefix(host.chat);
a = snap();
host.enter();
await host.idle();
b = snap();
out('A sent', delta(a, b));
const inA = lastInput();
check('A sent: one message with his text, selection quest.turn_in, hud_roleplay, base_revision of the chat before it, no plan call', b.user === a.user + 1 && b.lastUser.mes === '"Here is the proof," Alaric says.' && inA?.selection.kind === 'quest.turn_in' && inA.mode === 'hud_roleplay' && inA.base_revision === base && !b.calls.includes('plan') && b.narrated === a.narrated + 1);
check('A the draft and the input are empty after the send', host.chip() === null && host.textarea.value === '');

// ---- B: the board with an empty input: sent at once, labelled, hud_roleplay
await host.openPane('quests');
a = snap();
out('B click board', await click('[data-av-board]'));
await host.idle();
b = snap();
check('B empty input: "Gildenbrett lesen" is sent at once as a typed turn (board.read, hud_roleplay)', b.user === a.user + 1 && b.lastUser.mes === 'Gildenbrett lesen' && lastInput()?.selection.kind === 'board.read' && lastInput()?.mode === 'hud_roleplay', JSON.stringify(b.lastUser));

// ---- C: giving up asks again; cancel sends nothing; a stale world refuses
await host.openChat('market'); await host.idle();
await host.openPane('quests');
const q2 = host.$('[data-av-abandon]')?.dataset.avAbandon;
a = snap();
out('C Aufgeben…', await click(`[data-av-abandon="${q2}"]`));
const rowShown = !!host.$(`[data-av-abandon-yes="${q2}"]`), focusNo = host.doc.activeElement?.hasAttribute?.('data-av-abandon-no');
out('C Abbrechen', await click(`[data-av-abandon-no="${q2}"]`));
b = snap();
check('C "Aufgeben…" asks again in the row (focus on "Abbrechen"); cancel sends nothing and returns the focus', rowShown && focusNo && !host.$('[data-av-abandon-yes]') && b.gens === a.gens && host.doc.activeElement?.dataset?.avAbandon === q2);

// ---- D: handing over (market): "Geben…" asks, "Übergeben" sends a typed give with its story
await host.openChat('market'); await host.idle();
await host.openPane('inventory');
const item = host.$('[data-av-give]').dataset.avGive;
a = snap();
out('D Geben…', await click(`[data-av-give="${item}"]`));
const rowD = !!host.$(`[data-av-give-yes="${item}"]`);
const to = host.$(`[data-av-give-select="${item}"]`).value;
check('D "Geben…" sends nothing by itself', rowD && snap().gens === a.gens);
out('D Übergeben', await click(`[data-av-give-yes="${item}"]`));
await host.idle();
b = snap();
check('D "Übergeben" sends one typed give to the chosen person (hud_roleplay, no planner)', b.user === a.user + 1 && lastInput()?.selection.kind === 'give' && lastInput().selection.to === to && lastInput().mode === 'hud_roleplay' && !b.calls.slice(a.calls.length).includes('plan'), JSON.stringify(lastInput()?.selection));

// ---- E: "Benutzen…" of a tool is a draft (no send); learning is a draft; both hud_roleplay; travel replaces travel only
await host.openPane('inventory');
const tool = host.$('[data-av-use-turn]')?.dataset.avUseTurn;
a = snap();
out('E Benutzen…', await click(`[data-av-use-turn="${tool}"]`));
b = snap();
check('E "Benutzen…" (a turn of its own) is a draft, not sent', b.chip?.startsWith('Benutzen:') && b.gens === a.gens, b.chip);
await host.openPane('travel');
const opts = host.$$('#avereth-travel [data-avereth-travel]').filter((x) => !x.disabled);
opts[0].click(); await host.settle(5);
check('E a travel choice does not replace another kind of draft', host.chip()?.startsWith('Benutzen:') && /Eine andere Aktion ist bereits gewählt/.test(host.status()), host.status());
host.$('#avereth-action-clear').click(); await host.settle(5);
host.$$('#avereth-travel [data-avereth-travel]').filter((x) => !x.disabled)[0].click(); await host.settle(5);
const first = host.chip();
host.$$('#avereth-travel [data-avereth-travel]').filter((x) => !x.disabled)[1].click(); await host.settle(5);
check('E a travel choice replaces a travel choice (a draft, nothing sent)', first?.startsWith('Reise:') && host.chip()?.startsWith('Reise:') && host.chip() !== first && snap().gens === b.gens, `${first} -> ${host.chip()}`);
check('E travel draft: "Text ist nur Rollenspiel" by default', host.$('#avereth-action-mode').value === 'hud_roleplay');
// a stale draft: the world changes under the draft (a system action is not possible with a draft: use a typed message)
host.$('#avereth-action-clear').click(); await host.settle(5);

// ---- F: Charakter pane: an offer asks again; "Ja" sends development.accept; points: own text keeps the allocation
await host.openChat('growth'); await host.idle();
await host.openPane('sheet');
const offer = host.$$('[data-av-accept]').map((x) => x.dataset.avAccept);
out('F offers', offer);
a = snap();
out('F Annehmen…/Wählen…', await click(`[data-av-accept="${offer[0]}"]`));
check('F accepting asks again (focus on "Abbrechen"), nothing sent', !!host.$(`[data-av-accept-yes="${offer[0]}"]`) && host.doc.activeElement?.hasAttribute?.('data-av-growth-no') && snap().gens === a.gens);
out('F Ja', await click(`[data-av-accept-yes="${offer[0]}"]`));
await host.idle();
b = snap();
check('F "Ja" sends one typed development.accept (hud_roleplay)', b.user === a.user + 1 && lastInput()?.selection.kind === 'development.accept' && lastInput().selection.offer === offer[0] && lastInput().mode === 'hud_roleplay', JSON.stringify([b.lastUser?.mes, lastInput()?.selection]));

out('dom errors', host.doc._errors.map((e) => String(e.stack).split('\n').slice(0, 2).join(' | ')));
out('emitter errors', host.eventSource.errors.map((e) => [e.event, String(e.err.stack).split('\n').slice(0, 2).join(' | ')]));
out('toasts', host.toasts);
done();
process.exit(0);
