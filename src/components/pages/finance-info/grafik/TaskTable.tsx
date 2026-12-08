import React from "react";
import { Floor, Phase, Task, TaskStatus } from "../data";
import { TASK_STATUS } from "../constants";
import { cx } from "../utils";
import { OpenDialog } from "../forms/FinanceDialogs";
import { Avatar, CardHeader, EmptyState, ProgressBar } from "../shared/ui";
import { StructureSelection, TableFilter } from "./useStructureSelection";

interface Row { task: Task; phase: Phase; floor: Floor }

const rowsOf = (phase: Phase, floors = phase.floors): Row[] =>
  floors.flatMap((floor) => floor.tasks.map((task) => ({ task, phase, floor })));

/** Rows + heading for the current tree selection (falls back to all tasks). */
function tableView(phases: Phase[], filter: TableFilter | null) {
  const phase = filter ? phases.find((p) => p.id === filter.phaseId) : undefined;
  const floor = phase && filter?.floorId ? phase.floors.find((f) => f.id === filter.floorId) : undefined;
  const phaseTitle = phase && `${phase.name} — ${phase.subtitle}`;

  if (phase && floor) return { phase, floor, rows: rowsOf(phase, [floor]), title: floor.name, sub: phaseTitle };
  if (phase) {
    const rows = rowsOf(phase);
    return { phase, floor, rows, title: phaseTitle, sub: `${phase.floors.length} этажей · ${rows.length} задач` };
  }
  const rows = phases.flatMap((p) => rowsOf(p));
  return { phase, floor, rows, title: "Все задачи", sub: `${rows.length} задач · все этажи и фазы` };
}

function StatusBadge({ status }: { status: TaskStatus }) {
  const cfg = TASK_STATUS[status];
  return (
    <span className={"status-dot tone-" + cfg.tone}>
      {status === "wait" ? "—" : "●"} {cfg.title}
    </span>
  );
}

export default function TaskTable({ phases, selection, openDialog }: { phases: Phase[]; selection: StructureSelection; openDialog: OpenDialog }) {
  const { phase, floor, rows, title, sub } = tableView(phases, selection.filter);

  return (
    <div className="card">
      <CardHeader title={title} sub={sub}>
        {phase && <button className="btn-sm btn-xs" onClick={selection.reset}>✕ Сброс</button>}
        <button className="btn-sm btn-primary" onClick={() => openDialog({ kind: "task", phaseId: phase?.id, floorId: floor?.id })}>
          + Добавить
        </button>
      </CardHeader>

      <div className="table-scroll">
        <table className="supply-table">
          <thead>
            <tr><th>Задача</th><th>Снабженец</th><th>Прогресс</th><th>Срок</th><th>Статус</th></tr>
          </thead>
          <tbody>
            {rows.map(({ task, phase: rowPhase, floor: rowFloor }, i) => {
              const color = TASK_STATUS[task.status].color;
              return (
                <tr key={i}>
                  <td className="s-name">
                    {task.name}
                    {!floor && (
                      <span className="floor-tag" onClick={() => selection.selectFloor(rowPhase.id, rowFloor.id)}>
                        {rowFloor.icon} {rowFloor.name}
                      </span>
                    )}
                  </td>
                  <td>
                    <div className="s-person">
                      <Avatar initials={task.assignee || "НЗ"} color={task.assigneeColor || "var(--blue)"} />
                      {task.assigneeName || "—"}
                    </div>
                  </td>
                  <td>
                    <div className="s-pct" style={{ color }}>{task.pct}%</div>
                    <ProgressBar thin value={task.pct} color={color} />
                  </td>
                  <td className={cx("s-date", task.status === "delay" && "late")}>{task.date || "—"}</td>
                  <td><StatusBadge status={task.status} /></td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
      {rows.length === 0 && <EmptyState icon="📋" className="lg">Задач нет</EmptyState>}
    </div>
  );
}
