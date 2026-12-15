import { atlasLayout, atlasPage, markerArt, mapGenre, realms } from './atlas-layout.js';
import { atlasMarks } from './atlas-marks.js';
import { preference, remember } from './preferences.js';
import { atlasModel, ancestry, atlasShortcuts, atlasTrail } from './atlas-model.js';
import { OUT_SHOWN } from '../../v4/travel_options.js';
import { sneakControl } from './ways.js';
import { landscape } from './figures.js';
import { cut, plate, gamePlate } from './atlas-art.js';

function element(tag, cls, text) {
    const n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
}
const block = (cls, text) => element('div', cls, text);
const mark = (cls, text) => element('span', cls, text);
function button(cls, name, click, title) {
    const n = element('button', cls, name);
    n.type = 'button';
    if (title) { n.title = title; n.setAttribute('aria-label', title); }
    n.addEventListener('click', click);
    return n;
}

// UI II. The window owns the measurement, the port owns scrolling. Never use
// changing scrollbar dimensions as input to the layout or the user's zoom.
function connections(dungeon, { pos, width, compact }) {
    const svg = name => document.createElementNS('http://www.w3.org/2000/svg',name);
    const layer = svg('svg');
    layer.setAttribute('aria-hidden','true');
    for (const edge of dungeon.edges) {
        if (!pos.has(edge.from) || !pos.has(edge.to)) continue;
        const [x,y] = pos.get(edge.from), [u,v] = pos.get(edge.to);
        const step = dungeon.back.indexOf(edge.from);
        const back = step >= 0 && Math.abs(step - dungeon.back.indexOf(edge.to)) === 1 && dungeon.back.includes(edge.to);
        const g = svg('g');
        g.setAttribute('class',edge.blocked ? 'is-barred' : back ? 'is-return' : '');
        // Elbows stay outside the room label. Only observed links get strokes.
        const reach = compact ? 70 : 99;
        let d = `M${x} ${y}L${u} ${v}`;
        let mx = (x+u)/2, my = (y+v)/2;
        let angle = Math.atan2(v-y,u-x)*180/Math.PI;
        if (x===u) {
            mx = x + (x<width/2 ? -1 : 1) * reach;
            d = `M${x} ${y}H${mx}V${v}H${u}`;
        } else if (y!==v) {
            // Level change after an incomplete row. Pass through the gap
            // under the last chamber rather than crossing its name.
            const elbow = (y<v ? x : u) + (y<v ? 1 : -1)*Math.sign(u-x)*reach;
            my = Math.max(y,v) - (compact ? 62 : 83);
            mx = ((y<v ? u : x)+elbow)/2;
            angle = u>x ? 0 : 180;
            d = y<v ? `M${x} ${y}H${elbow}V${my}H${u}V${v}` : `M${x} ${y}V${my}H${elbow}V${v}H${u}`;
        }
        for (const cls of ['bed','floor','pavers','trace']) {
            const line = svg('path');
            line.setAttribute('class',cls);
            line.setAttribute('d',d);
            g.append(line);
        }
        if (edge.blocked || edge.oneWay) {
            const sigil = svg('path');
            sigil.setAttribute('d',edge.blocked ? 'M-4 -9V9M4 -9V9' : 'M-6 -9L5 0 -6 9');
            sigil.setAttribute('transform',`translate(${mx} ${my}) rotate(${angle})`);
            g.append(sigil);
        }
        layer.append(g);
    }
    return layer;
}

// Draw only observed transitions. Curved dashes visually distinguish the
// journal from the usable, surveyed corridors of a dungeon.
function trailLayer(edges, {pos,compact}) {
    const svg = name=>document.createElementNS('http://www.w3.org/2000/svg',name);
    const layer = svg('svg');
    layer.setAttribute('aria-hidden','true');
    layer.setAttribute('class','at-trails');
    for (const [from,to] of edges) {
        const [[x,y],[u,v]] = [pos.get(from),pos.get(to)].sort(([a],[b])=>a-b);
        const mid = (x+u)/2, h = (y+v)/2;
        const bend = Math.abs(y-v)<100 ? (y>h ? 1 : -1)*Math.min(90,(u-x)*.24) : 0;
        const span = compact ? 15 : 23;
        const d = `M${x} ${y-span} C${mid-60} ${y-span+bend} ${mid+60} ${v-span+bend} ${u} ${v-span}`;
        for (const cls of ['at-track','at-dots']) {
            const p = svg('path');
            p.setAttribute('class',cls);
            p.setAttribute('d',d);
            layer.append(p);
        }
    }
    return layer;
}

const editions = { game:'Spielkarte', paint:'Gemälde', ink:'Kupferstich', sky:'Sternenkarte' };
const artIndexes = ['city','village','gate','meadow','forest','river','guild','house','stall'];

export function mountAtlas(container, api) {
    const model = atlasModel(api.state,api.content);
    const { entries, dungeon, here, recent } = model;
    const marks=atlasMarks(api,entries);
    const root = block('avs-atlas');
    root.dataset.motion = api.motion || 'full';
    const bar = block('at-bar'), nav = element('nav','at-nav'), tools = block('at-tools');
    const links = block('at-links'), shortcuts = atlasShortcuts(model);
    const view = block('at-view'), frame = block('at-window'), port = block('at-port'), paper = block('at-paper'), map = block('at-map');
    const side = element('aside','at-aside'), tabs = block('at-tabs'), pane = block('at-pane');
    const legend = block('at-legend'), search = element('input','at-search');
    nav.setAttribute('aria-label','Kartenausschnitt');
    port.tabIndex = 0;
    port.setAttribute('aria-label','Karte verschieben');
    port.setAttribute('role','region');
    pane.setAttribute('aria-live','polite');
    search.type = 'search';
    search.placeholder = 'Ort oder Ortsart suchen …';
    search.setAttribute('aria-label','Bekannte Orte durchsuchen');
    search.autocomplete = 'off';
    bar.append(nav,tools);
    paper.append(map);
    port.append(paper);
    frame.append(port);
    view.append(links,frame,legend);
    side.append(search,tabs,pane);
    root.append(bar,view,side);
    container.replaceChildren(root);

    let selected, scope, sheet = 0, tab = 'Ort', diagram, rendered;
    let zoom = preference('atlas.zoom',1,[.6,.8,1,1.2,1.4,1.6,1.8,2]);
    let style = preference('atlas.style','game',Object.keys(editions));
    const memory = api.memory || {};
    const trail = [], pins = new Map(), cache = new Map();
    const draft = api.composer?.selected()?.selection;
    const quiet = sneakControl(api.placeId?.quiet ?? document.querySelector('.avs-doors .avs-sneak input')?.checked
        ?? draft?.stealth, api.blocked || model.blocked);
    // Keep an unsent preference only for a refresh of this exact view.
    if (memory.atlas) quiet.input.checked = memory.atlas.revision === api.revision && !!memory.atlas.quiet;
    const path = id => ancestry(model,id);
    const get = id => entries.get(id);
    const title = id => get(id)?.name || 'Welt';
    const inVault = () => model.charts.has(scope);
    const canOpen = p => p && (p.children.length || model.charts.has(p.id)) && p.id !== scope;
    const who = p => p.here ? 'Hier' : p.visited ? 'Besucht' : p.reported ? 'Hinweis' : 'Bekannt';
    const kind = p => p.room?.gate ? (inVault() ? 'Eingang' : p.type) : p.room?.level != null ? `Ebene ${p.room.level}` : p.type;
    const below = (p,id) => path(id).includes(p.id);
    const quests = [...entries.values()].flatMap(p=>p.quests.map(q=>({ q,p })));
    const home = button('at-home','◎ Mein Ort',()=>locate(here));
    const back = button('at-back','‹',()=>restore(trail.pop()),'Zur vorherigen Ansicht');
    const minus = button('','−',()=>scale(-1),'Verkleinern');
    const plus = button('','+',()=>scale(1),'Vergrößern');
    const size = button('at-scale','',()=>scale(0),'Zoom auf 100 %');
    const mode = element('select','at-edition');
    mode.setAttribute('aria-label','Kartenstil');
    for (const [value,name] of Object.entries(editions)) {
        const option = element('option','',name);
        option.value = value;
        mode.append(option);
    }
    mode.value = style;
    mode.onchange = () => {
        style = mode.value;
        remember('atlas.style',style);
        draw(true,true);
    };
    tools.append(mode,minus,size,plus);
    links.append(back,home);
    home.disabled = !here;
    for (const [id,label,open] of [[shortcuts.town,'Stadt',true],[shortcuts.region,'Umland',true],[shortcuts.guild,'Gilde',false]]) {
        if (!id) continue;
        const b = button('at-shortcut',label,()=>open && get(id).children.length ? enter(id) : locate(id),label+' · '+title(id));
        links.append(b);
    }
    if (shortcuts.targets.length===1) {
        const [target] = shortcuts.targets;
        const label = get(target).quests.some(q=>q.label==='Abgabe') ? '✦ Abgabe' : '✦ Ziel';
        links.append(button('at-objective',label,()=>locate(target),label+' · '+title(target)));
    } else if (shortcuts.targets.length) {
        links.append(button('at-objective','✦ Ziele',()=>selectTab('Ziele')));
    }
    if (model.goal) links.append(button('at-shortcut','➳ Reise',()=>locate(model.goal),'Reiseziel · '+title(model.goal)));

    function pathBar() {
        nav.replaceChildren();
        back.disabled = !trail.length;
        for (const id of [null,...path(scope)]) {
            const crumb = button('at-crumb',title(id),()=>enter(id),title(id));
            if (id===scope) crumb.setAttribute('aria-current','location');
            if (nav.childElementCount) nav.append(mark('','›'));
            nav.append(crumb);
        }
        nav.scrollLeft = nav.scrollWidth;
    }
    function center() {
        const [x,y] = diagram.pos.get(selected) || [diagram.width/2,diagram.height/2];
        port.scrollLeft = x * zoom - port.clientWidth/2;
        port.scrollTop = y * zoom - port.clientHeight/2;
    }
    function scale(change) {
        if (change != null) {
            zoom = change ? Math.max(.6, Math.min(2,Math.round((zoom+change*.2)*10)/10)) : 1;
            remember('atlas.zoom',zoom);
        }
        size.textContent = Math.round(100*zoom)+' %';
        minus.disabled = zoom<=.6;
        plus.disabled = zoom>=2;
        map.style.transform = `scale(${zoom})`;
        paper.style.width = `${Math.ceil(diagram.width*zoom)}px`;
        paper.style.height = `${Math.ceil(diagram.height*zoom)}px`;
        port.dataset.wide = String(port.scrollWidth>port.clientWidth || port.scrollHeight>port.clientHeight);
        if (change!=null) center();
    }
    function capture() {
        return { selected,scope,tab,sheet,query:search.value,x:port.scrollLeft,y:port.scrollTop,top:pane.scrollTop,
            caret:document.activeElement===search ? [search.selectionStart,search.selectionEnd] : null,
            folds:[...pane.querySelectorAll('.at-fold')].map(e=>e.getAttribute('aria-expanded')),
            expanded:[...pane.querySelectorAll('details')].map(e=>e.open) };
    }
    const valid = snap => !!snap && (!snap.selected || entries.has(snap.selected)) && (!snap.scope || entries.has(snap.scope));
    function restore(snap) {
        if (!valid(snap)) return;
        ({ selected,scope,sheet } = snap);
        selectTab(snap.tab);
        if (snap.query) { search.value = snap.query; contents(); }
        draw(true);
        port.scrollLeft = snap.x;
        port.scrollTop = snap.y;
        [...pane.querySelectorAll('details')].forEach((el,i)=>{ if (snap.expanded[i]!=null) el.open = snap.expanded[i]; });
        [...pane.querySelectorAll('.at-fold')].forEach((el,i)=>{
            if (snap.folds?.[i] && el.getAttribute('aria-expanded')!==snap.folds[i]) el.click();
        });
        pane.scrollTop = snap.top;
        if (snap.caret) { search.focus({preventScroll:true}); search.setSelectionRange(...snap.caret); }
    }
    function bookmark() {
        if (diagram) trail.push(capture());
        if (trail.length>24) trail.shift();
    }
    function enter(id) {
        bookmark();
        scope = id;
        selected = id || (model.roots.length===1 ? model.roots[0] : null);
        sheet = 0;
        selectTab('Ort');
        draw(true);
    }
    function locate(id) {
        bookmark();
        selected = id;
        const p = get(id);
        const inside = p?.room && (!p.room.gate || id===dungeon?.id || id===scope);
        scope = inside ? p.room.vault : p?.parent || null;
        sheet = atlasPage(cards(),selected);
        selectTab('Ort');
        draw(true);
    }
    function navigate(p) {
        if (p.id===selected && canOpen(p)) return enter(p.id);
        selected = p.id;
        selectTab('Ort');
    }
    function highlight() {
        for (const [id,pin] of pins) {
            pin.setAttribute('aria-pressed',String(selected===id));
            const sequence = recent.map((r,i)=>(inVault() ? id===r : below(get(id),r)) ? i+1 : 0).filter(Boolean);
            pin.querySelector('.at-number').textContent = tab==='Verlauf' ? sequence.join(' · ') : '';
        }
    }
    function cards() {
        return inVault() ? [...entries.values()].filter(p=>p.room?.vault===scope) : (get(scope)?.children || model.roots).map(get);
    }
    function showPage(offset) {
        bookmark();
        sheet += offset;
        selected = scope;
        selectTab('Ort');
        draw(true);
    }
    function pinFor(p,x,y) {
        const local = below(p,here) && (!inVault() || p.here);
        const goal = quests.some(({p:t})=>inVault() ? t.id===p.id : below(p,t.id));
        const going = model.goal && (inVault() ? p.id===model.goal : below(p,model.goal));
        const pin = button('at-pin','',()=>navigate(p));
        const caption = [p.name,kind(p),who(p)];
        if (local && !p.here) caption.push('Standort im Gebiet');
        if (goal) caption.push('Auftrag');
        if (going) caption.push('Reiseziel');
        if (canOpen(p)) caption.push('Unterorte vorhanden');
        if(p.room?.dropped.length)caption.push('Eigene Gegenstände am Boden');
        pin.title = caption.join(' · ');
        pin.setAttribute('aria-label',pin.title);
        pin.style.left = `${x}px`;
        pin.style.top = `${y}px`;
        const emblem = mark('at-emblem');
        const art = markerArt(p);
        const sigil = art==='guild' ? 5 : realms.indexOf(p.id);
        const sprite = sigil===-1 ? artIndexes.indexOf(art) : sigil;
        if (inVault()) {
            emblem.append(mark('at-room',p.room.gate ? '⌂' : p.room.section || '◇'));
        } else if ((style==='game' || style==='paint') && sprite!==-1) {
            const miniature = mark('at-miniature');
            if (sigil!==-1) miniature.classList.add('at-sigil');
            miniature.style.backgroundPosition = `${(sprite%3)*50}% ${Math.floor(sprite/3)*(sigil===-1 ? 50 : 100)}%`;
            emblem.append(miniature);
        } else {
            emblem.innerHTML = cut(p.art,p.name.codePointAt(0)||0);
        }
        if (local) { pin.classList.add('is-here'); emblem.append(mark('at-beacon','◆')); }
        if (goal) emblem.append(mark('at-goal','✦'));
        if (going) emblem.append(mark('at-going','➤'));
        if(p.room?.dropped.length)emblem.append(mark('at-pack','▣'));
        if (p.room?.danger) emblem.append(mark('at-danger','!'));
        const subtitle = [kind(p),canOpen(p) ? `${p.children.length} ${p.children.length===1 ? 'Ort' : 'Orte'} ›` : null,p.reported && !p.visited ? 'Hinweis' : null];
        pin.append(emblem,mark('at-label',p.name),mark('at-kind',subtitle.filter(Boolean).join(' · ')),mark('at-number'));
        map.append(pin);
        pins.set(p.id,pin);
    }
    function draw(reframe=false, keep=false) {
        const genre = mapGenre(get(scope),inVault());
        const w = frame.offsetWidth, h = frame.offsetHeight;
        if (!reframe && rendered?.w===w && rendered?.h===h) return;
        rendered = { w,h };
        pathBar();
        const all = cards();
        diagram = atlasLayout(all,genre,w,h,sheet);
        sheet = diagram.page || 0;
        root.dataset.plate = style;
        root.dataset.genre = genre;
        map.classList.toggle('is-compact',diagram.compact);
        map.classList.toggle('is-large',diagram.height>540 && !diagram.compact);
        const background = block('at-relief');
        background.setAttribute('aria-hidden','true');
        if (style==='game' && genre!=='vault') {
            if (!cache.has(genre)) {
                const art = block('at-board');
                art.innerHTML = gamePlate(genre);
                cache.set(genre,art);
            }
            background.append(cache.get(genre));
        } else if (style==='sky' || genre==='vault') {
            const motif = genre==='vault' ? 'vault' : 'sky';
            if (!cache.has(motif)) {
                const art = block('at-stars');
                art.innerHTML = plate(motif);
                cache.set(motif,art);
            }
            background.append(cache.get(motif));
        }
        map.replaceChildren(background);
        map.style.width = `${diagram.width}px`;
        map.style.height = `${diagram.height}px`;
        if (inVault()) {
            map.append(connections(model.charts.get(scope),diagram));
            for (const { y,level } of diagram.bands) {
                const band = block('at-band','Ebene '+level);
                band.style.top = `${y}px`;
                map.append(band);
            }
        }
        const trails = !inVault() && style==='game' ? atlasTrail(model,diagram.pos) : [];
        if (trails.length) map.append(trailLayer(trails,diagram));
        pins.clear();
        for (const [id,[x,y]] of diagram.pos) pinFor(get(id),x,y);
        if (!all.length) map.append(block('at-empty','Noch keine Einträge auf dieser Karte.'));
        highlight();
        legend.replaceChildren(mark('','◆ Hier'),mark('','✦ Auftrag'));
        if (diagram.pages>1) {
            const prev = button('','‹',()=>showPage(-1),'Vorheriges Blatt'), next = button('','›',()=>showPage(1),'Nächstes Blatt');
            prev.disabled = sheet===0;
            next.disabled = sheet+1===diagram.pages;
            legend.append(prev,mark('',`${sheet+1} / ${diagram.pages}`),next);
        }
        legend.append(mark('',inVault() ? (scope===dungeon?.id ? 'Gold · Rückweg' : 'Bekannte Räume')+'   /   ‖ versperrt   /   › Einbahnweg' : trails.length ? '┅ Reiseverlauf · Lage schematisch' : 'Illustration · Lage und Wege schematisch'));
        scale();
        if (!keep) center();
    }

    function item(id, prefix, detail) {
        const n = button('at-row','',() => locate(id));
        if (prefix) n.append(mark('at-index',prefix));
        n.append(mark('at-rname',title(id)));
        if (detail) n.append(mark('at-meta',detail));
        return n;
    }
    function trip(o, into = pane) {
        const action = button('at-travel', '➳  ' + o.label, e => {
            if (e.detail <= 1) api.go(o.key,quiet.input.checked);
        });
        action.disabled = !!(api.blocked || o.disabled || model.blocked);
        into.append(action);
        const info = [o.sub,...(o.tags || [])].filter(Boolean).join(' · ');
        if (info) into.append(block('at-meta',info));
        if (o.disabled) into.append(block('at-alert',o.disabled));
        if (o.detail) {
            const more = element('details','at-route');
            more.append(element('summary','','Details'),block('at-meta',o.detail));
            into.append(more);
        }
    }
    function quest(q) {
        pane.append(button('at-link',`✦ ${q.label} · ${q.title} ›`,() => api.open('quests',q.id)));
    }
    function ways(p) {
        const chart = model.charts.get(scope);
        const ways = chart.edges.filter(e => e.from === p.id || e.to === p.id);
        if (ways.length) pane.append(block('at-heading','Bekannte Verbindungen'));
        for (const e of ways) {
            const out = e.from === p.id;
            const label = e.blocked ? 'Versperrt · '+e.blocked : e.oneWay ? (out ? 'Nur hin' : 'Nur von dort') : 'Beidseitig';
            pane.append(item(out ? e.to : e.from, e.oneWay ? (out ? '→' : '←') : '↔', label));
        }
        if (chart.back.length > 1) {
            pane.append(block('at-heading','Bekannter Rückweg'));
            pane.append(block('at-meta',chart.back.map(title).join(' › ')));
        }
    }
    function details() {
        const p = get(selected);
        if (!p) {
            pane.append(block('at-title','Bekannte Welt'),block('at-meta','Wähle ein Gebiet, um seine Orte zu erkunden.'));
            for (const id of model.roots) pane.append(item(id,'◇',get(id).type));
            return;
        }
        const picture = block('at-illustration');
        const scene = { house: 'inside', city: 'street', stall:'street', gate:'gate', chamber:'dungeon' }[markerArt(p)];
        picture.dataset.motif = landscape({ frame:scene, fn: p.art === 'guild' ? 'guild_hall' : null }, p.name);
        picture.setAttribute('aria-hidden','true');
        pane.append(picture);
        const heading=block('at-title',p.name);
        const star=button('at-favorite','',()=>{marks.toggle(p);labelStar();});
        function labelStar(){
            const on=marks.marked(p);
            star.textContent=on?'★':'☆';
            star.setAttribute('aria-pressed',String(on));
            star.title=on?'Aus Favoriten entfernen':'Als Favorit im Ortsbaum merken';
            star.setAttribute('aria-label',star.title+' · '+p.name);
        }
        labelStar();
        pane.append(star,heading,block('at-heading',`${kind(p)}   ·   ${who(p)}`));
        if(p.room?.level>0){
            const rooms=[...entries.values()].filter(o=>o.room?.vault===p.room.vault && o.room.level===p.room.level);
            const visited=rooms.filter(o=>o.visited || o.here).length;
            pane.append(block('at-meta',`Ebene ${p.room.level} · ${visited} von ${rooms.length} bekannten Räumen besucht`));
        }
        if(p.room?.dropped.length){
            pane.append(block('at-heading','▣ Selbst zurückgelassen'));
            for(const o of p.room.dropped)pane.append(block('at-note',o.qty+' × '+o.name));
        }
        if (canOpen(p)) pane.append(button('at-open', model.charts.has(p.id) ? 'Dungeonkarte öffnen ›' : 'Unterorte öffnen ›', () => enter(p.id)));
        if (p.room?.danger) pane.append(block('at-alert',`Zurückgelassene Gegner · ${p.room.danger}`));
        for (const q of p.quests) quest(q);
        if (p.here && shortcuts.guild && shortcuts.guild!==p.id && (inVault() || get(shortcuts.guild).travel.length))
            pane.append(button('at-open','Gildenhalle zeigen ›',()=>locate(shortcuts.guild)));
        const choices = [...(p.here ? model.ongoing : []),...p.travel,...(p.here && inVault() ? dungeon?.stubs || [] : [])];
        if (choices.some(o => !o.disabled)) pane.append(quiet.label);
        for (const o of choices) trip(o);
        if (model.blocked || api.blocked) pane.append(block('at-meta',model.blocked || 'Reiseauswahl momentan gesperrt.'));
        else if (choices.length)
            pane.append(block('at-meta','Zur Eingabe übernehmen. Erst Senden löst die Reise aus.'));
        else if (!p.here && !p.children.length && !canOpen(p)) pane.append(block('at-meta','Von hier ist kein direkter Reisebefehl verfügbar.'));
        for (const hint of p.hints) pane.append(block('at-note',hint));
        for (const note of p.room?.notes || []) pane.append(block('at-note',note.name));
        if (inVault()) ways(p);
        else if (p.id === scope) {
            if (p.children.length) pane.append(block('at-heading','Unterorte'));
            for (const id of p.children) pane.append(item(id, get(id).here ? '◆' : '◇',get(id).type));
        }
        const stays = recent.reduce((a,id,i) => id === p.id ? [...a,i+1] : a,[]);
        if (stays.length && stays.at(-1) > 1 && !p.room) {
            const previous = recent[stays.at(-1)-2];
            pane.append(block('at-heading','Vorherige Station'),item(previous,'‹',get(previous).type));
        }
        if (stays.length) pane.append(button('at-link', `Im Verlauf · ${stays.join(', ')} ›`,() => selectTab('Verlauf')));
    }
    // Offer exactly the composer's groups, including blocked options, older
    // hints and combined trips through the exit. A search also opens overflow.
    function routes(needle) {
        if (model.blocked) return pane.append(block('at-meta',model.blocked));
        const {follow,wait} = model.party;
        const names = members => members.map(m=>m.label).join(', ');
        if (follow.length) pane.append(block('at-meta','Reist mit · '+names(follow)));
        if (wait.length) pane.append(block('at-meta','Wartet · '+wait.map(m=>m.label+(get(m.at)?' ('+title(m.at)+')':'')).join(', ')));
        const matches = o => !needle || [o.label,o.sub,...o.tags,get(o.to)?.type].join(' ').toLocaleLowerCase().includes(needle);
        let count = 0;
        for (const {key,label,options} of model.groups) {
            const list = options.filter(matches);
            if (!list.length) continue;
            if (!count) {
                pane.append(quiet.label,block('at-meta','Erst Senden löst die Reise aus.'));
            }
            count += list.length;
            const shown = needle ? list : key==='archive' ? [] : list.filter(o=>!o.more).slice(0,key==='out' ? OUT_SHOWN : 6);
            if (shown.length) pane.append(block('at-heading',label));
            for (const o of shown) trip(o);
            const rest = list.filter(o=>!shown.includes(o));
            if (rest.length) {
                const more = element('details','at-route');
                more.append(element('summary','',(shown.length ? 'Mehr' : label)+' ('+rest.length+')'));
                for (const o of rest) trip(o,more);
                pane.append(more);
            }
        }
        if (!count) pane.append(block('at-meta',needle ? 'Kein passender Weg.' : 'Derzeit keine Reiseauswahl.'));
    }
    // A known place need not have a travel option. Browsing the hierarchy
    // never drafts an action. Expand the hall's and current place's parents
    // even on long lists, so returning from a dungeon takes a single click.
    function tree() {
        const expanded = new Set([here,selected,shortcuts.guild,...shortcuts.targets].flatMap(path));
        const branch = id => {
            const p = get(id);
            const row = element('li','at-branch');
            const caption = button('at-leaf',p.name,()=>locate(id),[p.name,kind(p),who(p)].join(' · '));
            if (p.here) caption.setAttribute('aria-current','location');
            if (p.quests.length) caption.prepend(mark('at-star','✦ '));
            row.append(caption);
            if (p.children.length) {
                const list = element('ul','');
                const fold = button('at-fold','',()=>toggle(list.hidden),'Unterorte von '+p.name);
                function toggle(show) {
                    fold.setAttribute('aria-expanded',String(show));
                    fold.textContent = show ? '▾' : '▸';
                    list.hidden = !show;
                }
                toggle(expanded.has(id) || entries.size<=20);
                row.prepend(fold);
                list.append(...p.children.map(branch));
                row.append(list);
            }
            return row;
        };
        const list = element('ul','at-tree');
        list.append(...model.roots.map(branch));
        pane.append(list);
    }
    function contents() {
        pane.replaceChildren();
        pane.scrollTop = 0;
        const needle = search.value.trim().toLocaleLowerCase();
        if (tab==='Wege') routes(needle);
        else if (needle) {
            const hits = [...entries.values()].filter(p => `${p.name} ${p.type}`.toLocaleLowerCase().includes(needle));
            pane.append(block('at-heading',`${hits.length} Treffer`));
            for (const p of hits) pane.append(item(p.id, '⌖', path(p.id).slice(0,-1).map(title).concat(p.type).join(' › ')));
        } else if (tab === 'Ortsbaum') {
            const favorites=marks.list();
            if(favorites.length){
                pane.append(block('at-heading','Favoriten'));
                for(const p of favorites)pane.append(item(p.id,'★',title(p.parent)));
                pane.append(block('at-heading','Alle Orte'));
            }
            tree();
        }
        else if (tab === 'Verlauf') {
            pane.append(block('at-heading','Letzte Stationen'),block('at-meta','Reihenfolge der Ortswechsel. Die Karte fasst Stationen im selben Gebiet zusammen.'));
            if (!recent.length) pane.append(block('at-meta','Noch keine Stationen vermerkt.'));
            recent.forEach((id,i) => pane.append(item(id,String(i+1).padStart(2,'0'),get(id).parent && title(get(id).parent))));
        } else if (tab === 'Ziele') {
            pane.append(block('at-heading','Aktive Aufträge'));
            if (!quests.length) pane.append(block('at-meta','Keine bekannten Auftragsorte.'));
            for (const { p,q } of quests) {
                pane.append(item(p.id,'✦',q.label));
                quest(q);
            }
            pane.append(button('at-link','Auftragsbuch öffnen ›',() => api.open('quests')));
        } else details();
    }
    const sections = ['Ort','Ortsbaum','Wege','Verlauf','Ziele'].map(name => button('',name,() => selectTab(name)));
    tabs.append(...sections);
    function selectTab(name) {
        search.value = '';
        tab = name;
        search.placeholder = tab==='Wege' ? 'Reiseziel suchen …' : 'Ort oder Ortsart suchen …';
        search.setAttribute('aria-label',tab==='Wege' ? 'Reiseoptionen durchsuchen' : 'Bekannte Orte durchsuchen');
        for (const b of sections) b.setAttribute('aria-pressed',String(b.textContent === tab));
        contents();
        highlight();
    }
    search.addEventListener('input',contents);
    search.addEventListener('keydown',e => {
        if (e.key === 'Enter' && search.value.trim()) { e.preventDefault(); if (tab!=='Wege') pane.querySelector('button')?.click(); }
    });
    // Native touch scrolling and keyboard paging stay intact. Dragging starts
    // only on the free background, so a mouse drag cannot choose a destination.
    let drag;
    port.addEventListener('pointerdown', e => {
        if (e.pointerType !== 'mouse' || e.button !== 0 || port.dataset.wide !== 'true' || e.target.closest('button')) return;
        drag = [e.clientX + port.scrollLeft, e.clientY + port.scrollTop];
        port.classList.add('is-dragging');
        port.setPointerCapture(e.pointerId);
    });
    port.addEventListener('pointermove', e => {
        if (!drag || !port.hasPointerCapture(e.pointerId)) return;
        port.scrollLeft = drag[0]-e.clientX;
        port.scrollTop = drag[1]-e.clientY;
    });
    port.addEventListener('lostpointercapture', () => {
        drag = null;
        port.classList.remove('is-dragging');
    });
    if (valid(memory.atlas)) {
        trail.push(...memory.atlas.trail.filter(valid));
        restore(memory.atlas);
    } else {
        const target = api.placeId?.target;
        if (target==='world') enter(null);
        else if (target==='guild' && shortcuts.guild) locate(shortcuts.guild);
        else if (target==='quests' && shortcuts.targets.length===1) locate(shortcuts.targets[0]);
        else {
            locate(entries.has(api.placeId) ? api.placeId : here);
            if (target==='quests') selectTab('Ziele');
            if (target==='routes') selectTab('Wege');
        }
    }
    const resize = new ResizeObserver(() => draw());
    resize.observe(frame);
    return () => {
        resize.disconnect();
        memory.atlas = { ...capture(),trail,revision:api.revision,quiet:quiet.input.checked };
        root.remove();
    };
}

// The normal Atlas opens the geographic book. The existing journal remains
// responsible for travel controls, search, surveyed rooms and observed exits.
export function mountWorldBook(container, api) {
    const target = api.placeId?.target;
    if (target && target !== 'world') {
        const dispose = mountAtlas(container, target === 'journal' ? {...api, placeId:api.placeId.id} : api);
        container.querySelector('.at-links').prepend(button('at-shortcut','Weltatlas',()=>api.open('atlas',{target:'world'})));
        return dispose;
    }
    const host = block('avs-world','Atlas wird geöffnet …');
    container.append(host);
    const journal = id => api.open('atlas',{target:'journal',id});
    let closed = false, dispose;
    import('./world/view.js').then(async view => {
        if (closed) return;
        const sheets = await view.prepare(api);
        if (!closed) dispose = view.show(host, api, sheets, journal);
    }).catch(error => {
        if (closed) return;
        console.warn('[Avereth] Atlas', error);
        container.replaceChildren(block('at-note','Karten nicht verfügbar. Installation prüfen.'),
            button('at-home','Ortsbuch & Reisen',()=>journal()));
    });
    return () => { closed = true; dispose?.(); host.remove(); };
}
