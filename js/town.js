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
  { id: "shimokita", lat: 35.6616, lng: 139.6685, row: [["mansion", -28, 30], ["machiya", 34, 16], ["vend", 8, -26], ["pole", -20, 52]] }
];

let clusterMarkers = [];
let clusterKey = "";
let critterMarkers = [];
let critterAt = null;
let trainMarker = null;
let trainT = 0;

function critterSvg(kind) {
  if (kind === "cat") return `<svg viewBox="0 0 32 24"><ellipse cx="16" cy="16" rx="10" ry="6" fill="#f0a050"/><path d="M8 10 l3 4 2-3z M22 10 l-2 4 -2-3z" fill="#f0a050"/></svg>`;
  if (kind === "crow") return `<svg viewBox="0 0 32 20"><ellipse cx="14" cy="12" rx="7" ry="4" fill="#3a3040"/><path d="M20 11 l8 -3 -6 3z" fill="#f0c36a"/></svg>`;
  if (kind === "pigeon") return `<svg viewBox="0 0 32 20"><ellipse cx="14" cy="12" rx="7" ry="4" fill="#d7d2c8"/><path d="M18 10 l8 -4 -6 4z" fill="#b7b0a4"/><circle cx="10" cy="11" r="1" fill="#5c4652"/></svg>`;
  if (kind === "koi") return `<svg viewBox="0 0 36 18"><ellipse cx="16" cy="9" rx="12" ry="5" fill="#f28aaa"/><path d="M26 9 l8 -5 v10z" fill="#f4b7c8"/><circle cx="8" cy="8" r="1" fill="#5c4652"/></svg>`;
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
  [["cat", 28, 18], ["crow", -36, 22], ["pigeon", 40, -12], ["koi", 8, -34], ["bike", 16, -30]].forEach(([kind, e, n]) => {
    const at = townOffset(h.lat, h.lng, e, n);
    const el = document.createElement("div");
    el.className = "critter " + kind;
    el.innerHTML = critterSvg(kind);
    critterMarkers.push(new maplibregl.Marker({ element: el, anchor: "center" }).setLngLat([at.lng, at.lat]).addTo(map));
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
    if (closestAlong(line, origin).d < 80) lines.push(line);
  });
  lines.sort((a, b) => closestAlong(a, origin).d - closestAlong(b, origin).d);
  const sides = [p.sideSign || 14, -(p.sideSign || 14), 24, -24];
  const shifts = [0, 12, -12, 24, -24];
  for (let li = 0; li < Math.min(lines.length, 5); li++) {
    const line = lines[li];
    const hint = closestAlong(line, origin).along;
    for (let s = 0; s < sides.length; s++) {
      for (let k = 0; k < shifts.length; k++) {
        const sample = sidewalkSample(line, hint + shifts[k], sides[s]);
        if (!overBuilding(sample.lat, sample.lng)) return { line: line, side: sides[s], sample: sample };
      }
    }
  }
  return null;
}

function signalPhase() {
  if (state && state.signalPick) return state.signalPick;
  return (Math.floor(performance.now() / 1000) % 14) < 8 ? "go" : "wait";
}

function crossingHere() {
  const item = furnMarkers.find((m) => m.el.classList.contains("crossing") && m.el.style.display !== "none");
  if (!item) return null;
  const ll = item.marker.getLngLat();
  const phase = signalPhase();
  item.el.classList.toggle("red", phase === "wait");
  item.el.classList.toggle("go", phase === "go");
  return { lat: ll.lat, lng: ll.lng, phase: phase };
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
    const cross = crossingHere();
    const held = !!(cross && cross.phase === "wait" && p.lat && dist(p, cross) < 18);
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

function overBuilding(lat, lng) {
  if (!map || !map.getLayer("buildings")) return false;
  const p = map.project([lng, lat]);
  try { return map.queryRenderedFeatures([p.x, p.y], { layers: ["buildings"] }).length > 0; }
  catch (err) { return false; }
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
    [["vend", 22, 14], ["pole", -30, 20], ["post", 34, -8], ["bike", -18, -22], ["plant", 12, 28], ["noren", -8, 18], ["chochin", 26, -20], ["manhole", 4, 6], ["crossing", -40, 8]].forEach(([kind, e, n]) => {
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
  { a: [35.6792, 139.7634], b: [35.6838, 139.7644] }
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

let imoMarker = null;
let imoT = 0;
let imoSong = 0;
// Meiji-dori, sampled from OpenStreetMap ways. The truck rides this line instead of hopping across blocks.
const IMO_LOOP = [
  [35.663520, 139.702203],
  [35.662656, 139.702241],
  [35.662039, 139.702281],
  [35.661704, 139.702304],
  [35.661017, 139.702340],
  [35.660395, 139.702364],
  [35.659883, 139.702398],
  [35.659558, 139.702472],
  [35.658816, 139.702813],
  [35.658260, 139.703077],
  [35.657981, 139.703285],
  [35.657583, 139.703756],
  [35.657158, 139.704313],
  [35.656866, 139.704701],
  [35.656490, 139.705157],
  [35.656265, 139.705450],
  [35.655846, 139.706003],
  [35.655486, 139.706382],
  [35.655183, 139.706733],
  [35.654916, 139.706986],
  [35.654615, 139.707245],
  [35.654388, 139.707476],
  [35.654173, 139.707772],
  [35.653872, 139.708226],
  [35.653588, 139.708529],
  [35.653291, 139.708743],
  [35.652997, 139.708884],
  [35.652651, 139.708970],
  [35.652233, 139.709011],
  [35.651868, 139.709035],
  [35.651550, 139.709069],
  [35.651274, 139.709171],
  [35.650918, 139.709373],
  [35.650561, 139.709631],
  [35.650280, 139.709921],
  [35.649984, 139.710258],
  [35.649000, 139.711334],
  [35.648841, 139.711651],
  [35.648759, 139.711992],
  [35.648615, 139.712598],
  [35.648478, 139.713305],
  [35.648389, 139.713966],
  [35.648354, 139.714328],
  [35.648350, 139.714711],
  [35.648376, 139.715126],
  [35.648537, 139.716076],
  [35.648737, 139.717335],
  [35.648512, 139.716390],
  [35.648297, 139.715135],
  [35.648253, 139.714716],
  [35.648255, 139.714330],
  [35.648287, 139.713973],
  [35.648378, 139.713263],
  [35.648483, 139.712725],
  [35.648708, 139.711814],
  [35.648797, 139.711474],
  [35.649878, 139.710240],
  [35.650228, 139.709847],
  [35.650521, 139.709550],
  [35.650875, 139.709290],
  [35.651244, 139.709074],
  [35.651533, 139.708975],
  [35.651863, 139.708936],
  [35.652182, 139.708909],
  [35.652653, 139.708863],
  [35.652972, 139.708787],
  [35.653328, 139.708605],
  [35.653636, 139.708359],
  [35.653963, 139.707949],
  [35.654351, 139.707379],
  [35.654822, 139.706948],
  [35.655060, 139.706734],
  [35.655352, 139.706405],
  [35.655714, 139.706033],
  [35.656129, 139.705496],
  [35.656430, 139.705104],
  [35.656748, 139.704558],
  [35.656995, 139.704228],
  [35.657826, 139.703298],
  [35.658119, 139.703034],
  [35.658855, 139.702670],
  [35.659337, 139.702449],
  [35.659664, 139.702338],
  [35.660749, 139.702241],
  [35.661270, 139.702219],
  [35.661745, 139.702199],
  [35.662042, 139.702183],
  [35.663523, 139.702106],
  [35.663896, 139.702131],
  [35.664240, 139.702260],
  [35.664135, 139.702333],
  [35.663805, 139.702220],
  [35.663520, 139.702203]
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
