/* Original pastel scenes for each quest. One illustration per real place. */
function stage(id, top, bottom, inner) {
  const petals = [0, 1, 2, 3, 4].map((i) =>
    `<circle class="scene-petal" cx="${90 + i * 180}" cy="${24 + (i % 2) * 16}" r="3.2" fill="${i % 2 ? "#f4b7c8" : "#f6e2a8"}" style="animation-delay:${i * 1.6}s"/>`
  ).join("");
  return `<svg class="stage" viewBox="0 0 960 540" preserveAspectRatio="xMidYMin meet" role="img" aria-label="${id}">
    <defs><linearGradient id="sky-${id}" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="${top}"/><stop offset="100%" stop-color="${bottom}"/>
    </linearGradient></defs>
    <rect width="960" height="540" fill="url(#sky-${id})"/>
    <ellipse cx="760" cy="36" rx="120" ry="46" fill="#ffe7ae" opacity=".35"/>
    <g class="far-hill"><ellipse cx="180" cy="500" rx="260" ry="70" fill="#fff" opacity=".28"/><ellipse cx="720" cy="510" rx="300" ry="80" fill="#fff6ea" opacity=".35"/></g>
    <g class="mid-hill"><ellipse cx="300" cy="430" rx="180" ry="36" fill="#f7e7c8" opacity=".55"/><ellipse cx="680" cy="440" rx="160" ry="30" fill="#e7f0d8" opacity=".5"/></g>
    ${cloud(150, 64, 1.05)} ${cloud(520, 78, 0.9)}
    ${inner}
    ${petals}
  </svg>`;
}

function heroWear() {
  const w = state.wear || "";
  if (w === "hat") return `<ellipse cx="80" cy="34" rx="52" ry="14" fill="#f28aaa"/><rect x="40" y="30" width="80" height="12" rx="4" fill="#e07a96"/>`;
  if (w === "santa") return `<path d="M40 36 L80 4 L120 36 Z" fill="#e15b5b"/><circle cx="122" cy="36" r="8" fill="#fff"/><rect x="38" y="34" width="84" height="10" rx="4" fill="#fff"/>`;
  if (w === "scarf") return `<path d="M36 118 h88 q8 22 -18 30 h-24 q-6 -8 0 -16z" fill="#e07a4a"/>`;
  if (w === "umbrella") return `<path d="M150 10 q-46 22 -54 46 h108 q-8 -24 -54 -46z" fill="#f4b7c8" stroke="#e07a96"/><line x1="150" y1="56" x2="150" y2="150" stroke="#5c4652" stroke-width="3"/>`;
  if (w === "pack") return `<rect x="6" y="96" width="30" height="40" rx="8" fill="#7eb6d4"/>`;
  if (w === "happi") return `<path d="M30 100 h100 l8 50 H22z" fill="#e15b5b" opacity=".85"/>`;
  if (w === "hanten") return `<path d="M28 96 h104 l10 58 H20z" fill="#3d5a80"/><path d="M48 112 h64" stroke="#f0c36a" stroke-width="4"/>`;
  return "";
}
function hero(x, foot, scale) {
  const s = (scale || 1) * 0.55;
  const raw = characterSvg(state.characterId) || "";
  const inner = raw.replace(/^<svg[^>]*>/, "").replace(/<\/svg>\s*$/, "");
  const y = foot - 148 * s;
  return `<g transform="translate(${x},${y}) scale(${s})"><g class="hero-bob">${inner}${heroWear()}</g></g>`;
}

function cloud(x, y, s) {
  return `<g class="cloud" transform="translate(${x},${y}) scale(${s || 1})" opacity=".9">
    <ellipse cx="0" cy="8" rx="28" ry="14" fill="#fff"/>
    <ellipse cx="22" cy="10" rx="20" ry="12" fill="#fff"/>
    <ellipse cx="-16" cy="12" rx="16" ry="10" fill="#fff"/>
  </g>`;
}

function person(x, y, shirt, delay) {
  return `<g class="crowd" style="animation-delay:${delay}s">
    <rect x="${x - 11}" y="${y}" width="22" height="26" rx="9" fill="${shirt}"/>
    <circle cx="${x}" cy="${y - 10}" r="10" fill="#ffe3cf"/>
    <circle class="eye" cx="${x - 3}" cy="${y - 11}" r="1.3" fill="#5c4652"/>
    <circle class="eye" cx="${x + 3}" cy="${y - 11}" r="1.3" fill="#5c4652"/>
  </g>`;
}

function lantern(x, y, color, delay) {
  return `<g class="sway" style="animation-delay:${delay || 0}s">
    <line x1="${x}" y1="${y - 36}" x2="${x}" y2="${y}" stroke="#8a5a4a" stroke-width="2"/>
    <rect x="${x - 12}" y="${y}" width="24" height="32" rx="10" fill="${color}"/>
    <rect x="${x - 7}" y="${y + 8}" width="14" height="12" rx="4" fill="#fff6d0"/>
    <path d="M${x - 8} ${y + 32} h16 l-3 6 h-10z" fill="#c4844a"/>
  </g>`;
}

function tree(x, y, s, leaf) {
  return `<g transform="translate(${x},${y}) scale(${s || 1})">
    <rect x="-6" y="10" width="12" height="36" rx="4" fill="#c4844a"/>
    <circle class="leaf" cx="0" cy="0" r="26" fill="${leaf || "#8ed4a8"}"/>
    <circle cx="-14" cy="8" r="16" fill="${leaf || "#8ed4a8"}"/>
    <circle cx="16" cy="6" r="14" fill="${leaf || "#7dbe6a"}"/>
  </g>`;
}

function kitty(x, y, s, color) {
  return `<g transform="translate(${x},${y}) scale(${s || 1})">
    <ellipse cx="0" cy="16" rx="18" ry="12" fill="${color}" stroke="#e7d0c8" stroke-width="2"/>
    <path d="M14 8c10 2 14 10 8 14" fill="${color}" stroke="#e7d0c8" stroke-width="2"/>
    <circle cx="0" cy="0" r="13" fill="${color}" stroke="#e7d0c8" stroke-width="2"/>
    <path d="M-11 -2 L-8 -16 L-2 -4" fill="${color}" stroke="#e7d0c8" stroke-width="2"/>
    <path d="M11 -2 L8 -16 L2 -4" fill="${color}" stroke="#e7d0c8" stroke-width="2"/>
    <circle class="eye" cx="-4" cy="1" r="1.7" fill="#5c4652"/>
    <circle class="eye" cx="4" cy="1" r="1.7" fill="#5c4652"/>
    <path d="M-2 6 h4" stroke="#c46a4a" stroke-width="1.2" stroke-linecap="round"/>
  </g>`;
}

function steam(x, y, delay) {
  return `<g class="steam" style="animation-delay:${delay || 0}s">
    <ellipse cx="${x}" cy="${y}" rx="10" ry="6" fill="#fff" opacity=".75"/>
    <ellipse cx="${x + 8}" cy="${y - 16}" rx="7" ry="5" fill="#fff" opacity=".55"/>
  </g>`;
}

function sign(text) {
  const w = Math.max(148, text.length * 22 + 36);
  return `<g>
    <rect x="28" y="18" width="${w}" height="40" rx="20" fill="#fff" opacity=".92"/>
    <text x="46" y="45" fill="#5c4652" font-size="20" font-family="Zen Maru Gothic, sans-serif">${text}</text>
  </g>`;
}

const SCENE_BUILDERS = {
  scramble() {
    const crowd = [
      [250, 430, "#ffb7c8", 0], [300, 448, "#b7ead4", 0.2], [360, 424, "#ffe7ae", 0.4],
      [430, 450, "#d5ecff", 0.1], [500, 430, "#f0c36a", 0.3], [560, 448, "#e4d4ff", 0.5],
      [620, 426, "#ffd0b0", 0], [680, 446, "#ff8fb8", 0.25]
    ].map(([x, y, c, d]) => person(x, y, c, d)).join("");
    return stage("scramble", "#ffd6ea", "#d9ecff", `
      ${cloud(140, 70, 1)} ${cloud(640, 90, 1.2)}
      <rect x="40" y="150" width="150" height="250" rx="16" fill="#fff"/>
      <rect x="60" y="170" width="110" height="70" rx="8" fill="#d5ecff"/>
      <rect x="760" y="120" width="160" height="280" rx="70" fill="#ffb7c8"/>
      <rect x="785" y="150" width="110" height="50" rx="10" fill="#fff" opacity=".7"/>
      <rect x="0" y="390" width="960" height="150" fill="#d7dde6"/>
      ${[0, 1, 2, 3, 4, 5, 6, 7].map((i) => `<rect x="${80 + i * 100}" y="400" width="46" height="120" rx="6" fill="#fff" opacity=".92"/>`).join("")}
      <g>
        <rect class="signal-red" x="700" y="250" width="22" height="22" rx="11" fill="#e15b5b"/>
        <rect class="signal-green" x="700" y="278" width="22" height="22" rx="11" fill="#9ad7b0" opacity=".35"/>
      </g>
      ${crowd}
      ${hero(150, 500, 1)}
      ${sign("スクランブル")}`);
  },
  onigiri() {
    const balls = ["#fff6e8", "#ffb7c8", "#c9f0df", "#ffe7ae", "#fff6e8", "#ffd0b0"];
    return stage("onigiri", "#fff6ea", "#ffe3ef", `
      <rect x="0" y="300" width="960" height="240" fill="#f3e2d4"/>
      <rect x="70" y="70" width="820" height="300" rx="24" fill="#fff"/>
      <rect x="70" y="70" width="820" height="54" rx="24" fill="#ffb7c8"/>
      <text x="96" y="106" fill="#5c4652" font-size="26" font-family="Zen Maru Gothic, sans-serif">コンビニ</text>
      <rect x="620" y="78" width="70" height="46" rx="4" fill="#d5ecff" stroke="#fff" stroke-width="3"/>
      <rect x="700" y="78" width="70" height="46" rx="4" fill="#d5ecff" stroke="#fff" stroke-width="3"/>
      <text x="630" y="106" fill="#5c4652" font-size="12">ピンポン</text>
      <ellipse cx="250" cy="210" rx="28" ry="10" fill="#c45c4a"/>
      <rect x="230" y="188" width="40" height="16" rx="4" fill="#e7c48a"/>
      <text x="214" y="184" fill="#8a4d64" font-size="12">おでん</text>
      <rect x="120" y="160" width="430" height="200" rx="16" fill="#fff8f2" stroke="#f0d8cc"/>
      ${balls.map((c, i) => {
        const cx = 160 + (i % 3) * 120;
        const cy = 250 + Math.floor(i / 3) * 70;
        return `<path d="M${cx} ${cy} l16 -34 h-32 z" fill="${c}" stroke="#e7c9a8" stroke-width="2"/>`;
      }).join("")}
      <rect x="600" y="180" width="220" height="220" rx="20" fill="#d5ecff" opacity=".85"/>
      <rect x="640" y="300" width="140" height="100" rx="10" fill="#b7ead4"/>
      ${hero(700, 470, 1.05)}
      ${sign("おにぎり")}`);
  },
  station() {
    return stage("station", "#d5ecff", "#fff6ea", `
      <rect x="0" y="250" width="960" height="40" fill="#c9d4e0"/>
      <rect x="0" y="360" width="960" height="180" fill="#e7e2da"/>
      <rect x="0" y="348" width="960" height="14" fill="#f0c36a"/>
      <g class="train">
        <rect x="40" y="180" width="520" height="110" rx="18" fill="#fff"/>
        <rect x="60" y="198" width="70" height="46" rx="8" fill="#d5ecff"/>
        <rect x="150" y="198" width="70" height="46" rx="8" fill="#d5ecff"/>
        <rect x="240" y="198" width="70" height="46" rx="8" fill="#d5ecff"/>
        <rect x="330" y="198" width="70" height="46" rx="8" fill="#d5ecff"/>
        <rect x="420" y="198" width="70" height="46" rx="8" fill="#ffd6ea"/>
        <circle cx="120" cy="292" r="10" fill="#5c4652"/>
        <circle cx="420" cy="292" r="10" fill="#5c4652"/>
      </g>
      <rect x="700" y="150" width="18" height="220" fill="#e7c9bf"/>
      <rect x="718" y="190" width="180" height="120" rx="12" fill="#fff" opacity=".8"/>
      ${hero(760, 500, 0.95)}
      ${sign("駅")}`);
  },
  vending() {
    return stage("vending", "#2a2440", "#ffb7c8", `
      <circle class="twinkle" cx="120" cy="60" r="3" fill="#fff"/>
      <circle class="twinkle" cx="200" cy="90" r="2" fill="#fff" style="animation-delay:.4s"/>
      <circle class="twinkle" cx="80" cy="120" r="2" fill="#fff" style="animation-delay:.8s"/>
      <rect x="0" y="400" width="960" height="140" fill="#3d3558"/>
      <rect x="300" y="120" width="200" height="300" rx="18" fill="#fff"/>
      <rect x="318" y="140" width="164" height="150" rx="10" fill="#d5ecff"/>
      <circle cx="360" cy="180" r="16" fill="#ff8b8b"/>
      <circle cx="400" cy="180" r="16" fill="#ffe7ae"/>
      <circle cx="440" cy="180" r="16" fill="#b7ead4"/>
      <circle cx="360" cy="230" r="16" fill="#e4d4ff"/>
      <circle cx="400" cy="230" r="16" fill="#ffb7c8"/>
      <circle cx="440" cy="230" r="16" fill="#c9e7ff"/>
      <rect x="350" y="310" width="100" height="36" rx="8" fill="#5c4652"/>
      <rect class="bobble" x="470" y="360" width="28" height="40" rx="6" fill="#ff8b8b"/>
      ${hero(620, 500, 1)}
      ${sign("自販機")}`);
  },
  ramen() {
    return stage("ramen", "#fff1dc", "#ffd6c0", `
      <rect x="0" y="0" width="960" height="70" fill="#e15b5b"/>
      <text x="70" y="46" fill="#fff" font-size="24" font-family="Zen Maru Gothic, sans-serif">一蘭</text>
      <rect x="80" y="250" width="520" height="40" rx="8" fill="#c4844a"/>
      <rect x="100" y="290" width="40" height="90" fill="#e7c9bf"/>
      <rect x="520" y="290" width="40" height="90" fill="#e7c9bf"/>
      <ellipse cx="320" cy="250" rx="110" ry="36" fill="#fff"/>
      <ellipse cx="320" cy="244" rx="90" ry="26" fill="#f0a050"/>
      ${steam(300, 200, 0)} ${steam(340, 190, 0.6)} ${steam(280, 210, 1)}
      <rect x="620" y="120" width="250" height="280" rx="16" fill="#fff6ea"/>
      ${hero(680, 490, 1)}
      ${sign("ラーメン")}`);
  },
  park() {
    return stage("park", "#d9f3ff", "#e7f8ef", `
      ${cloud(180, 70, 1.1)} ${cloud(700, 80, 0.9)}
      <ellipse cx="480" cy="470" rx="520" ry="160" fill="#b7ead4"/>
      <ellipse cx="300" cy="430" rx="180" ry="40" fill="#8ed4a8"/>
      ${tree(120, 250, 1.3, "#7dbe6a")} ${tree(820, 230, 1.5, "#6fbf8a")} ${tree(700, 280, 0.8, "#9adf9a")}
      <ellipse cx="430" cy="400" rx="70" ry="18" fill="#ffb7c8"/>
      <circle cx="400" cy="390" r="10" fill="#fff6e8"/>
      <circle cx="450" cy="392" r="8" fill="#ffe7ae"/>
      ${hero(500, 470, 1)}
      ${sign("代々木公園")}`);
  },
  shrine() {
    return stage("shrine", "#e7f6ef", "#d5ecff", `
      ${tree(80, 180, 1.6, "#2f6b4f")} ${tree(860, 170, 1.7, "#245c43")}
      <rect x="250" y="150" width="460" height="28" rx="6" fill="#e15b5b"/>
      <rect x="280" y="178" width="24" height="150" fill="#e15b5b"/>
      <rect x="656" y="178" width="24" height="150" fill="#e15b5b"/>
      <rect x="300" y="210" width="360" height="14" fill="#e15b5b"/>
      <rect x="360" y="250" width="240" height="120" rx="8" fill="#fff"/>
      <path d="M340 250 l140 -50 140 50" fill="#5c4652"/>
      <rect x="430" y="300" width="100" height="70" fill="#f3e2d4"/>
      <rect x="0" y="400" width="960" height="140" fill="#e7e0d4"/>
      ${hero(160, 500, 1)}
      ${sign("明治神宮")}`);
  },
  tower() {
    return stage("tower", "#ff8fb3", "#ffe7ae", `
      <circle cx="760" cy="120" r="46" fill="#fff3c4"/>
      ${[0, 1, 2, 3, 4].map((i) => `<circle class="twinkle" cx="${80 + i * 50}" cy="${40 + (i % 2) * 20}" r="2.5" fill="#fff" style="animation-delay:${i * 0.3}s"/>`).join("")}
      <rect x="0" y="430" width="960" height="110" fill="#6b4a5a"/>
      <g>
        <polygon points="470,40 520,430 420,430" fill="#f28a4a"/>
        <polygon points="455,180 485,180 490,210 450,210" fill="#fff6e8"/>
        <polygon points="448,250 492,250 500,290 440,290" fill="#fff6e8" opacity=".8"/>
        <rect x="430" y="400" width="100" height="40" fill="#e07a28"/>
      </g>
      ${hero(180, 500, 1.05)}
      ${sign("東京タワー")}`);
  },
  nonbei() {
    return stage("nonbei", "#3a2a38", "#ffb7c8", `
      <rect x="0" y="0" width="180" height="540" fill="#4a3040"/>
      <rect x="780" y="0" width="180" height="540" fill="#4a3040"/>
      <rect x="180" y="360" width="600" height="180" fill="#5c4652"/>
      ${lantern(260, 80, "#e15b5b", 0)} ${lantern(480, 60, "#f0c36a", 0.4)} ${lantern(680, 90, "#e15b5b", 0.2)}
      <rect x="230" y="250" width="160" height="90" rx="8" fill="#c4844a"/>
      <rect x="520" y="260" width="180" height="80" rx="8" fill="#a56a3d"/>
      <rect x="250" y="230" width="120" height="16" fill="#fff6e8"/>
      ${hero(360, 500, 1)}
      ${sign("のんべい横丁")}`);
  },
  lion() {
    return stage("lion", "#4a3a38", "#c9a48a", `
      <rect x="0" y="360" width="960" height="180" fill="#6b4636"/>
      <rect x="80" y="80" width="360" height="260" rx="12" fill="#3d2e2a"/>
      <circle cx="200" cy="180" r="50" fill="#2a201c"/>
      <circle cx="200" cy="180" r="18" fill="#5c4652"/>
      <text class="twinkle" x="300" y="160" fill="#ffe7ae" font-size="28">♪</text>
      <text class="twinkle" x="340" y="120" fill="#fff" font-size="20" style="animation-delay:.5s">♪</text>
      <rect x="520" y="250" width="140" height="16" rx="6" fill="#c4844a"/>
      <rect x="560" y="180" width="50" height="70" rx="8" fill="#fff"/>
      <ellipse cx="585" cy="176" rx="28" ry="10" fill="#fff"/>
      <ellipse cx="585" cy="170" rx="18" ry="8" fill="#6b3a2a"/>
      ${steam(585, 150, 0.2)}
      ${hero(720, 500, 0.95)}
      ${sign("名曲喫茶")}`);
  },
  sento() {
    return stage("sento", "#d5ecff", "#fff6ea", `
      <rect x="0" y="0" width="960" height="300" fill="#9fd6ff"/>
      <path d="M180 280 L360 80 L540 280 Z" fill="#fff"/>
      <path d="M360 120 L400 80 L430 140" fill="#ffd0e0"/>
      <rect x="80" y="300" width="800" height="160" rx="80" fill="#7ec8e8"/>
      ${steam(200, 280, 0)} ${steam(360, 260, 0.5)} ${steam(520, 290, 0.9)}
      <rect x="700" y="200" width="40" height="50" rx="6" fill="#c4844a"/>
      <ellipse cx="720" cy="198" rx="28" ry="10" fill="#e7c9bf"/>
      <rect x="0" y="430" width="960" height="110" fill="#f3e2d4"/>
      ${hero(640, 500, 1)}
      ${sign("銭湯")}`);
  },
  soba() {
    return stage("soba", "#fff6ea", "#e7e2da", `
      <rect x="0" y="0" width="960" height="200" fill="#d7dde6"/>
      <rect x="60" y="180" width="560" height="220" rx="8" fill="#fff"/>
      <rect x="80" y="210" width="200" height="16" fill="#c4844a"/>
      <ellipse cx="180" cy="250" rx="50" ry="16" fill="#fff6e8" stroke="#e7c9a8"/>
      <ellipse cx="300" cy="250" rx="50" ry="16" fill="#f0e0c0" stroke="#e7c9a8"/>
      ${steam(180, 220, 0)} ${steam(300, 214, 0.4)}
      <rect x="420" y="230" width="90" height="120" rx="8" fill="#5c4652"/>
      <rect x="436" y="250" width="58" height="20" rx="4" fill="#ffe7ae"/>
      <text x="80" y="150" fill="#5c4652" font-size="22" font-family="Zen Maru Gothic, sans-serif">立ち食いそば</text>
      ${hero(680, 490, 1)}
      ${sign("そば")}`);
  },
  omoide() {
    return stage("omoide", "#5c4038", "#ffd0b0", `
      <rect x="0" y="0" width="140" height="540" fill="#4a342c"/>
      <rect x="820" y="0" width="140" height="540" fill="#4a342c"/>
      ${lantern(240, 70, "#e15b5b", 0)} ${lantern(420, 50, "#f0c36a", 0.3)} ${lantern(620, 80, "#e15b5b", 0.15)}
      <rect x="220" y="280" width="200" height="70" rx="8" fill="#a56a3d"/>
      <path d="M250 250 l10 -40 M280 250 l8 -46 M310 250 l12 -36" stroke="#c4844a" stroke-width="4"/>
      ${steam(300, 230, 0)} ${steam(480, 240, 0.7)} ${steam(560, 220, 0.3)}
      <rect x="0" y="400" width="960" height="140" fill="#6b4636"/>
      ${hero(500, 500, 0.95)}
      ${sign("思い出横丁")}`);
  },
  golden() {
    const doors = ["#ffb7c8", "#ffe7ae", "#b7ead4", "#d5ecff", "#e4d4ff", "#ffd0b0"];
    return stage("golden", "#241c30", "#6b4a5a", `
      <rect x="40" y="80" width="880" height="360" rx="8" fill="#3a2a38"/>
      ${doors.map((c, i) => `<g>
        <rect x="${70 + i * 145}" y="140" width="120" height="220" rx="8" fill="${c}"/>
        <rect x="${100 + i * 145}" y="250" width="60" height="110" rx="6" fill="#5c4652"/>
        <circle cx="${160 + i * 145}" cy="310" r="4" fill="#ffe7ae"/>
      </g>`).join("")}
      ${lantern(160, 40, "#e15b5b", 0)} ${lantern(480, 30, "#f0c36a", 0.2)} ${lantern(760, 46, "#ff8fb8", 0.5)}
      ${hero(430, 500, 0.82)}
      ${sign("ゴールデン街")}`);
  },
  depachika() {
    return stage("depachika", "#fff", "#ffe3ef", `
      <rect x="0" y="0" width="960" height="80" fill="#f3e2d4"/>
      <rect x="40" y="140" width="250" height="160" rx="12" fill="#fff6e8" stroke="#f0d8cc"/>
      <rect x="60" y="160" width="90" height="50" rx="8" fill="#c9f0df"/>
      <rect x="160" y="160" width="100" height="50" rx="8" fill="#ffb7c8"/>
      <rect x="60" y="220" width="200" height="50" rx="8" fill="#ffe7ae"/>
      <rect x="320" y="140" width="250" height="160" rx="12" fill="#fff" stroke="#f0d8cc"/>
      <circle cx="390" cy="210" r="36" fill="#ffd0e0"/>
      <circle cx="470" cy="220" r="28" fill="#fff6e8"/>
      <rect x="600" y="160" width="80" height="220" rx="8" fill="#d5ecff"/>
      <polygon points="620,160 660,100 700,160" fill="#c9d4e0"/>
      ${hero(760, 490, 0.95)}
      ${sign("デパ地下")}`);
  },
  vintage() {
    return SCENE_BUILDERS.vintageFit();
  },
  neko() {
    const cats = [];
    for (let i = 0; i < 18; i++) cats.push(kitty(80 + (i % 9) * 70, 300 + Math.floor(i / 9) * 70, 0.7, i % 3 ? "#fff" : "#fff6e8"));
    return stage("neko", "#e7f6ef", "#fff6ea", `
      <rect x="250" y="40" width="460" height="30" fill="#5c4652"/>
      <path d="M230 70 l250 -40 250 40" fill="#6b4636"/>
      <rect x="300" y="70" width="360" height="140" fill="#fff"/>
      ${kitty(480, 150, 2.2, "#fff")}
      <path d="M500 130 q20 -30 10 -10" stroke="#e15b5b" stroke-width="4" fill="none"/>
      ${cats.join("")}
      ${hero(40, 500, 0.9)}
      ${sign("招き猫")}`);
  },
  valley() {
    return stage("valley", "#c9f0df", "#d5ecff", `
      ${tree(60, 120, 1.8, "#3d8f62")} ${tree(880, 100, 2, "#2f6b4f")} ${tree(200, 80, 1.2, "#6fbf8a")}
      <path d="M0 360 C 200 300, 300 420, 480 360 S 760 300, 960 380 L 960 540 L 0 540 Z" fill="#7ec8e8"/>
      <path d="M0 390 C 220 340, 320 450, 500 390 S 780 340, 960 410" fill="none" stroke="#fff" stroke-width="6" opacity=".7"/>
      <rect x="430" y="200" width="70" height="90" rx="8" fill="#d5ecff" opacity=".8"/>
      <path d="M450 200 v-40 M470 200 v-50 M490 200 v-30" stroke="#fff" stroke-width="4"/>
      <rect x="80" y="300" width="220" height="16" rx="8" fill="#c4844a"/>
      ${hero(120, 360, 0.85)}
      ${sign("等々力渓谷")}`);
  },
  sky() {
    return stage("sky", "#d5ecff", "#e7f8ef", `
      ${cloud(160, 80, 1.2)} ${cloud(620, 60, 1)}
      <ellipse cx="480" cy="360" rx="400" ry="90" fill="#8ed4a8"/>
      <path class="kite" d="M700 160 l20 30 l-20 10 z" fill="#ffb7c8"/>
      <path d="M710 190 q-40 40 -20 80" stroke="#5c4652" fill="none"/>
      <path d="M80 470 q80 -40 160 0 t160 0 t160 0 t160 0" fill="none" stroke="#c9d4e0" stroke-width="10"/>
      ${hero(360, 420, 1)}
      ${sign("天空庭園")}`);
  },
  shotengai() {
    return stage("shotengai", "#fff6ea", "#ffe3ef", `
      <path d="M40 80 Q 480 10 920 80 L 920 140 Q 480 70 40 140 Z" fill="#ffb7c8"/>
      <rect x="40" y="140" width="200" height="250" fill="#fff"/>
      <rect x="260" y="150" width="200" height="240" fill="#fff8f2"/>
      <rect x="480" y="140" width="200" height="250" fill="#fff"/>
      <rect x="700" y="160" width="200" height="230" fill="#fff8f2"/>
      <circle cx="120" cy="230" r="22" fill="#8ed4a8"/>
      <circle cx="170" cy="240" r="16" fill="#e15b5b"/>
      <rect x="300" y="200" width="120" height="70" rx="8" fill="#ffe7ae"/>
      <text x="80" y="120" fill="#5c4652" font-size="20" font-family="Zen Maru Gothic, sans-serif">パールセンター</text>
      <rect x="0" y="400" width="960" height="140" fill="#e7e0d4"/>
      ${hero(560, 500, 1)}
      ${sign("商店街")}`);
  },
  harmonica() {
    return stage("harmonica", "#fff1dc", "#ffd6c0", `
      <rect x="0" y="0" width="960" height="90" fill="#c4844a"/>
      ${[0, 1, 2, 3, 4, 5, 6, 7].map((i) => `<rect x="${40 + i * 115}" y="40" width="16" height="28" rx="4" fill="#5c4652"/>`).join("")}
      <rect x="40" y="160" width="200" height="180" rx="8" fill="#fff"/>
      <rect x="280" y="180" width="180" height="160" rx="8" fill="#fff6e8"/>
      <path d="M80 220 l8 -36 M110 220 l10 -42" stroke="#c4844a" stroke-width="4"/>
      <rect x="500" y="170" width="180" height="170" rx="8" fill="#fff"/>
      <rect x="70" y="250" width="36" height="22" rx="4" fill="#e15b5b"/>
      <rect x="120" y="256" width="32" height="18" rx="4" fill="#f0c36a"/>
      <rect x="310" y="250" width="34" height="20" rx="4" fill="#c45c4a"/>
      <rect x="530" y="248" width="30" height="18" rx="4" fill="#e7c48a"/>
      ${hero(730, 490, 0.95)}
      ${sign("ハーモニカ横丁")}`);
  },
  yanaka() {
    return stage("yanaka", "#ffb7c8", "#ffe7ae", `
      <circle cx="780" cy="140" r="50" fill="#fff3c4"/>
      <rect x="40" y="200" width="180" height="180" fill="#fff"/>
      <rect x="240" y="220" width="160" height="160" fill="#fff8f2"/>
      <rect x="420" y="190" width="170" height="190" fill="#fff"/>
      ${kitty(100, 300, 0.9, "#fff")} ${kitty(300, 320, 0.7, "#ffd0b0")} ${kitty(470, 300, 0.8, "#5c4652")}
      <rect x="680" y="240" width="200" height="18" fill="#e7e0d4"/>
      <rect x="700" y="270" width="180" height="18" fill="#e7e0d4"/>
      <rect x="720" y="300" width="160" height="18" fill="#e7e0d4"/>
      <rect x="0" y="400" width="960" height="140" fill="#e7d6c8"/>
      ${hero(180, 500, 0.95)}
      ${sign("谷中銀座")}`);
  },
  dagashi() {
    const colors = ["#ff8b8b", "#ffe7ae", "#b7ead4", "#d5ecff", "#ffb7c8", "#f0c36a", "#e4d4ff", "#ffd0b0"];
    const boxes = [];
    for (let i = 0; i < 24; i++) {
      const x = 60 + (i % 8) * 70;
      const y = 90 + Math.floor(i / 8) * 70;
      boxes.push(`<rect x="${x}" y="${y}" width="58" height="54" rx="8" fill="${colors[i % colors.length]}"/>`);
    }
    return stage("dagashi", "#fff6ea", "#ffe3ef", `
      <rect x="30" y="60" width="620" height="300" rx="16" fill="#fff"/>
      ${boxes.join("")}
      <rect x="680" y="180" width="36" height="120" rx="8" fill="#f28aaa"/>
      <rect x="730" y="160" width="36" height="140" rx="8" fill="#ffe7ae"/>
      <rect x="780" y="190" width="36" height="110" rx="8" fill="#8ed4a8"/>
      ${hero(800, 500, 0.85)}
      ${sign("駄菓子")}`);
  },
  alleys() {
    return stage("alleys", "#efe6ff", "#f3e2d4", `
      <rect x="0" y="80" width="280" height="320" fill="#fff"/>
      <rect x="40" y="120" width="80" height="60" rx="6" fill="#d5ecff"/>
      <rect x="300" y="40" width="240" height="360" fill="#fff8f2"/>
      <path d="M300 40 l120 -30 120 30" fill="#6b4636"/>
      <rect x="560" y="120" width="300" height="280" fill="#fff"/>
      <rect x="620" y="200" width="70" height="90" fill="#ffb7c8"/>
      <rect x="200" y="400" width="560" height="18" rx="6" fill="#c9b8a8"/>
      <rect x="240" y="430" width="480" height="16" rx="6" fill="#b7a898"/>
      <rect x="280" y="458" width="400" height="14" rx="6" fill="#a89888"/>
      ${hero(400, 500, 0.9)}
      ${sign("神楽坂")}`);
  },
  inari() {
    return stage("inari", "#fff6ea", "#ffd6c0", `
      <rect x="0" y="40" width="300" height="420" fill="#d7dde6"/>
      <rect x="40" y="80" width="70" height="50" rx="4" fill="#fff"/>
      <rect x="140" y="100" width="70" height="40" rx="4" fill="#d5ecff"/>
      <rect x="660" y="20" width="300" height="440" fill="#c9d4e0"/>
      <rect x="700" y="70" width="80" height="46" rx="4" fill="#fff"/>
      <rect x="340" y="180" width="280" height="26" rx="4" fill="#e15b5b"/>
      <rect x="370" y="206" width="16" height="120" fill="#e15b5b"/>
      <rect x="574" y="206" width="16" height="120" fill="#e15b5b"/>
      <rect x="400" y="250" width="160" height="90" rx="6" fill="#fff"/>
      <path d="M390 250 l80 -36 80 36" fill="#5c4652"/>
      <rect x="0" y="420" width="960" height="120" fill="#e7e0d4"/>
      ${hero(180, 500, 0.95)}
      ${sign("伏見火防稲荷")}`);
  },
  senso() {
    return stage("senso", "#ffe7c2", "#f3b7c8", `
      <rect x="0" y="300" width="960" height="240" fill="#e7d3b0"/>
      <rect x="280" y="150" width="400" height="180" rx="8" fill="#c4513a"/>
      <rect x="320" y="200" width="320" height="130" fill="#f4e2c4"/>
      <path d="M250 150 L480 70 L710 150" fill="#5c4652"/>
      ${lantern(180, 120, "#e15b5b", 0)}
      ${lantern(780, 130, "#e15b5b", 0.4)}
      ${person(220, 400, "#d5ecff", 0)}
      ${person(700, 410, "#ffd0e0", 0.2)}
      ${hero(430, 500, 0.95)}
      ${sign("浅草寺")}`);
  },
  gacha() {
    return stage("gacha", "#d5ecff", "#ffe3ef", `
      <rect x="0" y="360" width="960" height="180" fill="#f7d7e4"/>
      <rect x="300" y="140" width="360" height="240" rx="24" fill="#fff"/>
      <circle cx="400" cy="230" r="36" fill="#ffb7c8"/>
      <circle cx="480" cy="250" r="36" fill="#ffe7ae"/>
      <circle cx="560" cy="230" r="36" fill="#c9f0df"/>
      <rect x="390" y="300" width="180" height="28" rx="14" fill="#f28aaa"/>
      ${hero(160, 500, 0.95)}
      ${sign("ガチャポン")}`);
  },
  nakamise() {
    return stage("nakamise", "#fff4ea", "#ffd6c4", `
      <rect x="0" y="300" width="960" height="240" fill="#e7d3b0"/>
      <rect x="40" y="160" width="200" height="160" fill="#c4513a"/>
      <rect x="720" y="150" width="200" height="170" fill="#e07a4a"/>
      <rect x="80" y="210" width="120" height="16" fill="#fff6d0"/>
      <rect x="760" y="200" width="120" height="16" fill="#fff6d0"/>
      ${lantern(300, 90, "#ffb15a", 0.2)}
      ${person(360, 400, "#fff", 0)}
      ${hero(500, 500, 0.95)}
      ${sign("仲見世")}`);
  },
  hoppy() {
    return stage("hoppy", "#2a2438", "#5c4652", `
      <rect x="0" y="340" width="960" height="200" fill="#3a3040"/>
      ${lantern(220, 80, "#e15b5b", 0)}
      ${lantern(480, 70, "#ffb15a", 0.3)}
      ${lantern(740, 90, "#e15b5b", 0.6)}
      <rect x="160" y="250" width="180" height="120" rx="8" fill="#6a4038"/>
      <rect x="620" y="240" width="180" height="130" rx="8" fill="#6a4038"/>
      ${hero(430, 500, 0.95)}
      ${sign("ホッピー通り")}`);
  },
  ameyoko() {
    return stage("ameyoko", "#fff6ea", "#f7c3d4", `
      <rect x="0" y="80" width="960" height="40" fill="#8a9bb0"/>
      <rect x="0" y="120" width="960" height="16" fill="#5c4652"/>
      <rect x="40" y="200" width="220" height="140" fill="#fff"/>
      <rect x="700" y="190" width="220" height="150" fill="#ffe7ae"/>
      <rect x="0" y="360" width="960" height="180" fill="#d7c4b0"/>
      ${person(300, 400, "#d5ecff", 0.1)}
      ${hero(480, 500, 0.95)}
      ${sign("アメ横")}`);
  },
  kanda() {
    return stage("kanda", "#ffe7f0", "#d5ecff", `
      <rect x="0" y="280" width="960" height="260" fill="#c9e6c0"/>
      <rect x="340" y="150" width="280" height="150" fill="#c4513a"/>
      <path d="M310 150 L480 80 L650 150" fill="#5c4652"/>
      <rect x="430" y="210" width="100" height="90" fill="#f4e2c4"/>
      ${hero(180, 500, 0.95)}
      ${sign("神田明神")}`);
  },
  yoko() {
    return stage("yoko", "#3a3044", "#6a5a68", `
      <rect x="0" y="40" width="960" height="70" fill="#5c6a7a"/>
      <rect x="0" y="110" width="960" height="18" fill="#2a2430"/>
      <rect x="80" y="220" width="240" height="140" rx="10" fill="#c4844a"/>
      <rect x="640" y="210" width="240" height="150" rx="10" fill="#8a5a4a"/>
      ${steam(200, 180, 0)}
      ${lantern(480, 140, "#ffb15a", 0.2)}
      ${hero(430, 500, 0.95)}
      ${sign("産直横丁")}`);
  },
  momiji() {
    return stage("momiji", "#ffe7c2", "#f0c4a0", `
      <ellipse cx="200" cy="220" rx="70" ry="50" fill="#e07a3a"/>
      <ellipse cx="300" cy="200" rx="50" ry="40" fill="#c45c4a"/>
      <ellipse cx="700" cy="210" rx="80" ry="50" fill="#f0a050"/>
      <rect x="240" y="250" width="16" height="80" fill="#8a5a4a"/>
      <rect x="680" y="250" width="16" height="90" fill="#8a5a4a"/>
      ${hero(430, 500, 0.95)}
      ${sign("新宿御苑")}`);
  },
  yakiimo() {
    return stage("yakiimo", "#fff1dc", "#f0c4a0", `
      <rect x="180" y="220" width="280" height="120" rx="16" fill="#f4e2c4" stroke="#c4844a"/>
      <rect x="200" y="180" width="240" height="50" rx="10" fill="#fff"/>
      <ellipse class="steam" cx="320" cy="160" rx="16" ry="8" fill="#fff" opacity=".8"/>
      ${hero(620, 500, 0.95)}
      ${sign("焼き芋")}`);
  },
  tori() {
    return stage("tori", "#fff6ea", "#f7c3d4", `
      <rect x="300" y="80" width="200" height="18" fill="#e15b5b"/>
      <rect x="330" y="98" width="14" height="80" fill="#e15b5b"/>
      <rect x="456" y="98" width="14" height="80" fill="#e15b5b"/>
      <path d="M180 300 h80 l10 -40 h-20 z" fill="#c4a35a"/>
      <path d="M640 280 h90 l12 -50 h-24 z" fill="#e7c48a"/>
      ${hero(430, 500, 0.95)}
      ${sign("酉の市")}`);
  },
  canal() {
    return stage("canal", "#d5ecff", "#fff6ea", `
      <rect x="0" y="300" width="960" height="80" fill="#9fd4f2"/>
      ${dressRoof(80, 80, 200, "#6a4038")}
      <rect x="100" y="140" width="180" height="120" fill="#f7efe4"/>
      ${hero(500, 500, 0.95)}
      ${sign("カナルカフェ")}`);
  },
  mochi() {
    return stage("mochi", "#f7e3c4", "#fff6ea", `
      ${dressRoof(80, 40, 220, "#8a5a4a")}
      <rect x="120" y="120" width="160" height="90" fill="#f7efe4"/>
      <ellipse cx="430" cy="360" rx="70" ry="22" fill="#c4a35a"/>
      <ellipse cx="430" cy="348" rx="46" ry="16" fill="#fff"/>
      <rect x="560" y="250" width="14" height="70" rx="4" fill="#8a5a4a" transform="rotate(-20 567 285)"/>
      <g class="usu-hand">
        <circle cx="250" cy="300" r="26" fill="#ffe3cf"/>
        <path d="M226 320 h48 v36 h-48z" fill="#6a4038"/>
        <rect x="268" y="286" width="36" height="8" rx="3" fill="#8a5a4a"/>
      </g>
      ${hero(680, 500, 0.9)}
      ${sign("餅つき")}`);
  },
  kotatsu() {
    return stage("kotatsu", "#2a2438", "#e07a4a", `
      <rect x="40" y="40" width="880" height="460" rx="8" fill="#f3e2cf"/>
      <rect x="70" y="70" width="220" height="140" rx="6" fill="#9fd4f2"/>
      <rect x="90" y="90" width="80" height="100" fill="#fff6ea" opacity=".7"/>
      <ellipse class="steam" cx="150" cy="60" rx="14" ry="6" fill="#fff"/>
      <rect x="360" y="250" width="280" height="22" rx="6" fill="#c4a35a"/>
      <path d="M320 272 h360 v80 q-18 14 -36 0 q-18 14 -36 0 q-18 14 -36 0 q-18 14 -36 0 q-18 14 -36 0 q-18 14 -36 0 v-80z" fill="#e07a4a"/>
      <ellipse cx="430" cy="338" rx="42" ry="18" fill="#fff6ea"/>
      <circle cx="414" cy="324" r="12" fill="#ffe3cf"/>
      <path d="M400 328 q14 10 28 0" fill="none" stroke="#c47a88" stroke-width="1.6"/>
      <ellipse class="steam" cx="560" cy="230" rx="12" ry="6" fill="#fff"/>
      <rect x="520" y="248" width="36" height="22" rx="4" fill="#7eb6d4"/>
      <ellipse cx="250" cy="300" rx="28" ry="16" fill="#c45c4a"/>
      <circle cx="236" cy="286" r="8" fill="#f0a050"/>
      <circle cx="250" cy="284" r="8" fill="#f0a050"/>
      <circle cx="264" cy="288" r="8" fill="#f0a050"/>
      <circle cx="300" cy="318" r="16" fill="#f0a050"/>
      <path d="M300 302 q4 -10 0 -16" fill="none" stroke="#6fbf90" stroke-width="3"/>
      <path d="M286 318 q14 10 28 0" fill="none" stroke="#e7b83a" stroke-width="2"/>
      ${hero(700, 500, 0.78)}
      ${sign("こたつ")}`);
  },
  arcade() {
    return stage("arcade", "#3a3358", "#f4b7c8", `
      <rect x="80" y="160" width="280" height="180" rx="16" fill="#2a3148"/>
      <rect x="520" y="150" width="200" height="200" rx="18" fill="#fff6ea" stroke="#f4b7c8" stroke-width="6"/>
      <circle cx="180" cy="280" r="18" fill="#f0a050"/>
      <circle cx="230" cy="290" r="16" fill="#fff"/>
      <circle cx="280" cy="276" r="16" fill="#f4b7c8"/>
      ${hero(430, 500, 0.85)}
      ${sign("ゲーセン")}`);
  },
  curry() {
    return stage("curry", "#fff1df", "#f7e3c4", `
      ${dressRoof(60, 40, 220, "#c45c4a")}
      <rect x="90" y="120" width="240" height="140" fill="#f7efe4"/>
      <rect x="140" y="180" width="140" height="16" fill="#8a5a4a"/>
      <ellipse cx="180" cy="230" rx="28" ry="10" fill="#e07a4a"/>
      <ellipse class="steam" cx="180" cy="200" rx="14" ry="6" fill="#fff"/>
      ${hero(620, 500, 0.9)}
      ${sign("心")}`);
  },
  records() {
    return stage("records", "#efe8ff", "#fff6ea", `
      <rect x="80" y="80" width="300" height="220" fill="#fff"/>
      <circle cx="180" cy="180" r="50" fill="#2a2438"/>
      <circle cx="180" cy="180" r="8" fill="#f28aaa"/>
      <rect x="420" y="100" width="28" height="160" fill="#fff"/>
      <rect x="460" y="90" width="28" height="170" fill="#f4b7c8"/>
      ${hero(680, 500, 0.9)}
      ${sign("レコード")}`);
  },
  shinryu() {
    return stage("shinryu", "#e7f0d8", "#fff6ea", `
      ${dressTorii(80, 80, 1.2)}
      ${dressRoof(480, 70, 200, "#6b4636")}
      <rect x="520" y="140" width="140" height="80" fill="#f7efe4"/>
      ${hero(300, 500, 0.9)}
      ${sign("真龍寺")}`);
  },
  xmas() {
    return stage("xmas", "#1e2744", "#f7e3c4", `
      <rect x="80" y="200" width="200" height="120" rx="8" fill="#c45c4a"/>
      <circle cx="140" cy="160" r="8" fill="#ffe08a"/>
      <circle cx="180" cy="150" r="6" fill="#f4b7c8"/>
      <circle cx="210" cy="168" r="7" fill="#fff"/>
      <rect x="120" y="250" width="40" height="30" rx="4" fill="#fff6ea"/>
      ${hero(520, 480, 0.9)}
      ${sign("冬の市")}`);
  },
  menchi() {
    return stage("menchi", "#fff1df", "#f7c3d4", `
      ${dressRoof(60, 40, 200, "#c45c4a")}
      <ellipse class="steam" cx="200" cy="200" rx="16" ry="6" fill="#fff"/>
      <ellipse cx="200" cy="230" rx="36" ry="14" fill="#e07a4a"/>
      <circle cx="430" cy="250" r="16" fill="#f4b7c8"/>
      <circle cx="424" cy="248" r="1.4" fill="#5c4652"/>
      <circle cx="436" cy="248" r="1.4" fill="#5c4652"/>
      ${hero(640, 500, 0.9)}
      ${sign("サトー")}`);
  },
  senbei() {
    return stage("senbei", "#fff6ea", "#e7c48a", `
      <circle cx="220" cy="200" r="48" fill="#e7c48a" stroke="#c4a35a" stroke-width="6"/>
      <circle cx="300" cy="230" r="28" fill="#f0d7a0"/>
      ${hero(640, 500, 0.9)}
      ${sign("菊見")}`);
  },
  reien() {
    return stage("reien", "#e7f0d8", "#c4b8a8", `
      <rect x="80" y="160" width="70" height="120" fill="#8a7068"/>
      <rect x="200" y="140" width="50" height="150" fill="#6a5848"/>
      <circle cx="420" cy="280" r="14" fill="#f4b7c8"/>
      ${hero(620, 500, 0.85)}
      ${sign("霊園")}`);
  },
  omisoka() {
    return stage("omisoka", "#1e2744", "#f7efe4", `
      ${dressRoof(70, 70, 220, "#8a5a4a")}
      <rect x="90" y="130" width="200" height="160" rx="10" fill="#fff6ea"/>
      ${dressNoren(120, 140, 90, "#3d5a80")}
      <rect x="130" y="230" width="140" height="14" fill="#8a5a4a"/>
      <ellipse cx="200" cy="250" rx="42" ry="14" fill="#f7efe4"/>
      <path d="M176 246 q24 10 48 0" fill="none" stroke="#e7c48a" stroke-width="3"/>
      ${steam(200, 210, 0.1)}
      ${hero(600, 490, 0.88)}
      ${sign("そば")}`);
  },
  joya() {
    return stage("joya", "#1a2038", "#ffe08a", `
      <rect x="160" y="80" width="40" height="180" fill="#6a5848"/>
      <ellipse cx="180" cy="90" rx="36" ry="16" fill="#c4a35a"/>
      ${hero(520, 480, 0.85)}
      ${sign("鐘")}`);
  },
  yukidaruma() {
    return stage("yukidaruma", "#e7f2ff", "#fff", `
      <circle cx="280" cy="250" r="46" fill="#fff"/>
      <circle cx="280" cy="180" r="30" fill="#fff"/>
      <circle cx="270" cy="174" r="3" fill="#5c4652"/>
      <circle cx="290" cy="174" r="3" fill="#5c4652"/>
      <rect x="250" y="188" width="60" height="8" fill="#e15b5b"/>
      ${hero(560, 480, 0.85)}
      ${sign("雪")}`);
  },
  inokashira() {
    return stage("inokashira", "#d7e8d4", "#9fd4f2", `
      <rect x="0" y="280" width="960" height="90" fill="#8ec8ea"/>
      <circle cx="140" cy="170" r="36" fill="#7dbe8a"/>
      <rect x="132" y="190" width="16" height="40" fill="#8a5a4a"/>
      <circle cx="240" cy="180" r="28" fill="#8ed4a8"/>
      <rect x="234" y="196" width="12" height="30" fill="#8a5a4a"/>
      ${hero(640, 480, 0.9)}
      ${sign("井の頭")}`);
  },
  swan() {
    return stage("swan", "#d5ecff", "#fff", `
      <rect x="0" y="220" width="960" height="200" fill="#8ec8ea"/>
      <ellipse cx="420" cy="320" rx="70" ry="28" fill="#fff"/>
      <path d="M470 300 q30 -20 20 10" fill="#fff"/>
      ${hero(680, 460, 0.8)}
      ${sign("ボート")}`);
  },
  benzaiten() {
    return stage("benzaiten", "#e7f0d8", "#9fd4f2", `
      <rect x="0" y="300" width="960" height="80" fill="#8ec8ea"/>
      ${dressTorii(200, 80, 1.1)}
      ${dressRoof(480, 90, 180, "#c45c4a")}
      ${hero(360, 480, 0.85)}
      ${sign("弁財天")}`);
  },
  "yuzu-yu"() {
    return stage("yuzu-yu", "#d7e8f2", "#ffe08a", `
      <ellipse class="steam" cx="300" cy="210" rx="22" ry="8" fill="#fff"/>
      <ellipse class="steam" cx="360" cy="180" rx="16" ry="6" fill="#fff"/>
      <ellipse class="steam" cx="250" cy="190" rx="14" ry="5" fill="#fff"/>
      <ellipse cx="480" cy="340" rx="120" ry="36" fill="#9fd4f2"/>
      <circle class="bobble" cx="430" cy="330" r="10" fill="#f0c84a"/>
      <circle class="bobble" cx="470" cy="338" r="8" fill="#e7b83a"/>
      <circle class="bobble" cx="510" cy="328" r="9" fill="#f0c84a"/>
      <circle cx="700" cy="250" r="14" fill="#f0c84a"/>
      <ellipse cx="250" cy="400" rx="28" ry="16" fill="#f0a050"/>
      <path d="M250 384 q6 -10 2 -16" fill="none" stroke="#6fbf90" stroke-width="3"/>
      ${hero(680, 500, 0.78)}
      ${sign("ゆず湯")}`);
  },
  kiyosumi() {
    return stage("kiyosumi", "#d7e8d4", "#8ec8ea", `
      <rect x="0" y="240" width="960" height="180" fill="#7eb6d4"/>
      <ellipse cx="220" cy="320" rx="22" ry="8" fill="#c4b8a8"/>
      <ellipse cx="300" cy="300" rx="20" ry="8" fill="#b7a090"/>
      <ellipse cx="380" cy="330" rx="22" ry="8" fill="#c4b8a8"/>
      <ellipse cx="460" cy="300" rx="20" ry="8" fill="#b7a090"/>
      <ellipse cx="140" cy="360" rx="16" ry="8" fill="#6fbf90"/>
      <circle cx="132" cy="356" r="2" fill="#5c4652"/>
      <path d="M620 250 q20 -30 8 0 q16 -24 4 6" fill="#fff" stroke="#5c4652"/>
      ${hero(700, 460, 0.75)}
      ${sign("清澄")}`);
  },
  hagoita() {
    return stage("hagoita", "#fff1df", "#e15b5b", `
      <rect x="80" y="160" width="120" height="160" rx="8" fill="#fff" stroke="#e15b5b" stroke-width="6"/>
      <rect x="220" y="140" width="100" height="140" rx="8" fill="#f4b7c8"/>
      <rect x="360" y="170" width="90" height="120" rx="8" fill="#ffe08a"/>
      ${hero(680, 480, 0.85)}
      ${sign("羽子板")}`);
  },
  osoji() {
    return stage("osoji", "#fff6ea", "#f7e3c4", `
      <rect x="40" y="40" width="880" height="430" rx="10" fill="#f3e2cf"/>
      <rect x="80" y="70" width="220" height="150" rx="6" fill="#9fd4f2"/>
      <path d="M100 100 h70 M190 130 h60" stroke="#fff" stroke-width="6" opacity=".55"/>
      <rect x="360" y="90" width="220" height="18" rx="4" fill="#c4a35a"/>
      <rect x="380" y="118" width="28" height="36" rx="4" fill="#e7c48a"/>
      <rect x="420" y="118" width="28" height="36" rx="4" fill="#f4b7c8"/>
      <circle cx="500" cy="128" r="10" fill="#d7c4a8" opacity=".7"/>
      <circle cx="530" cy="150" r="7" fill="#cfc3b4" opacity=".7"/>
      <rect x="520" y="250" width="220" height="70" rx="10" fill="#e07a4a"/>
      <ellipse cx="600" cy="300" rx="28" ry="12" fill="#c45c4a"/>
      <ellipse cx="250" cy="340" rx="22" ry="12" fill="#e15b5b"/>
      ${hero(720, 490, 0.8)}
      ${sign("大掃除")}`);
  },
  shibamata() {
    return stage("shibamata", "#fff1df", "#e15b5b", `
      ${dressRoof(70, 70, 180, "#8a5a4a")}
      <rect x="90" y="120" width="160" height="150" rx="8" fill="#f3e2cf"/>
      <rect x="108" y="142" width="52" height="70" rx="4" fill="#c4a35a"/>
      <rect x="176" y="142" width="52" height="70" rx="4" fill="#d4b06a"/>
      <path d="M118 168 h32 M186 168 h32 M118 188 h32 M186 188 h32" stroke="#8a5a4a" stroke-width="2"/>
      <circle cx="134" cy="158" r="3" fill="#5c4652"/>
      <circle cx="202" cy="158" r="3" fill="#5c4652"/>
      <rect x="300" y="78" width="280" height="28" rx="4" fill="#e15b5b"/>
      <rect x="328" y="106" width="28" height="150" fill="#e15b5b"/>
      <rect x="524" y="106" width="28" height="150" fill="#e15b5b"/>
      <circle cx="400" cy="168" r="7" fill="#5c4652"/>
      <circle cx="484" cy="168" r="7" fill="#5c4652"/>
      <path d="M418 186 q24 14 48 0" fill="none" stroke="#c47a88" stroke-width="3"/>
      ${dressNoren(560, 150, 80, "#6fbf90")}
      ${dressChochin(620, 70, "#e15b5b")}
      ${hero(720, 490, 0.82)}
      ${sign("帝釈天")}`);
  },
  dango() {
    return stage("dango", "#e7f6ea", "#fff", `
      ${dressRoof(60, 46, 240, "#6fbf90")}
      <rect x="80" y="120" width="220" height="170" rx="12" fill="#fff6ea"/>
      ${dressNoren(110, 128, 90, "#6fbf90")}
      <ellipse class="steam" cx="200" cy="150" rx="16" ry="6" fill="#fff"/>
      <circle cx="360" cy="250" r="18" fill="#7dbe8a"/>
      <circle cx="400" cy="250" r="18" fill="#8ed4a8"/>
      <circle cx="440" cy="250" r="18" fill="#6fbf90"/>
      <ellipse cx="400" cy="236" rx="16" ry="8" fill="#6a3a32"/>
      <rect x="396" y="262" width="6" height="46" fill="#8a5a4a"/>
      ${person(250, 250, "#f4b7c8", 0.2)}
      ${hero(680, 490, 0.85)}
      ${sign("草だんご")}`);
  },
  yagiri() {
    return stage("yagiri", "#d5ecff", "#8a5a4a", `
      <rect x="0" y="210" width="960" height="180" fill="#7eb6d4"/>
      <ellipse cx="180" cy="250" rx="90" ry="16" fill="#9fd4f2" opacity=".7"/>
      <ellipse cx="760" cy="270" rx="110" ry="18" fill="#9fd4f2" opacity=".55"/>
      <rect x="40" y="196" width="160" height="22" rx="8" fill="#c4b8a8"/>
      <rect x="760" y="196" width="160" height="22" rx="8" fill="#c4a35a"/>
      <rect x="390" y="248" width="180" height="30" rx="12" fill="#fff6ea" stroke="#8a5a4a" stroke-width="3"/>
      <path d="M470 248 v-36" stroke="#8a5a4a" stroke-width="3"/>
      <circle cx="430" cy="240" r="8" fill="#5c4652"/>
      <circle cx="520" cy="240" r="8" fill="#ffe3cf"/>
      ${tree(80, 150, 0.8, "#8ed4a8")}
      ${tree(860, 146, 0.7, "#7dbe6a")}
      ${hero(180, 470, 0.78)}
      ${sign("渡し")}`);
  },
  amazake() {
    return stage("amazake", "#fff1df", "#e15b5b", `
      <rect x="280" y="70" width="320" height="26" rx="4" fill="#e15b5b"/>
      <rect x="310" y="96" width="26" height="140" fill="#e15b5b"/>
      <rect x="544" y="96" width="26" height="140" fill="#e15b5b"/>
      <circle cx="390" cy="160" r="7" fill="#5c4652"/>
      <circle cx="490" cy="160" r="7" fill="#5c4652"/>
      <path d="M420 178 q30 14 60 0" fill="none" stroke="#c47a88" stroke-width="3"/>
      <ellipse class="steam" cx="620" cy="250" rx="14" ry="6" fill="#fff"/>
      <rect x="590" y="268" width="50" height="36" rx="8" fill="#fff6ea" stroke="#e7c9a8"/>
      ${hero(160, 470, 0.85)}
      ${sign("甘酒")}`);
  },
  "sumida-dusk"() {
    return stage("sumida", "#f7c8a4", "#7a4a62", `
      <rect x="0" y="0" width="960" height="280" fill="#f0a070"/>
      <rect x="0" y="250" width="960" height="140" fill="#e07a5a"/>
      <rect x="0" y="300" width="960" height="80" fill="#c46a6a"/>
      <rect x="120" y="220" width="280" height="16" fill="#5c4652"/>
      <rect x="150" y="236" width="10" height="70" fill="#5c4652"/>
      <rect x="360" y="236" width="10" height="70" fill="#5c4652"/>
      <rect x="560" y="250" width="240" height="12" fill="#3a3048"/>
      <rect x="590" y="262" width="8" height="50" fill="#3a3048"/>
      <rect x="760" y="262" width="8" height="50" fill="#3a3048"/>
      <rect x="40" y="360" width="90" height="40" rx="6" fill="#c45c4a"/>
      <rect x="150" y="370" width="70" height="30" rx="6" fill="#e7c48a"/>
      <rect x="250" y="348" width="14" height="22" rx="6" fill="#e15b5b"/>
      <rect x="430" y="352" width="14" height="22" rx="6" fill="#ffb15a"/>
      <rect x="640" y="356" width="14" height="22" rx="6" fill="#e15b5b"/>
      <circle cx="300" cy="400" r="8" fill="#ffe3cf"/>
      <rect x="292" y="408" width="16" height="18" rx="4" fill="#f4b7c8"/>
      <circle cx="360" cy="404" r="8" fill="#ffe3cf"/>
      <rect x="352" y="412" width="16" height="18" rx="4" fill="#ffe08a"/>
      <circle cx="500" cy="398" r="8" fill="#ffe3cf"/>
      <rect x="492" y="406" width="16" height="18" rx="4" fill="#9ad7ff"/>
      ${hero(820, 470, 0.7)}
      ${sign("隅田")}`);
  },
  monja() {
    return stage("monja", "#fff1df", "#5c4652", `
      <rect x="220" y="200" width="280" height="160" rx="18" fill="#3a3040"/>
      <ellipse cx="360" cy="280" rx="90" ry="36" fill="#8a9a55"/>
      <ellipse cx="360" cy="280" rx="40" ry="16" fill="#e7c48a"/>
      ${hero(680, 480, 0.85)}
      ${sign("もんじゃ")}`);
  },
  hyogo() {
    return stage("hyogo", "#d7e4d4", "#c4b8a8", `
      <rect x="70" y="80" width="90" height="280" fill="#8a7068"/>
      <rect x="250" y="70" width="110" height="300" fill="#6a5848"/>
      <rect x="160" y="220" width="90" height="18" fill="#b7a090"/>
      <rect x="160" y="260" width="90" height="18" fill="#c4b09a"/>
      <rect x="160" y="300" width="90" height="18" fill="#b7a090"/>
      ${hero(520, 500, 0.9)}
      ${sign("兵庫")}`);
  },
  "river-bench"() {
    return stage("river-bench", "#1e2744", "#7eb6d4", `
      <rect x="0" y="300" width="960" height="140" fill="#3a6f8a"/>
      <rect x="180" y="250" width="160" height="18" rx="6" fill="#8a5a4a"/>
      <rect x="200" y="268" width="12" height="28" fill="#6a4038"/>
      <rect x="308" y="268" width="12" height="28" fill="#6a4038"/>
      <circle cx="220" cy="120" r="8" fill="#ffe08a"/>
      <circle cx="280" cy="90" r="6" fill="#ff8fb3"/>
      ${hero(620, 460, 0.85)}
      ${sign("隅田")}`);
  },
  "taiyaki-oji"() {
    return stage("taiyaki-oji", "#fff1dc", "#f7c3d4", `
      <rect x="80" y="160" width="280" height="160" rx="12" fill="#8a5a4a"/>
      <ellipse cx="200" cy="230" rx="40" ry="16" fill="#e7c48a"/>
      <path d="M170 220 q30 -40 60 0" fill="#c45c4a"/>
      <circle cx="520" cy="200" r="28" fill="#ffe3cf"/>
      <rect x="496" y="220" width="48" height="40" rx="8" fill="#6a4038"/>
      ${hero(700, 500, 0.9)}
      ${sign("柳屋")}`);
  },
  "alley-sento"() {
    return stage("alley-sento", "#d7e8f2", "#fff6ea", `
      ${dressRoof(60, 40, 240, "#6a8aa0")}
      <rect x="90" y="110" width="200" height="120" fill="#f7efe4"/>
      ${dressNoren(120, 100, 90, "#3d7ea8")}
      <rect x="108" y="128" width="150" height="78" rx="4" fill="#d7e8f2"/>
      <path d="M118 196 L183 138 L248 196 Z" fill="#6aa4c8"/>
      <path d="M158 162 L183 138 L208 162 L196 166 L183 150 L170 166 Z" fill="#fff"/>
      <path d="M128 196 Q183 188 238 196" fill="none" stroke="#7eb6d4" stroke-width="3"/>
      <ellipse cx="520" cy="360" rx="90" ry="28" fill="#9fd4f2"/>
      <ellipse class="steam" cx="500" cy="300" rx="16" ry="8" fill="#fff" opacity=".8"/>
      <ellipse class="steam" cx="560" cy="280" rx="12" ry="6" fill="#fff" opacity=".7"/>
      ${hero(700, 500, 0.85)}
      ${sign("朝日湯")}`);
  },
  "suwa-cats"() {
    return stage("suwa-cats", "#e7f0d8", "#fff6ea", `
      ${dressTorii(80, 70, 1.3)}
      ${dressRoof(520, 60, 200, "#8a5a4a")}
      <ellipse cx="360" cy="390" rx="22" ry="14" fill="#f0a050"/>
      <path d="M344 372 l6 8 4-6z M380 372 l-6 8 -4-6z" fill="#f0a050"/>
      <ellipse cx="430" cy="400" rx="16" ry="10" fill="#fff"/>
      <ellipse cx="300" cy="410" rx="14" ry="9" fill="#5c4652"/>
      ${hero(640, 500, 0.85)}
      ${sign("諏訪神社")}`);
  }
};

function dressRoof(x, y, w, fill) {
  const m = x + w / 2;
  const r = x + w;
  return `<path d="M${x - 16} ${y + 18} Q${m} ${y - 28} ${r + 16} ${y + 18} L${r} ${y + 34} Q${m} ${y} ${x} ${y + 34} Z" fill="${fill || "#c45c4a"}" stroke="#a8483c" stroke-width="2"/>
    <path d="M${x} ${y + 22} Q${m} ${y + 4} ${r} ${y + 22}" fill="none" stroke="#f0d7a0" stroke-width="2" opacity=".85"/>`;
}
function dressTorii(x, y, s) {
  const k = s || 1;
  return `<g transform="translate(${x},${y}) scale(${k})">
    <rect x="0" y="0" width="120" height="14" rx="4" fill="#e15b5b"/>
    <rect x="14" y="22" width="92" height="8" fill="#e15b5b"/>
    <rect x="22" y="10" width="12" height="90" fill="#e15b5b"/>
    <rect x="86" y="10" width="12" height="90" fill="#e15b5b"/>
  </g>`;
}
function dressChochin(x, y, color) {
  return `<g class="sway">
    <line x1="${x + 8}" y1="${y - 16}" x2="${x + 8}" y2="${y}" stroke="#8a5a4a" stroke-width="2"/>
    <rect x="${x}" y="${y}" width="16" height="22" rx="6" fill="${color || "#e15b5b"}"/>
    <rect x="${x + 4}" y="${y + 6}" width="8" height="8" rx="2" fill="#ffe7ae"/>
  </g>`;
}
function dressNoren(x, y, w, color) {
  return `<path class="sway" d="M${x} ${y} h${w} v28 q${-w / 4} 8 ${-w / 2} 0 q${-w / 4} 8 ${-w / 2} 0 z" fill="${color || "#f28aaa"}"/>`;
}
function dressStone(x, y) {
  return `<g>
    <rect x="${x}" y="${y}" width="18" height="8" rx="2" fill="#d7d2c8"/>
    <rect x="${x + 4}" y="${y + 8}" width="10" height="22" fill="#cfc8bc"/>
    <circle cx="${x + 9}" cy="${y - 4}" r="4" fill="#ffe7ae"/>
  </g>`;
}
function sceneDress(id) {
  const shrine = new Set(["shrine", "kanda", "inari", "neko"]);
  const temple = id === "senso";
  const alley = new Set(["nonbei", "golden", "omoide", "hoppy", "harmonica", "yoko", "alleys"]);
  const bath = id === "sento";
  const eat = new Set(["ramen", "soba", "lion", "depachika"]);
  const green = new Set(["park", "valley", "sky"]);
  const market = new Set(["nakamise", "shotengai", "yanaka", "ameyoko", "dagashi"]);
  if (temple) return dressTorii(40, 70, 1.1) + dressRoof(250, 90, 180) + dressChochin(200, 40, "#e15b5b") + dressChochin(760, 50, "#ffb15a") + dressStone(860, 160);
  if (shrine.has(id)) return dressTorii(30, 80, 1) + dressStone(820, 150) + dressRoof(620, 70, 140);
  if (alley.has(id)) return dressChochin(80, 40, "#e15b5b") + dressChochin(180, 28, "#ffb15a") + dressChochin(800, 36, "#e15b5b") + dressRoof(40, 120, 160, "#8a5a4a") + dressNoren(70, 150, 70, "#6a4038");
  if (bath) return dressRoof(80, 60, 200) + dressNoren(120, 100, 90, "#3d7ea8") + `<ellipse class="steam" cx="200" cy="40" rx="16" ry="8" fill="#fff" opacity=".7"/>`;
  if (eat.has(id)) return dressNoren(40, 80, 80, "#e15b5b") + dressRoof(500, 40, 160, "#8a5a4a") + `<ellipse class="steam" cx="160" cy="70" rx="12" ry="6" fill="#fff" opacity=".75"/>`;
  if (green.has(id)) return dressStone(70, 120) + dressStone(840, 140) + `<ellipse cx="200" cy="80" rx="28" ry="16" fill="#8ed4a8"/>`;
  if (market.has(id)) return dressRoof(20, 70, 200) + dressRoof(700, 60, 180, "#e07a4a") + dressNoren(80, 110, 80) + dressChochin(640, 30, "#ffb15a");
  if (id === "station") return dressRoof(600, 40, 220, "#d7e4f2");
  if (id === "tower") return dressChochin(60, 40, "#ffb15a");
  if (id === "gacha") return dressRoof(40, 80, 140, "#f4d2dc");
  if (id === "onigiri") return `<rect x="40" y="40" width="70" height="16" rx="2" fill="#f28aaa"/><rect x="40" y="40" width="14" height="16" fill="#fff"/><rect x="68" y="40" width="14" height="16" fill="#fff"/>`;
  if (id === "omisoka" || id === "joya" || id === "hatsuhinode" || id === "osechi" || id === "karakuri" || id === "yagiri" || id === "shibamata" || id === "dango" || id === "ningyo-yaki" || id === "amazake-yoko" || id === "suitengu" || id === "toy-shop" || id === "keyaki" || id === "xmas-chicken" || id === "konbini-chicken" || id === "cake-deliver" || id === "kakurenbo" || id === "geta" || id === "okami" || id === "xmas-patisserie" || id === "kairyo-yu" || id === "mitten-1" || id === "mitten-2" || id === "mitten-3" || id === "daikoku-yu" || id === "naka-stroll" || id === "xmas-morning" || id === "xmas-leftovers" || id === "reload-lane" || id === "bonus-track" || id === "shrine-cat" || id === "vintage" || id === "kichi-taiyaki" || id === "kagami-buy" || id === "soba-prep" || id === "kichi-menchi" || id === "harmonica-taiyaki" || id === "hachiman-mochi" || id === "kotatsu" || id === "osoji") return "";
  return dressRoof(30, 70, 120, "#f4d2dc");
}
function yearShopDecor() {
  if (typeof inWhen !== "function") return "";
  if (!inWhen({ ranges: [{ month: 12, from: 26, to: 31 }, { month: 1, from: 1, to: 7 }] })) return "";
  const outdoor = new Set(["hatsuhinode", "joya", "yagiri", "shibamata", "suitengu", "karakuri", "kotatsu", "osoji", "vintage", "kichi-taiyaki", "kagami-buy", "soba-prep", "konbini-chicken", "xmas-patisserie", "xmas-cake"]);
  if (typeof cardPlace !== "undefined" && cardPlace && outdoor.has(cardPlace.mission)) return "";
  return `<g class="year-decor" aria-hidden="true">
    <path d="M250 92 Q480 148 710 92" fill="none" stroke="#f4e2c4" stroke-width="10" stroke-linecap="round"/>
    <path d="M250 92 Q480 148 710 92" fill="none" stroke="#e7c48a" stroke-width="4"/>
    <path d="M468 128 l12 34 12 -34" fill="#e15b5b"/>
    <circle cx="480" cy="126" r="7" fill="#fff6ea"/>
    <g transform="translate(78,318)">
      <rect x="18" y="48" width="12" height="62" rx="2" fill="#2f6b45"/>
      <path d="M-8 58 L24 8 L56 58 Z" fill="#3d7a52"/>
      <path d="M2 40 L24 0 L46 40 Z" fill="#4f9464"/>
      <rect x="8" y="104" width="32" height="10" rx="2" fill="#e7c48a"/>
    </g>
    <g transform="translate(820,318)">
      <rect x="18" y="48" width="12" height="62" rx="2" fill="#2f6b45"/>
      <path d="M-8 58 L24 8 L56 58 Z" fill="#3d7a52"/>
      <path d="M2 40 L24 0 L46 40 Z" fill="#4f9464"/>
      <rect x="8" y="104" width="32" height="10" rx="2" fill="#e7c48a"/>
    </g>
  </g>`;
}
function renderScene(missionId) {
  const build = SCENE_BUILDERS[missionId] || SCENE_BUILDERS.scramble;
  return build().replace("</svg>", sceneDress(missionId) + yearShopDecor() + "</svg>");
}
SCENE_BUILDERS.yuyake = function () {
  return stage("yuyake", "#f0a070", "#e7c48a", `
      <rect x="80" y="180" width="800" height="18" fill="#c4b8a8"/>
      <rect x="120" y="220" width="720" height="16" fill="#d7c4a8"/>
      <rect x="160" y="260" width="640" height="16" fill="#c4b8a8"/>
      <ellipse cx="240" cy="210" rx="16" ry="8" fill="#f4b7c8"/>
      <ellipse cx="520" cy="250" rx="18" ry="8" fill="#e7c48a"/>
      <ellipse cx="700" cy="248" rx="14" ry="7" fill="#fff"/>
      ${hero(820, 460, 0.75)}
      ${sign("夕焼")}`);
};
SCENE_BUILDERS["cat-sketch"] = function () {
  return stage("cats", "#fff1df", "#f4b7c8", `
      <rect x="80" y="200" width="160" height="20" fill="#c4b8a8"/>
      <ellipse cx="140" cy="190" rx="18" ry="8" fill="#f4b7c8"/>
      <rect x="400" y="160" width="120" height="16" fill="#e7c9a8"/>
      <ellipse cx="450" cy="150" rx="16" ry="8" fill="#e7c48a"/>
      <ellipse cx="700" cy="180" rx="20" ry="9" fill="#fff"/>
      ${hero(200, 470, 0.8)}
      ${sign("写生")}`);
};
SCENE_BUILDERS["hana-shop"] = SCENE_BUILDERS["hana-carve"] = function () {
  return stage("hana", "#fff6ea", "#c45c4a", `
      <rect x="180" y="160" width="200" height="120" fill="#f3e2cf"/>
      <rect x="220" y="200" width="40" height="28" fill="#e07a4a"/>
      <rect x="280" y="200" width="40" height="28" fill="#ffe08a"/>
      ${hero(640, 480, 0.85)}
      ${sign("判子")}`);
};
SCENE_BUILDERS["nezu-lane"] = function () {
  return stage("nezu", "#e7f0d8", "#e15b5b", `
      ${dressTorii(220, 70, 1)}
      <rect x="80" y="220" width="90" height="70" rx="8" fill="#f7efe4"/>
      <rect x="700" y="200" width="80" height="80" rx="8" fill="#fff"/>
      ${hero(480, 470, 0.8)}
      ${sign("根津")}`);
};
SCENE_BUILDERS["gen-wait"] = SCENE_BUILDERS.yagiri;
SCENE_BUILDERS["gen-fare"] = SCENE_BUILDERS.yagiri;
SCENE_BUILDERS["soup-curry"] = SCENE_BUILDERS.curry;
SCENE_BUILDERS.present = SCENE_BUILDERS.kotatsu;
SCENE_BUILDERS.manju = SCENE_BUILDERS["manju-back"] = function () {
  return stage("manju", "#fff1df", "#e7c48a", `
      <ellipse class="steam" cx="200" cy="180" rx="16" ry="6" fill="#fff"/>
      <circle cx="200" cy="220" r="22" fill="#f7efe4" stroke="#e7c9a8"/>
      <ellipse cx="360" cy="250" rx="18" ry="8" fill="#f4b7c8"/>
      ${hero(640, 480, 0.85)}
      ${sign("饅頭")}`);
};
SCENE_BUILDERS.michikusa = SCENE_BUILDERS.hyogo;
SCENE_BUILDERS["toji-walk"] = function () {
  return stage("toji", "#1e2744", "#ffb15a", `
      <rect class="lantern-glow" x="80" y="40" width="16" height="28" rx="6" fill="#e15b5b"/>
      <rect class="lantern-glow" x="200" y="50" width="16" height="28" rx="6" fill="#ffb15a"/>
      <rect class="lantern-glow" x="320" y="36" width="16" height="28" rx="6" fill="#e15b5b"/>
      <rect class="lantern-glow" x="440" y="48" width="16" height="28" rx="6" fill="#ffb15a"/>
      ${hero(620, 470, 0.85)}
      ${sign("冬至")}`);
};
SCENE_BUILDERS["kissa-kichi"] = function () {
  return stage("kissa-kichi", "#3a2a28", "#c4a35a", `
      <rect x="0" y="0" width="960" height="540" fill="#5a4034"/>
      <rect x="40" y="40" width="880" height="360" rx="18" fill="#6b4a3a"/>
      <rect x="70" y="70" width="220" height="150" rx="8" fill="#f7e7c4"/>
      <path d="M70 145 h220 M180 70 v150" stroke="#e4c99a" stroke-width="3"/>
      <ellipse cx="760" cy="92" rx="34" ry="18" fill="#ffe7ae" opacity=".9"/>
      <rect x="752" y="92" width="16" height="70" fill="#c4a35a"/>
      <circle cx="760" cy="168" r="16" fill="#ffb15a"/>
      <rect x="120" y="300" width="520" height="28" rx="6" fill="#8a5a4a"/>
      <rect x="150" y="250" width="90" height="50" rx="8" fill="#c4a35a"/>
      <ellipse cx="250" cy="236" rx="18" ry="28" fill="#d5ecff" opacity=".85"/>
      <rect x="242" y="206" width="16" height="22" rx="4" fill="#e7eef4"/>
      <ellipse class="steam" cx="250" cy="188" rx="12" ry="5" fill="#fff"/>
      <ellipse cx="430" cy="292" rx="22" ry="10" fill="#fff6ea"/>
      <rect x="418" y="268" width="24" height="24" rx="6" fill="#fff"/>
      ${kitty(560, 300, 0.85, "#f0a050")}
      <path d="M548 292 q8 6 16 0" fill="none" stroke="#5c4652" stroke-width="1.4"/>
      ${hero(700, 500, 0.82)}
      ${sign("珈琲")}`);
};
SCENE_BUILDERS["amazake-yoko"] = function () {
  return stage("amazake-yoko", "#f7efe4", "#e7c48a", `
      <rect x="0" y="300" width="960" height="240" fill="#efe0c8"/>
      ${dressRoof(40, 70, 200, "#c45c4a")}
      ${dressRoof(270, 86, 170, "#8a5a4a")}
      ${dressRoof(470, 64, 190, "#e07a4a")}
      <rect x="56" y="128" width="176" height="190" rx="12" fill="#fff6ea"/>
      <rect x="286" y="140" width="150" height="178" rx="12" fill="#fff"/>
      <rect x="486" y="122" width="168" height="196" rx="12" fill="#fff8f2"/>
      ${dressNoren(78, 140, 80, "#c45c4a")}
      ${dressNoren(310, 152, 70, "#e07a4a")}
      ${dressNoren(510, 134, 76, "#c4a35a")}
      <rect x="96" y="230" width="36" height="28" rx="6" fill="#f7efe4"/>
      <ellipse class="steam" cx="114" cy="220" rx="12" ry="5" fill="#fff"/>
      ${steam(150, 118, 0.1)}
      ${steam(360, 128, 0.4)}
      ${dressChochin(250, 50, "#e15b5b")}
      ${dressChochin(450, 42, "#ffb15a")}
      ${person(240, 280, "#f4b7c8", 0.1)}
      ${person(430, 286, "#b7ead4", 0.3)}
      ${hero(720, 500, 0.82)}
      ${sign("甘酒横丁")}`);
};
SCENE_BUILDERS["ningyo-yaki"] = function () {
  return stage("ningyo-yaki", "#3a2a28", "#c4a35a", `
      <rect x="0" y="0" width="960" height="540" fill="#4e382e"/>
      <rect x="28" y="24" width="904" height="400" rx="20" fill="#6b4a3a"/>
      <rect x="52" y="48" width="210" height="150" rx="8" fill="#f7e7c4"/>
      <path d="M52 123 h210 M157 48 v150" stroke="#e4c99a" stroke-width="3"/>
      <rect x="290" y="56" width="150" height="90" rx="8" fill="#8a5a4a"/>
      <circle cx="320" cy="100" r="16" fill="#f0c36a"/>
      <circle cx="360" cy="100" r="16" fill="#e7b83a"/>
      <circle cx="400" cy="100" r="16" fill="#ffe08a"/>
      <ellipse cx="760" cy="78" rx="36" ry="18" fill="#ffe7ae"/>
      <rect x="750" y="78" width="18" height="78" fill="#c4a35a"/>
      <circle cx="759" cy="164" r="18" fill="#ffb15a"/>
      <rect x="70" y="250" width="560" height="26" rx="6" fill="#8a5a4a"/>
      <rect x="96" y="286" width="340" height="86" rx="16" fill="#7a4e3e"/>
      <circle cx="150" cy="328" r="24" fill="#f0c36a"/>
      <circle cx="214" cy="328" r="24" fill="#e7b83a"/>
      <circle cx="278" cy="328" r="24" fill="#f0c36a"/>
      <circle cx="342" cy="328" r="24" fill="#ffe08a"/>
      <circle cx="142" cy="322" r="2.6" fill="#5c4652"/>
      <circle cx="158" cy="322" r="2.6" fill="#5c4652"/>
      <path d="M142 338 q8 6 16 0" fill="none" stroke="#c47a88" stroke-width="1.8"/>
      <circle cx="206" cy="322" r="2.6" fill="#5c4652"/>
      <circle cx="222" cy="322" r="2.6" fill="#5c4652"/>
      <circle cx="270" cy="322" r="2.6" fill="#5c4652"/>
      <circle cx="286" cy="322" r="2.6" fill="#5c4652"/>
      ${steam(210, 250, 0.1)}
      ${steam(310, 244, 0.35)}
      ${steam(390, 248, 0.55)}
      <rect x="460" y="196" width="86" height="48" rx="8" fill="#fff6ea"/>
      <rect x="476" y="180" width="54" height="18" rx="4" fill="#e7c48a"/>
      ${person(560, 246, "#f4b7c8", 0.15)}
      ${dressNoren(70, 210, 70, "#e07a4a")}
      ${hero(720, 500, 0.8)}
      ${sign("人形焼")}`);
};
SCENE_BUILDERS.suitengu = function () {
  return stage("suitengu", "#d7e8f2", "#f7efe4", `
      <rect x="0" y="310" width="960" height="230" fill="#efe6d4"/>
      ${dressTorii(150, 70, 1.2)}
      ${dressRoof(430, 78, 220, "#c45c4a")}
      <rect x="460" y="140" width="180" height="130" rx="8" fill="#fff6ea"/>
      <rect x="500" y="170" width="40" height="70" fill="#e7c48a"/>
      <rect x="560" y="170" width="40" height="70" fill="#e7c48a"/>
      ${dressStone(120, 250)}
      ${dressStone(780, 246)}
      ${dressChochin(400, 60, "#e15b5b")}
      ${dressChochin(680, 54, "#ffb15a")}
      ${tree(80, 180, 0.9, "#8ed4a8")}
      ${hero(700, 500, 0.84)}
      ${sign("水天宮")}`);
};
SCENE_BUILDERS.karakuri = function () {
  return stage("karakuri", "#1e2744", "#ffe08a", `
      <rect x="300" y="80" width="220" height="280" rx="12" fill="#8a5a4a"/>
      <circle cx="410" cy="150" r="36" fill="#fff6ea" stroke="#c4a35a" stroke-width="6"/>
      <rect class="sway" x="340" y="220" width="36" height="50" rx="8" fill="#f4b7c8"/>
      <rect class="sway" x="444" y="220" width="36" height="50" rx="8" fill="#f0c36a"/>
      ${hero(680, 490, 0.85)}
      ${sign("からくり")}`);
};
SCENE_BUILDERS["toy-shop"] = function () {
  return stage("toy-shop", "#3a2a28", "#c4a35a", `
      <rect x="0" y="0" width="960" height="540" fill="#5a4034"/>
      <rect x="36" y="28" width="888" height="390" rx="18" fill="#6d4c3c"/>
      <rect x="60" y="52" width="280" height="250" rx="10" fill="#7a5644"/>
      <rect x="76" y="78" width="248" height="14" rx="4" fill="#e7c48a"/>
      <rect x="76" y="150" width="248" height="14" rx="4" fill="#e7c48a"/>
      <rect x="76" y="222" width="248" height="14" rx="4" fill="#e7c48a"/>
      <circle cx="110" cy="64" r="12" fill="#f0a050"/>
      <rect x="104" y="70" width="12" height="22" rx="3" fill="#c4a35a"/>
      <circle cx="160" cy="132" r="16" fill="#e15b5b"/>
      <circle cx="154" cy="128" r="2" fill="#5c4652"/>
      <circle cx="166" cy="128" r="2" fill="#5c4652"/>
      <rect x="210" y="112" width="22" height="34" rx="6" fill="#d5ecff"/>
      <circle cx="270" cy="200" r="14" fill="#f4b7c8"/>
      <rect x="300" y="186" width="20" height="28" rx="4" fill="#b7ead4"/>
      <ellipse cx="760" cy="80" rx="30" ry="16" fill="#ffe7ae"/>
      <rect x="752" y="80" width="16" height="60" fill="#c4a35a"/>
      <circle cx="760" cy="148" r="14" fill="#ffb15a"/>
      ${person(430, 250, "#f4b7c8", 0.1)}
      ${hero(700, 500, 0.82)}
      ${sign("玩具")}`);
};
SCENE_BUILDERS.hatsuhinode = function () {
  const soon = typeof sunrisePhase === "function" && sunrisePhase() === "soon";
  return stage("hatsuhinode", soon ? "#12182c" : "#1e2744", soon ? "#3d5a80" : "#ffb15a", `
      <rect x="0" y="280" width="960" height="260" fill="${soon ? "#1d3d5c" : "#3d6f96"}"/>
      ${soon ? `<circle cx="180" cy="70" r="2" fill="#fff"/><circle cx="260" cy="48" r="2" fill="#fff"/><circle cx="700" cy="60" r="2" fill="#fff"/>` : `<ellipse cx="480" cy="300" rx="220" ry="28" fill="#ffb15a" opacity=".45"/><circle cx="480" cy="250" r="54" fill="#ffe08a"/><circle cx="480" cy="250" r="34" fill="#fff6d0"/>`}
      <rect x="0" y="340" width="960" height="40" fill="#c4b8a8"/>
      ${person(220, 360, "#f4b7c8", 0.1)}
      ${person(280, 368, "#b7ead4", 0.3)}
      ${hero(640, 500, 0.84)}
      ${sign("初日の出")}`);
};
SCENE_BUILDERS.osechi = function () {
  return stage("osechi", "#2a2438", "#e07a4a", `
      <rect x="40" y="40" width="880" height="460" rx="8" fill="#f3e2cf"/>
      <rect x="70" y="70" width="220" height="140" rx="6" fill="#9fd4f2"/>
      <rect x="300" y="220" width="220" height="140" rx="8" fill="#c45c4a"/>
      <rect x="318" y="238" width="184" height="104" rx="4" fill="#fff6ea"/>
      <circle cx="360" cy="270" r="12" fill="#f0c36a"/>
      <circle cx="410" cy="286" r="12" fill="#7dbe8a"/>
      <circle cx="456" cy="268" r="12" fill="#e15b5b"/>
      ${hero(640, 500, 0.84)}
      ${sign("おせち")}`);
};
SCENE_BUILDERS["xmas-lights"] = function () {
  return stage("xmas-lights", "#1a2038", "#3a4a68", `
      <rect x="0" y="330" width="960" height="40" fill="#3a4258"/>
      ${[0, 1, 2, 3].map((i) => `<rect x="${110 + i * 170}" y="200" width="16" height="130" fill="#6a5348"/><ellipse cx="${118 + i * 170}" cy="160" rx="48" ry="78" fill="#3d4a38"/><circle class="twinkle" cx="${96 + i * 170}" cy="140" r="5" fill="#ffe7ae"/><circle class="twinkle" cx="${140 + i * 170}" cy="170" r="4" fill="#f0c36a"/><circle class="twinkle" cx="${118 + i * 170}" cy="200" r="4" fill="#fff6d0"/>`).join("")}
      ${dressChochin(80, 70, "#ffb15a")}
      ${hero(760, 490, 0.82)}
      ${sign("仲通り")}`);
};
SCENE_BUILDERS["xmas-cake"] = SCENE_BUILDERS["xmas-patisserie"] = function () {
  return stage("xmas-cake", "#3a2a28", "#c4a35a", `
      <rect x="0" y="0" width="960" height="540" fill="#5a4034"/>
      <rect x="28" y="24" width="904" height="400" rx="20" fill="#6d4c3c"/>
      <rect x="52" y="48" width="250" height="170" rx="8" fill="#f7e7c4"/>
      <path d="M52 133 h250 M177 48 v170" stroke="#e4c99a" stroke-width="3"/>
      <rect x="330" y="56" width="180" height="100" rx="8" fill="#8a5a4a"/>
      <circle cx="360" cy="106" r="16" fill="#fff"/>
      <circle cx="400" cy="106" r="16" fill="#f4b7c8"/>
      <circle cx="440" cy="106" r="16" fill="#ffe08a"/>
      <ellipse cx="760" cy="78" rx="36" ry="18" fill="#ffe7ae"/>
      <rect x="750" y="78" width="18" height="78" fill="#c4a35a"/>
      <circle cx="759" cy="164" r="18" fill="#ffb15a"/>
      <rect x="70" y="250" width="560" height="26" rx="6" fill="#8a5a4a"/>
      <rect x="110" y="286" width="260" height="96" rx="16" fill="#fff"/>
      <ellipse cx="240" cy="286" rx="120" ry="18" fill="#fff6ea"/>
      <circle cx="170" cy="268" r="16" fill="#e15b5b"/>
      <circle cx="220" cy="258" r="16" fill="#e15b5b"/>
      <circle cx="270" cy="268" r="16" fill="#e15b5b"/>
      <circle cx="320" cy="262" r="14" fill="#e15b5b"/>
      <rect x="236" y="214" width="8" height="36" rx="2" fill="#ffe08a"/>
      <ellipse class="steam" cx="240" cy="200" rx="10" ry="5" fill="#fff"/>
      ${steam(200, 230, 0.1)}
      ${person(500, 246, "#f4b7c8", 0.15)}
      ${hero(720, 500, 0.8)}
      ${sign("苺")}`);
};
SCENE_BUILDERS.keyaki = function () {
  return stage("keyaki", "#12182c", "#3a5a88", `
      ${[0, 1, 2, 3].map((i) => `<rect x="${120 + i * 170}" y="210" width="18" height="120" fill="#6a5348"/><ellipse cx="${129 + i * 170}" cy="170" rx="54" ry="70" fill="#2f4f86"/><circle class="twinkle" cx="${110 + i * 170}" cy="150" r="5" fill="#b9d4ff"/><circle class="twinkle" cx="${148 + i * 170}" cy="180" r="4" fill="#8eb6ff"/><circle class="twinkle" cx="${126 + i * 170}" cy="200" r="4" fill="#d7e8ff"/>`).join("")}
      ${hero(760, 490, 0.82)}
      ${sign("けやき坂")}`);
};
SCENE_BUILDERS["light-walk"] = SCENE_BUILDERS["xmas-lights"];
SCENE_BUILDERS["xmas-chicken"] = function () {
  return stage("xmas-chicken", "#fff1df", "#e7c48a", `
      ${dressRoof(60, 48, 280, "#c45c4a")}
      <rect x="84" y="120" width="250" height="190" rx="14" fill="#fff6ea"/>
      ${dressNoren(120, 132, 90, "#e15b5b")}
      <rect x="130" y="220" width="120" height="70" rx="10" fill="#e15b5b"/>
      <rect x="146" y="206" width="88" height="18" rx="6" fill="#c45c4a"/>
      ${steam(190, 190, 0.1)}
      ${dressChochin(340, 70, "#ffb15a")}
      ${person(300, 250, "#f4b7c8", 0.2)}
      ${hero(640, 490, 0.85)}
      ${sign("チキン")}`);
};
SCENE_BUILDERS.kakurenbo = function () {
  return stage("kakurenbo", "#efe6d4", "#c4b8a8", `
      <rect x="0" y="290" width="960" height="90" fill="#cfc3b4"/>
      ${[0, 1, 2, 3, 4, 5, 6].map((i) => `<ellipse cx="${70 + i * 64}" cy="${328 + (i % 2) * 12}" rx="24" ry="11" fill="#b7aa9c"/>`).join("")}
      ${dressRoof(40, 48, 150, "#8a5a4a")}
      ${dressRoof(220, 40, 140, "#c45c4a")}
      <rect x="58" y="110" width="120" height="180" rx="8" fill="#fff6ea"/>
      <rect x="238" y="104" width="110" height="186" rx="8" fill="#f7efe4"/>
      ${dressNoren(78, 120, 70, "#3d5a80")}
      ${dressChochin(190, 56, "#ffb15a")}
      ${kitty(430, 286, 1.45, "#f0a050")}
      ${hero(700, 490, 0.82)}
      ${sign("かくれんぼ")}`);
};
SCENE_BUILDERS.geta = function () {
  return stage("geta", "#1e2744", "#e7c48a", `
      ${dressRoof(40, 70, 180, "#8a5a4a")}
      ${dressRoof(250, 86, 160, "#c45c4a")}
      <rect x="0" y="310" width="960" height="70" fill="#c4b8a8"/>
      ${dressChochin(160, 50, "#e15b5b")}
      ${dressChochin(300, 42, "#ffb15a")}
      ${person(360, 280, "#f4b7c8", 0.15)}
      ${hero(640, 490, 0.85)}
      ${sign("下駄")}`);
};
SCENE_BUILDERS["konbini-chicken"] = function () {
  return stage("konbini-chicken", "#3a2a28", "#c4a35a", `
      <rect x="0" y="0" width="960" height="540" fill="#f4efe6"/>
      <rect x="28" y="24" width="904" height="400" rx="18" fill="#fff"/>
      <rect x="28" y="24" width="904" height="52" fill="#e15b5b"/>
      <rect x="52" y="40" width="90" height="16" rx="4" fill="#fff"/>
      <rect x="160" y="40" width="70" height="16" rx="4" fill="#ffe08a"/>
      <rect x="60" y="100" width="280" height="200" rx="10" fill="#f7efe4"/>
      <rect x="78" y="118" width="70" height="150" rx="6" fill="#d5ecff"/>
      <rect x="160" y="118" width="70" height="150" rx="6" fill="#ffe7ae"/>
      <rect x="242" y="118" width="70" height="150" rx="6" fill="#f4d2dc"/>
      <rect x="380" y="110" width="250" height="210" rx="14" fill="#fff6ea"/>
      <rect x="410" y="150" width="190" height="120" rx="16" fill="#e15b5b"/>
      <rect x="430" y="132" width="150" height="24" rx="8" fill="#c45c4a"/>
      <circle cx="460" cy="210" r="16" fill="#f0c36a"/>
      <circle cx="500" cy="218" r="16" fill="#e7b83a"/>
      <circle cx="540" cy="208" r="16" fill="#f0c36a"/>
      ${steam(500, 120, 0.1)}
      ${steam(540, 116, 0.35)}
      <rect x="660" y="250" width="200" height="22" rx="6" fill="#8a5a4a"/>
      ${dressChochin(700, 70, "#ffb15a")}
      ${person(640, 246, "#f4b7c8", 0.15)}
      ${hero(760, 500, 0.8)}
      ${sign("チキン")}`);
};
SCENE_BUILDERS["cake-deliver"] = function () {
  return stage("cake-deliver", "#3a2a28", "#c4a35a", `
      <rect x="0" y="0" width="960" height="540" fill="#5a4034"/>
      <rect x="40" y="36" width="880" height="360" rx="18" fill="#6b4a3a"/>
      <ellipse cx="760" cy="80" rx="30" ry="16" fill="#ffe7ae"/>
      <rect x="120" y="210" width="200" height="80" rx="12" fill="#fff"/>
      <circle cx="170" cy="204" r="12" fill="#e15b5b"/>
      <circle cx="210" cy="196" r="12" fill="#e15b5b"/>
      <circle cx="250" cy="204" r="12" fill="#e15b5b"/>
      <rect x="204" y="168" width="8" height="28" rx="2" fill="#ffe08a"/>
      ${person(420, 250, "#f4b7c8", 0.1)}
      ${kitty(500, 280, 0.8, "#f0a050")}
      ${hero(700, 490, 0.82)}
      ${sign("ありがとう")}`);
};
SCENE_BUILDERS["daikoku-yu"] = function () {
  return stage("daikoku-yu", "#d7e8f2", "#fff6ea", `
      <rect x="0" y="0" width="960" height="540" fill="#d7e8f2"/>
      ${dressRoof(40, 36, 260, "#6a8aa0")}
      <rect x="70" y="108" width="220" height="150" fill="#f7efe4"/>
      ${dressNoren(104, 100, 100, "#3d7ea8")}
      <path d="M100 220 L180 150 L260 220 Z" fill="#6aa4c8"/>
      <path d="M150 176 L180 150 L210 176 L198 180 L180 160 L162 180 Z" fill="#fff"/>
      <ellipse cx="500" cy="350" rx="110" ry="32" fill="#f0c36a"/>
      <ellipse cx="470" cy="338" rx="16" ry="10" fill="#ffe08a"/>
      <rect x="600" y="250" width="36" height="28" rx="6" fill="#c4a35a"/>
      <rect x="608" y="236" width="20" height="16" rx="4" fill="#e7c48a"/>
      ${steam(490, 300, 0.1)}
      ${steam(540, 290, 0.4)}
      <rect x="640" y="300" width="26" height="48" rx="6" fill="#fff"/>
      ${hero(740, 500, 0.82)}
      ${sign("大黒湯")}`);
};
SCENE_BUILDERS["mitten-1"] = SCENE_BUILDERS["mitten-2"] = SCENE_BUILDERS["mitten-3"] = function () {
  return stage("mitten", "#efe6d4", "#e7c48a", `
      ${dressRoof(24, 40, 200, "#c45c4a")}
      ${dressRoof(250, 52, 180, "#8a5a4a")}
      ${dressRoof(460, 44, 170, "#e07a4a")}
      <rect x="42" y="112" width="176" height="186" rx="12" fill="#fff6ea"/>
      <rect x="268" y="122" width="156" height="176" rx="12" fill="#fff"/>
      <rect x="478" y="114" width="150" height="184" rx="12" fill="#fff8f2"/>
      ${dressNoren(70, 124, 80, "#c45c4a")}
      ${dressNoren(292, 134, 70, "#e07a4a")}
      <rect x="0" y="310" width="960" height="56" fill="#cfc3b4"/>
      <ellipse class="sway" cx="250" cy="286" rx="36" ry="24" fill="#e15b5b"/>
      <ellipse class="sway" cx="318" cy="292" rx="36" ry="24" fill="#c45c4a"/>
      <path d="M232 286 q18 12 36 0" fill="none" stroke="#fff6ea" stroke-width="2"/>
      <path d="M300 292 q18 12 36 0" fill="none" stroke="#fff6ea" stroke-width="2"/>
      ${dressChochin(200, 50, "#ffb15a")}
      ${dressChochin(430, 46, "#e15b5b")}
      ${person(500, 270, "#b7ead4", 0.2)}
      ${hero(720, 490, 0.82)}
      ${sign("ミトン")}`);
};
SCENE_BUILDERS["naka-stroll"] = SCENE_BUILDERS["xmas-lights"];
SCENE_BUILDERS["xmas-morning"] = function () {
  return stage("xmas-morning", "#2a2438", "#e7c48a", `
      <rect x="40" y="40" width="880" height="420" rx="8" fill="#f3e2cf"/>
      <rect x="80" y="80" width="200" height="140" rx="6" fill="#9fd4f2"/>
      <rect x="360" y="250" width="70" height="50" rx="8" fill="#e15b5b"/>
      <rect x="388" y="230" width="14" height="24" fill="#ffe08a"/>
      ${hero(640, 490, 0.84)}
      ${sign("朝")}`);
};
SCENE_BUILDERS["xmas-leftovers"] = SCENE_BUILDERS["xmas-morning"];
SCENE_BUILDERS["reload-lane"] = SCENE_BUILDERS["bonus-track"] = function () {
  return stage("reload-lane", "#f7efe4", "#e7c48a", `
      ${dressRoof(40, 60, 180, "#c45c4a")}
      ${dressRoof(250, 74, 160, "#8a5a4a")}
      ${dressRoof(440, 56, 170, "#e07a4a")}
      <rect x="58" y="128" width="150" height="160" rx="12" fill="#fff6ea"/>
      <rect x="268" y="140" width="130" height="148" rx="12" fill="#fff"/>
      <rect x="458" y="124" width="140" height="164" rx="12" fill="#fff8f2"/>
      <circle cx="100" cy="190" r="4" fill="#5c4652"/>
      <circle cx="130" cy="190" r="4" fill="#5c4652"/>
      <circle cx="310" cy="200" r="4" fill="#5c4652"/>
      <circle cx="340" cy="200" r="4" fill="#5c4652"/>
      ${hero(720, 490, 0.82)}
      ${sign("下北沢")}`);
};
SCENE_BUILDERS["shrine-cat"] = function () {
  return stage("shrine-cat", "#e7c48a", "#c4a35a", `
      ${dressTorii(40, 50, 1.25)}
      ${dressRoof(400, 60, 230, "#8a5a4a")}
      <rect x="430" y="128" width="180" height="140" rx="8" fill="#fff6ea"/>
      <rect x="470" y="160" width="40" height="80" fill="#e7c48a"/>
      <rect x="530" y="160" width="40" height="80" fill="#e7c48a"/>
      ${dressStone(120, 250)}
      ${dressStone(200, 258)}
      <rect x="0" y="310" width="960" height="50" fill="#cfc3b4"/>
      ${kitty(340, 292, 1.55, "#f0a050")}
      ${dressChochin(280, 64, "#ffb15a")}
      ${dressChochin(360, 58, "#e15b5b")}
      ${tree(80, 180, 0.9, "#8ed4a8")}
      ${hero(700, 490, 0.82)}
      ${sign("猫")}`);
};
SCENE_BUILDERS.vintageFit = function () {
  return stage("vintage", "#3a2a28", "#c4a35a", `
      <rect x="0" y="0" width="960" height="540" fill="#5a4034"/>
      <rect x="28" y="24" width="904" height="400" rx="18" fill="#6d4c3c"/>
      <rect x="56" y="46" width="150" height="300" rx="8" fill="#e07a96"/>
      <path d="M56 46 q75 36 150 0" fill="#c45c6a"/>
      <rect x="230" y="58" width="210" height="270" rx="10" fill="#c4a35a"/>
      <rect x="244" y="72" width="182" height="242" rx="8" fill="#eef6ff"/>
      <g opacity=".72" transform="translate(430,150) scale(-0.72,0.72)">${hero(0, 148, 1)}</g>
      <rect x="500" y="78" width="16" height="200" fill="#c4844a"/>
      <rect x="700" y="78" width="16" height="200" fill="#c4844a"/>
      <path d="M508 108 h200" stroke="#5c4652" stroke-width="3"/>
      <path d="M540 108 v50" stroke="#7ec8f0" stroke-width="10"/>
      <path d="M590 108 v62" stroke="#ffb7c8" stroke-width="10"/>
      <path d="M640 108 v44" stroke="#ffe7ae" stroke-width="10"/>
      <ellipse cx="800" cy="78" rx="28" ry="14" fill="#ffe7ae"/>
      <g class="fit-turn">${hero(560, 360, 1.05)}</g>
      ${sign("試着")}`);
};
SCENE_BUILDERS.vintage = SCENE_BUILDERS.vintageFit;
SCENE_BUILDERS["kichi-taiyaki"] = function () {
  return stage("kichi-taiyaki", "#3a2a28", "#c4a35a", `
      <rect x="0" y="0" width="960" height="540" fill="#5a4034"/>
      <rect x="28" y="24" width="904" height="400" rx="18" fill="#6d4c3c"/>
      <rect x="52" y="48" width="220" height="150" rx="8" fill="#f7e7c4"/>
      <ellipse cx="760" cy="78" rx="32" ry="16" fill="#ffe7ae"/>
      <rect x="90" y="230" width="420" height="28" rx="6" fill="#8a5a4a"/>
      <rect x="120" y="268" width="280" height="80" rx="14" fill="#7a4e3e"/>
      <ellipse cx="180" cy="308" rx="34" ry="18" fill="#f0c36a"/>
      <ellipse cx="250" cy="308" rx="34" ry="18" fill="#e7b83a"/>
      <ellipse cx="320" cy="308" rx="34" ry="18" fill="#f0c36a"/>
      ${steam(250, 240, 0.1)}
      ${person(470, 246, "#f4b7c8", 0.1)}
      ${hero(720, 500, 0.8)}
      ${sign("たい焼き")}`);
};
SCENE_BUILDERS["harmonica-taiyaki"] = SCENE_BUILDERS["kichi-taiyaki"];
SCENE_BUILDERS["kichi-menchi"] = function () {
  return stage("kichi-menchi", "#fff1df", "#e7c48a", `
      ${dressRoof(40, 46, 260, "#c45c4a")}
      <rect x="70" y="120" width="230" height="180" rx="12" fill="#fff6ea"/>
      ${dressNoren(100, 132, 90, "#c45c4a")}
      <rect x="110" y="230" width="150" height="40" rx="8" fill="#8a5a4a"/>
      <circle cx="150" cy="248" r="16" fill="#e7b83a"/>
      <circle cx="200" cy="248" r="16" fill="#f0c36a"/>
      ${steam(180, 200, 0.1)}
      ${person(340, 260, "#f4b7c8", 0.15)}
      ${hero(700, 490, 0.82)}
      ${sign("メンチ")}`);
};
SCENE_BUILDERS["kagami-buy"] = function () {
  return stage("kagami-buy", "#3a2a28", "#c4a35a", `
      <rect x="0" y="0" width="960" height="540" fill="#f4efe6"/>
      <rect x="28" y="24" width="904" height="400" rx="18" fill="#fff"/>
      <rect x="28" y="24" width="904" height="52" fill="#e15b5b"/>
      <rect x="80" y="140" width="280" height="200" rx="12" fill="#f7efe4"/>
      <circle cx="220" cy="250" r="42" fill="#fff6ea"/>
      <circle cx="220" cy="206" r="30" fill="#fff6ea"/>
      <circle cx="220" cy="168" r="14" fill="#f0a050"/>
      ${person(430, 250, "#f4b7c8", 0.1)}
      ${hero(720, 500, 0.8)}
      ${sign("鏡餅")}`);
};
SCENE_BUILDERS["soba-prep"] = function () {
  return stage("soba-prep", "#3a2a28", "#c4a35a", `
      <rect x="0" y="0" width="960" height="540" fill="#5a4034"/>
      <rect x="28" y="24" width="904" height="400" rx="18" fill="#6d4c3c"/>
      ${dressNoren(80, 70, 120, "#3d5a80")}
      <rect x="90" y="230" width="420" height="26" rx="6" fill="#8a5a4a"/>
      <ellipse cx="220" cy="280" rx="70" ry="22" fill="#fff6ea"/>
      <path d="M170 276 q50 18 100 0" fill="none" stroke="#e7c48a" stroke-width="4"/>
      ${steam(220, 240, 0.1)}
      ${person(430, 246, "#f4b7c8", 0.15)}
      ${hero(720, 500, 0.8)}
      ${sign("したく")}`);
};
SCENE_BUILDERS["hachiman-mochi"] = function () {
  return stage("hachiman-mochi", "#e7f0d8", "#fff6ea", `
      ${dressTorii(80, 60, 1.2)}
      ${dressRoof(420, 70, 220, "#c45c4a")}
      <rect x="450" y="140" width="180" height="130" rx="8" fill="#fff6ea"/>
      <ellipse cx="280" cy="360" rx="70" ry="22" fill="#c4a35a"/>
      <ellipse cx="280" cy="348" rx="46" ry="16" fill="#fff"/>
      <rect x="400" y="250" width="14" height="70" rx="4" fill="#8a5a4a" transform="rotate(-20 407 285)"/>
      ${dressChochin(360, 60, "#e15b5b")}
      ${hero(700, 490, 0.82)}
      ${sign("餅つき")}`);
};
SCENE_BUILDERS.okami = function () {
  return stage("okami", "#2a2438", "#e07a4a", `
      ${dressRoof(50, 40, 320, "#8a5a4a")}
      <rect x="78" y="112" width="280" height="200" rx="12" fill="#fff6ea"/>
      ${dressNoren(120, 124, 120, "#3d5a80")}
      <rect x="110" y="210" width="70" height="80" rx="6" fill="#e7c48a"/>
      ${dressChochin(380, 64, "#e15b5b")}
      ${dressChochin(450, 78, "#ffb15a")}
      ${person(300, 250, "#f4b7c8", 0.1)}
      ${hero(680, 490, 0.84)}
      ${sign("鳥茶屋")}`);
};
