// Q3: the player's own text and the text drafts of the hub ("Ansprechen…", "Untersuchen…", "Versuchen…"), the jumps of
// a person card, the Stat Points with own text in the input, "Einladen".
import { bootHost } from './harness/st.mjs';
import { ui } from './harness/ui.mjs';
import { ENGINE, SC, U20, quietLlm, out, check, done } from './harness/lib.mjs';

const host = await bootHost({ engineDir: ENGINE, chats: { market: SC.s07_kampf.chat.slice(0, 25), points: SC.s01_stadt.chat.slice(0, 41), dungeon: SC.s01_stadt.chat.slice(0, 20), town: SC.s01_stadt.chat.slice(0, 74) }, current: 'market', llm: quietLlm() });
const { snap, click } = ui(host);

// ---- A: "Ansprechen…": his own words with the person named, never sent; own text kept; twice / two persons
await host.openPane('present');
const people = host.$$('[data-av-talk]').map((b) => b.dataset.avTalk);
out('A people', people);
let a = snap();
await click(`[data-av-talk="${people[0]}"]`);
const once = host.textarea.value;
check('A "Ansprechen…" writes his words with the person named and sends nothing; focus in the input', /^I speak to .+\. \(Target: .+, .+\.\)$/.test(once) && snap().gens === a.gens && host.doc.activeElement === host.textarea, once);
await click(`[data-av-talk="${people[0]}"]`);
const twice = host.textarea.value;
out('A second click on the same person', twice);
await click(`[data-av-talk="${people[1] || people[0]}"]`);
const third = host.textarea.value;
out('A then another person', third);
check('A (observation) a second "Ansprechen…" appends a second target instead of replacing the first', (third.match(/\(Target:/g) || []).length === 3, `${(third.match(/\(Target:/g) || []).length} targets in the input`);
host.type('I ask about the road north.');
await click(`[data-av-talk="${people[0]}"]`);
check('A own text is kept and the person appended', host.textarea.value.startsWith('I ask about the road north. (Target: '), host.textarea.value);
host.type('');

// ---- B: with a draft chosen "Ansprechen…" is refused (the draft and the input stay)
await host.openPane('travel');
host.$$('#avereth-travel [data-avereth-travel]').find((x) => !x.disabled).click(); await host.settle(5);
await host.openPane('present');
await click(`[data-av-talk="${people[0]}"]`);
check('B with a draft chosen: refused, nothing written', host.textarea.value === '' && /Vorhandene Eingabe oder Auswahl zuerst abschließen/.test(host.status()) && host.chip()?.startsWith('Reise:'));
host.$('#avereth-action-clear').click(); await host.settle(5);

// ---- C: person card jumps: "Handel" opens the trade pane with that person; "Geben…" the inventory with the recipient
const trader = host.$('[data-av-trade-with]')?.dataset.avTradeWith;
a = snap();
if (trader) {
    await click(`[data-av-trade-with="${trader}"]`); await host.settle(120);
    check('C "Handel" opens the trade pane with that person, nothing sent', host.pane('trade').open && host.$('#avereth-trade select[aria-label="Gegenpartei"]').value === trader && snap().gens === a.gens, host.$('#avereth-trade select[aria-label="Gegenpartei"]').value);
}
await host.openPane('present');
const giveTo = host.$$('[data-av-give-to]').map((b) => b.dataset.avGiveTo).at(-1);
await click(`[data-av-give-to="${giveTo}"]`);
const item = host.$('[data-av-give]')?.dataset.avGive;
await click(`[data-av-give="${item}"]`);
check('C "Geben…" of a card opens the inventory; the give row starts with that person', host.pane('inventory').open && host.$(`[data-av-give-select="${item}"]`)?.value === giveTo && snap().gens === a.gens);
host.tab('inventory').click(); await host.settle(5);

// ---- D: "Angreifen…" marks only: no draft, nothing sent, the pane closes, "Kampf beginnen" opens with the mark
await host.openPane('present');
const foe = host.$('[data-av-attack]')?.dataset.avAttack;
a = snap();
if (foe) {
    await click(`[data-av-attack="${foe}"]`);
    const startOpen = host.$('.avereth-combat-start')?.open, pressed = host.$(`[data-avereth-aim="${foe}"]`)?.getAttribute('aria-pressed');
    check('D "Angreifen…" marks the target only: no draft, no hint, nothing sent', host.chip() === null && snap().gens === a.gens && startOpen === true && pressed === 'true' && /Ziel markiert/.test(host.status()), `${host.status()}`);
    // the mark alone does not hold back a system action or a typed turn
    await host.openPane('inventory');
    out('D after the mark: Benutzen', await click('[data-av-use-now]')); await host.idle();
    check('D a mark holds back no other action', snap().user === a.user + 1, snap().lastUser?.mes);
}

// ---- E: Stat Points: own text in the input refuses "#assign" and keeps the chosen points
await host.openChat('points'); await host.idle();
await host.openPane('sheet');
const stat = host.$('[data-av-pt-plus]')?.dataset.avPtPlus;
await click(`[data-av-pt-plus="${stat}"]`);
host.type('Hm.');
await click('[data-av-assign]');
a = snap();
await click('[data-av-assign-yes]');
let b = snap();
check('E own text: "Ja, verteilen" is refused, the points stay chosen, the text stays', b.gens === a.gens && b.input === 'Hm.' && /Eingabetext zuerst senden oder leeren/.test(b.status) && /\+1/.test(host.$('.av-pt-n')?.textContent || host.pane('sheet').textContent), b.status);
host.type('');
await click('[data-av-assign]'); await click('[data-av-assign-yes]'); await host.idle();
b = snap();
check('E empty input: one atomic #assign, no model call', b.user === a.user + 1 && /^#assign [A-Z]{3} 1$/.test(b.lastUser.mes) && b.calls === a.calls, b.lastUser?.mes);

// ---- F: known features as drafts of his own words (catalog §3.5): appended as a line, never sent
await host.openChat('dungeon'); await host.idle();
await host.openPane('present');
const drafts = host.$$('#avereth-present [data-avereth-draft]').map((x) => [x.textContent, x.getAttribute('data-avereth-draft')]);
out('F draft buttons', drafts.slice(0, 4));
if (drafts.length) {
    host.type('I keep my staff ready.');
    a = snap();
    await click('#avereth-present [data-avereth-draft]');
    await click('#avereth-present [data-avereth-draft]');
    check('F a feature draft is appended once as its own line; own text kept; nothing sent', host.textarea.value === `I keep my staff ready.\n${drafts[0][1]}` && snap().gens === a.gens, JSON.stringify(host.textarea.value));
    host.type('');
}
out('dom errors', host.doc._errors.map((e) => String(e.stack).split('\n').slice(0, 2).join(' | ')));
out('emitter errors', host.eventSource.errors.map((e) => [e.event, String(e.err.stack).split('\n').slice(0, 2).join(' | ')]));
out('toasts', host.toasts);
done();
process.exit(0);
