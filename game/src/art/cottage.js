// The keeper’s cottage, painted: hearth, desk, the jammed tower door, and you.
import { flag, has } from "../store.js";
import { hashUnit, rainLines, flameShape } from "./primitives.js";

export function paintCottage() {
  let stones = "";
  for (let r = 0; r < 9; r++) {
    for (let c = 0; c < 6; c++) {
      const x = 26 + c * 52 + (r % 2 ? 26 : 0);
      const y = 148 + r * 42;
      if (x > 300) continue;
      const v = hashUnit(r * 13 + c * 7);
      const w = Math.min(50, 302 - x);
      stones += `<rect x="${x}" y="${y}" width="${w}" height="39" rx="7" fill="rgb(${52 + v * 20},${50 + v * 18},${47 + v * 15})" stroke="#111a1e" stroke-width="1.6"/>`;
    }
  }
  let planks = "";
  for (let i = 0; i < 7; i++) {
    const x = 704 + i * 15;
    planks += `<rect x="${x}" y="150" width="14" height="350" fill="${i % 2 ? "#3a2a1e" : "#332419"}" opacity=".9"/>`;
    planks += `<line x1="${x + 7}" y1="152" x2="${x + 7}" y2="498" stroke="#1d140e" stroke-width="1.1" opacity=".7"/>`;
  }
  let floor = "";
  for (let i = 0; i < 5; i++) {
    const y = 472 + i * 26;
    floor += `<line x1="0" y1="${y}" x2="1000" y2="${y}" stroke="#120c08" stroke-width="1.6" opacity=".8"/>`;
  }
  for (let i = 0; i < 12; i++) {
    const x = i * 88 + (i % 2 ? 22 : 0);
    floor += `<line x1="${x}" y1="472" x2="${(x - 500) * 1.28 + 500}" y2="600" stroke="#120c08" stroke-width="1.1" opacity=".45"/>`;
  }

  const candleLit = flag("candleLit") && !has("candle");
  const stairsOpen = flag("stairsOpen");
  const warm = candleLit ? `<ellipse cx="420" cy="410" rx="200" ry="150" fill="url(#cglow)" opacity=".5"/>` : "";

  return `
<svg viewBox="0 0 1000 600" class="scene-svg" preserveAspectRatio="xMidYMid slice">
<defs>
  <linearGradient id="cwall" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0" stop-color="#243740"/><stop offset=".55" stop-color="#182a32"/><stop offset="1" stop-color="#0f1c23"/>
  </linearGradient>
  <linearGradient id="cfloor" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0" stop-color="#3d2c20"/><stop offset="1" stop-color="#1a120c"/>
  </linearGradient>
  <radialGradient id="fireglow"><stop offset="0" stop-color="#ff9a3c" stop-opacity=".6"/><stop offset=".5" stop-color="#ff6a1c" stop-opacity=".2"/><stop offset="1" stop-color="#ff6a1c" stop-opacity="0"/></radialGradient>
  <radialGradient id="cglow"><stop offset="0" stop-color="#ffce7a" stop-opacity=".35"/><stop offset="1" stop-color="#ffce7a" stop-opacity="0"/></radialGradient>
  <linearGradient id="glass" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0" stop-color="#0b1e2c"/><stop offset="1" stop-color="#1d4152"/>
  </linearGradient>
  <linearGradient id="wood2" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0" stop-color="#5a3f2b"/><stop offset="1" stop-color="#33221a"/>
  </linearGradient>
  <clipPath id="wclip"><rect x="352" y="72" width="216" height="152" rx="3"/></clipPath>
</defs>

<rect width="1000" height="600" fill="#0a1116"/>
<rect width="1000" height="472" fill="url(#cwall)"/>

<!-- timber frame -->
<rect x="0" y="52" width="1000" height="16" fill="#2b1e15"/>
<rect x="322" y="0" width="22" height="472" fill="#2b1e15"/>
<rect x="612" y="0" width="18" height="472" fill="#2b1e15"/>
<path d="M344 66 L612 200" stroke="#2b1e15" stroke-width="14"/>
<path d="M612 66 L344 200" stroke="#2b1e15" stroke-width="14"/>

<!-- floor -->
<rect y="470" width="1000" height="130" fill="url(#cfloor)"/>
${floor}

<!-- fire place -->
<rect x="26" y="140" width="278" height="360" fill="#2a2723"/>
${stones}
<path d="M86 500 V300 q0 -60 70 -60 q70 0 70 60 l0 200 z" fill="#0a0d0f"/>
<path d="M86 500 V300 q0 -60 70 -60 q70 0 70 60 l0 200 z" fill="none" stroke="#1a1512" stroke-width="4"/>
<ellipse cx="156" cy="474" rx="70" ry="40" fill="#2a1408"/>
<!-- coal bed -->
<ellipse cx="156" cy="482" rx="54" ry="20" fill="#3d1a09"/>
<ellipse cx="140" cy="480" rx="16" ry="8" fill="#c05a1e" opacity=".7" class="glowpulse"/>
<ellipse cx="174" cy="486" rx="12" ry="6" fill="#a84a16" opacity=".6"/>
<!-- logs -->
<rect x="96" y="472" width="118" height="13" rx="6" fill="#3a2314"/>
<rect x="108" y="456" width="96" height="12" rx="6" fill="#4a2e1a" transform="rotate(-9 156 462)"/>
<rect x="100" y="482" width="106" height="11" rx="5" fill="#2c1a0f"/>
<!-- flames -->
${flameShape(136, 468, 1.25, "")}
${flameShape(176, 470, 1.0, "b")}
${flameShape(156, 458, 0.72, "c")}
${flameShape(118, 470, 0.5, "b")}
<circle cx="150" cy="404" r="1.8" fill="#ffcf7a" opacity=".55"/>
<circle cx="170" cy="386" r="1.4" fill="#ffcf7a" opacity=".4"/>
<ellipse class="glowpulse" cx="156" cy="440" rx="132" ry="100" fill="url(#fireglow)"/>
<ellipse cx="150" cy="500" rx="140" ry="58" fill="url(#fireglow)" opacity=".7"/>
<rect x="20" y="228" width="292" height="20" rx="4" fill="url(#wood2)"/>
<rect x="20" y="248" width="292" height="7" fill="#1c120c"/>
<rect x="46" y="255" width="16" height="26" fill="#4a3322"/>
<rect x="270" y="255" width="16" height="26" fill="#4a3322"/>

<!-- matches on mantel -->
${has("matches") ? "" : `
<g transform="translate(232,196) rotate(-6)">
  <rect x="0" y="6" width="34" height="19" rx="2" fill="#a83f2b"/>
  <rect x="0" y="6" width="34" height="7" rx="2" fill="#c95c45"/>
  <path d="M7 6 v-7 M15 6 v-8 M23 6 v-6" stroke="#e9dbbb" stroke-width="2.4" stroke-linecap="round"/>
  <circle cx="7" cy="-1.5" r="2" fill="#6f2418"/><circle cx="15" cy="-2.5" r="2" fill="#6f2418"/><circle cx="23" cy="0" r="2" fill="#6f2418"/>
</g>`}

<!-- poker -->
${has("poker") ? "" : `
<g transform="translate(310,344)"><g class="sway">
  <path d="M6 0 L2 150" stroke="#8d979d" stroke-width="4" stroke-linecap="round"/>
  <path d="M6 0 q10 -4 12 8" stroke="#8d979d" stroke-width="4" fill="none" stroke-linecap="round"/>
  <rect x="-8" y="146" width="22" height="10" rx="4" fill="#4a3322"/>
</g></g>`}

<!-- window -->
<rect x="332" y="52" width="248" height="184" rx="6" fill="url(#wood2)"/>
<rect x="344" y="64" width="224" height="160" rx="3" fill="url(#glass)"/>
<g clip-path="url(#wclip)">
  <ellipse cx="430" cy="120" rx="70" ry="34" fill="#173244" opacity=".7"/>
  <path d="M352 190 q40 -16 80 -4 q40 12 80 -6 q30 -12 56 -2 v44 l-216 0 z" fill="#0c2029"/>
  <g fill="#050c11">
    <path d="M462 178 h32 l-6 7 h-20 z"/>
    <path d="M472 178 v-24 l11 24 z"/>
    <path d="M487 178 v-17 l7 17 z"/>
  </g>
  <path d="M556 184 h12 l-3 5 h-7 z" fill="#040b0f" opacity=".85"/>
  ${rainLines(344, 56, 224, 170, 16, 7)}
</g>
<rect x="344" y="64" width="224" height="160" rx="3" fill="none" stroke="#0b1419" stroke-width="2"/>
<rect x="452" y="64" width="7" height="160" fill="#3a2a20"/>
<rect x="344" y="140" width="224" height="7" fill="#3a2a20"/>

<!-- desk -->
<rect x="348" y="400" width="300" height="18" rx="4" fill="#6b4a30"/>
<rect x="348" y="418" width="300" height="8" fill="#3a2719"/>
<rect x="360" y="426" width="16" height="86" fill="#4a3322"/>
<rect x="618" y="426" width="16" height="86" fill="#4a3322"/>
<rect x="380" y="430" width="220" height="40" rx="4" fill="#4a3322" stroke="#2a1b11" stroke-width="2"/>
<circle cx="490" cy="450" r="4" fill="#2a1b11"/>

<!-- note -->
<g transform="translate(506,368) rotate(4)">
  <rect width="86" height="40" rx="2" fill="#e6dcc0" opacity=".92"/>
  <path d="M8 12 h70 M8 20 h60 M8 28 h66" stroke="#9c8f74" stroke-width="1.6"/>
</g>

<!-- candle -->
${has("candle") ? "" : `
<g transform="translate(404,364)">
  <ellipse cx="14" cy="40" rx="16" ry="5" fill="#7a5c38"/>
  <rect x="10" y="34" width="8" height="8" fill="#8a6a42"/>
  <rect x="8" y="8" width="12" height="28" rx="2" fill="#efe2c2"/>
  <rect x="8" y="8" width="5" height="28" fill="#fffaea" opacity=".6"/>
  <path d="M14 8 v-4" stroke="#3a2f22" stroke-width="1.6"/>
  ${candleLit ? flameShape(14, 4, 0.55, "") : ""}
</g>`}
${warm}

<!-- chair -->
<g transform="translate(590,330)">
  <rect x="0" y="0" width="10" height="98" fill="#4a3322"/>
  <rect x="46" y="0" width="10" height="98" fill="#4a3322"/>
  <rect x="0" y="8" width="56" height="8" fill="#5a3f2b"/>
  <rect x="0" y="30" width="56" height="8" fill="#5a3f2b"/>
  <rect x="-4" y="96" width="64" height="10" rx="3" fill="#6b4a30"/>
</g>

<!-- broom -->
${has("broom") ? "" : `
<g transform="translate(646,296)"><g class="sway">
  <path d="M4 0 L22 176" stroke="#8a6440" stroke-width="7" stroke-linecap="round"/>
  <path d="M14 172 L6 212 L38 212 Z" fill="#c2a06a"/>
  <path d="M12 186 L34 186 M10 200 L36 200" stroke="#8a6a42" stroke-width="1.4"/>
  <rect x="13" y="168" width="14" height="7" rx="2" fill="#6b4a2e"/>
</g></g>`}

<!-- stair door -->
<path d="M700 500 V210 q0 -78 55 -78 q55 0 55 78 V500 Z" fill="#241a13" stroke="#0b0806" stroke-width="3"/>
${planks}
<path d="M700 500 V210 q0 -78 55 -78 q55 0 55 78 V500 Z" fill="none" stroke="#3a2a1e" stroke-width="5"/>
<rect x="703" y="256" width="104" height="12" fill="#1b1b1e"/>
<rect x="703" y="404" width="104" height="12" fill="#1b1b1e"/>
${stairsOpen ? `
  <path d="M706 496 V214 q0 -70 49 -70 q49 0 49 70 V496 Z" fill="#05090c"/>
  <path d="M712 490 L790 216" stroke="#1b2b33" stroke-width="3"/>
  <path d="M716 470 L800 300" stroke="#2a3d46" stroke-width="1.6" opacity=".7"/>
  ${[0,1,2,3].map(i => `<rect x="${716 + i * 4}" y="${452 - i * 34}" width="${70 - i * 4}" height="6" fill="#2c3a42" opacity="${0.9 - i * 0.15}"/>`).join("")}
  <ellipse cx="756" cy="230" rx="26" ry="18" fill="#7fa7b8" opacity=".12"/>
` : `
  <rect x="760" y="292" width="26" height="9" rx="3" fill="#1b1b1e"/>
  <rect x="754" y="296" width="10" height="16" rx="3" fill="#3c3f45"/>
  <circle cx="759" cy="304" r="2.4" fill="#0a0d0f"/>
  <path d="M706 500 V214" stroke="#070a0c" stroke-width="3"/>
`}
<rect x="696" y="192" width="118" height="10" rx="3" fill="#3a2a1e" opacity=".7"/>

<!-- storeroom door (open) -->
<path d="M846 500 V206 q0 -72 62 -72 q62 0 62 72 V500 Z" fill="#0a1015"/>
<path d="M846 500 V206 q0 -72 62 -72 q62 0 62 72 V500 Z" fill="none" stroke="#3a2a1e" stroke-width="6"/>
<path d="M900 500 V212 q0 -66 44 -66 q8 0 14 3 V500 Z" fill="#2b1f16"/>
<rect x="916" y="300" width="8" height="26" rx="3" fill="#1b1b1e"/>
<rect x="852" y="214" width="10" height="286" fill="#2b1f16" opacity=".8"/>

<!-- cat -->
<g transform="translate(262,458) scale(1.32)">
  <ellipse cx="0" cy="2" rx="27" ry="6" fill="#000" opacity=".4"/>
  <path d="M-18 2 q-4 -32 18 -32 q22 0 18 32 z" fill="#0d1418"/>
  <path d="M14 0 q24 6 20 -22" stroke="#0d1418" stroke-width="9" fill="none" stroke-linecap="round"/>
  <circle cx="0" cy="-34" r="15" fill="#0d1418"/>
  <path d="M-14 -42 l-4 -13 l12 7 z" fill="#0d1418"/>
  <path d="M14 -42 l4 -13 l-12 7 z" fill="#0d1418"/>
  <path d="M-11 -36 q3 -3 6 0" stroke="#ffc46b" stroke-width="2.6" fill="none" stroke-linecap="round"/>
  <path d="M5 -36 q3 -3 6 0" stroke="#ffc46b" stroke-width="2.6" fill="none" stroke-linecap="round"/>
  <ellipse cx="0" cy="-29" rx="2.2" ry="1.7" fill="#c78d4f"/>
  <path d="M-17 -8 q-4 -6 -2 -12" stroke="#ff9a3c" stroke-width="1.8" fill="none" opacity=".35"/>
  <path d="M-18 -6 q-12 -2 -14 4 M18 -6 q12 -2 14 4" stroke="#3b4952" stroke-width="1" opacity=".7"/>
</g>

<rect y="470" width="1000" height="2" fill="#05090c" opacity=".7"/>
<rect width="1000" height="600" fill="url(#vigc)" opacity="0"/>
</svg>`;
}
