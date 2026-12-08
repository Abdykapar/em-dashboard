import React from "react";
import { Phase, TaskStatus } from "../data";
import { allTasks, avgPct, sumBy } from "../utils";
import StatCard from "../shared/StatCard";
import { AlertIcon, CheckIcon, ClockIcon, MoneyIcon, TasksIcon } from "../shared/icons";

const fmtBudget = (v: number) => (v >= 1e6 ? (v / 1e6).toFixed(1) + " млн" : (v / 1e3).toFixed(0) + " тыс");

export default function GrafikKpis({ phases }: { phases: Phase[] }) {
  const tasks = allTasks(phases);
  const count = (status: TaskStatus) => tasks.filter((t) => t.status === status).length;
  const total = tasks.length;
  const done = count("done");
  const inProgress = count("prog");
  const delayed = count("delay");
  const floorsCount = sumBy(phases, (p) => p.floors.length);

  return (
    <div className="stats-row">
      <StatCard badge="Задачи" color="var(--blue)" icon={<TasksIcon />} coloredValue value={total} label="Всего задач" sub={`${floorsCount} этажей · ${phases.length} фаз`} />
      <StatCard badge="Готово" color="var(--green)" icon={<CheckIcon />} coloredValue value={avgPct(tasks) + "%"} label="Готовность объекта" sub={`${done} завершено из ${total}`} />
      <StatCard badge="В работе" color="var(--orange)" icon={<ClockIcon />} coloredValue value={inProgress} label="Активных задач" sub={inProgress > 0 ? `${inProgress} задач в процессе` : "Нет активных"} />
      <StatCard badge="Задержка" color="var(--red)" icon={<AlertIcon />} coloredValue value={delayed} label="Задержек" sub={delayed > 0 ? "требуют внимания" : "Всё в срок ✓"} />
      <StatCard
        badge="Бюджет"
        color="var(--purple)"
        icon={<MoneyIcon />}
        coloredValue
        value={fmtBudget(sumBy(tasks, (t) => t.plan || 0))}
        valueSize={18}
        label="Плановый бюджет"
        sub={`${phases.length} фаз · ${floorsCount} этажей`}
      />
    </div>
  );
}
