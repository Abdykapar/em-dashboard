import { Phase, Task } from "./data";
import { CatKey, FN_CATS, MONTHS_SHORT } from "./constants";

export const DAY = 86400000;

// ── Generic helpers ──

/** Joins truthy class names. */
export const cx = (...names: (string | false | null | undefined)[]) => names.filter(Boolean).join(" ");

/** Translucent version of a colour (works with hex and CSS vars). */
export const tint = (color: string, percent: number) => `color-mix(in srgb, ${color} ${percent}%, transparent)`;

export const sumBy = <T>(list: T[], value: (item: T) => number) => list.reduce((sum, item) => sum + value(item), 0);

export const toIso = (d: Date) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;

export const uid = (prefix: string) => prefix + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);

// ── Formatting ──

export const fmtNum = (v: number) => v.toLocaleString("ru");
export const fmtMln = (v: number) => (v / 1e6).toLocaleString("ru", { maximumFractionDigits: 1 }) + " млн";
export const fmtShort = (d: Date) => d.getDate() + " " + MONTHS_SHORT[d.getMonth()];
/** 01.05.26 */
export const fmtDotted = (d: Date) => d.toLocaleDateString("ru", { day: "2-digit", month: "2-digit", year: "2-digit" });
/** 14:45 10.02.2025 */
export const fmtStamp = (d: Date) => d.toLocaleTimeString("ru", { hour: "2-digit", minute: "2-digit" }) + " " + d.toLocaleDateString("ru");

/** 12 500 000 → "12.5 млн ₸", 8 400 → "8 тыс ₸" */
export const fmtTenge = (v: number) => (v >= 1e6 ? (v / 1e6).toFixed(1) + " млн ₸" : v >= 1e3 ? Math.round(v / 1e3) + " тыс ₸" : v + " ₸");

export const aptWord = (n: number) => (n === 1 ? "квартиру" : n < 5 ? "квартиры" : "квартир");

// ── Dates ──

export function today0() {
  const t = new Date();
  t.setHours(0, 0, 0, 0);
  return t;
}

export const daysBetween = (from: Date, to: Date) => Math.round((to.getTime() - from.getTime()) / DAY);

export const isoToday = () => toIso(new Date());

/** "2026-12-15" → local Date (avoids the UTC shift of new Date(iso)) */
export const parseIso = (s: string) => {
  const [y, m, d] = s.split("-").map(Number);
  return y && m && d ? new Date(y, m - 1, d) : null;
};

// ── Project structure ──

export const phaseTasks = (phase: Phase) => phase.floors.flatMap((f) => f.tasks);
export const allTasks = (phases: Phase[]) => phases.flatMap(phaseTasks);

/** Plain average of task completion, 0–100. */
export const avgPct = (tasks: Task[]) => (tasks.length ? Math.round(sumBy(tasks, (t) => t.pct) / tasks.length) : 0);

function parseRuDate(s?: string) {
  if (!s || s === "—") return null;
  const m = String(s).trim().toLowerCase().match(/(\d+)\s+([а-я]+)/);
  if (!m) return null;
  const mon = MONTHS_SHORT.indexOf(m[2].slice(0, 3));
  if (mon < 0) return null;
  return { d: parseInt(m[1]), m: mon };
}

export interface TaskRange { start: Date; end: Date }

/**
 * Resolves "15 дек"-style deadlines into concrete date ranges.
 * Years are inferred from order; tasks within a floor run as a chain.
 * Tasks created by the wizard already carry real start/end dates.
 */
export function computeTaskDates(phases: Phase[]): Map<Task, TaskRange> {
  const res = new Map<Task, TaskRange>();
  const today = today0();
  let prev: Date | null = null;
  phases.forEach((ph) =>
    ph.floors.forEach((fl) => {
      let floorPrev: Date | null = null;
      fl.tasks.forEach((t) => {
        if (t.start && t.end) {
          res.set(t, { start: t.start, end: t.end });
          prev = t.end;
          floorPrev = t.end;
          return;
        }
        const p = parseRuDate(t.date);
        if (!p) return;
        let y: number;
        if (!prev) {
          y = today.getFullYear();
          if (p.m < today.getMonth() - 3) y++;
        } else {
          y = prev.getFullYear();
          if (new Date(y, p.m, p.d).getTime() < prev.getTime() - 120 * DAY) y++;
        }
        const end = new Date(y, p.m, p.d);
        prev = end;
        let start: Date;
        const ps = parseRuDate(t.dateStart);
        if (ps) {
          start = new Date(end.getFullYear(), ps.m, ps.d);
          if (start > end) start = new Date(end.getFullYear() - 1, ps.m, ps.d);
        } else if (floorPrev && floorPrev < end) start = new Date(floorPrev);
        else {
          const dur = Math.min(45, Math.max(10, Math.round(((t.plan || 5e6) / 1e6) * 2.2)));
          start = new Date(end.getTime() - dur * DAY);
        }
        if (start >= end) start = new Date(end.getTime() - 7 * DAY);
        res.set(t, { start, end });
        floorPrev = end;
      });
    }),
  );
  return res;
}

/**
 * Money → materials → works chain of a task: payment 14 days and delivery 5 days before the start.
 * `paid` / `delivered` set on the task win over the date-based guess.
 */
export function taskStage(t: Task, d: TaskRange | undefined) {
  if (!d) return null;
  const today = today0();
  const pd = new Date(d.start.getTime() - 14 * DAY);
  const dv = new Date(d.start.getTime() - 5 * DAY);
  const started = isStarted(t);
  const payOk = t.paid ?? (started || (pd <= today && t.status !== "wait" && t.status !== "delay"));
  const delivOk = t.delivered ?? (started || (dv <= today && payOk && t.status !== "delay"));
  return { pd, dv, payOk, delivOk, payLate: !payOk && pd < today, delivLate: !delivOk && dv < today };
}
export type TaskStage = NonNullable<ReturnType<typeof taskStage>>;

export const isStarted = (t: Task) => (t.pct || 0) > 0 || t.status === "done" || t.status === "prog";

/** Task with its place in the structure. */
export function findTask(phases: Phase[], taskId: string | null) {
  if (!taskId) return null;
  for (const phase of phases)
    for (const floor of phase.floors) {
      const task = floor.tasks.find((t) => t.id === taskId);
      if (task) return { task, phase, floor };
    }
  return null;
}

/** Duration-weighted progress */
export function weightedProgress(tasks: Task[], dates: Map<Task, TaskRange>) {
  let w = 0, s = 0;
  tasks.forEach((t) => {
    const d = dates.get(t);
    const l = d ? Math.max(1, (d.end.getTime() - d.start.getTime()) / DAY) : 7;
    w += l;
    s += l * (t.pct || 0);
  });
  return w ? Math.round(s / w) : 0;
}

// ── Finance ──

type CatMap = Record<CatKey, number>;

/** Typical category split per phase, used where tasks don't carry their own. */
const FN_RATIO: Record<string, CatMap> = {
  ph1: { p: 0.25, m: 0.15, t: 0.45, o: 0.15 },
  ph2: { p: 0.3, m: 0.45, t: 0.15, o: 0.1 },
  ph3: { p: 0.35, m: 0.45, t: 0.05, o: 0.15 },
  ph4: { p: 0.3, m: 0.2, t: 0.1, o: 0.4 },
};

export interface PhaseFinance { ph: Phase; plan: number; fact: number; cat: CatMap; cf: CatMap }

export function financeData(phases: Phase[]): PhaseFinance[] {
  return phases.map((ph) => {
    const tasks = phaseTasks(ph);
    const tPlan = sumBy(tasks, (t) => t.plan || 0);
    const fact = sumBy(tasks, (t) => t.fact || 0);
    const plan = Math.max((ph.budget || 0) * 1e6, tPlan);
    const base = FN_RATIO[ph.id] || { p: 0.3, m: 0.4, t: 0.15, o: 0.15 };
    const cat: CatMap = { p: 0, m: 0, t: 0, o: 0 };
    const cf: CatMap = { p: 0, m: 0, t: 0, o: 0 };
    const rest = Math.max(plan - tPlan, 0);
    tasks.forEach((t) => {
      // tasks from the wizard carry their own category split; otherwise use the phase's typical one
      const sum = t.cat ? t.cat.p + t.cat.m + t.cat.t + t.cat.o : 0;
      const r: CatMap = sum ? { p: t.cat!.p / sum, m: t.cat!.m / sum, t: t.cat!.t / sum, o: t.cat!.o / sum } : base;
      FN_CATS.forEach((c) => {
        cat[c.k] += (t.plan || 0) * r[c.k];
        cf[c.k] += (t.fact || 0) * r[c.k];
      });
    });
    FN_CATS.forEach((c) => (cat[c.k] += rest * base[c.k]));
    return { ph, plan, fact, cat, cf };
  });
}
