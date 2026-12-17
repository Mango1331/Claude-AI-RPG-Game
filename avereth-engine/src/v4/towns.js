// The same public address has one atlas id, one purpose and one parent
// in the place book and on the city sheet. No campaign state lives here.
import { serviceTags } from './routes_data.js';

export const facilities = {
    smith: ['Blacksmith', 'Schmiede', 'smith'],
    herbs: ['Alchemist', 'Alchemie', 'apothecary'],
    arcane: ['Magic Shop', 'Magie', 'arcane'],
    game: ['Game Store', 'Jagdbedarf', 'monster_parts'],
    goods: ['General Store', 'Versorgung', 'general'],
    armor: ['Armorer', 'Ausrüstung', 'leather'],
    guild: ["Adventurers’ Guild", 'Gilde'],
    inn: ['Inn', 'Unterkunft', 'inn'],
    market: ['Market', 'Markt', 'market'],
    temple: ['Temple', 'Kult'],
    healer: ['Healer', 'Heilung'],
    academy: ['Academy', 'Lehre'],
    library: ['Library', 'Bibliothek'],
    civic: ['Town Hall', 'Verwaltung'],
    guard: ['City Watch', 'Wache'],
    dock: ['Harbor', 'Hafen']
};
const byTag = Object.fromEntries(Object.entries(facilities).map(([k,[,tag]])=>[tag,k]));
const bySymbol = {guild:'guild',inn:'inn',temple:'temple',chapel:'temple',market:'market',
    forge:'smith',jewel:'arcane',academy:'academy',pier:'dock',jetty:'dock'};
const types = {smith:'forge',game:'hunt',goods:'store',herbs:'flask',healer:'heal',library:'book',
    arcane:'star',civic:'crown',guard:'town',armor:'store'};
const marketRoles = ['smith','herbs','arcane','game','goods'];
function roleOf(row) {
    if (row.type !== 'service') return;
    if (serviceTags[row.id]==='Ankauf') return 'game';
    if (byTag[serviceTags[row.id]]) return byTag[serviceTags[row.id]];
    if (row.detail==='ward') {
        if (/Apotheke|Alchemie/i.test(row.description)) return 'herbs';
        if (/Heilkundige|Siechenhaus/i.test(row.description)) return 'healer';
    }
    return bySymbol[row.detail];
}

// Decorate the immutable data once on loading. Keep a distinct original
// name for free-text resolution, even for wards that share a function.
export function planTowns(rows) {
    const children = new Map();
    for (const r of rows.values()) {
        if (r.up && !children.has(r.up)) children.set(r.up,[]);
        children.get(r.up)?.push(r);
        r.role = roleOf(r);
    }
    for (const town of [...rows.values()].filter(r=>r.type==='city'||r.type==='village')) {
        const wards = (children.get(town.id)||[]).filter(r=>r.type==='ward');
        const doors = [town,...wards].flatMap(w=>children.get(w.id)||[]).filter(r=>r.role);
        const first = role=>doors.find(r=>r.role===role);
        const ward = role=>wards.find(w=>w.id===first(role)?.up);
        const used = new Set();
        function district(key, preferred, fallback) {
            const w = preferred && !used.has(preferred) ? preferred :
                wards.find(x=>!used.has(x)) || fallback || town;
            used.add(w);
            if (w!==town) (w.functions??=[]).push(key);
            return w;
        }
        // Village services stay at village scale. The local specialty and
        // existing named doors survive, without inventing city districts.
        const city = town.type==='city';
        const market = city ? district('Market',ward('market')||ward('smith')) : town;
        function ensure(role, parent, cluster=false) {
            let r = doors.find(o=>o.role===role && o.up===parent.id) || first(role);
            if (!r) {
                const id = town.id+'.public.'+role;
                const name = role==='guild' ? facilities.guild[0] : town.name+' '+facilities[role][0];
                r = {id, name, type:'service', up:parent.id, kind:'site', role,
                    detail:types[role]||role, description:'', added:true};
                rows.set(id,r);
                doors.push(r);
            }
            // Reuse the printed business (including its identity and local
            // name). A relocated storefront gets a new in-ward pin below.
            if (cluster && r.up!==parent.id) {
                r.up=parent.id;
                r.relocated=true;
            }
            r.primary=true;
        }
        if (!city) {
            ensure('goods',town);
            ensure('inn',town);
            continue;
        }
        const guild = district('Guild',ward('guild'));
        const temple = district('Temple',ward('temple')||ward('healer'),guild);
        const residential = district('Residential',ward('inn'),market);
        const academy = district('Academy',ward('academy'),temple);
        for (const w of wards.filter(w=>!used.has(w))) {
            const types = (children.get(w.id)||[]).map(r=>r.detail);
            const has = (...keys)=>keys.some(k=>types.includes(k));
            district(has('pier','jetty')?'Harbor':has('keep','tower','arena')?'Military':
                has('palace','hall','throne')?'Noble':has('homes','inn')?'Residential':'Crafting',w);
        }
        for (const w of wards) {
            w.alias=w.name;
            const duplicate=wards.some(other=>other!==w && other.functions.join()===w.functions.join());
            w.district=w.functions.join(' & ')+' District'+(duplicate?' · '+w.alias:'');
            w.name=duplicate?w.district:w.district+' · '+w.alias;
        }
        for (const role of marketRoles) ensure(role,market,true);
        ensure('market',market,true);
        ensure('guild',guild,true);
        ensure('temple',temple,true);
        ensure('healer',temple,true);
        ensure('academy',academy,true);
        ensure('library',academy,true);
        ensure('inn',residential,true);
        const zone = key=>wards.find(w=>w.functions.includes(key));
        ensure('guard',zone('Military')||guild);
        ensure('civic',zone('Noble')||guild);
        ensure('armor',zone('Crafting')||market,true);
    }
}
