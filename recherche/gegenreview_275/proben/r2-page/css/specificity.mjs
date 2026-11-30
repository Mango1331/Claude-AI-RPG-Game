// r2-page (C): who wins the hover, focus, pressed and disabled states of the buttons INSIDE messages (Guild board
// "Annehmen", combat HUD skill and target buttons, draft buttons): the nested state rules of build .161 (style.css:185-195)
// or the design-system rules of E2 (style.css:401-405)? Specificity per Selectors 4 (:is/:not/:has = most specific
// argument, :where = 0) and CSS Nesting 1 ("&" = the most specific selector of the parent rule's list, as :is()).
// css-what is read from the SillyTavern sandbox's node_modules (parser only; nothing installed).
import { createRequire } from 'node:module';
import fs from 'node:fs';
const require = createRequire(import.meta.url);
const { parse } = require('/tmp/claude-0/-home-user-Claude-AI-RPG-Game/03cc9e30-4747-5268-b433-1a213f9614d1/scratchpad/r275/st_sandbox/SillyTavern/node_modules/css-what/lib/commonjs/index.js');
const add = (a, b) => [a[0] + b[0], a[1] + b[1], a[2] + b[2]];
const cmp = (a, b) => a[0] - b[0] || a[1] - b[1] || a[2] - b[2];
const max = (list) => list.reduce((m, s) => (cmp(s, m) > 0 ? s : m), [0, 0, 0]);
function specOfComplex(tokens, amp) {
  let s = [0, 0, 0];
  for (const t of tokens) {
    if (t.type === 'tag') s = add(s, [0, 0, 1]);
    else if (t.type === 'universal') { /* 0 */ }
    else if (t.type === 'attribute') s = add(s, t.name === 'id' && t.action === 'equals' && !t.ignoreCase && t._id ? [1, 0, 0] : (t.name === 'class' && t.action === 'element' ? [0, 1, 0] : t.name === 'id' && t.action === 'equals' ? [1, 0, 0] : [0, 1, 0]));
    else if (t.type === 'pseudo') {
      if (['is', 'not', 'has', 'matches'].includes(t.name)) s = add(s, max(t.data.map((c) => specOfComplex(c, amp))));
      else if (t.name === 'where') { /* 0 */ }
      else s = add(s, [0, 1, 0]);
    } else if (t.type === 'pseudo-element') s = add(s, [0, 0, 1]);
    else if (t.type === 'descendant' || t.type === 'child' || t.type === 'sibling' || t.type === 'adjacent') { /* combinator */ }
  }
  return s;
}
// css-what reads "#x" as attribute id equals and ".x" as attribute class element: map both
const spec = (sel, amp = null) => {
  const ampSel = sel.includes('&') ? sel.replaceAll('&', ':is(__AMP__)') : sel;
  const parsed = parse(ampSel.replace(':is(__AMP__)', ':is(.__amp__)'));
  return parsed.map((complex) => {
    let s = specOfComplex(complex, amp);
    if (sel.includes('&')) s = add(add(s, [0, -1, 0]), amp); // replace the placeholder class by the nesting selector's specificity
    return s;
  });
};
const css = fs.readFileSync(process.argv[2], 'utf8').split('\n');
const ln = (needle) => css.findIndex((l) => l.includes(needle)) + 1;
const lnLast = (needle) => css.findLastIndex((l) => l.includes(needle)) + 1;
const parent = ':is(.avereth-action-composer, .avereth-action-controls, #avereth-party-panel) button, .mes_text button:is([data-avereth-quest], [data-avereth-select-skill], [data-avereth-select-target], .avereth-draft, .custom-avereth-draft)';
const parentSpecs = spec(parent);
const amp = max(parentSpecs);
console.log(`.161 parent list (style.css:${ln(':is(.avereth-action-composer, .avereth-action-controls, #avereth-party-panel) button,')}): specificities ${JSON.stringify(parentSpecs)} -> "&" counts as ${JSON.stringify(amp)}`);
const NEW = '.mes_text button:is([data-avereth-quest], [data-avereth-select-skill], [data-avereth-select-target], [data-avereth-target-choice], .avereth-draft, .custom-avereth-draft)';
const pairs = [
  ['hover', '&:hover:enabled', '{ background: #000; color: #fff; text-decoration: underline; }', `${NEW}:hover:enabled`, '{ background: var(--av-btn-hover); border-color: var(--av-gold); color: var(--av-ink); text-decoration: none; }'],
  ['pressed', '&[aria-pressed="true"]', '{ box-shadow: inset 0 0 0 2px #fff; font-weight: bold; }', '.mes_text button:is([data-avereth-select-skill], [data-avereth-select-target])[aria-pressed="true"]', '{ background: var(--av-btn-on); border-color: var(--av-gold-hi); box-shadow: inset 0 0 0 1px var(--av-gold-hi), 0 0 10px …; font-weight: 600; }'],
  ['focus', '&:focus-visible', '{ outline: 2px solid #000; outline-offset: 2px; box-shadow: 0 0 0 2px #fff, 0 0 0 6px #fff; }', `${NEW}:focus-visible`, '{ outline: none; box-shadow: var(--av-focus); }'],
  ['disabled', '&:disabled', '{ border-style: dashed; cursor: not-allowed; }', '.mes_text button:is([data-avereth-quest], [data-avereth-select-skill], [data-avereth-select-target], [data-avereth-target-choice]):disabled', '{ opacity: .45; cursor: not-allowed; border-style: solid; }'],
];
for (const [state, oldSel, oldDecl, newSel, newDecl] of pairs) {
  const o = spec(oldSel, amp)[0], n = spec(newSel)[0];
  const w = cmp(o, n) > 0 ? '.161 WINS' : cmp(o, n) < 0 ? 'E2 wins' : 'tie (later wins: E2)';
  console.log(`\n${state}: .161 (style.css:${ln(oldSel.replace('&', '  &'))}) ${oldSel} ${JSON.stringify(o)} ${oldDecl}\n       E2  (style.css:${lnLast(newSel.slice(-40))}) ${JSON.stringify(n)} ${newDecl}\n       -> ${w} for every property both set`);
}
// the same states of the composer's own buttons and of the fight controls moved into the last fight message
for (const s of ['#avereth-action-composer.av-ui button:hover:enabled', '#avereth-action-composer.av-ui button:focus-visible', '#avereth-action-composer.av-ui button[aria-pressed="true"]', '#chat .avereth-action-controls.av-ui button:hover:enabled', '#chat .avereth-action-controls.av-ui button:focus-visible'])
  console.log(`control: ${s} ${JSON.stringify(spec(s)[0])} vs .161 & state ${JSON.stringify(add(amp, [0, s.includes(':hover:enabled') ? 2 : 1, 0]))}`);
