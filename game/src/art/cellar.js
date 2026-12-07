// The cellar, painted: a warm circle of candlelight, crates, and the keeper in it.
import { flag, has } from "../store.js";
import { hashUnit } from "./primitives.js";

export function paintCellar() {
  let vault = "";
  for (let r = 0; r < 6; r++) {
    for (let c = 0; c < 5; c++) {
      const v = hashUnit(r * 17 + c * 5);
      const x = c * 210 - 24 + (r % 2 ? 96 : 0);
      const w = 196 - Math.round(v * 22);
      vault += `<rect x="${x}" y="${r * 88 + 14}" width="${w}" height="80" rx="7" fill="rgb(${25 + v * 13},${31 + v * 13},${27 + v * 11})" stroke="#040706" stroke-width="2"/>`;
    }
  }
  return `
<svg viewBox="0 0 1000 600" class="scene-svg" preserveAspectRatio="xMidYMid slice">
<defs>
  <radialGradient id="clight"><stop offset="0" stop-color="#ffc178" stop-opacity=".68"/><stop offset=".5" stop-color="#ff9c3c" stop-opacity=".24"/><stop offset="1" stop-color="#ff9c3c" stop-opacity="0"/></radialGradient>
  <linearGradient id="cwall2" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0" stop-color="#141d19"/><stop offset="1" stop-color="#070b0a"/>
  </linearGradient>
  <radialGradient id="puddle"><stop offset="0" stop-color="#e0a55c" stop-opacity=".3"/><stop offset="1" stop-color="#e0a55c" stop-opacity="0"/></radialGradient>
</defs>
<rect width="1000" height="600" fill="#050807"/>
<rect width="1000" height="520" fill="url(#cwall2)"/>
${vault}
<rect y="452" width="1000" height="148" fill="#0a0d0b"/>
${[0,1,2,3].map(i => `<line x1="0" y1="${462 + i * 30}" x2="1000" y2="${514 + i * 30}" stroke="#050706" stroke-width="1.6" opacity=".8"/>`).join("")}

<!-- cobwebs -->
<path d="M0 0 q94 44 124 138 M0 0 q42 74 32 158 M0 0 q74 22 158 12" stroke="#c3d1cd" stroke-width=".9" opacity=".14"/>
<path d="M1000 0 q-124 52 -156 156 M1000 0 q-52 84 -32 168" stroke="#c3d1cd" stroke-width=".9" opacity=".11"/>

<!-- everything that stands on the floor, lifted so the caption never covers it -->
<g transform="translate(0,-54)">
<!-- ladder up -->
<g transform="translate(64,40)">
  <rect x="0" y="0" width="104" height="20" fill="#050a08"/>
  <rect x="4" y="14" width="11" height="494" fill="#4d3826"/>
  <rect x="84" y="14" width="11" height="494" fill="#4d3826"/>
  <rect x="4" y="14" width="4" height="494" fill="#63482f" opacity=".7"/>
  ${[0,1,2,3,4,5,6,7].map(i => `<rect x="9" y="${44 + i * 54}" width="82" height="9" rx="3" fill="#5c452e"/>
    <rect x="9" y="${44 + i * 54}" width="82" height="3" rx="1.5" fill="#6d5236" opacity=".8"/>`).join("")}
  <ellipse cx="50" cy="456" rx="46" ry="8" fill="#000" opacity=".4"/>
</g>

<!-- crates -->
<g transform="translate(268,356)">
  <rect x="0" y="60" width="152" height="122" fill="#33241a" stroke="#150d08" stroke-width="3"/>
  <path d="M0 80 h152 M0 160 h152 M22 60 v122 M124 60 v122" stroke="#241811" stroke-width="2"/>
  <rect x="18" y="0" width="106" height="62" fill="#3a2a1c" stroke="#150d08" stroke-width="3"/>
  <path d="M18 22 h106 M62 0 v62" stroke="#281b12" stroke-width="2"/>
</g>

<!-- crate behind Elias -->
<g transform="translate(726,296)">
  <rect x="0" y="0" width="150" height="212" fill="#2e2118" stroke="#120b07" stroke-width="3"/>
  <path d="M0 26 h150 M0 180 h150 M26 0 v212 M124 0 v212" stroke="#211511" stroke-width="2"/>
  <path d="M8 34 L142 168" stroke="#241811" stroke-width="9" opacity=".6"/>
</g>

<!-- tin with wick -->
${!has("wick") ? `<g transform="translate(310,320)">
  <rect x="0" y="0" width="54" height="36" rx="4" fill="#4e5a4a" stroke="#26302a" stroke-width="2"/>
  <ellipse cx="27" cy="1" rx="27" ry="6" fill="#6c7862"/>
  <path d="M14 -6 q4 -10 11 -7 q7 3 9 -5" stroke="#d8c9a6" stroke-width="3.4" fill="none" stroke-linecap="round"/>
  <path d="M8 14 h38" stroke="#38443a" stroke-width="2"/>
</g>` : ""}

<!-- puddle -->
<ellipse cx="470" cy="520" rx="130" ry="26" fill="url(#puddle)"/>
<ellipse cx="470" cy="520" rx="70" ry="12" fill="#1d2a30" opacity=".7"/>

<!-- elias -->
<g transform="translate(596,352)">
  <ellipse cx="104" cy="152" rx="132" ry="15" fill="#000" opacity=".45"/>
  <!-- legs -->
  <path d="M122 118 q-48 8 -88 32 q-16 10 -1 19 q10 6 24 -3 q44 -22 72 -26 z" fill="#3b3a33"/>
  <path d="M126 96 q-44 14 -80 40 q-14 12 1 19 q11 5 24 -4 q40 -24 64 -30 z" fill="#333229"/>
  <!-- boots -->
  <path d="M36 158 q-16 8 -5 17 q16 7 30 0 q7 -11 -7 -19 z" fill="#211d18"/>
  <path d="M42 140 q-14 8 -3 16 q14 6 26 0 q6 -10 -6 -17 z" fill="#1b1814"/>
  <!-- torso -->
  <path d="M34 98 q6 -58 62 -62 q56 -4 70 52 q10 42 -10 60 q-56 18 -112 -2 q-14 -22 -10 -48 z" fill="#565547"/>
  <path d="M34 98 q6 -58 62 -62 q56 -4 70 52 q10 42 -10 60 q-56 18 -112 -2 q-14 -22 -10 -48 z" fill="#0d1412" opacity=".18"/>
  <!-- blanket -->
  <path d="M22 116 q70 26 146 6 q16 30 0 52 q-78 20 -148 0 q-8 -30 2 -58 z" fill="#6b3a30"/>
  <path d="M34 132 q62 16 122 4 M32 152 q64 16 126 2 M36 170 q58 12 116 0" stroke="#57291f" stroke-width="2" fill="none"/>
  <!-- arm to the bad ankle -->
  <path d="M46 92 q-20 34 2 52 q12 10 22 -2 q-16 -24 -10 -48 z" fill="#454438"/>
  <ellipse cx="58" cy="146" rx="13" ry="10" fill="#c69a72"/>
  <!-- other arm -->
  <path d="M132 92 q16 30 4 50 q-10 12 -20 0 q12 -22 4 -46 z" fill="#3f3e34"/>
  <!-- head -->
  <g transform="rotate(-7 96 40)">
    <circle cx="96" cy="40" r="32" fill="#c69a72"/>
    <path d="M62 36 q-2 -36 34 -36 q36 0 34 36 q-8 -16 -34 -14 q-26 -2 -34 14 z" fill="#2f3a3a"/>
    <path d="M58 34 q10 -10 38 -10 q28 0 38 10 q-4 6 -10 4 q-28 -8 -56 0 q-6 2 -10 -4 z" fill="#243030"/>
    <path d="M68 54 q28 24 56 0 q-6 26 -28 26 q-22 0 -28 -26 z" fill="#dcd7c8"/>
    <path d="M86 44 q4 -4 8 0 M104 44 q4 -4 8 0" stroke="#2a2118" stroke-width="2.6" fill="none" stroke-linecap="round"/>
    <path d="M94 52 q4 4 8 0" stroke="#8a6242" stroke-width="1.6" fill="none"/>
    <path d="M78 30 q8 -5 16 0 M100 30 q8 -5 16 0" stroke="#eeeae0" stroke-width="3" fill="none" stroke-linecap="round"/>
  </g>
</g>

</g>
<ellipse cx="330" cy="470" rx="120" ry="40" fill="url(#clight)" opacity=".5"/>
<ellipse class="glowpulse" cx="660" cy="326" rx="380" ry="250" fill="url(#clight)"/>
<rect width="1000" height="600" fill="url(#clight)" opacity=".34"/>
<rect width="1000" height="600" fill="#000" opacity=".04"/>
</svg>`;
}
