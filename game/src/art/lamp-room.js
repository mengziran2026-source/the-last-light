// The lamp room, painted: the great lens, its burner, its clockwork, the shutter lever.
import { flag } from "../store.js";
import { flameShape, rainLines } from "./primitives.js";

export function paintLampRoom() {
  const lit = flag("lampLit");
  const clean = flag("lensClean");
  const running = flag("won");
  const beamOp = lit && clean ? (running ? 1 : 0.0) : 0;

  const lensGlass = clean
    ? `<ellipse cx="500" cy="286" rx="104" ry="96" fill="#bfe0ee" opacity=".18"/>`
    : `<ellipse cx="500" cy="286" rx="104" ry="96" fill="#6d6a55" opacity=".38"/>`;

  let prisms = "";
  for (let i = 0; i < 7; i++) {
    const y = 214 + i * 24;
    const w = 96 - Math.abs(i - 3) * 12;
    prisms += `<ellipse cx="500" cy="${y}" rx="${w}" ry="11" fill="none" stroke="${clean ? "#dff3fb" : "#a89a72"}" stroke-width="1.8" opacity="${clean ? 0.34 : 0.2}"/>`;
  }

  return `
<svg viewBox="0 0 1000 600" class="scene-svg" preserveAspectRatio="xMidYMid slice">
<defs>
  <linearGradient id="lwall" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0" stop-color="#1a2932"/><stop offset="1" stop-color="#0c151b"/>
  </linearGradient>
  <linearGradient id="lglass" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0" stop-color="#0a1a26"/><stop offset="1" stop-color="#1d3c4c"/>
  </linearGradient>
  <linearGradient id="brass" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0" stop-color="#d9b45a"/><stop offset=".5" stop-color="#9a7a2c"/><stop offset="1" stop-color="#5e4a18"/>
  </linearGradient>
  <radialGradient id="lampglow"><stop offset="0" stop-color="#ffd68a" stop-opacity=".75"/><stop offset=".4" stop-color="#ffa63c" stop-opacity=".22"/><stop offset="1" stop-color="#ffa63c" stop-opacity="0"/></radialGradient>
  <linearGradient id="beamg" x1="0" y1="0" x2="1" y2="0">
    <stop offset="0" stop-color="#ffe3a8" stop-opacity=".5"/><stop offset=".55" stop-color="#ffcf7a" stop-opacity=".12"/><stop offset="1" stop-color="#ffcf7a" stop-opacity="0"/>
  </linearGradient>
  <linearGradient id="beamg2" x1="1" y1="0" x2="0" y2="0">
    <stop offset="0" stop-color="#ffe3a8" stop-opacity=".5"/><stop offset=".55" stop-color="#ffcf7a" stop-opacity=".12"/><stop offset="1" stop-color="#ffcf7a" stop-opacity="0"/>
  </linearGradient>
  <clipPath id="lw1"><rect x="46" y="96" width="128" height="196" rx="4"/></clipPath>
  <clipPath id="lw2"><rect x="826" y="96" width="128" height="196" rx="4"/></clipPath>
</defs>

<rect width="1000" height="600" fill="#070c10"/>
<rect width="1000" height="520" fill="url(#lwall)"/>

<!-- octagon walls -->
<path d="M0 0 h1000 v520 h-1000 z" fill="none"/>
<path d="M0 60 L180 0 M1000 60 L820 0" stroke="#2b3a42" stroke-width="10"/>
<path d="M0 60 L180 0 M1000 60 L820 0" stroke="#101a20" stroke-width="3"/>

<!-- windows -->
<g>
  <rect x="34" y="84" width="152" height="220" rx="6" fill="#3a2f22"/>
  <rect x="46" y="96" width="128" height="196" rx="4" fill="url(#lglass)"/>
  <g clip-path="url(#lw1)">${rainLines(46, 88, 128, 200, 12, 33)}</g>
  <rect x="46" y="96" width="128" height="196" rx="4" fill="none" stroke="#0b141a" stroke-width="2"/>
  <rect x="106" y="96" width="6" height="196" fill="#3a2f22"/>
  <rect x="46" y="186" width="128" height="6" fill="#3a2f22"/>

  <rect x="814" y="84" width="152" height="220" rx="6" fill="#3a2f22"/>
  <rect x="826" y="96" width="128" height="196" rx="4" fill="url(#lglass)"/>
  <g clip-path="url(#lw2)">${rainLines(826, 88, 128, 200, 12, 51)}</g>
  <rect x="826" y="96" width="128" height="196" rx="4" fill="none" stroke="#0b141a" stroke-width="2"/>
  <rect x="886" y="96" width="6" height="196" fill="#3a2f22"/>
  <rect x="826" y="186" width="128" height="6" fill="#3a2f22"/>
</g>

<!-- floor -->
<rect y="486" width="1000" height="114" fill="#1a1410"/>
${[0,1,2,3].map(i => `<line x1="0" y1="${500 + i * 28}" x2="1000" y2="${500 + i * 28}" stroke="#0b0806" stroke-width="1.4" opacity=".7"/>`).join("")}

<!-- the lamp, lifted clear of the caption -->
<g transform="translate(0,-40)">
<!-- pedestal -->
<path d="M424 486 h152 l-16 -40 h-120 z" fill="#2b2622" stroke="#100d0b" stroke-width="2"/>
<rect x="452" y="428" width="96" height="22" fill="url(#brass)" opacity=".8"/>

<!-- lamp frame -->
<g>
  <rect x="382" y="196" width="14" height="240" fill="url(#brass)"/>
  <rect x="604" y="196" width="14" height="240" fill="url(#brass)"/>
  <path d="M382 196 q118 -34 236 0" stroke="url(#brass)" stroke-width="10" fill="none"/>
  <path d="M382 436 q118 26 236 0" stroke="url(#brass)" stroke-width="10" fill="none"/>
  ${lensGlass}
  ${prisms}
  <path d="M448 196 v180 M552 196 v180" stroke="#c9a94f" stroke-width="2.2" opacity=".5"/>
  <ellipse cx="500" cy="196" rx="112" ry="16" fill="#c9a94f" opacity=".5"/>
  <ellipse cx="500" cy="286" rx="104" ry="96" fill="none" stroke="#c9a94f" stroke-width="1.6" opacity=".45"/>
  ${lit ? `<ellipse class="glowpulse" cx="500" cy="380" rx="230" ry="180" fill="url(#lampglow)"/>` : ""}
</g>

<!-- burner -->
<g transform="translate(500,404)">
  <ellipse cx="0" cy="14" rx="42" ry="12" fill="#3a3226"/>
  <rect x="-42" y="-2" width="84" height="18" rx="6" fill="url(#brass)"/>
  <rect x="-12" y="-16" width="24" height="16" rx="3" fill="#5a4c30"/>
  ${flag("wickSet") ? `<path d="M0 -16 v-10" stroke="#e8dcc0" stroke-width="4" stroke-linecap="round"/>` : `<path d="M0 -16 v-3" stroke="#3a2e1e" stroke-width="4" stroke-linecap="round"/>`}
  ${lit ? `<g transform="translate(0,-26)">${flameShape(0, 0, 0.9, "")}</g>` : ""}
</g>

<!-- reservoir -->
<g transform="translate(500,440)">
  <rect x="-58" y="-4" width="116" height="34" rx="8" fill="#3c4a3a" stroke="#1d241b" stroke-width="2"/>
  <rect x="-50" y="4" width="100" height="18" rx="4" fill="${flag("lampOil") ? "#8a7a3c" : "#20281e"}"/>
  <rect x="-6" y="-14" width="12" height="12" fill="#5a6a52"/>
  ${[0,1,2,3].map(i => `<circle cx="${-44 + i * 28}" cy="13" r="2.2" fill="#c9b06a" opacity=".7"/>`).join("")}
</g>

<!-- clockwork -->
<g transform="translate(660,438)">
  <rect x="-14" y="-34" width="96" height="70" rx="6" fill="#2a2620" stroke="#14110d" stroke-width="2"/>
  <g>${[0,1,2].map(i => {
    const cx = 6 + i * 26, cy = i % 2 ? -12 : 6, r = i === 1 ? 15 : 11;
    return `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${flag("clockOil") ? "#c9a94f" : "#6b6250"}" stroke-width="${i===1?4:3}"/>
      ${Array.from({length: 8}, (_, k) => {
        const a = (k / 8) * Math.PI * 2;
        return `<line x1="${cx + Math.cos(a) * (r - 4)}" y1="${cy + Math.sin(a) * (r - 4)}" x2="${cx + Math.cos(a) * (r + 4)}" y2="${cy + Math.sin(a) * (r + 4)}" stroke="${flag("clockOil") ? "#c9a94f" : "#6b6250"}" stroke-width="2"/>`;
      }).join("")}`;
  }).join("")}</g>
  <rect x="-10" y="34" width="88" height="14" fill="#1e1a16" stroke="#12100c" stroke-width="1.5"/>
  <rect x="-76" y="2" width="66" height="11" rx="3" fill="url(#brass)" opacity=".65"/>
  <path d="M34 -34 v-16" stroke="#6b6250" stroke-width="5"/>
</g>

<!-- lever -->
<g transform="translate(300,360)">
  <rect x="-42" y="92" width="84" height="36" rx="4" fill="#26221c" stroke="#110f0c" stroke-width="2"/>
  <rect x="-9" y="38" width="18" height="56" fill="#3a352c"/>
  <rect x="-28" y="30" width="56" height="12" rx="3" fill="#4a4438" stroke="#211e18" stroke-width="1.5"/>
  <circle cx="0" cy="46" r="7" fill="#6b6558" stroke="#2a251e" stroke-width="1.5"/>
  <g ${running ? 'transform="rotate(30 0 46)"' : ""}>
    <path d="M0 46 L0 -6" stroke="#8d979d" stroke-width="9" stroke-linecap="round"/>
    <circle cx="0" cy="-13" r="11" fill="#b4462f" stroke="#7a2c1e" stroke-width="2"/>
  </g>
</g>

</g>

<!-- floor hatch down -->
<g>
  <rect x="42" y="480" width="132" height="54" rx="3" fill="#05090c"/>
  <path d="M42 480 h132 l-10 -14 h-112 z" fill="#3a2a1e"/>
  <path d="M52 492 h112 M52 506 h112 M52 520 h112" stroke="#1b2b33" stroke-width="2"/>
  <path d="M56 480 v54 M104 480 v54" stroke="#16262d" stroke-width="2"/>
</g>

${running ? `
<g class="beam" opacity="${beamOp}">
  <path d="M500 330 L1050 150 L1050 510 Z" fill="url(#beamg)"/>
  <path d="M500 330 L-50 150 L-50 510 Z" fill="url(#beamg2)"/>
  <ellipse cx="500" cy="330" rx="60" ry="60" fill="#ffe9b0" opacity=".5"/>
</g>` : ""}

${lit && clean ? `<rect width="1000" height="600" fill="#ffb765" opacity=".18"/>` : ""}
<rect width="1000" height="600" fill="#04080b" opacity="${lit ? 0.06 : 0.3}"/>
</svg>`;
}
