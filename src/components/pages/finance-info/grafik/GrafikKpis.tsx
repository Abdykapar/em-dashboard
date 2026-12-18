import React from "react";
import { Phase, TaskStatus } from "../data";
import { MONTHS } from "../constants";
import { allTasks, fmtStamp } from "../utils";
import StatCard from "../shared/StatCard";
import { AlertCircleIcon, ClipboardCheckIcon, ClipboardListIcon, ListChecksIcon } from "../shared/icons";

export default function GrafikKpis({ phases }: { phases: Phase[] }) {
  const tasks = allTasks(phases);
  const count = (status: TaskStatus) => tasks.filter((t) => t.status === status).length;
  const now = new Date();
  const updated = "Обновлен: " + fmtStamp(now);

  return (
    <div className="stats-row cols4">
      <StatCard icon={<ClipboardListIcon />} label="Всего задач" value={tasks.length} sub={updated} />
      <StatCard icon={<ClipboardCheckIcon />} label="Активных задач" value={count("prog")} sub={updated} />
      <StatCard icon={<AlertCircleIcon />} label="Задержка" value={count("delay")} sub={updated} />
      <StatCard
        icon={<ListChecksIcon />}
        label="Готовность"
        value={`${count("done")} из ${tasks.length}`}
        sub={"За " + MONTHS[now.getMonth()].toLowerCase()}
      />
    </div>
  );
}
