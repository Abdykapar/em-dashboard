import React, { useMemo, useState } from "react";
import { enqueueSnackbar } from "notistack";
import ConfirmModal from "@/components/elements/ConfirmModal";
import { computeTaskDates } from "../utils";
import { OpenDialog } from "../forms/FinanceDialogs";
import { FinanceInfoState } from "../hooks/useFinanceInfoState";
import GanttChart from "./gantt/GanttChart";
import GrafikKpis from "./GrafikKpis";
import SidePanel from "./SidePanel";
import StructureTree, { ConfirmDelete } from "./StructureTree";
import TaskTable from "./TaskTable";
import { useStructureSelection } from "./useStructureSelection";

type Pending = Parameters<ConfirmDelete>[0];

export default function GrafikTab({ state, openDialog }: { state: FinanceInfoState; openDialog: OpenDialog }) {
  const { phases } = state;
  const dates = useMemo(() => computeTaskDates(phases), [phases]);
  const selection = useStructureSelection();
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [pending, setPending] = useState<Pending | null>(null);

  const select = (id: string) => setSelectedId((cur) => (cur === id ? null : id));

  const confirm = () => {
    if (!pending) return;
    if (pending.kind === "floor") state.deleteFloor(pending.id);
    else state.deleteTask(pending.id);
    if (pending.kind === "task" && pending.id === selectedId) setSelectedId(null);
    enqueueSnackbar(`«${pending.name}» удалено`, { variant: "success" });
    setPending(null);
  };

  return (
    <div className="content">
      <GrafikKpis phases={phases} />

      <div className="gt-row-layout">
        <GanttChart phases={phases} dates={dates} selectedId={selectedId} onSelect={select} />
        <SidePanel state={state} dates={dates} selectedId={selectedId} onClose={() => setSelectedId(null)} />
      </div>

      <div className="split-tree">
        <StructureTree
          phases={phases}
          dates={dates}
          selection={selection}
          selectedId={selectedId}
          onSelect={select}
          openDialog={openDialog}
          confirmDelete={setPending}
        />
        <TaskTable state={state} dates={dates} selection={selection} selectedId={selectedId} onSelect={select} />
      </div>

      <ConfirmModal
        open={!!pending}
        question={pending?.kind === "floor" ? "Удалить этаж?" : "Удалить задачу?"}
        description={pending ? `«${pending.name}»${pending.kind === "floor" ? " и все его задачи" : ""} будут удалены.` : ""}
        handleClose={() => setPending(null)}
        handleConfirm={confirm}
      />
    </div>
  );
}
