import React, { useState } from "react";
import { enqueueSnackbar } from "notistack";
import { Floor, Phase, Task, TeamMember } from "../data";
import { TASK_STATUS } from "../constants";
import { TaskRange, cx, daysBetween, fmtDotted, today0 } from "../utils";
import { FinanceInfoState } from "../hooks/useFinanceInfoState";
import { ProgressBar } from "../shared/ui";
import { StructureSelection, TableFilter } from "./useStructureSelection";
import { amountOf, isPaid } from "./SidePanel";

interface Row { task: Task; phase: Phase; floor: Floor; range?: TaskRange }

type TabKey = "all" | "done" | "late" | "due" | "paid";
const TABS: { key: TabKey; label: string }[] = [
  { key: "all", label: "Все задачи" },
  { key: "done", label: "Завершенные" },
  { key: "late", label: "Просроченные" },
  { key: "due", label: "К оплате" },
  { key: "paid", label: "Оплаченные" },
];

const isLate = ({ task, range }: Row) => task.status === "delay" || (task.status !== "done" && !!range && range.end < today0());

/** Rows of the current tree selection (falls back to all tasks). */
function filteredRows(phases: Phase[], dates: Map<Task, TaskRange>, filter: TableFilter | null) {
  const scope = filter ? phases.filter((p) => p.id === filter.phaseId) : phases;
  return scope.flatMap((phase) =>
    phase.floors
      .filter((floor) => !filter?.floorId || floor.id === filter.floorId)
      .flatMap((floor) => floor.tasks.map((task) => ({ task, phase, floor, range: dates.get(task) }))),
  );
}

interface Props {
  state: FinanceInfoState;
  dates: Map<Task, TaskRange>;
  selection: StructureSelection;
  selectedId: string | null;
  onSelect: (taskId: string) => void;
}

export default function TaskTable({ state, dates, selection, selectedId, onSelect }: Props) {
  const [tab, setTab] = useState<TabKey>("all");
  const rows = filteredRows(state.phases, dates, selection.filter);

  const byTab: Record<TabKey, (r: Row) => boolean> = {
    all: () => true,
    done: (r) => r.task.status === "done",
    late: isLate,
    due: (r) => !isPaid(r.task, dates),
    paid: (r) => isPaid(r.task, dates),
  };
  const visible = rows.filter(byTab[tab]);
  const scope = selection.filter && (() => {
    const ph = state.phases.find((p) => p.id === selection.filter!.phaseId);
    const fl = ph?.floors.find((f) => f.id === selection.filter!.floorId);
    return ph ? (fl ? `${ph.name} · ${fl.name}` : ph.name) : null;
  })();

  const pay = (e: React.MouseEvent, t: Task) => {
    e.stopPropagation();
    state.updateTask(t.id, { paid: true });
    enqueueSnackbar(`Оплата «${t.name}» отмечена`, { variant: "success" });
  };

  return (
    <div className="card tt-card">
      <div className="tt-tabs">
        {TABS.map((t) => (
          <button key={t.key} className={cx(tab === t.key && "active")} onClick={() => setTab(t.key)}>
            {t.label} <span>{rows.filter(byTab[t.key]).length}</span>
          </button>
        ))}
        {scope && <button className="tt-scope" onClick={selection.reset} title="Сбросить фильтр">{scope} ✕</button>}
      </div>

      <div className="table-scroll">
        <table className="tt-table">
          <thead>
            <tr><th>Задача</th><th>Снаб-ц &amp; Под-чик</th><th>Начало</th><th>Срок</th><th>Сумма</th><th>Процесс</th><th>Статус</th><th>Действие</th></tr>
          </thead>
          <tbody>
            {visible.map((row) => <TaskRow key={row.task.id} row={row} team={state.team} paid={isPaid(row.task, dates)} selected={row.task.id === selectedId} onSelect={onSelect} onPay={pay} />)}
          </tbody>
        </table>
        {!visible.length && <div className="fi-empty lg">Задач нет</div>}
      </div>
    </div>
  );
}

function TaskRow({ row, team, paid, selected, onSelect, onPay }: {
  row: Row; team: TeamMember[]; paid: boolean; selected: boolean;
  onSelect: (id: string) => void; onPay: (e: React.MouseEvent, t: Task) => void;
}) {
  const { task, floor, range } = row;
  const st = TASK_STATUS[task.status];
  const late = isLate(row);
  const member = team.find((m) => m.ava === task.assignee || m.name === task.assigneeName);
  const days = range ? daysBetween(range.start, range.end) + 1 : null;

  return (
    <tr className={cx(selected && "selected")} onClick={() => onSelect(task.id)}>
      <td>
        <div className="tt-name">{task.name}</div>
        <div className="tt-sub">{floor.name}</div>
      </td>
      <td>
        <div className="tt-name">{member?.name ?? task.assigneeName ?? "—"}</div>
        {(member?.role || task.supplier) && <div className="tt-sub">{member?.role ?? task.supplier}</div>}
      </td>
      <td className="tt-nowrap">{range ? fmtDotted(range.start) : task.dateStart || "—"}</td>
      <td className={cx("tt-nowrap", late && "late")}>{days ? `${days} дней` : task.date || "—"}</td>
      <td className="tt-nowrap">{amountOf(task)}</td>
      <td>
        <div className="tt-progress">
          <ProgressBar value={task.pct || 0} color={late ? "var(--red)" : st.color} />
          <span>{task.pct || 0}%</span>
        </div>
      </td>
      <td><span className={cx("tt-status", "tone-" + (late && task.status !== "delay" ? "red" : st.tone))}>{late && task.status !== "delay" ? "Просрочено" : st.title}</span></td>
      <td>
        {paid ? <span className="tt-paid">Заплачено</span> : <button className="tt-pay" onClick={(e) => onPay(e, task)}>Заплатить</button>}
      </td>
    </tr>
  );
}
