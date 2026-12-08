import React, { useRef, useState } from "react";
import { Phase, Task } from "../../data";
import { StageOverride, TaskRange, allTasks, taskStage } from "../../utils";
import { EmptyState } from "../../shared/ui";
import GanttControls from "./GanttControls";
import GanttHeader from "./GanttHeader";
import { FloorRow, PhaseRow, StageKind, TaskRow } from "./GanttRows";
import { Zoom, buildScale } from "./scale";

interface Props {
  phases: Phase[]; // already filtered by the phase pills
  dates: Map<Task, TaskRange>;
}

/** Collapsible phase → floor → task Gantt chart with payment/delivery milestones. */
export default function GanttChart({ phases, dates }: Props) {
  const [zoom, setZoom] = useState<Zoom>("fit");
  const [collapsed, setCollapsed] = useState<Set<string>>(new Set());
  const [overrides, setOverrides] = useState<Map<Task, StageOverride>>(new Map());
  const scrollRef = useRef<HTMLDivElement>(null);
  const todayRef = useRef<HTMLDivElement>(null);

  const toggleCollapsed = (id: string) =>
    setCollapsed((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });

  const scrollToToday = () => {
    const box = scrollRef.current, marker = todayRef.current;
    if (box && marker) {
      box.scrollLeft = Math.max(0, marker.getBoundingClientRect().left - box.getBoundingClientRect().left + box.scrollLeft - box.clientWidth / 2);
    }
  };

  /** Manual tick/untick of a milestone. Delivery implies payment; un-paying clears delivery. */
  const toggleStage = (task: Task, kind: StageKind) =>
    setOverrides((prev) => {
      const current = taskStage(task, dates.get(task), prev.get(task));
      if (!current) return prev;
      const o: StageOverride = { ...prev.get(task) };
      if (kind === "pay") {
        o.payOk = !current.payOk;
        if (!o.payOk) o.delivOk = false;
      } else {
        o.delivOk = !current.delivOk;
        if (o.delivOk) o.payOk = true;
      }
      return new Map(prev).set(task, o);
    });

  const controls = <GanttControls zoom={zoom} onZoom={setZoom} onToday={scrollToToday} />;
  const ranges = allTasks(phases).map((t) => dates.get(t)).filter(Boolean) as TaskRange[];

  if (!ranges.length) {
    return (
      <>
        {controls}
        <EmptyState className="bordered">Задач нет. Добавьте задачи с датами.</EmptyState>
      </>
    );
  }

  const scale = buildScale(ranges, zoom);

  return (
    <>
      {controls}
      <div ref={scrollRef} className="gantt-scroll">
        <div style={{ minWidth: scale.width }}>
          <GanttHeader scale={scale} zoom={zoom} todayRef={todayRef} />

          {phases.map((phase) => {
            const phaseOpen = !collapsed.has(phase.id);
            return (
              <React.Fragment key={phase.id}>
                <PhaseRow phase={phase} scale={scale} dates={dates} open={phaseOpen} onToggle={() => toggleCollapsed(phase.id)} />

                {phaseOpen &&
                  phase.floors.map((floor) => {
                    const floorKey = phase.id + "/" + floor.id;
                    const floorOpen = !collapsed.has(floorKey);
                    return (
                      <React.Fragment key={floorKey}>
                        <FloorRow phase={phase} floor={floor} scale={scale} dates={dates} open={floorOpen} onToggle={() => toggleCollapsed(floorKey)} />
                        {floorOpen &&
                          floor.tasks.map((task, i) => (
                            <TaskRow
                              key={floorKey + i}
                              task={task}
                              scale={scale}
                              dates={dates}
                              override={overrides.get(task)}
                              onToggleStage={(kind) => toggleStage(task, kind)}
                            />
                          ))}
                      </React.Fragment>
                    );
                  })}
              </React.Fragment>
            );
          })}
        </div>
      </div>
    </>
  );
}
