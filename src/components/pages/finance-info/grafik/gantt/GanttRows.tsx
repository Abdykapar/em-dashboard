import React from "react";
import { Floor, Phase, Task } from "../../data";
import { TASK_STATUS } from "../../constants";
import { StageOverride, TaskRange, cx, daysBetween, fmtShort, phaseTasks, taskStage, tint, weightedProgress } from "../../utils";
import { Avatar } from "../../shared/ui";
import { GanttScale, barBox, spanOf } from "./scale";

export type StageKind = "pay" | "deliv";

interface RowBase {
  scale: GanttScale;
  dates: Map<Task, TaskRange>;
}

/** Sticky left column of a row. */
function LabelCell({ alt, children }: { alt?: boolean; children: React.ReactNode }) {
  return <div className={cx("gantt-label", alt && "alt")}>{children}</div>;
}

/** Timeline cell: month grid lines, weekend shading and the today line under the bars. */
function Track({ scale, height, todayAlpha, children }: { scale: GanttScale; height: number; todayAlpha: number; children?: React.ReactNode }) {
  return (
    <div className="gantt-track" style={scale.weekendBg}>
      {scale.months.slice(1).map((m) => (
        <div key={m.getTime()} className="gantt-gridline" style={{ left: scale.pctOf(m) + "%", height }} />
      ))}
      <div className="gantt-today-line" style={{ left: scale.todayPct + "%", height, background: `rgb(220 38 38 / ${todayAlpha})` }} />
      {children}
    </div>
  );
}

/** Summary bar with a progress fill and a % label. */
function SummaryBar({ kind, color, progress, box, title, style }: {
  kind: "phase" | "floor";
  color: string;
  progress: number;
  box: { left: number; width: number };
  title?: string;
  style?: React.CSSProperties;
}) {
  return (
    <div className={"gantt-bar " + kind} title={title} style={{ left: box.left + "%", width: box.width + "%", ...style }}>
      <div className="gantt-bar-fill" style={{ width: progress + "%", background: color }} />
      <span className="gantt-bar-label" style={{ color: progress >= 14 ? "#fff" : color }}>{progress}%</span>
    </div>
  );
}

export function PhaseRow({ phase, scale, dates, open, onToggle }: RowBase & { phase: Phase; open: boolean; onToggle: () => void }) {
  const tasks = phaseTasks(phase);
  const progress = weightedProgress(tasks, dates);
  const span = spanOf(tasks, dates);

  return (
    <div className="gantt-row phase" style={{ gridTemplateColumns: scale.columns, background: tint(phase.color, 5) }} onClick={onToggle}>
      <LabelCell alt>
        <span className="gantt-caret" style={{ color: phase.color }}>{open ? "▾" : "▸"}</span>
        <span className="gantt-phase-swatch" style={{ background: phase.color }} />
        <span className="gantt-phase-name">{phase.name} — {phase.subtitle}</span>
        <span className="gantt-phase-pct" style={{ color: phase.color }}>{tasks.length ? progress + "%" : ""}</span>
      </LabelCell>
      <Track scale={scale} height={38} todayAlpha={0.35}>
        {span ? (
          <SummaryBar
            kind="phase"
            color={phase.color}
            progress={progress}
            box={barBox(scale, span.start, span.end)}
            title={`${phase.name}: ${fmtShort(span.start)} – ${fmtShort(span.end)} · ${progress}%`}
            style={{ background: tint(phase.color, 15), borderColor: phase.color }}
          />
        ) : (
          <div className="gantt-no-tasks">Нет задач — добавьте этажи и задачи</div>
        )}
      </Track>
    </div>
  );
}

export function FloorRow({ phase, floor, scale, dates, open, onToggle }: RowBase & { phase: Phase; floor: Floor; open: boolean; onToggle: () => void }) {
  const span = spanOf(floor.tasks, dates);
  const progress = weightedProgress(floor.tasks, dates);

  return (
    <div className="gantt-row floor" style={{ gridTemplateColumns: scale.columns }} onClick={onToggle}>
      <LabelCell>
        <span className="gantt-indent" />
        <span className="gantt-caret small">{open ? "▾" : "▸"}</span>
        <span className="gantt-floor-icon">{floor.icon || "🏢"}</span>
        <span className="gantt-floor-name">{floor.name}</span>
      </LabelCell>
      <Track scale={scale} height={30} todayAlpha={0.25}>
        {span && (
          <SummaryBar kind="floor" color={phase.color} progress={progress} box={barBox(scale, span.start, span.end)} style={{ background: tint(phase.color, 13) }} />
        )}
      </Track>
    </div>
  );
}

export function TaskRow({ task, scale, dates, override, onToggleStage }: RowBase & {
  task: Task;
  override?: StageOverride;
  onToggleStage: (kind: StageKind) => void;
}) {
  const range = dates.get(task);

  return (
    <div className="gantt-row" style={{ gridTemplateColumns: scale.columns }}>
      <LabelCell>
        <span className="gantt-indent wide" />
        {task.assignee && <Avatar initials={task.assignee} color={task.assigneeColor || "var(--muted2)"} title={task.assigneeName} />}
        <div className="gantt-task-name" title={task.name}>{task.name}</div>
      </LabelCell>
      <Track scale={scale} height={38} todayAlpha={0.35}>
        {range && (
          <>
            <TaskBar task={task} range={range} scale={scale} />
            <TaskStages task={task} range={range} scale={scale} override={override} onToggle={onToggleStage} />
          </>
        )}
      </Track>
    </div>
  );
}

function TaskBar({ task, range, scale }: { task: Task; range: TaskRange; scale: GanttScale }) {
  const status = TASK_STATUS[task.status] || TASK_STATUS.wait;
  const pct = task.pct || 0;
  const { today } = scale;
  const box = barBox(scale, range.start, range.end);

  // behind schedule: actual progress trails the time-elapsed share by 15+ points
  const expected =
    today <= range.start ? 0 : today >= range.end ? 100 : Math.round(((today.getTime() - range.start.getTime()) / (range.end.getTime() - range.start.getTime())) * 100);
  const behind = task.status !== "done" && expected - pct >= 15 && range.start <= today;
  const bad = task.status === "delay" || behind;
  const fill = bad ? "repeating-linear-gradient(45deg,var(--red),var(--red) 5px,var(--red-2) 5px,var(--red-2) 10px)" : status.bar;

  const tooltip = [
    `Работы: ${task.name}`,
    `${fmtShort(range.start)} – ${fmtShort(range.end)} (${daysBetween(range.start, range.end)} дн.)`,
    `Готовность: ${pct}% · ${status.title}`,
    task.assigneeName && "Исполнитель: " + task.assigneeName,
    task.plan && "Бюджет: " + (task.plan / 1e6).toFixed(1) + " млн ₸",
  ]
    .filter(Boolean)
    .join("\n");

  return (
    <div className="gantt-bar task" title={tooltip} style={{ left: box.left + "%", width: box.width + "%", background: status.barBg, borderColor: status.bar }}>
      <div className="gantt-bar-fill" style={{ width: pct + "%", background: fill, opacity: bad ? 0.9 : 0.92 }} />
      {pct > 0 && box.width > 3 && (
        <span className={cx("gantt-bar-label", pct >= 22 && "inverse")} style={{ color: pct >= 22 ? "#fff" : status.bar }}>
          {pct}%
        </span>
      )}
    </div>
  );
}

/** 💰 payment and 🚚 delivery milestones before the task starts, joined by a dashed line. */
function TaskStages({ task, range, scale, override, onToggle }: {
  task: Task;
  range: TaskRange;
  scale: GanttScale;
  override?: StageOverride;
  onToggle: (kind: StageKind) => void;
}) {
  const stage = taskStage(task, range, override);
  if (!stage) return null;
  const payLeft = scale.pctOf(stage.pd);

  return (
    <>
      <div
        className="gantt-stage-link"
        style={{ left: payLeft + "%", width: Math.max(scale.pctOf(range.start) - payLeft, 0) + "%", borderTopColor: stage.delivOk ? "var(--green-soft)" : "rgb(217 119 6 / .45)" }}
      />
      <StageMarker
        left={payLeft}
        icon="💰"
        label="Бухгалтер выдаёт деньги"
        date={stage.pd}
        extra={" · " + (stage.amt / 1e6).toFixed(1) + " млн ₸"}
        done={stage.payOk}
        late={stage.payLate}
        lateText="выдано"
        onClick={() => onToggle("pay")}
      />
      <StageMarker
        left={scale.pctOf(stage.dv)}
        icon="🚚"
        label="Снабженец привозит товар"
        date={stage.dv}
        done={stage.delivOk}
        late={stage.delivLate}
        lateText="привезено"
        onClick={() => onToggle("deliv")}
      />
    </>
  );
}

function StageMarker({ left, icon, label, date, extra = "", done, late, lateText, onClick }: {
  left: number;
  icon: string;
  label: string;
  date: Date;
  extra?: string;
  done: boolean;
  late: boolean;
  lateText: string;
  onClick: () => void;
}) {
  const color = done ? "var(--green)" : late ? "var(--red)" : "var(--orange)";
  const state = done ? "✓ Выполнено" : late ? "⚠ Просрочено — ещё не " + lateText : "Ожидается";

  return (
    <div
      className={cx("gantt-stage", done && "done")}
      style={{ left: left + "%", borderColor: color }}
      title={`${label}: ${fmtShort(date)}${extra}\n${state}\n(клик — отметить / отменить)`}
      onClick={(e) => {
        e.stopPropagation();
        onClick();
      }}
    >
      {icon}
      {done && <span className="gantt-stage-check">✓</span>}
    </div>
  );
}
