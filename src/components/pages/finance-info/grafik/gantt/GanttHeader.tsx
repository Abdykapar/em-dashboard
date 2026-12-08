import React from "react";
import { MONTHS } from "../../constants";
import { DAY, cx } from "../../utils";
import { GanttScale, Zoom } from "./scale";

const WEEKDAYS = ["вс", "пн", "вт", "ср", "чт", "пт", "сб"];
const SUBSCALE_HEIGHT: Record<Zoom, number> = { fit: 16, week: 20, day: 32 };

interface Props {
  scale: GanttScale;
  zoom: Zoom;
  todayRef: React.Ref<HTMLDivElement>;
}

/** Sticky header: month row + week/day row with the "today" marker. */
export default function GanttHeader({ scale, zoom, todayRef }: Props) {
  const { months, today, pctOf, todayPct, pxPerDay } = scale;
  const subHeight = SUBSCALE_HEIGHT[zoom];

  return (
    <div className="gantt-header" style={{ gridTemplateColumns: scale.columns }}>
      <div className="gantt-header-label">Задача · исполнитель</div>
      <div className="gantt-header-scale">
        <div className="gantt-months">
          {months.map((m) => {
            const current = m.getMonth() === today.getMonth() && m.getFullYear() === today.getFullYear();
            const width = pctOf(new Date(m.getFullYear(), m.getMonth() + 1, 1)) - pctOf(m);
            return (
              <div key={m.getTime()} className={cx("gantt-month", !pxPerDay && "clip")} style={{ left: pctOf(m) + "%", width: width + "%" }}>
                <span className={cx("gantt-month-label", current && "now", !!pxPerDay && "sticky")}>
                  {MONTHS[m.getMonth()]} {m.getFullYear()}
                </span>
              </div>
            );
          })}
        </div>
        <div className="gantt-subscale" style={{ height: subHeight }}>
          {zoom === "week" && <WeekCells scale={scale} />}
          {zoom === "day" && <DayCells scale={scale} />}
          <div ref={todayRef} className="gantt-today-marker" style={{ left: todayPct + "%" }} />
          <div className="gantt-today-tag" style={{ left: todayPct + "%", top: zoom === "fit" ? -1 : subHeight - 1 }}>
            Сегодня
          </div>
        </div>
      </div>
    </div>
  );
}

function WeekCells({ scale }: { scale: GanttScale }) {
  const { min, max, today, totalDays, pctOf } = scale;
  const cells: React.ReactNode[] = [];
  const monday = new Date(min);
  monday.setDate(monday.getDate() - ((monday.getDay() + 6) % 7));

  for (let start = monday; start <= max; start = new Date(start.getTime() + 7 * DAY)) {
    const end = new Date(start.getTime() + 6 * DAY);
    const current = today >= start && today <= end;
    cells.push(
      <div key={start.getTime()} className={cx("gantt-week", current && "current")} style={{ left: pctOf(start) + "%", width: (7 / totalDays) * 100 + "%" }}>
        {start.getDate()}–{end.getDate()}
      </div>,
    );
  }
  return <>{cells}</>;
}

function DayCells({ scale }: { scale: GanttScale }) {
  const { min, max, today, totalDays, pctOf } = scale;
  const cells: React.ReactNode[] = [];

  for (let d = new Date(min); d <= max; d = new Date(d.getFullYear(), d.getMonth(), d.getDate() + 1)) {
    const weekday = d.getDay();
    const weekend = weekday === 0 || weekday === 6;
    const current = +d === +today;
    cells.push(
      <div key={d.getTime()} className={cx("gantt-day", weekend && "weekend", current && "current")} style={{ left: pctOf(d) + "%", width: (1 / totalDays) * 100 + "%" }}>
        <div className="gantt-day-num">{d.getDate()}</div>
        <div className="gantt-day-wd">{WEEKDAYS[weekday]}</div>
      </div>,
    );
  }
  return <>{cells}</>;
}
