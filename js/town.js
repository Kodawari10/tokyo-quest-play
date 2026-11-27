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
    body.innerHTML = personSvg("couple", color) + '<i class="hands"><b></b><b></b></i>' + personSvg("couple", CROWD_COLORS[(i + 3) % CROWD_COLORS.length]);
  } else {
    p.el.classList.remove("couple");
    body.innerHTML = personSvg(p.kind, color);
  }
  p.el.dataset.line = CROWD_LINES[p.kind] || "Just walking.";
  const origin = here();
  const near = [];
  roadCache.forEach((line) => {
    const hit = closestAlong(line, origin);
    if (hit.d < 55 && lineMeters(line) > 8) near.push({ line: line, hit: hit });
  });
  if (!near.length) return false;
  const pick = near[i % near.length];
  p.coords = pick.line;
  p.total = lineMeters(p.coords);
  const spread = ((i % 5) - 2) * 8;
  let along = pick.hit.along + spread;
  along = ((along % p.total) + p.total) % p.total;
  p.along = Math.min(p.total - 0.8, Math.max(0.8, along));
  p.dir = i % 2 === 0 ? 1 : -1;
  p.side = (i % 2 === 0 ? 1 : -1) * (p.kind === "couple" ? 12 : 14);
  p.speed = 0.9 + (i % 4) * 0.15;
  return true;
}

function placeOnSidewalk(p) {
  const pos = walkPoint(p.coords, p.along);
  const lng = pos.lng + (pos.sideE * p.side) / mLng(pos.lat);
  const lat = pos.lat + (pos.sideN * p.side) / M_LAT;
  p.lng = lng;
  p.lat = lat;
  p.marker.setLngLat([lng, lat]);
  let face = Math.atan2(pos.fwdE, pos.fwdN) * 180 / Math.PI;
  if (p.dir < 0) face += 180;
  p.body.style.transform = "rotate(" + face + "deg)";
}

function turnCorner(p) {
  const end = p.dir > 0 ? p.coords[p.coords.length - 1] : p.coords[0];
  const next = roadCache.find((line) => line !== p.coords && (sameCorner(line[0], end) || sameCorner(line[line.length - 1], end)));
  if (!next) {
    p.dir *= -1;
    p.along = p.dir > 0 ? 1 : p.total - 1;
    return;
  }
  p.coords = next;
  p.total = lineMeters(next);
  if (sameCorner(next[0], end)) { p.along = 1.2; p.dir = 1; }
  else { p.along = Math.max(1, p.total - 1.2); p.dir = -1; }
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
    p.along += p.dir * p.speed * dt * 3.2;
    if (p.along >= p.total - 0.5 || p.along <= 0.5) turnCorner(p);
    placeOnSidewalk(p);
    if (dist(h, p) > 85) assignSidewalk(p, i);
  });
}

function syncTown() {
  if (!map) return;
  stepCrowd();
  syncCritters();
  syncTrain();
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
