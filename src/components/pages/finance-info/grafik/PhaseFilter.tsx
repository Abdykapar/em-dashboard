import React from "react";
import { Phase } from "../data";
import { cx, phaseTasks } from "../utils";

interface Props {
  phases: Phase[];
  total: number;
  value: string | null;
  onChange: (phaseId: string | null) => void;
  onAdd: () => void;
}

/** Pills that limit the Gantt chart to one phase. */
export default function PhaseFilter({ phases, total, value, onChange, onAdd }: Props) {
  return (
    <div className="phase-filter">
      <PhasePill color="var(--blue)" active={value === null} count={total} onClick={() => onChange(null)}>
        Все
      </PhasePill>
      {phases.map((ph) => (
        <PhasePill key={ph.id} color={ph.color} active={value === ph.id} count={phaseTasks(ph).length} withDot onClick={() => onChange(ph.id)}>
          <b>{ph.name}</b>
          <span className="phase-tab-sub">— {ph.subtitle}</span>
        </PhasePill>
      ))}
      <button className="phase-add" onClick={onAdd}>＋ Фаза</button>
    </div>
  );
}

function PhasePill({ color, active, count, withDot, onClick, children }: {
  color: string;
  active: boolean;
  count: number;
  withDot?: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button className={cx("phase-tab", active && "active")} style={{ ["--phase" as string]: color }} onClick={onClick}>
      {withDot && <span className="phase-tab-dot" />}
      {children}
      <span className="phase-tab-count">{count}</span>
    </button>
  );
}
