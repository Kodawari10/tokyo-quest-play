/* Lived-in blocks near real neighborhoods. Sprites are decoration, not extra quests.
   Offsets are meters east / north of a verified center so they sit beside the pin. */
function townOffset(lat, lng, eastM, northM) {
  return {
    lat: lat + northM / 111320,
    lng: lng + eastM / (111320 * Math.cos(lat * Math.PI / 180))
  };
}

const CLUSTER_HOUSE = {
  machiya: "lane",
  nagaya: "nagaya",
  kura: "kura",
  mansion: "mansion",
  pole: "pole",
  garden: "koi",
  sento: "bath",
  kissaten: "cup",
  arcade: "arcade",
  vend: "can",
  shrine: "torii",
  izakaya: "lantern",
  temple: "pagoda",
  fence: "fence"
};

const QUARTERS = [
  { id: "shibuya", lat: 35.6595, lng: 139.7016, row: [["mansion", -55, 48], ["vend", -18, 62], ["kissaten", 42, 36], ["pole", 18, 78], ["machiya", 70, -24]] },
  { id: "golden", lat: 35.69406, lng: 139.70469, row: [["izakaya", -40, 28], ["izakaya", 24, 36], ["pole", -10, 60], ["machiya", 48, -18], ["vend", -48, -10]] },
  { id: "yanaka", lat: 35.72766, lng: 139.76697, row: [["machiya", -46, 22], ["kura", 20, 40], ["shrine", 52, -16], ["pole", -12, 58], ["garden", 8, -36]] },
  { id: "nezu", lat: 35.72, lng: 139.76076, row: [["shrine", -30, 24], ["machiya", 36, 18], ["kura", 10, -32], ["pole", -40, -8]] },
  { id: "asakusa", lat: 35.7124, lng: 139.7965, row: [["temple", -36, 20], ["arcade", 28, 34], ["izakaya", 60, -12], ["machiya", -20, -28], ["pole", 8, 56]] },
  { id: "ueno", lat: 35.7142, lng: 139.7732, row: [["garden", -24, 16], ["kura", 30, 22], ["machiya", -40, -18], ["pole", 12, -30]] },
  { id: "kagura", lat: 35.7015, lng: 139.7412, row: [["machiya", -32, 20], ["kissaten", 28, 26], ["izakaya", 8, -28], ["pole", -16, 48]] },
  { id: "shimokita", lat: 35.6616, lng: 139.6685, row: [["mansion", -28, 30], ["machiya", 34, 16], ["vend", 8, -26], ["pole", -20, 52]] },
  { id: "kichijoji", lat: 35.70314, lng: 139.58022, row: [["machiya", -30, 22], ["izakaya", 28, 18], ["vend", 8, -24], ["pole", -16, 46]] },
  { id: "ningyocho", lat: 35.68628, lng: 139.78219, row: [["machiya", -28, 20], ["kura", 26, 16], ["shrine", 8, -26], ["pole", -14, 44]] },
  { id: "shibamata", lat: 35.75796, lng: 139.87707, row: [["machiya", -30, 18], ["shrine", 28, -16], ["kura", 8, 36], ["pole", -16, 48]] }
];

let clusterMarkers = [];
let clusterKey = "";
let critterMarkers = [];
let critterAt = null;
let trainMarker = null;
let trainT = 0;

function stepCatSvg(i) {
  const fill = i === 1 ? "#f4b7c8" : i === 2 ? "#fff6ea" : "#f0a050";
  return `<svg viewBox="0 0 36 26"><ellipse cx="18" cy="16" rx="12" ry="7" fill="${fill}" stroke="#e0b080" stroke-width="1.2"/><path d="M8 10 l4 5 3-4z M28 10 l-4 5 -3-4z" fill="${fill}" stroke="#e0b080" stroke-width="1"/><path d="M13 16 q2 1.4 4 0 M21 16 q2 1.4 4 0" fill="none" stroke="#5c4652" stroke-width="1.1" stroke-linecap="round"/></svg>`;
}
function critterSvg(kind) {
  if (kind === "cat" || kind === "lounge") return `<svg viewBox="0 0 32 24"><ellipse cx="16" cy="16" rx="10" ry="6" fill="${kind === "lounge" ? "#fff" : "#f0a050"}"/><path d="M8 10 l3 4 2-3z M22 10 l-2 4 -2-3z" fill="${kind === "lounge" ? "#f7efe4" : "#f0a050"}"/></svg>`;
  if (kind === "crow") return `<svg viewBox="0 0 32 20"><ellipse cx="14" cy="12" rx="7" ry="4" fill="#3a3040"/><path d="M20 11 l8 -3 -6 3z" fill="#f0c36a"/></svg>`;
  if (kind === "pigeon") return `<svg viewBox="0 0 32 20"><ellipse cx="14" cy="12" rx="7" ry="4" fill="#d7d2c8"/><path d="M18 10 l8 -4 -6 4z" fill="#b7b0a4"/><circle cx="10" cy="11" r="1" fill="#5c4652"/></svg>`;
  if (kind === "koi") return `<svg viewBox="0 0 36 18"><ellipse cx="16" cy="9" rx="12" ry="5" fill="#f28aaa"/><path d="M26 9 l8 -5 v10z" fill="#f4b7c8"/><circle cx="8" cy="8" r="1" fill="#5c4652"/></svg>`;
  if (kind === "turtle") return `<svg viewBox="0 0 32 20"><ellipse cx="16" cy="12" rx="8" ry="5" fill="#6fbf90"/><circle cx="8" cy="12" r="3.2" fill="#8ed4a8"/></svg>`;
  if (kind === "heron") return `<svg viewBox="0 0 32 28"><path d="M16 6 v12" stroke="#fff" stroke-width="2"/><path d="M16 10 l8 -5" stroke="#fff" stroke-width="2"/><circle cx="16" cy="5" r="2" fill="#fff"/></svg>`;
  if (kind === "bike") return `<svg viewBox="0 0 36 24"><circle cx="8" cy="16" r="5" fill="none" stroke="#5c4652"/><circle cx="26" cy="16" r="5" fill="none" stroke="#5c4652"/><path d="M8 16 L16 8 L26 16" fill="none" stroke="#5c4652"/></svg>`;
  return `<svg viewBox="0 0 36 24"><rect x="6" y="8" width="22" height="10" rx="4" fill="#f4e2c4" stroke="#e0c4a0"/><circle cx="12" cy="18" r="3" fill="#5c4652"/><circle cx="24" cy="18" r="3" fill="#5c4652"/></svg>`;
}

function syncCritters() {
  if (!map || map.getZoom() < 16) {
    critterMarkers.forEach((m) => m.remove());
    critterMarkers = [];
    critterAt = null;
    return;
  }
  const h = here();
  if (critterAt && dist(h, critterAt) < 70 && critterMarkers.length) return;
  critterMarkers.forEach((m) => m.remove());
  critterMarkers = [];
  critterAt = { lat: h.lat, lng: h.lng };
  const kinds = [["cat", 28, 18], ["crow", -36, 22], ["pigeon", 40, -12], ["koi", 8, -34], ["bike", 16, -30]];
  kinds.forEach(([kind, e, n]) => {
    const at = townOffset(h.lat, h.lng, e, n);
    const el = document.createElement("div");
    el.className = "critter " + kind;
    el.innerHTML = critterSvg(kind);
    critterMarkers.push(new maplibregl.Marker({ element: el, anchor: "center" }).setLngLat([at.lng, at.lat]).addTo(map));
  });
}

const YANAKA_CAT_PATH = [
  [35.72395, 139.7701],
  [35.72384, 139.77112],
  [35.72341, 139.77107],
  [35.72303, 139.77104],
  [35.72305, 139.77184],
  [35.72289, 139.77193],
  [35.72315, 139.77267],
  [35.7234, 139.77324],
  [35.72406, 139.77279],
  [35.7249, 139.7724],
  [35.72516, 139.77193]
];
function catRouteLength() { return YANAKA_CAT_PATH.length; }
function pathPoint(path, t) {
  const n = path.length - 1;
  const f = (t % 1) * n;
  const i = Math.min(n - 1, f | 0);
  const u = f - i;
  const a = path[i];
  const b = path[i + 1];
  return [a[1] + (b[1] - a[1]) * u, a[0] + (b[0] - a[0]) * u];
}
let loungeWalkers = [];
function syncLounge() {
  if (!map) return;
  const near = map.getZoom() >= 16 && dist(here(), { lat: 35.7241, lng: 139.7716 }) < 320;
  if (!near) {
    loungeWalkers.forEach((w) => { w.el.style.display = "none"; });
    return;
  }
  if (!loungeWalkers.length) {
    for (let i = 0; i < 3; i++) {
      const el = document.createElement("div");
      el.className = "critter lounge";
      el.innerHTML = critterSvg("lounge");
      const marker = new maplibregl.Marker({ element: el, anchor: "center" }).setLngLat([139.7716, 35.7241]).addTo(map);
      loungeWalkers.push({ el: el, marker: marker, t: i * 0.33 });
    }
  }
  loungeWalkers.forEach((w) => {
    w.el.style.display = "";
    w.t = (w.t + 0.0011) % 1;
    w.marker.setLngLat(pathPoint(YANAKA_CAT_PATH, w.t));
  });
}
const KIYOSUMI_PARK = [
  [35.68122, 139.79865], [35.67966, 139.79882], [35.67916, 139.79843], [35.67863, 139.79802],
  [35.67857, 139.7981], [35.67851, 139.79805], [35.6785, 139.79791], [35.67856, 139.79777],
  [35.67866, 139.79757], [35.67895, 139.79685], [35.67919, 139.797], [35.67936, 139.79661],
  [35.6796, 139.79667], [35.6803, 139.79689], [35.68071, 139.79702], [35.68092, 139.79708],
  [35.68115, 139.79713]
];
function kiyosumiPondRing() {
  let lat = 0;
  let lng = 0;
  for (let i = 0; i < KIYOSUMI_PARK.length; i++) { lat += KIYOSUMI_PARK[i][0]; lng += KIYOSUMI_PARK[i][1]; }
  lat /= KIYOSUMI_PARK.length;
  lng /= KIYOSUMI_PARK.length;
  const ring = [];
  for (let i = 0; i < KIYOSUMI_PARK.length; i++) {
    const p = KIYOSUMI_PARK[i];
    ring.push([lat + (p[0] - lat) * 0.42, lng + (p[1] - lng) * 0.42]);
  }
  return ring;
}
const KIYOSUMI_POND = kiyosumiPondRing();
function pondPathLength() { return KIYOSUMI_POND.length; }
let pondLife = [];
let pondTick = 0;
let stepCats = [];
function syncStepCats() {
  if (!map) return;
  const dusk = state.hour >= 15 && state.hour < 19;
  const near = dusk && map.getZoom() >= 16 && dist(here(), { lat: 35.72765, lng: 139.76717 }) < 180;
  if (!near) {
    stepCats.forEach((w) => { w.el.style.display = "none"; });
    return;
  }
  if (!stepCats.length) {
    [[-26, 12], [22, -16], [34, 10]].forEach((spot, i) => {
      const el = document.createElement("div");
      el.className = "critter lounge pose-" + i;
      el.style.position = "relative";
      el.innerHTML = stepCatSvg(i);
      const at = townOffset(35.72765, 139.76717, spot[0], spot[1]);
      const marker = new maplibregl.Marker({ element: el, anchor: "center" }).setLngLat([at.lng, at.lat]).addTo(map);
      stepCats.push({ el: el, marker: marker });
    });
  }
  stepCats.forEach((w) => { w.el.style.display = ""; });
}
function syncPond() {
  if (!map) return;
  const near = map.getZoom() >= 15.6 && dist(here(), { lat: 35.67986, lng: 139.79772 }) < 280;
  if (!near) {
    pondLife.forEach((w) => { w.el.style.display = "none"; });
    return;
  }
  if (!pondLife.length) {
    ["turtle", "heron"].forEach((kind, i) => {
      const el = document.createElement("div");
      el.className = "critter " + kind;
      el.innerHTML = critterSvg(kind);
      const marker = new maplibregl.Marker({ element: el, anchor: "center" }).setLngLat([139.79772, 35.67986]).addTo(map);
      pondLife.push({ el: el, marker: marker, kind: kind, t: i * 0.45 });
    });
  }
  pondLife.forEach((w) => { w.el.style.display = ""; });
  pondTick = (pondTick + 1) % 6;
  if (pondTick) return;
  pondLife.forEach((w) => {
    w.t = (w.t + (w.kind === "heron" ? 0.008 : 0.014)) % 1;
    w.marker.setLngLat(pathPoint(KIYOSUMI_POND, w.t));
  });
}

function syncTrain() {
  if (!map) return;
  if (!trainMarker) {
    const el = document.createElement("div");
    el.className = "mini-train";
    el.textContent = "🚃";
    trainMarker = new maplibregl.Marker({ element: el, anchor: "center" }).setLngLat([139.702, 35.659]).addTo(map);
  }
  trainT = (trainT + 0.00035) % 1;
  const lat = 35.6565 + trainT * 0.01;
  const lng = 139.7012 + Math.sin(trainT * Math.PI) * 0.002;
  trainMarker.setLngLat([lng, lat]);
  const show = map.getZoom() <= 16.2;
  trainMarker.getElement().style.display = show ? "" : "none";
}

function clearClusters() {
  clusterMarkers.forEach((mk) => mk.remove());
  clusterMarkers = [];
  clusterKey = "";
}

const CROWD_LINES = {
  salary: "Almost there. The light will change.",
  student: "The randoseru is heavier on Mondays.",
  granny: "The cart has mandarins today.",
  tourist: "Is this the way to the station?",
  couple: "Let's get something warm.",
  child: "The lanterns are bigger than me.",
  yukata: "The geta are loud on this street."
};
const CROWD_COLORS = ["#f28aaa", "#7eb6d4", "#e7c48a", "#b7ead4", "#e4d4ff", "#f0a050", "#fff"];
let crowd = [];
let crowdClock = 0;

function personSvg(kind, color) {
  const coat = state.seasonPick === "fuyu" || seasonId() === "fuyu";
  const rain = !!state.rain;
  const body = coat ? "#6a7a90" : color;
  const extra = kind === "student" ? `<rect x="10" y="8" width="8" height="6" rx="1" fill="#e15b5b"/>` : kind === "granny" ? `<rect x="16" y="16" width="8" height="5" fill="#c4a35a"/>` : kind === "tourist" ? `<rect x="4" y="12" width="7" height="5" fill="#fff" stroke="#5c4652"/>` : kind === "yukata" ? `<path d="M6 14 h16 l-2 12 H8z" fill="#f4b7c8"/>` : "";
  const umbrella = rain ? `<path d="M4 6 q10 4 20 0 q-4 3 -10 3 q-6 0 -10 -3z" fill="#7eb6d4"/>` : "";
  return `<svg viewBox="0 0 28 36" aria-hidden="true">${umbrella}<circle cx="14" cy="8" r="4" fill="#ffe3cf"/>${extra}<rect x="8" y="13" width="12" height="12" rx="4" fill="${body}"/><rect x="9" y="24" width="3" height="8" rx="1" fill="#5c4652"/><rect x="16" y="24" width="3" height="8" rx="1" fill="#5c4652"/></svg>`;
}

function crowdCap() {
  const h = here();
  let n = 8;
  if (dist(h, { lat: 35.6595, lng: 139.7016 }) < 900 || dist(h, { lat: 35.6906, lng: 139.7005 }) < 900) n = 14;
  if (dist(h, { lat: 35.7276, lng: 139.767 }) < 600) n = 5;
  if (state.hour >= 22 || state.hour < 6) n = Math.max(3, Math.floor(n / 3));
  else if (state.hour >= 19) n = Math.max(4, Math.floor(n / 2));
  if (state.hour >= 17 && state.hour < 22 && dist(h, { lat: 35.694, lng: 139.705 }) < 450) n = Math.min(14, n + 3);
  return n;
}

function crowdKind(i) {
  const season = seasonId();
  const pool = ["salary", "student", "granny", "tourist", "couple", "child"];
  if (season === "natsu") pool.push("yukata", "yukata");
  if (state.hour >= 17 && state.hour < 22) pool.push("couple", "salary");
  if (state.hour < 9) pool.push("salary", "student");
  return pool[i % pool.length];
}

let roadCache = [];
let roadStamp = 0;

function refreshRoads() {
  if (!map || !map.getLayer("minor")) return;
  const box = map.getContainer();
  if (!box.clientWidth) return;
  let feats = [];
  try {
    feats = map.queryRenderedFeatures(
      [[4, 4], [box.clientWidth - 4, box.clientHeight - 4]],
      { layers: ["path", "minor", "major"] }
    );
  } catch (err) { return; }
  const lines = [];
  feats.forEach((f) => {
    const g = f.geometry;
    if (!g) return;
    const parts = g.type === "LineString" ? [g.coordinates] : g.type === "MultiLineString" ? g.coordinates : [];
    parts.forEach((coords) => { if (coords && coords.length > 1) lines.push(coords); });
  });
  if (!lines.length) return;
  const origin = here();
  const stitched = stitchRoads(lines.slice(0, 80));
  stitched.sort((a, b) => closestAlong(a, origin).d - closestAlong(b, origin).d);
  roadCache = stitched.filter((line) => closestAlong(line, origin).d < 90).slice(0, 12);
  if (!roadCache.length) roadCache = stitched.slice(0, 8);
}

function stitchRoads(lines) {
  const pool = lines.map((coords) => coords.slice());
  const out = [];
  while (pool.length) {
    let chain = pool.pop();
    let grew = true;
    let guard = 0;
    while (grew && guard < 36) {
      grew = false;
      guard += 1;
      for (let i = pool.length - 1; i >= 0; i--) {
        const line = pool[i];
        const start = chain[0];
        const end = chain[chain.length - 1];
        if (sameCorner(end, line[0])) { chain = chain.concat(line.slice(1)); pool.splice(i, 1); grew = true; break; }
        if (sameCorner(end, line[line.length - 1])) { chain = chain.concat(line.slice(0, -1).reverse()); pool.splice(i, 1); grew = true; break; }
        if (sameCorner(start, line[line.length - 1])) { chain = line.concat(chain.slice(1)); pool.splice(i, 1); grew = true; break; }
        if (sameCorner(start, line[0])) { chain = line.slice().reverse().concat(chain.slice(1)); pool.splice(i, 1); grew = true; break; }
      }
    }
    if (chain.length > 1) out.push(chain);
  }
  return out;
}

function lineMeters(coords) {
  let n = 0;
  for (let i = 0; i < coords.length - 1; i++) n += dist({ lng: coords[i][0], lat: coords[i][1] }, { lng: coords[i + 1][0], lat: coords[i + 1][1] });
  return n;
}

function walkPoint(coords, along) {
  let left = Math.max(0, along);
  for (let i = 0; i < coords.length - 1; i++) {
    const a = coords[i];
    const b = coords[i + 1];
    const len = dist({ lng: a[0], lat: a[1] }, { lng: b[0], lat: b[1] }) || 0.01;
    if (left <= len) {
      const t = left / len;
      const lng = a[0] + (b[0] - a[0]) * t;
      const lat = a[1] + (b[1] - a[1]) * t;
      const east = (b[0] - a[0]) * mLng(lat);
      const north = (b[1] - a[1]) * M_LAT;
      const hyp = Math.hypot(east, north) || 1;
      return { lng: lng, lat: lat, sideE: -north / hyp, sideN: east / hyp, fwdE: east / hyp, fwdN: north / hyp };
    }
    left -= len;
  }
  const last = coords[coords.length - 1];
  return { lng: last[0], lat: last[1], sideE: 1, sideN: 0, fwdE: 0, fwdN: 1 };
}

function sameCorner(a, b) {
  return dist({ lng: a[0], lat: a[1] }, { lng: b[0], lat: b[1] }) < 28;
}

function distToSegment(origin, a, b) {
  const ax = (a[0] - origin.lng) * mLng(origin.lat);
  const ay = (a[1] - origin.lat) * M_LAT;
  const bx = (b[0] - origin.lng) * mLng(origin.lat);
  const by = (b[1] - origin.lat) * M_LAT;
  const dx = bx - ax;
  const dy = by - ay;
  const len2 = dx * dx + dy * dy || 1;
  const t = Math.max(0, Math.min(1, -(ax * dx + ay * dy) / len2));
  return { d: Math.hypot(ax + dx * t, ay + dy * t), t: t };
}

function closestAlong(coords, origin) {
  let best = { d: Infinity, along: 0 };
  let acc = 0;
  for (let i = 0; i < coords.length - 1; i++) {
    const a = coords[i];
    const b = coords[i + 1];
    const len = dist({ lng: a[0], lat: a[1] }, { lng: b[0], lat: b[1] }) || 0.01;
    const hit = distToSegment(origin, a, b);
    if (hit.d < best.d) best = { d: hit.d, along: acc + len * hit.t };
    acc += len;
  }
  return best;
}

function assignSidewalk(p, i) {
  if (performance.now() - roadStamp > 2000) { refreshRoads(); roadStamp = performance.now(); }
  p.kind = crowdKind(i);
  const color = CROWD_COLORS[i % CROWD_COLORS.length];
  const body = p.body;
  if (p.kind === "couple") {
    p.el.classList.add("couple");
    body.innerHTML = personSvg("couple", color) + '<svg class="arms" viewBox="0 0 28 16" aria-hidden="true"><path class="arm l" d="M2 10 q6 -6 10 0" fill="none" stroke="#ffe3cf" stroke-width="2.4" stroke-linecap="round"/><path class="arm r" d="M26 10 q-6 -6 -10 0" fill="none" stroke="#ffe3cf" stroke-width="2.4" stroke-linecap="round"/><circle cx="14" cy="10" r="2.3" fill="#ffe3cf"/></svg>' + personSvg("couple", CROWD_COLORS[(i + 3) % CROWD_COLORS.length]);
  } else {
    p.el.classList.remove("couple");
    body.innerHTML = personSvg(p.kind, color);
  }
  p.el.dataset.line = CROWD_LINES[p.kind] || "Just walking.";
  p.el.dataset.gait = p.kind;
  const origin = here();
  const near = [];
  roadCache.forEach((line) => {
    const hit = closestAlong(line, origin);
    if (hit.d < 55 && lineMeters(line) > 8) near.push({ line: line, hit: hit });
  });
  if (!near.length) return false;
  const pick = near[i % near.length];
  p.center = pick.line;
  p.sideSign = (i % 2 === 0 ? 1 : -1) * (p.kind === "couple" ? 12 : 16);
  const probe = walkPoint(p.center, Math.min(pick.hit.along, lineMeters(p.center) - 1));
  const shifted = (sign) => ({
    lng: probe.lng + (probe.sideE * sign) / mLng(probe.lat),
    lat: probe.lat + (probe.sideN * sign) / M_LAT
  });
  if (overBuilding(shifted(p.sideSign).lat, shifted(p.sideSign).lng) && !overBuilding(shifted(-p.sideSign).lat, shifted(-p.sideSign).lng)) {
    p.sideSign = -p.sideSign;
  }
  p.coords = offsetPolyline(p.center, p.sideSign);
  p.onOffset = true;
  p.side = 0;
  p.total = lineMeters(p.coords);
  const spread = ((i % 5) - 2) * 8;
  let along = pick.hit.along + spread;
  along = ((along % p.total) + p.total) % p.total;
  p.along = Math.min(Math.max(0.8, p.total - 0.8), Math.max(0.8, along));
  p.dir = i % 2 === 0 ? 1 : -1;
  p.speed = 0.9 + (i % 4) * 0.15;
  return true;
}

function offsetPolyline(coords, sideM) {
  const out = [];
  for (let i = 0; i < coords.length; i++) {
    const prev = coords[Math.max(0, i - 1)];
    const next = coords[Math.min(coords.length - 1, i + 1)];
    const lat = coords[i][1];
    const east = (next[0] - prev[0]) * mLng(lat);
    const north = (next[1] - prev[1]) * M_LAT;
    const hyp = Math.hypot(east, north) || 1;
    const sideE = -north / hyp;
    const sideN = east / hyp;
    out.push([
      coords[i][0] + (sideE * sideM) / mLng(lat),
      coords[i][1] + (sideN * sideM) / M_LAT
    ]);
  }
  return out.length > 1 ? out : coords;
}

function placeOnSidewalk(p) {
  const pos = walkPoint(p.coords, p.along);
  const side = p.onOffset ? 0 : p.side;
  let lng = pos.lng + (pos.sideE * side) / mLng(pos.lat);
  let lat = pos.lat + (pos.sideN * side) / M_LAT;
  if (p.onOffset && p.center && overBuilding(lat, lng)) {
    const base = walkPoint(p.center, Math.min(p.along, Math.max(0.5, lineMeters(p.center) - 0.5)));
    const extra = Math.sign(p.sideSign || 1) * (Math.abs(p.sideSign || 14) + 10);
    const alt = [
      extra,
      -extra,
      Math.sign(extra) * (Math.abs(extra) + 8)
    ];
    for (let n = 0; n < alt.length; n++) {
      const tryLng = base.lng + (base.sideE * alt[n]) / mLng(base.lat);
      const tryLat = base.lat + (base.sideN * alt[n]) / M_LAT;
      if (!overBuilding(tryLat, tryLng)) { lng = tryLng; lat = tryLat; break; }
    }
  }
  let hop = 0;
  while (overBuilding(lat, lng) && hop < 6) {
    p.along += (p.dir || 1) * 7;
    if (p.along > p.total - 0.6 || p.along < 0.6) turnCorner(p);
    p.along = Math.min(Math.max(0.6, p.along), Math.max(0.6, p.total - 0.6));
    const hopPos = walkPoint(p.coords, p.along);
    lng = hopPos.lng;
    lat = hopPos.lat;
    hop += 1;
  }
  if (overBuilding(lat, lng)) {
    const found = nearestClearSidewalk(p);
    if (found) {
      p.center = found.line;
      p.sideSign = found.side;
      p.coords = offsetPolyline(found.line, found.side);
      p.onOffset = true;
      p.total = lineMeters(p.coords);
      p.along = Math.min(Math.max(0.8, found.sample.along), Math.max(0.8, p.total - 0.8));
      lng = found.sample.lng;
      lat = found.sample.lat;
    }
  }
  p.el.style.display = "";
  p.lng = lng;
  p.lat = lat;
  p.marker.setLngLat([lng, lat]);
  let face = Math.atan2(pos.fwdE, pos.fwdN) * 180 / Math.PI;
  if (p.dir < 0) face += 180;
  p.body.style.transform = "rotate(" + face + "deg)";
}

function turnCorner(p) {
  const src = p.center || p.coords;
  const end = p.dir > 0 ? src[src.length - 1] : src[0];
  const next = roadCache.find((line) => line !== src && (sameCorner(line[0], end) || sameCorner(line[line.length - 1], end)));
  if (!next) {
    p.dir *= -1;
    p.along = p.dir > 0 ? 1 : Math.max(1, p.total - 1);
    return;
  }
  p.center = next;
  p.coords = p.onOffset ? offsetPolyline(next, p.sideSign || 14) : next;
  p.total = lineMeters(p.coords);
  if (sameCorner(next[0], end)) { p.along = 1.2; p.dir = 1; }
  else { p.along = Math.max(1, p.total - 1.2); p.dir = -1; }
}

function sidewalkSample(line, along, sideM) {
  const total = lineMeters(line);
  along = Math.min(Math.max(0.8, along), Math.max(0.8, total - 0.8));
  const base = walkPoint(line, along);
  return {
    lat: base.lat + (base.sideN * sideM) / M_LAT,
    lng: base.lng + (base.sideE * sideM) / mLng(base.lat),
    along: along
  };
}

function nearestClearSidewalk(p) {
  const origin = { lat: p.lat || here().lat, lng: p.lng || here().lng };
  const lines = [];
  if (p.center) lines.push(p.center);
  roadCache.forEach((line) => {
    if (line === p.center) return;
    if (closestAlong(line, origin).d < 140) lines.push(line);
  });
  lines.sort((a, b) => closestAlong(a, origin).d - closestAlong(b, origin).d);
  const sides = [p.sideSign || 14, -(p.sideSign || 14), 22, -22, 34, -34, 46, -46];
  const shifts = [0, 16, -16, 32, -32, 52, -52, 78, -78];
  for (let li = 0; li < Math.min(lines.length, 6); li++) {
    const line = lines[li];
    const hint = closestAlong(line, origin).along;
    for (let s = 0; s < sides.length; s++) {
      for (let k = 0; k < shifts.length; k++) {
        const sample = sidewalkSample(line, hint + shifts[k], sides[s]);
        if (!overBuilding(sample.lat, sample.lng)) return { line: line, side: sides[s], sample: sample };
      }
    }
    const edge = pushOffBuilding(line, hint);
    if (edge) return { line: line, side: edge.side || 14, sample: edge };
  }
  return null;
}

function pushOffBuilding(line, along) {
  const base = walkPoint(line, Math.min(Math.max(0.8, along), Math.max(0.8, lineMeters(line) - 0.8)));
  for (let m = 6; m <= 52; m += 6) {
    for (let s = 0; s < 2; s++) {
      const sign = s === 0 ? 1 : -1;
      const lat = base.lat + (base.sideN * sign * m) / M_LAT;
      const lng = base.lng + (base.sideE * sign * m) / mLng(base.lat);
      if (!overBuilding(lat, lng)) return { lat: lat, lng: lng, side: sign * m, along: baseAlong(along, line) };
    }
  }
  if (!overBuilding(base.lat, base.lng)) return { lat: base.lat, lng: base.lng, side: 6, along: baseAlong(along, line) };
  return null;
}

function baseAlong(along, line) {
  const total = lineMeters(line);
  return Math.min(Math.max(0.8, along), Math.max(0.8, total - 0.8));
}

function signalPhaseAt(index) {
  if (state && state.signalPick) return state.signalPick;
  const slot = (Math.floor(performance.now() / 1000) + index * 5) % 14;
  return slot < 8 ? "go" : "wait";
}

let signalMarkers = [];
let signalStamp = 0;

function refreshSignals(origin) {
  const spots = [];
  const pushSpot = (lat, lng) => {
    if (dist(origin, { lat: lat, lng: lng }) > 180) return;
    if (spots.some((s) => dist(s, { lat: lat, lng: lng }) < 28)) return;
    spots.push({ lat: lat, lng: lng });
  };
  roadCache.forEach((line) => {
    if (!line || line.length < 2) return;
    [line[0], line[line.length - 1]].forEach((end) => {
      const shared = roadCache.some((other) => other !== line && (sameCorner(other[0], end) || sameCorner(other[other.length - 1], end)));
      if (shared) pushSpot(end[1], end[0]);
    });
  });
  for (let i = 0; i < roadCache.length; i++) {
    for (let j = i + 1; j < roadCache.length; j++) {
      const a = roadCache[i];
      const b = roadCache[j];
      const total = lineMeters(a);
      const step = Math.max(12, total / 5);
      for (let along = 4; along < total; along += step) {
        const p = walkPoint(a, along);
        if (closestAlong(b, p).d < 24) { pushSpot(p.lat, p.lng); break; }
      }
    }
  }
  spots.sort((a, b) => dist(origin, a) - dist(origin, b));
  const picks = spots.slice(0, 4);
  while (signalMarkers.length < picks.length) {
    const el = document.createElement("div");
    el.className = "furn crossing signal";
    el.innerHTML = furnSvg("crossing");
    const marker = new maplibregl.Marker({ element: el, anchor: "center" }).setLngLat([origin.lng, origin.lat]).addTo(map);
    signalMarkers.push({ el: el, marker: marker, lat: origin.lat, lng: origin.lng, index: signalMarkers.length, phase: "go" });
  }
  signalMarkers.forEach((s, i) => {
    if (i >= picks.length) { s.el.style.display = "none"; return; }
    s.lat = picks[i].lat;
    s.lng = picks[i].lng;
    s.index = i;
    s.marker.setLngLat([s.lng, s.lat]);
    s.el.style.display = "";
  });
}

function syncSignals() {
  if (!map || map.getZoom() < 15.8 || document.hidden) {
    signalMarkers.forEach((s) => { s.el.style.display = "none"; });
    return;
  }
  const h = here();
  if (!signalMarkers.some((s) => s.el.style.display !== "none") || performance.now() - signalStamp > 2500) {
    if (performance.now() - roadStamp > 2000) refreshRoads();
    refreshSignals(h);
    signalStamp = performance.now();
  }
  signalMarkers.forEach((s) => {
    if (s.el.style.display === "none") return;
    const phase = signalPhaseAt(s.index);
    s.phase = phase;
    s.el.classList.toggle("red", phase === "wait");
    s.el.classList.toggle("go", phase === "go");
  });
}

function crossingHere() {
  syncSignals();
  const h = here();
  let best = null;
  let bestD = 1e9;
  signalMarkers.forEach((s) => {
    if (s.el.style.display === "none") return;
    const d = dist(h, s);
    if (d < bestD) { best = s; bestD = d; }
  });
  if (!best) return null;
  return { lat: best.lat, lng: best.lng, phase: signalPhaseAt(best.index) };
}

function signalBlocking(lat, lng) {
  let best = null;
  let bestD = 18;
  signalMarkers.forEach((s) => {
    if (s.el.style.display === "none") return;
    const d = dist({ lat: lat, lng: lng }, s);
    if (d < bestD) { best = s; bestD = d; }
  });
  return !!(best && signalPhaseAt(best.index) === "wait");
}

function crowdVanished() {
  const cap = crowdCap();
  return crowd.filter((p, i) => i < cap && p.coords && p.el.style.display === "none").length;
}

function crowdInside() {
  return crowd.filter((p) => p.el.style.display !== "none" && p.lat && overBuilding(p.lat, p.lng)).length;
}

function ensureCrowd() {
  if (crowd.length || !map) return;
  refreshRoads();
  roadStamp = performance.now();
  for (let i = 0; i < 14; i++) {
    const el = document.createElement("button");
    el.type = "button";
    el.className = "pedestrian";
    const body = document.createElement("span");
    body.className = "ped-body";
    el.appendChild(body);
    el.addEventListener("click", (ev) => {
      ev.stopPropagation();
      showToast(el.dataset.line || "Just walking.");
    });
    const marker = new maplibregl.Marker({ element: el, anchor: "bottom" }).setLngLat([state.lng, state.lat]).addTo(map);
    const p = { el, body, marker, lat: state.lat, lng: state.lng, kind: "salary" };
    assignSidewalk(p, i);
    if (p.coords) placeOnSidewalk(p);
    crowd.push(p);
  }
}

function stepCrowd() {
  if (!map) return;
  const now = performance.now();
  const dt = crowdClock ? Math.min(0.05, (now - crowdClock) / 1000) : 0;
  crowdClock = now;
  const zoomOk = map.getZoom() >= 15.8 && !document.hidden;
  if (!zoomOk) {
    crowd.forEach((p) => { p.el.style.display = "none"; });
    return;
  }
  ensureCrowd();
  const cap = crowdCap();
  const h = here();
  crowd.forEach((p, i) => {
    if (i >= cap) { p.el.style.display = "none"; return; }
    p.el.style.display = "";
    if (!p.coords) {
      if (!assignSidewalk(p, i)) return;
    }
    const held = !!(p.lat && signalBlocking(p.lat, p.lng));
    p.el.classList.toggle("hold", held);
    if (!held) {
      p.along += p.dir * p.speed * dt * 3.2;
      if (p.along >= p.total - 0.5 || p.along <= 0.5) turnCorner(p);
    }
    placeOnSidewalk(p);
    if (dist(h, p) > 85) assignSidewalk(p, i);
  });
}

function furnSvg(kind) {
  if (kind === "vend") return `<svg viewBox="0 0 28 40"><rect x="4" y="4" width="20" height="32" rx="3" fill="#f7efe4" stroke="#e7c9a8"/><rect x="7" y="8" width="14" height="14" rx="2" fill="#1c2438"/><circle cx="10" cy="13" r="2" fill="#f28aaa"/><circle cx="16" cy="13" r="2" fill="#7eb6d4"/><circle cx="13" cy="18" r="2" fill="#ffe08a"/><rect x="8" y="26" width="12" height="4" rx="1" fill="#5c4652"/></svg>`;
  if (kind === "pole") return `<svg viewBox="0 0 36 40"><path d="M6 6 q12 4 24 0" fill="none" stroke="#5c4652" stroke-width="1"/><path d="M8 10 q10 6 20 -2" fill="none" stroke="#8a7080" stroke-width="1"/><rect x="16" y="8" width="3" height="30" fill="#c4b8a8"/></svg>`;
  if (kind === "post") return `<svg viewBox="0 0 24 32"><rect x="6" y="6" width="12" height="16" rx="2" fill="#e15b5b"/><rect x="8" y="10" width="8" height="5" rx="1" fill="#fff"/><rect x="10" y="22" width="4" height="8" fill="#8a5a4a"/></svg>`;
  if (kind === "bike") return `<svg viewBox="0 0 36 24"><circle cx="8" cy="16" r="5" fill="none" stroke="#5c4652"/><circle cx="26" cy="16" r="5" fill="none" stroke="#5c4652"/><path d="M8 16 L16 8 H24 L26 16" fill="none" stroke="#5c4652"/></svg>`;
  if (kind === "plant") return `<svg viewBox="0 0 24 28"><rect x="7" y="16" width="10" height="8" rx="2" fill="#c45c4a"/><ellipse cx="12" cy="12" rx="6" ry="5" fill="#8ed4a8"/><ellipse cx="8" cy="10" rx="3" ry="4" fill="#6fbf90"/></svg>`;
  if (kind === "noren") return `<svg viewBox="0 0 32 28"><rect x="4" y="4" width="24" height="4" fill="#8a5a4a"/><path d="M4 8 h8 v14 q-4 3 -8 0z" fill="#f28aaa"/><path d="M12 8 h8 v16 q-4 3 -8 0z" fill="#f4b7c8"/><path d="M20 8 h8 v12 q-4 3 -8 0z" fill="#f28aaa"/></svg>`;
  if (kind === "chochin") return `<svg viewBox="0 0 20 32"><line x1="10" y1="2" x2="10" y2="8" stroke="#8a5a4a"/><rect x="4" y="8" width="12" height="16" rx="6" fill="#e15b5b"/><rect x="7" y="13" width="6" height="6" rx="2" fill="#ffe7ae"/></svg>`;
  if (kind === "crossing") return `<svg viewBox="0 0 44 36"><rect x="2" y="6" width="5" height="22" fill="#e15b5b"/><rect x="2" y="6" width="22" height="4" fill="#e15b5b"/><rect x="14" y="14" width="16" height="3" fill="#fff"/><rect x="14" y="20" width="16" height="3" fill="#fff"/><rect class="signal-box" x="30" y="2" width="12" height="22" rx="2" fill="#2a2438"/><circle class="sig-red" cx="36" cy="9" r="3.2" fill="#5c3038"/><circle class="sig-go" cx="36" cy="17" r="3.2" fill="#2a4038"/></svg>`;
  if (kind === "sumida") return `<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9" fill="#2a3148" stroke="#ffe08a"/><circle cx="12" cy="8" r="2" fill="#ff8fb3"/><circle cx="8" cy="13" r="1.4" fill="#9ad7ff"/><circle cx="15" cy="14" r="1.6" fill="#ffe08a"/></svg>`;
  if (kind === "shibuya") return `<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9" fill="#f7c3d4" stroke="#e07a96"/><path d="M12 7 l1.2 3 h3 l-2.4 1.8.9 3 L12 13.2 9.3 14.8 l.9-3 L7.8 10 h3z" fill="#fff"/></svg>`;
  if (kind === "taito") return `<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9" fill="#f7e7ef" stroke="#e07a96"/><circle cx="8" cy="9" r="2" fill="#f4b7c8"/><circle cx="14" cy="8" r="1.6" fill="#f28aaa"/><circle cx="12" cy="14" r="2.2" fill="#fff"/></svg>`;
  return `<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="8" fill="#d7dde6" stroke="#8a7080"/><path d="M12 6 v12 M6 12 h12" stroke="#8a7080" stroke-width="1"/></svg>`;
}

function manholeKind(lat, lng) {
  if (lng > 139.788 && lng < 139.82 && lat > 35.70 && lat < 35.74) return "sumida";
  if (Math.abs(lat - 35.659) < 0.02 && Math.abs(lng - 139.701) < 0.02) return "shibuya";
  if (lat > 35.708 && lng > 139.768 && lng < 139.80) return "taito";
  return "plain";
}

let bldgRings = [];
let bldgStamp = 0;
let bldgOrigin = null;
function refreshBuildingRings() {
  const now = performance.now();
  const h = here();
  const moved = !bldgOrigin || dist(h, bldgOrigin) > 50;
  const walking = state.keys && (state.keys.up || state.keys.down || state.keys.left || state.keys.right || state.dest);
  if (bldgRings.length && walking && now - bldgStamp < 2200) return;
  if (!moved && now - bldgStamp < 1500) return;
  if (now - bldgStamp < 400) return;
  bldgStamp = now;
  bldgOrigin = { lat: h.lat, lng: h.lng };
  bldgRings = [];
  if (!map || !map.getLayer("buildings")) return;
  const box = map.getContainer();
  const w = box.clientWidth;
  const hgt = box.clientHeight;
  let feats = [];
  try {
    feats = map.queryRenderedFeatures([[w * 0.2, hgt * 0.22], [w * 0.8, hgt * 0.78]], { layers: ["buildings"] });
  } catch (err) { return; }
  for (let i = 0; i < feats.length && bldgRings.length < 70; i++) {
    const g = feats[i].geometry;
    if (!g) continue;
    if (g.type === "Polygon" && g.coordinates[0]) bldgRings.push(g.coordinates[0]);
    else if (g.type === "MultiPolygon") {
      for (let p = 0; p < g.coordinates.length && bldgRings.length < 70; p++) {
        if (g.coordinates[p][0]) bldgRings.push(g.coordinates[p][0]);
      }
    }
  }
}
function pointInRing(lng, lat, ring) {
  let inside = false;
  for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) {
    const yi = ring[i][1];
    const yj = ring[j][1];
    if ((yi > lat) !== (yj > lat)) {
      const xi = ring[i][0];
      const xj = ring[j][0];
      const x = (xj - xi) * (lat - yi) / ((yj - yi) || 1e-12) + xi;
      if (lng < x) inside = !inside;
    }
  }
  return inside;
}
function overBuilding(lat, lng) {
  refreshBuildingRings();
  for (let i = 0; i < bldgRings.length; i++) {
    if (pointInRing(lng, lat, bldgRings[i])) return true;
  }
  return false;
}

let furnMarkers = [];
let furnAt = null;

function syncFurniture() {
  if (!map || map.getZoom() < 16 || document.hidden) {
    furnMarkers.forEach((m) => { m.el.style.display = "none"; });
    return;
  }
  const h = here();
  if (!furnMarkers.length) {
    [["vend", 22, 14], ["pole", -30, 20], ["post", 34, -8], ["bike", -18, -22], ["plant", 12, 28], ["noren", -8, 18], ["chochin", 26, -20], ["manhole", 4, 6]].forEach(([kind, e, n]) => {
      const el = document.createElement("div");
      el.className = "furn " + kind;
      el.innerHTML = furnSvg(kind === "manhole" ? "plain" : kind);
      const marker = new maplibregl.Marker({ element: el, anchor: "center" }).setLngLat([h.lng, h.lat]).addTo(map);
      furnMarkers.push({ marker: marker, e: e, n: n, el: el });
    });
    furnAt = null;
  }
  furnMarkers.forEach((item) => { item.el.style.display = ""; });
  if (furnAt && dist(h, furnAt) < 80) return;
  furnAt = { lat: h.lat, lng: h.lng };
  furnMarkers.forEach((item) => {
    const at = townOffset(h.lat, h.lng, item.e, item.n);
    item.marker.setLngLat([at.lng, at.lat]);
    if (item.el.classList.contains("manhole")) {
      const ward = manholeKind(at.lat, at.lng);
      item.el.dataset.ward = ward;
      item.el.innerHTML = furnSvg(ward);
    }
  });
}

let wetEchoes = [];
let wetAt = null;

function syncWet() {
  const show = !!(state.rain && map && map.getZoom() >= 16 && !document.hidden);
  if (!show) {
    wetEchoes.forEach((mk) => mk.remove());
    wetEchoes = [];
    wetAt = null;
    return;
  }
  const h = here();
  if (wetEchoes.length && wetAt && dist(h, wetAt) < 50) return;
  wetEchoes.forEach((mk) => mk.remove());
  wetEchoes = [];
  wetAt = { lat: h.lat, lng: h.lng };
  const nodes = [...document.querySelectorAll(".pin svg, .furn svg, .lantern-glow")].slice(0, 6);
  const box = map.getContainer().getBoundingClientRect();
  nodes.forEach((node) => {
    const r = node.getBoundingClientRect();
    if (r.width < 4) return;
    const pt = map.unproject([r.left - box.left + r.width / 2, r.bottom - box.top]);
    const at = townOffset(pt.lat, pt.lng, 0, -5);
    const el = document.createElement("div");
    el.className = "wet-echo";
    el.innerHTML = node.outerHTML;
    wetEchoes.push(new maplibregl.Marker({ element: el, anchor: "center" }).setLngLat([at.lng, at.lat]).addTo(map));
  });
}

const LIGHT_LINES = [
  { a: [35.6656, 139.7122], b: [35.669, 139.7054] },
  { a: [35.6792, 139.7634], b: [35.6838, 139.7644] },
  { a: [35.6442, 139.6982], b: [35.6414, 139.7014] }
];
let lightMarkers = [];

function syncLights() {
  const on = state.hour >= 17 || state.hour < 6;
  if (!on || !map) {
    lightMarkers.forEach((mk) => { mk.getElement().style.display = "none"; });
    return;
  }
  if (!lightMarkers.length) {
    LIGHT_LINES.forEach((line) => {
      for (let i = 0; i < 6; i++) {
        const t = i / 5;
        const lat = line.a[0] + (line.b[0] - line.a[0]) * t;
        const lng = line.a[1] + (line.b[1] - line.a[1]) * t;
        const el = document.createElement("div");
        el.className = "light-tree";
        el.style.animationDelay = (i * 0.2) + "s";
        lightMarkers.push(new maplibregl.Marker({ element: el, anchor: "bottom" }).setLngLat([lng, lat]).addTo(map));
      }
    });
  }
  const near = lightMarkers.some((mk) => {
    const ll = mk.getLngLat();
    return dist(here(), { lat: ll.lat, lng: ll.lng }) < 220;
  });
  lightMarkers.forEach((mk) => { mk.getElement().style.display = ""; });
  const btn = document.getElementById("btn-illume");
  if (btn) btn.hidden = !near;
}

let yokochoLights = [];
function syncYokocho() {
  if (!map) return;
  if (!yokochoLights.length) {
    for (let i = 0; i < 5; i++) {
      const at = townOffset(35.70374, 139.57926, (i - 2) * 8, i % 2 === 0 ? 4 : -4);
      const el = document.createElement("div");
      el.className = "furn chochin";
      el.innerHTML = furnSvg("chochin");
      yokochoLights.push(new maplibregl.Marker({ element: el, anchor: "bottom" }).setLngLat([at.lng, at.lat]).addTo(map));
    }
  }
  const show = map.getZoom() >= 15.2;
  yokochoLights.forEach((mk) => { mk.getElement().style.display = show ? "" : "none"; });
}

let imoMarker = null;
let imoT = 0;
let imoSong = 0;
// Meiji-dori onto Komazawa-dori, sampled from OpenStreetMap ways, out to Naka-Meguro and back.
const IMO_LOOP = [
  [35.663520, 139.702200],
  [35.663287, 139.702211],
  [35.663053, 139.702222],
  [35.662820, 139.702233],
  [35.662586, 139.702245],
  [35.662353, 139.702260],
  [35.662120, 139.702275],
  [35.661887, 139.702289],
  [35.661653, 139.702303],
  [35.661420, 139.702316],
  [35.661187, 139.702330],
  [35.660953, 139.702342],
  [35.660720, 139.702350],
  [35.660487, 139.702357],
  [35.660253, 139.702371],
  [35.660020, 139.702389],
  [35.659787, 139.702411],
  [35.659559, 139.702470],
  [35.659338, 139.702560],
  [35.659120, 139.702665],
  [35.658903, 139.702770],
  [35.658686, 139.702877],
  [35.658468, 139.702980],
  [35.658251, 139.703085],
  [35.658047, 139.703225],
  [35.657865, 139.703403],
  [35.657700, 139.703607],
  [35.657538, 139.703814],
  [35.657378, 139.704024],
  [35.657219, 139.704233],
  [35.657058, 139.704442],
  [35.656902, 139.704656],
  [35.656738, 139.704860],
  [35.656571, 139.705062],
  [35.656408, 139.705268],
  [35.656249, 139.705478],
  [35.656089, 139.705687],
  [35.655929, 139.705897],
  [35.655762, 139.706098],
  [35.655584, 139.706283],
  [35.655408, 139.706472],
  [35.655237, 139.706667],
  [35.655058, 139.706852],
  [35.654875, 139.707030],
  [35.654679, 139.707187],
  [35.654493, 139.707359],
  [35.654328, 139.707562],
  [35.654168, 139.707772],
  [35.654008, 139.707878],
  [35.653856, 139.708096],
  [35.653693, 139.708301],
  [35.653508, 139.708476],
  [35.653307, 139.708622],
  [35.653094, 139.708738],
  [35.652870, 139.708818],
  [35.652639, 139.708861],
  [35.652406, 139.708885],
  [35.652174, 139.708911],
  [35.651941, 139.708932],
  [35.651708, 139.708948],
  [35.651477, 139.708991],
  [35.651252, 139.709065],
  [35.651041, 139.709188],
  [35.650833, 139.709320],
  [35.650629, 139.709460],
  [35.650441, 139.709629],
  [35.650263, 139.709815],
  [35.650086, 139.710003],
  [35.649923, 139.710152],
  [35.649778, 139.709928],
  [35.649610, 139.709730],
  [35.649477, 139.709621],
  [35.649255, 139.709709],
  [35.649036, 139.709806],
  [35.648890, 139.710030],
  [35.648743, 139.710254],
  [35.648572, 139.710448],
  [35.648426, 139.710352],
  [35.648295, 139.710114],
  [35.648197, 139.709863],
  [35.648058, 139.709632],
  [35.647885, 139.709440],
  [35.647705, 139.709255],
  [35.647518, 139.709084],
  [35.647328, 139.708917],
  [35.647143, 139.708743],
  [35.646961, 139.708561],
  [35.646780, 139.708380],
  [35.646610, 139.708184],
  [35.646468, 139.707956],
  [35.646344, 139.707712],
  [35.646265, 139.707444],
  [35.646251, 139.707158],
  [35.646263, 139.706871],
  [35.646274, 139.706584],
  [35.646283, 139.706297],
  [35.646296, 139.706010],
  [35.646331, 139.705726],
  [35.646370, 139.705442],
  [35.646413, 139.705161],
  [35.646456, 139.704879],
  [35.646495, 139.704595],
  [35.646530, 139.704312],
  [35.646553, 139.704026],
  [35.646579, 139.703740],
  [35.646600, 139.703454],
  [35.646621, 139.703168],
  [35.646644, 139.702882],
  [35.646668, 139.702596],
  [35.646641, 139.702313],
  [35.646559, 139.702045],
  [35.646432, 139.701808],
  [35.646411, 139.701571],
  [35.646217, 139.701411],
  [35.646005, 139.701292],
  [35.645798, 139.701166],
  [35.645626, 139.700971],
  [35.645474, 139.700761],
  [35.645569, 139.700508],
  [35.645735, 139.700305],
  [35.645925, 139.700142],
  [35.645943, 139.699954],
  [35.645784, 139.699744],
  [35.645629, 139.699529],
  [35.645474, 139.699314],
  [35.645323, 139.699097],
  [35.645201, 139.698852],
  [35.645034, 139.698654],
  [35.644853, 139.698473],
  [35.644681, 139.698621],
  [35.644510, 139.698818],
  [35.644344, 139.699019],
  [35.644280, 139.699100],
  [35.644344, 139.699019],
  [35.644510, 139.698818],
  [35.644681, 139.698621],
  [35.644853, 139.698473],
  [35.645034, 139.698654],
  [35.645201, 139.698852],
  [35.645323, 139.699097],
  [35.645474, 139.699314],
  [35.645629, 139.699529],
  [35.645784, 139.699744],
  [35.645943, 139.699954],
  [35.645925, 139.700142],
  [35.645735, 139.700305],
  [35.645569, 139.700508],
  [35.645474, 139.700761],
  [35.645626, 139.700971],
  [35.645798, 139.701166],
  [35.646005, 139.701292],
  [35.646217, 139.701411],
  [35.646411, 139.701571],
  [35.646432, 139.701808],
  [35.646559, 139.702045],
  [35.646641, 139.702313],
  [35.646668, 139.702596],
  [35.646644, 139.702882],
  [35.646621, 139.703168],
  [35.646600, 139.703454],
  [35.646579, 139.703740],
  [35.646553, 139.704026],
  [35.646530, 139.704312],
  [35.646495, 139.704595],
  [35.646456, 139.704879],
  [35.646413, 139.705161],
  [35.646370, 139.705442],
  [35.646331, 139.705726],
  [35.646296, 139.706010],
  [35.646283, 139.706297],
  [35.646274, 139.706584],
  [35.646263, 139.706871],
  [35.646251, 139.707158],
  [35.646265, 139.707444],
  [35.646344, 139.707712],
  [35.646468, 139.707956],
  [35.646610, 139.708184],
  [35.646780, 139.708380],
  [35.646961, 139.708561],
  [35.647143, 139.708743],
  [35.647328, 139.708917],
  [35.647518, 139.709084],
  [35.647705, 139.709255],
  [35.647885, 139.709440],
  [35.648058, 139.709632],
  [35.648197, 139.709863],
  [35.648295, 139.710114],
  [35.648426, 139.710352],
  [35.648572, 139.710448],
  [35.648743, 139.710254],
  [35.648890, 139.710030],
  [35.649036, 139.709806],
  [35.649255, 139.709709],
  [35.649477, 139.709621],
  [35.649610, 139.709730],
  [35.649778, 139.709928],
  [35.649923, 139.710152],
  [35.650086, 139.710003],
  [35.650263, 139.709815],
  [35.650441, 139.709629],
  [35.650629, 139.709460],
  [35.650833, 139.709320],
  [35.651041, 139.709188],
  [35.651252, 139.709065],
  [35.651477, 139.708991],
  [35.651708, 139.708948],
  [35.651941, 139.708932],
  [35.652174, 139.708911],
  [35.652406, 139.708885],
  [35.652639, 139.708861],
  [35.652870, 139.708818],
  [35.653094, 139.708738],
  [35.653307, 139.708622],
  [35.653508, 139.708476],
  [35.653693, 139.708301],
  [35.653856, 139.708096],
  [35.654008, 139.707878],
  [35.654168, 139.707772],
  [35.654328, 139.707562],
  [35.654493, 139.707359],
  [35.654679, 139.707187],
  [35.654875, 139.707030],
  [35.655058, 139.706852],
  [35.655237, 139.706667],
  [35.655408, 139.706472],
  [35.655584, 139.706283],
  [35.655762, 139.706098],
  [35.655929, 139.705897],
  [35.656089, 139.705687],
  [35.656249, 139.705478],
  [35.656408, 139.705268],
  [35.656571, 139.705062],
  [35.656738, 139.704860],
  [35.656902, 139.704656],
  [35.657058, 139.704442],
  [35.657219, 139.704233],
  [35.657378, 139.704024],
  [35.657538, 139.703814],
  [35.657700, 139.703607],
  [35.657865, 139.703403],
  [35.658047, 139.703225],
  [35.658251, 139.703085],
  [35.658468, 139.702980],
  [35.658686, 139.702877],
  [35.658903, 139.702770],
  [35.659120, 139.702665],
  [35.659338, 139.702560],
  [35.659559, 139.702470],
  [35.659787, 139.702411],
  [35.660020, 139.702389],
  [35.660253, 139.702371],
  [35.660487, 139.702357],
  [35.660720, 139.702350],
  [35.660953, 139.702342],
  [35.661187, 139.702330],
  [35.661420, 139.702316],
  [35.661653, 139.702303],
  [35.661887, 139.702289],
  [35.662120, 139.702275],
  [35.662353, 139.702260],
  [35.662586, 139.702245],
  [35.662820, 139.702233],
  [35.663053, 139.702222],
  [35.663287, 139.702211],
  [35.663520, 139.702200]
];
let imoPos = null;
let imoMeters = 0;
let imoCum = null;
function imoHere() { return imoPos; }
function imoRouteCount() { return IMO_LOOP.length; }
function imoLengths() {
  if (imoCum) return imoCum;
  const cum = [0];
  for (let i = 1; i < IMO_LOOP.length; i++) {
    const a = IMO_LOOP[i - 1];
    const b = IMO_LOOP[i];
    cum.push(cum[i - 1] + Math.hypot((b[0] - a[0]) * M_LAT, (b[1] - a[1]) * mLng(a[0])));
  }
  imoCum = cum;
  return cum;
}
function imoPointAt(meters) {
  const cum = imoLengths();
  const total = cum[cum.length - 1] || 1;
  let m = ((meters % total) + total) % total;
  let i = 1;
  while (i < cum.length && cum[i] < m) i += 1;
  const a = IMO_LOOP[i - 1];
  const b = IMO_LOOP[i % IMO_LOOP.length];
  const span = (cum[i] - cum[i - 1]) || 1;
  const f = (m - cum[i - 1]) / span;
  return { lat: a[0] + (b[0] - a[0]) * f, lng: a[1] + (b[1] - a[1]) * f };
}

function syncImo() {
  const season = seasonId();
  const show = season === "momiji" || season === "fuyu";
  if (!map || !show) {
    if (imoMarker) imoMarker.getElement().style.display = "none";
    return;
  }
  if (!imoMarker) {
    const el = document.createElement("div");
    el.className = "imo-truck";
    el.innerHTML = `<i class="steam-bit"></i><svg viewBox="0 0 40 24"><rect x="2" y="8" width="26" height="10" rx="2" fill="#c45c4a"/><rect x="28" y="10" width="8" height="8" fill="#f7efe4"/><circle cx="10" cy="19" r="2.4" fill="#5c4652"/><circle cx="30" cy="19" r="2.4" fill="#5c4652"/><text x="6" y="16" font-size="6" fill="#fff">芋</text></svg>`;
    imoMarker = new maplibregl.Marker({ element: el, anchor: "center" }).setLngLat(IMO_LOOP[0].slice().reverse()).addTo(map);
  }
  imoMarker.getElement().style.display = "";
  imoMeters += 4.2 * 0.016;
  const at = imoPointAt(imoMeters);
  imoPos = at;
  imoMarker.setLngLat([at.lng, at.lat]);
  if (dist(here(), at) < 180 && performance.now() - imoSong > 9000 && typeof tone === "function" && typeof audio === "function") {
    imoSong = performance.now();
    try {
      const ctx = audio();
      const call = [392, 440, 494, 440, 392, 349, 330, 349, 392, 440, 494, 523, 494, 440, 392];
      if (ctx && !state.muted) call.forEach((note, n) => tone(ctx, note, ctx.currentTime + n * 0.17, 0.15, 0.028));
    } catch (err) { /* no audio */ }
  }
}

function syncTown() {
  if (!map) return;
  stepCrowd();
  syncCritters();
  syncTrain();
  syncFurniture();
  syncWet();
  syncLights();
  syncSignals();
  syncYokocho();
  syncLounge();
  syncPond();
  syncStepCats();
  syncImo();
  const z = map.getZoom();
  if (z < 15.8) {
    if (clusterKey) clearClusters();
    return;
  }
  const hereNow = here();
  const near = QUARTERS.filter((q) => dist(hereNow, q) < 1400)
    .sort((a, b) => dist(hereNow, a) - dist(hereNow, b))
    .slice(0, 2);
  const key = near.map((q) => q.id).join(",");
  clusterMarkers.forEach((mk) => {
    const ll = mk.getLngLat();
    mk.getElement().classList.toggle("hello", dist(hereNow, { lat: ll.lat, lng: ll.lng }) < 70);
  });
  if (key === clusterKey) return;
  clearClusters();
  clusterKey = key;
  near.forEach((q) => {
    q.row.forEach(([kind, eastM, northM]) => {
      const at = townOffset(q.lat, q.lng, eastM, northM);
      const el = document.createElement("div");
      el.className = "cluster";
      const house = CLUSTER_HOUSE[kind] || "lane";
      el.innerHTML = (HOUSE[house] || HOUSE.lane)();
      clusterMarkers.push(new maplibregl.Marker({ element: el, anchor: "bottom" }).setLngLat([at.lng, at.lat]).addTo(map));
    });
  });
}
