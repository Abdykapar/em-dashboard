import { MONTHS } from "../../constants";
import { DAY, today0 } from "../../utils";

export type Zoom = "day" | "month";

/** Width of the task-name column, px. */
export const LABEL_W = 200;
/** Width of one day in the "День" view, px. */
export const DAY_W = 40;

export interface Column {
  key: number;
  /** left offset and width in % of the timeline */
  left: number;
  width: number;
  top: string; // "Сен"
  bottom: string; // "6" or "2026"
  current: boolean;
}

const monthShort = (d: Date) => MONTHS[d.getMonth()].slice(0, 3);

/**
 * Time axis of the chart. "day": a column per day, a few days of padding around
 * the data, horizontally scrollable. "month": whole months stretched to the card width.
 */
export function buildScale(spans: { start: Date; end: Date }[], zoom: Zoom) {
  const today = today0();
  const first = Math.min(today.getTime(), ...spans.map((s) => s.start.getTime()));
  const last = Math.max(today.getTime(), ...spans.map((s) => s.end.getTime()));

  let min: Date, max: Date;
  if (zoom === "day") {
    min = new Date(first - 3 * DAY);
    max = new Date(last + 7 * DAY);
  } else {
    const a = new Date(first), b = new Date(last);
    min = new Date(a.getFullYear(), a.getMonth(), 1);
    max = new Date(b.getFullYear(), b.getMonth() + 1, 0);
  }
  min.setHours(0, 0, 0, 0);
  max.setHours(0, 0, 0, 0);

  const totalDays = Math.round((max.getTime() - min.getTime()) / DAY) + 1;
  /** position of a date in % of the timeline width */
  const pctOf = (d: Date) => ((d.getTime() - min.getTime()) / DAY / totalDays) * 100;
  /** left/width (%) of a date span; never thinner than half a day */
  const box = (start: Date, end: Date) => {
    const left = pctOf(start);
    return { left, width: Math.max(pctOf(end) - left, 50 / totalDays) };
  };

  const columns: Column[] = [];
  if (zoom === "day") {
    for (let d = new Date(min); d <= max; d = new Date(d.getFullYear(), d.getMonth(), d.getDate() + 1)) {
      columns.push({ key: d.getTime(), left: pctOf(d), width: 100 / totalDays, top: monthShort(d), bottom: String(d.getDate()), current: +d === +today });
    }
  } else {
    for (let m = new Date(min); m <= max; m = new Date(m.getFullYear(), m.getMonth() + 1, 1)) {
      const next = new Date(m.getFullYear(), m.getMonth() + 1, 1);
      const current = m.getMonth() === today.getMonth() && m.getFullYear() === today.getFullYear();
      columns.push({ key: m.getTime(), left: pctOf(m), width: pctOf(next) - pctOf(m), top: monthShort(m), bottom: String(m.getFullYear()), current });
    }
  }

  return {
    today,
    columns,
    pctOf,
    box,
    todayPct: pctOf(today) + (zoom === "day" ? 50 / totalDays : 0), // middle of today's column
    /** fixed width of the timeline in px ("day"), or 0 to stretch ("month") */
    timelineWidth: zoom === "day" ? totalDays * DAY_W : 0,
  };
}

export type GanttScale = ReturnType<typeof buildScale>;
