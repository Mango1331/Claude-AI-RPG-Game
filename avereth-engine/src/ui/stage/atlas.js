import { atlasModel, ancestry } from './atlas-model.js';
import { landscape } from './figures.js';
import { cut, plate } from './atlas-art.js';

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

const tiles = [
    null, [[.5,.49]], [[.31,.56],[.69,.4]],
    [[.5,.27],[.23,.7],[.77,.67]],
    [[.27,.33],[.74,.26],[.34,.73],[.72,.68]],
    [[.19,.33],[.5,.23],[.81,.32],[.32,.72],[.68,.7]],
    [[.18,.34],[.5,.22],[.82,.33],[.18,.74],[.5,.63],[.82,.73]],
];

// Positions are functions of viewport, edition and visible entries only.
// Room charts have their own lanes per known level. Sections are never filled in.
function layout(items, w, h, style) {
    const n = items.length, vault = style === 'vault';
    const rows = new Map(), pos = new Map();
    if (vault) {
        for (const p of items) {
            const level = p.room?.gate ? 'gate' : p.room?.level;
            if (!rows.has(level)) rows.set(level, []);
            rows.get(level).push(p);
        }
        const groups = [...rows.values()].sort((a,b) => (a[0].room?.level ?? Infinity) - (b[0].room?.level ?? Infinity));
        // Fold the gate into the first lane. Long levels scroll horizontally.
        if (groups.length > 1 && groups[0][0].room?.gate) groups[1].unshift(...groups.shift());
        const cols = Math.max(1, ...groups.map(lane => lane.length));
        const width = Math.max(w, cols * 202), height = Math.max(h, groups.length * 226);
        groups.forEach((lane, i) => {
            lane.sort((a,b) => Number(!!b.room?.gate) - Number(!!a.room?.gate) || (a.room?.section ?? Infinity) - (b.room?.section ?? Infinity));
            lane.forEach((p, j) => pos.set(p.id, [(j+.5) * width / cols, (i+.5) * height / groups.length + (j % 2 ? 10 : -10)]));
        });
        return { width, height, pos };
    }
    const sky = style === 'sky';
    const ring = sky && n > 1 && n <= 6;
    const cols = n <= 4 ? Math.min(n, 2) : n <= 6 ? 3 : Math.max(2, Math.floor(w/224));
    const width = Math.max(w, Math.max(1,cols) * (n < 5 ? 239 : 211));
    const height = Math.max(h, ring && n >= 4 ? 595 : Math.max(280,Math.ceil(n / Math.max(1,cols)) * 226));
    items.forEach((p, i) => {
        if (ring) {
            const a = i * 2 * Math.PI / n - (n === 2 || n === 4 ? 0 : Math.PI/2);
            // Six stations need the full horizontal radius to keep every
            // rectangular hit target distinct on the narrowest chart.
            const rx = width*.5 - (n === 6 ? 97 : 110);
            pos.set(p.id, [width*.5 + Math.cos(a)*rx, height*.5 + Math.sin(a)*(height*.5 - 116)]);
        } else if (tiles[n]) {
            const [x,y] = tiles[n][i];
            pos.set(p.id, [x*width,y*height]);
        } else {
            const x = i%cols, y = Math.floor(i/cols);
            pos.set(p.id, [(x+.5) * width / cols, (y+.5) * height / Math.ceil(n/cols) + (x%2 ? 13 : -13)]);
        }
    });
    return { width, height, pos };
}

function connections(dungeon, pos) {
    const layer = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    layer.setAttribute('aria-hidden', 'true');
    for (const edge of dungeon.edges) {
        if (!pos.has(edge.from) || !pos.has(edge.to)) continue;
        const [x, y] = pos.get(edge.from), [u, v] = pos.get(edge.to);
        const step = dungeon.back.indexOf(edge.from);
        const back = step >= 0 && Math.abs(step - dungeon.back.indexOf(edge.to)) === 1 && dungeon.back.includes(edge.to);
        const g = document.createElementNS(layer.namespaceURI, 'g');
        g.setAttribute('class', edge.blocked ? 'is-barred' : back ? 'is-return' : '');
        const line = document.createElementNS(layer.namespaceURI, 'path');
        line.setAttribute('d', `M${x} ${y-19}L${u} ${v-19}`);
        g.append(line);
        if (edge.blocked || edge.oneWay) {
            const sigil = document.createElementNS(layer.namespaceURI, 'path');
            sigil.setAttribute('d', edge.blocked ? 'M-4 -9V9M4 -9V9' : 'M-6 -9L5 0 -6 9');
            sigil.setAttribute('transform', `translate(${(x+u)/2} ${(y+v)/2-19}) rotate(${Math.atan2(v-y,u-x)*180/Math.PI})`);
            g.append(sigil);
        }
        layer.append(g);
    }
    return layer;
}

export function mountAtlas(container, api) {
    const model = atlasModel(api.state, api.content);
    const { entries, dungeon, here, recent } = model;
    const root = block('avs-atlas');
    root.dataset.motion = api.motion || 'full';
    const bar = block('at-bar'), nav = element('nav','at-nav'), tools = block('at-tools');
    const view = block('at-view'), port = block('at-port'), paper = block('at-paper'), map = block('at-map');
    const side = element('aside','at-aside'), tabs = block('at-tabs'), pane = block('at-pane');
    const legend = block('at-legend'), search = element('input','at-search');
    nav.setAttribute('aria-label', 'Kartenausschnitt');
    port.tabIndex = 0;
    port.setAttribute('aria-label', 'Karte verschieben');
    port.setAttribute('role','region');
    pane.setAttribute('aria-live','polite');
    search.type = 'search';
    search.placeholder = 'Ort oder Ortsart suchen …';
    search.setAttribute('aria-label','Bekannte Orte durchsuchen');
    search.autocomplete = 'off';
    bar.append(nav,tools);
    paper.append(map);
    port.append(paper);
    view.append(port,legend);
    side.append(search,tabs,pane);
    root.append(bar,view,side);
    container.replaceChildren(root);

    let selected, scope, style = 'ink', tab = 'Ort', zoom = 1;
    let diagram, rendered, pins = new Map(), fit = 1;
    const cache = new Map();
    const path = id => ancestry(model, id);
    const get = id => entries.get(id);
    const title = id => get(id)?.name || 'Welt';
    const inVault = () => dungeon && scope === dungeon.id;
    const canOpen = p => p && (p.children.length || p.id === dungeon?.id) && p.id !== scope;
    const who = p => p.here ? 'Hier' : p.visited ? 'Besucht' : p.reported ? 'Hinweis' : 'Bekannt';
    const kind = p => p.room?.gate ? 'Eingang' : p.room?.level != null ? `Ebene ${p.room.level}` : p.type;
    const below = (p,id) => path(id).includes(p.id);
    const quests = [...entries.values()].flatMap(p => p.quests.map(q => ({ q, p })));
    const home = button('at-home','◎ Mein Ort',() => locate(here));
    const minus = button('','−',() => scale(-1),'Verkleinern');
    const plus = button('','+',() => scale(1),'Vergrößern');
    const size = button('at-scale','',() => scale(0),'Karte einpassen');
    const mode = button('at-edition','',() => {
        style = style === 'ink' ? 'sky' : 'ink';
        draw(true);
    });
    tools.append(home,mode,minus,size,plus);
    home.disabled = !here;

    function pathBar() {
        nav.replaceChildren();
        const ancestors = [null,...path(scope)];
        for (const id of ancestors) {
            const crumb = button('at-crumb',title(id),() => enter(id),title(id));
            if (id === scope) crumb.setAttribute('aria-current','location');
            if (nav.childElementCount) nav.append(mark('', '›'));
            nav.append(crumb);
        }
        nav.scrollLeft = nav.scrollWidth;
    }
    function center() {
        const pos = diagram.pos.get(selected);
        const [x,y] = pos || [diagram.width/2,diagram.height/2];
        port.scrollLeft = x * zoom - port.clientWidth/2;
        port.scrollTop = y * zoom - port.clientHeight/2;
    }
    function scale(change) {
        zoom = change ? Math.max(.8, Math.min(1.8,Math.round((zoom+change*.2)*10)/10)) : fit;
        size.textContent = Math.round(100*zoom)+' %';
        minus.disabled = zoom <= .8;
        plus.disabled = zoom >= 1.8;
        map.style.transform = `scale(${zoom})`;
        paper.style.width = `${Math.ceil(diagram.width*zoom)}px`;
        paper.style.height = `${Math.ceil(diagram.height*zoom)}px`;
        port.dataset.wide = String(port.scrollWidth > port.clientWidth || port.scrollHeight > port.clientHeight);
        center();
    }
    function enter(id) {
        scope = id;
        selected = id || (model.roots.length === 1 ? model.roots[0] : null);
        selectTab('Ort');
        draw(true);
    }
    function locate(id) {
        selected = id;
        scope = get(id)?.room && dungeon ? dungeon.id : get(id)?.parent || null;
        selectTab('Ort');
        draw(true);
    }
    function navigate(p) {
        if (p.id === selected && canOpen(p)) return enter(p.id);
        selected = p.id;
        selectTab('Ort');
        highlight();
    }
    function highlight() {
        for (const [id,pin] of pins) {
            pin.setAttribute('aria-pressed',String(selected === id));
            const sequence = recent.map((r,i) => (inVault() ? id === r : below(get(id), r)) ? i+1 : 0).filter(Boolean);
            const note = pin.querySelector('.at-number');
            note.textContent = tab === 'Verlauf' ? sequence.join(' · ') : '';
        }
    }

    function draw(reframe = false) {
        const edition = inVault() ? 'vault' : style;
        const w = port.clientWidth, h = port.clientHeight;
        if (!reframe && rendered?.w === w && rendered?.h === h) return;
        rendered = { w, h };
        pathBar();
        mode.hidden = !!inVault();
        mode.textContent = style === 'ink' ? '✧ Sternenkarte' : '✧ Kupferstich';
        const cards = inVault() ? [...entries.values()].filter(p => p.room)
            : (get(scope)?.children || model.roots).map(get);
        diagram = layout(cards,w,h,edition);
        root.dataset.plate = edition;
        fit = Math.max(.8,Math.min(w/diagram.width, h/diagram.height, 1));
        // When the drawing was shrunk to fit one axis, also use the extra
        // space in the other axis. Preserve the same minimum room spacing.
        if (fit < 1) diagram = layout(cards,w/fit,h/fit,edition);
        if (!cache.has(edition)) {
            const background = block('at-relief');
            background.innerHTML = plate(edition);
            cache.set(edition,background);
        }
        map.replaceChildren(cache.get(edition));
        map.style.width = `${diagram.width}px`;
        map.style.height = `${diagram.height}px`;
        if (inVault()) map.append(connections(dungeon,diagram.pos));
        pins = new Map();
        for (const p of cards) {
            const [x,y] = diagram.pos.get(p.id);
            const local = below(p, here) && (!inVault() || p.here);
            const goal = quests.some(({p:t}) => inVault() ? t.id === p.id : below(p,t.id));
            const pin = button('at-pin', '', () => navigate(p));
            const caption = [p.name,kind(p),who(p)];
            if (local && !p.here) caption.push('Standort im Gebiet');
            if (goal) caption.push('Auftrag');
            if (canOpen(p)) caption.push('Unterorte vorhanden');
            pin.title = caption.join(' · ');
            pin.setAttribute('aria-label',pin.title);
            pin.style.left = `${x}px`;
            pin.style.top = `${y}px`;
            const emblem = mark('at-emblem');
            emblem.innerHTML = cut(p.art, p.name.codePointAt(0) || 0);
            if (local) { pin.classList.add('is-here'); emblem.append(mark('at-beacon', '◆')); }
            if (goal) emblem.append(mark('at-goal', '✦'));
            if (p.room?.danger) emblem.append(mark('at-danger', '!'));
            const subtitle = [kind(p), canOpen(p) ? `${p.children.length} ${p.children.length === 1 ? 'Ort' : 'Orte'} ›` : null, p.reported && !p.visited ? 'Hinweis' : null];
            pin.append(emblem,mark('at-label',p.name),mark('at-kind',subtitle.filter(Boolean).join(' · ')),mark('at-number'));
            map.append(pin);
            pins.set(p.id,pin);
        }
        if (!cards.length) map.append(block('at-empty','Noch keine Einträge auf dieser Karte.'));
        highlight();
        legend.replaceChildren(mark('','◆ Standort'),mark('','✦ Auftrag'),
            mark('',inVault() ? 'Gold · bekannter Rückweg   /   ‖ versperrt   /   > Einbahnweg' : 'Illustration · Lage schematisch · ohne Maßstab'));
        scale(0);
    }

    function item(id, prefix, detail) {
        const n = button('at-row','',() => locate(id));
        if (prefix) n.append(mark('at-index',prefix));
        n.append(mark('at-rname',title(id)));
        if (detail) n.append(mark('at-meta',detail));
        return n;
    }
    function trip(o) {
        const action = button('at-travel', '➳  ' + o.label, e => {
            if (e.detail <= 1) api.go(o.key);
        });
        action.disabled = !!(api.blocked || o.disabled || model.blocked);
        pane.append(action);
        if (o.disabled || o.sub) pane.append(block('at-meta',o.disabled || o.sub));
    }
    function quest(q) {
        pane.append(button('at-link',`✦ ${q.label} · ${q.title} ›`,() => api.open('quests',q.id)));
    }
    function ways(p) {
        const ways = dungeon.edges.filter(e => e.from === p.id || e.to === p.id);
        if (ways.length) pane.append(block('at-heading','Bekannte Verbindungen'));
        for (const e of ways) {
            const out = e.from === p.id;
            const label = e.blocked ? 'Versperrt · '+e.blocked : e.oneWay ? (out ? 'Nur hin' : 'Nur von dort') : 'Beidseitig';
            pane.append(item(out ? e.to : e.from, e.oneWay ? (out ? '→' : '←') : '↔', label));
        }
        if (dungeon.back.length > 1) {
            pane.append(block('at-heading','Bekannter Rückweg'));
            pane.append(block('at-meta',dungeon.back.map(title).join(' › ')));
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
        const frame = { house: 'inside', city: 'street', stall:'street', gate:'gate', chamber:'dungeon' }[p.art];
        picture.dataset.motif = landscape({ frame, fn: p.art === 'guild' ? 'guild_hall' : null }, p.name);
        picture.setAttribute('aria-hidden','true');
        pane.append(picture);
        pane.append(block('at-title',p.name),block('at-heading',`${kind(p)}   ·   ${who(p)}`));
        if (canOpen(p)) pane.append(button('at-open', p.id === dungeon?.id ? 'Dungeonkarte öffnen ›' : 'Unterorte öffnen ›', () => enter(p.id)));
        if (p.room?.danger) pane.append(block('at-alert',`Zurückgelassene Gegner · ${p.room.danger}`));
        for (const q of p.quests) quest(q);
        if (p.here) model.ongoing.forEach(trip);
        p.travel.forEach(trip);
        if (p.here && inVault()) dungeon.stubs.forEach(trip);
        if (model.blocked || api.blocked) pane.append(block('at-meta',model.blocked || 'Reiseauswahl momentan gesperrt.'));
        else if (p.travel.length || (p.here && (model.ongoing.length || dungeon?.stubs.length)))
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
    // The full index folds on the same recorded parent relation as the map.
    function routes() {
        pane.append(block('at-heading','Wege von hier'));
        if (model.blocked) return pane.append(block('at-meta',model.blocked));
        const destinations = new Set([...entries.values()].filter(p => p.travel.length).flatMap(p => path(p.id)));
        if (!destinations.size && !model.ongoing.length && !dungeon?.stubs.length)
            return pane.append(block('at-meta','Derzeit keine Reiseauswahl.'));
        pane.append(block('at-meta','Ziel wählen, dann den Reisebefehl übernehmen.'));
        const branch = (into,id) => {
            const p = get(id);
            const children = p.children.filter(k => destinations.has(k));
            const destination = item(id, p.travel.every(o => o.disabled) ? '×' : '›', p.type);
            if (!children.length) return into.append(destination);
            const wrap = element('details','at-route');
            wrap.append(element('summary','',p.name));
            wrap.open = below(p,here);
            if (p.travel.length) wrap.append(destination);
            for (const child of children) branch(wrap,child);
            into.append(wrap);
        };
        model.ongoing.forEach(trip);
        if (dungeon?.stubs.length) pane.append(item(here,'◇','Unerkundete Schritte'));
        for (const id of model.roots.filter(id => destinations.has(id))) branch(pane,id);
    }
    function contents() {
        pane.replaceChildren();
        pane.scrollTop = 0;
        const needle = search.value.trim().toLocaleLowerCase();
        if (needle) {
            const hits = [...entries.values()].filter(p => `${p.name} ${p.type}`.toLocaleLowerCase().includes(needle));
            pane.append(block('at-heading',`${hits.length} Treffer`));
            for (const p of hits) pane.append(item(p.id, '⌖', path(p.id).slice(0,-1).map(title).concat(p.type).join(' › ')));
        } else if (tab === 'Wege') routes();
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
    const sections = ['Ort','Wege','Verlauf','Ziele'].map(name => button('',name,() => selectTab(name)));
    tabs.append(...sections);
    function selectTab(name) {
        search.value = '';
        tab = name;
        for (const b of sections) b.setAttribute('aria-pressed',String(b.textContent === tab));
        contents();
        highlight();
    }
    search.addEventListener('input',contents);
    search.addEventListener('keydown',e => {
        if (e.key === 'Enter' && search.value.trim()) { e.preventDefault(); pane.querySelector('button')?.click(); }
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
    locate(entries.has(api.placeId) ? api.placeId : here);
    const resize = new ResizeObserver(() => draw());
    resize.observe(port);
    return () => { resize.disconnect(); root.remove(); };
}
