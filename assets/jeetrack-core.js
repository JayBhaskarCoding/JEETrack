/* JEETrack — Shared Web Engine (State, Sync, Analytics, SVG Charts, Timer, Exports) */
import {
  APP_ID,
  FIREBASE_CONFIG,
  SCHEDULE_DATA,
  SYLLABUS_DATA,
  SYLLABUS_MAP,
  EXAM_DATE_PARTS,
  SYLLABUS_DEADLINE_PARTS
} from "./jeetrack-data.js";

export { SCHEDULE_DATA, SYLLABUS_DATA, SYLLABUS_MAP };

export const STATUS_CYCLE = ["Pending", "In Progress", "Completed"];
const STORAGE_CACHE_KEY = "jeetrack_local_cache";
const STORAGE_ROOM_KEY = "jeetrack_sync_room";
const STORAGE_THEME_KEY = "jeetrack_theme";

/* -------- BRAND MARK & MINIMAL INLINE SVG ICONS (zero CDN dependency) -------- */
export const BRAND_LOGO_SVG = `
<svg viewBox="20 30 68 48" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
  <defs>
    <linearGradient id="jtb0" x1="44.24" y1="37.82" x2="42.61" y2="56.53" gradientUnits="userSpaceOnUse">
      <stop offset="0" stop-color="#47BAF5"/><stop offset="1" stop-color="#48ACF4"/>
    </linearGradient>
    <linearGradient id="jtb1" x1="69.07" y1="38.44" x2="69.07" y2="73.04" gradientUnits="userSpaceOnUse">
      <stop offset="0" stop-color="#25E095"/><stop offset="0.52" stop-color="#5273E8"/><stop offset="1" stop-color="#5E5AEE"/>
    </linearGradient>
    <linearGradient id="jtb2" x1="43.08" y1="44.73" x2="50.32" y2="71.75" gradientUnits="userSpaceOnUse">
      <stop offset="0" stop-color="#37C8D5"/><stop offset="0.5" stop-color="#4E98F0"/><stop offset="1" stop-color="#5D5CE9"/>
    </linearGradient>
  </defs>
  <path d="M34.12,37.71L31.06,44.51L31.06,44.72L43.82,44.72L43.93,44.82L43.98,59.64L46.14,56.32L47.67,54.21L49.94,51.31L51.21,49.89L51.21,37.76Z" fill="url(#jtb0)"/>
  <path d="M53.42,44.67L56.11,44.72L57.48,43.45L60.96,40.61L65.13,37.76L53.47,37.71Z" fill="url(#jtb0)"/>
  <path d="M83.48,37.71L79.89,37.71L76.83,39.34L74.25,41.03L71.82,42.82L68.50,45.77L66.02,48.30L62.91,52.00L62.91,73.46L70.03,73.51L70.19,73.41L70.19,44.82L70.29,44.72L80.47,44.72L83.53,37.76Z" fill="url(#jtb1)"/>
  <path d="M83.43,33.96L81.26,34.07L77.94,34.59L75.25,35.33L72.46,36.33L71.09,36.91L67.39,38.81L63.86,41.08L60.06,44.03L56.95,46.83L55.37,48.41L52.31,51.79L50.52,53.95L48.52,56.64L46.41,59.75L44.09,63.60L43.66,63.23L41.19,60.12L35.70,53.58L31.59,56.85L31.48,57.06L39.71,66.81L39.39,66.97L37.65,66.97L36.49,66.76L35.65,66.50L34.22,65.71L33.17,64.71L32.48,63.65L31.96,62.33L31.75,60.80L31.64,60.64L24.47,61.86L24.57,62.91L25.00,64.55L25.63,66.23L26.37,67.66L27.69,69.45L29.48,71.14L30.74,71.98L32.17,72.72L34.49,73.51L36.39,73.88L37.49,73.99L39.81,73.99L41.45,73.78L42.66,73.46L50.15,73.51L50.31,73.25L51.57,69.03L52.84,65.60L54.47,61.91L56.79,57.48L58.69,54.37L60.17,52.21L62.70,48.88L65.44,45.83L67.61,43.72L69.61,41.92L72.35,39.76L75.36,37.76L77.89,36.33L80.53,35.07Z" fill="url(#jtb2)"/>
</svg>`;

export const ICON = {
  sun: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M4.93 4.93l1.41 1.41m11.32 11.32 1.41 1.41M2 12h2m16 0h2M4.93 19.07l1.41-1.41m11.32-11.32 1.41-1.41"/></svg>`,
  moon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3a7 7 0 0 0 9.79 9.79Z"/></svg>`,
  check: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="m5 12 5 5L20 7"/></svg>`,
  circle: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="8" stroke-dasharray="3 3"/></svg>`,
  clock: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>`,
  x: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M18 6 6 18M6 6l12 12"/></svg>`,
  chevL: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="m15 18-6-6 6-6"/></svg>`,
  chevR: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="m9 18 6-6-6-6"/></svg>`,
  timer: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="13" r="8"/><path d="M12 9v4l2.5 2.5M9 2h6"/></svg>`,
  home: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/></svg>`,
  calendar: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="17" rx="2.5"/><path d="M8 2v4M16 2v4M3 10h18"/></svg>`,
  list: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M9 6h12M9 12h12M9 18h12M4 6h.01M4 12h.01M4 18h.01"/></svg>`,
  bell: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 8a6 6 0 1 0-12 0c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/></svg>`,
  copy: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>`,
  download: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v12m0 0-4-4m4 4 4-4M4 17v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2"/></svg>`,
  upload: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 15V3m0 0-4 4m4-4 4 4M4 17v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2"/></svg>`
};

/* -------- UTILITIES -------- */
export function isoLocal(dt = new Date()) {
  const y = dt.getFullYear();
  const m = String(dt.getMonth() + 1).padStart(2, "0");
  const d = String(dt.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

export function getClampedToday() {
  const now = isoLocal(new Date());
  if (now < SCHEDULE_DATA[0].date) return SCHEDULE_DATA[0].date;
  const last = SCHEDULE_DATA[SCHEDULE_DATA.length - 1].date;
  if (now > last) return last;
  return now;
}

export function fmtDate(iso, withYear = false) {
  const [y, m, d] = iso.split("-").map(Number);
  return new Date(y, m - 1, d).toLocaleDateString("en-IN", {
    weekday: "short",
    month: "short",
    day: "numeric",
    ...(withYear ? { year: "numeric" } : {})
  });
}

export function esc(str) {
  return String(str ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export function nextStatus(curr) {
  return STATUS_CYCLE[(STATUS_CYCLE.indexOf(curr) + 1) % STATUS_CYCLE.length];
}

export function haptic() {
  if (window.AndroidBridge && typeof window.AndroidBridge.hapticTick === "function") {
    try { window.AndroidBridge.hapticTick(); } catch (_) {}
  }
}

export function getCountdowns() {
  const now = new Date();
  now.setHours(0, 0, 0, 0);
  const exam = new Date(EXAM_DATE_PARTS[0], EXAM_DATE_PARTS[1], EXAM_DATE_PARTS[2]);
  const syl = new Date(SYLLABUS_DEADLINE_PARTS[0], SYLLABUS_DEADLINE_PARTS[1], SYLLABUS_DEADLINE_PARTS[2]);
  return {
    daysToExam: Math.max(0, Math.ceil((exam - now) / 86400000)),
    daysToSyllabus: Math.max(0, Math.ceil((syl - now) / 86400000))
  };
}

/* -------- THEME MANAGER (Obsidian Dark ↔ Daylight Paper Light) -------- */
export function initTheme(onChange) {
  const saved = localStorage.getItem(STORAGE_THEME_KEY);
  const domTheme = document.documentElement.getAttribute("data-theme");
  const initial = saved === "light" || saved === "dark" ? saved : (domTheme === "light" ? "light" : "dark");
  applyTheme(initial, false);
  if (onChange) onChange(initial);
}

export function applyTheme(theme, persist = true) {
  const resolved = theme === "light" ? "light" : "dark";
  document.documentElement.setAttribute("data-theme", resolved);
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.setAttribute("content", resolved === "light" ? "#F5F7FA" : "#090E1A");
  if (persist) {
    try { localStorage.setItem(STORAGE_THEME_KEY, resolved); } catch (_) {}
  }
  return resolved;
}

export function toggleTheme(onChange) {
  haptic();
  const curr = document.documentElement.getAttribute("data-theme") || "dark";
  const next = applyTheme(curr === "dark" ? "light" : "dark", true);
  if (onChange) onChange(next);
  return next;
}

/* -------- STATE, CACHE & FIREBASE SYNC ENGINE -------- */
export function createAppEngine(onUpdate) {
  let initializeApp, getAuth, signInAnonymously, signInWithCustomToken;
  let getFirestore, doc, setDoc, onSnapshot;
  let db = null, auth = null, currentUser = null, activeUnsub = null, saveTimer = null;
  let lastMorningNotifDate = "", lastEveningNotifDate = "";

  const state = {
    selectedDate: getClampedToday(),
    checkinDate: getClampedToday(),
    syncRoom: "",
    syncKind: "saving",
    syncLabel: "Connecting…",
    uidText: "Authenticating…",
    schedule: {},
    syllabus: {},
    settings: { morningTime: "07:00", eveningTime: "21:30" }
  };

  function getDay(date) {
    const s = state.schedule[date] || {};
    return {
      maths: s.maths || "Pending",
      physics: s.physics || "Pending",
      chem: s.chem || "Pending",
      pyqs: Number(s.pyqs || 0),
      mock: s.mock !== undefined && s.mock !== null ? String(s.mock) : "",
      notes: s.notes || ""
    };
  }

  function getOverallStatus(rec) {
    const arr = [rec.maths, rec.physics, rec.chem];
    if (arr.every((s) => s === "Completed")) return "Completed";
    if (arr.some((s) => s === "Completed" || s === "In Progress")) return "In Progress";
    return "Pending";
  }

  function getSyl(id) {
    const s = state.syllabus[id] || {};
    return { theory: Boolean(s.theory), pyqs: Boolean(s.pyqs), revision: Boolean(s.revision) };
  }

  function saveLocalCache() {
    try {
      localStorage.setItem(STORAGE_CACHE_KEY, JSON.stringify({
        schedule: state.schedule,
        syllabus: state.syllabus,
        settings: state.settings
      }));
    } catch (_) {}
  }

  function isPlainObject(v) {
    return Boolean(v) && typeof v === "object" && !Array.isArray(v);
  }

  function sanitizeHHMM(raw, fallback) {
    const m = /^([01]\d|2[0-3]):([0-5]\d)$/.exec(String(raw || "").trim());
    return m ? `${m[1]}:${m[2]}` : fallback;
  }

  function sanitizeSettings(raw) {
    if (!isPlainObject(raw)) return { ...state.settings };
    return {
      morningTime: sanitizeHHMM(raw.morningTime, state.settings.morningTime || "07:00"),
      eveningTime: sanitizeHHMM(raw.eveningTime, state.settings.eveningTime || "21:30")
    };
  }

  function loadLocalCache() {
    try {
      const c = JSON.parse(localStorage.getItem(STORAGE_CACHE_KEY) || "null");
      if (!isPlainObject(c)) return;
      if (isPlainObject(c.schedule)) state.schedule = c.schedule;
      if (isPlainObject(c.syllabus)) state.syllabus = c.syllabus;
      if (isPlainObject(c.settings)) state.settings = sanitizeSettings(c.settings);
    } catch (_) {}
  }

  function setSyncStatus(kind, label) {
    state.syncKind = kind;
    state.syncLabel = label;
    if (onUpdate) onUpdate("sync");
  }

  function syncNativeAlarms() {
    if (window.AndroidBridge && typeof window.AndroidBridge.updateAlarms === "function") {
      const [mH, mM] = sanitizeHHMM(state.settings.morningTime, "07:00").split(":").map(Number);
      const [eH, eM] = sanitizeHHMM(state.settings.eveningTime, "21:30").split(":").map(Number);
      window.AndroidBridge.updateAlarms(mH, mM, eH, eM);
    }
  }

  function getDocRef() {
    if (!db || !currentUser) return null;
    if (state.syncRoom) {
      return doc(db, "artifacts", APP_ID, "public", "data", "jeeSyncRooms", state.syncRoom);
    }
    return doc(db, "artifacts", APP_ID, "users", currentUser.uid, "jeeCommandCenter", "state");
  }

  function subscribe(seedIfEmpty = false) {
    if (!db || !currentUser) return;
    if (activeUnsub) { activeUnsub(); activeUnsub = null; }
    const ref = getDocRef();
    if (!ref) return;
    setSyncStatus("saving", state.syncRoom ? `Syncing ${state.syncRoom}…` : "Connecting…");
    activeUnsub = onSnapshot(
      ref,
      (snap) => {
        if (snap.exists()) {
          const d = snap.data();
          if (isPlainObject(d.schedule)) state.schedule = d.schedule;
          if (isPlainObject(d.syllabus)) state.syllabus = d.syllabus;
          if (isPlainObject(d.settings)) state.settings = sanitizeSettings(d.settings);
          saveLocalCache();
          syncNativeAlarms();
        } else if (seedIfEmpty) {
          saveCloud(true);
        }
        setSyncStatus("synced", state.syncRoom ? `Synced · ${state.syncRoom}` : "Cloud Synced");
        if (onUpdate) onUpdate("data");
      },
      (err) => {
        console.error("Firestore onSnapshot error:", err);
        setSyncStatus("error", "Sync Error");
      }
    );
  }

  function saveCloud(immediate = false) {
    saveLocalCache();
    if (!db || !currentUser) {
      setSyncStatus("", "Saved locally");
      return;
    }
    const execute = async () => {
      const ref = getDocRef();
      if (!ref) return;
      setSyncStatus("saving", "Saving…");
      try {
        await setDoc(ref, {
          schedule: state.schedule,
          syllabus: state.syllabus,
          settings: state.settings,
          updatedAt: new Date().toISOString()
        }, { merge: true });
        setSyncStatus("synced", state.syncRoom ? `Synced · ${state.syncRoom}` : "Cloud Synced");
      } catch (err) {
        console.error("Firestore write failed:", err);
        setSyncStatus("error", "Save Failed");
        showToast("Cloud save failed — check connection.", "error");
      }
    };
    clearTimeout(saveTimer);
    if (immediate) execute();
    else saveTimer = setTimeout(execute, 320);
  }

  async function init() {
    loadLocalCache();
    state.syncRoom = localStorage.getItem(STORAGE_ROOM_KEY) || "";
    if (onUpdate) onUpdate("data");

    try {
      const [appSdk, authSdk, firestoreSdk] = await Promise.all([
        import("https://www.gstatic.com/firebasejs/13.4.0/firebase-app.js"),
        import("https://www.gstatic.com/firebasejs/13.4.0/firebase-auth.js"),
        import("https://www.gstatic.com/firebasejs/13.4.0/firebase-firestore.js")
      ]);
      initializeApp = appSdk.initializeApp;
      getAuth = authSdk.getAuth;
      signInAnonymously = authSdk.signInAnonymously;
      signInWithCustomToken = authSdk.signInWithCustomToken;
      getFirestore = firestoreSdk.getFirestore;
      doc = firestoreSdk.doc;
      setDoc = firestoreSdk.setDoc;
      onSnapshot = firestoreSdk.onSnapshot;

      const cfg = (typeof __firebase_config !== "undefined" && __firebase_config)
        ? (typeof __firebase_config === "string" ? JSON.parse(__firebase_config) : __firebase_config)
        : FIREBASE_CONFIG;
      const app = initializeApp(cfg);
      auth = getAuth(app);
      db = getFirestore(app);
      if (typeof __initial_auth_token !== "undefined" && __initial_auth_token) {
        await signInWithCustomToken(auth, __initial_auth_token);
      } else {
        await signInAnonymously(auth);
      }
      currentUser = auth.currentUser;
      if (currentUser) {
        state.uidText = currentUser.uid;
        subscribe(Boolean(state.syncRoom));
      }
    } catch (err) {
      console.warn("Firebase offline/unavailable:", err);
      state.uidText = "Offline — saved on this device";
      setSyncStatus("", "Local Mode");
      if (onUpdate) onUpdate("sync");
    }

    // Background browser reminder checker (no-op inside native Android app)
    setInterval(() => {
      if (window.AndroidBridge) return;
      const now = new Date();
      const hhmm = `${String(now.getHours()).padStart(2, "0")}:${String(now.getMinutes()).padStart(2, "0")}`;
      const dk = isoLocal(now);
      if (hhmm === state.settings.morningTime && lastMorningNotifDate !== dk) {
        lastMorningNotifDate = dk;
        triggerNotification("morning", false);
      }
      if (hhmm === state.settings.eveningTime && lastEveningNotifDate !== dk) {
        lastEveningNotifDate = dk;
        triggerNotification("evening", false);
      }
    }, 30000);
  }

  function joinRoom(rawRoom) {
    const clean = String(rawRoom || "").trim().toLowerCase().replace(/[^a-z0-9-_]/g, "");
    if (clean.length < 4) return { ok: false, error: "Room ID must be at least 4 letters or numbers." };
    state.syncRoom = clean;
    try { localStorage.setItem(STORAGE_ROOM_KEY, clean); } catch (_) {}
    if (db && currentUser) subscribe(true);
    if (onUpdate) onUpdate("sync");
    return { ok: true, room: clean };
  }

  function leaveRoom() {
    state.syncRoom = "";
    try { localStorage.removeItem(STORAGE_ROOM_KEY); } catch (_) {}
    if (db && currentUser) subscribe(false);
    if (onUpdate) onUpdate("sync");
  }

  function cycleSubject(date, key) {
    haptic();
    const rec = getDay(date);
    state.schedule[date] = { ...rec, [key]: nextStatus(rec[key]) };
    saveCloud(true);
    if (onUpdate) onUpdate("data");
  }

  function toggleSyllabus(id, field) {
    haptic();
    const rec = getSyl(id);
    state.syllabus[id] = { ...rec, [field]: !rec[field] };
    saveCloud(true);
    if (onUpdate) onUpdate("data");
  }

  function saveCheckIn({ date, checks, pyqs, mock, notes, autoTheory, autoPyqs, autoRevision }) {
    haptic();
    const item = SCHEDULE_DATA.find((d) => d.date === date) || SCHEDULE_DATA[0];
    const prev = getDay(item.date);
    const rawMock = String(mock ?? "").trim();
    const parsedMock = rawMock === "" ? NaN : Number(rawMock);
    const cleanMock = rawMock !== "" && Number.isFinite(parsedMock)
      ? String(Math.max(0, Math.min(300, Math.round(parsedMock))))
      : "";
    state.schedule[item.date] = {
      maths: checks.maths ? "Completed" : (prev.maths === "Completed" ? "In Progress" : prev.maths),
      physics: checks.physics ? "Completed" : (prev.physics === "Completed" ? "In Progress" : prev.physics),
      chem: checks.chem ? "Completed" : (prev.chem === "Completed" ? "In Progress" : prev.chem),
      pyqs: Math.max(0, parseInt(pyqs, 10) || 0),
      mock: cleanMock,
      notes: String(notes ?? "").trim()
    };
    let syncedUnits = 0;
    ["maths", "physics", "chem"].forEach((k) => {
      if (!checks[k]) return;
      (item.links[k] || []).forEach((uid) => {
        const cur = getSyl(uid);
        state.syllabus[uid] = {
          theory: cur.theory || Boolean(autoTheory),
          pyqs: cur.pyqs || Boolean(autoPyqs),
          revision: cur.revision || Boolean(autoRevision)
        };
        syncedUnits++;
      });
    });
    saveCloud(true);
    if (onUpdate) onUpdate("data");
    return { dayNum: item.dayNum, doneCount: Object.values(checks).filter(Boolean).length, syncedUnits };
  }

  function saveAlarmTimes(morningTime, eveningTime) {
    state.settings.morningTime = morningTime || "07:00";
    state.settings.eveningTime = eveningTime || "21:30";
    saveCloud(true);
    syncNativeAlarms();
    if (onUpdate) onUpdate("data");
  }

  function restoreBackup(parsed) {
    if (!isPlainObject(parsed)) return;
    if (isPlainObject(parsed.schedule)) state.schedule = parsed.schedule;
    if (isPlainObject(parsed.syllabus)) state.syllabus = parsed.syllabus;
    if (isPlainObject(parsed.settings)) state.settings = sanitizeSettings(parsed.settings);
    saveCloud(true);
    syncNativeAlarms();
    if (onUpdate) onUpdate("data");
  }

  function triggerNotification(kind = "morning", isTest = false) {
    if (window.AndroidBridge && typeof window.AndroidBridge.sendTestNotification === "function") {
      window.AndroidBridge.sendTestNotification(kind);
      return;
    }
    const todayIso = getClampedToday();
    const item = SCHEDULE_DATA.find((d) => d.date === todayIso) || SCHEDULE_DATA[0];
    const title = kind === "evening"
      ? `JEETrack Day ${item.dayNum} Check-In`
      : `JEETrack Day ${item.dayNum} Morning Plan (${item.dow})`;
    const body = kind === "evening"
      ? `Log completed chapters & PYQs:\nMaths: ${item.maths}\nPhysics: ${item.physics}\nChem: ${item.chem}`
      : `Today's targets:\nMaths: ${item.maths}\nPhysics: ${item.physics}\nChem: ${item.chem}`;
    if ("Notification" in window && Notification.permission === "granted") {
      try {
        new Notification(title, { body, tag: `jeetrack-${kind}-${item.date}` });
        showToast(isTest ? "Test notification sent." : `${title} sent.`, "success");
        return;
      } catch (_) {}
    }
    showToast(`${title} — M: ${item.maths} | P: ${item.physics}`, "info");
  }

  function computeMetrics() {
    const subjCounts = {
      maths: { Completed: 0, "In Progress": 0, Pending: 0 },
      physics: { Completed: 0, "In Progress": 0, Pending: 0 },
      chem: { Completed: 0, "In Progress": 0, Pending: 0 }
    };
    let doneTargets = 0, totalPyqs = 0;
    const mockSeries = [];
    const activeDays = new Set();
    const notesList = [];

    SCHEDULE_DATA.forEach((d) => {
      const r = getDay(d.date);
      ["maths", "physics", "chem"].forEach((k) => {
        subjCounts[k][r[k]] = (subjCounts[k][r[k]] || 0) + 1;
        if (r[k] === "Completed") doneTargets++;
      });
      totalPyqs += r.pyqs;
      if (r.mock !== "" && !isNaN(Number(r.mock))) {
        mockSeries.push({ dayNum: d.dayNum, date: d.date, score: Number(r.mock) });
      }
      if (r.notes) notesList.push({ dayNum: d.dayNum, date: d.date, week: d.week, notes: r.notes, mock: r.mock });
      if (r.maths === "Completed" || r.physics === "Completed" || r.chem === "Completed" || r.pyqs > 0) {
        activeDays.add(d.date);
      }
    });

    const todayIso = getClampedToday();
    const todayIdx = SCHEDULE_DATA.findIndex((d) => d.date === todayIso);
    let streak = 0;
    for (let i = todayIdx; i >= 0; i--) {
      if (activeDays.has(SCHEDULE_DATA[i].date)) streak++;
      else if (i === todayIdx) continue;
      else break;
    }

    const bySubj = {
      Mathematics: { label: "Mathematics", short: "Maths", color: "var(--accent)", ch: 0, ticks: 0, maxTicks: 0, mastered: 0 },
      Physics: { label: "Physics", short: "Physics", color: "var(--indigo)", ch: 0, ticks: 0, maxTicks: 0, mastered: 0 },
      POC: { label: "Physical Chem (POC)", short: "POC", color: "var(--emerald)", ch: 0, ticks: 0, maxTicks: 0, mastered: 0 },
      IOC: { label: "Inorganic Chem (IOC)", short: "IOC", color: "var(--amber)", ch: 0, ticks: 0, maxTicks: 0, mastered: 0 },
      OC: { label: "Organic Chem (OC)", short: "OC", color: "var(--rose)", ch: 0, ticks: 0, maxTicks: 0, mastered: 0 }
    };
    let mastered = 0, totalTicks = 0;
    SYLLABUS_DATA.forEach((u) => {
      const r = getSyl(u.id);
      const t = (r.theory ? 1 : 0) + (r.pyqs ? 1 : 0) + (r.revision ? 1 : 0);
      const g = bySubj[u.subject];
      g.ch++; g.maxTicks += 3; g.ticks += t; totalTicks += t;
      if (t === 3) { g.mastered++; mastered++; }
    });

    const totalTargets = SCHEDULE_DATA.length * 3;
    const avgMock = mockSeries.length
      ? Math.round(mockSeries.reduce((a, b) => a + b.score, 0) / mockSeries.length)
      : null;

    return {
      subjCounts,
      doneTargets,
      totalTargets,
      schedPct: Math.round((doneTargets / totalTargets) * 100),
      mastered,
      sylPct: Math.round((totalTicks / (SYLLABUS_DATA.length * 3)) * 100),
      totalPyqs,
      streak,
      avgMock,
      mockSeries,
      notesList: notesList.reverse(),
      bySubj,
      todayIdx,
      ...getCountdowns()
    };
  }

  return {
    state, getDay, getOverallStatus, getSyl, init, joinRoom, leaveRoom,
    cycleSubject, toggleSyllabus, saveCheckIn, saveAlarmTimes,
    restoreBackup, triggerNotification, computeMetrics
  };
}

/* -------- TOAST, CONFIRM & CLIPBOARD -------- */
export function showToast(msg, type = "info") {
  let stack = document.getElementById("toast-container");
  if (!stack) {
    stack = document.createElement("div");
    stack.id = "toast-container";
    stack.className = "toast-stack";
    document.body.appendChild(stack);
  }
  const el = document.createElement("div");
  el.className = `toast-item ${type}`;
  el.textContent = msg;
  stack.appendChild(el);
  setTimeout(() => {
    el.style.opacity = "0";
    el.style.transform = "translateY(6px)";
    setTimeout(() => el.remove(), 220);
  }, 3000);
}

export function copyText(text, successMsg = "Copied!") {
  if (navigator.clipboard && window.isSecureContext) {
    navigator.clipboard.writeText(text).then(
      () => showToast(successMsg, "success"),
      () => fallbackCopy(text, successMsg)
    );
  } else {
    fallbackCopy(text, successMsg);
  }
}

function fallbackCopy(text, msg) {
  const ta = document.createElement("textarea");
  ta.value = text;
  ta.style.position = "fixed";
  ta.style.opacity = "0";
  document.body.appendChild(ta);
  ta.select();
  try { document.execCommand("copy"); showToast(msg, "success"); }
  catch (_) { showToast("Copy failed — copy manually.", "warn"); }
  document.body.removeChild(ta);
}

export function deliverFile(filename, content, mime) {
  if (window.AndroidBridge && typeof window.AndroidBridge.shareExportText === "function") {
    window.AndroidBridge.shareExportText(filename, content);
    showToast(`Shared ${filename}`, "success");
    return;
  }
  const blob = new Blob([content], { type: mime });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
  showToast(`Downloaded ${filename}`, "success");
}

/* -------- 118-EVENT .ICS EXPORT -------- */
function escapeICS(value) {
  return String(value).replace(/\\/g, "\\\\").replace(/\r\n|\r|\n/g, "\\n").replace(/([,;])/g, "\\$1");
}
function calDT(iso, hhmm, addMins = 0) {
  const [h, m] = (hhmm || "07:00").split(":").map((v) => parseInt(v, 10) || 0);
  const dt = new Date(`${iso}T${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}:00`);
  dt.setMinutes(dt.getMinutes() + addMins);
  return `${isoLocal(dt).replace(/-/g, "")}T${String(dt.getHours()).padStart(2, "0")}${String(dt.getMinutes()).padStart(2, "0")}00`;
}
export function exportICS(settings) {
  const morning = settings.morningTime || "07:00";
  const evening = settings.eveningTime || "21:30";
  const stamp = new Date().toISOString().replace(/[-:]/g, "").replace(/\.\d{3}Z$/, "Z");
  const lines = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//JEETrack//JEE Main 2027//EN",
    "CALSCALE:GREGORIAN",
    "METHOD:PUBLISH",
    "X-WR-CALNAME:JEETrack 59-Day Study Alerts",
    "X-WR-TIMEZONE:Asia/Kolkata"
  ];
  SCHEDULE_DATA.forEach((d) => {
    const ymd = d.date.replace(/-/g, "");
    const mDesc = `JEETrack Day ${d.dayNum}/59 (${d.week})\nMaths (4.0h): ${d.maths}\nPhysics (3.5h): ${d.physics}\nChemistry (2.5h): ${d.chem}`;
    const eDesc = `End-of-Day Check-In for Day ${d.dayNum}\nMaths: ${d.maths}\nPhysics: ${d.physics}\nChemistry: ${d.chem}`;
    lines.push(
      "BEGIN:VEVENT",
      `UID:jeetrack-m-day${d.dayNum}-${ymd}@jeetrack`,
      `DTSTAMP:${stamp}`,
      `DTSTART:${calDT(d.date, morning)}`,
      `DTEND:${calDT(d.date, morning, 30)}`,
      `SUMMARY:${escapeICS(`JEETrack Day ${d.dayNum}: M · ${d.maths} | P · ${d.physics}`)}`,
      `DESCRIPTION:${escapeICS(mDesc)}`,
      "STATUS:CONFIRMED",
      "BEGIN:VALARM", "TRIGGER:-PT0M", "ACTION:DISPLAY", `DESCRIPTION:${escapeICS(`Day ${d.dayNum} Study Briefing`)}`, "END:VALARM",
      "BEGIN:VALARM", "TRIGGER:-PT15M", "ACTION:DISPLAY", `DESCRIPTION:${escapeICS(`15 min to Day ${d.dayNum} session`)}`, "END:VALARM",
      "END:VEVENT",
      "BEGIN:VEVENT",
      `UID:jeetrack-e-day${d.dayNum}-${ymd}@jeetrack`,
      `DTSTAMP:${stamp}`,
      `DTSTART:${calDT(d.date, evening)}`,
      `DTEND:${calDT(d.date, evening, 20)}`,
      `SUMMARY:${escapeICS(`JEETrack Day ${d.dayNum} Check-In: Mark Chapters & Log PYQs`)}`,
      `DESCRIPTION:${escapeICS(eDesc)}`,
      "STATUS:CONFIRMED",
      "BEGIN:VALARM", "TRIGGER:-PT0M", "ACTION:DISPLAY", `DESCRIPTION:${escapeICS(`Day ${d.dayNum} End-of-Day Check-In`)}`, "END:VALARM",
      "END:VEVENT"
    );
  });
  lines.push("END:VCALENDAR");
  deliverFile("JEETrack_118_Study_Alarms.ics", lines.join("\r\n"), "text/calendar;charset=utf-8");
}

/* -------- PURE OFFLINE SVG CHARTS (sharp at every DPI, theme-aware!) -------- */
export function renderStackedChartSVG(subjCounts) {
  const rows = [
    { label: "Mathematics", key: "maths" },
    { label: "Physics", key: "physics" },
    { label: "Chemistry", key: "chem" }
  ];
  const W = 440, H = 172, maxVal = 59;
  const barX = 104, barW = 286, barH = 22;
  const body = rows.map((r, i) => {
    const y = 18 + i * 48;
    const c = subjCounts[r.key].Completed || 0;
    const p = subjCounts[r.key]["In Progress"] || 0;
    const cW = (c / maxVal) * barW;
    const pW = (p / maxVal) * barW;
    return `
      <text x="0" y="${y + 15}" fill="var(--text)" font-size="12.5" font-weight="650">${r.label}</text>
      <rect x="${barX}" y="${y}" width="${barW}" height="${barH}" rx="6" fill="var(--pending-track)"/>
      ${cW > 0 ? `<rect x="${barX}" y="${y}" width="${cW.toFixed(1)}" height="${barH}" rx="6" fill="var(--emerald)"/>` : ""}
      ${pW > 0 ? `<rect x="${(barX + cW).toFixed(1)}" y="${y}" width="${pW.toFixed(1)}" height="${barH}" rx="4" fill="var(--amber)"/>` : ""}
      <text x="${barX + barW + 10}" y="${y + 15}" fill="var(--text-2)" font-size="12" font-weight="700" style="font-variant-numeric:tabular-nums">${c}/${maxVal}</text>
    `;
  }).join("");
  return `
    <svg class="svg-chart" viewBox="0 0 ${W} ${H}" role="img" aria-label="59-day schedule progress by subject">
      ${body}
      <line x1="${barX}" y1="158" x2="${barX + barW}" y2="158" stroke="var(--border)" stroke-width="1"/>
      <text x="${barX}" y="170" fill="var(--text-3)" font-size="10">0</text>
      <text x="${barX + barW / 2}" y="170" text-anchor="middle" fill="var(--text-3)" font-size="10">30 days</text>
      <text x="${barX + barW}" y="170" text-anchor="end" fill="var(--text-3)" font-size="10">59</text>
    </svg>
    <div class="chart-legend">
      <span><i class="chart-swatch" style="background:var(--emerald)"></i>Completed</span>
      <span><i class="chart-swatch" style="background:var(--amber)"></i>In Progress</span>
      <span><i class="chart-swatch" style="background:var(--pending-track)"></i>Pending</span>
    </div>`;
}

export function renderMockTrendSVG(mockSeries) {
  if (!mockSeries.length) {
    return `<div class="empty-state"><strong>No mock scores logged yet</strong>Record a part-test or full-length score (/300) during End-of-Day Check-In to plot your score trend.</div>`;
  }
  const W = 440, H = 164, padL = 36, padR = 14, padT = 14, padB = 26;
  const cw = W - padL - padR, ch = H - padT - padB;
  const pts = mockSeries.map((pt, i) => {
    const x = mockSeries.length === 1 ? padL + cw / 2 : padL + (i / (mockSeries.length - 1)) * cw;
    const clamped = Math.max(0, Math.min(300, pt.score));
    const y = padT + (1 - clamped / 300) * ch;
    return { ...pt, x, y };
  });
  const grid = [0, 100, 200, 300].map((v) => {
    const y = padT + (1 - v / 300) * ch;
    return `<line x1="${padL}" y1="${y}" x2="${W - padR}" y2="${y}" stroke="var(--border)" stroke-dasharray="${v === 0 ? "" : "3 3"}"/>
            <text x="${padL - 8}" y="${y + 4}" text-anchor="end" fill="var(--text-3)" font-size="10">${v}</text>`;
  }).join("");
  const poly = pts.map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(" ");
  const dots = pts.map((p) => `<circle cx="${p.x.toFixed(1)}" cy="${p.y.toFixed(1)}" r="4.5" fill="var(--accent)" stroke="var(--surface)" stroke-width="2"><title>Day ${p.dayNum}: ${p.score}/300</title></circle>
    <text x="${p.x.toFixed(1)}" y="${H - 8}" text-anchor="middle" fill="var(--text-3)" font-size="10">D${p.dayNum}</text>`).join("");
  return `<svg class="svg-chart" viewBox="0 0 ${W} ${H}" role="img" aria-label="Mock score trend out of 300">
    ${grid}
    ${pts.length > 1 ? `<polyline fill="none" stroke="var(--accent)" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round" points="${poly}"/>` : ""}
    ${dots}
  </svg>`;
}

/* -------- SHARED FOCUS TIMER CONTROLLER -------- */
export function createTimerController(onTick, onDone) {
  let preset = 50, sec = 50 * 60, id = null;
  function format() {
    return `${String(Math.floor(sec / 60)).padStart(2, "0")}:${String(sec % 60).padStart(2, "0")}`;
  }
  function progress() { return 1 - sec / (preset * 60); }
  function emit() { if (onTick) onTick({ formatted: format(), running: Boolean(id), preset, sec, progress: progress() }); }
  return {
    get state() { return { formatted: format(), running: Boolean(id), preset, sec, progress: progress() }; },
    cyclePreset() {
      haptic();
      preset = preset === 50 ? 25 : (preset === 25 ? 15 : 50);
      if (!id) sec = preset * 60;
      emit();
    },
    setPreset(mins) {
      haptic();
      if (id) { clearInterval(id); id = null; }
      preset = mins; sec = mins * 60; emit();
    },
    toggle() {
      haptic();
      if (id) { clearInterval(id); id = null; emit(); return; }
      id = setInterval(() => {
        if (sec > 0) { sec--; emit(); }
        else { clearInterval(id); id = null; emit(); if (onDone) onDone(preset); }
      }, 1000);
      emit();
    },
    reset() {
      haptic();
      if (id) { clearInterval(id); id = null; }
      sec = preset * 60; emit();
    }
  };
}
