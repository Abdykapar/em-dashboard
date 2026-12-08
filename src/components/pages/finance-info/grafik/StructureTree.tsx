import React from "react";
import { Floor, Phase } from "../data";
import { TASK_STATUS } from "../constants";
import { avgPct, cx, phaseTasks, sumBy } from "../utils";
import { OpenDialog } from "../forms/FinanceDialogs";
import { CardHeader, Dot } from "../shared/ui";
import { StructureSelection } from "./useStructureSelection";

interface Props {
  phases: Phase[];
  selection: StructureSelection;
  openDialog: OpenDialog;
}

/** Runs `action` without letting the click bubble to the row underneath. */
const stopping = (action: () => void) => (e: React.MouseEvent) => {
  e.stopPropagation();
  action();
};

/** Phase → floor → task tree; selecting a node filters the task table. */
export default function StructureTree({ phases, selection, openDialog }: Props) {
  const { openPhase, openFloor } = selection;

  return (
    <div className="card">
      <CardHeader title="Структура" className="compact">
        <button className="btn-sm" onClick={() => openDialog({ kind: "floor", phaseId: openPhase ?? undefined })}>+ Этаж</button>
        <button
          className="btn-sm btn-primary"
          onClick={() => openDialog({ kind: "task", phaseId: openPhase ?? undefined, floorId: openFloor ?? undefined })}
        >
          + Задача
        </button>
      </CardHeader>
      <div className="tree">
        {phases.map((ph) => (
          <PhaseNode key={ph.id} phase={ph} selection={selection} openDialog={openDialog} />
        ))}
      </div>
    </div>
  );
}

function PhaseNode({ phase, selection, openDialog }: { phase: Phase } & Omit<Props, "phases">) {
  const tasks = phaseTasks(phase);
  const pct = avgPct(tasks);
  const plan = sumBy(tasks, (t) => t.plan || 0);
  const open = selection.openPhase === phase.id;

  return (
    <div className="tree-phase">
      <div className={cx("tree-phase-row", open && "open")} onClick={() => selection.togglePhase(phase.id)}>
        <span className="tree-phase-arrow">▶</span>
        <Dot color={phase.color} size={9} />
        <div className="tree-node-main">
          <div className="tree-node-title">
            {phase.name} <span>— {phase.subtitle}</span>
          </div>
          <div className="tree-node-meta">
            {phase.floors.length} эт. · {tasks.length} зад. · {(plan / 1e6).toFixed(0)} млн ₸
          </div>
        </div>
        <span className={cx("tree-pct", pct > 0 && "active")}>{pct}%</span>
        <button className="tree-mini-btn" title="Добавить этаж" onClick={stopping(() => openDialog({ kind: "floor", phaseId: phase.id }))}>+</button>
      </div>

      {open && (
        <div className="tree-floors">
          {phase.floors.length === 0 && <div className="tree-empty">Этажи не добавлены</div>}
          {phase.floors.map((fl) => (
            <FloorNode key={fl.id} phase={phase} floor={fl} selection={selection} openDialog={openDialog} />
          ))}
          <button className="tree-add" onClick={() => openDialog({ kind: "floor", phaseId: phase.id })}>＋ Добавить этаж</button>
        </div>
      )}
    </div>
  );
}

function FloorNode({ phase, floor, selection, openDialog }: { phase: Phase; floor: Floor } & Omit<Props, "phases">) {
  const open = selection.openFloor === floor.id;
  const pct = avgPct(floor.tasks);
  const addTask = () => openDialog({ kind: "task", phaseId: phase.id, floorId: floor.id });

  return (
    <>
      <div className={cx("tree-floor-row", open && "active")} onClick={() => selection.toggleFloor(phase.id, floor.id)}>
        <span className="tree-floor-arrow">▶</span>
        <span className="tree-floor-icon">{floor.icon || "🏠"}</span>
        <span className="tree-floor-name">{floor.name}</span>
        <span className="tree-count">{floor.tasks.length} зад.</span>
        <span className={cx("tree-pct", pct > 0 && "active")}>{pct}%</span>
        <button className="tree-mini-btn" title="Добавить задачу" onClick={stopping(addTask)}>+</button>
      </div>

      {open && (
        <div className="tree-tasks">
          {floor.tasks.map((t, i) => (
            <div className="tree-task-row" key={i}>
              <Dot color={TASK_STATUS[t.status].color} size={7} />
              <span className="tree-task-name">{t.name}</span>
              <span className="tree-count">{t.pct}%</span>
              <span className="tree-count">{t.date}</span>
            </div>
          ))}
          {floor.tasks.length === 0 && <div className="tree-empty deep">Задач нет</div>}
          <button className="tree-add deep" onClick={addTask}>＋ Добавить задачу</button>
        </div>
      )}
    </>
  );
}
