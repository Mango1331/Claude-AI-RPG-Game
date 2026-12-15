// The shop counter and its small wares are original engravings. Only the name
// of an already disclosed item determines its icon. Use a parcel if ambiguous.
import { propType } from './portraits.js';

const studs = Array.from({length: 16}, (_, i) =>
    `<circle cx="${26 + i * 36.5}" cy="65" r="2.5"/>`).join('');
const woodgrain = Array.from({length: 9}, (_, i) =>
    `<path d="M${65 + 52*i} 11q${i%2 ? 11 : -14} 4 44 3t16 5m-38 5 36 2m-5 3q50 7 28 8"/>`).join('');
export const counter = `<svg class="avi-desk" viewBox="0 0 600 135" aria-hidden="true">
    <path d="M20 37H580V111H20Z" fill="#381e15" stroke="#120e12" stroke-width="4"/>
    <path d="M2 42 48 4H552L598 42V58H2Z" fill="#834627" stroke="#34191a" stroke-width="4"/>
    <path d="M4 42 50 4H550L596 42" fill="#bf7c42"/>
    <g fill="none" stroke="#8a481c" stroke-width="1.5">${woodgrain}
        <path d="M24 24H576M143 5l-13 37m326-37 14 37"/></g>
    <path d="M3 42H597M6 54H594" stroke="#e1ae67" stroke-width="3"/>
    <g fill="#e1b15e" stroke="#281315">${studs}</g>
    <path d="M57 44v66m12-66v66m462-66v66m12-66v66" stroke="#df994b" stroke-width="6"/>
    <path d="M48 38H79V82L63 94 48 82ZM521 38H552V82L537 94 521 82Z" fill="#6c3a21" stroke="#ecb967" stroke-width="3"/>
    <path d="M56 59l7-10 7 10-7 12zM530 59l7-10 7 10-7 12z" fill="#f3ce74"/>
    <path d="M33 87H560M42 92H550" stroke="#251316" stroke-width="3"/>
    <path d="M109 43H491L484 102 300 128 116 102Z" fill="#173538" stroke="#b69653" stroke-width="3"/>
    <path d="M115 49H485L477 96 300 118 123 96Z" fill="none" stroke="#d8ae6d" stroke-width="2"/>
    <path d="M139 60l9 15-9 12-9-12ZM461 60l9 15-9 12-9-12ZM287 110l13-8 13 8-13 4Z" fill="#cea458"/>
    </svg>`;

const blades = {
    spear:'M8 53 44 17l-3-7L58 2l-8 17-5-1-36 37Z',
    knife:'M14 43l9-10-6-5 2-3 6 3L52 9Q47 27 33 34l4 4-2 2-7-4-10 11Z',
    axe:'M8 54 46 8l4 2L38 24Q47 33 57 29L45 44Q30 42 29 32L11 56Z',
    sword:'M7 54l12-15-9-8 2-4 11 5L47 5l11-3-3 11-27 24 5 11-4 2-8-8-11 15Z',
};
export function ware({name}) {
    const blade = blades[propType(name)];
    const art = blade ? `<path fill="#c6d7da" d="${blade}"/><path d="M10 54 21 41" stroke="#9e552e" stroke-width="6"/>` :
        /\b(fang|tusk|tooth)\b/i.test(name) ? '<path fill="#f8dfac" d="M43 5Q58 47 8 55Q36 39 22 17Z"/><path fill="#b68e64" d="M43 5l4 8-22 12-3-8Z"/>' :
        /\b(pelt|fur|hide)\b/i.test(name) ? '<path fill="#927a65" d="M11 7l13 6 8-5 10 5 9-6-3 16-6 7 11 17-14-2-5 12-8-11-15 6 5-18L9 28l6-3Z"/><path fill="#eadac2" d="M23 18l9-5 8 5-5 3 2 11-6 9-10-12 5-3Z"/>' :
        /\btrophy\b/i.test(name) ? '<path fill="#e2bb70" d="M5 7Q28 28 55 7L42 31 32 36 34 47 45 50 47 55H13L15 50 26 47 28 36 18 31Z"/><path fill="#a24435" d="m30 19 6 6-6 9-6-9Z"/>' :
        '<path fill="#cb8350" d="M6 24 29 9 54 21 53 43 29 54 6 43Z"/><path fill="#955027" d="m7 24 23 10 23-13v21L29 54 6 43Z"/><path fill="none" stroke="#f6cf84" stroke-width="4" d="M17 16l24 12v20m2-32L18 29v19"/>';
    return `<svg viewBox="0 0 60 60" stroke="#3a241b" stroke-width="2.4" stroke-linejoin="round">${art}</svg>`;
}
