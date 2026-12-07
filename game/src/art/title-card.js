// The title card, painted: Cormorant Point with its light turning over the bay.
import { rainLines, hashUnit } from "./primitives.js";

export function paintTitleCard() {
  let waves = "";
  for (let i = 0; i < 26; i++) {
    const y = 412 + hashUnit(i * 3.7) * 170;
    const x = hashUnit(i * 9.1) * 1000;
    const w = 30 + hashUnit(i * 5.3) * 70;
    waves += `<path d="M${x} ${y} q${w / 2} -6 ${w} 0" stroke="#9fc4d4" stroke-width="2" fill="none" opacity="${0.07 + hashUnit(i) * 0.12}"/>`;
  }
  return `
<svg viewBox="0 0 1000 600" class="scene-svg" preserveAspectRatio="xMidYMid slice">
<defs>
  <linearGradient id="tsky" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0" stop-color="#071019"/><stop offset=".45" stop-color="#10222e"/><stop offset=".82" stop-color="#223d47"/><stop offset="1" stop-color="#31525a"/>
  </linearGradient>
  <linearGradient id="tsea" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0" stop-color="#1b3a46"/><stop offset="1" stop-color="#050d12"/>
  </linearGradient>
  <linearGradient id="tbeam" x1="0" y1="0" x2="1" y2="0">
    <stop offset="0" stop-color="#ffe6b0" stop-opacity=".6"/><stop offset=".45" stop-color="#ffd68a" stop-opacity=".16"/><stop offset="1" stop-color="#ffd68a" stop-opacity="0"/>
  </linearGradient>
  <radialGradient id="moon"><stop offset="0" stop-color="#dfeaf2" stop-opacity=".5"/><stop offset="1" stop-color="#dfeaf2" stop-opacity="0"/></radialGradient>
  <radialGradient id="fog"><stop offset="0" stop-color="#5d7f8c" stop-opacity=".45"/><stop offset="1" stop-color="#5d7f8c" stop-opacity="0"/></radialGradient>
</defs>
<rect width="1000" height="600" fill="url(#tsky)"/>
<ellipse cx="700" cy="150" rx="200" ry="160" fill="url(#moon)"/>
<circle cx="700" cy="150" r="30" fill="#e6eef4" opacity=".35"/>
<path d="M540 120 q80 -26 140 4 q60 30 140 6 q-40 34 -140 30 q-100 -4 -140 -40 z" fill="#0c1a24" opacity=".55"/>
${rainLines(0, 0, 1000, 600, 64, 3)}
<ellipse cx="500" cy="404" rx="560" ry="46" fill="url(#fog)"/>
<rect y="402" width="1000" height="198" fill="url(#tsea)"/>
${waves}

<!-- distant ships, waiting -->
<g opacity=".75">
  <path d="M672 418 l58 0 l-8 8 l-42 0 z" fill="#050c10"/>
  <path d="M700 418 v-26 l14 26 z" fill="#0a141a"/>
  <path d="M692 418 v-18 l-8 18 z" fill="#0a141a"/>
  <circle cx="700" cy="406" r="1.6" fill="#ffcf7a"/>
  <path d="M848 432 l70 0 l-10 9 l-50 0 z" fill="#050c10"/>
  <path d="M884 432 v-30 l16 30 z" fill="#0a141a"/>
  <circle cx="884" cy="418" r="1.6" fill="#ffcf7a" opacity=".7"/>
</g>

<!-- headland -->
<path d="M0 470 q70 -26 150 -22 q74 4 118 20 q26 10 6 26 q-40 26 -140 26 L0 520 Z" fill="#0a141a"/>
<path d="M0 470 q70 -26 150 -22 q74 4 118 20" stroke="#1d323c" stroke-width="2" fill="none" opacity=".8"/>

<!-- lighthouse -->
<g transform="translate(252,140)">
  <path d="M-34 290 L-18 30 L18 30 L34 290 Z" fill="#1b2830"/>
  <path d="M-34 290 L-18 30 L-6 30 L-16 290 Z" fill="#243440"/>
  <path d="M-27 224 L27 224 L29 250 L-29 250 Z" fill="#8c3a2a" opacity=".9"/>
  <path d="M-22 122 L22 122 L24 148 L-24 148 Z" fill="#8c3a2a" opacity=".9"/>
  <path d="M-30 290 h60" stroke="#0a1216" stroke-width="6"/>
  <rect x="-36" y="16" width="72" height="12" rx="3" fill="#2a3a44"/>
  <rect x="-20" y="-16" width="40" height="34" rx="2" fill="#ffd68a" opacity=".9"/>
  <path d="M-20 -16 v34 M0 -16 v34 M20 -16 v34" stroke="#2a3a44" stroke-width="2"/>
  <path d="M-25 -16 L0 -38 L25 -16 Z" fill="#2a3a44"/>
  <path d="M0 -38 v-10" stroke="#2a3a44" stroke-width="3"/>
  <ellipse cx="0" cy="0" rx="58" ry="46" fill="#ffcf7a" opacity=".28" class="glowpulse"/>
  <circle cx="0" cy="0" r="10" fill="#ffe7b4" opacity=".9"/>
</g>
<g class="beam" style="transform-origin:252px 140px;animation-duration:13s">
  <path d="M252 140 L860 20 L900 300 Z" fill="url(#tbeam)"/>
  <path d="M252 140 L-300 40 L-320 250 Z" fill="url(#tbeam)" opacity=".55"/>
</g>

<!-- foreground rocks -->
<path d="M0 560 q60 -30 130 -20 q60 10 90 40 L0 600 Z" fill="#050b0f"/>
<path d="M1000 570 q-80 -34 -150 -18 q-40 12 -60 48 L1000 600 Z" fill="#050b0f"/>
<rect width="1000" height="600" fill="#04080b" opacity=".12"/>
</svg>`;
}
