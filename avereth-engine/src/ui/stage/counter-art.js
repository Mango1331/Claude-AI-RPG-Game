// Reliefs from the Heldenatelier. Call only with fixed motifs and numeric hues.
// A coloured face, a light bevel and an engraved line share one palette.
const patterns={
 flask:['M17 4H31V10H29V18C51 32 41 45 24 45C7 45 -3 32 19 18V10H17Z','M11 28Q22 32 36 25Q43 42 23 41Q9 40 11 28Z','M18 10H30M15 25L21 19V15M17 31Q15 35 21 37'],
 staff:['M8 43L30 15 33 17 12 46ZM24 12L25 5 32 9 43 7 42 17 37 23 28 20Z','M32 13L37 4 42 9 38 16 32 17ZM11 41L20 29','M24 24L28 27M18 31L22 34M26 19L34 23'],
 focus:['M6 34L21 20 24 24 12 39ZM15 13L10 6 22 10 34 8 42 21 31 30 18 28Z','M18 18L25 4 35 12 31 21 23 24Z','M8 34L12 36M13 29L17 32M22 12L28 18 33 12'],
 sword:['M5 41L34 7 43 4 41 13 9 45ZM7 22L26 40 20 40 6 28Z','M17 29L38 8 40 7 36 14 20 32ZM4 40L9 39 11 44 6 46Z','M14 26L21 33M13 35L17 38'],
 knife:['M6 40L29 16 42 12Q40 25 21 32L11 44ZM9 22L25 39 20 39 8 27Z','M18 29L38 16Q34 25 21 31Z','M11 37L15 40M14 34L17 37'],
 bow:['M6 4Q41 6 43 42Q37 21 26 23L21 18Q21 12 6 4Z','M8 39L34 13 35 16 10 42ZM31 12L40 7 37 16Z','M6 4L9 38 43 42M8 30L15 41M5 34L12 44'],
 spear:['M5 42L30 13 34 17 9 46ZM25 16L44 3 37 22 29 23Z','M30 19L41 8 35 19Z','M20 22L26 27M23 18L29 24'],
 axe:['M8 43L33 8 36 11 12 46ZM13 7Q26 16 25 4L42 19 33 21 35 31Q17 31 13 7Z','M13 7Q19 22 35 31Q15 31 13 7Z','M21 23L30 11M28 17L34 23'],
 club:['M7 40L28 14 33 17 12 44ZM16 12L28 3 43 16 34 28 21 24Z','M19 14L29 6 38 13 28 17ZM28 18L38 15 34 24Z','M9 37L15 42M13 33L17 37'],
 shield:['M24 3L42 11Q43 33 24 45Q5 33 6 11Z','M11 14L24 8 37 14Q36 30 24 39Q13 30 11 14Z','M24 10V35M14 19H34M18 23L24 30 30 23'],
 robe:['M15 5L24 9 33 5 43 19 37 24 32 19 39 41 25 45 9 41 16 19 11 24 5 19Z','M15 5L24 13 33 5 30 14 24 20 18 14ZM16 21L32 21 33 25 15 25Z','M23 26L17 42M25 25L31 42M11 38L38 38'],
 heavy:['M7 10L15 4 24 8 33 4 41 10 38 26 34 29 36 39 24 44 12 39 14 29 10 26Z','M4 11L15 4 13 15 3 21ZM44 11L33 4 35 15 45 21ZM14 17L24 22 34 17 24 29Z','M14 30L24 34 34 30M14 35L24 39 34 35M17 8L24 15 31 8'],
 light:['M13 5L19 5 24 10 29 5 35 5 39 15 34 18 37 40 24 44 11 40 14 18 9 15Z','M6 11L13 5 14 17 6 21ZM35 5L42 11 42 21 34 17ZM12 27L35 31 35 36 12 32Z','M18 8L34 23M30 8L14 23M21 29V34H28V30'],
 cloth:['M7 11L17 4Q24 12 31 4L41 11 37 24 33 21 36 40 12 40 15 21 11 24Z','M16 6Q24 22 32 6L29 16 24 20 18 16Z','M14 31H34M14 35H34'],
 bone:['M9 28L27 12Q24 2 33 5L37 10Q46 10 42 18L35 19 18 36Q21 46 12 43L8 38Q0 38 4 30Z','M11 32L32 12 33 14 15 34Z','M11 32L16 38M31 10L36 16'],
 gem:['M5 19L14 6 35 6 43 19 24 44Z','M5 19L24 6 16 19 24 44ZM24 6L33 19 43 19Z','M5 19H43M16 19L24 6 33 19 24 43'],
};
const hues={staff:183,focus:173,shield:204,sword:212,knife:194,club:38,bow:40,spear:142,axe:16,
    heavy:216,robe:269,light:35,cloth:188,prize:42,pack:31,gem:170,flame:14,lance:23,ward:183,wave:214,spark:261,blink:164,paper:39,bone:38};
const all=Object.keys(patterns);
export function art(k,size=50,tint){
    const [main,light,trim]=patterns[k]||patterns.gem;
    const h=tint??hues[k]??178;
    const j=all.indexOf(k)*53%87;
    return `<span class="art" style="--h:${h};--size:${size}px"><svg viewBox="0 0 48 48" aria-hidden="true">
        <path d="M3 29L42 10M10 38L44 20M29 43L38 33" stroke="currentColor" opacity=".25"/>
        <path d="${main}" stroke="#100f1a" stroke-width="3.6" fill="hsl(${h} 48% 42%)"/>
        <path d="${main}" fill="none" stroke="hsl(${h} 72% 78%)" stroke-width="1.25"/>
        <path d="${light}" fill="hsl(${h} 88% 79%)" stroke="#fff4cc" stroke-width="1"/>
        <path d="${trim}" fill="none" stroke="#fff3cd" stroke-width="1.45" stroke-linecap="round"/>
        <path transform="translate(${j%2?42:7} ${j%2?6:9})" d="M0 -5L1 -1 5 0 1 1 0 5 -1 1 -5 0 -1 -1Z" fill="#ffffdd"/></svg></span>`;
}
