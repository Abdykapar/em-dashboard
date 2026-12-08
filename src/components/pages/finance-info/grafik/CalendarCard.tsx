import React, { useState } from "react";
import { Task } from "../data";
import { MONTHS, MONTHS_SHORT, TASK_STATUS } from "../constants";
import { TaskRange, cx, today0 } from "../utils";
import { Dot } from "../shared/ui";

const WEEKDAYS = ["Пн", "Вт", "Ср", "Чт", "Пт", "Сб", "Вс"];

/** Month grid with task deadlines and the list of this month's events. */
export default function CalendarCard({ tasks, dates }: { tasks: Task[]; dates: Map<Task, TaskRange> }) {
  const today = today0();
  const [view, setView] = useState({ month: today.getMonth(), year: today.getFullYear() });
  const { month, year } = view;

  const shiftMonth = (dir: number) =>
    setView(({ month: m, year: y }) => {
      const next = m + dir;
      return next > 11 ? { month: 0, year: y + 1 } : next < 0 ? { month: 11, year: y - 1 } : { month: next, year: y };
    });

  // deadlines grouped by day of the visible month
  const deadlines: Record<number, Task[]> = {};
  tasks.forEach((t) => {
    const end = dates.get(t)?.end;
    if (end && end.getFullYear() === year && end.getMonth() === month) (deadlines[end.getDate()] ||= []).push(t);
  });
  const events = Object.keys(deadlines)
    .map(Number)
    .sort((a, b) => a - b)
    .flatMap((day) => deadlines[day].map((task) => ({ task, day })));

  // grid starts on Monday; pad with the previous/next month's days
  const firstWeekday = new Date(year, month, 1).getDay();
  const leading = firstWeekday === 0 ? 6 : firstWeekday - 1;
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const prevMonthDays = new Date(year, month, 0).getDate();
  const trailing = 7 - ((leading + daysInMonth) % 7);
  const isToday = (d: number) => today.getDate() === d && today.getMonth() === month && today.getFullYear() === year;

  return (
    <div className="card cal-card">
      <div className="cal-title">{MONTHS[month]} {year}</div>
      <div className="cal-nav">
        <button className="cal-btn" onClick={() => shiftMonth(-1)}>‹</button>
        <span className="cal-month">{MONTHS[month]}</span>
        <button className="cal-btn" onClick={() => shiftMonth(1)}>›</button>
      </div>
      <div className="cal-days-head">
        {WEEKDAYS.map((d, i) => (
          <div key={d} className={cx("cal-day-name", i > 4 && "we")}>{d}</div>
        ))}
      </div>
      <div className="cal-grid">
        {Array.from({ length: leading }, (_, i) => (
          <div key={"p" + i} className="cal-cell other-month">{prevMonthDays - leading + i + 1}</div>
        ))}
        {Array.from({ length: daysInMonth }, (_, i) => {
          const day = i + 1;
          const dayTasks = deadlines[day];
          const hasDelay = dayTasks?.some((t) => t.status === "delay");
          return (
            <div
              key={day}
              className={cx("cal-cell", isToday(day) && "today", dayTasks && "has-event", hasDelay && "deadline")}
              title={dayTasks?.map((t) => t.name).join(", ")}
            >
              {day}
            </div>
          );
        })}
        {trailing < 7 && Array.from({ length: trailing }, (_, i) => <div key={"n" + i} className="cal-cell other-month">{i + 1}</div>)}
      </div>

      <div className="cal-events">
        <div className="cal-events-title">События месяца</div>
        <div className="cal-event-list">
          {events.length === 0 && <div className="cal-empty">Нет событий в этом месяце</div>}
          {events.map(({ task, day }, i) => (
            <div key={i} className="cal-event">
              <Dot color={TASK_STATUS[task.status].dot} size={7} />
              <span className="cal-event-name">{task.name}</span>
              <span className={cx("cal-event-date", task.status === "delay" && "late")}>
                {day} {MONTHS_SHORT[month]}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
