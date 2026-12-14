import { esc } from '../view/components.js';
import { durationFields } from '../model/growth.js';
import { passivesOf, passiveSlots, passiveText, effectiveStats } from '../../passives.js';
import { deriveCharacter } from '../../derived.js';
import { classLines } from '../../v4/class_growth.js';
import { skillOf } from '../../content.js';
import { promotionPp } from '../../skills.js';

const attributes = [
    ['maxHp', 'Max. HP'], ['maxMp', 'Max. MP'], ['maxSta', 'Max. STA'], ['init', 'Initiative'],
    ['atk', 'ATK'], ['matk', 'MATK'], ['def', 'DEF'], ['mdef', 'MDEF'],
];
const sigils = {
    STR: 'M6 17 17 6l4-1-1 4L9 20M5 13l7 7M7 18l-4 4',
    VIT: 'M12 2 3 6v5q1 7 9 11 8-4 9-11V6Z M12 6v11M7 10h10',
    AGI: 'M3 20Q5 6 22 3Q19 17 3 20ZM3 20 16 9M6 17l7-1',
    INT: 'M12 2 21 11 12 22 3 11Z M12 2l4 9-4 11-4-11Z M3 11h18',
    PER: 'M1 12Q12 -3 23 12 12 27 1 12Z M16 12a4 4 0 1 0-8 0 4 4 0 1 0 8 0Z',
    WIL: 'M12 2q-8 10-7 14a7 6 0 0 0 14 0Q20 9 12 2ZM12 10l-3 6 3 6 3-6Z',
};
function symbol(key) {
    return `<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"><path d="${sigils[key] || sigils.INT}"/></svg>`;
}
function derived(before, after = before) {
    return `<dl class="bb-values">${attributes.map(([k, label]) => `<div><dt>${label}</dt><dd>${esc(before[k])}${after[k] !== before[k] ?
        ` <b>→ ${esc(after[k])}</b>` : ''}</dd></div>`).join('')}</dl>`;
}
export function pools(rows) {
    return rows.filter(([, v, max]) => v != null && max != null).map(([k, v, max]) =>
        `<div class="bb-pool bb-${k}"><span>${k}</span><meter aria-label="${k}" min="0" max="${max || 1}" value="${v}"></meter><strong>${v} / ${max}</strong></div>`).join('');
}
function overview({ pc, model, s, c, ui, button, seal, title, note, render, split }) {
    const { growth: g, sheet } = model;
    const sh = s.entities.pc.sheet;
    const stats = effectiveStats(sh, c);
    const jump = (tab, text) => button(text, () => { ui.tab = tab; render('tab-' + tab, true); }, { style: 'bb-highlight' });
    const passives = passivesOf(sh);
    const effects = sheet.rows.find(r => r.key === 'Effects')?.value;
    const head = `<div class="bb-profile">${seal({ id: 'pc', label: pc.name, kind: 'pc', side: 'ally' })}
        ${title('Stufe ' + pc.level + ' · ' + pc.cls, pc.name)}
        ${note('Rang ' + pc.power + (pc.guild ? ' · Gilde ' + pc.guild : ''))}</div>
        ${pools(['hp', 'mp', 'sta', 'xp'].map(k => [k.toUpperCase(), pc[k].v, pc[k].max]))}
        <div class="bb-row">${g.free ? jump('stats', g.free + ' Punkte verteilen') : ''}
        ${g.offers.length ? jump('offers', 'Entwicklung ansehen') : ''}</div>`;
    return split(head, `<h3>Eigenschaften</h3><div class="bb-attrs">${g.stats.map(({ key, value, label }) =>
        `<div>${symbol(key)}<span>${esc(label)}<small>${key}</small></span><strong>${value}${stats[key] !== value ? ` <b>→ ${stats[key]}</b>` : ''}</strong></div>`).join('')}</div>
        ${g.stats.some(r => stats[r.key] !== r.value) ? note('Der Pfeil zeigt den Wert einschließlich passiver Boni.') : ''}
        <h4>Kampfwerte</h4>${derived(deriveCharacter(sh, c))}
        <h4>Passive · ${passives.length} / ${passiveSlots(c)}</h4>
        ${passives.map(p => `<p>${esc(passiveText(p))}</p>`).join('') || note('Keine passiven Fähigkeiten.')}
        ${effects && effects !== '—' ? `<h4>Aktive Effekte</h4><p>${esc(effects)}</p>` : ''}`);
}

function allocation({ model: { growth: g }, api, pc, ui, render, title, note, button, act, ask, command, split, preview }) {
    const p = preview(), spent = g.free - p.left;
    const active = g.calm && !pc.dead;
    const planned = g.stats.reduce((total, row) => total + (ui.picks[row.key] || 0), 0);
    const excess = planned > g.free;
    const change = (r, delta) => {
        const key = r.key;
        ui.picks[key] = (ui.picks[key] || 0) + delta;
        const opposite = delta === 1 ? p.left === 1 : !ui.picks[key];
        render(key + (opposite ? -delta : delta));
    };
    const stats = g.stats.map(r => {
        const n = ui.picks[r.key] || 0;
        const step = delta => button(delta > 0 ? '+' : '−', () => change(r, delta), {
            key: r.key + delta, label: r.label + (delta === 1 ? ' erhöhen' : ' verringern'),
            disabled: !active || (delta === 1 ? excess || !p.left : !n),
        });
        return `<div class="bb-step">${symbol(r.key)}<span>${esc(r.label)}<small>${esc(r.key)} · ${r.value}${n ? ` <b>+${n}</b>` : ''}</small></span>
            ${step(-1)}<strong>${r.value + n}</strong>${step(1)}</div>`;
    }).join('');
    const summary = g.stats.filter(r => ui.picks[r.key]).map(r => r.key + ' +' + ui.picks[r.key]).join(' · ');
    const submit = () => ask(summary + ' endgültig verteilen? ' + p.left + ' Punkte bleiben frei.',
        'Verteilung bestätigen', () => command(p.command));
    return split(`${title('Attributpunkte', 'Punkte verteilen')}${stats}`,
        `<div aria-live="polite">${title('Vorschau · ' + pc.name, excess ? 'Zu viele Punkte ausgewählt' : p.left + ' von ' + g.free + ' frei')}
        <progress aria-label="Verteilte Punkte" max="${g.free || 1}" value="${spent}"></progress>${note(summary)}
        ${derived(p.before, p.after)}</div>
        ${note(excess ? 'Die verfügbaren Punkte haben sich geändert. Bitte entferne Punkte aus der Auswahl.' : !g.calm ? 'Während einer Begegnung ist die Verteilung gesperrt.' : !g.free ? 'Gerade sind keine Punkte frei.' :
            'Die Verteilung ist dauerhaft. Aktuelle HP, MP und STA werden nicht aufgefüllt.')}
        <div class="bb-row">${act('Verteilung prüfen', submit, 'bb-highlight', !p.command)}
        ${button('Zurücksetzen', () => { ui.picks = {}; render('tab-stats'); }, { disabled: !spent })}</div>`, 'bb-wide');
}

function offers({ model: { growth: g }, s, c, ui, act, action, ask, note, select, title, browse }) {
    const information = classLines(s, c).filter(line => !line.startsWith('CLASS CHOICE') && !line.startsWith('- '));
    const summary = '<h4>Klassenentwicklung</h4>' + information.map(note).join('');
    const type = o => o.kind === 'class' ? 'Klasse' : o.kind === 'passive' ? 'Passiv' : o.evolution ? 'Evolution' : 'Fähigkeit';
    if (!g.offers.length) return '<div class="bb-scroll" tabindex="0">' + title('Entwicklung', 'Kein offenes Angebot') + summary + '</div>';
    return browse(g.offers, o => o.name, type, o => {
        const later = o.kind === 'class';
        const current = Math.max(0, o.replace?.findIndex(x => x.id === ui.replacement) ?? -1);
        const chosen = () => o.replace?.find(x => x.id === ui.replacement) || o.replace?.[0];
        const take = x => ask(`${x.name} endgültig wählen?${chosen() ? ' Dafür geht ' + chosen().name + ' für immer verloren.' : ''}`,
            'Ja, wählen', () => action('accept', x.id, chosen()?.id || null));
        const decline = () => ask(later ? 'Die Klassenwahl verschieben? Sie bleibt mit #class verfügbar.' :
            o.name + ' endgültig ablehnen? Das Angebot kehrt nicht zurück.', later ? 'Ja, später' : 'Ja, ablehnen', () => action('decline', o.id));
        return title(type(o), o.name) + note(o.text) + note(o.blocked) +
            (g.calm ? '' : note('Die Entscheidung wartet bis nach dem Kampf.')) +
            (o.replace ? select('Dafür dauerhaft aufgeben', o.replace.map(x => x.name), current, i => { ui.replacement = o.replace[i].id; }) : '') +
            (o.options || [o]).map(x => `<section class="bb-rule">${x !== o ? `<h4>${esc(x.name)}</h4><p>${esc(x.text)}</p>` : ''}
            ${act(later ? 'Wählen …' : 'Annehmen …', () => take(x), 'bb-highlight', !g.calm || o.blocked)}</section>`).join('') +
            act(later ? 'Später' : 'Ablehnen …', decline, '', !g.calm) + summary;
    }, { empty: 'Aktuell steht keine Entscheidung an.' });
}

function learning({ model: { growth: g }, ui, select, action, ask, act, note, title, split }) {
    const l = g.learning;
    ui.duration ??= 0;
    const lesson = (group, what, text) => {
        const d = g.durations[ui.duration];
        const task = group === 'manuals' ? { kind: 'study', material: what.id } : { kind: 'train', learn: what.key || what.id };
        action('learn', { ...task, ...durationFields(d.value) }, text, d.label);
    };
    const list = [['goals', 'Lernziele', 'Weiterlernen'], ['manuals', 'Handbücher', 'Studieren'], ['teachers', 'Lehrer vor Ort', 'Unterricht erbitten'],
        ['skills', 'Fähigkeiten', 'Üben'], ['stats', 'Eigenschaften', 'Trainieren']];
    return split(title('Lernen & Üben', 'Übungsdauer') +
        select('Zeit', g.durations.map(d => d.label), ui.duration, i => { ui.duration = i; }) +
        note(g.calm ? 'Üben oder Studieren bereitet einen Spielzug vor. Erst mit dem Senden läuft die Spielzeit weiter.' : 'Lernen ist nach dem Kampf wieder möglich.'),
    list.filter(([group]) => l[group].length).map(([group, label, verb]) => `<h4>${label}</h4>` +
        l[group].map(what => {
            const text = what.name || what.label;
            const start = () => group === 'teachers' ? action('teach', what.id) : lesson(group, what, text);
            const abandon = () => ask('Lernziel aufgeben? Die investierten Lernpunkte gehen verloren. ' + text, 'Ja, aufgeben', () => action('abandonGoal', what.id));
            return `<div class="bb-lesson"><span>${esc(text)}</span>${act(verb, start, '', !g.calm)}
                ${group === 'goals' ? act('Aufgeben …', abandon, 'bb-warn', !g.calm) : ''}</div>`;
        }).join('')).join(''));
}

export function heroBook(ctx) {
    const { ui, s, c, tabs, model: { sheet, growth: g }, browse, title } = ctx;
    const nav = tabs([['hero', 'Profil'], ['stats', 'Attribute · ' + g.free], ['skills', 'Fähigkeiten'],
        ['offers', 'Entwicklung · ' + g.offers.length], ['learn', 'Lernen']]);
    if (ui.tab === 'skills') {
        // sheetModel uses the sheet's insertion order. Equipment actions have no PP.
        const progress = r => {
            const id = Object.keys(s.entities.pc.sheet.skills || {})[sheet.skills.indexOf(r)];
            const skill = id && skillOf(c, id, s);
            if (!skill) return '';
            const known = s.entities.pc.sheet.skills[id];
            if (known.prof >= 5) return '<p class="bb-eyebrow">◆ Gemeistert</p>';
            const max = promotionPp(c, skill, s);
            return '<progress aria-label="Fertigkeitsfortschritt" value="' + esc(known.pp || 0) + '" max="' + esc(max) + '"></progress>';
        };
        return nav + browse(sheet.skills, r => r.title.split(' · ')[0], r => r.title.split(' · ').slice(1).join(' · '),
            r => title('Fähigkeit', r.title.split(' · ')[0]) + progress(r) + `<div class="bb-prose">${esc(r.detail ? r.detail.replace(/^\[SYSTEM \/\/ SKILL\][^\n]*\n?/, '') : r.more)}</div>`,
            { terms: r => r.title + ' ' + r.more, empty: 'Keine erlernten Fähigkeiten.' });
    }
    return nav + ({ hero: overview, stats: allocation, offers, learn: learning })[ui.tab](ctx);
}
