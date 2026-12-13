import { DEFAULT_SETTINGS, parseSettings, type PlannerSettings } from "@/lib/planner";

const STORAGE_KEY = "marvelworld.planner.v1";

const listeners = new Set<() => void>();
/** In-memory copy, so the planner still works when storage is blocked (private mode / quota). */
let memory: PlannerSettings | null = null;
let cachedRaw: string | null = null;
let cached: PlannerSettings = DEFAULT_SETTINGS;

function readRaw(): string | null {
  try {
    return window.localStorage.getItem(STORAGE_KEY);
  } catch {
    return null;
  }
}

/** Stable snapshot: re-parse only when the stored string changes. */
export function getSettings(): PlannerSettings {
  if (memory) return memory;
  const raw = readRaw();
  if (raw !== cachedRaw) {
    cachedRaw = raw;
    cached = parseSettings(raw);
  }
  return cached;
}

export const getServerSettings = () => DEFAULT_SETTINGS;

export function updateSettings(change: Partial<PlannerSettings>) {
  const next = { ...getSettings(), ...change };
  memory = null;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  } catch {
    memory = next;
  }
  for (const listener of listeners) listener();
}

/** Changes from this tab and from other tabs (storage event). */
export function subscribeSettings(listener: () => void) {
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
