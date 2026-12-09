// The context measures of a model request (Zielkorpus tools/corpus/run.mjs, Arch-P5 tools/replay/context_chain.mjs): the
// same counting for the fixed states of the target corpus and for the states a build makes itself in a chained replay.
// A section starts at a line of capitals ("PLACES", "RECENT ROUTE (3)", "WHERE — …", "PRESENT: …") and runs to the next one. The
// geographic sections are the ones about places, routes and where he is; the rest is people, goods, rules, story.
export const GEO = /^(?:PLACES|HERE|WHERE|RECENT ROUTE|ROUTES?|KNOWN ROUTES|PLACE ANCESTRY|KNOWN PLACES|TRAVEL THIS TURN|NEARBY|WAYS?|AREA|SURROUNDINGS|JOURNEY|DESTINATIONS?|SCENE PLACES|STANDPOINTS?|EXITS?|PATHS?|PLACE CONTINUITY|LOCAL PLACES)\b/;
export function sections(text) {
    const out = [];
    let cur = { head: '(start)', chars: 0 };
    for (const line of String(text || '').split('\n')) {
        const m = line.match(/^([A-Z][A-Z0-9 /'’&.-]{2,}?)(?=$|:| \(| —| -|\s*\[)/);
        // Arch-P5: a section of one line ("PRESENT: …", "PLACES: …" of the JSON-Lines extractor context) is a section
        // of its own however long it is; otherwise a header line is short (a long line of capitals is text)
        if (m && (line.length < 400 || line[m[0].length] === ':')) { out.push(cur); cur = { head: m[1].trim(), chars: 0 }; }
        cur.chars += line.length + 1;
    }
    out.push(cur);
    return out.filter((x) => x.chars > 0);
}
export function geoShare(text) {
    const parts = sections(text);
    const total = parts.reduce((n, p) => n + p.chars, 0);
    const geo = parts.filter((p) => GEO.test(p.head));
    return { chars: total, geo_chars: geo.reduce((n, p) => n + p.chars, 0), geo_sections: [...new Set(geo.map((p) => p.head))] };
}

// the static rules of a request (its system message): a line about places, routes, arrival or standpoints counts as
// geographic (a heuristic by words, reported as such; the state sections above are counted by their headers)
export const GEO_RULE = /\b(?:go(?:es)?|place[sd]?|route|travel\w*|arriv\w*|standpoint|journey|destination|leg|passage|area|enter\w*|interior|sub-?place|parent|ancestry|settlement|scene\.at|move[sd]?|movement)\b/i;
export function ruleShare(text) {
    const lines = String(text || '').split('\n');
    const chars = lines.reduce((n, l) => n + l.length + 1, 0);
    return { chars, geo_chars: lines.filter((l) => GEO_RULE.test(l)).reduce((n, l) => n + l.length + 1, 0) };
}

// the narrator's engine block is packed in named sections (src/context.js); its geographic ones
export const NARRATOR_GEO = new Set(['where', 'world_area', 'world_populations', 'dungeons_near', 'routes', 'places', 'travel']);
export function narratorShare(packed) {
    const tokens = packed.reduce((n, p) => n + p.tokens, 0);
    const geo = packed.filter((p) => NARRATOR_GEO.has(p.name));
    return { tokens, geo_tokens: geo.reduce((n, p) => n + p.tokens, 0), geo_sections: geo.map((p) => p.name), packed };
}

// Arch-Paket 2 (§13.5): the people of the place a GO goes to, as each role reads them: the PEOPLE OF block (its head
// and its "- npc…" lines), until Paket 2 the KNOWN AT line and the narrator's arrival cards (ARRIVING AT, npc_arrival).
// Characters of those lines; the narrator's also in tokens (estimated as the packer does: chars / 4, rounded up)
export const ARRIVAL_HEAD = /^(?:PEOPLE OF |KNOWN AT |ARRIVING AT )/;
export function peopleShare(text) {
    const lines = String(text || '').split('\n');
    let on = false, chars = 0, heads = 0;
    for (const l of lines) {
        if (ARRIVAL_HEAD.test(l)) { on = true; heads++; chars += l.length + 1; continue; }
        if (on && (/^- npc\./.test(l) || /^(?:• |  )/.test(l))) { chars += l.length + 1; continue; }
        on = false;
    }
    return { chars, blocks: heads };
}
