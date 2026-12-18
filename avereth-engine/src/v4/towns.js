// The same public address has one atlas id, one purpose and one parent
// in the place book and on the city sheet. No campaign state lives here.
import { serviceTags } from './routes_data.js';

export const facilities = {
    smith: ['Blacksmith', 'Smithy', 'smith'],
    herbs: ['Alchemist', 'Alchemy', 'apothecary'],
    arcane: ['Magic Shop', 'Magic', 'arcane'],
    game: ['Game Store', 'Hunting supplies', 'monster_parts'],
    goods: ['General Store', 'Supplies', 'general'],
    armor: ['Armorer', 'Equipment', 'leather'],
    guild: ["Adventurers’ Guild", 'Guild'],
    inn: ['Inn', 'Lodging', 'inn'],
    market: ['Market', 'Market', 'market'],
    temple: ['Temple', 'Worship'],
    healer: ['Healer', 'Healing'],
    academy: ['Academy', 'Education'],
    library: ['Library', 'Library'],
    civic: ['Town Hall', 'Administration'],
    guard: ['City Watch', 'Guard'],
    dock: ['Harbor', 'Harbor']
};
const byTag = {Schmiede:'smith',Alchemie:'herbs',Magie:'arcane',Jagdbedarf:'game',Versorgung:'goods',Ausrüstung:'armor',Gilde:'guild',Unterkunft:'inn',Markt:'market',Kult:'temple',Heilung:'healer',Lehre:'academy',Bibliothek:'library',Verwaltung:'civic',Wache:'guard',Hafen:'dock'};
const bySymbol = {guild:'guild',inn:'inn',temple:'temple',chapel:'temple',market:'market',
    forge:'smith',jewel:'arcane',academy:'academy',pier:'dock',jetty:'dock'};
const types = {smith:'forge',game:'hunt',goods:'store',herbs:'flask',healer:'heal',library:'book',
    arcane:'star',civic:'crown',guard:'town',armor:'store'};
const marketRoles = ['smith','herbs','arcane','game','goods'];

// The eight detailed city plans (world expansion 3B). Reserve a real
// polygon for the court. "share" keeps the displaced service in another
// existing ward of the same city. Kingsyard was a second residential ward.
// In the two non-human seats the public desk stays with the guild.
const courts = {
    'town.crownheart': {seat:0, share:1},             // The Crown → Old Houses
    'town.asterhall':  {seat:1, share:0},             // Sky Court → West Folio
    'town.blackgate':  {seat:2, share:4},             // The Bar → Hide Row
    'town.cinder':     {seat:1, share:3, council:false}, // The Deep Face → Guest Ring
    'town.thornheart': {seat:1, share:4, council:false}, // Thorn Crown → The Roost
    'town.stadt_bild': {seat:5},                      // Kingsyard
    'town.alderwatch': {seat:3, share:2},             // Alder Rise → High Press
    'town.glassmere':  {seat:0, share:4}              // North Lens → Low Wick
};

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
        district('Residential',ward('inn'),market);
        district('Academy',ward('academy'),temple);
        for (const w of wards.filter(w=>!used.has(w))) {
            const types = (children.get(w.id)||[]).map(r=>r.detail);
            const has = (...keys)=>keys.some(k=>types.includes(k));
            district(has('pier','jetty')?'Harbor':has('keep','tower','arena')?'Military':
                has('palace','hall','throne')?'Noble':has('homes','inn')?'Residential':'Crafting',w);
        }
        const court = courts[town.id];
        const fullName = w=>w.functions.join(' & ')+' District · '+w.name;
        if (court) {
            const noble = rows.get(town.id+'.'+court.seat);
            town.noble = noble.id;
            noble.previousName = fullName(noble);
            if (court.share!=null) {
                const host = rows.get(town.id+'.'+court.share);
                host.previousName = fullName(host);
                host.functions.push(...noble.functions);
            }
            noble.functions = ['Noble'];
        }
        for (const w of wards) {
            w.alias=w.name;
            const duplicate=wards.some(other=>other!==w && other.functions.join()===w.functions.join());
            w.district=w.functions.join(' & ')+' District'+(duplicate?' · '+w.alias:'');
            w.name=fullName(w);
        }
        for (const role of marketRoles) ensure(role,market,true);
        ensure('market',market,true);
        const zone = key=>wards.find(w=>w.functions.includes(key));
        ensure('guild',zone('Guild'),true);
        ensure('temple',zone('Temple'),true);
        ensure('healer',zone('Temple'),true);
        ensure('academy',zone('Academy'),true);
        ensure('library',zone('Academy'),true);
        ensure('inn',zone('Residential'),true);
        ensure('guard',zone('Military')||zone('Guild'));
        const council = court?.council===false ? zone('Guild') : zone('Noble')||zone('Guild');
        ensure('civic',council);
        ensure('armor',zone('Crafting')||market,true);
    }
}
