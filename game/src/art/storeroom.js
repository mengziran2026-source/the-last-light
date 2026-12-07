// The storeroom, painted: shelves, the oil tin out of reach, the cellar hatch.
import { flag, has } from "../store.js";
import { hashUnit, rainLines } from "./primitives.js";

export function paintStoreroom() {
  let jars = "";
  const jx = [58, 116, 174, 232, 290];
  for (let s = 0; s < 3; s++) {
    const y = s === 0 ? 118 : s === 1 ? 228 : 338;
    for (let i = 0; i < 5; i++) {
      const v = hashUnit(s * 9 + i * 3);
      const h = 26 + v * 20;
      const w = 20 + hashUnit(s * 5 + i) * 9;
      jars += `<g transform="translate(${jx[i] + 10},${y + 56})">
        <rect x="${-w / 2}" y="${-h}" width="${w}" height="${h}" rx="4" fill="rgba(${120 + v * 40},${140 + v * 30},${120 + v * 20},.55)" stroke="#1c2a30" stroke-width="1.2"/>
        <rect x="${-w / 2}" y="${-h}" width="${w}" height="5" rx="2" fill="#7d6a4a"/>
      </g>`;
    }
    jars += `<rect x="40" y="${y + 56}" width="332" height="9" fill="#5a3f2b"/>
             <rect x="40" y="${y + 65}" width="332" height="5" fill="#2a1b11"/>`;
  }

  const oilDown = flag("oilDown") && !has("oil");
  const oilUp = !flag("oilDown");

  return `
<svg viewBox="0 0 1000 600" class="scene-svg" preserveAspectRatio="xMidYMid slice">
<defs>
  <linearGradient id="swall" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0" stop-color="#1b2b31"/><stop offset="1" stop-color="#0d171c"/>
  </linearGradient>
  <linearGradient id="sfloor" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0" stop-color="#2e2119"/><stop offset="1" stop-color="#150e0a"/>
  </linearGradient>
  <radialGradient id="slamp"><stop offset="0" stop-color="#cfe6f2" stop-opacity=".28"/><stop offset="1" stop-color="#cfe6f2" stop-opacity="0"/></radialGradient>
  <clipPath id="pclip"><circle cx="726" cy="126" r="46"/></clipPath>
</defs>
<rect width="1000" height="600" fill="#080e12"/>
<rect width="1000" height="500" fill="url(#swall)"/>
<rect y="496" width="1000" height="104" fill="url(#sfloor)"/>
${[0,1,2,3].map(i => `<line x1="0" y1="${508 + i * 30}" x2="1000" y2="${508 + i * 30}" stroke="#0d0805" stroke-width="1.4" opacity=".8"/>`).join("")}

<!-- brick texture -->
${Array.from({length: 40}, (_, i) => {
  const r = Math.floor(i / 10), c = i % 10;
  const v = hashUnit(i * 3.3);
  return `<rect x="${c * 100 + (r % 2 ? 50 : 0)}" y="${r * 74 + 40}" width="94" height="66" rx="5" fill="rgb(${28 + v * 10},${40 + v * 12},${46 + v * 12})" opacity=".22"/>`;
}).join("")}

<!-- rope coil -->
<g transform="translate(548,168)">
  <ellipse cx="0" cy="0" rx="34" ry="30" fill="none" stroke="#7a6647" stroke-width="6"/>
  <ellipse cx="0" cy="0" rx="22" ry="19" fill="none" stroke="#8a7654" stroke-width="5"/>
  <ellipse cx="0" cy="0" rx="10" ry="9" fill="none" stroke="#6d5b3f" stroke-width="4"/>
  <path d="M0 -30 q14 -22 -2 -34" stroke="#7a6647" stroke-width="5" fill="none" stroke-linecap="round"/>
</g>

<!-- small crate stack -->
<g transform="translate(58,404)">
  <rect x="0" y="42" width="118" height="58" fill="#33241a" stroke="#150d08" stroke-width="3"/>
  <path d="M0 62 h118 M0 84 h118 M40 42 v58" stroke="#241811" stroke-width="2"/>
  <rect x="14" y="0" width="82" height="44" fill="#3a2a1c" stroke="#150d08" stroke-width="3"/>
  <path d="M14 18 h82 M52 0 v44" stroke="#281b12" stroke-width="2"/>
</g>

<!-- shelves -->
${jars}

<!-- oil can on top shelf -->
${oilUp ? `<g transform="translate(268,78)">
  <rect x="0" y="10" width="44" height="30" rx="4" fill="#5c6b48"/>
  <rect x="6" y="2" width="26" height="10" rx="3" fill="#6d7d55"/>
  <path d="M40 18 L60 6 l4 5 L44 24" fill="#8d9a6e"/>
  <path d="M8 26 h26" stroke="#95a37c" stroke-width="1.6" opacity=".7"/>
</g>` : ""}

<!-- rag on hook -->
${!has("rag") ? `<g transform="translate(414,222)">
  <rect x="12" y="-8" width="6" height="12" fill="#6b6b6b"/>
  <path d="M2 4 l14 -3 8 6 10 -2 2 12 -8 6 2 12 -14 2 -4 -7 -10 3 -3 -13 6 -6 z" fill="#8d8578"/>
  <path d="M10 18 q10 6 20 2" stroke="#6b6459" stroke-width="1.4" fill="none"/>
</g>` : ""}

<!-- barrel -->
<g transform="translate(470,368)">
  <path d="M8 0 q-8 60 0 118 q30 12 62 0 q8 -58 0 -118 q-30 -10 -62 0 z" fill="#4a3524" stroke="#2a1c12" stroke-width="2"/>
  <ellipse cx="39" cy="6" rx="31" ry="8" fill="#5c4128"/>
  <path d="M4 30 q36 8 70 0 M4 92 q36 8 70 0" stroke="#2a3a40" stroke-width="5" fill="none"/>
  <rect x="56" y="70" width="18" height="12" rx="3" fill="#6b6255"/>
  <circle cx="65" cy="88" r="3" fill="#3a332a"/>
  <ellipse cx="39" cy="122" rx="40" ry="7" fill="#000" opacity=".35"/>
</g>

<!-- fallen oil can -->
${oilDown ? `<g transform="translate(214,494) rotate(-14)">
  <ellipse cx="24" cy="30" rx="34" ry="8" fill="#000" opacity=".3"/>
  <rect x="0" y="0" width="44" height="28" rx="4" fill="#52603f" stroke="#2a3324" stroke-width="2"/>
  <rect x="6" y="-8" width="24" height="9" rx="3" fill="#62724c"/>
  <path d="M41 6 L60 -4 l4 5 L44 12" fill="#849166"/>
  <path d="M40 22 q-10 6 -22 4" stroke="#3a2f18" stroke-width="6" fill="none" stroke-linecap="round" opacity=".8"/>
</g>` : ""}

<!-- trapdoor -->
<g>
  <rect x="618" y="470" width="214" height="86" rx="4" fill="#241810"/>
  <rect x="624" y="476" width="202" height="74" rx="3" fill="#3a2718" stroke="#1a100a" stroke-width="2"/>
  <path d="M624 513 h202 M700 476 v74 M760 476 v74" stroke="#1a100a" stroke-width="2"/>
  <circle cx="726" cy="513" r="9" fill="none" stroke="#6d6a60" stroke-width="3"/>
  <circle cx="726" cy="513" r="3" fill="#6d6a60"/>
</g>

<!-- porthole -->
<g>
  <circle cx="726" cy="126" r="54" fill="#3a2a1e"/>
  <circle cx="726" cy="126" r="46" fill="#0d2230"/>
  <g clip-path="url(#pclip)">
    <path d="M680 150 q40 -18 92 -4 v32 h-92 z" fill="#08161d"/>
    ${rainLines(680, 80, 92, 92, 8, 21)}
  </g>
  <circle cx="726" cy="126" r="46" fill="none" stroke="#1b2a32" stroke-width="2"/>
  <circle cx="748" cy="108" r="10" fill="#c9dced" opacity=".12"/>
  <circle cx="726" cy="126" r="64" fill="url(#slamp)" opacity=".5"/>
</g>

<!-- door back -->
<path d="M866 496 V212 q0 -70 58 -70 q58 0 58 70 V496 Z" fill="#0b1014"/>
<path d="M866 496 V212 q0 -70 58 -70 q58 0 58 70 V496 Z" fill="none" stroke="#3a2a1e" stroke-width="6"/>
<rect x="898" y="300" width="10" height="28" rx="3" fill="#1b1b1e"/>
${!has("candle") && !flag("candleLit") ? "" : ""}
<rect width="1000" height="600" fill="#040a0d" opacity=".18"/>
</svg>`;
}
