import { content, SC, U20, system, planned, events, fold, clone } from './lib.mjs';
const SWORD = 'obj.t20.rusted_old_sword';
const b = clone(U20.slice(0, 25));
const rb = await planned(b, { type: 'other', what: 'looks around' }, 'I look around the chamber.');
console.log(rb.context.text.slice(0, 6000));
