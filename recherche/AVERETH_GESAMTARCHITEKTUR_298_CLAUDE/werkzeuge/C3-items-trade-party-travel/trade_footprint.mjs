import { analyse } from './fnmap.mjs';
const span = (a, names) => {
  const out = []; let total = 0, rx = 0;
  for (const n of names) {
    const f = a.fns.filter(f => f.name === n).sort((x, y) => (y.end - y.start) - (x.end - x.start))[0];
    if (!f) { out.push(`${n}: MISSING`); continue; }
    const len = f.end - f.start + 1; total += len;
    const r = a.regexes.filter(l => l >= f.start && l <= f.end).length; rx += r;
    out.push(`${n}@${f.start}-${f.end} (${len} Z., ${r} Regex)`);
  }
  return { total, rx, out };
};
const cmd = analyse('src/v4/commands.js');
const cmdTrade = span(cmd, ['provenNumber','unitOnly','tradeTarget','consentTarget','noThingOfHis','paymentProposal','exactPicks','purchaseCard','questionCard','registrationCard','registrationOpen','feeWords','feeConsent','transferTemplate','deskTaker','registrationPaymentWords','expirePurchaseRequest','paymentFor','bidOfOffer','acceptBid','pay','buy','sell','offer.accept','offer.decline','buysThing','tradeWay','tradeWalk','overdrawnDispositions']);
console.log('commands.js Handel/Zahlung:', cmdTrade.total, 'Zeilen,', cmdTrade.rx, 'Regex'); console.log('  ' + cmdTrade.out.join('\n  '));
const w = analyse('src/v4/world.js');
const wTrade = span(w, ['tradePositions','finishPayment','giftFree','receiptCard','coinRefusal','evidenced','settleCanonicalPurchases','offer','settleDeferred','offerLines','boughtAfter','priceOpen','dealTerms','chosenSale','bidRefused','bid','saleCard','sale']);
console.log('world.js Handel/Zahlung (innere Funktionen von applyWorld):', wTrade.total, 'Zeilen,', wTrade.rx, 'Regex'); console.log('  ' + wTrade.out.join('\n  '));
const aw = w.fns.find(f => f.name === 'applyWorld'); console.log('applyWorld:', aw.start, '-', aw.end, '=', aw.end - aw.start + 1, 'Zeilen');
for (const f of ['src/v4/trade.js','src/v4/finance_evidence.js','src/economy.js','src/v4/counter.js','src/trade_input.js','src/ui_trade.js','src/v4/native_pay.js','src/ui/stage/counter.js','src/ui/stage/guild-trade.js','src/v4/items.js','src/v4/loot.js','src/v4/special_rewards.js','src/v4/ownership.js']) {
  const a = analyse(f);
  console.log(`${f}: ${a.lines} Z., ${a.regexes.length} Regex, ${a.comments} Kommentare (${a.commentLines} Z.), davon ${a.tagged} mit Patch-/Test-Herkunft`);
}
