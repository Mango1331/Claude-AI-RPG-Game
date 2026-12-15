// Display choices only. Swatches and drawing pigments come from the same
// fixed palette. A campaign stores the five short ids, never CSS or markup.
const hair={swept:'Windzerzaust',short:'Kurz',curls:'Locken',tied:'Hoher Zopf',braid:'Flechtzopf',waves:'Wellen',bun:'Haarknoten'};
const dyes={
    // Name, shadow, base, reflected light, brightest edge.
    hairColor:{
        chestnut:['Kastanie','#311d2c','#683733','#a65a3c','#f3ac66'],
        black:['Rabenschwarz','#131320','#242038','#494366','#9086b8'],
        copper:['Kupfer','#51202b','#9e3422','#e6662e','#ffd076'],
        blond:['Goldblond','#6e3828','#bb702e','#f2bb5c','#fff0ad'],
        silver:['Silber','#393751','#777b9c','#c7d7e4','#ffffff'],
        ash:['Aschbraun','#382b32','#62504c','#a38975','#e7c695']
    },
    eyes:{
        blue:['Eisblau','#102c60','#1871be','#62e1ff','#e1ffff'],
        green:['Smaragd','#083434','#05805b','#5bffab','#eaffdf'],
        amber:['Bernstein','#6d3217','#d05a14','#ffbf27','#fff7a1'],
        brown:['Hasel','#39212c','#663227','#b96935','#ffd086'],
        violet:['Amethyst','#311760','#783aba','#d08bff','#fce6ff'],
        grey:['Grau','#25334b','#596c80','#b7c8d1','#f5ffff']
    },
    cloth:{
        blue:['Königsblau','#151c46','#243474','#445cbb','#819af7'],
        crimson:['Karmesin','#351325','#741f33','#b1343b','#f16c45'],
        pine:['Tannengrün','#112823','#1b4841','#397459','#82b777'],
        plum:['Pflaume','#29142e','#552558','#8a438f','#d68aca'],
        teal:['Petrol','#0c1a29','#133e50','#19747e','#55c4ba'],
        coal:['Anthrazit','#141422','#2c293a','#49495e','#8d899d'],
        ivory:['Elfenbein','#574039','#a68665','#ebd5a2','#fff9da']
    },
    armor:{
        steel:['Stahl','#232435','#4b5164','#8d9ba4','#e0e7e5'],
        iron:['Blaueisen','#20243d','#384364','#697e9d','#b6d5f3'],
        bronze:['Bronze','#442831','#824532','#cb8050','#ffd094'],
        gold:['Gold','#593226','#a86729','#e1ab48','#fff1ac'],
        obsidian:['Obsidian','#12131e','#282638','#515067','#ae9fb8'],
        jade:['Jade','#162634','#28565a','#518b83','#bdf3c4']
    }
};
const choices=rows=>Object.freeze(Object.entries(rows).map(([id,value])=>
    Object.freeze(typeof value==='string'?{id,label:value}:{id,label:value[0],color:value[3]})));
export const options=Object.freeze({
    hair:choices(hair),hairColor:choices(dyes.hairColor),eyes:choices(dyes.eyes),
    cloth:choices(dyes.cloth),armor:choices(dyes.armor)
});
const defaults={
    mage:{hair:'swept',hairColor:'chestnut',eyes:'blue',cloth:'blue',armor:'iron'},
    warrior:{hair:'short',hairColor:'chestnut',eyes:'amber',cloth:'crimson',armor:'steel'},
    rogue:{hair:'tied',hairColor:'black',eyes:'green',cloth:'teal',armor:'obsidian'}
};

export function normalizeLook(role,look) {
    const key=typeof role==='string'?role.toLowerCase():'';
    const result={...defaults[Object.hasOwn(defaults,key)?key:'mage']};
    if(!look||typeof look!=='object'||Array.isArray(look))return result;
    for(const field of Object.keys(options)) {
        const value=Object.hasOwn(look,field)?look[field]:null;
        if(options[field].some(item=>item.id===value))result[field]=value;
    }
    return result;
}

export function paintLook(type,look) {
    if(!Object.hasOwn(defaults,type))return null;
    const ids=normalizeLook(type,look);
    const paint=field=>dyes[field][ids[field]].slice(1);
    return {hair:ids.hair,hairColor:paint('hairColor'),eyes:paint('eyes'),cloth:paint('cloth'),armor:paint('armor')};
}
