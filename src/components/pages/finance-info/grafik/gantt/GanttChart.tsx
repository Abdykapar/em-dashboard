import React, { useEffect, useRef, useState } from "react";
import { Menu, MenuItem } from "@mui/material";
import { Phase, Task } from "../../data";
import { TaskRange, TaskStage, allTasks, cx, fmtShort, phaseTasks, taskStage, today0 } from "../../utils";
import { ChartIcon, ChevronRightIcon } from "../../shared/icons";
import { DAY_W, GanttScale, LABEL_W, Zoom, buildScale } from "./scale";

const MIN_ROWS = 8;

interface Props {
  phases: Phase[];
  dates: Map<Task, TaskRange>;
  selectedId: string | null;
  onSelect: (taskId: string) => void;
}

/** Schedule card: phase picker, day/month zoom and one row per task. */
export default function GanttChart({ phases, dates, selectedId, onSelect }: Props) {
  // default to the first phase that has tasks
  const [phaseId, setPhaseId] = useState<string | null>(() => phases.find((p) => phaseTasks(p).length)?.id ?? null);
  const [zoom, setZoom] = useState<Zoom>("day");
  const [menuAnchor, setMenuAnchor] = useState<HTMLElement | null>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  const phase = phases.find((p) => p.id === phaseId);
  const tasks = (phase ? phaseTasks(phase) : allTasks(phases)).filter((t) => dates.has(t));
  const rows = tasks.map((task) => ({ task, range: dates.get(task)!, stage: taskStage(task, dates.get(task))! }));
  const scale = buildScale(rows.flatMap((r) => [{ start: r.stage.pd, end: r.range.end }]), zoom);

  // keep "today" in view: a few days from the left edge
  useEffect(() => {
    const box = scrollRef.current;
    if (box && scale.timelineWidth) box.scrollLeft = Math.max(0, (scale.todayPct / 100) * scale.timelineWidth - 3 * DAY_W);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [zoom, phaseId]);

  const width = scale.timelineWidth ? LABEL_W + scale.timelineWidth : undefined;
  const columns = scale.timelineWidth ? `${LABEL_W}px ${scale.timelineWidth}px` : `${LABEL_W}px minmax(0, 1fr)`;

  return (
    <div className="card gt-card">
      <div className="gt-title"><ChartIcon /> График</div>

      <div className="gt-controls">
        <button className="gt-phase" onClick={(e) => setMenuAnchor(e.currentTarget)}>
          <span>{phase ? phase.name : "Все фазы"}</span>
          <ChevronRightIcon />
        </button>
        <Menu anchorEl={menuAnchor} open={!!menuAnchor} onClose={() => setMenuAnchor(null)}>
          {[null, ...phases.map((p) => p.id)].map((id) => {
            const p = phases.find((x) => x.id === id);
            return (
              <MenuItem key={id ?? "all"} selected={id === phaseId} onClick={() => { setPhaseId(id); setMenuAnchor(null); }}>
                {p ? `${p.name} — ${p.subtitle}` : "Все фазы"}
              </MenuItem>
            );
          })}
        </Menu>
        <div className="gt-zoom">
          {([["day", "День"], ["month", "Месяц"]] as [Zoom, string][]).map(([z, label]) => (
            <button key={z} className={cx(zoom === z && "active")} onClick={() => setZoom(z)}>{label}</button>
          ))}
        </div>
      </div>

      <div className="gt-scroll" ref={scrollRef}>
        <div className="gt-inner" style={{ width }}>
          <div className="gt-head" style={{ gridTemplateColumns: columns }}>
            <div className="gt-label" />
            <div className="gt-axis">
              {scale.columns.map((c) => (
                <div key={c.key} className={cx("gt-col-label", c.current && "current")} style={{ left: c.left + "%", width: c.width + "%" }}>
                  <span>{c.top}</span>
                  <span>{c.bottom}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="gt-body">
            <GridOverlay scale={scale} />
            {rows.map(({ task, range, stage }) => (
              <div key={task.id} className={cx("gt-row", task.id === selectedId && "selected")} style={{ gridTemplateColumns: columns }} onClick={() => onSelect(task.id)}>
                <div className="gt-label" title={task.name}>{task.name}</div>
                <div className="gt-track">
                  <TaskBars task={task} range={range} stage={stage} scale={scale} />
                </div>
              </div>
            ))}
            {Array.from({ length: Math.max(0, MIN_ROWS - rows.length) }, (_, i) => (
              <div key={"empty" + i} className="gt-row empty" style={{ gridTemplateColumns: columns }}>
                <div className="gt-label">{i === 0 && !rows.length ? <span className="gt-no-tasks">Нет задач с датами</span> : null}</div>
                <div className="gt-track" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

/** Column grid lines and the "today" line, drawn once behind all rows. */
function GridOverlay({ scale }: { scale: GanttScale }) {
  return (
    <div className="gt-overlay" style={{ left: LABEL_W }}>
      {scale.columns.map((c) => (
        <i key={c.key} className="gt-gridline" style={{ left: c.left + "%" }} />
      ))}
      <i className="gt-today" style={{ left: scale.todayPct + "%" }} />
    </div>
  );
}

/**
 * Light band = whole plan (payment → deadline). Top lane: 💰 payment (green) then
 * materials (purple). Bottom lane: the works — blue, red when late, grey before they start.
 */
function TaskBars({ task, range, stage, scale }: { task: Task; range: TaskRange; stage: TaskStage; scale: GanttScale }) {
  const today = today0();
  const elapsed = today <= range.start ? 0 : today >= range.end ? 100 : ((today.getTime() - range.start.getTime()) / (range.end.getTime() - range.start.getTime())) * 100;
  const late = task.status === "delay" || (task.status !== "done" && elapsed - (task.pct || 0) >= 15 && range.start <= today);
  // overdue work keeps growing until today
  const workEnd = late && today > range.end ? today : range.end;
  const workKind = late ? "late" : task.status === "wait" ? "wait" : "work";

  const bar = (kind: string, start: Date, end: Date, title: string) => {
    const { left, width } = scale.box(start, end);
    return <i className={"gt-bar " + kind} style={{ left: left + "%", width: width + "%" }} title={title} />;
  };
  const plan = scale.box(stage.pd, range.end);

  return (
    <>
      <i className="gt-plan" style={{ left: plan.left + "%", width: plan.width + "%" }} />
      {bar(cx("pay", !stage.payOk && "pending"), stage.pd, stage.dv, `Оплата: ${fmtShort(stage.pd)} — ${stage.payOk ? "получено" : "ожидается"}`)}
      {bar(cx("deliv", !stage.delivOk && "pending"), stage.dv, range.start, `Материалы: ${fmtShort(stage.dv)} — ${stage.delivOk ? "доставлены" : "ожидаются"}`)}
      {bar(workKind, range.start, workEnd, `Работы: ${fmtShort(range.start)} – ${fmtShort(range.end)} · ${task.pct || 0}%`)}
    </>
  );
}
