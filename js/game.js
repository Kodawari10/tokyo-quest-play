const SAVE_KEY = "tokyo-quest-v1";
const M_LAT = 111320;
const WALK = 13;
const HURRY = 28;
const PRICE = { onigiri: 150, vending: 130, ramen: 420, dagashi: 80 };
const EARN = {
  scramble: 120, onigiri: 80, station: 200, vending: 50, ramen: 200, park: 160, shrine: 240, tower: 260, lion: 180, sento: 200,
  senso: 220, gacha: 40, nakamise: 160, hoppy: 180, ameyoko: 160, kanda: 200, yoko: 180
};
const HOURS = {
  "shrine-cat": [17, 19, "The shrine cat comes out at dusk."],
  "naka-stroll": [17, 23, "The avenue lights wait until evening."],
  lion: [11, 22, "The kissaten is dark. Records start at 11."],
  ramen: [11, 22, "The noren is still down. Ramen starts at 11."],
  sento: [12, 22, "The bath opens at noon."],
  nonbei: [17, 23, "This alley wakes up after 17:00."],
  golden: [17, 23, "Golden Gai is a night place. Come back after 17:00."],
  omoide: [17, 23, "The yakitori smoke starts in the evening."],
  harmonica: [17, 23, "The stools fill up after dark."],
  hoppy: [17, 23, "Hoppy Street lights its lanterns after 17:00."],
  yoko: [17, 23, "Under the tracks, the counters open at dusk."],
  yanaka: [8, 17, "Yanaka Ginza is a daytime shopping street."],
  shotengai: [8, 17, "The arcade opens in the morning."],
  dagashi: [8, 18, "The candy shop is a daytime stop."],
  depachika: [10, 20, "The food floor runs from 10."],
  nakamise: [9, 19, "Nakamise opens at 9 and closes by evening."],
  ameyoko: [8, 18, "Ameyoko is a morning and afternoon market."],
  senso: [6, 17, "The temple grounds are a daytime visit."],
  kanda: [9, 17, "The shrine on the hill is a daytime stop."],
  gacha: [10, 21, "The capsule machines open at 10."],
  "river-bench": [17, 23, "The river show waits until evening."],
  geta: [17, 23, "The geta sound belongs to the evening slope."]
};
const CAPSULES = [
  { id: "shiba", name: "Shiba squeeze", nameJa: "柴犬", rare: false },
  { id: "lantern-cap", name: "Lantern", nameJa: "提灯", rare: false },
  { id: "onigiri-cap", name: "Onigiri", nameJa: "おにぎり", rare: false },
  { id: "train-cap", name: "Yamanote", nameJa: "山手線", rare: false },
  { id: "neko-cap", name: "Beckoning cat", nameJa: "招き猫", rare: false },
  { id: "tower-cap", name: "Tiny tower", nameJa: "タワー", rare: true },
  { id: "daruma", name: "Daruma", nameJa: "だるま", rare: true },
  { id: "kaminari", name: "Thunder gate", nameJa: "雷門", rare: true }
];
const CHARMS = [
  { id: "kotsu", name: "Safe travel", nameJa: "交通安全", perk: "Hurry is quicker." },
  { id: "kinun", name: "Money luck", nameJa: "金運", perk: "Quests pay a little more." },
  { id: "kaiun", name: "Open luck", nameJa: "開運", perk: "Rare capsules show up more." },
  { id: "kenko", name: "Health", nameJa: "健康", perk: "The bath pays a little extra." }
];
const FORTUNES = [
  { id: "daikichi", name: "大吉", line: "Great luck. The rest of the day leans your way." },
  { id: "chukichi", name: "中吉", line: "Good luck. Nothing flashy, everything fine." },
  { id: "kichi", name: "吉", line: "Luck enough. Keep walking." },
  { id: "shokichi", name: "小吉", line: "A small luck. It still counts." },
  { id: "kyo", name: "凶", line: "A small miss. Leave it on the rack." }
];
const BADGE_NAME = {
  secret: "ひみつ", night: "夜ふかし", collector: "カプセル", east: "東東京", daily: "今日", charm: "お守り"
};
const LANTERN_SPOTS = [
  [35.6599887, 139.7015062], [35.6940636, 139.7046894], [35.6930689, 139.6995016],
  [35.703743, 139.5792576], [35.6750484, 139.6994785], [35.7010379, 139.7405725],
  [35.71379, 139.794127], [35.714736, 139.79675], [35.672133, 139.760328]
];
const COACH = [
  "Arrows, WASD, or the pad. Shift or はや足 hurries. The streets under you are the real ones.",
  "Pink pins are everyday errands. Gold pins are local secrets. Walk up until a speech bubble appears.",
  "A finished quest names the real place. 📓 keeps it. ¥500 on the train board opens Asakusa, Ueno, Akihabara, and Ginza."
];
const TOYS = [
  { id: "omamori", name: "Omamori", nameJa: "お守り" },
  { id: "neko-charm", name: "Beckoning cat", nameJa: "招き猫チャーム" },
  { id: "train-pin", name: "Train pin", nameJa: "電車ピンズ" },
  { id: "onigiri-strap", name: "Onigiri strap", nameJa: "おにぎりストラップ" },
  { id: "lantern", name: "Tiny lantern", nameJa: "小さな提灯" }
];

const GLYPH = {
  cross: '<svg viewBox="0 0 24 24"><path d="M4 8h16M4 16h16M8 4v16M16 4v16" stroke="#f28aaa" stroke-width="2" fill="none"/></svg>',
  rice: '<svg viewBox="0 0 24 24"><path d="M12 4c4 3 6 6 6 9a6 6 0 1 1-12 0c0-3 2-6 6-9z" fill="#fff6e8" stroke="#e0b04a" stroke-width="1.6"/><path d="M12 8v4" stroke="#e07a4a" stroke-width="1.4"/></svg>',
  train: '<svg viewBox="0 0 24 24"><rect x="5" y="4" width="14" height="12" rx="4" fill="#d5ecff" stroke="#5c4652" stroke-width="1.4"/><circle cx="8" cy="18" r="1.6" fill="#5c4652"/><circle cx="16" cy="18" r="1.6" fill="#5c4652"/></svg>',
  can: '<svg viewBox="0 0 24 24"><rect x="8" y="3" width="8" height="18" rx="2" fill="#ff8b8b" stroke="#5c4652" stroke-width="1.2"/><path d="M8 7h8" stroke="#fff" stroke-width="1.4"/></svg>',
  bowl: '<svg viewBox="0 0 24 24"><path d="M5 10h14c0 5-3 8-7 8s-7-3-7-8z" fill="#fff1dc" stroke="#e07a28" stroke-width="1.4"/><path d="M8 7c1 1 2 1 3 0M13 7c1 1 2 1 3 0" stroke="#e07a28" fill="none"/></svg>',
  tree: '<svg viewBox="0 0 24 24"><circle cx="12" cy="9" r="5" fill="#8ed4a8"/><rect x="11" y="13" width="2" height="6" fill="#c4844a"/></svg>',
  torii: '<svg viewBox="0 0 24 24"><path d="M4 7h16M6 7v12M18 7v12M4 11h16" stroke="#e15b5b" stroke-width="2" fill="none" stroke-linecap="round"/></svg>',
  tower: '<svg viewBox="0 0 24 24"><path d="M12 3l2 4h-4zM8 9h8l2 10H6z" fill="#f28a4a" stroke="#5c4652" stroke-width="1"/></svg>',
  lantern: '<svg viewBox="0 0 24 24"><rect x="8" y="5" width="8" height="12" rx="3" fill="#ffb15a" stroke="#5c4652" stroke-width="1.2"/><path d="M12 3v2M12 17v3" stroke="#5c4652"/></svg>',
  cup: '<svg viewBox="0 0 24 24"><path d="M6 8h10v5a4 4 0 0 1-4 4H10a4 4 0 0 1-4-4z" fill="#fff" stroke="#5c4652"/><path d="M16 9h2a2 2 0 0 1 0 4h-2" fill="none" stroke="#5c4652"/></svg>',
  bath: '<svg viewBox="0 0 24 24"><path d="M5 12h14v3a4 4 0 0 1-4 4H9a4 4 0 0 1-4-4z" fill="#d5ecff" stroke="#5c4652"/><path d="M8 12V8a2 2 0 0 1 4 0" fill="none" stroke="#5c4652"/></svg>',
  soba: '<svg viewBox="0 0 24 24"><path d="M7 8h10v8a3 3 0 0 1-3 3h-4a3 3 0 0 1-3-3z" fill="#fff6e8" stroke="#5c4652"/><path d="M9 5v3M12 4v4M15 5v3" stroke="#c4844a"/></svg>',
  bag: '<svg viewBox="0 0 24 24"><path d="M7 9h10l-1 10H8z" fill="#ffd0e0" stroke="#5c4652"/><path d="M9 9V7a3 3 0 0 1 6 0v2" fill="none" stroke="#5c4652"/></svg>',
  shirt: '<svg viewBox="0 0 24 24"><path d="M8 6l4 2 4-2 3 3-3 2v9H8V11L5 9z" fill="#d5ecff" stroke="#5c4652"/></svg>',
  cat: '<svg viewBox="0 0 24 24"><path d="M6 10l2-5 4 3 4-3 2 5v6a6 6 0 0 1-12 0z" fill="#ffb15a"/><circle cx="10" cy="12" r="1" fill="#5c4652"/><circle cx="14" cy="12" r="1" fill="#5c4652"/></svg>',
  stream: '<svg viewBox="0 0 24 24"><path d="M4 14c2-3 4-3 6 0s4 3 6 0 4-3 6 0" stroke="#67b7d6" stroke-width="2" fill="none"/><path d="M4 18c2-3 4-3 6 0s4 3 6 0 4-3 6 0" stroke="#8ed4a8" stroke-width="2" fill="none"/></svg>',
  leaf: '<svg viewBox="0 0 24 24"><path d="M5 16c6-1 10-6 12-12-6 2-11 6-12 12z" fill="#8ed4a8" stroke="#5c4652"/></svg>',
  arcade: '<svg viewBox="0 0 24 24"><path d="M4 16V9l8-4 8 4v7" fill="#fff" stroke="#5c4652"/><path d="M8 16v-4h3v4M13 16v-4h3v4" stroke="#f28aaa"/></svg>',
  lane: '<svg viewBox="0 0 24 24"><path d="M4 18l6-12M14 6l6 12M9 12h6" stroke="#c4841d" stroke-width="2" fill="none" stroke-linecap="round"/></svg>',
  candy: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="5" fill="#ff8fb8" stroke="#5c4652"/><path d="M7 7L4 4M17 17l3 3M17 7l3-3M7 17l-3 3" stroke="#f28aaa" stroke-width="1.6"/></svg>'
};

const state = {
  characterId: null,
  lat: START.lat,
  lng: START.lng,
  facing: 1,
  completed: {},
  activeId: "scramble",
  muted: false,
  introduced: false,
  hurry: false,
  dest: null,
  keys: {},
  busy: false,
  userPanned: false,
  tab: "daily",
  yen: 800,
  hour: 9,
  stamps: [],
  toys: [],
  walked: 0,
  east: false,
  capsules: [],
  charms: [],
  charm: null,
  badges: [],
  streak: 0,
  lastDate: "",
  todayCount: 0,
  goalDone: "",
  coach: 0,
  bookTab: "places",
  rain: false,
  locals: {},
  foods: [],
  eki: [],
  room: [],
  photos: [],
  plush: [],
  draft: [],
  wear: "",
  ownedWear: [],
  emote: "",
  rumors: [],
  tales: {},
  seasonPick: "",
  rally: [],
  moodDate: "",
  datePick: "",
  clockMode: "real",
    snow: false,
    doorPine: false,
    energy: 3,
  energySpent: 0
};

let map, player, poiMarkers = [], lanternMarkers = [], landmarkMarkers = [], audioCtx, locMap, musicTimer, timingFrame, rhythmTimer, performerFrame, rainGain;
let rhythmStep = 0;
let miniTimer = 0;
let rhythmHits = 0;
let lastTs = 0;
let idleFor = 0;
let walkEase = 0;
let photoMode = false;
let photoFilter = "warm";
let photoFrame = "washi";
let photoMarks = [];
let photoDated = true;
let restPose = "";
let wakeUntil = 0;
let saveTimer = 0;
let movedSinceSave = false;
let waitTimer = 0;
let ritual = 0;
let cleanPhase = 0;
let cleanHits = {};
let peelN = 0;
let cardPlace = null;
let cardMode = "play";

function esc(s) {
  return String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
}
function mLng(lat) { return M_LAT * Math.cos(lat * Math.PI / 180); }
function dist(a, b) {
  const lat = ((a.lat + b.lat) / 2) * Math.PI / 180;
  const dy = (a.lat - b.lat) * M_LAT;
  const dx = (a.lng - b.lng) * M_LAT * Math.cos(lat);
  return Math.hypot(dx, dy);
}
function here() { return { lat: state.lat, lng: state.lng }; }
function formatDist(m) {
  if (m < 950) return Math.max(1, Math.round(m)) + " m";
  return (m / 1000).toFixed(1) + " km";
}
function done(id) { return !!state.completed[id]; }
function gameDate() {
  if (state.datePick) return new Date(state.datePick + "T12:00:00");
  return new Date();
}
function inWhen(when) {
  const d = gameDate();
  const month = d.getMonth() + 1;
  const day = d.getDate();
  if (when.ranges) return when.ranges.some((r) => month === r.month && day >= r.from && day <= r.to);
  if (when.month != null && month !== when.month) return false;
  if (when.from != null && day < when.from) return false;
  if (when.to != null && day > when.to) return false;
  return true;
}
function dateKey() {
  const d = gameDate();
  return d.getFullYear() + "-" + (d.getMonth() + 1) + "-" + d.getDate();
}
function snowFacts() {
  const d = gameDate();
  const month = d.getMonth() + 1;
  const day = d.getDate();
  const winter = month === 12 || month === 1 || month === 2;
  const start = 9 + (day % 4);
  return { daySnow: winter && ((month + day) % 3 === 0), start: start, span: 4 };
}
function snowingNow() {
  const key = dateKey();
  if (state.snowHoldDate === key && state.snowHold != null) return !!state.snowHold;
  const facts = snowFacts();
  return facts.daySnow && state.hour >= facts.start && state.hour < facts.start + facts.span;
}
let snowAt = 0;
function maybeWeather() {
  const now = performance.now();
  if (now - snowAt < 1000) return;
  snowAt = now;
  const on = snowingNow() || inWhen({ month: 12, from: 24, to: 24 });
  if (!!state.snow === on) return;
  state.snow = on;
  applySky();
}
function playableMissions() {
  return MISSIONS.filter((m) => {
    if (m.east && !state.east) return false;
    if (m.season && m.season !== seasonId()) return false;
    if (m.rumor && !(state.rumors || []).includes(m.rumor)) return false;
    if (m.after && !done(m.after)) return false;
    if (m.when && !inWhen(m.when)) return false;
    if (m.needs && m.needs.some((id) => !done(id))) return false;
    return true;
  });
}
function everyday() { return playableMissions().filter((m) => !m.secret); }
function secrets() { return playableMissions().filter((m) => m.secret); }
function countDone(list) { return list.filter((m) => done(m.id)).length; }

function load() {
  try {
    const raw = localStorage.getItem(SAVE_KEY);
    if (!raw) return null;
    const data = JSON.parse(raw);
    if (!data || !data.characterId || (data.version !== 1 && data.version !== 2 && data.version !== 3)) return null;
    return data;
  } catch (e) { return null; }
}
function save() {
  const data = {
    version: 3,
    characterId: state.characterId,
    lat: state.lat,
    lng: state.lng,
    facing: state.facing,
    completed: state.completed,
    activeId: state.activeId,
    muted: state.muted,
    introduced: state.introduced,
    tab: state.tab,
    yen: state.yen,
    hour: state.hour,
    stamps: state.stamps,
    toys: state.toys,
    east: !!state.east,
    capsules: state.capsules,
    charms: state.charms,
    charm: state.charm,
    badges: state.badges,
    streak: state.streak,
    lastDate: state.lastDate,
    todayCount: state.todayCount,
    goalDone: state.goalDone,
    coach: state.coach,
    rain: !!state.rain,
    locals: state.locals || {},
    foods: state.foods || [],
    eki: state.eki || [],
    room: state.room || [],
    photos: state.photos || [],
    plush: state.plush || [],
    wear: state.wear || "",
    ownedWear: state.ownedWear || [],
    rumors: state.rumors || [],
    tales: state.tales || {},
    festival: state.festival || null,
    seasonPick: state.seasonPick || "",
    rally: state.rally || [],
    moodDate: state.moodDate || "",
    datePick: state.datePick || "",
    clockMode: state.clockMode === "game" ? "game" : "real",
    snow: !!state.snow,
    snowHold: state.snowHold == null ? null : !!state.snowHold,
    snowHoldDate: state.snowHoldDate || "",
    doorPine: !!state.doorPine,
    energy: state.energy == null ? 3 : state.energy,
    energySpent: state.energySpent || 0,
    yuzuDate: state.yuzuDate || "",
    emas: state.emas || []
  };
  try { localStorage.setItem(SAVE_KEY, JSON.stringify(data)); } catch (e) { /* ignore quota */ }
  movedSinceSave = false;
}
function scheduleSave() {
  movedSinceSave = true;
  clearTimeout(saveTimer);
  saveTimer = setTimeout(save, 1500);
}

function audio() {
  if (state.muted) return null;
  const AC = window.AudioContext || window.webkitAudioContext;
  if (!AC) return null;
  if (!audioCtx) audioCtx = new AC();
  if (audioCtx.state === "suspended") audioCtx.resume();
  return audioCtx;
}
function tone(ctx, freq, t, dur, gain) {
  const o = ctx.createOscillator();
  const g = ctx.createGain();
  o.type = "sine";
  o.frequency.value = freq;
  g.gain.setValueAtTime(0.0001, t);
  g.gain.exponentialRampToValueAtTime(gain, t + 0.02);
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  o.connect(g); g.connect(ctx.destination);
  o.start(t); o.stop(t + dur + 0.02);
}
function chime() {
  const ctx = audio();
  if (!ctx) return;
  const t = ctx.currentTime;
  [523, 659, 784, 1046, 1318].forEach((f, i) => tone(ctx, f, t + i * 0.07, 0.2, 0.045));
}

function nearestPlace(missionId, from) {
  const list = placesFor(missionId);
  if (!list.length) return null;
  return list.reduce((best, p) => dist(from, p) < dist(from, best) ? p : best);
}
function nearestStation(from) {
  return STATIONS.reduce((best, s) => dist(from, s) < dist(from, best) ? s : best);
}
function nextIncomplete() {
  return playableMissions().find((m) => !done(m.id)) || null;
}
function unlockedPlace(p) {
  const st = STATIONS.find((s) => s.id === p.id);
  if (st && st.east && !state.east) return false;
  const m = missionById(p.mission);
  if (m && m.east && !state.east) return false;
  return true;
}
function grantBadge(id) {
  if (!state.badges) state.badges = [];
  if (state.badges.includes(id)) return;
  state.badges.push(id);
}
function rankName() {
  const n = state.stamps.length;
  if (n >= 12) return "地元";
  if (n >= 6) return "通";
  if (n >= 3) return "近所";
  return "見習い";
}
function hoursOf(mission) { return HOURS[mission.id] || null; }
function placeOpen(mission) {
  const h = hoursOf(mission);
  if (!h) return true;
  return state.hour >= h[0] && state.hour < h[1];
}
function giveToy(t) {
  if (!state.toys.some((x) => x.id === t.id)) state.toys.push(t);
}
function activeMission() { return missionById(state.activeId) || nextIncomplete() || MISSIONS[0]; }

function clamp() {
  state.lat = Math.min(BOUNDS.north, Math.max(BOUNDS.south, state.lat));
  state.lng = Math.min(BOUNDS.east, Math.max(BOUNDS.west, state.lng));
}

function initMap() {
  map = new maplibregl.Map({
    container: "map",
    style: "css/cartoon-style.json",
    center: [state.lng, state.lat],
    zoom: 16.4,
    minZoom: 12.5,
    maxZoom: 18.5,
    maxBounds: [[BOUNDS.west, BOUNDS.south], [BOUNDS.east, BOUNDS.north]],
    attributionControl: true,
    fadeDuration: 0,
    pixelRatio: window.innerWidth < 520 ? 0.75 : Math.min(window.devicePixelRatio || 1, 1.5),
    dragRotate: false,
    pitchWithRotate: false,
    keyboard: false,
    doubleClickZoom: false,
    preserveDrawingBuffer: true
  });
  map.addControl(new maplibregl.NavigationControl({ showCompass: false, visualizePitch: false }), "top-right");
  map.on("dragstart", (e) => {
    state.userPanned = true;
    setMapPanning(true);
    document.getElementById("game").classList.add("map-panning");
    startPanCache(e);
  });
  map.on("drag", (e) => {
    movePanCache(e);
  });
  map.on("dragend", () => {
    endPanCache();
    setMapPanning(false);
    document.getElementById("game").classList.remove("map-panning");
  });
  map.on("movestart", () => {
    if (!state.userPanned) return;
    setMapPanning(true);
    document.getElementById("game").classList.add("map-panning");
  });
  map.on("moveend", () => {
    endPanCache();
    if (state.userPanned) setTimeout(rememberPanShot, 480);
    syncNakaTrees();
    setMapPanning(false);
    document.getElementById("game").classList.remove("map-panning");
  });
  map.on("click", (e) => {
    if (state.busy || photoMode) return;
    if (e.originalEvent && e.originalEvent.target.closest(".char-marker")) return;
    state.dest = { lat: e.lngLat.lat, lng: e.lngLat.lng };
    state.userPanned = false;
  });
  map.on("error", (ev) => {
    const msg = (ev && ev.error && ev.error.message) || "";
    console.error("map", msg);
    if (/style|ajax|network|failed/i.test(msg)) {
      const b = document.getElementById("banner");
      if (!b.hidden) return;
      b.hidden = false;
      b.textContent = "The cartoon map needs a network connection. Your stamps are still saved on this device.";
    }
  });
  const el = document.createElement("div");
  el.className = "char-marker";
  el.innerHTML = spriteHtml();
  el.addEventListener("click", (ev) => {
    ev.stopPropagation();
    if (restPose === "sit" || restPose === "yawn" || restPose === "stretch" || restPose === "nap") {
      idleFor = 0;
      restPose = "wake";
      wakeUntil = performance.now() + 900;
    }
  });
  player = new maplibregl.Marker({ element: el, anchor: "bottom" }).setLngLat([state.lng, state.lat]).addTo(map);
  map.on("zoom", syncZoomChrome);
  map.on("load", () => {
    buildMarkers();
    buildLandmarks();
    buildAtmosphere();
    applySky();
    syncZoomChrome();
    if (!state.introduced && state.coach < COACH.length) showCoach();
    syncWarmTrail();
    syncNakaTrees();
    const inner = document.querySelector(".maplibregl-ctrl-attrib-inner");
    if (inner && !/OpenStreetMap/.test(inner.textContent)) {
      inner.insertAdjacentHTML("beforeend", ' © <a href="https://www.openstreetmap.org/copyright" target="_blank">OpenStreetMap</a> © <a href="https://openmaptiles.org/" target="_blank">OpenMapTiles</a> <a href="https://openfreemap.org" target="_blank">OpenFreeMap</a>');
    }
  });
}

function wearSvg() {
  const w = state.wear || "";
  if (w === "hat") return `<ellipse cx="40" cy="6" rx="16" ry="5" fill="#f28aaa"/><rect x="28" y="4" width="24" height="5" rx="2" fill="#e07a96"/>`;
  if (w === "santa") return `<path d="M24 12 L40 -4 L56 12 Z" fill="#e15b5b"/><circle cx="57" cy="12" r="4" fill="#fff"/><rect x="23" y="11" width="34" height="5" rx="2" fill="#fff"/>`;
  if (w === "scarf") return `<path d="M24 46 h32 q2 10 -6 14 h-8 q-2 -4 0 -8z" fill="#e07a4a"/>`;
  if (w === "umbrella") return `<path d="M62 6 q-18 10 -22 20 h44 q-4 -10 -22 -20z" fill="#f4b7c8" stroke="#e07a96"/><line x1="62" y1="26" x2="62" y2="78" stroke="#5c4652" stroke-width="1.4"/>`;
  if (w === "pack") return `<rect x="6" y="48" width="14" height="18" rx="4" fill="#7eb6d4"/>`;
  if (w === "happi") return `<path d="M22 48 h36 l4 28 H18z" fill="#e15b5b" opacity=".9"/>`;
  if (w === "hanten") return `<path d="M20 46 h40 l6 32 H16z" fill="#3d5a80"/><path d="M28 54 h24" stroke="#f0c36a" stroke-width="2"/>`;
  return "";
}
function mapAvatar() {
  const raw = characterSvg(state.characterId) || "";
  const inner = raw.replace(/^<svg[^>]*>/, "").replace(/<\/svg>\s*$/, "");
  const em = state.emote || "";
  return `<svg class="avatar" viewBox="0 0 80 104" aria-hidden="true">
    <ellipse class="dust" cx="26" cy="98" rx="7" ry="2.2" fill="#e7d3c4"/>
    <ellipse class="dust d2" cx="54" cy="98" rx="6" ry="2" fill="#e7d3c4"/>
    <rect class="leg l" x="30" y="74" width="7" height="18" rx="3" fill="#6a5a62"/>
    <rect class="leg r" x="44" y="74" width="7" height="18" rx="3" fill="#6a5a62"/>
    <rect x="24" y="50" width="32" height="28" rx="14" fill="#fff7f1" stroke="#f3c6d4" stroke-width="1.2"/>
    <g transform="translate(16,0) scale(0.3)">${inner}</g>
    ${wearSvg()}
    <text class="emote" x="60" y="18" font-size="14">${em}</text>
  </svg>`;
}
function spriteHtml() {
  return `<div class="sprite" id="sprite" style="transform:scaleX(${state.facing})"><div class="bob">${mapAvatar()}</div></div>`;
}
function paintCharacter() {
  if (!player) return;
  const el = player.getElement();
  if (el) el.innerHTML = spriteHtml();
}

function visiblePlaces() {
  const out = [];
  for (const m of playableMissions()) {
    const places = placesFor(m.id).filter(unlockedPlace);
    if (!places.length) continue;
    if (!done(m.id) || m.repeat || m.id === "station") out.push(...places);
    else {
      const keep = state.completed[m.id] && state.completed[m.id].placeId;
      const one = places.find((p) => p.id === keep) || places[0];
      if (one) out.push(one);
    }
  }
  return out;
}
function pinIcon(kind) {
  if (kind === "food") return `<svg viewBox="0 0 16 16"><path d="M8 3 l3 8 H5 z" fill="#fff6e8" stroke="#e7c9a8"/></svg>`;
  if (kind === "bath") return `<svg viewBox="0 0 16 16"><path d="M3 8 h10 v3 a3 3 0 0 1 -10 0z" fill="#9fd4f2"/><path d="M5 6 q1 -2 2 0 M9 5 q1 -2 2 0" fill="none" stroke="#fff"/></svg>`;
  if (kind === "shrine") return `<svg viewBox="0 0 16 16"><rect x="2" y="3" width="12" height="2" fill="#e15b5b"/><rect x="4" y="6" width="8" height="1.4" fill="#e15b5b"/><rect x="5" y="6" width="1.4" height="7" fill="#e15b5b"/><rect x="9.6" y="6" width="1.4" height="7" fill="#e15b5b"/></svg>`;
  if (kind === "station") return `<svg viewBox="0 0 16 16"><rect x="2" y="6" width="12" height="5" rx="1.5" fill="#fff" stroke="#7eb6d4"/><circle cx="5" cy="12.5" r="1.2" fill="#5c4652"/><circle cx="11" cy="12.5" r="1.2" fill="#5c4652"/></svg>`;
  if (kind === "park") return `<svg viewBox="0 0 16 16"><ellipse cx="8" cy="7" rx="4" ry="3" fill="#8ed4a8"/><rect x="7.3" y="9" width="1.4" height="4" fill="#8a5a4a"/></svg>`;
  return `<svg viewBox="0 0 16 16"><path d="M4 6 h8 l-1 6 H5 z" fill="#f4b7c8"/><path d="M6 6 V4 h4 v2" fill="none" stroke="#e07a96"/></svg>`;
}
function pinCat(m) {
  const id = m.id;
  const food = /onigiri|ramen|soba|dagashi|depachika|kakigori|oden|mochi|yakiimo|sakura|lion|hoppy|kissa/.test(id);
  const bath = /sento/.test(id);
  const shrine = /shrine|kanda|inari|neko|suwa|hatsumode|senso|tori/.test(id);
  const station = id === "station";
  const park = /park|momiji|hanami|meguro|valley|sky/.test(id);
  const kind = food ? "food" : bath ? "bath" : shrine ? "shrine" : station ? "station" : park ? "park" : "shop";
  return `<i class="pin-cat" data-kind="${kind}" aria-hidden="true">${pinIcon(kind)}</i>`;
}
function buildMarkers() {
  if (!map) return;
  poiMarkers.forEach((mk) => mk.remove());
  poiMarkers = [];
  const active = state.activeId;
  for (const p of visiblePlaces()) {
    const m = missionById(p.mission);
    const isDone = done(p.mission);
    const cls = ["pin", m.secret ? "secret" : "everyday", p.mission === active && !isDone ? "active" : "", isDone ? "done" : ""].join(" ");
    const el = document.createElement("button");
    el.type = "button";
    el.className = "pin-marker";
    el.dataset.place = p.id;
    const art = (HOUSE[m.glyph] || HOUSE.lane)();
    el.innerHTML = `<div class="${cls}">${pinCat(m)}<em class="pin-tag">${esc(p.nameJa)}</em>${art}</div>`;
    el.addEventListener("click", (ev) => {
      ev.stopPropagation();
      if (state.busy) return;
      state.activeId = p.mission;
      state.dest = { lat: p.lat, lng: p.lng };
      state.userPanned = false;
      renderQuest();
      renderHud();
      buildMarkers();
    });
    const marker = new maplibregl.Marker({ element: el, anchor: "bottom" }).setLngLat([p.lng, p.lat]).addTo(map);
    poiMarkers.push(marker);
  }
}

let lastJump = 0;
let townAt = 0;
let mapPanning = false;
function setMapPanning(on) {
  mapPanning = !!on;
  const el = document.getElementById("map");
  if (el) el.classList.toggle("map-panning", mapPanning);
}
let panCacheOn = false;
let panCachePoint = null;
let panShot = null;
let panPad = 0;
let panBuilding = false;
let panOffMap = null;
function rememberPanShot() {
  if (window.innerWidth >= 520 || !map || panCacheOn || panBuilding) return;
  panBuilding = true;
  const src = map.getCanvas();
  if (!src || src.width < 8) { panBuilding = false; return; }
  const mapEl = document.getElementById("map");
  const w = mapEl.clientWidth;
  const h = mapEl.clientHeight;
  const pad = 96;
  const center = map.getCenter();
  const zoom = map.getZoom();
  let host = document.getElementById("pan-offscreen");
  if (!host) {
    host = document.createElement("div");
    host.id = "pan-offscreen";
    host.setAttribute("aria-hidden", "true");
    document.body.appendChild(host);
  }
  host.style.cssText = "position:fixed;left:-4000px;top:0;width:" + (w + pad * 2) + "px;height:" + (h + pad * 2) + "px;pointer-events:none;visibility:hidden;";
  if (!panOffMap) {
    panOffMap = new maplibregl.Map({
      container: host,
      style: "css/cartoon-style.json",
      center: [center.lng, center.lat],
      zoom: zoom,
      interactive: false,
      attributionControl: false,
      fadeDuration: 0,
      pixelRatio: 0.75
    });
  } else {
    panOffMap.resize();
    panOffMap.jumpTo({ center: [center.lng, center.lat], zoom: zoom });
  }
  let settled = false;
  const finish = () => {
    if (settled) return;
    settled = true;
    try {
      const wide = panOffMap.getCanvas();
      if (!panShot) panShot = document.createElement("canvas");
      panShot.width = wide.width;
      panShot.height = wide.height;
      panShot.getContext("2d").drawImage(wide, 0, 0);
      panPad = pad;
    } catch (err) {
      panShot = null;
      panPad = 0;
    }
    panBuilding = false;
  };
  panOffMap.once("idle", finish);
  setTimeout(finish, 900);
}
function startPanCache(e) {
  if (window.innerWidth >= 520 || !map) return;
  const src = map.getCanvas();
  if (!src || src.width < 8) return;
  const mapEl = document.getElementById("map");
  let overlay = document.getElementById("pan-cache");
  if (!overlay) {
    overlay = document.createElement("canvas");
    overlay.id = "pan-cache";
    mapEl.appendChild(overlay);
  }
  const pad = panShot && panPad ? panPad : 0;
  const scale = src.clientWidth ? src.width / src.clientWidth : 1;
  overlay.width = panShot ? panShot.width : src.width;
  overlay.height = panShot ? panShot.height : src.height;
  overlay.style.width = (src.clientWidth + pad * 2) + "px";
  overlay.style.height = (src.clientHeight + pad * 2) + "px";
  overlay.style.left = (-pad) + "px";
  overlay.style.top = (-pad) + "px";
  try {
    const ctx = overlay.getContext("2d");
    if (panShot) ctx.drawImage(panShot, 0, 0);
    else ctx.drawImage(src, 0, 0);
  } catch (err) { return; }
  overlay.hidden = false;
  overlay.style.transform = "translate(0px, 0px)";
  src.style.visibility = "hidden";
  panCacheOn = true;
  panCachePoint = e && e.point ? { x: e.point.x, y: e.point.y } : null;
}
function movePanCache(e) {
  if (!panCacheOn || !e || !e.point || !panCachePoint) return;
  const overlay = document.getElementById("pan-cache");
  if (!overlay) return;
  overlay.style.transform = "translate(" + (e.point.x - panCachePoint.x) + "px, " + (e.point.y - panCachePoint.y) + "px)";
}
function endPanCache() {
  if (!panCacheOn) return;
  panCacheOn = false;
  panCachePoint = null;
  const overlay = document.getElementById("pan-cache");
  if (overlay) overlay.hidden = true;
  if (map) {
    const src = map.getCanvas();
    if (src) src.style.visibility = "";
    map.triggerRepaint();
  }
}
function step(dt) {
  if (!map) return;
  maybeWeather();
  let vx = 0, vy = 0;
  if (!state.busy) {
    if (state.keys.left) vx -= 1;
    if (state.keys.right) vx += 1;
    if (state.keys.up) vy += 1;
    if (state.keys.down) vy -= 1;
    if (vx || vy) {
      state.dest = null;
      const len = Math.hypot(vx, vy);
      vx /= len; vy /= len;
    } else if (state.dest) {
      const dx = (state.dest.lng - state.lng) * mLng(state.lat);
      const dy = (state.dest.lat - state.lat) * M_LAT;
      const d = Math.hypot(dx, dy);
      if (d < 2.2) state.dest = null;
      else { vx = dx / d; vy = dy / d; }
    }
  }
  let atRed = false;
  if (typeof crossingHere === "function") {
    const cross = crossingHere();
    if (cross && cross.phase === "wait" && dist(here(), cross) < 14) atRed = true;
  }
  if (atRed) { vx = 0; vy = 0; }
  const moving = !!(vx || vy);
  walkEase = moving ? Math.min(1, walkEase + dt * 2.4) : Math.max(0, walkEase - dt * 3.2);
  let showStep = true;
  if (moving) {
    let speed = ((state.hurry || state.keys.hurry) ? HURRY : WALK) * Math.max(0.15, walkEase);
    if ((state.energy ?? 3) <= 0) speed *= 0.7;
    if (state.charm === "kotsu" && (state.hurry || state.keys.hurry)) speed = 36;
    state.lat += (vy * speed * dt) / M_LAT;
    state.lng += (vx * speed * dt) / mLng(state.lat);
    clamp();
    if (Math.abs(vx) > 0.25) state.facing = vx > 0 ? 1 : -1;
    if (!state.userPanned) {
      const narrow = window.innerWidth < 520;
      const now = performance.now();
      showStep = !narrow || now - lastJump > 100;
      if (showStep) {
        map.jumpTo({ center: [state.lng, state.lat] });
        lastJump = now;
      }
    }
    state.walked += speed * dt;
    const spent = Math.floor(state.walked / 450);
    if (spent > (state.energySpent || 0)) {
      state.energy = Math.max(0, (state.energy ?? 3) - (spent - (state.energySpent || 0)));
      state.energySpent = spent;
    }
    if (state.walked > 280) maybeEncounter();
    scheduleSave();
  }
  if (showStep || !moving || state.userPanned) player.setLngLat([state.lng, state.lat]);
  if (moving) {
    idleFor = 0;
    restPose = "";
    state.emote = "";
  } else if (restPose === "wake") {
    if (performance.now() > wakeUntil) restPose = "";
  } else if (!state.busy) {
    idleFor += dt;
    const warmSpot = dist(here(), { lat: 35.65955, lng: 139.70235 }) < 55 || dist(here(), { lat: 35.7244, lng: 139.76449 }) < 55;
    restPose = warmSpot
      ? (idleFor > 6 ? "nap" : idleFor > 5 ? "stretch" : idleFor > 3.5 ? "yawn" : idleFor > 2 ? "sit" : "")
      : (idleFor > 12 ? "nap" : idleFor > 9 ? "stretch" : idleFor > 7 ? "yawn" : idleFor > 3 ? "sit" : "");
  }
  const sp = document.getElementById("sprite");
  if (sp) {
    sp.classList.toggle("walking", moving && !atRed);
    sp.classList.toggle("wait-light", atRed);
    sp.classList.toggle("idle", !moving && !restPose);
    sp.classList.toggle("sit", restPose === "sit" || restPose === "yawn" || restPose === "stretch" || restPose === "nap");
    sp.classList.toggle("yawn", restPose === "yawn");
    sp.classList.toggle("stretch", restPose === "stretch");
    sp.classList.toggle("nap", restPose === "nap");
    sp.classList.toggle("wake", restPose === "wake");
    const homeNap = restPose === "nap" && dist(here(), { lat: 35.65955, lng: 139.70235 }) < 55 && seasonId() === "fuyu";
    const breath = seasonId() === "fuyu" && (state.hour < 9 || state.hour >= 17);
    sp.classList.toggle("kotatsu-nap", homeNap);
    sp.classList.toggle("breath", breath);
    sp.classList.toggle("snow-nap", restPose === "nap" && snowingNow() && !homeNap);
    const glance = stepNear;
    sp.classList.toggle("look-east", !moving && !!glance && glance.lng > state.lng);
    sp.classList.toggle("look-west", !moving && !!glance && glance.lng <= state.lng);
    sp.classList.toggle("cold", state.hour < 9 || state.hour >= 19 || seasonId() === "fuyu");
    sp.style.transform = `scaleX(${state.facing})`;
    const fold = restPose === "nap"
      ? ["rotate(96 34 78)", "rotate(78 48 78)"]
      : restPose === "stretch"
        ? ["rotate(18 34 74)", "rotate(-18 48 74)"]
        : (restPose === "sit" || restPose === "yawn")
          ? ["rotate(76 34 74)", "rotate(-76 48 74)"]
          : ["", ""];
    sp.querySelectorAll(".leg").forEach((leg, i) => {
      if (fold[i]) leg.setAttribute("transform", fold[i]);
      else leg.removeAttribute("transform");
    });
    const word = restPose === "nap" ? "zzz" : restPose === "yawn" ? "ふぁ" : restPose === "stretch" ? "んー" : "";
    let bubble = sp.querySelector(".rest-bubble");
    if (word) {
      if (!bubble) {
        bubble = document.createElement("div");
        bubble.className = "rest-bubble";
        sp.appendChild(bubble);
      }
      if (bubble.textContent !== word) bubble.textContent = word;
    } else if (bubble) bubble.remove();
  }
  if (mapPanning && window.innerWidth < 520) return;
  stepNear = nearbyPlace();
  updateBubble();
  updateCompass();
  updateArea();
}
let stepNear = null;
let narrowUi = false;
let narrowUiAt = 0;
function uiNarrow() {
  const now = performance.now();
  if (now - narrowUiAt > 600) {
    narrowUi = window.matchMedia("(max-width: 860px)").matches;
    narrowUiAt = now;
  }
  return narrowUi;
}

function nearbyPlace() {
  let best = null;
  let bestD = 1e9;
  let preferred = null;
  let prefD = 1e9;
  for (let i = 0; i < PLACES.length; i++) {
    const p = PLACES[i];
    if (!unlockedPlace(p)) continue;
    if (!(p.repeat || p.mission === "station" || !done(p.mission))) continue;
    const d = dist(here(), p);
    if (d > p.radius) continue;
    if (d < bestD) { best = p; bestD = d; }
    if (p.mission === state.activeId && d < prefD) { preferred = p; prefD = d; }
  }
  return preferred || best;
}

function updateBubble() {
  const el = document.getElementById("bubble");
  if (state.busy) { el.hidden = true; return; }
  const p = stepNear;
  if (!p) { el.hidden = true; el.dataset.place = ""; return; }
  if (restPose === "nap") { el.hidden = true; return; }
  const m = missionById(p.mission);
  el.hidden = false;
  if (el.dataset.place !== p.id) { state.emote = "♥"; paintCharacter(); }
  el.dataset.place = p.id;
  const dusk = state.hour >= 15 && state.hour < 19;
  const catsOut = dusk && dist(here(), { lat: 35.72765, lng: 139.76717 }) < 90;
  el.classList.toggle("cats-clear", catsOut);
  if (catsOut) { el.hidden = true; return; }
  document.getElementById("bubble-ja").textContent = p.nameJa;
  document.getElementById("bubble-en").textContent = p.name + (m.secret ? " · local secret" : "");
  document.getElementById("bubble-go").textContent = m.verbJa + " " + m.verb;
}
function updateCompass() {
  const m = activeMission();
  const target = m && nearestPlace(m.id, here());
  const el = document.getElementById("compass");
  if (!m || !target || done(m.id) && !nextIncomplete()) {
    if (countDone(MISSIONS) === MISSIONS.length) {
      el.hidden = false;
      document.getElementById("compass-title").textContent = "All stamps collected";
      document.getElementById("compass-dist").textContent = "日常もひみつも、コンプリート";
      document.getElementById("arrow").style.transform = "none";
      return;
    }
  }
  const mission = done(m.id) ? nextIncomplete() : m;
  if (!mission) { el.hidden = true; return; }
  const place = nearestPlace(mission.id, here());
  if (!place) { el.hidden = true; return; }
  el.hidden = false;
  const narrow = uiNarrow();
  const title = narrow ? mission.titleJa : mission.titleJa + " · " + mission.title;
  const titleEl = document.getElementById("compass-title");
  if (titleEl.textContent !== title) titleEl.textContent = title;
  const placeName = narrow ? place.nameJa : place.name;
  document.getElementById("compass-dist").textContent = formatDist(dist(here(), place)) + " · " + placeName;
  const lat = ((state.lat + place.lat) / 2) * Math.PI / 180;
  const dy = (place.lat - state.lat) * M_LAT;
  const dx = (place.lng - state.lng) * M_LAT * Math.cos(lat);
  const deg = Math.atan2(dx, dy) * 180 / Math.PI;
  document.getElementById("arrow").style.transform = `rotate(${deg}deg)`;
}
function updateArea() {
  const s = nearestStation(here());
  const d = dist(here(), s);
  const label = d < 1200 ? s.nameJa + " " + s.name : "東京 Tokyo";
  const narrow = uiNarrow();
  const text = narrow
    ? label + " · " + countDone(everyday()) + "/" + everyday().length + " · " + countDone(secrets()) + "/" + secrets().length
    : label + " · " + rankName();
  const el = document.getElementById("area-label");
  if (el.textContent !== text) el.textContent = text;
  if (typeof syncTown === "function") {
    const now = performance.now();
    const wait = window.innerWidth < 520 ? (state.userPanned ? 160 : 100) : 0;
    if (!wait || now - townAt > wait) {
      townAt = now;
      syncTown();
    }
  }
  if (typeof noteRally === "function") noteRally();
  if (state.walked > 45) maybeMood();
}

function renderHud() {
  const c = characterById(state.characterId);
  document.getElementById("who-name").textContent = c.nameJa + " " + c.name;
  document.getElementById("score-daily").textContent = countDone(everyday()) + "/" + everyday().length;
  document.getElementById("score-secret").textContent = countDone(secrets()) + "/" + secrets().length;
  document.getElementById("btn-sound").textContent = state.muted ? "🔇" : "🔔";
  document.getElementById("btn-hurry").classList.toggle("on", state.hurry);
  const pocket = document.getElementById("pocket");
  const fest = typeof festivalNow === "function" ? festivalNow() : null;
  const festLabel = fest ? " · " + festivalSpec().nameJa + (fest.done ? " まつり" : " " + fest.progress + "/3") : "";
  const hearts = "♥".repeat(state.energy ?? 3) + "♡".repeat(Math.max(0, 3 - (state.energy ?? 3)));
  const yuzu = state.yuzuDate === dateKey() ? " · ゆず" : "";
  if (pocket) pocket.textContent = "¥" + state.yen + " · " + clockLabel() + " · " + hearts + festLabel + yuzu;
  const hanabiBtn = document.getElementById("btn-hanabi");
  if (hanabiBtn) {
    const nearRiver = dist(here(), { lat: 35.714, lng: 139.8018 }) < 1600;
    const playing = document.getElementById("hanabi") && !document.getElementById("hanabi").hidden;
    hanabiBtn.hidden = !(seasonId() === "natsu" && done("fireworks") && nearRiver) || playing;
  }
}

function renderQuest() {
  const list = document.getElementById("quest-list");
  const items = (state.tab === "secret" ? secrets() : everyday()).slice().sort((a, b) => (a.season ? 0 : 1) - (b.season ? 0 : 1));
  document.getElementById("tab-daily").classList.toggle("on", state.tab === "daily");
  document.getElementById("tab-secret").classList.toggle("on", state.tab === "secret");
  list.innerHTML = items.map((m) => {
    const place = nearestPlace(m.id, here());
    const d = place ? formatDist(dist(here(), place)) : "";
    const on = m.id === state.activeId ? " on" : "";
    const dn = done(m.id) ? " done" : "";
    const badge = m.secret ? '<span class="badge">ひみつ</span>' : "";
    const hours = hoursOf(m);
    const shut = !done(m.id) && hours && !placeOpen(m) ? " · " + hours[0] + ":00" : "";
    const check = done(m.id) ? "✓ " : "";
    const tipBtn = done(m.id) && m.secret ? `<button class="btn tiny" data-tip="${m.id}">Tip</button>` : "";
    const walk = !done(m.id) ? `<button class="btn tiny" data-walk="${m.id}">歩く Walk</button>` : "";
    const ride = !done(m.id) && place && dist(here(), place) > 450 ? `<button class="btn tiny" data-ride-mission="${m.id}">電車 Train</button>` : "";
    return `<button class="quest-item${on}${dn}" data-mission="${m.id}">
      <span class="q-ico">${(HOUSE[m.glyph] || HOUSE.lane)()}</span>
      <span><span class="t">${check}${esc(m.titleJa)} ${badge}</span><span class="s">${esc(m.title)} · ${esc(m.areaJa)}${esc(shut)}</span></span>
      <span class="dist" data-dist="${m.id}">${esc(d)}</span>
    </button>
    <div class="row-actions">${walk}${ride}${tipBtn}</div>`;
  }).join("");
  syncWarmTrail();
}
const WARM_IDS = ["oden", "taiyaki-oji", "amazake"];
function warmProgress() {
  return WARM_IDS.map((id) => ({ id: id, done: done(id), place: placesFor(id)[0] || null }));
}
function syncWarmTrail() {
  const stops = warmProgress().filter((s) => s.place);
  const n = stops.filter((s) => s.done).length;
  const meter = document.getElementById("warm-meter");
  if (meter) {
    meter.hidden = seasonId() !== "fuyu";
    meter.textContent = n >= 3 ? "あたため 3/3 ほかほか" : "あたため " + n + "/3 おでん → たい焼き → 甘酒";
  }
  if (!map || !map.isStyleLoaded || !map.isStyleLoaded()) return;
  const coords = stops.map((s) => [s.place.lng, s.place.lat]);
  const data = { type: "Feature", properties: {}, geometry: { type: "LineString", coordinates: coords.length > 1 ? coords : [[139.7, 35.68], [139.71, 35.68]] } };
  if (!map.getSource("warm-trail")) {
    map.addSource("warm-trail", { type: "geojson", data: data });
    map.addLayer({
      id: "warm-trail", type: "line", source: "warm-trail",
      paint: { "line-color": "#e07a4a", "line-width": 3, "line-dasharray": [1.2, 1.4], "line-opacity": 0.85 }
    });
  } else map.getSource("warm-trail").setData(data);
  const show = seasonId() === "fuyu" && n < 3;
  if (map.getLayer("warm-trail")) map.setLayoutProperty("warm-trail", "visibility", show ? "visible" : "none");
}
function refreshDists() {
  document.querySelectorAll("[data-dist]").forEach((el) => {
    const place = nearestPlace(el.dataset.dist, here());
    if (place) el.textContent = formatDist(dist(here(), place));
  });
}

function openSheet(id) {
  document.getElementById(id).hidden = false;
}
function closeSheet(id) {
  const el = document.getElementById(id);
  if (id === "quest" && window.matchMedia("(min-width: 900px)").matches) return;
  el.hidden = true;
}

function renderTrain() {
  const box = document.getElementById("train-list");
  const rows = STATIONS.filter((s) => !s.east || state.east).map((s) => {
    const d = formatDist(dist(here(), s));
    return `<button class="train-row" data-station="${s.id}">
      <span><b>${esc(s.nameJa)}</b> ${esc(s.name)}<br><small style="color:var(--ink-soft)">${esc(s.line)}</small></span>
      <span class="dist">${esc(d)}</span>
    </button>`;
  }).join("");
  const pass = state.east ? "" : `<button class="btn primary" id="buy-east" type="button" style="width:100%;margin-bottom:8px">東東京パス ¥500</button>
    <p class="sub">Asakusa, Ueno, Akihabara, and Ginza. Real stations, a temple, a market, a capsule hall.</p>`;
  box.innerHTML = pass + rows;
}

function rideTo(station) {
  document.getElementById("train").hidden = true;
  document.getElementById("quest").hidden = window.matchMedia("(max-width: 899px)").matches;
  const anim = document.getElementById("train-anim");
  document.getElementById("train-anim-label").textContent = station.nameJa + "  ·  " + station.name;
  anim.hidden = false;
  state.busy = true;
  state.dest = null;
  setTimeout(() => {
    state.lat = station.lat;
    state.lng = station.lng;
    state.userPanned = false;
    clamp();
    player.setLngLat([state.lng, state.lat]);
    const zoom = Math.max(16, Math.min(17.2, map.getZoom()));
    map.jumpTo({ center: [state.lng, state.lat], zoom });
    anim.hidden = true;
    state.busy = false;
    save();
    updateBubble();
    updateCompass();
    renderQuest();
    const ctx = audio();
    if (ctx) tone(ctx, 660, ctx.currentTime, 0.12, 0.04);
  }, 1100);
}

function placeById(id) { return PLACES.find((p) => p.id === id); }

function wardFor(place) {
  const blob = `${place.areaJa || ""} ${place.area || ""} ${place.nameJa || ""}`;
  const table = [
    [/渋谷|道玄坂|神南|スクランブル/, "Shibuya", "渋谷区"],
    [/神宮前|原宿|代々木|明治/, "Shibuya", "渋谷区"],
    [/新宿|神南/, "Shinjuku", "新宿区"],
    [/下北沢/, "Setagaya", "世田谷区"],
    [/豪徳寺|等々力/, "Setagaya", "世田谷区"],
    [/目黒|池尻/, "Meguro", "目黒区"],
    [/阿佐/, "Suginami", "杉並区"],
    [/吉祥寺/, "Musashino", "武蔵野市"],
    [/神楽坂/, "Shinjuku", "新宿区"],
    [/谷中|千駄木/, "Taito", "台東区"],
    [/虎ノ門|神谷|タワー|港/, "Minato", "港区"],
    [/浅草|上野|アメ|仲見|雷門/, "Taito", "台東区"],
    [/秋葉|神田/, "Chiyoda", "千代田区"],
    [/銀座|有楽|産直/, "Chuo", "中央区"]
  ];
  for (const [re, en, ja] of table) if (re.test(blob)) return { en, ja };
  return { en: "Tokyo", ja: "東京" };
}

function stampFrom(place, missionId) {
  const ward = wardFor(place);
  const station = nearestStation(place);
  return {
    missionId,
    placeId: place.id,
    name: place.name,
    nameJa: place.nameJa,
    area: place.areaJa || "",
    ward: ward.en,
    wardJa: ward.ja,
    station: station.name,
    stationJa: station.nameJa,
    lat: place.lat,
    lng: place.lng,
    osm: place.osm,
    at: Date.now()
  };
}

function rememberStamp(place, missionId) {
  state.stamps = state.stamps.filter((s) => s.missionId !== missionId);
  state.stamps.push(stampFrom(place, missionId));
}

function backfillStamps() {
  Object.keys(state.completed).forEach((id) => {
    if (state.stamps.some((s) => s.missionId === id)) return;
    const rec = state.completed[id];
    const place = placeById(rec.placeId) || placesFor(id)[0];
    if (place) rememberStamp(place, id);
  });
}

function clockLabel() {
  const h = state.hour;
  const part = h < 11 ? "朝" : h < 16 ? "昼" : h < 19 ? "夕" : "夜";
  return part + " " + h + ":00";
}

function applySky() {
  const el = document.getElementById("map");
  if (!el) return;
  const evening = state.hour >= 17 && state.hour < 19;
  const night = state.hour >= 19 || state.hour < 6;
  const sky = night ? "night" : evening ? "dusk" : state.hour < 8 ? "dawn" : state.hour < 15 ? "noon" : "gold";
  el.classList.toggle("evening", evening);
  el.classList.toggle("night", night);
  el.classList.toggle("sky-illume", inWhen({ month: 12, from: 24, to: 25 }) && (evening || night));
  el.classList.toggle("eve-flurry", inWhen({ month: 12, from: 24, to: 24 }));
  el.classList.toggle("rainy", !!state.rain);
  const snowOn = snowingNow() || inWhen({ month: 12, from: 24, to: 24 });
  state.snow = snowOn;
  el.classList.toggle("snowing", snowOn);
  el.classList.toggle("cold-breath", seasonId() === "fuyu" && (state.hour < 9 || state.hour >= 17));
  if (map && map.getLayer("roof-snow")) map.setPaintProperty("roof-snow", "fill-opacity", snowOn ? 0.72 : 0);
  if (map && map.getLayer("roof-rim")) map.setPaintProperty("roof-rim", "line-opacity", snowOn ? 0.95 : 0);
  if (map && map.getLayer("roof-ridge")) map.setPaintProperty("roof-ridge", "line-opacity", snowOn ? 0.88 : 0);
  if (typeof syncNakaAvenue === "function") syncNakaAvenue();
  const decor = inWhen({ ranges: [{ month: 12, from: 26, to: 31 }, { month: 1, from: 1, to: 7 }] });
  document.querySelectorAll(".pin-marker").forEach((pin) => {
    pin.classList.toggle("kadomatsu", decor);
    pin.classList.toggle("shimekazari", decor);
    pin.classList.toggle("door-pine", !!state.doorPine && pin.dataset.place === "my-room");
  });
  ["dawn", "noon", "gold", "dusk", "night"].forEach((name) => el.classList.toggle("sky-" + name, name === sky));
  el.classList.toggle("sky-longest", inWhen({ ranges: [{ month: 12, from: 21, to: 22 }] }));
  const season = seasonId();
  ["sakura", "natsu", "momiji", "fuyu"].forEach((s) => {
    el.classList.toggle("season-" + s, s === season);
    document.body.classList.toggle("season-" + s, s === season);
  });
  const wash = {
    "dawn-wash": sky === "dawn" ? 0.06 : 0,
    "gold-wash": sky === "gold" ? 0.05 : 0,
    "dusk-wash": sky === "dusk" ? 0.06 : 0,
    "night-wash": sky === "night" ? 0.12 : 0
  };
  Object.keys(wash).forEach((id) => {
    if (map && map.getLayer(id)) map.setPaintProperty(id, "fill-opacity", wash[id]);
  });
  syncLanterns();
  syncNakaTrees();
  syncLandmarks();
}
function skyWash() {
  if (!map || !map.getLayer("dawn-wash")) return null;
  return {
    dawn: map.getPaintProperty("dawn-wash", "fill-opacity"),
    gold: map.getPaintProperty("gold-wash", "fill-opacity"),
    dusk: map.getPaintProperty("dusk-wash", "fill-opacity"),
    night: map.getPaintProperty("night-wash", "fill-opacity")
  };
}
const NAKA_LINE = [
  [35.684956, 139.764466], [35.684200, 139.764220], [35.683544, 139.764003],
  [35.682900, 139.763790], [35.682281, 139.763591], [35.682132, 139.763541]
];
let nakaMarkers = [];
function nakaSamples() {
  const pts = [];
  for (let i = 0; i < NAKA_LINE.length - 1; i++) {
    const a = NAKA_LINE[i];
    const b = NAKA_LINE[i + 1];
    for (let s = 0; s < 4; s++) {
      const t = s / 4;
      pts.push([a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]);
    }
  }
  pts.push(NAKA_LINE[NAKA_LINE.length - 1]);
  return pts;
}
function nakaLineData() {
  return {
    type: "Feature",
    properties: {},
    geometry: { type: "LineString", coordinates: NAKA_LINE.map(([lat, lng]) => [lng, lat]) }
  };
}
function syncNakaAvenue() {
  if (!map) return;
  try {
  const data = nakaLineData();
  if (!map.getSource("naka-avenue")) {
    map.addSource("naka-avenue", { type: "geojson", data: data });
    map.addLayer({
      id: "naka-canopy", type: "line", source: "naka-avenue",
      layout: { "line-cap": "round", "line-join": "round" },
      paint: { "line-color": "#2f5a3c", "line-width": 38, "line-opacity": 0.9, "line-blur": 0.6 }
    });
    map.addLayer({
      id: "naka-glow", type: "line", source: "naka-avenue",
      layout: { "line-cap": "round", "line-join": "round" },
      paint: { "line-color": "#ffe7ae", "line-width": 4, "line-opacity": 0.92, "line-dasharray": [0.3, 1.5] }
    });
  } else map.getSource("naka-avenue").setData(data);
  const on = inWhen({ month: 12, from: 24, to: 25 }) && (state.hour >= 17 || state.hour < 6);
  ["naka-canopy", "naka-glow"].forEach((id) => {
    if (map.getLayer(id)) map.setLayoutProperty(id, "visibility", on ? "visible" : "none");
  });
  } catch (err) { /* style may still be settling */ }
}
function syncNakaTrees() {
  nakaMarkers.forEach((mk) => mk.remove());
  nakaMarkers = [];
  if (!map) return;
  syncNakaAvenue();
  if (!inWhen({ month: 12, from: 24, to: 25 })) return;
  if (!(state.hour >= 17 || state.hour < 6)) return;
  const bounds = map.getBounds();
  nakaSamples().forEach(([lat, lng], i) => {
    if (i % 2) return;
    if (!bounds.contains([lng, lat])) return;
    [-0.00007, 0.00007].forEach((side, s) => {
      const el = document.createElement("div");
      el.className = "naka-tree";
      el.innerHTML = `<svg viewBox="0 0 48 72" aria-hidden="true"><rect x="21" y="46" width="6" height="24" rx="2" fill="#8a5a4a"/><ellipse cx="24" cy="30" rx="18" ry="22" fill="#3f6a48"/><ellipse cx="24" cy="22" rx="12" ry="14" fill="#4f8458"/><circle cx="14" cy="26" r="2.4" fill="#ffe7ae"/><circle cx="30" cy="32" r="2.2" fill="#f0c36a"/><circle cx="24" cy="18" r="2" fill="#fff6d0"/></svg>`;
      el.style.animationDelay = ((i + s) * 0.1) + "s";
      nakaMarkers.push(new maplibregl.Marker({ element: el, anchor: "bottom" }).setLngLat([lng + side, lat]).addTo(map));
    });
  });
}
function syncLanterns() {
  lanternMarkers.forEach((mk) => mk.remove());
  lanternMarkers = [];
  if (!map) return;
  const on = state.hour >= 17 || state.hour < 6;
  if (!on) return;
  const spots = LANTERN_SPOTS.slice();
  if (inWhen({ month: 12, from: 24, to: 25 })) {
    spots.push([35.6835439, 139.7640031], [35.6592435, 139.7306133], [35.68146, 139.76657]);
  }
  spots.forEach(([lat, lng]) => {
    const el = document.createElement("div");
    el.className = "lantern-glow";
    lanternMarkers.push(new maplibregl.Marker({ element: el, anchor: "center" }).setLngLat([lng, lat]).addTo(map));
  });
}
const LANDMARKS = [
  { kind: "pagoda", name: "五重塔", lat: 35.7141, lng: 139.79604 },
  { kind: "gate", name: "雷門", lat: 35.71107, lng: 139.79639 },
  { kind: "torii", name: "大鳥居", lat: 35.67399, lng: 139.7014 },
  { kind: "torii", name: "根津神社", lat: 35.72, lng: 139.76076 },
  { kind: "scramble", name: "スクランブル", lat: 35.65948, lng: 139.70057 },
  { kind: "brick", name: "東京駅", lat: 35.68146, lng: 139.76657 },
  { kind: "village", name: "谷中", lat: 35.72766, lng: 139.76697 },
  { kind: "park", name: "上野公園", lat: 35.7142, lng: 139.7732 },
  { kind: "alley", name: "ゴールデン街", lat: 35.69406, lng: 139.70469 },
  { kind: "tower", name: "東京タワー", lat: 35.65856, lng: 139.74544 },
  { kind: "skytree", name: "スカイツリー", lat: 35.71005, lng: 139.81071 }
];
function buildLandmarks() {
  if (!map || landmarkMarkers.length) return;
  LANDMARKS.forEach((spot) => {
    const el = document.createElement("div");
    el.className = "landmark";
    el.innerHTML = `${landmarkSvg(spot.kind)}<em>${spot.name}</em>`;
    landmarkMarkers.push(new maplibregl.Marker({ element: el, anchor: "bottom" }).setLngLat([spot.lng, spot.lat]).addTo(map));
  });
}
function syncLandmarks() {
  if (!map) return;
  const z = map.getZoom();
  const show = z >= 12.4 && z <= 15.6;
  landmarkMarkers.forEach((mk) => { mk.getElement().style.display = show ? "" : "none"; });
}
function syncZoomChrome() {
  const el = document.getElementById("map");
  if (!el || !map) return;
  el.classList.toggle("named", map.getZoom() >= 15.4);
  const hush = window.innerWidth < 520 && map.getZoom() < 15;
  ["road-path", "park-name"].forEach((id) => {
    if (!map.getLayer(id)) return;
    const vis = hush ? "none" : "visible";
    if (map.getLayoutProperty(id, "visibility") !== vis) map.setLayoutProperty(id, "visibility", vis);
  });
  syncLandmarks();
  if (typeof syncTown === "function") syncTown();
}
function buildAtmosphere() {
  if (document.getElementById("atmosphere")) return;
  const root = document.createElement("div");
  root.id = "atmosphere";
  root.className = "atmosphere";
  root.setAttribute("aria-hidden", "true");
  let bits = "";
  for (let i = 0; i < 10; i++) {
    bits += `<i class="petal" style="left:${6 + i * 9}%;animation-delay:${i * 1.4}s;animation-duration:${14 + (i % 4)}s"></i>`;
    bits += `<i class="raindrop" style="left:${4 + i * 9.5}%;animation-delay:${(i % 6) * 0.25}s"></i>`;
    if (i < 4) bits += `<i class="firework" style="left:${18 + i * 18}%;top:${12 + (i % 2) * 10}%"></i>`;
    if (i < 8) bits += `<i class="snowflake" style="left:${8 + i * 11}%;animation-delay:${i * 0.4}s"></i>`;
  }
  root.innerHTML = bits;
  const canvasWrap = map.getCanvasContainer();
  if (canvasWrap && canvasWrap.parentNode) canvasWrap.parentNode.insertBefore(root, canvasWrap.nextSibling);
}
function cardHead(m, open) {
  const art = (HOUSE[m.glyph] || HOUSE.lane)();
  const seal = m.secret ? `<span class="badge">ひみつ</span>` : `<span class="badge everyday-badge">日常</span>`;
  const sign = open ? `<span class="noren-sign open">営業中 Open</span>` : `<span class="noren-sign shut">準備中 Closed</span>`;
  return `<div class="place-head">${art}<div class="noren-row">${sign}${seal}</div></div>`;
}

function closedReason(mission) {
  const h = hoursOf(mission);
  if (!h || placeOpen(mission)) return "";
  return h[2];
}

function maybeEncounter() {
  state.walked = 0;
  if (state.busy || Math.random() > 0.42) return;
  const pool = ["cat", "tourist", "kitten", "shower"];
  if (state.hour >= 11 && state.hour < 21) pool.push("performer");
  if (state.hour >= 10 && state.hour < 18) pool.push("taiyaki");
  if (state.hour >= 17) pool.push("matsuri");
  openEncounter(pool[Math.floor(Math.random() * pool.length)]);
}
function openEncounter(kind) {
  const copy = {
    cat: ["道の猫", "A cat is sitting in the lane, washing one ear.", "なでる Pet"],
    kitten: ["迷子の子猫", "A kitten is under a vending machine, mewing at nobody.", "連れて帰る Walk it home"],
    shower: ["にわか雨", "The sky opened. Someone is sharing the dry side of an umbrella.", "相合傘 Share it"],
    mood: ["今日の気分", "A neighbor leans out and asks how the day feels.", ""],
    tourist: ["迷子", "Someone is turning a paper map upside down. They want the station.", "案内する Point the way"],
    performer: ["路上ライブ", "A case is open. Clap three times when the dot sits in the green.", "拍手する Clap"],
    matsuri: ["小さな祭り", "A goldfish stall has taken the corner. Scoop the one that glows.", "すくう Scoop"],
    taiyaki: ["たい焼き", "The iron is hot. Tap while the fish is face up.", "返す Flip"]
  }[kind];
  state.busy = true;
  document.getElementById("enc-title").textContent = copy[0];
  document.getElementById("enc-body").textContent = copy[1];
  document.getElementById("enc-yes").hidden = false;
  document.getElementById("enc-yes").textContent = copy[2];
  document.getElementById("enc-play").innerHTML = "";
  const box = document.getElementById("encounter");
  box.hidden = false;
  box.dataset.kind = kind;
  if (kind === "shower" && typeof personSvg === "function") {
    document.getElementById("enc-play").innerHTML = `<div class="share-rain" aria-hidden="true"><i class="share-brolly"></i>${personSvg("salary", "#7eb6d4")}${personSvg("student", "#f4b7c8")}</div>`;
  }
  if (kind === "mood") {
    document.getElementById("enc-yes").hidden = true;
    document.getElementById("enc-play").innerHTML = `<div class="choices">
      <button type="button" data-mood="sunny"><b>ひだまり</b><span> Sunny</span></button>
      <button type="button" data-mood="hungry"><b>おなか</b><span> Hungry</span></button>
      <button type="button" data-mood="quiet"><b>しずか</b><span> Quiet</span></button>
    </div>`;
  }
}
function resolveEncounter(kind) {
  cancelAnimationFrame(performerFrame);
  clearInterval(miniTimer);
  if (kind === "cat") {
    state.yen += 40;
    giveToy({ id: "street-cat", name: "Street hello", nameJa: "道の猫" });
  } else if (kind === "kitten") {
    state.yen += 60;
    giveToy({ id: "kitten", name: "Returned kitten", nameJa: "迷子の子猫" });
  } else if (kind === "shower") {
    state.rain = true;
    if (typeof syncRain === "function") syncRain();
    state.yen += 30;
    giveToy({ id: "shared-umbrella", name: "Shared umbrella", nameJa: "相合傘" });
  } else if (kind === "tourist") {
    state.yen += 80;
  } else if (kind === "performer") {
    state.yen += 70;
    giveToy({ id: "clap", name: "Encore", nameJa: "アンコール" });
  } else if (kind === "matsuri") {
    state.yen += 100;
    giveToy({ id: "matsuri", name: "Little festival", nameJa: "小さな祭り" });
  } else if (kind === "taiyaki") {
    state.yen += 50;
    noteDish("taiyaki-street", "Face-up, three times.");
    giveToy({ id: "taiyaki", name: "Taiyaki", nameJa: "たい焼き" });
  }
  document.getElementById("encounter").hidden = true;
  state.busy = false;
  chime();
  renderHud();
  save();
}
function startPerformer() {
  document.getElementById("enc-yes").hidden = true;
  document.getElementById("enc-play").innerHTML = `<div class="timing"><div class="zone"></div><div class="dot" id="perf-dot"></div></div>
    <button class="btn primary" id="perf-tap" style="width:100%;margin-top:8px">いま Clap</button>
    <p class="sub" id="perf-count">0 / 3</p>`;
  let hits = 0;
  const t0 = performance.now();
  const dot = document.getElementById("perf-dot");
  const loop = (now) => {
    const phase = ((now - t0) % 1400) / 1400;
    const x = phase < 0.5 ? phase * 2 : (1 - phase) * 2;
    dot.style.left = (8 + x * 84) + "%";
    dot.dataset.x = String(x);
    performerFrame = requestAnimationFrame(loop);
  };
  performerFrame = requestAnimationFrame(loop);
  document.getElementById("perf-tap").onclick = () => {
    const x = Number(dot.dataset.x || 0);
    if (x > 0.42 && x < 0.58) {
      hits += 1;
      document.getElementById("perf-count").textContent = hits + " / 3";
      if (hits >= 3) resolveEncounter("performer");
    } else showToast("The beat slipped. Try the green gap.");
  };
}

function startTaiyaki() {
  document.getElementById("enc-yes").hidden = true;
  document.getElementById("enc-play").innerHTML = `<button class="btn primary" id="taiyaki-fish" type="button" style="width:100%">たい焼き</button><p class="sub" id="taiyaki-count">0 / 3 face up</p>`;
  let up = false;
  let hits = 0;
  const fish = document.getElementById("taiyaki-fish");
  clearInterval(miniTimer);
  miniTimer = setInterval(() => {
    up = !up;
    fish.textContent = up ? "表 face up" : "裏 face down";
    fish.style.background = up ? "#f28aaa" : "";
  }, 700);
  fish.onclick = () => {
    if (!up) { hits = 0; showToast("That side is still the iron."); return; }
    hits += 1;
    document.getElementById("taiyaki-count").textContent = hits + " / 3 face up";
    if (hits >= 3) { clearInterval(miniTimer); resolveEncounter("taiyaki"); }
  };
}
function startScoop() {
  document.getElementById("enc-yes").hidden = true;
  document.getElementById("enc-play").innerHTML = `<div class="rhythm" id="scoop-row">
      <button type="button" data-fish="0">金</button>
      <button type="button" data-fish="1">魚</button>
      <button type="button" data-fish="2">すくい</button>
    </div><p class="sub" id="scoop-count">0 / 2</p>`;
  const buttons = [...document.querySelectorAll("[data-fish]")];
  let i = 0;
  let hits = 0;
  clearInterval(miniTimer);
  miniTimer = setInterval(() => {
    buttons.forEach((b, n) => b.classList.toggle("lit", n === i));
    i = (i + 1) % buttons.length;
  }, 520);
  buttons.forEach((b) => {
    b.onclick = () => {
      const lit = buttons.findIndex((x) => x.classList.contains("lit"));
      if (Number(b.dataset.fish) !== lit) { showToast("The fish slipped away."); return; }
      hits += 1;
      document.getElementById("scoop-count").textContent = hits + " / 2";
      if (hits >= 2) { clearInterval(miniTimer); resolveEncounter("matsuri"); }
    };
  });
}
function spawnFinale(w, h, waterY, phone) {
  const n = phone ? 8 : 14;
  const bursts = [
    { x: w * 0.3, y: h * 0.2, kind: "willow" },
    { x: w * 0.52, y: h * 0.16, kind: "heart" },
    { x: w * 0.72, y: h * 0.22, kind: "star" }
  ];
  for (let b = 0; b < bursts.length; b++) {
    const burst = bursts[b];
    for (let i = 0; i < n; i++) {
      let vx = 0;
      let vy = 0;
      if (burst.kind === "willow") {
        const a = -0.4 + (2.4 * i) / n;
        vx = Math.cos(a) * 20;
        vy = Math.abs(Math.sin(a)) * 34 + 8;
      } else if (burst.kind === "heart") {
        const t = (Math.PI * 2 * i) / n;
        vx = 16 * Math.pow(Math.sin(t), 3) * 1.5;
        vy = -(13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t)) * 1.5;
      } else {
        const a = -Math.PI / 2 + (i % 5) * (Math.PI * 2 / 5);
        const sp = i < 5 ? 36 : 18;
        vx = Math.cos(a) * sp;
        vy = Math.sin(a) * sp;
      }
      hanabiSparks.push({
        x: burst.x, y: burst.y, vx: vx, vy: vy, life: 1.15,
        color: burst.kind === "heart" ? "#ff8fb3" : "#ffe08a",
        reflectY: waterY, spawnY: burst.y, onRiver: true, shimmer: i % 3 === 0
      });
    }
  }
}
const hanabiSparks = [];
let hanabiFrame = 0;
let hanabiPaused = 0;
let hanabiEnds = 0;
let hanabiNext = 0;
let hanabiFinale = false;

function startHanabi() {
  const root = document.getElementById("hanabi");
  const canvas = document.getElementById("hanabi-sky");
  if (!root || !canvas) return;
  root.hidden = false;
  const bank = document.getElementById("hanabi-bank");
  if (bank && bank.childElementCount < 16 && typeof personSvg === "function") {
    bank.innerHTML = "";
    const yukataColors = ["#f4b7c8", "#c9b6f0", "#ffe08a", "#9ad7ff", "#f0a050", "#fff"];
    for (let i = 0; i < 16; i++) {
      const fig = document.createElement("span");
      fig.className = "yukata";
      fig.style.animationDelay = (i * 0.12) + "s";
      fig.innerHTML = personSvg("yukata", yukataColors[i % yukataColors.length]);
      bank.appendChild(fig);
    }
    if (!bank.querySelector(".stall")) {
      const left = document.createElement("span");
      left.className = "stall left";
      left.textContent = "屋台";
      const right = document.createElement("span");
      right.className = "stall right";
      right.textContent = "りんご飴";
      bank.appendChild(left);
      bank.appendChild(right);
    }
    if (!bank.querySelector(".stroll")) {
      for (let i = 0; i < 3; i++) {
        const walker = document.createElement("span");
        walker.className = "stroll";
        walker.style.animationDelay = (i * -6) + "s";
        walker.innerHTML = personSvg("yukata", ["#f4b7c8", "#ffe08a", "#9ad7ff"][i]);
        bank.appendChild(walker);
      }
    }
  }
  if (map) {
    state.userPanned = true;
    map.flyTo({ center: [139.8018, 35.714], zoom: 14.4, duration: 1100 });
  }
  hanabiSparks.length = 0;
  const colors = ["#ffe08a", "#ff8fb3", "#fff6ea", "#9ad7ff", "#b7f0c8", "#ffb15a"];
  const started = performance.now();
  hanabiEnds = started + 38000;
  hanabiNext = started + 280;
  hanabiFinale = false;
  hanabiPaused = 0;
  const cheer = document.getElementById("hanabi-cheer");
  if (cheer) cheer.hidden = true;
  const ctx = canvas.getContext("2d");
  let waterPts = [];
  let waterAt = 0;
  function sampleRiver() {
    if (!map || !map.getLayer("water")) return;
    const box = map.getContainer();
    let feats = [];
    try {
      feats = map.queryRenderedFeatures([[0, 0], [box.clientWidth, box.clientHeight]], { layers: ["water"] });
    } catch (err) { return; }
    const pts = [];
    feats.slice(0, 16).forEach((f) => {
      const rings = [];
      if (!f.geometry) return;
      if (f.geometry.type === "Polygon") rings.push(f.geometry.coordinates[0]);
      else if (f.geometry.type === "MultiPolygon") f.geometry.coordinates.forEach((poly) => rings.push(poly[0]));
      rings.forEach((ring) => {
        if (!ring) return;
        for (let i = 0; i < ring.length; i += 4) {
          const lng = ring[i][0];
          const lat = ring[i][1];
          if (lng < 139.788 || lng > 139.812 || lat < 35.698 || lat > 35.732) continue;
          const p = map.project(ring[i]);
          if (p.x > -30 && p.y > 40 && p.x < box.clientWidth + 30 && p.y < box.clientHeight - 20) pts.push(p);
        }
      });
    });
    if (pts.length > 4) waterPts = pts;
  }
  function frame(now) {
    if (root.hidden) return;
    if (document.hidden) {
      if (!hanabiPaused) hanabiPaused = now;
      hanabiFrame = requestAnimationFrame(frame);
      return;
    }
    if (hanabiPaused) {
      const skip = now - hanabiPaused;
      hanabiEnds += skip;
      hanabiNext += skip;
      hanabiPaused = 0;
    }
    if (now > hanabiEnds) { stopHanabi(); return; }
    const w = canvas.clientWidth;
    const h = canvas.clientHeight;
    const dpr = window.innerWidth < 520 ? 1 : Math.min(1.25, window.devicePixelRatio || 1);
    const pw = Math.floor(w * dpr);
    const ph = Math.floor(h * dpr);
    if (canvas.width !== pw || canvas.height !== ph) {
      canvas.width = pw;
      canvas.height = ph;
    }
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, w, h);
    ctx.fillStyle = "rgba(28, 32, 58, 0.22)";
    ctx.fillRect(0, 0, w, h);
    if (now - waterAt > 500) { sampleRiver(); waterAt = now; }
    const waterY = h * 0.58;
    const sparkCap = window.innerWidth < 520 ? 36 : 64;
    const phone = window.innerWidth < 520;
    if (!hanabiFinale && now > hanabiEnds - 4500) {
      hanabiFinale = true;
      spawnFinale(w, h, waterY, phone);
      hanabiEnds = now + 3400;
      hanabiNext = hanabiEnds + 1000;
      const note = document.getElementById("hanabi-cheer");
      if (note) note.hidden = false;
    }
    if (now >= hanabiNext && hanabiSparks.length < sparkCap && !hanabiFinale) {
      let x = w * (0.16 + Math.random() * 0.68);
      let y = h * (0.08 + Math.random() * 0.26);
      let reflectY = waterY;
      let onRiver = false;
      if (waterPts.length) {
        const wp = waterPts[(Math.random() * waterPts.length) | 0];
        x = wp.x;
        reflectY = wp.y;
        y = Math.max(28, wp.y - 70 - Math.random() * 90);
        onRiver = true;
      }
      const color = colors[(Math.random() * colors.length) | 0];
      const shape = (now / 900) % 3 | 0;
      const count = window.innerWidth < 520 ? 8 : 12;
      for (let i = 0; i < count; i++) {
        const turn = shape === 2 ? Math.PI + (Math.PI * i) / count : (Math.PI * 2 * i) / count;
        const sp = 28 + (i % 3) * 16;
        const spark = { x: x, y: y, vx: Math.cos(turn) * sp, vy: Math.sin(turn) * sp, life: 1, color: color, reflectY: reflectY, spawnY: y, onRiver: onRiver };
        if (shape === 1) { spark.vy = Math.abs(spark.vy) + 20; spark.life = 1.15; }
        hanabiSparks.push(spark);
      }
      if (shape !== 1) hanabiSparks.push({ x: x, y: y, vx: 40, vy: 0, life: 1, color: color, ring: true, reflectY: reflectY, spawnY: y, onRiver: onRiver });
      hanabiNext = now + 700 + Math.random() * 450;
    }
    for (let i = hanabiSparks.length - 1; i >= 0; i--) {
      const s = hanabiSparks[i];
      s.life -= 0.018;
      if (s.life <= 0) { hanabiSparks.splice(i, 1); continue; }
      if (!s.ring) {
        s.x += s.vx * 0.016;
        s.y += s.vy * 0.016;
        s.vy += 16 * 0.016;
      }
      ctx.globalAlpha = Math.max(0, s.life);
      ctx.fillStyle = s.color;
      ctx.strokeStyle = s.color;
      if (s.ring) {
        ctx.beginPath();
        ctx.lineWidth = 2;
        ctx.arc(s.x, s.y, (1 - s.life) * 46, 0, Math.PI * 2);
        ctx.stroke();
      } else {
        ctx.beginPath();
        ctx.arc(s.x, s.y, 2.6, 0, Math.PI * 2);
        ctx.fill();
        ctx.globalAlpha = Math.max(0, s.life) * 0.7;
        ctx.beginPath();
        ctx.moveTo(s.x, s.y);
        ctx.lineTo(s.x - s.vx * 0.05, s.y - s.vy * 0.05);
        ctx.stroke();
      }
      const ry = (s.reflectY || waterY) + (s.y - (s.spawnY || s.y)) * 0.15;
      if (s.onRiver && ry > h * 0.35 && ry < h * 0.92) {
        ctx.globalAlpha = Math.max(0, s.life) * (s.shimmer ? 0.45 : 0.28);
        ctx.beginPath();
        ctx.ellipse(s.x, ry, s.shimmer ? 7 : 2.4, s.shimmer ? 2.2 : 1.1, 0, 0, Math.PI * 2);
        ctx.fill();
      }
    }
    ctx.globalAlpha = 0.18;
    ctx.fillStyle = "#9ad7ff";
    ctx.fillRect(0, waterY, w, 3);
    ctx.globalAlpha = 1;
    hanabiFrame = requestAnimationFrame(frame);
  }
  cancelAnimationFrame(hanabiFrame);
  hanabiFrame = requestAnimationFrame(frame);
  renderHud();
}

function stopHanabi() {
  cancelAnimationFrame(hanabiFrame);
  hanabiFrame = 0;
  hanabiSparks.length = 0;
  const root = document.getElementById("hanabi");
  if (root) root.hidden = true;
  const cheer = document.getElementById("hanabi-cheer");
  if (cheer) cheer.hidden = true;
  renderHud();
}

function playFireworks() { startHanabi(); }

function maybeMood() {
  const today = new Date().toISOString().slice(0, 10);
  if (state.moodDate === today || state.busy) return;
  const coach = document.getElementById("coach");
  if (coach && !coach.hidden) return;
  openEncounter("mood");
}

const PLUSHES = [
  { id: "mikan-plush", nameJa: "みかんぬい", color: "#f0a050" },
  { id: "mochi-plush", nameJa: "もちぬい", color: "#fffaf4" },
  { id: "cat-plush", nameJa: "みけぬい", color: "#f4b7c8" },
  { id: "bird-plush", nameJa: "ことりぬい", color: "#7eb6d4" }
];
let clawX = 18;
let clawSwing = 0;
let clawBusy = false;
let clawFrame = 0;
let puriMarks = ["heart"];

function puriMarkup() {
  const face = characterSvg(state.characterId) || "";
  const marks = { heart: "♥", sakura: "桜", cat: "猫", yuki: "雪", mikan: "柑", globe: "雪" };
  const winter = puriMarks.indexOf("yuki") >= 0 || puriMarks.indexOf("mikan") >= 0 || puriMarks.indexOf("globe") >= 0;
  const globe = puriMarks.indexOf("globe") >= 0;
  const bits = puriMarks.map((id, i) => `<text x="${40 + i * 70}" y="36" font-size="22" fill="#e07a96">${marks[id] || ""}</text>`).join("");
  const inner = face.replace(/^<svg[^>]*>/, "").replace(/<\/svg>\s*$/, "");
  return `<svg viewBox="0 0 320 210" xmlns="http://www.w3.org/2000/svg">
    <rect width="320" height="210" rx="16" fill="${winter ? "#e7f2ff" : "#fff6ea"}"/>
    <rect x="8" y="8" width="304" height="194" rx="14" fill="none" stroke="${winter ? "#9ad7ff" : "#f4b7c8"}" stroke-width="6"/>
    ${winter ? `<circle cx="46" cy="70" r="3" fill="#fff"/><circle cx="270" cy="58" r="2.4" fill="#fff"/><circle cx="250" cy="96" r="2" fill="#fff"/>` : ""}
    ${globe ? `<circle cx="160" cy="110" r="78" fill="none" stroke="#9ad7ff" stroke-width="8"/><circle cx="160" cy="110" r="70" fill="rgba(215,235,248,.35)"/>` : ""}
    <rect x="18" y="18" width="284" height="174" rx="12" fill="none" stroke="#ffe08a" stroke-width="3" stroke-dasharray="6 4"/>
    ${bits}
    <g transform="translate(28,40) scale(0.72)">${inner}</g>
    <g transform="translate(188,78)">
      <path d="M18 8 q14 -18 28 0" fill="#3a3040"/>
      <circle cx="32" cy="28" r="16" fill="#ffe3cf"/>
      <circle cx="26" cy="28" r="1.6" fill="#5c4652"/>
      <circle cx="38" cy="28" r="1.6" fill="#5c4652"/>
      <path d="M27 35 q5 4 10 0" fill="none" stroke="#e07a96" stroke-width="1.4"/>
      <rect x="18" y="46" width="28" height="32" rx="12" fill="#7eb6d4"/>
    </g>
    <text x="160" y="196" text-anchor="middle" font-size="12" fill="#8a74a4">プリクラ · 秋葉原</text>
  </svg>`;
}

function renderArcade() {
  const prizes = document.getElementById("ufo-prizes");
  if (prizes) {
    prizes.innerHTML = PLUSHES.map((p, i) => `<i class="ufo-plush" data-plush="${p.id}" style="left:${18 + i * 22}%;background:${p.color}"></i>`).join("");
  }
  const claw = document.getElementById("ufo-claw");
  if (claw) claw.style.left = clawX + "%";
  const owned = (state.plush || []).map((id) => (PLUSHES.find((p) => p.id === id) || {}).nameJa).filter(Boolean);
  const shelf = document.getElementById("plush-shelf");
  if (shelf) shelf.textContent = owned.length ? "コレクション " + owned.join(" · ") : "まだ景品はない。";
  const frame = document.getElementById("puri-frame");
  if (frame) frame.innerHTML = puriMarkup();
}

function paintClaw() {
  const claw = document.getElementById("ufo-claw");
  if (!claw) return;
  const aim = clawBusy ? clawX : clawX + clawSwing;
  claw.style.left = aim + "%";
  claw.style.transform = "rotate(" + (clawSwing * 0.7) + "deg)";
}

function swingClaw(now) {
  const root = document.getElementById("arcade");
  if (!root || root.hidden) { clawFrame = 0; return; }
  if (!clawBusy) clawSwing = Math.sin(now / 380) * 7;
  paintClaw();
  clawFrame = requestAnimationFrame(swingClaw);
}

function openArcade() {
  closeCard();
  state.busy = true;
  const root = document.getElementById("arcade");
  if (root) root.hidden = false;
  renderArcade();
  if (!clawFrame) clawFrame = requestAnimationFrame(swingClaw);
}

function closeArcade() {
  const root = document.getElementById("arcade");
  if (root) root.hidden = true;
  state.busy = false;
  if (clawFrame) cancelAnimationFrame(clawFrame);
  clawFrame = 0;
}

function moveClaw(dir) {
  clawX = Math.max(8, Math.min(92, clawX + dir * 8));
  paintClaw();
}

function dropClaw() {
  if (clawBusy) return;
  if (state.yen < 100) { showToast("¥100 a play. You have ¥" + state.yen + "."); return; }
  state.yen -= 100;
  renderHud();
  clawBusy = true;
  const aim = clawX + clawSwing;
  const claw = document.getElementById("ufo-claw");
  if (claw) {
    claw.style.left = aim + "%";
    claw.classList.remove("drop");
    void claw.offsetWidth;
    claw.classList.add("drop");
  }
  const spots = PLUSHES.map((p, i) => ({ id: p.id, x: 18 + i * 22 }));
  spots.sort((a, b) => Math.abs(a.x - aim) - Math.abs(b.x - aim));
  const near = spots[0];
  const gap = Math.abs(near.x - aim);
  const grip = Math.max(0, 1 - gap / 18);
  const won = grip > 0.28 && Math.random() < grip * 0.9;
  setTimeout(() => {
    clawBusy = false;
    if (won) {
      if (!state.plush) state.plush = [];
      if (!state.plush.includes(near.id)) state.plush.push(near.id);
      const name = (PLUSHES.find((p) => p.id === near.id) || {}).nameJa || "ぬい";
      showToast(name + " が落ちた。");
      chime();
    } else showToast(grip > 0.45 ? "It slipped out of the claw." : "The claw wobbled. Empty.");
    save();
    renderArcade();
  }, 720);
}

function savePurikura() {
  const svg = document.querySelector("#puri-frame svg");
  if (!svg) return;
  const xml = new XMLSerializer().serializeToString(svg);
  const blob = new Blob([xml], { type: "image/svg+xml;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const img = new Image();
  img.onload = () => {
    const canvas = document.createElement("canvas");
    canvas.width = 640;
    canvas.height = 420;
    const ctx = canvas.getContext("2d");
    ctx.fillStyle = "#fff6ea";
    ctx.fillRect(0, 0, 640, 420);
    ctx.drawImage(img, 0, 0, 640, 420);
    let data = "";
    try { data = canvas.toDataURL("image/png"); } catch (err) { data = ""; }
    URL.revokeObjectURL(url);
    if (!data) { showToast("The booth jammed."); return; }
    if (!state.photos) state.photos = [];
    state.photos.unshift({ shot: data, stickers: puriMarks.map((id) => ({ id: id })), at: Date.now(), kind: "puri" });
    state.photos = state.photos.slice(0, 8);
    save();
    chime();
    showToast("プリクラをアルバムに残した。");
  };
  img.onerror = () => { URL.revokeObjectURL(url); showToast("The booth jammed."); };
  img.src = url;
}

function grantWear(id) {
  if (!state.ownedWear) state.ownedWear = [];
  if (!state.ownedWear.includes(id)) state.ownedWear.push(id);
  state.wear = id;
  paintCharacter();
}
function showFestival() {
  const spec = festivalSpec();
  const art = document.getElementById("festival-art");
  art.innerHTML = `<svg class="stage" viewBox="0 0 960 540">
    <rect width="960" height="540" fill="#2a2438"/>
    <rect class="sway" x="80" y="40" width="18" height="28" rx="8" fill="#e15b5b"/>
    <rect class="sway" x="860" y="50" width="18" height="28" rx="8" fill="#ffb15a"/>
    <rect x="120" y="250" width="140" height="80" rx="10" fill="#f4e2c4"/>
    <rect x="700" y="240" width="150" height="90" rx="10" fill="#c45c4a"/>
    <rect x="400" y="180" width="160" height="70" rx="8" fill="#f0c36a"/>
    <circle cx="250" cy="360" r="28" fill="#fff6ea"/>
    <circle cx="700" cy="370" r="22" fill="#fff"/>
    <text x="80" y="80" fill="#ffe7ae" font-size="28">${spec.nameJa} まつり</text>
  </svg>`;
  document.getElementById("festival-title").textContent = spec.nameJa + "のまつり";
  document.getElementById("festival-body").textContent = "Lanterns, a stall, a mikoshi, and a drum. The coat is yours.";
  document.getElementById("festival").hidden = false;
  state.wear = "happi";
  paintCharacter();
}
function setPhotoMode(on) {
  photoMode = !!on;
  const game = document.getElementById("game");
  game.classList.toggle("photo-mode", photoMode);
  if (photoMode) game.dataset.filter = photoFilter;
  const bar = document.getElementById("photo-bar");
  if (bar) bar.hidden = !photoMode;
  state.busy = photoMode;
  if (photoMode) state.dest = null;
}

function snapMap(download) {
  if (!map) return;
  const src = map.getCanvas();
  const canvas = document.createElement("canvas");
  const sw = src.width || 960;
  const sh = src.height || 540;
  const w = Math.min(480, sw);
  const h = Math.max(1, Math.round(w * sh / sw));
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext("2d");
  ctx.drawImage(src, 0, 0, w, h);
  const sample = ctx.getImageData(0, 0, w, h).data;
  let colorful = 0;
  for (let i = 0; i < sample.length; i += 80) {
    if (sample[i] + sample[i + 1] + sample[i + 2] > 40) colorful += 1;
  }
  if (colorful < 24) { showToast("The map picture came out blank."); return; }
  if (photoFilter === "warm") { ctx.fillStyle = "rgba(255, 176, 130, 0.2)"; ctx.fillRect(0, 0, w, h); }
  else if (photoFilter === "sakura") { ctx.fillStyle = "rgba(255, 170, 196, 0.22)"; ctx.fillRect(0, 0, w, h); }
  else if (photoFilter === "lights") {
    ctx.fillStyle = "rgba(255, 196, 110, 0.16)";
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = "rgba(255, 236, 180, 0.85)";
    for (let i = 0; i < 18; i++) ctx.fillRect(24 + (i * 47) % (w - 40), 18 + (i * 29) % Math.max(20, h - 36), 3, 3);
  }
  else { ctx.fillStyle = "rgba(18, 26, 58, 0.32)"; ctx.fillRect(0, 0, w, h); }
  const finish = () => {
    if (photoFrame === "lantern" || photoFrame === "solstice") {
      ctx.fillStyle = photoFrame === "solstice" ? "rgba(255, 176, 90, 0.2)" : "rgba(255, 176, 90, 0.16)";
      ctx.fillRect(0, 0, w, h);
      ctx.fillStyle = "#e15b5b";
      ctx.fillRect(w * 0.08, 12, 12, 26);
      ctx.fillRect(w * 0.86, 12, 12, 26);
      if (photoFrame === "solstice") {
        ctx.fillStyle = "#ffb15a";
        ctx.fillRect(w * 0.46, 12, 12, 26);
      }
    }
    if (photoFrame === "yuzu") {
      ctx.fillStyle = "rgba(240, 200, 74, 0.16)";
      ctx.fillRect(0, 0, w, h);
      ctx.fillStyle = "#f0c84a";
      ctx.beginPath();
      ctx.arc(28, 28, 10, 0, Math.PI * 2);
      ctx.arc(w - 28, 28, 10, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.strokeStyle = photoFrame === "washi" ? "#e7c9a8" : photoFrame === "yuzu" ? "#e7b83a" : "#f4b7c8";
    ctx.lineWidth = photoFrame === "washi" ? 18 : 14;
    ctx.strokeRect(10, 10, w - 20, h - 20);
    if (photoFrame === "washi") {
      ctx.strokeStyle = "#f4b7c8";
      ctx.lineWidth = 3;
      ctx.strokeRect(20, 20, w - 40, h - 40);
    }
    ctx.fillStyle = "#e07a96";
    ctx.font = "28px sans-serif";
    const marks = photoMarks.length ? photoMarks : ["heart"];
    marks.forEach((id, i) => ctx.fillText(id === "mikan" ? "柑" : "♥", 24 + i * 34, h - 28));
    if (photoDated) {
      ctx.fillStyle = "#5c4652";
      ctx.font = "16px sans-serif";
      ctx.fillText(dateKey(), 24, 36);
    }
    let data = "";
    try { data = canvas.toDataURL("image/png"); } catch (err) { showToast("This map picture could not be kept."); return; }
    if (!state.photos) state.photos = [];
    state.photos.unshift({ shot: data, stickers: marks.map((id) => ({ id: id })), at: Date.now(), kind: "map", filter: photoFilter, frame: photoFrame, dated: photoDated });
    state.photos = state.photos.slice(0, 8);
    save();
    showToast("地図の写真を残した。");
    if (!download) return;
    offerPhoto(data);
  };
  const mapEl = document.getElementById("map");
  const nodes = mapEl ? [...mapEl.querySelectorAll(".pin svg, .pedestrian svg, .critter svg, #sprite svg")].filter((el) => {
    const r = el.getBoundingClientRect();
    const host = el.closest(".pedestrian, .pin-marker, .critter, .char-marker");
    if (host && host.style.display === "none") return false;
    return r.width > 4 && r.height > 4;
  }).slice(0, 28) : [];
  if (!mapEl || !nodes.length) { finish(); return; }
  const br = mapEl.getBoundingClientRect();
  let index = 0;
  const drawNext = () => {
    if (index >= nodes.length) { finish(); return; }
    const node = nodes[index++];
    const mr = node.getBoundingClientRect();
    let xml = "";
    try { xml = new XMLSerializer().serializeToString(node); } catch (err) { drawNext(); return; }
    const url = URL.createObjectURL(new Blob([xml], { type: "image/svg+xml;charset=utf-8" }));
    const img = new Image();
    img.onload = () => {
      const sx = w / br.width;
      const sy = h / br.height;
      ctx.drawImage(img, (mr.left - br.left) * sx, (mr.top - br.top) * sy, mr.width * sx, mr.height * sy);
      URL.revokeObjectURL(url);
      drawNext();
    };
    img.onerror = () => { URL.revokeObjectURL(url); drawNext(); };
    img.src = url;
  };
  drawNext();
}
function offerPhoto(data) {
  const saveFile = () => {
    const a = document.createElement("a");
    a.href = data;
    a.download = "tokyo-quest.png";
    document.body.appendChild(a);
    a.click();
    a.remove();
  };
  if (!navigator.canShare) { saveFile(); return; }
  fetch(data).then((res) => res.blob()).then((blob) => {
    const file = new File([blob], "tokyo-quest.png", { type: "image/png" });
    if (!navigator.canShare({ files: [file] })) { saveFile(); return; }
    navigator.share({ files: [file], title: "Tokyo Quest" }).catch((err) => {
      if (err && err.name === "AbortError") return;
      saveFile();
    });
  }).catch(saveFile);
}

function captureScene() {
  const svg = document.querySelector("#scene-art svg");
  if (!svg) { showToast("The scene is not open."); return; }
  const xml = new XMLSerializer().serializeToString(svg);
  const blob = new Blob([xml], { type: "image/svg+xml;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const img = new Image();
  img.onload = () => {
    const canvas = document.createElement("canvas");
    canvas.width = 480;
    canvas.height = 270;
    const ctx = canvas.getContext("2d");
    ctx.drawImage(img, 0, 0, 480, 270);
    ctx.font = "16px sans-serif";
    ctx.fillStyle = "#5c4652";
    ctx.fillText(state.wear ? "着用 " + state.wear : "東京", 16, 28);
    let data = "";
    try { data = canvas.toDataURL("image/png"); } catch (err) { data = ""; }
    URL.revokeObjectURL(url);
    if (!state.photos) state.photos = [];
    state.photos.unshift({ stickers: [{ id: "heart" }], shot: data, at: Date.now() });
    state.photos = state.photos.slice(0, 4);
    save();
    showToast(data ? "場面をアルバムに残した。" : "The picture could not be kept.");
  };
  img.onerror = () => { URL.revokeObjectURL(url); showToast("The picture could not be kept."); };
  img.src = url;
}
function coinPop(text) {
  const host = document.getElementById("scene");
  if (!host) return;
  const el = document.createElement("div");
  el.className = "coin-pop";
  el.textContent = text;
  host.appendChild(el);
  setTimeout(() => el.remove(), 900);
}
function showScene(mission) {
  const art = document.getElementById("scene-art");
  try { art.innerHTML = renderScene(mission.id); }
  catch (err) { art.innerHTML = ""; }
  const scene = document.getElementById("scene");
  scene.classList.remove("go");
  scene.classList.toggle("card-compact", window.innerWidth < 520);
  scene.hidden = false;
}
function openCard(place) {
  if (place && place.mission === "kotatsu" && done("kotatsu")) {
    renderHome();
    const home = document.getElementById("home");
    if (home) home.hidden = false;
    return;
  }
  state.storyOffer = null;
  cardPlace = place;
  cardMode = "play";
  ritual = 0;
  cleanPhase = 0;
  cleanHits = {};
  peelN = 0;
  mochiTurned = false;
  bakeStep = 0;
  state.busy = true;
  state.dest = null;
  clearTimeout(waitTimer);
  cancelAnimationFrame(timingFrame);
  const mission = missionById(place.mission);
  hagoPaddle = "";
  const why = closedReason(mission);
  showScene(mission);
  if (why) {
    document.querySelector("#scene .card").classList.add("notice");
    const opens = (hoursOf(mission) || [11])[0];
    document.getElementById("card-body").innerHTML = `${cardHead(mission, false)}<h3>${esc(mission.titleJa)}</h3><p>${esc(why)}</p>
      <button class="btn primary" id="wait-open" style="width:100%">${opens}時まで待つ Wait until ${opens}</button>`;
    document.getElementById("wait-open").onclick = () => {
      const h = hoursOf(mission);
      state.hour = h ? h[0] : 11;
      applySky();
      renderHud();
      openCard(place);
    };
    return;
  }
  renderCard();
}
function stopMinis() {
  clearTimeout(rhythmTimer);
  cancelAnimationFrame(timingFrame);
  cancelAnimationFrame(performerFrame);
  cancelAnimationFrame(paddleFrame);
  paddleFrame = 0;
  cancelAnimationFrame(hagoFrame);
  hagoFrame = 0;
  clearInterval(bellTimer);
  bellTimer = 0;
  cancelAnimationFrame(ferryFrame);
  ferryFrame = 0;
  cancelAnimationFrame(hopFrame);
  hopFrame = 0;
  cancelAnimationFrame(lanternFrame);
  lanternFrame = 0;
  cancelAnimationFrame(bakeFrame);
  bakeFrame = 0;
}
function closeCard() {
  const place = cardPlace;
  const wasReward = cardMode === "reward";
  stopMinis();
  if (locMap) { locMap.remove(); locMap = null; }
  const card = document.querySelector("#scene .card");
  if (card) card.classList.remove("loc", "notice");
  cancelAnimationFrame(timingFrame);
  document.getElementById("scene").hidden = true;
  state.busy = false;
  cardPlace = null;
  clearTimeout(waitTimer);
  if (wasReward && place && map) {
    state.userPanned = false;
    map.flyTo({ center: [place.lng, place.lat], zoom: 16.7, duration: 1300 });
  }
}
function renderCard() {
  const m = missionById(cardPlace.mission);
  const body = document.getElementById("card-body");
  if (cardMode === "reward") {
    const allDaily = countDone(everyday()) === everyday().length;
    const allSecret = countDone(secrets()) === secrets().length;
    let extra = "";
    if (allDaily && allSecret) extra = "<p><b>Everyday and every local secret.</b> Tokyo kept the good stuff in the side streets.</p>";
    else if (m.secret && allSecret) extra = "<p><b>Every local secret, found.</b> You walk like someone who lives here.</p>";
    else if (!m.secret && allDaily) extra = "<p><b>Daily errands complete.</b> The ひみつ tab is still glowing.</p>";
    const tip = m.tip ? `<div class="tip"><strong>ひみつ · ${esc(m.tipTitle || "Local tip")}</strong><p>${esc(m.tip)}</p></div>` : "";
    const placeLine = cardPlace.nameJa === m.titleJa
      ? esc(cardPlace.name)
      : `${esc(cardPlace.nameJa)} · ${esc(cardPlace.name)}`;
    const stamp = state.stamps.find((s) => s.missionId === m.id) || stampFrom(cardPlace, m.id);
    body.parentElement.classList.add("loc");
    body.innerHTML = `
      ${cardHead(m, true)}
      <div class="stamp">${m.secret ? "ひみつ" : "済"}</div>
      <h3>${esc(stamp.nameJa)}</h3>
      ${state.speaker ? npcChip(state.speaker) : ""}
      ${state.storyOffer ? `<div class="choices">${state.storyOffer.chapter.choices.map((c, i) => `<button class="choice" type="button" data-tale="${i}"><b>${esc(c.label)}</b></button>`).join("")}</div>` : ""}
      <p class="sub">${esc(stamp.name)}</p>
      <p class="loc-line">${esc(stamp.wardJa)} ${esc(stamp.ward)} · ${esc(stamp.stationJa)} station</p>
      <div id="loc-map" class="loc-map"></div>
      <p class="osm-note">${esc(stamp.lat.toFixed(5))}, ${esc(stamp.lng.toFixed(5))} · OpenStreetMap ${esc(stamp.osm)} · +¥${EARN[m.id] ?? 170}</p>
      <button class="btn primary" id="card-continue" style="width:100%;margin-top:8px">地図で見る On the map</button>
      ${m.id === "river-bench" ? `<button class="btn" id="bench-show" type="button" style="width:100%;margin-top:8px">花火を見る Watch the sky</button>` : ""}
      <p>${esc(state.rewardLine || m.reward || "")}</p>
      <button class="btn" id="snap-scene" type="button" style="width:100%;margin-top:8px">場面を残す Save this scene</button>
      ${tip}
      ${extra}`;
    requestAnimationFrame(() => mountLocMap(cardPlace));
    return;
  }
  body.parentElement.classList.remove("loc");
  body.parentElement.classList.remove("notice");
  const badge = m.secret ? '<span class="badge">ひみつ Local secret</span>' : "";
  let controls = "";
  if (cardMode === "fortune" || m.kind === "fortune") {
    emaStamp = "";
    const rack = emaPlaques().map((p) => emaPlaqueHtml(p.stamp, p.wish, false)).join("");
    controls = `<div class="ema-card">
      <p>${esc(m.promptJa || "絵馬")}</p>
      <p class="sub">Pick a wooden plaque, write a short wish, and hang it on the rack.</p>
      <div class="ema-stamps">
        ${emaPlaqueHtml("daruma", "達磨", true)}
        ${emaPlaqueHtml("crane", "鶴", true)}
        ${emaPlaqueHtml("calico", "三毛", true)}
        ${emaPlaqueHtml("sakura", "桜", true)}
        ${emaPlaqueHtml("fuji", "富士", true)}
      </div>
      <input id="ema-wish" maxlength="24" placeholder="小さな願い">
      <div class="ema-rack" id="ema-rack">${rack}</div>
      <button class="btn primary" id="ema-hang" type="button" style="width:100%">掛ける Hang</button>
    </div>`;
  } else if (m.kind === "choice") {
    controls = `<p>${esc(m.promptJa)}</p><p class="sub">${esc(m.prompt)}</p><div class="choices">` +
      m.choices.map((c) => `<button class="choice" data-choice="${esc(c.id)}"><b>${esc(c.label)}</b><span>${esc(c.sub)}</span></button>`).join("") +
      "</div>";
  } else if (m.kind === "clean") {
    const phase = [
      { ja: "ほこりをはらう", spots: [["shelf", "棚"], ["sill", "窓辺"], ["floor", "床"]] },
      { ja: "窓をふく", spots: [["left", "左"], ["mid", "中"], ["right", "右"]] },
      { ja: "布団の下", spots: [["futon", "めくる"], ["corner", "すみ"], ["mitten", "さがす"]] }
    ][cleanPhase] || { ja: "おしまい", spots: [] };
    controls = `<p>${esc(m.promptJa)}</p><p class="sub">${esc(m.prompt)}</p>
      <p id="clean-label">${phase.ja} · ${cleanPhase + 1} / 3</p>
      <div class="clean-board">${phase.spots.map(([id, label]) => `<button type="button" data-clean="${id}" class="${cleanHits[id] ? "on" : ""}">${label}</button>`).join("")}</div>`;
  } else if (m.kind === "peel") {
    controls = `<p>${esc(m.promptJa)}</p><p class="sub">${esc(m.prompt)}</p>
      <p id="peel-label">${peelN} / 4</p>
      <div class="peel-board">${[0, 1, 2, 3].map((i) => `<button type="button" data-peel="${i}" class="${i < peelN ? "on" : ""}">むく</button>`).join("")}</div>`;
  } else if (m.kind === "ritual") {
    const dots = m.steps.map((s, i) => `<div class="step-dot${i < ritual ? " on" : ""}"></div>`).join("");
    const step = m.steps[ritual];
    controls = `<p>${esc(m.promptJa)}</p><p class="sub">${esc(m.prompt)}</p><div class="steps">${dots}</div>
      <button class="btn primary" data-ritual="1" style="width:100%">${esc(step.label)} · ${esc(step.sub)}</button>`;
  } else if (m.kind === "timing" || m.kind === "thermo") {
    const ja = m.kind === "thermo" ? "ちょうどいい湯" : (m.promptJa || "ドアが閉まる");
    controls = `<p>${esc(ja)}</p><p class="sub">${esc(m.prompt || "")}</p>
      <div class="timing"><div class="zone"></div><div class="dot" id="timing-dot"></div></div>
      <button class="btn primary" id="timing-tap" style="width:100%">${m.kind === "thermo" ? "止める Stop" : "いま Now"}</button>`;
    requestAnimationFrame(() => runTiming(m.reward || "Nice timing."));
  } else if (m.kind === "rhythm") {
    const beats = (m.id === "mochi" || m.id === "hachiman-mochi") ? ["ぺ", "っ", "ん"] : ["す", "す", "る"];
    controls = `<p>${esc(m.promptJa || "")}</p><p class="sub">${esc(m.prompt || "")}</p>
      <div class="rhythm">
        <button type="button" data-beat="0">${beats[0]}</button>
        <button type="button" data-beat="1">${beats[1]}</button>
        <button type="button" data-beat="2">${beats[2]}</button>
      </div>`;
    requestAnimationFrame(runRhythm);
  } else if (m.kind === "paddle") {
    controls = `<p>${esc(m.promptJa || "")}</p><p class="sub">${esc(m.prompt || "")}</p>
      <div class="paddle-pond"><svg class="pond-shore" viewBox="0 0 100 100" preserveAspectRatio="none"><polygon points="19.5,14 24,10.8 35.6,6.9 47.6,29.6 56,42.9 67.6,61.2 76.2,76 87.3,87.2 93.1,90.8 84.8,93.1 76.4,89.9 69.4,79 60.3,66.1 51.9,57.6 40.5,59.3 29.7,57.4 17.2,56 8.6,54.6 11.6,57 9.6,48.4 8.8,52.6 6.9,45.9 9.2,39.7" fill="#8ec8ea"/></svg><i class="dock"></i><div id="swan-boat">白鳥</div><div class="other-boat" id="boat-a"></div><div class="other-boat" id="boat-b"></div></div>
      <div class="row-actions"><button class="btn" id="swan-left" type="button">左</button><button class="btn" id="swan-right" type="button">右</button></div>`;
    boatX = 18;
    boatY = 48;
    boatVx = 0.12;
    boatVy = 0;
    boatHead = 0.2;
    swanDock = 0;
    requestAnimationFrame(runPaddle);
  } else if (m.kind === "ferry") {
    controls = `<p>${esc(m.promptJa || "")}</p><p class="sub">${esc(m.prompt || "")}</p>
      <div class="ferry-river"><i class="ferry-far"></i><div id="ferry-boat">舟</div></div>
      <div class="row-actions"><button class="btn" id="ferry-left" type="button">左</button><button class="btn" id="ferry-right" type="button">右</button></div>`;
    ferryX = 50;
    ferryY = 78;
    ferrySteer = 0;
    ferrySplash = 0;
    requestAnimationFrame(runFerry);
  } else if (m.kind === "sumida") {
    controls = `<p>${esc(m.promptJa || "")}</p><p class="sub">${esc(m.prompt || "")}</p>
      <button class="btn primary" id="watch-sumida" type="button" style="width:100%">花火を見る</button>
      <button class="btn" data-confirm type="button" style="width:100%">夕景をしまう Keep the dusk</button>`;
  } else if (m.kind === "hago") {
    if (!hagoPaddle) {
      controls = `<p>${esc(m.promptJa || "")}</p><p class="sub">Pick a painted paddle, then play.</p>
        <div class="row-actions">
          <button type="button" class="btn" data-paddle="crane">鶴</button>
          <button type="button" class="btn" data-paddle="cat">猫</button>
          <button type="button" class="btn" data-paddle="fuji">富士</button>
        </div>`;
    } else {
      controls = `<p>${esc(m.promptJa || "")}</p><p class="sub">${esc(m.prompt || "")}</p>
      <div class="hago-lane"><i class="hago-pad mine"></i><div id="hago-bird">羽</div><i class="hago-pad partner" id="hago-partner"></i></div>
      <button class="btn primary" id="hago-hit" type="button" style="width:100%">打つ Your side</button>`;
      hagoX = 12;
      hagoDir = 1;
      hagoHits = 0;
      requestAnimationFrame(runHago);
    }
  } else if (m.kind === "bell") {
    controls = `<p>${esc(m.promptJa || "")}</p><p class="sub">${esc(m.prompt || "")}</p>
      <p id="bell-count" class="ja">0 / 108</p>
      <div class="row-actions"><button class="btn primary" id="bell-tap" type="button">つく One</button><button class="btn" id="bell-quick" type="button">連打 Twelve</button><button class="btn" id="bell-skip" type="button">先へ Skip</button></div>`;
    requestAnimationFrame(runBell);
  } else if (m.kind === "lanterns") {
    lanternN = 0;
    lanternAt = 0;
    controls = `<p>${esc(m.promptJa || "")}</p><p class="sub">${esc(m.prompt || "")}</p>
      <div class="lantern-lane" id="lantern-lane">
        <button type="button" class="paper-lantern" data-lantern="0">灯</button>
        <button type="button" class="paper-lantern" data-lantern="1">灯</button>
        <button type="button" class="paper-lantern" data-lantern="2">灯</button>
        <button type="button" class="paper-lantern" data-lantern="3">灯</button>
      </div>
      <p id="lantern-count">0 / 4</p>
      <button class="btn primary" id="lantern-tap" type="button" style="width:100%">灯す Light</button>`;
    requestAnimationFrame(runLanterns);
  } else if (m.kind === "bake") {
    bakeStep = 0;
    bakeAt = 0;
    controls = `<p>${esc(m.promptJa || "")}</p><p class="sub">${esc(m.prompt || "")}</p>
      <div class="bake-iron" id="bake-iron"><i></i><i></i><i></i></div>
      <div class="bake-heat" id="bake-heat" hidden><i class="gold"></i><i class="fill" id="bake-fill"></i></div>
      <p id="bake-label">生地を流す Pour</p>
      <button class="btn primary" id="bake-tap" type="button" style="width:100%">流す Pour</button>`;
  } else if (m.kind === "karakuri") {
    const wait = karakuriWait();
    const showing = wait <= 0;
    const mode = state.clockMode === "game" ? "game" : "real";
    const note = mode === "game"
      ? "ゲームの時計 " + state.hour + ":00。 The in-game hour show is on."
      : (showing ? "いま上演中。 The figures are out." : "次の上演まで " + Math.ceil(wait / 60) + " 分。 Next show in " + Math.ceil(wait / 60) + " min.");
    controls = `<p>${esc(m.promptJa || "")}</p><p class="sub">${esc(m.prompt || "")}</p>
      <p id="karakuri-note">${note}</p>
      <div class="row-actions"><button class="btn tiny" type="button" data-clock="real">実時間 Real</button><button class="btn tiny" type="button" data-clock="game">ゲーム Game</button></div>
      <button class="btn primary" data-confirm="1" style="width:100%" ${showing ? "" : "disabled"}>見る Watch</button>
      ${showing ? "" : `<button class="btn" id="karakuri-skip" type="button" style="width:100%;margin-top:8px">先へ Skip ahead</button>`}`;
  } else if (m.id === "hatsuhinode") {
    const phase = sunrisePhase();
    const line = phase === "soon"
      ? "日の出は 6:50 ごろ。 Coming soon. The bay is still dark."
      : phase === "rise"
        ? "いま初日の出。 The rim of the sun is on the water."
        : "日はもう上がった。 The sun is up, and the bay is still gold.";
    controls = `<p>${esc(m.promptJa || "")}</p><p class="sub">${esc(m.prompt || "")}</p>
      <p id="sunrise-note">${line}</p>
      <button class="btn primary" data-confirm="1" style="width:100%">${phase === "soon" ? "空を見る Look at the sky" : "見る Watch"}</button>`;
  } else if (m.kind === "decorate") {
    cakeStep = 0;
    controls = `<p>${esc(m.promptJa || "")}</p><p class="sub">${esc(m.prompt || "")}</p>
      <div class="cake-board" id="cake-board"><i></i><i></i><i></i></div>
      <p id="cake-label">苺をのせる Strawberries</p>
      <button class="btn primary" id="cake-tap" type="button" style="width:100%">苺 Strawberries</button>`;
  } else if (m.kind === "dango") {
    dangoStep = 0;
    controls = `<p>${esc(m.promptJa || "")}</p><p class="sub">${esc(m.prompt || "")}</p>
      <div class="dango-board" id="dango-board"><i></i><i></i><i></i></div>
      <p id="dango-label">つく Pound</p>
      <button class="btn primary" id="dango-tap" type="button" style="width:100%">つく Pound</button>`;
  } else if (m.kind === "yuzu") {
    yuzuN = 0;
    controls = `<p>${esc(m.promptJa || "")}</p><p class="sub">${esc(m.prompt || "")}</p>
      <div class="yuzu-tub" id="yuzu-tub">
        <i class="steam-puff"></i><i class="steam-puff two"></i>
        <button type="button" class="yuzu-float" data-yuzu="0">ゆ</button>
        <button type="button" class="yuzu-float" data-yuzu="1">ず</button>
        <button type="button" class="yuzu-float" data-yuzu="2">湯</button>
      </div>
      <p id="yuzu-count">0 / 3</p>
      <button class="btn primary" id="yuzu-soak" type="button" style="width:100%" disabled>つかる Soak</button>`;
  } else if (m.kind === "hop") {
    hopN = 0;
    hopMiss = 0;
    controls = `<p>${esc(m.promptJa || "")}</p><p class="sub">${esc(m.prompt || "")}</p>
      <div class="hop-lane"><i class="zone"></i><i id="hop-dot"></i></div>
      <p id="hop-count">0 / 4</p>
      <p id="hop-wet" hidden>びしょびしょ</p>
      <button class="btn primary" id="hop-jump" type="button" style="width:100%">跳ぶ Jump</button>`;
    requestAnimationFrame(runHop);
  } else if (m.kind === "sketch") {
    sketchFound = {};
    controls = `<p>${esc(m.promptJa || "")}</p><p class="sub">${esc(m.prompt || "")}</p>
      <div class="sketch-cats">
        <button type="button" data-catspot="steps">石段</button>
        <button type="button" data-catspot="awning">日よけ</button>
        <button type="button" data-catspot="roof">屋根</button>
      </div>
      <p id="sketch-count">0 / 3</p>`;
  } else if (m.kind === "crate") {
    crateWant = 1;
    controls = `<p>${esc(m.promptJa || "")}</p><p class="sub">${esc(m.prompt || "")}</p>
      <p id="crate-want">探して: 青</p>
      <div class="row-actions"><button type="button" class="btn" data-crate="0">赤</button><button type="button" class="btn" data-crate="1">青</button><button type="button" class="btn" data-crate="2">生成</button></div>`;
  } else if (m.kind === "arcade") {
    controls = `<p>${esc(m.promptJa || "")}</p><p class="sub">${esc(m.prompt || "")}</p>
      <button class="btn primary" id="arcade-enter" style="width:100%">${esc(m.buttonJa || "入る")} ${esc(m.button || "Enter")}</button>`;
  } else if (m.kind === "gacha") {
    controls = `<p>${esc(m.promptJa || "")}</p><p class="sub">${esc(m.prompt || "")} · 所持 ¥${state.yen}</p>
      <div class="capsule" id="capsule-stage">?</div>
      <button class="btn primary" id="gacha-pull" style="width:100%">まわす ¥200</button>`;
  } else if (m.kind === "wait") {
    controls = `<div class="light" id="light"></div><p id="wait-label">${esc(m.waitTextJa)}</p><p class="sub">${esc(m.waitText)}</p>
      <button class="btn primary" data-confirm="1" id="wait-btn" disabled style="width:100%">${esc(m.buttonJa)} ${esc(m.button)}</button>`;
    clearTimeout(waitTimer);
    waitTimer = setTimeout(() => {
      const btn = document.getElementById("wait-btn");
      const light = document.getElementById("light");
      const label = document.getElementById("wait-label");
      if (!btn) return;
      btn.disabled = false;
      if (light) light.classList.add("go");
      document.getElementById("scene").classList.add("go");
      if (label) label.textContent = "あお信号。いまわたる";
    }, m.waitMs || 2000);
  } else {
    controls = `<p>${esc(m.promptJa || "")}</p><p class="sub">${esc(m.prompt || m.blurb)}</p>
      <button class="btn primary" data-confirm="1" style="width:100%">${esc(m.buttonJa || m.verbJa)} ${esc(m.button || m.verb)}</button>`;
  }
  const cost = priceOf(m.id);
  const costLine = cost ? `<p class="sub">¥${cost} · 所持 ¥${state.yen}</p>` : "";
  body.innerHTML = `
    ${cardHead(m, placeOpen(m))}
    <h3>${esc(m.titleJa)} ${badge}</h3>
    <p class="sub">${esc(cardPlace.nameJa)} · ${esc(cardPlace.name)}</p>
    ${costLine}
    ${controls}
    <p class="osm-note">Real place · OpenStreetMap ${esc(cardPlace.osm)}</p>`;
}

function mountLocMap(place) {
  const el = document.getElementById("loc-map");
  if (!el || !place) return;
  if (locMap) { locMap.remove(); locMap = null; }
  locMap = new maplibregl.Map({
    container: el,
    style: "css/cartoon-style.json",
    center: [place.lng, place.lat],
    zoom: 14.6,
    interactive: false,
    attributionControl: false
  });
  const pin = document.createElement("div");
  pin.className = "loc-pin";
  new maplibregl.Marker({ element: pin, anchor: "center" }).setLngLat([place.lng, place.lat]).addTo(locMap);
  locMap.on("load", () => {
    if (!locMap) return;
    locMap.resize();
    if (typeof imoHere === "function") {
      const truck = imoHere();
      if (truck) {
        const mark = document.createElement("div");
        mark.className = "imo-pip";
        mark.textContent = "芋";
        new maplibregl.Marker({ element: mark, anchor: "center" }).setLngLat([truck.lng, truck.lat]).addTo(locMap);
      }
    }
  });
}

function runTiming(successLine) {
  const dot = document.getElementById("timing-dot");
  const btn = document.getElementById("timing-tap");
  if (!dot || !btn) return;
  const t0 = performance.now();
  const loop = (now) => {
    const phase = ((now - t0) % 1600) / 1600;
    const x = phase < 0.5 ? phase * 2 : (1 - phase) * 2;
    dot.style.left = (8 + x * 84) + "%";
    dot.dataset.x = String(x);
    timingFrame = requestAnimationFrame(loop);
  };
  timingFrame = requestAnimationFrame(loop);
  btn.onclick = () => {
    const x = Number(dot.dataset.x || 0);
    const lastTrain = state.hour >= 21;
    const lo = lastTrain ? 0.47 : 0.42;
    const hi = lastTrain ? 0.53 : 0.58;
    if (x > lo && x < hi) {
      cancelAnimationFrame(timingFrame);
      const mission = cardPlace && missionById(cardPlace.mission);
      if (mission && mission.id === "station" && done("station")) {
        const fresh = noteEki(cardPlace);
        chime();
        showToast(fresh ? "駅スタンプ " + cardPlace.nameJa + "  +¥30" : cardPlace.nameJa + " is already stamped.");
        save();
        renderHud();
        closeCard();
        return;
      }
      if (lastTrain) state.yen += 80;
      finish((lastTrain ? "Last train. " : "") + (successLine || "You slipped through just as the doors kissed shut."));
    } else {
      showToast("Not in the green. Try again.");
    }
  };
}
let paddleFrame = 0;
let boatX = 18;
let boatY = 48;
let boatVx = 0.15;
let boatVy = 0;
let boatHead = 0.2;
let swanDock = 0;
const pondBoats = [
  { id: "boat-a", x: 34, y: 30, vx: 0.06, vy: 0.03 },
  { id: "boat-b", x: 40, y: 55, vx: -0.05, vy: -0.025 }
];
const POND_SHORE = [[19.5, 14], [24, 10.8], [35.6, 6.9], [47.6, 29.6], [56, 42.9], [67.6, 61.2], [76.2, 76], [87.3, 87.2], [93.1, 90.8], [84.8, 93.1], [76.4, 89.9], [69.4, 79], [60.3, 66.1], [51.9, 57.6], [40.5, 59.3], [29.7, 57.4], [17.2, 56], [8.6, 54.6], [11.6, 57], [9.6, 48.4], [8.8, 52.6], [6.9, 45.9], [9.2, 39.7]];
function pointInPond(x, y) {
  let inside = false;
  for (let i = 0, j = POND_SHORE.length - 1; i < POND_SHORE.length; j = i++) {
    const xi = POND_SHORE[i][0];
    const yi = POND_SHORE[i][1];
    const xj = POND_SHORE[j][0];
    const yj = POND_SHORE[j][1];
    if ((yi > y) !== (yj > y) && x < (xj - xi) * (y - yi) / ((yj - yi) || 1e-6) + xi) inside = !inside;
  }
  return inside;
}
function pullIntoPond(x, y) {
  let px = x;
  let py = y;
  let guard = 0;
  while (!pointInPond(px, py) && guard < 8) {
    px += (45 - px) * 0.4;
    py += (42 - py) * 0.4;
    guard += 1;
  }
  return { x: px, y: py };
}
function nudgeSwan(dir) {
  boatHead += dir * 0.45;
  boatVx += Math.cos(boatHead) * 0.16;
  boatVy += Math.sin(boatHead) * 0.12;
}
function bouncePair(ax, ay, avx, avy, bx, by) {
  const dx = ax - bx;
  const dy = ay - by;
  if (dx * dx + dy * dy > 140) return null;
  return { x: dx * 0.05, y: dy * 0.05 };
}
function runPaddle() {
  const boat = document.getElementById("swan-boat");
  if (!boat) { paddleFrame = 0; return; }
  boatVx *= 0.985;
  boatVy *= 0.985;
  boatX += boatVx;
  boatY += boatVy;
  let bumped = false;
  if (!pointInPond(boatX, boatY)) {
    const back = pullIntoPond(boatX, boatY);
    boatVx *= -0.55;
    boatVy *= -0.55;
    boatX = back.x;
    boatY = back.y;
    bumped = true;
  }
  for (let i = 0; i < pondBoats.length; i++) {
    const o = pondBoats[i];
    o.x += o.vx;
    o.y += o.vy;
    if (!pointInPond(o.x, o.y)) {
      const back = pullIntoPond(o.x, o.y);
      o.vx *= -1;
      o.vy *= -1;
      o.x = back.x;
      o.y = back.y;
    }
    const push = bouncePair(boatX, boatY, boatVx, boatVy, o.x, o.y);
    if (push) {
      boatVx += push.x;
      boatVy += push.y;
      o.vx -= push.x * 0.6;
      o.vy -= push.y * 0.6;
      bumped = true;
    }
    const el = document.getElementById(o.id);
    if (el) { el.style.left = o.x + "%"; el.style.top = o.y + "%"; }
  }
  boat.style.left = boatX + "%";
  boat.style.top = boatY + "%";
  boat.style.transform = "rotate(" + (boatHead * 28) + "deg)" + (bumped ? " scale(1.12, 0.88)" : "");
  if (boatX > 72 && boatY > 74 && Math.abs(boatVx) < 0.5 && Math.abs(boatVy) < 0.5) swanDock += 1;
  else swanDock = Math.max(0, swanDock - 0.2);
  if (swanDock >= 24) {
    paddleFrame = 0;
    finish("The swan drifts into the dock. The pond settles.");
    return;
  }
  paddleFrame = requestAnimationFrame(runPaddle);
}
let ferryFrame = 0;
let ferryX = 50;
let ferryY = 78;
let ferrySteer = 0;
let ferrySplash = 0;
function nudgeFerry(dir) { ferrySteer = dir; }
function runFerry() {
  const boat = document.getElementById("ferry-boat");
  if (!boat) { ferryFrame = 0; return; }
  ferryY -= 0.42;
  ferryX += ferrySteer * 0.55 + Math.sin(ferryY * 0.22) * 0.08;
  ferrySteer *= 0.9;
  if (ferryX < 16 || ferryX > 84) {
    ferrySplash += 1;
    ferryX = ferryX < 16 ? 24 : 76;
    ferryY = Math.min(82, ferryY + 12);
    boat.classList.add("wet");
    if (ferrySplash >= 3) {
      ferryX = 50;
      ferryY = 78;
      ferrySplash = 0;
      showToast("The current sent you back to the near bank.");
    }
  } else boat.classList.remove("wet");
  boat.style.left = ferryX + "%";
  boat.style.top = ferryY + "%";
  if (ferryY <= 12) {
    ferryFrame = 0;
    finish("The far bank. The boatman ties up without a word.");
    return;
  }
  ferryFrame = requestAnimationFrame(runFerry);
}
let hagoFrame = 0;
let hagoX = 12;
let hagoDir = 1;
let hagoHits = 0;
function runHago() {
  const bird = document.getElementById("hago-bird");
  if (!bird) { hagoFrame = 0; return; }
  hagoX += hagoDir * 1.2;
  const partner = document.getElementById("hago-partner");
  if (hagoX > 76 && hagoDir > 0) {
    hagoDir = -1;
    if (Math.random() < 0.28) {
      hagoHits = Math.max(0, hagoHits - 1);
      if (partner) partner.classList.add("miss");
      showToast("Your partner missed. That return does not count.");
    } else if (partner) {
      partner.classList.remove("miss");
      partner.classList.add("swing");
    }
  }
  if (hagoX < 12) {
    hagoDir = 1;
    if (partner) partner.classList.remove("swing");
  }
  bird.style.left = hagoX + "%";
  hagoFrame = requestAnimationFrame(runHago);
}
let bellTimer = 0;
let bellLit = false;
let bellN = 0;
function runBell() {
  clearInterval(bellTimer);
  bellN = 0;
  bellLit = false;
  bellTimer = setInterval(() => {
    bellLit = !bellLit;
    const btn = document.getElementById("bell-tap");
    if (btn) btn.classList.toggle("lit", bellLit);
  }, 380);
}
let hopStep = 0;
let hopFrame = 0;
let hopN = 0;
let hopMiss = 0;
let lanternN = 0;
let lanternAt = 0;
let lanternFrame = 0;
let yuzuN = 0;
let bakeStep = 0;
let bakeAt = 0;
let bakeFrame = 0;
let dangoStep = 0;
let cakeStep = 0;
function karakuriWait() {
  if (state.clockMode === "game") return 0;
  const now = new Date();
  const into = now.getMinutes() % 30;
  const sec = into * 60 + now.getSeconds();
  if (sec <= 50) return 0;
  return 30 * 60 - sec;
}
function tokyoClock() {
  if (state.sunPick) return state.sunPick;
  const parts = new Intl.DateTimeFormat("en-GB", { timeZone: "Asia/Tokyo", hour: "2-digit", minute: "2-digit", hourCycle: "h23" }).formatToParts(new Date());
  const hour = Number((parts.find((p) => p.type === "hour") || {}).value || 0);
  const minute = Number((parts.find((p) => p.type === "minute") || {}).value || 0);
  return { hour: hour, minute: minute };
}
function sunrisePhase() {
  if (!state.sunPick && state.datePick) return "later";
  const t = tokyoClock();
  const mins = t.hour * 60 + t.minute;
  if (mins < 6 * 60 + 40) return "soon";
  if (mins <= 7 * 60 + 20) return "rise";
  return "later";
}
function runBakeHeat() {
  const heat = document.getElementById("bake-heat");
  if (!heat || bakeStep < 2) { bakeFrame = 0; return; }
  const t = (performance.now() - bakeAt) / 1000;
  const fill = document.getElementById("bake-fill");
  if (fill) fill.style.width = Math.min(100, (t / 8) * 100) + "%";
  const iron = document.getElementById("bake-iron");
  if (iron) {
    iron.classList.toggle("golden", t >= 2.2 && t <= 4.8);
    iron.classList.toggle("toasty", t > 4.8 && t <= 7.2);
    iron.classList.toggle("crisp", t > 7.2);
  }
  bakeFrame = requestAnimationFrame(runBakeHeat);
}
let mochiTurned = false;
function runLanterns() {
  const lane = document.getElementById("lantern-lane");
  if (!lane) { lanternFrame = 0; return; }
  const t = performance.now() / 1000;
  lanternAt = Math.floor(t / 1.15) % 4;
  lane.querySelectorAll(".paper-lantern").forEach((el, i) => {
    el.classList.toggle("glow", i === lanternAt && !el.classList.contains("lit"));
  });
  lanternFrame = requestAnimationFrame(runLanterns);
}
function lightLantern(index) {
  const btn = document.querySelector('[data-lantern="' + index + '"]');
  if (!btn || btn.classList.contains("lit")) return false;
  const near = index === lanternAt || index === (lanternAt + 3) % 4;
  if (!near) {
    showToast("Wait for the glow. The next lantern is enough.");
    return false;
  }
  btn.classList.add("lit");
  btn.classList.remove("glow");
  lanternN += 1;
  const count = document.getElementById("lantern-count");
  if (count) count.textContent = lanternN + " / 4";
  if (lanternN >= 4) {
    cancelAnimationFrame(lanternFrame);
    lanternFrame = 0;
    giveToy({ id: "solstice-lantern", name: "Solstice lantern", nameJa: "冬至の提灯" });
    finish("Four paper lanterns, lit along the cold lane.");
  }
  return true;
}
let crateWant = 1;
let emaStamp = "";
let hagoPaddle = "";
function emaPlaqueHtml(stamp, wish, pick) {
  const wood = `<i class="ema-string"></i><span class="ema-wood">${emaIcon(stamp)}<em>${esc(wish || "")}</em></span>`;
  if (pick) return `<button type="button" class="ema-plaque" data-ema="${esc(stamp)}">${wood}</button>`;
  return `<span class="ema-plaque hung">${wood}</span>`;
}
function emaIcon(id) {
  if (id === "daruma") return `<svg viewBox="0 0 28 28" aria-hidden="true"><circle cx="14" cy="15" r="11" fill="#e15b5b"/><circle cx="10" cy="14" r="2.2" fill="#fff"/><circle cx="18" cy="14" r="2.2" fill="#fff"/><path d="M10 19 q4 3 8 0" fill="none" stroke="#fff" stroke-width="1.2"/></svg>`;
  if (id === "crane") return `<svg viewBox="0 0 28 28" aria-hidden="true"><path d="M4 16 l10 -8 4 6 6 -4 -2 8 -8 4z" fill="#fff" stroke="#5c4652"/><path d="M14 8 l2 -5 2 4" fill="#e15b5b"/></svg>`;
  if (id === "calico") return `<svg viewBox="0 0 28 28" aria-hidden="true"><ellipse cx="14" cy="16" rx="9" ry="7" fill="#f4b7c8"/><path d="M7 10 l3 5 2-4z M21 10 l-3 5 -2-4z" fill="#e7c48a"/><circle cx="11" cy="16" r="1" fill="#5c4652"/><circle cx="17" cy="16" r="1" fill="#5c4652"/></svg>`;
  if (id === "sakura") return `<svg viewBox="0 0 28 28" aria-hidden="true"><circle cx="14" cy="9" r="4" fill="#f4b7c8"/><circle cx="9" cy="15" r="4" fill="#f7c3d4"/><circle cx="19" cy="15" r="4" fill="#f7c3d4"/><circle cx="11" cy="21" r="4" fill="#f4b7c8"/><circle cx="17" cy="21" r="4" fill="#f4b7c8"/></svg>`;
  return `<svg viewBox="0 0 28 28" aria-hidden="true"><path d="M3 22 L14 6 L25 22 Z" fill="#d5ecff" stroke="#7eb6d4"/><path d="M10 14 L14 6 L18 14 Z" fill="#fff"/></svg>`;
}
let sketchFound = {};
const EMA_SEED = [{ stamp: "crane", wish: "無事に" }, { stamp: "sakura", wish: "また来年" }];
function emaPlaques() {
  const mine = Array.isArray(state.emas) ? state.emas : [];
  return EMA_SEED.concat(mine).slice(-6);
}
function runHop() {
  const dot = document.getElementById("hop-dot");
  if (!dot) { hopFrame = 0; return; }
  const t0 = performance.now();
  const loop = (now) => {
    const live = document.getElementById("hop-dot");
    if (!live) { hopFrame = 0; return; }
    const phase = ((now - t0) % 1400) / 1400;
    const x = phase < 0.5 ? phase * 2 : (1 - phase) * 2;
    live.style.left = (6 + x * 78) + "%";
    live.dataset.x = String(x);
    hopFrame = requestAnimationFrame(loop);
  };
  hopFrame = requestAnimationFrame(loop);
}
function runRhythm() {
  const buttons = [...document.querySelectorAll("[data-beat]")];
  if (!buttons.length) return;
  rhythmHits = 0;
  let i = 0;
  const tick = () => {
    rhythmStep = i;
    buttons.forEach((b, n) => b.classList.toggle("lit", n === i));
    i = (i + 1) % buttons.length;
    rhythmTimer = setTimeout(tick, 720);
  };
  tick();
}
function pullGacha() {
  if (state.yen < 200) {
    showToast("¥200 is needed. You have ¥" + state.yen + ".");
    return;
  }
  state.yen -= 200;
  const rare = state.charm === "kaiun" ? 0.45 : 0.18;
  const wantRare = Math.random() < rare;
  const pool = CAPSULES.filter((c) => c.rare === wantRare);
  const item = pool[Math.floor(Math.random() * pool.length)];
  const stage = document.getElementById("capsule-stage");
  if (state.capsules.includes(item.id)) {
    state.yen += 40;
    if (stage) stage.textContent = item.nameJa + " · again +¥40";
    showToast(item.nameJa + " again. ¥40 back.");
  } else {
    state.capsules.push(item.id);
    if (state.capsules.length >= 4) grantBadge("collector");
    if (stage) stage.textContent = item.nameJa + (item.rare ? " · rare" : "");
    chime();
  }
  renderHud();
  if (!done("gacha")) finish("The capsule was a " + item.name + ".");
  else save();
}
function drawFortune() {
  const slip = FORTUNES[Math.floor(Math.random() * FORTUNES.length)];
  const wishEl = document.getElementById("ema-wish");
  const wish = wishEl && wishEl.value ? wishEl.value.slice(0, 24) : "";
  let extra = "";
  if (slip.id === "kyo") extra += " You tie it to the rack.";
  if (wish) extra += " Ema: " + wish;
  const left = CHARMS.filter((c) => !state.charms.includes(c.id));
  if (left.length) {
    const c = left[Math.floor(Math.random() * left.length)];
    state.charms.push(c.id);
    if (!state.charm) state.charm = c.id;
    extra += " Omamori: " + c.nameJa + ". " + c.perk;
    grantBadge("charm");
  }
  state.yen += slip.id === "daikichi" ? 80 : slip.id === "kyo" ? 0 : 20;
  finish(slip.name + ". " + slip.line + extra);
}

function priceOf(id) { return PRICE[id] || 0; }

function noteDay() {
  const today = new Date().toISOString().slice(0, 10);
  if (state.lastDate !== today) {
    const yesterday = new Date(Date.now() - 86400000).toISOString().slice(0, 10);
    state.streak = state.lastDate === yesterday ? (state.streak || 0) + 1 : 1;
    state.lastDate = today;
    state.todayCount = 0;
  }
  state.todayCount += 1;
  if (state.todayCount >= 3 && state.goalDone !== today) {
    state.goalDone = today;
    state.yen += 150;
    grantBadge("daily");
    showToast("今日の目標、3つ。 +¥150");
  }
}
function finish(detailLine) {
  const m = missionById(cardPlace.mission);
  const cost = priceOf(m.id);
  if (state.yen < cost) {
    showToast("¥" + cost + " is needed. You have ¥" + state.yen + ".");
    return;
  }
  state.yen -= cost;
  let pay = EARN[m.id] ?? 170;
  if (state.charm === "kinun") pay = Math.round(pay * 1.25);
  if (state.charm === "kenko" && m.id === "sento") pay += 40;
  state.yen += pay;
  if (m.secret) grantBadge("secret");
  if (state.hour >= 19) grantBadge("night");
  state.hour = state.hour >= 22 ? 8 : state.hour + 1;
  noteDay();
  if ((m.id === "onigiri" || m.id === "vending") && Math.random() < 0.55) {
    const left = TOYS.filter((t) => !state.toys.some((owned) => owned.id === t.id));
    if (left.length) state.toys.push(left[Math.floor(Math.random() * left.length)]);
  }
  applySky();
  const wasLastOfItsKind = m.secret
    ? countDone(secrets()) + 1 === secrets().length
    : countDone(everyday()) + 1 === everyday().length;
  state.completed[m.id] = { at: Date.now(), placeId: cardPlace.id, detail: detailLine || "" };
  rememberStamp(cardPlace, m.id);
  if (typeof noteDish === "function") noteDish(m.id, detailLine);
  const festHit = typeof noteFestival === "function" ? noteFestival(cardPlace) : "";
  if (m.id === "station" && typeof noteEki === "function") noteEki(cardPlace);
  const localLine = typeof noteLocals === "function" ? noteLocals(m.id) : "";
  state.rewardLine = [detailLine || m.reward || "", localLine, seasonLine()].filter(Boolean).join(" ");
  if (state.activeId === m.id) {
    const n = nextIncomplete();
    if (n) state.activeId = n.id;
  }
  cardMode = "reward";
  save();
  chime();
  coinPop("+" + (EARN[m.id] ?? 170));
  burst();
  if (m.id === "fireworks") playFireworks();
  if (m.id === "sento" || m.id === "alley-sento") state.energy = 3;
  if (m.id === "mochi" || m.id === "hachiman-mochi") {
    if (m.id === "mochi") grantWear("scarf");
    const anko = state.mochiFlavor === "anko";
    giveToy(anko
      ? { id: "anko-mochi", name: "Anko mochi", nameJa: "あんこ餅" }
      : { id: "kinako-mochi", name: "Kinako mochi", nameJa: "きなこ餅" });
    giveToy({ id: "kagami-mochi", name: "Kagami mochi", nameJa: "鏡餅" });
  }
  if (m.id === "kotatsu") {
    state.kotatsuNap = true;
    grantWear("hanten");
    giveToy({ id: "mikan-charm", name: "Mikan charm", nameJa: "みかんのお守り" });
  }
  if (m.id === "alley-sento") giveToy({ id: "tenugui", name: "Bath towel", nameJa: "手ぬぐい" });
  if (m.id === "yuzu-yu") {
    giveToy({ id: "kabocha", name: "Kabocha", nameJa: "かぼちゃ" });
    giveToy({ id: "yuzu-towel", name: "Yuzu towel", nameJa: "ゆずの手ぬぐい" });
    state.yuzuDate = dateKey();
    state.emote = "♨";
    state.energy = 3;
  }
  if (m.id === "menchi") giveToy({ id: "croquette", name: "Croquette", nameJa: "コロッケ" });
  if (m.id === "cat-sketch") giveToy({ id: "yanaka-cat-friend", name: "Yanaka cat friend", nameJa: "谷中の猫ともだち" });
  if (m.id === "hagoita") giveToy({ id: "hagoita", name: "Battledore", nameJa: hagoPaddle === "cat" ? "猫の羽子板" : hagoPaddle === "fuji" ? "富士の羽子板" : "鶴の羽子板" });
  if (m.id === "osoji") state.doorPine = true;
  if (m.id === "kagami-buy") giveToy({ id: "kagami-mochi", name: "Kagami mochi", nameJa: "鏡餅" });
  if (m.id === "soba-prep") state.sobaReady = true;
  if (m.id === "kichi-taiyaki") giveToy({ id: "sora-taiyaki", name: "Taiyaki", nameJa: "たい焼き" });
  if (m.id === "harmonica-taiyaki") giveToy({ id: "amane-taiyaki", name: "Amane taiyaki", nameJa: "天音のたい焼き" });
  if (m.id === "kichi-menchi") giveToy({ id: "satou-menchi", name: "Satou menchi", nameJa: "さとうのメンチ" });
  if (m.id === "osoji") giveToy({ id: "found-mitten", name: "Found mitten", nameJa: "みつけたミトン" });
  if (m.id === "osechi") giveToy({ id: "osechi-box", name: "Osechi box", nameJa: "おせち" });
  if (m.id === "hatsuhinode") {
    const phase = sunrisePhase();
    giveToy({ id: "first-sun", name: "First sunrise", nameJa: "初日の出" });
    if (phase === "soon") state.rewardLine = "The bay is still dark. You watched the sky brighten, and the sun came after.";
    if (phase === "later") state.rewardLine = "The sun was already up. The bay kept a little of the gold.";
  }
  if (m.id === "xmas-lights" || m.id === "xmas-patisserie" || m.id === "keyaki") grantWear("scarf");
  if (m.id === "xmas-chicken" || m.id === "konbini-chicken") {
    grantWear("santa");
    giveToy({ id: "chicken-bucket", name: "Chicken bucket", nameJa: "チキン" });
  }
  if (m.id === "daikoku-yu") {
    state.energy = 3;
    giveToy({ id: "fruit-milk", name: "Fruit milk", nameJa: "フルーツ牛乳" });
    state.emote = "🥛";
  }
  if (m.id === "xmas-morning") {
    giveToy({ id: "xmas-bell", name: "Tiny bell", nameJa: "小さな鈴" });
    state.emote = "ふぁ";
  }
  if (m.id === "shrine-cat") {
    if (!state.charms) state.charms = [];
    if (!state.charms.includes("kenko")) state.charms.push("kenko");
    giveToy({ id: "cat-omamori", name: "Cat omamori", nameJa: "猫のお守り" });
  }
  if (m.id === "vintage") {
    const hat = state.vintagePick === "hat";
    grantWear(hat ? "hat" : "scarf");
  }
  if (m.id === "cake-deliver") giveToy({ id: "fuku-thanks", name: "Fuku's thanks", nameJa: "ふくのありがとう" });
  if (m.id === "light-walk") giveToy({ id: "light-stamp", name: "Light walk stamp", nameJa: "灯りのスタンプ" });
  if (done("xmas-lights") && done("keyaki") && !(state.toys || []).some((t) => t.id === "light-stamp")) {
    giveToy({ id: "light-stamp", name: "Light walk stamp", nameJa: "灯りのスタンプ" });
  }
  if (inWhen({ ranges: [{ month: 12, from: 21, to: 22 }] })) showToast("いちばん長い夜。あったかくして。");
  if (m.id === "oden" || m.id === "taiyaki-oji" || m.id === "amazake") {
    state.emote = "♪";
    paintCharacter();
  }
  if (done("oden") && done("taiyaki-oji") && done("amazake") && !(state.toys || []).some((t) => t.id === "crawl-mug")) {
    giveToy({ id: "crawl-mug", name: "Warm crawl", nameJa: "あったか巡り" });
  }
  if (m.id === "suwa-cats") giveToy({ id: "cat-bell", name: "Cat bell", nameJa: "猫の鈴" });
  if (festHit === "done") showFestival();
  else if (festHit === "lantern") showToast("提灯 " + festivalNow().progress + "/3");
  renderCard();
  renderHud();
  renderQuest();
  buildMarkers();
  if (wasLastOfItsKind) { /* reward card already mentions it */ }
}

function burst() {
  const root = document.getElementById("burst");
  root.innerHTML = "";
  const colors = ["#ffb7c8", "#ffe7ae", "#c9f0df", "#d5ecff", "#f28aaa", "#f0c36a"];
  for (let i = 0; i < 28; i++) {
    const el = document.createElement("i");
    if (i % 3 === 0) { el.className = "heart"; el.textContent = "♥"; }
    const ang = (Math.PI * 2 * i) / 28;
    const r = 70 + (i % 5) * 22;
    el.style.background = colors[i % colors.length];
    el.style.setProperty("--x", Math.cos(ang) * r + "px");
    el.style.setProperty("--y", Math.sin(ang) * r + "px");
    root.appendChild(el);
  }
  setTimeout(() => { root.innerHTML = ""; }, 800);
}

function openTip(missionId) {
  const m = missionById(missionId);
  const placeId = state.completed[missionId] && state.completed[missionId].placeId;
  cardPlace = placeById(placeId) || placesFor(missionId)[0];
  state.rewardLine = m.reward || "";
  cardMode = "reward";
  state.busy = true;
  showScene(m);
  renderCard();
}

function showToast(text) {
  const t = document.getElementById("toast");
  t.hidden = false;
  t.textContent = text;
  setTimeout(() => { t.hidden = true; }, 4600);
}

function bind() {
  document.getElementById("bubble-go").addEventListener("click", () => {
    const id = document.getElementById("bubble").dataset.place;
    const p = placeById(id);
    if (p) openCard(p);
  });
  document.getElementById("card-x").addEventListener("click", closeCard);
  const cardFold = document.getElementById("card-fold");
  if (cardFold) cardFold.addEventListener("click", () => {
    const scene = document.getElementById("scene");
    const compact = scene.classList.toggle("card-compact");
    cardFold.textContent = compact ? "カードを開く Open the card" : "絵を見る Show the picture";
  });
  document.getElementById("card-body").addEventListener("click", (e) => {
    const choice = e.target.closest("[data-choice]");
    const confirmBtn = e.target.closest("[data-confirm]");
    const ritualBtn = e.target.closest("[data-ritual]");
    const cleanBtn = e.target.closest("[data-clean]");
    const peelBtn = e.target.closest("[data-peel]");
    const cont = e.target.closest("#card-continue");
    const benchShow = e.target.closest("#bench-show");
    const beat = e.target.closest("[data-beat]");
    const swanLeft = e.target.closest("#swan-left");
    const swanRight = e.target.closest("#swan-right");
    const ferryLeft = e.target.closest("#ferry-left");
    const ferryRight = e.target.closest("#ferry-right");
    const watchSumida = e.target.closest("#watch-sumida");
    const hagoHit = e.target.closest("#hago-hit");
    const bellTap = e.target.closest("#bell-tap");
    const bellQuick = e.target.closest("#bell-quick");
    const bellSkip = e.target.closest("#bell-skip");
    const lanternBtn = e.target.closest("[data-lantern]");
    const lanternTap = e.target.closest("#lantern-tap");
    const yuzuBtn = e.target.closest("[data-yuzu]");
    const yuzuSoak = e.target.closest("#yuzu-soak");
    const bakeTap = e.target.closest("#bake-tap");
    const dangoTap = e.target.closest("#dango-tap");
    const cakeTap = e.target.closest("#cake-tap");
    const karakuriSkip = e.target.closest("#karakuri-skip");
    const clockPick = e.target.closest("[data-clock]");
    const mochiTurn = e.target.closest("#mochi-turn");
    const hopJump = e.target.closest("#hop-jump");
    const pull = e.target.closest("#gacha-pull");
    const fortune = e.target.closest("[data-fortune]");
    const crate = e.target.closest("[data-crate]");
    const emaBtn = e.target.closest("[data-ema]");
    const paddlePick = e.target.closest("[data-paddle]");
    const emaHang = e.target.closest("#ema-hang");
    const catSpot = e.target.closest("[data-catspot]");
    const tale = e.target.closest("[data-tale]");
    const snap = e.target.closest("#snap-scene");
    const enterArcade = e.target.closest("#arcade-enter");
    if (swanLeft || swanRight) { nudgeSwan(swanLeft ? -1 : 1); return; }
    if (ferryLeft || ferryRight) { nudgeFerry(ferryLeft ? -1 : 1); return; }
    if (watchSumida) { startHanabi(); return; }
    if (hagoHit) {
      if (hagoX > 8 && hagoX < 34) {
        hagoHits += 1;
        hagoDir = 1;
        if (hagoHits >= 5) {
          cancelAnimationFrame(hagoFrame);
          hagoFrame = 0;
          finish("Five returns. Your partner bows, and the battledore is yours.");
        }
      } else showToast("Wait until the shuttle is on your side.");
      return;
    }
    if (bellTap || bellQuick || bellSkip) {
      if (!bellSkip && !bellLit) { showToast("The glow has not reached you."); return; }
      bellN = Math.min(108, bellN + (bellSkip ? 36 : bellQuick ? 12 : 1));
      const label = document.getElementById("bell-count");
      if (label) label.textContent = bellN + " / 108";
      if (bellN >= 108) {
        clearInterval(bellTimer);
        bellTimer = 0;
        finish("One hundred and eight. Your breath shows. The year turns.");
      }
      return;
    }
    if (lanternBtn || lanternTap) {
      const index = lanternBtn ? Number(lanternBtn.dataset.lantern) : lanternAt;
      lightLantern(index);
      return;
    }
    if (yuzuBtn) {
      if (!yuzuBtn.classList.contains("caught")) {
        yuzuBtn.classList.add("caught");
        yuzuN += 1;
        const count = document.getElementById("yuzu-count");
        if (count) count.textContent = yuzuN + " / 3";
        const soak = document.getElementById("yuzu-soak");
        if (soak && yuzuN >= 3) soak.disabled = false;
      }
      return;
    }
    if (yuzuSoak) {
      if (yuzuN < 3) { showToast("Catch the floating yuzu first."); return; }
      finish("You smell like citrus. Kabocha after, and the walk home is warmer.");
      return;
    }
    if (mochiTurn) {
      mochiTurned = true;
      const m = missionById(cardPlace.mission);
      mochiTurn.outerHTML = `<div class="choices">` + m.choices.map((c) => `<button class="choice" data-choice="${esc(c.id)}"><b>${esc(c.label)}</b><span>${esc(c.sub)}</span></button>`).join("") + `</div>`;
      return;
    }
    if (clockPick) {
      state.clockMode = clockPick.dataset.clock === "game" ? "game" : "real";
      save();
      renderCard();
      return;
    }
    if (karakuriSkip) {
      finish("The doors open on a skipped half hour. The figures bow, then go back in.");
      return;
    }
    if (cakeTap) {
      cakeStep += 1;
      const label = document.getElementById("cake-label");
      const board = document.getElementById("cake-board");
      if (cakeStep === 1) {
        if (board) board.classList.add("berry");
        if (label) label.textContent = "クリーム Cream";
        cakeTap.textContent = "クリーム Cream";
      } else if (cakeStep === 2) {
        if (board) board.classList.add("cream");
        if (label) label.textContent = "ろうそく Candle";
        cakeTap.textContent = "ろうそく Candle";
      } else {
        if (board) board.classList.add("candle");
        giveToy({ id: "xmas-cake-box", name: "Decorated shortcake", nameJa: "飾ったケーキ" });
        grantWear("santa");
        finish("Strawberries, cream, and one small candle. The box is ready to walk home.");
      }
      return;
    }
    if (dangoTap) {
      dangoStep += 1;
      const label = document.getElementById("dango-label");
      const board = document.getElementById("dango-board");
      if (dangoStep < 3) {
        if (label) label.textContent = "つく Pound " + dangoStep + " / 3";
      } else if (dangoStep < 6) {
        if (board) board.classList.add("rolled");
        if (label) label.textContent = "まるめる Roll " + (dangoStep - 3) + " / 3";
        dangoTap.textContent = "まるめる Roll";
      } else if (dangoStep === 6) {
        if (label) label.textContent = "あんこ Anko";
        dangoTap.textContent = "あんこ Anko";
      } else {
        if (board) board.classList.add("anko");
        giveToy({ id: "kusa-skewer", name: "Kusa dango", nameJa: "草だんご" });
        finish("Three green rounds, a little anko, and the sando still ahead.");
      }
      return;
    }
    if (bakeTap) {
      const label = document.getElementById("bake-label");
      if (bakeStep === 0) {
        bakeStep = 1;
        if (label) label.textContent = "返す Flip";
        bakeTap.textContent = "返す Flip";
      } else if (bakeStep === 1) {
        bakeStep = 2;
        bakeAt = performance.now();
        const heat = document.getElementById("bake-heat");
        if (heat) heat.hidden = false;
        if (label) label.textContent = "金色まで待つ Golden window";
        bakeTap.textContent = "外す Lift";
        requestAnimationFrame(runBakeHeat);
      } else {
        const t = (performance.now() - bakeAt) / 1000;
        if (t < 2.2) {
          showToast("まだ早い。 A little longer.");
          return;
        }
        giveToy({ id: "ningyo-yaki", name: "Ningyo-yaki", nameJa: "人形焼" });
        if (t <= 4.8) finish("Warm ningyo-yaki, lifted in the golden window.");
        else if (t <= 7.2) finish("A bit toasty, still cute, and still yours.");
        else finish("Crispy at the edge, still collectible, still warm.");
      }
      return;
    }
    if (hopJump) {
      const dot = document.getElementById("hop-dot");
      const x = Number(dot && dot.dataset.x || 0);
      const count = document.getElementById("hop-count");
      const wet = document.getElementById("hop-wet");
      if (x > 0.42 && x < 0.58) {
        hopN += 1;
        if (count) count.textContent = hopN + " / 4";
        if (hopN >= 4) {
          cancelAnimationFrame(hopFrame);
          hopFrame = 0;
          finish("Four dry hops. The heron does not move.");
        }
      } else {
        hopMiss += 1;
        hopN = 0;
        if (wet) wet.hidden = false;
        if (count) count.textContent = "0 / 4";
        showToast("A splash. You start the stones again.");
      }
      return;
    }
    if (benchShow) { closeCard(); startHanabi(); return; }
    if (tale && state.storyOffer) { applyTale(Number(tale.dataset.tale)); renderCard(); return; }
    if (snap) { captureScene(); return; }
    if (enterArcade) { openArcade(); return; }
    if (choice) {
      const m = missionById(cardPlace.mission);
      const c = m.choices.find((x) => x.id === choice.dataset.choice);
      let line = c ? c.line : m.reward;
      if (m.want && c && c.id === m.want) {
        state.yen += 40;
        line += " The sign matches. +¥40.";
      }
      if (m.id === "mochi" || m.id === "hachiman-mochi") state.mochiFlavor = c.id;
      if (m.id === "vintage") state.vintagePick = c.id;
      if (m.id === "present") {
        state.emote = "♪";
        giveToy(c.id === "mikan"
          ? { id: "warm-socks", name: "Warm socks", nameJa: "あったか靴下" }
          : { id: "tiny-bell", name: "Tiny bell", nameJa: "小さな鈴" });
      }
      finish(line);
    } else if (beat) {
      if (Number(beat.dataset.beat) === rhythmStep) {
        rhythmHits += 1;
        const hand = document.querySelector("#scene-art .usu-hand");
        if (hand) {
          hand.classList.remove("turn");
          void hand.offsetWidth;
          hand.classList.add("turn");
        }
        if (rhythmHits >= 3) {
          clearTimeout(rhythmTimer);
          const m = missionById(cardPlace.mission);
          if ((m.id === "mochi" || m.id === "hachiman-mochi") && !mochiTurned) {
            const box = document.querySelector(".rhythm");
            if (box) box.outerHTML = `<button class="btn primary" id="mochi-turn" type="button" style="width:100%">返す Turn the mochi</button>`;
            return;
          }
          if (m.choices && m.choices.length) {
            const box = document.querySelector(".rhythm");
            if (box) {
              box.outerHTML = `<div class="choices">` + m.choices.map((c) => `<button class="choice" data-choice="${esc(c.id)}"><b>${esc(c.label)}</b><span>${esc(c.sub)}</span></button>`).join("") + `</div>`;
            }
            return;
          }
          finish(m.reward || "You slurped on the beat.");
        }
      } else {
        rhythmHits = 0;
        showToast((missionById(cardPlace.mission).id === "mochi" || missionById(cardPlace.mission).id === "hachiman-mochi") ? "The mallet missed. Follow the glow." : "Off the beat. Follow the glowing bowl.");
      }
    } else if (pull) {
      pullGacha();
    } else if (paddlePick) {
      hagoPaddle = paddlePick.dataset.paddle;
      renderCard();
    } else if (emaBtn) {
      emaStamp = emaBtn.dataset.ema;
      document.querySelectorAll("[data-ema]").forEach((b) => b.classList.toggle("on", b === emaBtn));
    } else if (emaHang) {
      if (!emaStamp) { showToast("Pick a stamp first."); return; }
      const wishEl = document.getElementById("ema-wish");
      const wish = wishEl && wishEl.value ? wishEl.value.slice(0, 24) : "小さな願い";
      if (!state.emas) state.emas = [];
      state.emas.push({ stamp: emaStamp, wish: wish });
      state.emas = state.emas.slice(-6);
      giveToy({ id: "ema-" + emaStamp, name: "Ema", nameJa: "絵馬" });
      finish("The plaque hangs with the others. Wish: " + wish);
    } else if (catSpot) {
      const id = catSpot.dataset.catspot;
      if (sketchFound[id]) { showToast("That cat stirred. Leave it."); return; }
      sketchFound[id] = true;
      catSpot.classList.add("on");
      const n = Object.keys(sketchFound).length;
      const count = document.getElementById("sketch-count");
      if (count) count.textContent = n + " / 3";
      if (n >= 3) finish("Three sleeping cats, drawn without waking them.");
    } else if (crate) {
      if (Number(crate.dataset.crate) === crateWant) finish("The blue sleeve. You leave it in the crate.");
      else showToast("Not that jacket.");
    } else if (fortune) {
      drawFortune();
    } else if (cleanBtn) {
      const id = cleanBtn.dataset.clean;
      if (cleanPhase === 2 && id === "mitten" && !cleanHits.futon) {
        showToast("Lift the futon first.");
        return;
      }
      cleanHits[id] = true;
      const donePhase = cleanPhase === 2 ? (cleanHits.futon && cleanHits.mitten) : Object.keys(cleanHits).length >= 3;
      if (donePhase) {
        cleanPhase += 1;
        cleanHits = {};
        if (cleanPhase >= 3) finish("The room smells like sun. A lost mitten was under the futon, and a kadomatsu stands at the door.");
        else renderCard();
      } else renderCard();
      return;
    } else if (peelBtn) {
      peelN = Math.min(4, peelN + 1);
      if (peelN >= 4) finish("The mikan is open. The quilt stays warm, and the companion can nap here.");
      else renderCard();
      return;
    } else if (ritualBtn) {
      const m = missionById(cardPlace.mission);
      ritual += 1;
      if (ritual >= m.steps.length) {
        if (m.fortune) { cardMode = "fortune"; renderCard(); }
        else finish(m.reward);
      } else renderCard();
    } else if (confirmBtn && !confirmBtn.disabled) {
      const m = missionById(cardPlace.mission);
      if (m.id === "hatsuhinode") {
        const phase = sunrisePhase();
        finish(phase === "soon"
          ? "The bay is still dark. You watched the sky brighten."
          : phase === "rise"
            ? "The first light of the year. Your breath is small and gold."
            : "The sun was already up. The bay kept a little of the gold.");
        return;
      }
      finish(m.reward);
    } else if (cont) closeCard();
  });

  const warmMeter = document.getElementById("warm-meter");
  if (warmMeter) warmMeter.addEventListener("click", () => {
    const next = warmProgress().find((s) => !s.done && s.place);
    if (!next) return;
    state.activeId = next.id;
    state.dest = { lat: next.place.lat, lng: next.place.lng };
    state.userPanned = false;
    renderQuest();
  });
  document.getElementById("tab-daily").addEventListener("click", () => { state.tab = "daily"; renderQuest(); save(); });
  document.getElementById("tab-secret").addEventListener("click", () => { state.tab = "secret"; renderQuest(); save(); });
  document.getElementById("quest-list").addEventListener("click", (e) => {
    const tip = e.target.closest("[data-tip]");
    const walk = e.target.closest("[data-walk]");
    const ride = e.target.closest("[data-ride-mission]");
    const item = e.target.closest("[data-mission]");
    if (tip) { openTip(tip.dataset.tip); return; }
    if (walk) {
      const place = nearestPlace(walk.dataset.walk, here());
      state.activeId = walk.dataset.walk;
      if (place) { state.dest = { lat: place.lat, lng: place.lng }; state.userPanned = false; }
      if (window.matchMedia("(max-width: 899px)").matches) document.getElementById("quest").hidden = true;
      renderQuest(); buildMarkers();
      return;
    }
    if (ride) {
      const place = nearestPlace(ride.dataset.rideMission, here());
      if (place) rideTo(nearestStation(place));
      return;
    }
    if (item) {
      state.activeId = item.dataset.mission;
      renderQuest(); renderHud(); buildMarkers(); updateCompass();
    }
  });

  document.getElementById("btn-quest").addEventListener("click", () => {
    const q = document.getElementById("quest");
    q.hidden = !q.hidden;
    if (!q.hidden) renderQuest();
  });
  document.getElementById("quest-close").addEventListener("click", () => { document.getElementById("quest").hidden = true; });
  document.getElementById("btn-train").addEventListener("click", () => { renderTrain(); document.getElementById("train").hidden = false; });
  document.getElementById("train-close").addEventListener("click", () => { document.getElementById("train").hidden = true; });
  document.getElementById("train-list").addEventListener("click", (e) => {
    if (e.target.closest("#buy-east")) {
      if (state.east) return;
      if (state.yen < 500) {
        showToast("¥500 is needed. You have ¥" + state.yen + ".");
        return;
      }
      state.yen -= 500;
      state.east = true;
      grantBadge("east");
      save();
      renderHud();
      renderQuest();
      renderTrain();
      buildMarkers();
      showToast("East stations are on the board.");
      return;
    }
    const row = e.target.closest("[data-station]");
    if (!row) return;
    const st = STATIONS.find((s) => s.id === row.dataset.station);
    if (st) rideTo(st);
  });
  document.getElementById("btn-help").addEventListener("click", () => { renderMiniChars(); document.getElementById("help").hidden = false; });
  document.getElementById("help-close").addEventListener("click", () => { document.getElementById("help").hidden = true; });
  const clockSwitch = document.getElementById("clock-switch");
  if (clockSwitch) clockSwitch.addEventListener("click", (e) => {
    const b = e.target.closest("[data-clock-mode]");
    if (!b) return;
    state.clockMode = b.dataset.clockMode === "game" ? "game" : "real";
    save();
    showToast(state.clockMode === "game" ? "からくりはゲームの時計。" : "からくりは実時間。");
  });
  const seasonSwitch = document.getElementById("season-switch");
  if (seasonSwitch) seasonSwitch.addEventListener("click", (e) => {
    const b = e.target.closest("[data-season]");
    if (!b) return;
    state.seasonPick = b.dataset.season;
    applySky();
    buildMarkers();
    renderQuest();
    renderHud();
    save();
    showToast(state.seasonPick ? SEASON_LABEL[state.seasonPick] : "Back to this month.");
  });
  document.getElementById("btn-sound").addEventListener("click", () => {
    state.muted = !state.muted;
    if (state.muted) { clearTimeout(musicTimer); musicTimer = null; stopRain(); }
    else { startAmbient(); syncRain(); }
    renderHud(); save();
  });
  document.getElementById("btn-rain").addEventListener("click", () => {
    if (seasonId() === "fuyu") {
      state.snowHold = !snowingNow();
      state.snowHoldDate = dateKey();
      if (state.snowHold) state.rain = false;
    } else {
      state.rain = !state.rain;
      state.snowHold = false;
      state.snowHoldDate = dateKey();
    }
    state.snow = snowingNow();
    applySky();
    syncRain();
    save();
  });
  const hanabiBtn = document.getElementById("btn-hanabi");
  if (hanabiBtn) hanabiBtn.addEventListener("click", () => startHanabi());
  const cameraBtn = document.getElementById("btn-camera");
  if (cameraBtn) cameraBtn.addEventListener("click", () => setPhotoMode(true));
  const illumeBtn = document.getElementById("btn-illume");
  if (illumeBtn) illumeBtn.addEventListener("click", () => setPhotoMode(true));
  const photoBar = document.getElementById("photo-bar");
  if (photoBar) {
    photoBar.addEventListener("click", (e) => {
      const filter = e.target.closest("[data-filter]");
      const frame = e.target.closest("[data-frame]");
      const sticker = e.target.closest("[data-sticker]");
      const stamp = e.target.closest("[data-stamp]");
      if (filter) {
        photoFilter = filter.dataset.filter;
        document.getElementById("game").dataset.filter = photoFilter;
      }
      if (frame) photoFrame = frame.dataset.frame;
      if (sticker) {
        const id = sticker.dataset.sticker;
        const at = photoMarks.indexOf(id);
        if (at >= 0) photoMarks.splice(at, 1);
        else if (photoMarks.length < 3) photoMarks.push(id);
      }
      if (stamp) photoDated = !photoDated;
      if (e.target.closest("#photo-hanabi")) {
        if (!done("fireworks")) { showToast("The river show is still a memory you have not made."); return; }
        setPhotoMode(false);
        startHanabi();
      }
    });
  }
  const photoSave = document.getElementById("photo-save");
  const photoDownload = document.getElementById("photo-download");
  const photoClose = document.getElementById("photo-close");
  if (photoSave) photoSave.addEventListener("click", () => snapMap(false));
  if (photoDownload) photoDownload.addEventListener("click", () => snapMap(true));
  if (photoClose) photoClose.addEventListener("click", () => setPhotoMode(false));
  const hanabiClose = document.getElementById("hanabi-close");
  if (hanabiClose) hanabiClose.addEventListener("click", () => stopHanabi());
  const arcadeClose = document.getElementById("arcade-close");
  if (arcadeClose) arcadeClose.addEventListener("click", () => closeArcade());
  const ufoLeft = document.getElementById("ufo-left");
  const ufoRight = document.getElementById("ufo-right");
  const ufoDrop = document.getElementById("ufo-drop");
  if (ufoLeft) ufoLeft.addEventListener("click", () => moveClaw(-1));
  if (ufoRight) ufoRight.addEventListener("click", () => moveClaw(1));
  if (ufoDrop) ufoDrop.addEventListener("click", () => dropClaw());
  const tabUfo = document.getElementById("arcade-tab-ufo");
  const tabPuri = document.getElementById("arcade-tab-puri");
  if (tabUfo && tabPuri) {
    tabUfo.addEventListener("click", () => {
      tabUfo.classList.add("on"); tabPuri.classList.remove("on");
      document.getElementById("ufo-machine").hidden = false;
      document.getElementById("puri-machine").hidden = true;
    });
    tabPuri.addEventListener("click", () => {
      tabPuri.classList.add("on"); tabUfo.classList.remove("on");
      document.getElementById("ufo-machine").hidden = true;
      document.getElementById("puri-machine").hidden = false;
      renderArcade();
    });
  }
  const puriSave = document.getElementById("puri-save");
  if (puriSave) puriSave.addEventListener("click", () => savePurikura());
  document.getElementById("arcade").addEventListener("click", (e) => {
    const mark = e.target.closest("[data-puri]");
    if (!mark) return;
    const id = mark.dataset.puri;
    if (puriMarks.includes(id)) puriMarks = puriMarks.filter((x) => x !== id);
    else puriMarks.push(id);
    if (!puriMarks.length) puriMarks = ["heart"];
    renderArcade();
  });
  document.getElementById("btn-book").addEventListener("click", () => renderBook());
  document.getElementById("btn-home").addEventListener("click", () => renderHome());
  document.getElementById("festival-close").addEventListener("click", () => { document.getElementById("festival").hidden = true; });
  document.getElementById("home").addEventListener("click", (e) => {
    if (!e.target.closest("#album-hanabi")) return;
    document.getElementById("home").hidden = true;
    startHanabi();
  });
  document.getElementById("home-close").addEventListener("click", () => { document.getElementById("home").hidden = true; });
  document.getElementById("room-shelf").addEventListener("click", (e) => {
    const cloth = e.target.closest("[data-wear]");
    if (cloth) {
      const item = WARDROBE.find((w) => w.id === cloth.dataset.wear);
      if (!item) return;
      if (!state.ownedWear) state.ownedWear = [];
      if (!state.ownedWear.includes(item.id)) {
        if (state.yen < item.price) { showToast("¥" + item.price + " is needed."); return; }
        state.yen -= item.price;
        state.ownedWear.push(item.id);
      }
      state.wear = state.wear === item.id ? "" : item.id;
      paintCharacter();
      renderHud();
      save();
      renderHome();
      return;
    }
    const b = e.target.closest("[data-decor]");
    if (!b) return;
    if (!state.room) state.room = [];
    const id = b.dataset.decor;
    if (state.room.includes(id)) state.room = state.room.filter((x) => x !== id);
    else if (state.room.length < 6) state.room.push(id);
    save();
    renderHome();
  });
  document.getElementById("sticker-row").addEventListener("click", (e) => {
    const b = e.target.closest("[data-sticker]");
    if (!b) return;
    if (!state.draft) state.draft = [];
    if (state.draft.length < 6) state.draft.push({ id: b.dataset.sticker });
    renderHome();
  });
  let foldStep = 0;
  const folds = ["yama", "tani", "tsuru"];
  document.getElementById("origami-box").addEventListener("click", (e) => {
    const b = e.target.closest("[data-fold]");
    if (!b) return;
    if (b.dataset.fold === folds[foldStep]) {
      foldStep += 1;
      document.getElementById("fold-count").textContent = foldStep + " / 3";
      if (foldStep >= 3) {
        foldStep = 0;
        state.yen += 40;
        giveToy({ id: "crane", name: "Paper crane", nameJa: "折り鶴" });
        chime();
        renderHud();
        save();
        showToast("折り鶴ができた。 +¥40");
      }
    } else {
      foldStep = 0;
      document.getElementById("fold-count").textContent = "The paper slipped. Start at 山.";
    }
  });
  let ufoOn = false;
  let ufoHits = 0;
  setInterval(() => {
    const b = document.getElementById("ufo-go");
    if (!b || document.getElementById("home").hidden) return;
    ufoOn = !ufoOn;
    b.textContent = ufoOn ? "つかめ" : "まち";
  }, 650);
  document.getElementById("ufo-go").addEventListener("click", () => {
    if (!ufoOn) { ufoHits = 0; showToast("The claw missed."); return; }
    ufoHits += 1;
    if (ufoHits >= 2) {
      ufoHits = 0;
      state.yen += 50;
      giveToy({ id: "ufo-prize", name: "Capsule prize", nameJa: "UFOの景品" });
      chime();
      renderHud();
      save();
      showToast("景品が落ちた。 +¥50");
    }
  });
  document.getElementById("room-photo-save").addEventListener("click", () => {
    if (!state.draft || !state.draft.length) { showToast("Add a sticker first."); return; }
    if (!state.photos) state.photos = [];
    state.photos.unshift({ stickers: state.draft.slice(), at: Date.now() });
    state.photos = state.photos.slice(0, 8);
    state.draft = [];
    chime();
    save();
    renderHome();
    showToast("写真を残した。 Kept on this device.");
  });
  document.getElementById("book-tab-places").addEventListener("click", () => { state.bookTab = "places"; renderBook(); });
  document.getElementById("book-tab-toys").addEventListener("click", () => { state.bookTab = "toys"; renderBook(); });
  document.getElementById("book-tab-friends").addEventListener("click", () => { state.bookTab = "friends"; renderBook(); });
  const foodTabBtn = document.getElementById("book-tab-food");
  const ekiTabBtn = document.getElementById("book-tab-eki");
  if (foodTabBtn) foodTabBtn.addEventListener("click", () => { state.bookTab = "food"; renderBook(); });
  if (ekiTabBtn) ekiTabBtn.addEventListener("click", () => { state.bookTab = "eki"; renderBook(); });
  document.getElementById("book-close").addEventListener("click", () => { document.getElementById("book").hidden = true; });
  document.getElementById("book-list").addEventListener("click", (e) => {
    const charm = e.target.closest("[data-charm]");
    if (charm && state.charms.includes(charm.dataset.charm)) {
      state.charm = charm.dataset.charm;
      save();
      renderBook();
      return;
    }
    const gate = e.target.closest("[data-eki]");
    if (gate && map) {
      const st = STATIONS.find((s) => s.id === gate.dataset.eki);
      if (!st || (st.east && !state.east)) return;
      document.getElementById("book").hidden = true;
      state.userPanned = false;
      map.flyTo({ center: [st.lng, st.lat], zoom: 16.4, duration: 1100 });
      return;
    }
    const row = e.target.closest("[data-stamp]");
    if (!row) return;
    const s = state.stamps.find((x) => x.missionId === row.dataset.stamp);
    if (!s || !map) return;
    document.getElementById("book").hidden = true;
    state.userPanned = false;
    map.flyTo({ center: [s.lng, s.lat], zoom: 16.7, duration: 1200 });
  });
  document.getElementById("encounter").addEventListener("click", (e) => {
    const mood = e.target.closest("[data-mood]");
    if (!mood) return;
    const lines = { sunny: ["ひだまりの石", 30], hungry: ["おにぎりの包み", 40], quiet: ["小さな鈴", 20] };
    const gift = lines[mood.dataset.mood];
    state.moodDate = new Date().toISOString().slice(0, 10);
    state.yen += gift[1];
    giveToy({ id: "mood-" + mood.dataset.mood, name: gift[0], nameJa: gift[0] });
    document.getElementById("encounter").hidden = true;
    state.busy = false;
    showToast(gift[0] + " +¥" + gift[1]);
    chime();
    save();
    renderHud();
  });
  document.getElementById("enc-yes").addEventListener("click", () => {
    const kind = document.getElementById("encounter").dataset.kind;
    if (kind === "performer") { startPerformer(); return; }
    if (kind === "taiyaki") { startTaiyaki(); return; }
    if (kind === "matsuri") { startScoop(); return; }
    resolveEncounter(kind);
  });
  document.getElementById("enc-no").addEventListener("click", () => {
    cancelAnimationFrame(performerFrame);
    clearInterval(miniTimer);
    document.getElementById("encounter").hidden = true;
    state.busy = false;
  });
  document.getElementById("coach-next").addEventListener("click", () => {
    state.coach += 1;
    if (state.coach >= COACH.length) {
      state.introduced = true;
      document.getElementById("coach").hidden = true;
      save();
    } else showCoach();
  });
  document.getElementById("btn-hurry").addEventListener("click", () => {
    state.hurry = !state.hurry;
    renderHud();
  });
  document.getElementById("btn-reset").addEventListener("click", () => {
    if (confirm("Erase stamps and start this day over?")) {
      localStorage.removeItem(SAVE_KEY);
      location.reload();
    }
  });
  document.getElementById("btn-recenter").addEventListener("click", () => {
    state.userPanned = false;
    map.flyTo({ center: [state.lng, state.lat], zoom: map.getZoom(), duration: 700 });
  });

  document.getElementById("mini-chars").addEventListener("click", (e) => {
    const b = e.target.closest("[data-char]");
    if (!b) return;
    state.characterId = b.dataset.char;
    paintCharacter();
    renderHud();
    renderMiniChars();
    save();
  });

  const keyMap = {
    ArrowUp: "up", ArrowDown: "down", ArrowLeft: "left", ArrowRight: "right",
    w: "up", a: "left", s: "down", d: "right",
    W: "up", A: "left", S: "down", D: "right"
  };
  window.addEventListener("keydown", (e) => {
    if (e.key === "Shift") { state.keys.hurry = true; return; }
    if (e.key === "Escape") { closeCard(); document.getElementById("train").hidden = true; document.getElementById("help").hidden = true; return; }
    if (e.key === "Enter") {
      const bubble = document.getElementById("bubble");
      if (!state.busy && !bubble.hidden) {
        const p = placeById(bubble.dataset.place);
        if (p) openCard(p);
      }
      return;
    }
    const k = keyMap[e.key];
    if (!k) return;
    state.keys[k] = true;
    state.userPanned = false;
    startAmbient();
    e.preventDefault();
  });
  window.addEventListener("keyup", (e) => {
    if (e.key === "Shift") state.keys.hurry = false;
    const k = keyMap[e.key];
    if (k) state.keys[k] = false;
  });
  window.addEventListener("blur", () => { state.keys = {}; });

  document.querySelectorAll(".dpad button").forEach((btn) => {
    const dir = btn.dataset.dir;
    const down = (e) => { e.preventDefault(); state.keys[dir] = true; state.userPanned = false; };
    const up = (e) => { e.preventDefault(); state.keys[dir] = false; };
    btn.addEventListener("pointerdown", down);
    btn.addEventListener("pointerup", up);
    btn.addEventListener("pointerleave", up);
    btn.addEventListener("pointercancel", up);
  });

  window.addEventListener("pagehide", () => { if (state.characterId) save(); });
  setInterval(refreshDists, 500);
}

function renderMiniChars() {
  const box = document.getElementById("mini-chars");
  box.innerHTML = CHARACTERS.map((c) =>
    `<button data-char="${c.id}" class="${c.id === state.characterId ? "on" : ""}" title="${esc(c.name)}">${characterSvg(c.id)}</button>`
  ).join("");
}

function frame(ts) {
  const dt = Math.min(0.05, lastTs ? (ts - lastTs) / 1000 : 0);
  lastTs = ts;
  step(dt);
  requestAnimationFrame(frame);
}

function startAmbient() {
  if (state.muted || musicTimer) return;
  const ctx = audio();
  if (!ctx) return;
  const notes = [392, 440, 494, 523, 494, 440, 392];
  let i = 0;
  const tick = () => {
    if (state.muted) { musicTimer = null; return; }
    tone(ctx, notes[i % notes.length], ctx.currentTime, 0.9, 0.007);
    tone(ctx, notes[i % notes.length] / 2, ctx.currentTime, 1.1, 0.004);
    i += 1;
    musicTimer = setTimeout(tick, 1280);
  };
  tick();
}
function stopRain() {
  if (rainGain) { rainGain.gain.value = 0; rainGain.disconnect(); rainGain = null; }
}
function syncRain() {
  const btn = document.getElementById("btn-rain");
  if (btn) btn.classList.toggle("on", !!state.rain || !!state.snow);
  if (state.rain && !state.muted) startRain();
  else stopRain();
}
function startRain() {
  const ctx = audio();
  if (!ctx || rainGain) return;
  const length = ctx.sampleRate * 2;
  const buffer = ctx.createBuffer(1, length, ctx.sampleRate);
  const data = buffer.getChannelData(0);
  let last = 0;
  for (let i = 0; i < length; i++) {
    const white = Math.random() * 2 - 1;
    last = (last + 0.015 * white) / 1.015;
    data[i] = last;
  }
  const src = ctx.createBufferSource();
  src.buffer = buffer;
  src.loop = true;
  const filter = ctx.createBiquadFilter();
  filter.type = "lowpass";
  filter.frequency.value = 700;
  rainGain = ctx.createGain();
  rainGain.gain.value = 0.02;
  src.connect(filter);
  filter.connect(rainGain);
  rainGain.connect(ctx.destination);
  src.start();
}

function showCoach() {
  const el = document.getElementById("coach");
  if (!el) return;
  if (state.coach >= COACH.length) { el.hidden = true; return; }
  el.hidden = false;
  document.getElementById("coach-text").textContent = COACH[state.coach];
  document.getElementById("coach-next").textContent = state.coach === COACH.length - 1 ? "はじめる OK" : "つぎへ Next";
}
function renderBook() {
  const blurb = document.getElementById("book-blurb");
  const box = document.getElementById("book-list");
  document.getElementById("book-tab-places").classList.toggle("on", state.bookTab === "places");
  document.getElementById("book-tab-toys").classList.toggle("on", state.bookTab === "toys");
  const friendsTab = document.getElementById("book-tab-friends");
  if (friendsTab) friendsTab.classList.toggle("on", state.bookTab === "friends");
  const foodTab = document.getElementById("book-tab-food");
  const ekiTab = document.getElementById("book-tab-eki");
  if (foodTab) foodTab.classList.toggle("on", state.bookTab === "food");
  if (ekiTab) ekiTab.classList.toggle("on", state.bookTab === "eki");
  if (state.bookTab === "friends") {
    blurb.textContent = "Four locals. Hearts fill when a small favor is done.";
    box.innerHTML = `<div class="toy-grid">${friendsHtml()}</div>`;
  } else if (state.bookTab === "food") {
    blurb.textContent = (state.foods || []).length + " dishes tried";
    box.innerHTML = `<div class="toy-grid">${dishesHtml()}</div>`;
  } else if (state.bookTab === "eki") {
    blurb.textContent = (state.eki || []).length + " / " + STATIONS.length + " gates";
    box.innerHTML = ekiHtml();
  } else if (state.bookTab === "toys") {
    blurb.textContent = rankName() + " · streak " + (state.streak || 0) + " · today " + (state.todayCount || 0) + "/3";
    const badges = (state.badges || []).map((id) => `<span class="badge">${esc(BADGE_NAME[id] || id)}</span>`).join("") || "<span class=\"sub\">No badges yet.</span>";
    const charms = CHARMS.map((c) => {
      const owned = state.charms.includes(c.id);
      return `<button class="toy${state.charm === c.id ? " on" : ""}" type="button" data-charm="${c.id}" ${owned ? "" : "disabled"}><b>${esc(c.nameJa)}</b><small>${owned ? esc(c.perk) : "—"}</small></button>`;
    }).join("");
    const caps = CAPSULES.map((c) => {
      const owned = state.capsules.includes(c.id);
      return `<div class="toy${owned ? " on" : ""}"><b>${owned ? esc(c.nameJa) : "?"}</b><small>${c.rare ? "rare" : "capsule"}</small></div>`;
    }).join("");
    const found = state.toys.map((t) => `<div class="toy on"><b>${esc(t.nameJa)}</b><small>found</small></div>`).join("");
    const plush = (state.plush || []).map((id) => {
      const p = PLUSHES.find((x) => x.id === id);
      return `<div class="toy on"><b>${esc(p ? p.nameJa : id)}</b><small>plush</small></div>`;
    }).join("");
    box.innerHTML = `<div class="badge-row">${badges}</div><p class="sub">Omamori. Tap one you own to carry it.</p><div class="toy-grid">${charms}</div><p class="sub">Gachapon</p><div class="toy-grid">${caps}</div><div class="toy-grid">${plush}${found}</div>`;
  } else {
    blurb.textContent = state.stamps.length + " places";
    box.innerHTML = passportHtml() + state.stamps.map((s) => `<button class="train-row" data-stamp="${esc(s.missionId)}">
      <span><b>${esc(s.nameJa)}</b><br><small style="color:var(--ink-soft)">${esc(s.wardJa)} · ${esc(s.stationJa)}</small></span>
      <span class="dist">地図</span></button>`).join("") || "<p>No stamps yet. Finish a quest.</p>";
  }
  document.getElementById("book").hidden = false;
}
function startGame(fromSave) {
  backfillStamps();
  document.getElementById("select").hidden = true;
  document.getElementById("game").hidden = false;
  initMap();
  bind();
  renderHud();
  renderQuest();
  applySky();
  const desktop = window.matchMedia("(min-width: 900px)").matches;
  document.getElementById("quest").hidden = !desktop;
  if (fromSave) showToast("つづきから。 Stamps restored on this device.");
  else showToast(SEASON_LABEL[seasonId()] + " · " + seasonLine());
  syncRain();
  requestAnimationFrame(frame);
}

function bootSelect() {
  const grid = document.getElementById("char-grid");
  grid.innerHTML = CHARACTERS.map((c) =>
    `<button class="char-card" data-pick="${c.id}"><div>${characterSvg(c.id)}</div><div class="nm">${esc(c.name)}</div><div class="ja">${esc(c.nameJa)}</div></button>`
  ).join("");
  const saved = load();
  const cont = document.getElementById("btn-continue");
  if (saved) {
    cont.hidden = false;
    const c = characterById(saved.characterId);
    const n = saved.completed && typeof saved.completed === "object" ? Object.keys(saved.completed).length : 0;
    cont.textContent = `つづきから Continue · ${c.name} · ${n} stamps`;
  }
  let picked = saved ? saved.characterId : null;
  function select(id) {
    picked = id;
    document.querySelectorAll(".char-card").forEach((el) => el.classList.toggle("selected", el.dataset.pick === id));
    const c = characterById(id);
    document.getElementById("preview").innerHTML = `${characterSvg(c.id)}<div><h2>${esc(c.nameJa)} ${esc(c.name)}</h2><p>${esc(c.blurb)}</p></div>`;
    document.getElementById("btn-start").disabled = false;
  }
  grid.addEventListener("click", (e) => {
    const b = e.target.closest("[data-pick]");
    if (b) select(b.dataset.pick);
  });
  if (picked) select(picked);
  document.getElementById("btn-start").addEventListener("click", () => {
    if (!picked) return;
    if (saved && Object.keys(saved.completed || {}).length && !confirm("Start a new day? Stamps on this device will reset.")) return;
    state.characterId = picked;
    state.lat = START.lat;
    state.lng = START.lng;
    state.completed = {};
    state.activeId = "scramble";
    state.introduced = false;
    state.yen = 800;
    state.hour = 9;
    state.stamps = [];
    state.toys = [];
    state.east = false;
    state.capsules = [];
    state.charms = [];
    state.charm = null;
    state.badges = [];
    state.streak = 0;
    state.lastDate = "";
    state.todayCount = 0;
    state.goalDone = "";
    state.coach = 0;
    state.walked = 0;
    state.locals = {};
    state.foods = [];
    state.eki = [];
    state.room = [];
    state.photos = [];
    state.plush = [];
    state.draft = [];
    state.wear = "";
    state.ownedWear = [];
    state.emote = "";
    state.rumors = [];
    state.tales = {};
    state.seasonPick = "";
    state.rally = [];
    state.moodDate = "";
    state.datePick = "";
    state.clockMode = "real";
    state.snow = false;
    state.doorPine = false;
    state.energy = 3;
    state.energySpent = 0;
    state.yuzuDate = "";
    state.emas = [];
    save();
    startGame(false);
  });
  cont.addEventListener("click", () => {
    const data = load();
    if (!data) return;
    Object.assign(state, {
      characterId: data.characterId,
      lat: Number.isFinite(+data.lat) ? +data.lat : START.lat,
      lng: Number.isFinite(+data.lng) ? +data.lng : START.lng,
      facing: data.facing || 1,
      completed: data.completed || {},
      activeId: data.activeId || "scramble",
      muted: !!data.muted,
      introduced: true,
      tab: data.tab || "daily",
      yen: data.yen ?? 800,
      hour: data.hour ?? 9,
      stamps: Array.isArray(data.stamps) ? data.stamps : [],
      toys: Array.isArray(data.toys) ? data.toys : [],
      east: !!data.east,
      capsules: Array.isArray(data.capsules) ? data.capsules : [],
      charms: Array.isArray(data.charms) ? data.charms : [],
      charm: data.charm || null,
      badges: Array.isArray(data.badges) ? data.badges : [],
      streak: data.streak || 0,
      lastDate: data.lastDate || "",
      todayCount: data.todayCount || 0,
      goalDone: data.goalDone || "",
      coach: data.coach ?? 99,
      rain: !!data.rain,
      locals: data.locals || {},
      foods: Array.isArray(data.foods) ? data.foods : [],
      eki: Array.isArray(data.eki) ? data.eki : [],
      room: Array.isArray(data.room) ? data.room : [],
      photos: Array.isArray(data.photos) ? data.photos : [],
      plush: Array.isArray(data.plush) ? data.plush : [],
      wear: data.wear || "",
      ownedWear: Array.isArray(data.ownedWear) ? data.ownedWear : [],
      rumors: Array.isArray(data.rumors) ? data.rumors : [],
      tales: data.tales && typeof data.tales === "object" ? data.tales : {},
      festival: data.festival || null,
      seasonPick: data.seasonPick || "",
      rally: Array.isArray(data.rally) ? data.rally : [],
      moodDate: data.moodDate || "",
      datePick: data.datePick || "",
      clockMode: data.clockMode === "game" ? "game" : "real",
      snow: !!data.snow,
      snowHold: data.snowHold == null ? null : !!data.snowHold,
      snowHoldDate: data.snowHoldDate || "",
      doorPine: !!data.doorPine,
      energy: data.energy == null ? 3 : data.energy,
      energySpent: data.energySpent || 0,
      yuzuDate: data.yuzuDate || "",
      emas: Array.isArray(data.emas) ? data.emas : []
    });
    backfillStamps();
    startGame(true);
  });
}

window.TQ = {
  preview(missionId) {
    const place = placesFor(missionId)[0];
    if (!place) return;
    if (!state.characterId) state.characterId = "mochi";
    openCard(place);
  },
  get state() { return state; },
  setPos(lat, lng) {
    state.lat = lat; state.lng = lng; state.dest = null; state.userPanned = false;
    if (player) player.setLngLat([lng, lat]);
    if (map) map.jumpTo({ center: [lng, lat] });
  },
  places: () => PLACES,
  missions: () => MISSIONS
};

bootSelect();

if ("serviceWorker" in navigator && location.protocol.startsWith("http") && !location.search.includes("nosw=1")) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("./sw.js").catch(() => {});
  });
}
