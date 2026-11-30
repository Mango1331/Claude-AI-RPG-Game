import fs from 'node:fs';
const b = JSON.parse(fs.readFileSync(process.argv[2], 'utf8'));
let typed = 0, typedCtx = 0, typedRefused = 0, typedThrew = 0, sameGo = 0, diffGo = 0, calls = 0, inv = 0;
const refused = [], notSame = [], groups = {}, res = {};
const sys = { 'drop→take': { n: 0, restored: 0, bad: [] }, 'unequip→equip': { n: 0, restored: 0, bad: [] }, use: { n: 0, ok: 0, bad: [] } };
for (const [k, st] of Object.entries(b.only275)) {
    for (const r of st.typed_go) {
        typed++; groups[r.group] = (groups[r.group] || 0) + 1;
        if (r.typed.threw) typedThrew++;
        if (r.typed.calls.length) calls++;
        inv += r.typed.inv + r.typed.fold;
        if (r.typed.action === 'context') typedCtx++; else { typedRefused++; refused.push({ state: k, key: r.key, action: r.typed.action, notice: r.typed.notice, res: r.typed.res }); }
        for (const x of r.typed.res) res[`${x[1]}:${x[2]}${x[3] ? ':' + x[3] : ''}`] = (res[`${x[1]}:${x[2]}${x[3] ? ':' + x[3] : ''}`] || 0) + 1;
        if (r.same_as_go === true) sameGo++; else if (r.same_as_go === false) { diffGo++; notSame.push({ state: k, key: r.key, typed: r.typed.res, go: r.go }); }
    }
    for (const r of st.system) {
        const t = sys[r.what]; t.n++;
        if (r.what === 'use') { const ok = r.use.action === 'panels' && !r.use.threw && !r.use.inv && !r.fold && r.minute_same; if (ok) t.ok++; else t.bad.push({ state: k, ...r }); (t.rows ||= []).push(`${k}: ${r.item} units ${r.units.join('→')} hp/mp/sta ${r.vit.join(' → ')} :: ${r.use.panel.replace(/\s+/g, ' ').slice(0, 110)}`); }
        else { if (r.restored && r.vitals_same && !r.fold) t.restored++; else t.bad.push({ state: k, ...r }); }
    }
}
console.log(JSON.stringify({ typed_travel_turns: typed, narrated: typedCtx, not_narrated: typedRefused, threw: typedThrew, with_llm_call: calls, invariant_or_fold_problems: inv, same_events_as_go: sameGo, differs_from_go: diffGo }));
console.log('option groups:', JSON.stringify(groups));
console.log('resolutions of the typed travel turns:', JSON.stringify(res));
for (const r of refused.slice(0, 12)) console.log('TYPED NOT NARRATED', JSON.stringify(r).slice(0, 400));
for (const r of notSame.slice(0, 12)) console.log('TYPED != #go', JSON.stringify(r).slice(0, 500));
for (const [k, t] of Object.entries(sys)) { console.log(k, JSON.stringify({ n: t.n, ok: t.restored ?? t.ok, bad: t.bad.length })); for (const x of t.bad.slice(0, 8)) console.log('   BAD', JSON.stringify(x).slice(0, 900)); }
for (const r of (sys.use.rows || []).slice(0, 12)) console.log('   use:', r);
