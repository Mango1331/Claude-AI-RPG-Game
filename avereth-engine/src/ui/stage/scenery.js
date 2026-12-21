import { dayPart, headNoun } from '../../v4/settlement.js';
import { surroundings } from '../../v4/geography.js';
import { placeClass } from '../model/atmosphere.js';
import { knownHandle, visiblePeople } from '../model/visibility.js';
import { sceneBackgroundState } from '../view/background_layer.js';
import { landscape } from './figures.js';

const halls = {
    guild_hall:'guild', guest_room:'room', inn:'inn', smith:'smith', general:'shop',
    bookshop:'study', arcane:'study', apothecary:'study', library:'study', temple:'temple', cottage:'house',
};
const vaults = {
    'loc.mossback_warrens':['warrens-gate','warrens','palisade'],
    'loc.old_crown_catacombs':['crypt-gate','crypt','sanctum'],
    'loc.glimmerdeep_grotto':['grotto-gate','grotto','crystal-hall'],
};

// A chamber may be singled out by a visible title, never by floor length, slot or profile.
// The title still belongs to the figure left in the chamber after a victory.
function chamberArt(state,content,cls) {
    const root = cls.dungeon?.root;
    const [gate,passage,chamber] = Object.hasOwn(vaults,root)
        ? vaults[root] : ['grotto-gate','cave','sanctum'];
    if (cls.frame === 'gate') return gate;
    for (const id of visiblePeople(state)) {
        if (state.entities[id].kind !== 'creature') continue;
        const label = knownHandle(state,content,id);
        if (passage === 'warrens' && /\bmoss shaman\b/i.test(label)) return 'hollow';
        if (/\b(palisade chief|glimmer queen|ossuary lord|warden|matriarch|tyrant|hollow king)\b/i.test(label)) return chamber;
    }
    return passage;
}

function locationArt(state,content,cls,name) {
    if (!cls) return 'road';
    const word = headNoun(name.replace(/\s+(north|east|south|west) of\b/i,' of'));
    if (cls.frame === 'gate' || cls.frame === 'dungeon') return chamberArt(state,content,cls);
    if (cls.fn === 'market' || cls.motif === 'market' && cls.frame === 'street') return 'market';
    if (cls.frame === 'inside') {
        if (halls[cls.fn]) return halls[cls.fn];
        if (/^(shop|store|outfitter|laden)$/.test(word)) return 'shop';
        if (/^(smithy|forge|schmiede)$/.test(word)) return 'smith';
        if (/^(inn|tavern|alehouse|taverne|gasthaus)$/.test(word)) return 'inn';
        if (/^(vaults?|crypts?|tombs?|catacombs?|gewölbe|gruft)$/.test(word)) return 'crypt';
        if (/^(cave|cavern|grotto|tunnel|mine|höhle)$/.test(word)) return 'cave';
        return 'house';
    }
    if (/^(verge|roadside|road|path|lane|trail|track|weg|straße)$/.test(word) &&
        (cls.frame !== 'street' || /outside|roadside/i.test(name))) return 'road';
    if (cls.own === 'graveyard' || cls.motif === 'ruin') return 'crypt-gate';
    if (cls.frame === 'street') {
        if (cls.size === 'village') return 'village';
        return cls.place === cls.town ? 'city' : 'street';
    }
    if (/^(quarry|steinbruch)$/.test(word)) return 'quarry';
    if (/^(cave|cavern|grotto|tunnel|mine|höhle)$/.test(word)) return 'cave';
    if (/^(meadows?|pastures?|fields?|grasslands?|plains?|prairie|wiese|weide)$/.test(word)) return 'meadow';
    if (cls.motif === 'forest' || /^(wald|forst|hain)$/.test(word)) return 'forest';
    if (cls.motif === 'water' || /^(fluss|ufer|furt|bach)$/.test(word)) return 'river';
    if (cls.motif === 'hill' || /^(mountains?|peaks?|gebirge|berg|berge)$/.test(word)) return 'mountain';
    // At an unlabelled stretch or its camp, draw the local terrain. Do not
    // infer a dungeon entrance from a camp or read a planned destination.
    if (cls.frame === 'wild') {
        const biome = surroundings(state,cls.place)?.biome;
        if (['p','w'].includes(biome)) return 'forest';
        if (['h','r','i','v'].includes(biome)) return 'mountain';
        if (['b','m','l','o','c','s'].includes(biome)) return 'river';
    }
    return cls.frame === 'road' ? 'road' : 'meadow';
}

/** A local file name from a closed vocabulary. Read only the current, confirmed place. */
export function sceneryFor(state,content) {
    const cls = placeClass(state,content);
    const name = state.places?.[state.scene?.at]?.name || '';
    const art = locationArt(state,content,cls,name);
    const part = !cls || cls.frame === 'dungeon' || art === 'cave' || art === 'crypt' ? 'day' : dayPart(state);
    const variant = art === 'market' && part === 'evening' ||
        part === 'night' && ['guild','forest','road','street'].includes(art);
    const key = variant ? art+'-'+part : art;
    const light = variant || part === 'day' ? 'natural' : (cls.frame === 'inside' ? 'lamp' : part);
    return { key, light, fallback:landscape(cls,name) };
}

const pending = new WeakMap();
// Keep only recent, successfully displayed pack resources. No ST URLs,
// callbacks, stage elements or guessed destinations in this working set.
const recent = new Map();
function rememberPlate(key,pic) {
    recent.delete(key);
    recent.set(key,pic);
    const pixels = image => image.naturalWidth*image.naturalHeight;
    let size = 0;
    for (const image of recent.values()) size += pixels(image);
    while (recent.size > 4 || size > 7_000_000) {
        const oldest = recent.keys().next().value;
        size -= pixels(recent.get(oldest));
        recent.delete(oldest);
    }
}

// If an incomplete install lacks a plate, show a bounded tile of the old stage illustration.
function legacy(el,index) {
    const tile = el.ownerDocument.createElement('span');
    tile.className = 'avs-backdrop-tile';
    tile.style.backgroundImage = 'url("' + new URL(index < 4 ? './kulissen.png' : './lands.png',import.meta.url).href + '")';
    tile.style.backgroundPosition = (index%2 ? '99.5%' : '.5%')+' '+(index%4 > 1 ? '99.5%' : '.5%');
    el.replaceChildren(tile);
    el.dataset.scene = 'legacy';
    el.title = 'Fallback scenery';
}

/** The ST layer owns all file discovery and manual overrides. The stage never writes to it. */
export function setScenery(el,state,content,source='pack') {
    if (!state) {
        pending.delete(el);
        el.replaceChildren();
        el.removeAttribute('title');
        delete el.dataset.scene;
        delete el.dataset.light;
        return;
    }
    const {key,light,fallback} = sceneryFor(state,content);
    const bg = source === 'local' || source === 'fit' ? sceneBackgroundState() : null;
    const local = bg?.on && bg.shown?.place === state.scene?.at ? bg.shown?.url : null;
    const token = JSON.stringify([key,light,local,source]);
    if (pending.get(el) === token) return;
    pending.set(el,token);
    const show = url => {
        const cached = !url && recent.get(key);
        const pic = cached || new Image();
        const plate = el.ownerDocument.createElement('span');
        plate.className = 'avs-backdrop';
        el.replaceChildren(plate);
        el.dataset.scene = url ? 'local' : key;
        el.dataset.light = url ? 'natural' : light;
        el.title = url ? 'ST-Medium' : 'Avereth III';
        pic.onload = () => {
            pic.onload = pic.onerror = null;
            if (plate.parentNode !== el) return;
            if (!url) rememberPlate(key,pic);
            // Keep the focused layer at or below natural size, even on an ultrawide display.
            plate.style.setProperty('--aw',pic.naturalWidth+'px');
            plate.style.setProperty('--ah',pic.naturalHeight+'px');
            plate.style.setProperty('--ar',String(pic.naturalWidth/pic.naturalHeight));
            plate.style.setProperty('--crop',source === 'fit' && url ? '1' : '1.33');
            plate.style.setProperty('--plate','url('+JSON.stringify(pic.src)+')');
            if (!url && ['forest-night','road-night','crystal-hall','sanctum','smith','market-evening'].includes(key)) {
                const air = el.ownerDocument.createElement('span');
                air.className = 'avs-motes';
                air.setAttribute('aria-hidden','true');
                plate.append(air);
            }
        };
        pic.onerror = () => {
            if (plate.parentNode !== el) return;
            if (url) show(null);
            else legacy(el,fallback);
        };
        if (!cached) pic.src = url || new URL('./scenery/'+key+'.webp',import.meta.url).href;
        // A resident resource exposes its dimensions synchronously. Don't
        // leave an empty plate until the queued load event on a revisit.
        if (pic.complete && pic.naturalWidth) pic.onload?.();
    };
    show(local);
}
