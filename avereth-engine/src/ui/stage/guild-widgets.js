// The text of a contract, item, seller or reply always enters as text, never as markup.
export function el(tag, cls, text) {
    const node = document.createElement(tag);
    if (cls) node.className = cls;
    if (text != null) node.textContent = text;
    return node;
}

export function button(text, press, cls = '', disabled = false) {
    const node = el('button', cls, text);
    node.type = 'button';
    node.disabled = !!disabled;
    node.addEventListener('click', event => {
        if (node.isConnected && !node.disabled) press(event);
    });
    return node;
}

export function line(...bits) {
    return bits.filter(x => x || x === 0).join(' · ');
}

export function gold(n) {
    return Number.isSafeInteger(n) ? n + ' Gold' : '';
}

export function heading(text, meta) {
    const box = el('div', 'g-heading');
    box.append(el('div', 'g-label', meta), el('h3', '', text));
    return box;
}

export function item(title, meta, press, active) {
    const node = button(null, press, 'g-item');
    node.setAttribute('aria-pressed', String(active));
    node.append(el('span', '', title), el('small', '', meta));
    return node;
}

// A die-cut brass signet. All geometry is local and decorative, including its ribbon.
export function signet(kind = 'charter') {
    const node = el('span', 'g-signet');
    node.setAttribute('aria-hidden', 'true');
    const glyphs = {
        charter: '<path d="M37 33h26q4 0 4 5v3h-7m0 20V37q0-4 4-4M37 33q-4 0-4 4v17h19v4q0 7 6 6 2 0 2-3M33 54h-4v4q0 6 6 6h23m-18-22h13m-13 6h9"/>',
        complete: '<path d="M31 48l11 12 23-26" stroke-width="4"/><path d="M31 54l11 12 22-24"/>',
        trade: '<path d="M48 30v31m-8 3h16M30 39l36-5M33 39l-8 13h16zm29-4-8 13h16zM25 52q8 11 16 0M54 48q8 11 16 0"/><circle cx="48" cy="36" r="3"/>',
    };
    node.innerHTML = `<svg viewBox="0 0 96 100" fill="none" stroke="currentColor">
        <path d="M29 60 15 96l18-7 8 10 10-36zm38 0 14 36-18-7-8 10-10-36z" fill="#6c392c"/>
        <path d="M48 3l8 6 12-1 6 9 10 4 1 11 7 9-3 10 2 10-8 8-4 10-12 2-8 7-11-2-11 2-8-7-12-2-4-10-8-8 2-10-3-10 7-9 1-11 10-4 6-9 12 1z" fill="#35251d"/>
        <circle cx="48" cy="46" r="36" stroke-width="4" stroke-dasharray="1 3"/>
        <circle cx="48" cy="46" r="32" fill="#182521"/>
        <path d="M19 48a29 29 0 0 0 58 0M42 22h12M48 19v6" opacity=".6"/>
        <g stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">${glyphs[kind]}</g>
    </svg>`;
    return node;
}

export function wallet(api) {
    const value = api.state.entities?.pc?.sheet?.gold;
    return el('span', 'g-wallet', Number.isSafeInteger(value) ? 'Beutel · ' + gold(value) : 'Beutel');
}

export function blank(title, hint) {
    const box = el('div', 'g-blank');
    box.append(signet(), el('h3', '', title), el('p', '', hint));
    return box;
}

export function choiceButtons(list, options, selected, pick) {
    const entries = options.map(([key, title, meta]) => {
        const node = item(title, meta, () => {
            if (node.getAttribute('aria-pressed') === 'true') return;
            for (const other of entries) other.setAttribute('aria-pressed', String(other === node));
            pick(key);
        }, key === selected);
        list.append(node);
        return node;
    });
    const current = entries.find(x => x.getAttribute('aria-pressed') === 'true');
    if (current) list.scrollTop = current.offsetTop;
}
