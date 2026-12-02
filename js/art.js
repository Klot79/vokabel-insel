// Comic-Grafiken als SVG (gestochen scharf auf jedem Bildschirm, kein Text im Bild)
// Stil: handgezeichnet (Bleistift-Look), kräftige Farben – teenhaft: lässige Augen mit Lidstrich,
// schiefes Grinsen, Sonnenbrille statt Kulleraugen und Bäckchen.
const K = "#24323f";
const o = (w = 4) => `stroke="${K}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"`;
// Handgezeichnet: zittrige Linien (Filter), zweite Skizzenlinie, Bleistift-Schraffur, harter Comic-Schatten
const HD_STYLE = `<style>.hd-sk *{fill:none!important;stroke-width:1.3px!important;opacity:.5}.hd-ht-x *{fill:none!important;stroke:none!important}.hd-ht [fill="none"]{fill:none!important}</style>`;
let hdN = 0;
const svg = (vb, body) => {
  const id = "hd" + (hdN++), seed = hdN % 9;
  return `<svg viewBox="${vb}" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false">${HD_STYLE}<defs>`
    + `<style>.${id}h *{fill:url(#${id}h)!important;stroke:none!important}.${id}h [fill="none"]{fill:none!important}</style>`
    + `<pattern id="${id}h" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(-35)"><path d="M0 1 H6" stroke="${K}" stroke-width="1" opacity=".16"/></pattern>`
    + `<filter id="${id}" x="-12%" y="-12%" width="130%" height="130%"><feTurbulence type="fractalNoise" baseFrequency="0.04" numOctaves="2" seed="${seed}" result="n"/>`
    + `<feDisplacementMap in="SourceGraphic" in2="n" scale="3.4" xChannelSelector="R" yChannelSelector="G" result="d"/>`
    + `<feDropShadow dx="2.6" dy="3" stdDeviation="0" flood-color="${K}" flood-opacity=".25"/></filter></defs>`
    + `<g filter="url(#${id})">${body}<g class="hd-ht ${id}h">${body}</g><g class="hd-sk" transform="translate(1.7 -1.3) rotate(.6)">${body}</g></g></svg>`;
};
// lässiges Auge: Mandelform, Pupille, schwerer Lidstrich oben
// große runde Augen, winzige Pupille, dunkle Augenringe (skurriler Skizzen-Stil)
const eye = (x, y, r = 4) => { const R = r * 2.05; return `<circle cx="${x}" cy="${y}" r="${R + 1.8}" fill="none" stroke="#2a2a2a" stroke-width="3" opacity=".5"/><circle cx="${x}" cy="${y}" r="${R}" fill="#fbfaf6" stroke="${K}" stroke-width="1.7"/><circle cx="${x + r * 0.25}" cy="${y + r * 0.1}" r="${Math.max(1, r * 0.3)}" fill="${K}"/>`; };
// schiefes Grinsen
// genähter Mund: schiefe Linie mit Stichen
const smile = (x, y, w = 10) => { let st = ""; for (let i = 1; i < 4; i++) { const sx = x - w / 2 + (w * i) / 4; st += `M${sx} ${y - 1.8} L${sx + 0.4} ${y + 2.2} `; } return `<path d="M${x - w / 2} ${y + 0.6} Q${x} ${y + 1.8} ${x + w / 2} ${y - 0.8}" fill="none" ${o(2)}/><path d="${st}" fill="none" ${o(1.3)}/>`; };
const cheeks = () => "";
// Sonnenbrille (zwei Gläser)
const shades = (x1, x2, y, r = 8) => {
  const lens = x => `<path d="M${x - r} ${y - r * 0.55} H${x + r} Q${x + r} ${y + r * 0.85} ${x} ${y + r * 0.85} Q${x - r} ${y + r * 0.85} ${x - r} ${y - r * 0.55}Z" fill="${K}"/><path d="M${x - r * 0.55} ${y - r * 0.15} L${x - r * 0.1} ${y - r * 0.15}" stroke="#fff" stroke-width="2" stroke-linecap="round" opacity=".8"/>`;
  return lens(x1) + lens(x2) + `<path d="M${x1 + r} ${y - r * 0.35} Q${(x1 + x2) / 2} ${y - r * 0.8} ${x2 - r} ${y - r * 0.35}" fill="none" ${o(3)}/>`;
};

// Figuren: skurriler Bleistift-Stil – Grau-/Papiertöne, nur „keep“-Farben bleiben bunt
const HD_GOTH = `<style>.hd-sk2 *{fill:none!important;stroke-width:.9px!important;opacity:.55}.hd-ht2-x *{fill:none!important;stroke:none!important}.hd-ht2 [fill="none"]{fill:none!important}</style>`;
function paper(hex) {
  const n = parseInt(hex.slice(1), 16), r = n >> 16, g = (n >> 8) & 255, b = n & 255;
  const v = (0.5 + 0.48 * (0.299 * r + 0.587 * g + 0.114 * b) / 255) * 255;
  const c = x => Math.max(0, Math.min(255, Math.round(x))).toString(16).padStart(2, "0");
  return "#" + c(v + 3) + c(v) + c(v - 7);
}
const goth = (vb, body, keep = []) => {
  const ks = keep.map(k => k.toLowerCase());
  body = body.replace(/#[0-9a-fA-F]{6}\b/g, h => (h === K || ks.includes(h.toLowerCase()) ? h : paper(h)))
    .replace(/stroke-width="4"/g, 'stroke-width="2.8"').replace(/stroke-width="3"/g, 'stroke-width="2.2"');
  const id = "hd" + (hdN++), seed = hdN % 9;
  return `<svg viewBox="${vb}" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false">${HD_GOTH}<defs>`
    + `<style>.${id}g *{fill:url(#${id}g)!important;stroke:none!important}.${id}g [fill="none"]{fill:none!important}</style>`
    + `<pattern id="${id}g" width="4" height="4" patternUnits="userSpaceOnUse" patternTransform="rotate(-40)"><path d="M0 1 H4" stroke="${K}" stroke-width=".8" opacity=".22"/></pattern>`
    + `<filter id="${id}" x="-12%" y="-12%" width="130%" height="130%"><feTurbulence type="fractalNoise" baseFrequency="0.06" numOctaves="3" seed="${seed}" result="n"/>`
    + `<feDisplacementMap in="SourceGraphic" in2="n" scale="3.8" xChannelSelector="R" yChannelSelector="G"/></filter></defs>`
    + `<g filter="url(#${id})">${body}<g class="hd-ht2 ${id}g">${body}</g><g class="hd-sk2" transform="translate(1.4 -1.1) rotate(.8)">${body}</g><g class="hd-sk2" transform="translate(-1.2 .9) rotate(-.7)">${body}</g></g></svg>`;
};

// Gezeichnete Tiere (PNG) – in ein SVG gepackt, damit alle Größen im Layout gleich bleiben
const pic = (file) => `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false"><image href="img/tiere/${file}" x="0" y="0" width="100" height="100" preserveAspectRatio="xMidYMid meet"/></svg>`;

const ART = {
  // ---------- Maskottchen ----------
  parrot: goth("0 0 120 120", `
    <path d="M46 92 L34 116 L48 108 L54 118 L60 96Z" fill="#1c7ed6" ${o()}/>
    <path d="M38 64 Q8 48 14 26 Q30 34 46 58Z" fill="#20c997" ${o()}/>
    <ellipse cx="62" cy="74" rx="28" ry="30" fill="#2fb36a" ${o()}/>
    <ellipse cx="64" cy="82" rx="15" ry="18" fill="#ffd43b" ${o(3)}/>
    <path d="M50 22 L46 4 L58 13 L62 1 L68 13 L80 6 L74 22Z" fill="#ff6b6b" ${o(3)}/>
    <circle cx="62" cy="40" r="24" fill="#2fb36a" ${o()}/>
    <path d="M80 42 Q100 42 94 58 Q88 52 78 52Z" fill="#ff922b" ${o(3)}/>
    ${eye(60, 37, 5.2)}${eye(76, 35, 4.2)}
    <path d="M58 56 Q63 59 69 55" fill="none" ${o(2.5)}/>
    <path d="M54 102 v10 M70 102 v10 M50 112 h8 M66 112 h8" fill="none" ${o(3)}/>`, ["#ff6b6b", "#ff922b"]),

  // ---------- Knöpfe / Navigation ----------
  book: svg("0 0 100 100", `
    <path d="M6 40 V88 Q30 82 50 92 Q70 82 94 88 V40 Z" fill="#1c7ed6" ${o()}/>
    <path d="M50 42 Q30 32 12 36 V80 Q30 76 50 86Z" fill="#fff" ${o()}/>
    <path d="M50 42 Q70 32 88 36 V80 Q70 76 50 86Z" fill="#fff" ${o()}/>
    <path d="M19 48 Q31 46 43 50 M19 58 Q31 56 43 60 M19 68 Q31 66 43 70 M57 50 Q69 46 81 48 M57 60 Q69 56 81 58" fill="none" stroke="#9fb3c8" stroke-width="3" stroke-linecap="round"/>
    <circle cx="50" cy="16" r="10" fill="#ffd43b" ${o(3)}/><rect x="45" y="25" width="10" height="6" rx="2" fill="#ced4da" ${o(3)}/>
    <path d="M32 10 l-6 -4 M68 10 l6 -4 M30 22 h-7 M70 22 h7" fill="none" ${o(3)}/>`),
  clipboard: svg("0 0 100 100", `
    <rect x="16" y="12" width="60" height="80" rx="8" fill="#c97b3f" ${o()}/>
    <rect x="24" y="22" width="44" height="62" rx="4" fill="#fff" ${o(3)}/>
    <rect x="34" y="6" width="24" height="14" rx="4" fill="#adb5bd" ${o(3)}/>
    <path d="M32 54 L42 64 L60 40" fill="none" stroke="#2fb36a" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M32 74 H58" fill="none" stroke="#9fb3c8" stroke-width="3" stroke-linecap="round"/>
    <g transform="rotate(35 80 60)"><rect x="74" y="30" width="12" height="48" rx="3" fill="#ffd43b" ${o(3)}/><path d="M74 78 L80 92 L86 78Z" fill="#ffe8cc" ${o(3)}/><rect x="74" y="26" width="12" height="8" rx="2" fill="#ff8fa3" ${o(3)}/></g>`),
  island: svg("0 0 120 100", `
    <ellipse cx="60" cy="82" rx="56" ry="14" fill="#74c0fc" ${o()}/>
    <path d="M20 80 Q60 52 100 80Z" fill="#ffe08a" ${o()}/>
    <path d="M62 78 Q58 52 66 30" fill="none" stroke="${K}" stroke-width="10" stroke-linecap="round"/>
    <path d="M62 78 Q58 52 66 30" fill="none" stroke="#a0673a" stroke-width="5" stroke-linecap="round"/>
    <path d="M66 30 Q48 18 34 30 Q50 26 66 32 Q58 12 70 6 Q70 22 68 30 Q84 14 98 22 Q82 24 68 32 Q88 30 94 44 Q78 34 66 32Z" fill="#2fb36a" ${o(3)}/>
    <circle cx="70" cy="34" r="4" fill="#8d5a2b" ${o(2)}/>
    <path d="M30 88 q6 -4 12 0 M76 90 q6 -4 12 0" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round"/>`),
  chest: svg("0 0 100 100", `
    <path d="M14 44 Q14 16 50 16 Q86 16 86 44Z" fill="#c97b3f" ${o()}/>
    <rect x="14" y="44" width="72" height="42" rx="4" fill="#a0673a" ${o()}/>
    <rect x="44" y="40" width="12" height="18" rx="3" fill="#ffd43b" ${o(3)}/>
    <path d="M14 58 H86 M30 16 V44 M70 16 V44" fill="none" ${o(3)}/>
    <circle cx="26" cy="38" r="6" fill="#ffd43b" ${o(2)}/><circle cx="72" cy="36" r="6" fill="#ffd43b" ${o(2)}/>
    <path d="M82 10 l4 -6 M90 18 l7 -2 M18 8 l-4 -6" fill="none" ${o(3)}/>`),
  trophy: svg("0 0 100 100", `
    <path d="M28 14 H72 V40 Q72 62 50 62 Q28 62 28 40Z" fill="#ffd43b" ${o()}/>
    <path d="M28 22 Q10 22 12 36 Q14 48 30 48 M72 22 Q90 22 88 36 Q86 48 70 48" fill="none" ${o()}/>
    <rect x="44" y="62" width="12" height="14" fill="#fab005" ${o(3)}/>
    <rect x="30" y="76" width="40" height="12" rx="3" fill="#a0673a" ${o()}/>
    <path d="M50 26 l4 8 9 1 -7 6 2 9 -8 -5 -8 5 2 -9 -7 -6 9 -1Z" fill="#fff" ${o(2)}/>
    <path d="M38 18 Q36 30 38 40" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".7"/>`),
  map: svg("0 0 100 100", `
    <path d="M14 24 L36 16 L64 24 L86 16 V76 L64 84 L36 76 L14 84Z" fill="#ffe8b0" ${o()}/>
    <path d="M36 16 V76 M64 24 V84" fill="none" stroke="#d9b97a" stroke-width="3"/>
    <path d="M22 70 Q34 52 46 58 Q58 64 62 46" fill="none" stroke="#e8590c" stroke-width="3.5" stroke-dasharray="5 5" stroke-linecap="round"/>
    <path d="M64 30 L76 42 M76 30 L64 42" fill="none" stroke="#e03131" stroke-width="5" stroke-linecap="round"/>`),
  telescope: svg("0 0 100 100", `
    <path d="M40 60 L28 90 M48 60 L50 90 M56 60 L70 90" fill="none" ${o()}/>
    <g transform="rotate(-25 50 46)"><rect x="18" y="38" width="62" height="18" rx="5" fill="#7048e8" ${o()}/><rect x="10" y="40" width="12" height="14" rx="3" fill="#ced4da" ${o(3)}/><rect x="80" y="34" width="10" height="26" rx="3" fill="#ffd43b" ${o(3)}/></g>
    <path d="M84 8 l3 6 7 1 -5 5 1 7 -6 -3 -6 3 1 -7 -5 -5 7 -1Z" fill="#ffd43b" ${o(2)}/>`),
  flame: svg("0 0 100 100", `<path d="M50 6 Q74 30 74 58 Q74 88 50 92 Q26 88 26 60 Q26 44 38 32 Q38 50 48 54 Q42 30 50 6Z" fill="#ff922b" ${o()}/><path d="M50 50 Q62 62 60 76 Q56 86 50 86 Q42 86 40 76 Q40 64 50 50Z" fill="#ffd43b" ${o(3)}/>`),
  coin: svg("0 0 100 100", `<circle cx="50" cy="50" r="40" fill="#ffd43b" ${o()}/><circle cx="50" cy="50" r="28" fill="#fab005" ${o(3)}/><path d="M50 34 l5 10 11 1 -8 7 3 11 -11 -6 -11 6 3 -11 -8 -7 11 -1Z" fill="#fff3bf" ${o(2)}/>`),
  star: svg("0 0 100 100", `<path d="M50 8 l12 26 28 3 -21 19 6 28 -25 -14 -25 14 6 -28 -21 -19 28 -3Z" fill="#ffd43b" ${o()}/><path d="M40 34 L46 30" stroke="#fff" stroke-width="5" stroke-linecap="round"/>`),
  starEmpty: svg("0 0 100 100", `<path d="M50 8 l12 26 28 3 -21 19 6 28 -25 -14 -25 14 6 -28 -21 -19 28 -3Z" fill="#eef1f4" stroke="#c5ced6" stroke-width="4" stroke-linejoin="round"/>`),
  lock: svg("0 0 100 100", `<path d="M30 46 V32 Q30 12 50 12 Q70 12 70 32 V46" fill="none" ${o(6)}/><rect x="20" y="44" width="60" height="46" rx="8" fill="#adb5bd" ${o()}/><circle cx="50" cy="64" r="6" fill="${K}"/><rect x="47" y="64" width="6" height="14" rx="2" fill="${K}"/>`),
  door: svg("0 0 100 100", `<rect x="22" y="8" width="56" height="86" rx="6" fill="#c97b3f" ${o()}/><rect x="32" y="18" width="36" height="28" rx="3" fill="#a0673a" ${o(3)}/><rect x="32" y="54" width="36" height="28" rx="3" fill="#a0673a" ${o(3)}/><circle cx="68" cy="52" r="4" fill="#ffd43b" ${o(2)}/>`),
  games: svg("0 0 100 100", `<rect x="10" y="30" width="80" height="44" rx="22" fill="#7048e8" ${o()}/><path d="M28 44 V60 M20 52 H36" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round"/><circle cx="66" cy="46" r="5" fill="#ffd43b" ${o(2)}/><circle cx="76" cy="56" r="5" fill="#ff6b6b" ${o(2)}/>`),
  medal: svg("0 0 100 100", `<path d="M34 6 L50 40 L66 6" fill="#1c7ed6" ${o()}/><circle cx="50" cy="62" r="28" fill="#ffd43b" ${o()}/><circle cx="50" cy="62" r="18" fill="#fab005" ${o(3)}/><path d="M50 50 l4 8 9 1 -7 6 2 9 -8 -5 -8 5 2 -9 -7 -6 9 -1Z" fill="#fff" ${o(2)}/>`),
  rocket: svg("0 0 100 100", `<path d="M50 6 Q72 24 70 62 H30 Q28 24 50 6Z" fill="#f1f3f5" ${o()}/><circle cx="50" cy="36" r="9" fill="#74c0fc" ${o(3)}/><path d="M30 50 L16 70 L30 66 M70 50 L84 70 L70 66" fill="#ff6b6b" ${o()}/><path d="M40 62 Q50 92 60 62Z" fill="#ff922b" ${o(3)}/>`),

  shower: goth("0 0 100 100", `
    <path d="M30 14 H58 Q70 14 70 26 V30" fill="none" stroke="#adb5bd" stroke-width="7" stroke-linecap="round"/>
    <path d="M52 30 H88 Q88 44 70 44 Q52 44 52 30Z" fill="#74c0fc" ${o()}/>
    <g fill="#4dabf7" ${o(2)}><path d="M58 54 q3 6 0 9 q-3 -3 0 -9z"/><path d="M70 58 q3 6 0 9 q-3 -3 0 -9z"/><path d="M82 54 q3 6 0 9 q-3 -3 0 -9z"/><path d="M64 72 q3 6 0 9 q-3 -3 0 -9z"/><path d="M78 74 q3 6 0 9 q-3 -3 0 -9z"/></g>
    <circle cx="28" cy="58" r="16" fill="#ffd8a8" ${o()}/>${eye(23, 56, 3)}${eye(33, 56, 3)}<ellipse cx="28" cy="66" rx="4" ry="5" fill="${K}"/>
    <path d="M14 50 Q28 34 42 50" fill="none" stroke="#f783ac" stroke-width="6" stroke-linecap="round"/>
    <path d="M8 86 Q28 70 48 86" fill="#ffd8a8" ${o()}/>
    <path d="M40 44 l8 -6 M44 52 l9 -2" fill="none" stroke="#1c7ed6" stroke-width="3" stroke-linecap="round"/>`, ["#74c0fc", "#4dabf7", "#f783ac"]),
  postit: svg("0 0 100 100", `
    <g transform="rotate(-8 40 44)"><rect x="12" y="16" width="52" height="52" rx="3" fill="#ffe066" ${o()}/><path d="M22 34 h30 M22 46 h24" stroke="#c49a00" stroke-width="4" stroke-linecap="round"/></g>
    <g transform="rotate(10 62 62)"><rect x="40" y="38" width="52" height="52" rx="3" fill="#ffc9de" ${o()}/><path d="M50 56 h30 M50 68 h20" stroke="#d6336c" stroke-width="4" stroke-linecap="round"/><circle cx="66" cy="42" r="5" fill="#e03131" ${o(2)}/></g>`),
  baskets: svg("0 0 100 100", `
    <path d="M6 52 H46 L40 88 H12Z" fill="#74c0fc" ${o()}/><path d="M54 52 H94 L88 88 H60Z" fill="#f783ac" ${o()}/>
    <path d="M14 62 H38 M18 74 H36 M62 62 H86 M66 74 H84" stroke="#fff" stroke-width="3" stroke-linecap="round"/>
    <rect x="34" y="10" width="32" height="22" rx="5" fill="#ffd43b" ${o()}/><path d="M50 32 V44 M44 40 L50 46 L56 40" fill="none" ${o(3)}/>`),
  jump: goth("0 0 100 100", `
    <path d="M14 30 Q50 -6 86 30" fill="none" stroke="${K}" stroke-width="2.5" stroke-dasharray="4 4"/>
    <circle cx="50" cy="26" r="12" fill="#ffd8a8" ${o()}/>${eye(46, 25, 2.5)}${eye(55, 25, 2.5)}
    <path d="M38 20 Q50 8 62 20" fill="none" stroke="#e8590c" stroke-width="6" stroke-linecap="round"/>
    <path d="M40 40 H60 L64 64 H36Z" fill="#2fb36a" ${o()}/>
    <path d="M40 44 L22 30 M60 44 L78 30" fill="none" ${o(5)}/><path d="M40 44 L22 30 M60 44 L78 30" fill="none" stroke="#ffd8a8" stroke-width="2"/>
    <path d="M42 64 L34 86 M58 64 L68 84" fill="none" stroke="#1c7ed6" stroke-width="7" stroke-linecap="round"/>
    <path d="M28 88 h10 M64 86 h10" fill="none" ${o(5)}/>
    <path d="M14 90 h72" stroke="#ced4da" stroke-width="3" stroke-linecap="round"/>`, ["#e8590c"]),
  bulbArt: svg("0 0 100 100", `<path d="M50 8 Q78 8 78 38 Q78 54 64 64 V74 H36 V64 Q22 54 22 38 Q22 8 50 8Z" fill="#ffd43b" ${o()}/><rect x="36" y="74" width="28" height="14" rx="4" fill="#ced4da" ${o()}/><path d="M42 40 Q50 52 58 40" fill="none" ${o(3)}/><path d="M36 26 Q40 18 48 16" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round"/>`),

  // ---------- Bild-PIN (Schlüssel = gespeicherte Werte) ----------
  "🐶": goth("0 0 100 100", `<path d="M22 30 Q8 34 14 62 Q22 64 28 50Z M78 30 Q92 34 86 62 Q78 64 72 50Z" fill="#a0673a" ${o()}/><circle cx="50" cy="52" r="32" fill="#e8b27a" ${o()}/><ellipse cx="50" cy="66" rx="16" ry="12" fill="#fff4e6" ${o(3)}/><ellipse cx="50" cy="58" rx="6" ry="4.5" fill="${K}"/>${eye(38, 46)}${eye(62, 46)}${smile(50, 68, 12)}<path d="M26 76 Q50 88 74 76 L50 98Z" fill="#e03131" ${o(3)}/><circle cx="44" cy="84" r="1.8" fill="#fff"/><circle cx="55" cy="88" r="1.8" fill="#fff"/><circle cx="50" cy="80" r="1.8" fill="#fff"/>`, ["#e03131"]),
  "🐱": goth("0 0 100 100", `<path d="M22 40 L24 10 L46 26Z M78 40 L76 10 L54 26Z" fill="#ffa94d" ${o()}/><circle cx="50" cy="54" r="32" fill="#ffa94d" ${o()}/><path d="M24 58 H10 M24 64 L12 70 M76 58 H90 M76 64 L88 70" fill="none" ${o(2)}/>${eye(38, 50)}${eye(62, 50)}<path d="M46 60 L54 60 L50 65Z" fill="#ff8fa3" ${o(2)}/>${smile(50, 68, 12)}<circle cx="73" cy="38" r="4.5" fill="none" stroke="#fab005" stroke-width="2.5"/>`, ["#fab005"]),
  "🦊": goth("0 0 100 100", `<path d="M18 38 L20 6 L44 24Z M82 38 L80 6 L56 24Z" fill="#ff7a2f" ${o()}/><path d="M14 38 Q50 4 86 38 Q86 70 50 92 Q14 70 14 38Z" fill="#ff7a2f" ${o()}/><path d="M18 46 Q34 60 50 92 Q66 60 82 46 Q66 56 50 56 Q34 56 18 46Z" fill="#fff" ${o(3)}/>${eye(36, 44)}${eye(64, 44)}<ellipse cx="50" cy="82" rx="5" ry="4" fill="${K}"/><path d="M68 30 L63 37 L68 38 L63 45" fill="none" ${o(2.5)}/>`, ["#ff7a2f"]),
  "🍎": svg("0 0 100 100", `<path d="M50 30 Q30 16 18 34 Q6 60 26 84 Q38 96 50 86 Q62 96 74 84 Q94 60 82 34 Q70 16 50 30Z" fill="#fa5252" ${o()}/><path d="M50 30 Q50 16 56 8" fill="none" ${o(4)}/><path d="M54 18 Q70 6 80 16 Q66 26 54 18Z" fill="#2fb36a" ${o(3)}/><path d="M30 40 Q26 50 28 58" stroke="#fff" stroke-width="5" stroke-linecap="round" fill="none" opacity=".7"/>`),
  "🍌": svg("0 0 100 100", `<path d="M80 14 Q92 52 66 78 Q42 98 14 84 Q40 80 56 62 Q72 42 70 18Z" fill="#ffd43b" ${o()}/><path d="M70 18 L74 8 L82 12 L80 16" fill="#a0673a" ${o(3)}/><path d="M62 30 Q64 50 50 66" fill="none" stroke="#fab005" stroke-width="4" stroke-linecap="round"/>`),
  "🍓": svg("0 0 100 100", `<path d="M50 30 Q80 26 82 46 Q82 72 50 94 Q18 72 18 46 Q20 26 50 30Z" fill="#fa5252" ${o()}/><path d="M30 28 Q40 14 50 24 Q60 14 70 28 Q60 36 50 30 Q40 36 30 28Z" fill="#2fb36a" ${o(3)}/><g fill="#ffe066"><circle cx="38" cy="48" r="2.5"/><circle cx="56" cy="46" r="2.5"/><circle cx="66" cy="58" r="2.5"/><circle cx="46" cy="62" r="2.5"/><circle cx="34" cy="64" r="2.5"/><circle cx="56" cy="74" r="2.5"/></g>`),
  "⭐": null, // wird unten auf ART.star gesetzt
  "🌙": svg("0 0 100 100", `<path d="M62 10 Q24 14 22 50 Q22 88 62 90 Q36 78 36 50 Q36 22 62 10Z" fill="#ffd43b" ${o()}/><circle cx="74" cy="30" r="3" fill="#ffd43b" ${o(2)}/><circle cx="80" cy="60" r="4" fill="#ffd43b" ${o(2)}/>`),
  "☀️": goth("0 0 100 100", `<g ${o(5)}><path d="M50 4 V16 M50 84 V96 M4 50 H16 M84 50 H96 M17 17 L26 26 M74 74 L83 83 M83 17 L74 26 M26 74 L17 83"/></g><circle cx="50" cy="50" r="26" fill="#ffd43b" ${o()}/>${eye(40, 46, 5)}${eye(60, 46, 5)}${smile(50, 62, 14)}`, ["#ffd43b"]),

  // ---------- Avatar-Tiere (Schlüssel = gespeicherte Werte) ----------
  "🐢": goth("0 0 100 100", `<path d="M22 68 v14 h10 v-12 M54 68 v14 h10 v-12" fill="#8ce99a" ${o()}/><circle cx="80" cy="50" r="15" fill="#8ce99a" ${o()}/>${eye(84, 46, 3.5)}${smile(84, 56, 8)}<path d="M8 70 Q8 26 46 26 Q74 26 74 70Z" fill="#2fb36a" ${o()}/><path d="M24 50 L34 38 H52 L60 50 L52 62 H34Z" fill="#69db7c" ${o(3)}/><path d="M4 70 H78" fill="none" ${o()}/>`, []),
  "🐻": goth("0 0 100 100", `<circle cx="24" cy="26" r="12" fill="#a0673a" ${o()}/><circle cx="76" cy="26" r="12" fill="#a0673a" ${o()}/><circle cx="50" cy="54" r="34" fill="#a0673a" ${o()}/><ellipse cx="50" cy="66" rx="15" ry="12" fill="#e8b27a" ${o(3)}/><ellipse cx="50" cy="60" rx="6" ry="4.5" fill="${K}"/>${eye(37, 46)}${eye(63, 46)}${smile(50, 68, 10)}`, []),
  "🐬": goth("0 0 100 100", `<path d="M56 14 Q64 20 62 30 L48 26Z" fill="#4dabf7" ${o()}/><path d="M18 60 Q16 26 52 24 Q84 24 86 52 Q86 76 60 80 Q40 82 30 74 Q20 78 10 74 Q18 70 18 60Z" fill="#4dabf7" ${o()}/><path d="M30 70 Q52 72 78 60" fill="none" stroke="#d0ebff" stroke-width="6" stroke-linecap="round"/>${eye(62, 44)}${smile(74, 56, 8)}`, ["#4dabf7"]),
  "🦋": goth("0 0 100 100", `<path d="M48 48 Q20 10 10 30 Q6 50 46 54Z M52 48 Q80 10 90 30 Q94 50 54 54Z" fill="#9775fa" ${o()}/><path d="M46 56 Q16 60 22 82 Q34 90 48 62Z M54 56 Q84 60 78 82 Q66 90 52 62Z" fill="#f783ac" ${o()}/><circle cx="26" cy="32" r="5" fill="#ffd43b"/><circle cx="74" cy="32" r="5" fill="#ffd43b"/><rect x="45" y="32" width="10" height="46" rx="5" fill="${K}"/><path d="M48 32 Q42 18 36 16 M52 32 Q58 18 64 16" fill="none" ${o(3)}/>`, ["#f783ac"]),
  "🐧": goth("0 0 100 100", `<ellipse cx="50" cy="54" rx="32" ry="36" fill="#343a40" ${o()}/><path d="M28 56 Q28 30 50 30 Q72 30 72 56 Q72 84 50 86 Q28 84 28 56Z" fill="#fff" ${o(3)}/>${eye(41, 46, 4)}${eye(59, 46, 4)}<path d="M42 54 L58 54 L50 64Z" fill="#ff922b" ${o(3)}/>`, ["#ff922b"]),
  "🐸": goth("0 0 100 100", `<circle cx="30" cy="30" r="14" fill="#69db7c" ${o()}/><circle cx="70" cy="30" r="14" fill="#69db7c" ${o()}/><ellipse cx="50" cy="60" rx="40" ry="28" fill="#69db7c" ${o()}/>${eye(30, 31, 5)}${eye(70, 31, 5)}<path d="M30 66 Q52 78 72 62" fill="none" ${o(3)}/>${cheeks(22, 78, 58)}`, ["#69db7c"]),
  "🐙": goth("0 0 100 100", `<path d="M22 60 Q14 80 6 82 M34 66 Q30 86 22 94 M50 68 V94 M66 66 Q70 86 78 94 M78 60 Q86 80 94 82" fill="none" stroke="${K}" stroke-width="12" stroke-linecap="round"/><path d="M22 60 Q14 80 6 82 M34 66 Q30 86 22 94 M50 68 V94 M66 66 Q70 86 78 94 M78 60 Q86 80 94 82" fill="none" stroke="#f783ac" stroke-width="6" stroke-linecap="round"/><path d="M16 50 Q16 10 50 10 Q84 10 84 50 Q84 70 50 70 Q16 70 16 50Z" fill="#f783ac" ${o()}/>${eye(38, 42)}${eye(62, 42)}${smile(50, 54, 10)}`, ["#f783ac"]),
  "🦜": null, // = parrot
  "🐼": goth("0 0 100 100", `<circle cx="22" cy="24" r="13" fill="${K}"/><circle cx="78" cy="24" r="13" fill="${K}"/><circle cx="50" cy="54" r="36" fill="#fff" ${o()}/><ellipse cx="36" cy="48" rx="9" ry="12" fill="${K}" transform="rotate(-20 36 48)"/><ellipse cx="64" cy="48" rx="9" ry="12" fill="${K}" transform="rotate(20 64 48)"/>${eye(37, 48, 3.4)}${eye(63, 48, 3.4)}<ellipse cx="50" cy="62" rx="6" ry="4.5" fill="${K}"/>${smile(50, 70, 10)}`, []),
  "🦄": goth("0 0 100 100", `<path d="M54 22 L66 0 L64 26Z" fill="#ffd43b" ${o(3)}/><path d="M30 30 Q14 40 18 70 Q26 60 30 52 Q24 70 34 82Z" fill="#f783ac" ${o(3)}/><path d="M30 60 Q24 24 56 22 Q84 24 84 54 Q84 74 66 78 Q52 80 46 72 Q34 74 30 60Z" fill="#fff" ${o()}/><ellipse cx="72" cy="68" rx="10" ry="7" fill="#ffdeeb" ${o(3)}/>${eye(60, 46)}<path d="M38 22 L44 8 L48 24Z" fill="#fff" ${o(3)}/>`, ["#f783ac", "#ffd43b"]),
  "🦖": goth("0 0 100 100", `<path d="M30 26 L36 12 L42 24 L48 8 L54 22 L62 10 L64 26Z" fill="#20c997" ${o(3)}/><path d="M16 64 Q14 26 52 24 Q88 24 88 54 Q88 78 60 80 H30 Q16 78 16 64Z" fill="#51cf66" ${o()}/><path d="M50 66 H84" fill="none" ${o(3)}/><path d="M56 66 l3 6 3 -6 M66 66 l3 6 3 -6 M76 66 l3 6 3 -6" fill="#fff" ${o(2)}/>${eye(62, 44)}<circle cx="80" cy="50" r="2" fill="${K}"/>`, ["#20c997"]),
};
ART["⭐"] = ART.star;
ART["🦜"] = ART.parrot;           // alter Papagei bleibt als Avatar erhalten
// Neue Comic-Tiere: Maskottchen = Fuchs, Avatare & Bild-PINs
ART.parrot = pic("fuchs.png");     // Maskottchen (ganzer Körper)
ART.mascotHead = pic("fuchs-kopf.png");
ART["🦊"] = pic("fuchs-kopf.png");
ART["🐱"] = pic("katze1-kopf.png");
ART["🐈"] = pic("katze1-kopf.png");
ART["😺"] = pic("katze2-kopf.png");
ART["😸"] = pic("katze3-kopf.png");
ART["🐺"] = pic("fuchs-weiss-kopf.png");
// Startseite: der Fuchs segelt von Insel zu Insel (Segel + Rumpf handgezeichnet, Fuchskopf als Bild dazwischen)
{
  const nest = str => str.replace("<svg ", '<svg x="0" y="0" width="100" height="100" ');
  const sail = svg("0 0 100 100", `<path d="M70 8 V70" fill="none" ${o(3.5)}/><path d="M72 12 L72 64 L95 60Z" fill="#fff" ${o(3)}/><path d="M70 8 L84 12 L70 16Z" fill="#e03131" ${o(2)}/><path d="M78 30 l1.8 3.6 4 .5 -2.9 2.7 .7 4 -3.6 -1.9 -3.6 1.9 .7 -4 -2.9 -2.7 4 -.5Z" fill="#ffd43b" ${o(1.5)}/>`);
  const hull = svg("0 0 100 100", `<path d="M6 64 H94 L83 84 H18Z" fill="#c97b3f" ${o(3)}/><path d="M12 72 H88" fill="none" stroke="#7a4b20" stroke-width="2.5"/><path d="M2 90 q8 -6 16 0 t16 0 t16 0 t16 0 t16 0 t16 0" fill="none" stroke="#4dabf7" stroke-width="4" stroke-linecap="round"/>`);
  ART.foxBoat = `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false">${nest(sail)}<image href="img/tiere/fuchs-kopf.png" x="16" y="20" width="50" height="50" preserveAspectRatio="xMidYMid meet"/>${nest(hull)}</svg>`;
}

// ---------- Hüte (über dem Avatar) ----------
const HATS = {
  "🌸": svg("0 0 100 60", `<path d="M14 48 Q14 6 50 6 Q86 6 86 48" fill="none" stroke="${K}" stroke-width="11" stroke-linecap="round"/><path d="M14 48 Q14 6 50 6 Q86 6 86 48" fill="none" stroke="#495057" stroke-width="5" stroke-linecap="round"/><rect x="2" y="32" width="20" height="26" rx="8" fill="#7048e8" ${o()}/><rect x="78" y="32" width="20" height="26" rx="8" fill="#7048e8" ${o()}/><path d="M8 40 v10 M92 40 v10" stroke="#b197fc" stroke-width="3" stroke-linecap="round"/>`),
  "🧢": svg("0 0 100 60", `<path d="M14 46 Q14 8 52 8 Q86 10 86 46Z" fill="#1c7ed6" ${o()}/><path d="M80 46 Q98 46 98 56 H60 Z" fill="#1864ab" ${o()}/><circle cx="52" cy="10" r="5" fill="#fff" ${o(2)}/>`),
  "🎀": svg("0 0 100 60", `<path d="M14 46 Q14 10 50 10 Q86 10 86 46Z" fill="#2b8a3e" ${o()}/><path d="M30 18 V44 M50 12 V44 M70 18 V44" stroke="#40c057" stroke-width="4"/><rect x="10" y="40" width="80" height="16" rx="6" fill="#237032" ${o()}/><circle cx="50" cy="8" r="7" fill="#f1f3f5" ${o(2)}/>`),
  "⛑️": svg("0 0 100 60", `<path d="M10 52 Q10 6 50 6 Q90 6 90 52Z" fill="#fa5252" ${o()}/><path d="M44 18 H56 V28 H66 V40 H56 V50 H44 V40 H34 V28 H44Z" fill="#fff" ${o(2)}/>`),
  "🤠": svg("0 0 100 60", `<path d="M2 46 Q50 66 98 46 Q90 38 78 40 L72 12 Q50 2 28 12 L22 40 Q10 38 2 46Z" fill="#c97b3f" ${o()}/><path d="M24 36 Q50 44 76 36" fill="none" stroke="#7a4b20" stroke-width="5"/>`),
  "🎓": svg("0 0 100 60", `<path d="M50 4 L96 20 L50 36 L4 20Z" fill="#343a40" ${o()}/><path d="M24 28 V46 Q50 58 76 46 V28" fill="#343a40" ${o()}/><path d="M86 24 V44" fill="none" stroke="#ffd43b" stroke-width="4"/><circle cx="86" cy="46" r="4" fill="#ffd43b"/>`),
  "🎩": svg("0 0 100 60", `<rect x="28" y="2" width="44" height="44" rx="4" fill="#343a40" ${o()}/><rect x="28" y="30" width="44" height="8" fill="#e03131"/><rect x="10" y="44" width="80" height="12" rx="6" fill="#343a40" ${o()}/>`),
  "👑": svg("0 0 100 60", `<path d="M10 52 L6 12 L30 30 L50 4 L70 30 L94 12 L90 52Z" fill="#ffd43b" ${o()}/><circle cx="50" cy="38" r="6" fill="#e03131" ${o(2)}/><circle cx="26" cy="42" r="4" fill="#4dabf7" ${o(2)}/><circle cx="74" cy="42" r="4" fill="#4dabf7" ${o(2)}/>`),
  "🏴‍☠️": svg("0 0 100 60", `<path d="M4 50 Q50 -6 96 50 Q50 40 4 50Z" fill="#343a40" ${o()}/><circle cx="50" cy="28" r="8" fill="#fff" ${o(2)}/><path d="M40 40 L60 34 M40 34 L60 40" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round"/>`),
};

// Jedes eingesetzte Bild bekommt eigene Filter-/Muster-Namen. Sonst zeigen gleiche Bilder
// auf das Muster eines anderen – ist das ausgeblendet (z. B. beim Drucken), wird die Fläche schwarz.
let uq = 0;
const fresh = s => { const map = {}; return s.replace(/\bhd(\d+)/g, m => map[m] || (map[m] = "hd" + (90000 + uq++))); };
export function art(key, cls = "") {
  const s = ART[key];
  if (s) return fresh(cls ? s.replace("<svg ", `<svg class="${cls}" `) : s);
  return key ? `<span class="${cls}" aria-hidden="true">${key}</span>` : "";
}
// ---------- Wo sitzt der Hut? (Kopfmitte x, Scheitel y, Kopfbreite w – in % des Tierbildes) ----------
const HEAD = {
  "🦊": { x: 47, y: 40, w: 46 }, "🐈": { x: 50, y: 30, w: 52 }, "😺": { x: 52, y: 30, w: 50 }, "😸": { x: 50, y: 32, w: 50 }, "🐺": { x: 50, y: 36, w: 46 },
  "🐢": { x: 80, y: 38, w: 30 }, "🐻": { x: 50, y: 24, w: 58 }, "🐬": { x: 55, y: 27, w: 48 }, "🦋": { x: 50, y: 33, w: 30 }, "🐧": { x: 50, y: 22, w: 52 },
  "🐸": { x: 50, y: 15, w: 56 }, "🐙": { x: 50, y: 14, w: 58 }, "🦜": { x: 52, y: 17, w: 40 }, "🐼": { x: 50, y: 22, w: 58 }, "🦄": { x: 48, y: 27, w: 46 }, "🦖": { x: 52, y: 25, w: 52 },
};
// Kopfhörer sitzen tiefer und breiter, alle anderen Hüte mit der Krempe auf dem Scheitel
const HAT_FIT = { "🌸": { up: 0.62, s: 1.3 } };
export function hatStyle(animal, hatKey) {
  const h = HEAD[animal] || { x: 50, y: 22, w: 56 }, f = HAT_FIT[hatKey] || { up: 0.8, s: 1 };
  const A = 0.76, off = 12;                       // Tierbild = 76 % des Kreises, mittig
  const w = h.w * A * f.s, x = off + h.x * A, crown = off + h.y * A;
  const top = crown - w * 0.6 * f.up;              // Hutbild ist 100 × 60
  return `left:${x.toFixed(1)}%;top:${top.toFixed(1)}%;width:${w.toFixed(1)}%`;
}

// Farbe dunkler machen (für Schatten/Krempe beim Umfärben)
export function darken(hex, f = 0.72) {
  const n = parseInt(String(hex).slice(1), 16); if (isNaN(n) || String(hex).length !== 7) return hex;
  const c = x => Math.round(x * f).toString(16).padStart(2, "0");
  return "#" + c(n >> 16) + c((n >> 8) & 255) + c(n & 255);
}
const recolor = (str, main, shade, color) => !color || !main ? str : str.split(main).join(color).split(shade || "\u0000").join(darken(color));
// Hauptfarbe + Schatten jedes Huts (wird beim Umfärben ersetzt)
const HAT_MAIN = { "🌸": ["#7048e8"], "🧢": ["#1c7ed6", "#1864ab"], "🎀": ["#2b8a3e", "#237032"], "⛑️": ["#fa5252"], "🤠": ["#c97b3f", "#7a4b20"], "🎓": ["#343a40"], "🎩": ["#343a40"], "👑": ["#ffd43b"], "🏴‍☠️": ["#343a40"] };
export function hat(key, color = "") {
  const s = HATS[key];
  if (!s) return key ? `<span aria-hidden="true">${key}</span>` : "";
  const [m, sh] = HAT_MAIN[key] || [];
  return fresh(recolor(s, m, sh, color));
}
export const ANIMAL_KEYS = ["🦊", "🐈", "😺", "😸", "🐺", "🐢", "🐻", "🐬", "🦋", "🐧", "🐸", "🐙", "🦜", "🐼", "🦄", "🦖"];
export const HAT_KEYS = Object.keys(HATS);

// ---------- Avatar mit Körper und Kleidung (im Shop wechselbar) ----------
// Fellfarbe für Arme, Beine und Bauch – passend zum Tierkopf
const FUR = { "🦊": "#e8763a", "🐈": "#d9d4cc", "😺": "#cfc8bd", "😸": "#e6e1d8", "🐺": "#eeeae3", "🐢": "#8ce99a", "🐻": "#a0673a", "🐬": "#4dabf7", "🦋": "#4a4a4a", "🐧": "#343a40", "🐸": "#69db7c", "🐙": "#f783ac", "🦜": "#40c057", "🐼": "#f8f9fa", "🦄": "#ffffff", "🦖": "#51cf66" };
const shoeR = s => `${s}<g transform="translate(18 0)">${s}</g>`;   // linker Schuh + gespiegelt rechts
export const OUTFIT = {
  top: {
    tshirt: { price: 0, sleeve: "short", draw: c => `<path d="M29 8 Q50 2 71 8 L72 52 Q50 57 28 52Z" fill="${c}" ${o(3)}/><path d="M42 6 Q50 14 58 6" fill="none" ${o(2.5)}/>` },
    stripes: { price: 20, sleeve: "long", draw: c => `<path d="M29 8 Q50 2 71 8 L72 56 Q50 61 28 56Z" fill="${c}" ${o(3)}/><path d="M30 20 H70 M29 32 H71 M28 44 H72" fill="none" stroke="#fff" stroke-width="5"/><path d="M42 6 Q50 12 58 6" fill="none" ${o(2.5)}/>` },
    hoodie: { price: 30, sleeve: "long", draw: c => `<path d="M29 8 Q50 2 71 8 L72 58 Q50 63 28 58Z" fill="${c}" ${o(3)}/><path d="M36 6 Q50 18 64 6" fill="${c}" ${o(3)}/><path d="M38 40 H62 L60 52 H40Z" fill="none" ${o(2.5)}/><path d="M46 12 V24 M54 12 V24" fill="none" stroke="#fff" stroke-width="2.5" stroke-linecap="round"/>` },
    dress: { price: 30, sleeve: "short", draw: c => `<path d="M30 8 Q50 2 70 8 L71 34 L82 80 Q50 88 18 80 L29 34Z" fill="${c}" ${o(3)}/><path d="M29 34 Q50 39 71 34" fill="none" stroke="#fff" stroke-width="4"/><circle cx="40" cy="58" r="2.5" fill="#fff"/><circle cx="58" cy="66" r="2.5" fill="#fff"/><circle cx="48" cy="74" r="2.5" fill="#fff"/><path d="M42 6 Q50 13 58 6" fill="none" ${o(2.5)}/>` },
    jersey: { price: 40, sleeve: "short", draw: c => `<path d="M29 8 Q50 2 71 8 L72 54 Q50 59 28 54Z" fill="${c}" ${o(3)}/><path d="M44 6 L50 17 L56 6" fill="#fff" ${o(2)}/><path d="M33 12 V52 M67 12 V52" fill="none" stroke="#fff" stroke-width="4"/><path d="M50 28 l3 6 6.5 .6 -5 4.3 1.5 6.4 -6 -3.4 -6 3.4 1.5 -6.4 -5 -4.3 6.5 -.6Z" fill="#fff" ${o(1.5)}/>` },
    jacket: { price: 50, sleeve: "long", draw: c => `<path d="M29 8 Q50 2 71 8 L72 60 Q50 65 28 60Z" fill="${c}" ${o(3)}/><path d="M50 8 V62" fill="none" ${o(2.5)}/><path d="M40 6 L50 18 L44 22Z M60 6 L50 18 L56 22Z" fill="${c}" ${o(2.5)}/><path d="M34 44 H44 M56 44 H66" fill="none" ${o(2.5)}/><circle cx="50" cy="30" r="1.6" fill="${K}"/><circle cx="50" cy="42" r="1.6" fill="${K}"/>` },
  },
  bottom: {
    jeans: { price: 0, draw: c => `<path d="M28 52 H72 L66 98 H53 L50 66 L47 98 H34Z" fill="${c || "#4263eb"}" ${o(3)}/><path d="M50 56 V66 M38 60 Q40 64 44 62" fill="none" stroke="#91a7ff" stroke-width="2"/>` },
    shorts: { price: 15, draw: c => `<path d="M28 52 H72 L69 77 H53 L50 64 L47 77 H31Z" fill="${c || "#495057"}" ${o(3)}/>` },
    skirt: { price: 20, draw: c => `<path d="M28 52 H72 L80 80 Q50 87 20 80Z" fill="${c || "#e64980"}" ${o(3)}/><path d="M40 56 L36 82 M50 56 V84 M60 56 L64 82" fill="none" stroke="${K}" stroke-width="1.5" opacity=".45"/>` },
    jogger: { price: 25, draw: c => `<path d="M28 52 H72 L66 98 H53 L50 66 L47 98 H34Z" fill="${c || "#adb5bd"}" ${o(3)}/><path d="M31 56 L35 94 M69 56 L65 94" fill="none" stroke="#fff" stroke-width="3"/><path d="M34 92 H47 M53 92 H66" fill="none" ${o(2.5)}/>` },
  },
  shoes: {
    sneakers: { main: "#fff", price: 0, draw: () => shoeR(`<path d="M33 95 H47 Q52 95 52 100 Q52 104 48 104 H30 Q28 99 33 95Z" fill="#fff" ${o(3)}/><path d="M36 100 Q42 97 48 100" fill="none" stroke="#e03131" stroke-width="2.5"/>`) },
    boots: { main: "#8d5524", shade: "#5c3a17", price: 20, draw: () => shoeR(`<path d="M34 82 H48 V98 Q53 98 53 102 Q53 105 49 105 H32Z" fill="#8d5524" ${o(3)}/><path d="M34 88 H48" fill="none" stroke="#5c3a17" stroke-width="2.5"/>`) },
    sandals: { main: "#a0673a", price: 15, draw: () => shoeR(`<ellipse cx="41" cy="101" rx="9" ry="4.5" fill="#ffe8cc" ${o(3)}/><path d="M33 99 L49 99 M37 96 L45 103" fill="none" stroke="#a0673a" stroke-width="3" stroke-linecap="round"/>`) },
    rain: { main: "#fcc419", shade: "#f08c00", price: 25, draw: () => shoeR(`<path d="M34 80 H48 V98 Q53 98 53 102 Q53 105 49 105 H32Z" fill="#fcc419" ${o(3)}/><path d="M34 84 H48" fill="none" stroke="#f08c00" stroke-width="2.5"/>`) },
  },
  extra: {
    scarf: { main: "#e03131", price: 20, draw: () => `<path d="M35 7 Q50 15 65 7 L65 14 Q50 22 35 14Z" fill="#e03131" ${o(3)}/><path d="M57 15 L59 36 L66 34 L63 13Z" fill="#e03131" ${o(2.5)}/><path d="M58 30 L65 29" fill="none" stroke="#fff" stroke-width="2"/>` },
    bowtie: { main: "#1c7ed6", price: 15, draw: () => `<path d="M41 7 L50 11 L41 16Z M59 7 L50 11 L59 16Z" fill="#1c7ed6" ${o(2.5)}/><circle cx="50" cy="11.5" r="2.6" fill="#1c7ed6" ${o(2)}/>` },
    backpack: { main: "#f08c00", shade: "#d9480f", price: 30, back: () => `<rect x="21" y="12" width="58" height="42" rx="10" fill="#f08c00" ${o(3)}/>`, draw: () => `<path d="M38 8 L36 48 M62 8 L64 48" fill="none" stroke="${K}" stroke-width="7" stroke-linecap="round"/><path d="M38 8 L36 48 M62 8 L64 48" fill="none" stroke="#d9480f" stroke-width="4" stroke-linecap="round"/>` },
    cape: { main: "#7048e8", price: 60, back: () => `<path d="M30 8 Q50 3 70 8 L88 94 Q50 102 12 94Z" fill="#7048e8" ${o(3)}/><path d="M30 8 Q50 3 70 8 L72 14 Q50 9 28 14Z" fill="#e03131" ${o(2.5)}/>` },
    medal: { main: "#1c7ed6", price: 80, draw: () => `<path d="M43 6 L50 26 L57 6" fill="none" stroke="${K}" stroke-width="6"/><path d="M43 6 L50 26 L57 6" fill="none" stroke="#1c7ed6" stroke-width="3"/><circle cx="50" cy="31" r="7" fill="#ffd43b" ${o(2.5)}/><path d="M50 26.5 l1.6 3.2 3.4 .4 -2.5 2.3 .7 3.4 -3.2 -1.7 -3.2 1.7 .7 -3.4 -2.5 -2.3 3.4 -.4Z" fill="#f08c00"/>` },
  },
};
export const OUTFIT_DEFAULT = { top: "tshirt", bottom: "jeans", shoes: "sneakers", extra: "" };
// Körper unter dem Tierkopf. only = [Gruppe, Teil] zeigt nur ein Kleidungsstück (Shop-Vorschau)
export function bodySvg(av = {}, only = null) {
  const fur = only ? "#e9ecef" : (FUR[av.animal] || "#d9d4cc"), c = av.topColor || av.color || "#2b9ad1", bc = av.bottomColor || "";
  const pick = g => (only ? (only[0] === g ? only[1] : "") : (av[g] ?? OUTFIT_DEFAULT[g] ?? ""));
  const top = OUTFIT.top[pick("top")], bot = OUTFIT.bottom[pick("bottom")], sh = OUTFIT.shoes[pick("shoes")], ex = OUTFIT.extra[pick("extra")];
  const sleeve = top?.sleeve || "none", armCol = sleeve === "long" ? c : fur;
  const pickC = k => av[k] || "";
  // Zubehör umfärben: Hauptfarbe → gewählte Farbe, Schatten → dunklere Variante
  const paint = (item, str, color) => (color && item.main ? str.split(`"${item.main}"`).join(`"${color}"`).split(item.shade ? `"${item.shade}"` : "\u0000").join(`"${darken(color)}"`) : str);
  const limb = (d, col, w = 7) => `<path d="${d}" fill="none" stroke="${K}" stroke-width="${w + 5}" stroke-linecap="round"/><path d="${d}" fill="none" stroke="${col}" stroke-width="${w}" stroke-linecap="round"/>`;
  const L = "M31 12 Q19 30 17 50", R = "M69 12 Q81 30 83 50";
  const body = (ex?.back ? paint(ex, ex.back(c), pickC("extraColor")) : "")
    + `<rect x="36" y="54" width="12" height="44" rx="5" fill="${fur}" ${o(3)}/><rect x="52" y="54" width="12" height="44" rx="5" fill="${fur}" ${o(3)}/>`
    + (bot ? bot.draw(bc) : "")
    + (sh ? paint(sh, sh.draw(), pickC("shoesColor")) : `<ellipse cx="41" cy="100" rx="9" ry="5" fill="${fur}" ${o(3)}/><ellipse cx="59" cy="100" rx="9" ry="5" fill="${fur}" ${o(3)}/>`)
    + (top?.draw && top === OUTFIT.top.dress ? "" : `<path d="M30 8 Q50 2 70 8 L73 58 Q50 65 27 58Z" fill="${fur}" ${o(3)}/>`)
    + (top ? top.draw(c) : "")
    + limb(L, armCol) + limb(R, armCol)
    + (sleeve === "short" ? limb("M31 12 Q27 19 25 26", c, 9) + limb("M69 12 Q73 19 75 26", c, 9) : "")
    + `<circle cx="17" cy="52" r="5.5" fill="${fur}" ${o(3)}/><circle cx="83" cy="52" r="5.5" fill="${fur}" ${o(3)}/>`
    + (ex?.draw ? paint(ex, ex.draw(c), pickC("extraColor")) : "");
  return svg("0 0 100 110", body);
}
export const outfitPreview = (kind, key, av = {}) => bodySvg({ topColor: av.topColor || av.color, bottomColor: av.bottomColor, shoesColor: av.shoesColor, extraColor: av.extraColor }, [kind, key]);
