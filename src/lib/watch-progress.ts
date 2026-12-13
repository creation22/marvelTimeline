const STORAGE_KEY = "marvelworld.watched.v1";

export type WatchedMap = Record<string, true>;

const EMPTY: WatchedMap = Object.freeze({}) as WatchedMap;

function canUseStorage() {
  // Reading window.localStorage itself throws when the browser blocks site data.
  try {
    return typeof window !== "undefined" && typeof window.localStorage !== "undefined";
  } catch {
    return false;
  }
}

function parseWatched(raw: string | null): WatchedMap {
  if (!raw) return EMPTY;
  try {
    const parsed = JSON.parse(raw) as unknown;
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) return EMPTY;
    const out: WatchedMap = {};
    for (const [slug, value] of Object.entries(parsed as Record<string, unknown>)) {
      if (value === true || value === 1 || value === "true") out[slug] = true;
    }
    return out;
  } catch {
    return EMPTY;
  }
}

function readRaw(): string | null {
  if (!canUseStorage()) return null;
  try {
    return window.localStorage.getItem(STORAGE_KEY);
  } catch {
    return null;
  }
}

export function loadWatched(): WatchedMap {
  return parseWatched(readRaw());
}

/* ------------------------------------------------------------------ */
/* External store for useSyncExternalStore                             */
/* ------------------------------------------------------------------ */

const listeners = new Set<() => void>();
/** In-memory copy, so ticks still work when storage is blocked (private mode / quota). */
let memory: WatchedMap | null = null;
let cachedRaw: string | null | undefined;
let cachedMap: WatchedMap = EMPTY;

function emit() {
  for (const l of listeners) l();
}

/** Stable snapshot: re-parse only when the stored string changes. */
export function getWatchedSnapshot(): WatchedMap {
  if (memory) return memory;
  const raw = readRaw();
  if (raw !== cachedRaw) {
    cachedRaw = raw;
    cachedMap = parseWatched(raw);
  }
  return cachedMap;
}

export function getWatchedServerSnapshot(): WatchedMap {
  return EMPTY;
}

/** Subscribe to changes from this tab and from other tabs (storage event). */
export function subscribeWatched(listener: () => void) {
  listeners.add(listener);
  const onStorage = (e: StorageEvent) => {
    if (e.key === null || e.key === STORAGE_KEY) {
      memory = null;
      listener();
    }
  };
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", onStorage);
  };
}

export function saveWatched(map: WatchedMap) {
  memory = null;
  if (canUseStorage()) {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(map));
    } catch {
      // Quota / private mode — keep it in memory so the session still works
      memory = map;
    }
  } else {
    memory = map;
  }
  emit();
}

export function toggleWatched(slug: string) {
  saveWatched(toggleWatchedSlug(getWatchedSnapshot(), slug));
}

export function toggleWatchedSlug(map: WatchedMap, slug: string): WatchedMap {
  const next = { ...map };
  if (next[slug]) delete next[slug];
  else next[slug] = true;
  return next;
}

export function countWatched(map: WatchedMap) {
  return Object.keys(map).length;
}
