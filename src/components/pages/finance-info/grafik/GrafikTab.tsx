import React, { useMemo, useState } from "react";
import { Phase } from "../data";
import { allTasks, computeTaskDates } from "../utils";
import { OpenDialog } from "../forms/FinanceDialogs";
import GanttChart from "./gantt/GanttChart";
import GrafikKpis from "./GrafikKpis";
import PhaseFilter from "./PhaseFilter";
import CalendarCard from "./CalendarCard";
import StructureTree from "./StructureTree";
import TaskTable from "./TaskTable";
import { useStructureSelection } from "./useStructureSelection";

export default function GrafikTab({ phases, openDialog }: { phases: Phase[]; openDialog: OpenDialog }) {
  const dates = useMemo(() => computeTaskDates(phases), [phases]);
  const [phaseFilter, setPhaseFilter] = useState<string | null>(null);
  const selection = useStructureSelection();

  const tasks = allTasks(phases);
  const ganttPhases = phaseFilter ? phases.filter((p) => p.id === phaseFilter) : phases;

  return (
    <div className="content">
      <GrafikKpis phases={phases} />

      <div className="middle-row">
        <div className="card gantt-card">
          <div className="gantt-card-head">
            <div className="ch-title">Диаграмма Ганта</div>
            <PhaseFilter
              phases={phases}
              total={tasks.length}
              value={phaseFilter}
              onChange={setPhaseFilter}
              onAdd={() => openDialog({ kind: "phase" })}
            />
          </div>
          <GanttChart phases={ganttPhases} dates={dates} />
        </div>
        <CalendarCard tasks={tasks} dates={dates} />
      </div>

      <div className="split-tree">
        <StructureTree phases={phases} selection={selection} openDialog={openDialog} />
        <TaskTable phases={phases} selection={selection} openDialog={openDialog} />
      </div>
    </div>
  );
}
