import React from "react";
import { Floor, Phase, Task } from "../data";
import { TASK_STATUS } from "../constants";
import { TaskRange, avgPct, cx, isStarted, phaseTasks, taskStage } from "../utils";
import { OpenDialog } from "../forms/FinanceDialogs";
import { Dot, ProgressBar } from "../shared/ui";
import { ChevronDownIcon, ChevronRightIcon, CoinIcon, EditIcon, PackageIcon, PlusIcon, RulerIcon, TrashIcon } from "../shared/icons";
import { StructureSelection } from "./useStructureSelection";

export type ConfirmDelete = (what: { kind: "floor" | "task"; id: string; name: string }) => void;

interface Props {
  phases: Phase[];
  dates: Map<Task, TaskRange>;
  selection: StructureSelection;
  selectedId: string | null;
  onSelect: (taskId: string) => void;
  openDialog: OpenDialog;
  confirmDelete: ConfirmDelete;
}
type NodeProps = Omit<Props, "phases">;

/** Runs `action` without letting the click bubble to the row underneath. */
const stopping = (action: () => void) => (e: React.MouseEvent) => {
  e.stopPropagation();
  action();
};

const tasksWord = (n: number) => {
  const d = n % 10, h = n % 100;
  return n + " " + (d === 1 && h !== 11 ? "задача" : d >= 2 && d <= 4 && (h < 12 || h > 14) ? "задачи" : "задач");
};

/** Phase → floor → task tree; opening a node filters the task table. */
export default function StructureTree({ phases, ...rest }: Props) {
  const { openPhase, openFloor } = rest.selection;
  return (
    <div className="card st-card">
      <div className="st-head">
        <div className="st-title">Структура</div>
        <button className="st-text-btn" onClick={() => rest.openDialog({ kind: "phase" })}><PlusIcon size={14} /> Фаза</button>
        <button
          className="btn-sm btn-primary"
          onClick={() => rest.openDialog({ kind: "task", phaseId: openPhase ?? undefined, floorId: openFloor ?? undefined })}
        >
          <PlusIcon size={14} /> Задача
        </button>
      </div>
      <div className="st-tree">
        {phases.map((ph) => <PhaseNode key={ph.id} phase={ph} {...rest} />)}
        {!phases.length && <div className="fi-empty">Фаз пока нет</div>}
      </div>
    </div>
  );
}

function PhaseNode({ phase, ...rest }: { phase: Phase } & NodeProps) {
  const { selection, openDialog } = rest;
  const tasks = phaseTasks(phase);
  const pct = avgPct(tasks);
  const open = selection.openPhase === phase.id;

  return (
    <div className={cx("st-phase", open && "open")}>
      <div className="st-phase-row" onClick={() => selection.togglePhase(phase.id)}>
        <span className="st-chevron">{open ? <ChevronDownIcon /> : <ChevronRightIcon />}</span>
        <span className="st-phase-name" title={phase.subtitle}>{phase.name} - {phase.subtitle}</span>
        <span className="st-count">{tasksWord(tasks.length)}</span>
        <ProgressBar value={pct} color="var(--muted2)" className="st-progress" />
        <span className="st-pct">{pct}%</span>
      </div>

      {open && (
        <div className="st-children">
          {phase.floors.map((fl) => <FloorNode key={fl.id} phase={phase} floor={fl} {...rest} />)}
          <button className="st-add" onClick={() => openDialog({ kind: "floor", phaseId: phase.id })}>
            <PlusIcon size={14} /> Добавить этаж
          </button>
        </div>
      )}
    </div>
  );
}

function FloorNode({ phase, floor, ...rest }: { phase: Phase; floor: Floor } & NodeProps) {
  const { selection, openDialog, confirmDelete } = rest;
  const open = selection.openFloor === floor.id;
  const addTask = () => openDialog({ kind: "task", phaseId: phase.id, floorId: floor.id });

  return (
    <>
      <div className={cx("st-floor-row", open && "open")} onClick={() => selection.toggleFloor(phase.id, floor.id)}>
        <span className="st-chevron">{open ? <ChevronDownIcon /> : <ChevronRightIcon />}</span>
        <span className="st-floor-name">{floor.name}</span>
        <button className="st-icon-btn" title="Добавить задачу" onClick={stopping(addTask)}><PlusIcon size={14} /></button>
        <button className="st-icon-btn danger" title="Удалить этаж" onClick={stopping(() => confirmDelete({ kind: "floor", id: floor.id, name: floor.name }))}>
          <TrashIcon />
        </button>
        <span className="st-count">{tasksWord(floor.tasks.length)}</span>
      </div>

      {open && (
        <div className="st-tasks">
          {floor.tasks.map((t) => <TaskNode key={t.id} task={t} phase={phase} floor={floor} {...rest} />)}
          {!floor.tasks.length && <div className="st-empty">Задач нет</div>}
        </div>
      )}
    </>
  );
}

function TaskNode({ task, phase, floor, dates, selectedId, onSelect, openDialog, confirmDelete }: { task: Task; phase: Phase; floor: Floor } & NodeProps) {
  const stage = taskStage(task, dates.get(task));
  const paid = stage?.payOk ?? !!task.paid;
  const delivered = stage?.delivOk ?? !!task.delivered;
  // stage icons: grey = not yet, coloured = done
  const icons = [
    { key: "pay", icon: <CoinIcon />, on: paid, title: paid ? "Оплачено" : "Не оплачено" },
    { key: "deliv", icon: <PackageIcon />, on: delivered, title: delivered ? "Материалы доставлены" : "Материалы не доставлены" },
    { key: "work", icon: <RulerIcon />, on: isStarted(task), title: isStarted(task) ? "Работы идут" : "Работы не начаты" },
  ];

  return (
    <div className={cx("st-task-row", task.id === selectedId && "selected")} onClick={() => onSelect(task.id)}>
      <Dot color={TASK_STATUS[task.status].color} size={7} />
      <span className="st-task-name" title={task.name}>{task.name}</span>
      <button className="st-icon-btn" title="Редактировать" onClick={stopping(() => openDialog({ kind: "task", phaseId: phase.id, floorId: floor.id, taskId: task.id }))}>
        <EditIcon />
      </button>
      <button className="st-icon-btn danger" title="Удалить" onClick={stopping(() => confirmDelete({ kind: "task", id: task.id, name: task.name }))}>
        <TrashIcon />
      </button>
      <span className="st-stages">
        {icons.map((i) => <span key={i.key} className={cx("st-stage", i.key, i.on && "on")} title={i.title}>{i.icon}</span>)}
      </span>
      <span className="st-pct">{task.pct || 0}%</span>
    </div>
  );
}
