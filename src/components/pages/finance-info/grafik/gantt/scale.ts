import type { CSSProperties } from "react";
import { Task } from "../../data";
import { DAY, TaskRange, today0 } from "../../utils";

export type Zoom = "fit" | "week" | "day";

/** Width of the sticky label column (keep in sync with `.gantt-month-label.sticky` in _grafik.scss). */
export const LABEL_W = 230;

/** Pixels per day for the scrollable zoom levels; "fit" stretches to the card width. */
const PX_PER_DAY: Record<Zoom, number> = { fit: 0, week: 13, day: 30 };

/**
 * Time axis of the chart: whole months from ~10 days before the earliest
 * start (or today) to ~3 weeks after the last deadline.
 */
export function buildScale(ranges: TaskRange[], zoom: Zoom) {
  const today = today0();

  const first = new Date(Math.min(today.getTime(), ...ranges.map((r) => r.start.getTime())));
  first.setDate(first.getDate() - 10);
  const last = new Date(Math.max(...ranges.map((r) => r.end.getTime())));
  last.setDate(last.getDate() + 21);
  const min = new Date(first.getFullYear(), first.getMonth(), 1);
  const max = new Date(last.getFullYear(), last.getMonth() + 1, 0);

  const totalDays = Math.round((max.getTime() - min.getTime()) / DAY) + 1;
  /** position of a date on the axis, in % of the timeline width */
  const pctOf = (d: Date) => ((d.getTime() - min.getTime()) / DAY / totalDays) * 100;
  const pxPerDay = PX_PER_DAY[zoom];

  const months: Date[] = [];
  for (let m = new Date(min); m <= max; m = new Date(m.getFullYear(), m.getMonth() + 1, 1)) months.push(m);

  // weekend shading (Sat+Sun columns) when days are wide enough to see
  const weekendBg: CSSProperties = pxPerDay
    ? {
        backgroundImage: `linear-gradient(90deg,transparent 0,transparent ${5 * pxPerDay}px,rgba(15,23,42,.035) ${5 * pxPerDay}px,rgba(15,23,42,.035) ${7 * pxPerDay}px)`,
        backgroundSize: `${7 * pxPerDay}px 100%`,
        backgroundPosition: `${-((min.getDay() + 6) % 7) * pxPerDay}px 0`,
      }
    : {};

  return {
    today,
    min,
    max,
    totalDays,
    pctOf,
    todayPct: pctOf(today),
    pxPerDay,
    months,
    weekendBg,
    /** grid-template-columns of every row */
    columns: pxPerDay ? `${LABEL_W}px ${totalDays * pxPerDay}px` : `${LABEL_W}px 1fr`,
    /** min-width of the scrollable content (0 = fit) */
    width: pxPerDay ? LABEL_W + totalDays * pxPerDay : 0,
  };
}

export type GanttScale = ReturnType<typeof buildScale>;

/** Earliest start → latest end of the given tasks. */
export function spanOf(tasks: Task[], dates: Map<Task, TaskRange>): TaskRange | null {
  const ranges = tasks.map((t) => dates.get(t)).filter(Boolean) as TaskRange[];
  if (!ranges.length) return null;
  return {
    start: new Date(Math.min(...ranges.map((r) => r.start.getTime()))),
    end: new Date(Math.max(...ranges.map((r) => r.end.getTime()))),
  };
}

/** Left offset and width (in %) of a date span, never thinner than 0.8%. */
export function barBox(scale: GanttScale, start: Date, end: Date) {
  const left = scale.pctOf(start);
  return { left, width: Math.max(0.8, scale.pctOf(end) - left) };
}
