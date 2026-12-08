// Persistence: Capacitor Preferences on device, localStorage in the browser.
import { Preferences } from "@capacitor/preferences";
import { Capacitor } from "@capacitor/core";
import type { SetRecord } from "./metrics";

const KEY_SETS = "ufl.sets.v1";
const KEY_MAX = "ufl.max.v1";
const KEY_EX = "ufl.exercises.v1";

export const DEFAULT_EXERCISES = [
  // Isometric
  "Isometric Row",
  "Isometric Deadlift Pull",
  "Isometric Curl",
  "Isometric Chest Press (strap)",
  "Isometric Overhead Press (strap)",
  "Isometric Squat (strap)",
  // Self-resisted (isokinetic)
  "SR Row",
  "SR One-Arm Row",
  "SR Rotating Pull-up / Chin-up",
  "SR One-Arm Lat Pulldown",
  "SR Military Press",
  "SR Chest Press",
  "SR One-Arm Chest Press",
  "SR Curl / Pushdown",
];

/** Gym Log variation for an exercise name. */
export function variationFor(name: string): "iso" | "self-resisted" {
  return /^SR\b|self.?resisted/i.test(name) ? "self-resisted" : "iso";
}

async function get<T>(key: string, fallback: T): Promise<T> {
  try {
    const raw = Capacitor.isNativePlatform()
      ? (await Preferences.get({ key })).value
      : localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch { return fallback; }
}

async function set(key: string, value: unknown) {
  const raw = JSON.stringify(value);
  if (Capacitor.isNativePlatform()) await Preferences.set({ key, value: raw });
  else localStorage.setItem(key, raw);
}

export type MaxMap = Record<string, { kg: number; at: number }>; // key = exercise|side

// The set list on disk holds only the summary of each set. The force curve (10 Hz samples, by far
// the bulk of the data) lives under its own key per set and is read on demand, so saving a set or
// opening the app no longer parses and re-serialises every curve ever recorded on the main thread.
const sampleKey = (id: string) => `ufl.ss.${id}`;
const sampleCache = new Map<string, SetRecord["samples"]>();
async function remove(key: string) { if (Capacitor.isNativePlatform()) await Preferences.remove({ key }); else localStorage.removeItem(key); }
function strip(rec: SetRecord): SetRecord { const { samples, ...rest } = rec; return rest as SetRecord; }

async function loadIndex(key: string): Promise<SetRecord[]> {
  const all = await get<SetRecord[]>(key, []);
  // one-time migration of sets that still carry their samples inline
  if (all.some((s) => s.samples)) {
    for (const s of all) if (s.samples) { await set(sampleKey(s.id), s.samples); sampleCache.set(s.id, s.samples); delete s.samples; }
    await set(key, all);
  }
  return all;
}

export const store = {
  async sets(): Promise<SetRecord[]> { return loadIndex(KEY_SETS); },
  /** Force curve of a set (empty if it was never stored). */
  async samples(id: string): Promise<NonNullable<SetRecord["samples"]>> {
    const c = sampleCache.get(id); if (c) return c;
    const s = await get<NonNullable<SetRecord["samples"]>>(sampleKey(id), []);
    sampleCache.set(id, s); return s;
  },
  async saveSet(rec: SetRecord) {
    if (rec.samples) { await set(sampleKey(rec.id), rec.samples); sampleCache.set(rec.id, rec.samples); }
    const all = await this.sets();
    all.push(strip(rec));
    // keep the list bounded: last 500 sets
    const keep = all.slice(-500);
    for (const old of all.slice(0, all.length - keep.length)) { await remove(sampleKey(old.id)); sampleCache.delete(old.id); }
    await set(KEY_SETS, keep);
  },
  async updateSet(rec: SetRecord) {
    const all = await this.sets();
    const i = all.findIndex((s) => s.id === rec.id);
    if (i >= 0) all[i] = strip(rec); else all.push(strip(rec));
    await set(KEY_SETS, all);
  },
  async deleteSet(id: string) {
    const all = await this.sets();
    await set(KEY_SETS, all.filter((s) => s.id !== id));
    await remove(sampleKey(id)); sampleCache.delete(id);
  },
  async maxes(): Promise<MaxMap> { return get<MaxMap>(KEY_MAX, {}); },
  async setMax(key: string, kg: number) {
    const m = await this.maxes();
    m[key] = { kg, at: Date.now() };
    await set(KEY_MAX, m);
  },
  async deleteMax(key: string) {
    const m = await this.maxes();
    delete m[key];
    await set(KEY_MAX, m);
  },
  async exercises(): Promise<string[]> { return get<string[]>(KEY_EX, DEFAULT_EXERCISES); },
  /** Rename an exercise in every stored set and max (and the local list). */
  async renameExercise(oldName: string, newName: string) {
    const all = await this.sets();
    for (const r of all) if (r.exercise === oldName) r.exercise = newName;
    await set(KEY_SETS, all);
    const m = await this.maxes(); const out: MaxMap = {};
    for (const [k, v] of Object.entries(m)) { const [ex, ...rest] = k.split("|"); const nk = [ex === oldName ? newName : ex, ...rest].join("|"); if (!out[nk] || out[nk].kg < v.kg) out[nk] = v; }
    await set(KEY_MAX, out);
    const list = await this.exercises();
    if (list.includes(oldName)) { const nl = list.map((e) => (e === oldName ? newName : e)); await set(KEY_EX, [...new Set(nl)]); }
  },
  async saveExercises(list: string[]) { await set(KEY_EX, list); },
  /** Rename (or, with newName empty, clear) a location in every set and max. */
  async renameLocation(oldName: string, newName: string) {
    const all = await this.sets();
    if (all.some((r) => r.location === oldName)) { for (const r of all) if (r.location === oldName) r.location = newName || undefined; await set(KEY_SETS, all); }
    const m = await this.maxes(); const out: MaxMap = {}; let changed = false;
    for (const [k, v] of Object.entries(m)) {
      const parts = k.split("|"); const i = parts.findIndex((x) => x === `@${oldName}`);
      if (i >= 0) { changed = true; if (newName) parts[i] = `@${newName}`; else parts.splice(i, 1); }
      const nk = parts.join("|"); if (!out[nk] || out[nk].kg < v.kg) out[nk] = v;
    }
    if (changed) await set(KEY_MAX, out);
  },
};
