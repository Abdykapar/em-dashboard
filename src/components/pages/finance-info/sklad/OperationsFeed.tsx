import React, { useState } from "react";
import { Operation } from "../data";
import { cx, fmtNum } from "../utils";
import { CardHeader, Dot, EmptyState } from "../shared/ui";
import type { MaterialLookup } from "./SkladTab";

type OpFilter = "all" | Operation["type"];

const FILTERS: { id: OpFilter; label: string; color: string }[] = [
  { id: "all", label: "Все", color: "var(--blue)" },
  { id: "in", label: "↑", color: "var(--green)" },
  { id: "out", label: "↓", color: "var(--red)" },
];

/** Latest stock movements (in / out). */
export default function OperationsFeed({ operations, materialById }: { operations: Operation[]; materialById: MaterialLookup }) {
  const [filter, setFilter] = useState<OpFilter>("all");
  const visible = operations.filter((o) => filter === "all" || o.type === filter);

  return (
    <div className="card">
      <CardHeader title="Операции" sub="Последние движения">
        {FILTERS.map((f) => (
          <button
            key={f.id}
            className={cx("btn-sm op-filter", f.id === "all" && "neutral", filter === f.id && "active")}
            style={{ ["--op" as string]: f.color }}
            onClick={() => setFilter(f.id)}
          >
            {f.label}
          </button>
        ))}
      </CardHeader>

      {!visible.length && <EmptyState>Нет операций</EmptyState>}
      {visible.map((op, i) => {
        const incoming = op.type === "in";
        const color = incoming ? "var(--green)" : "var(--red)";
        return (
          <div className="sk-op-item" key={i}>
            <Dot color={color} />
            <div>
              <div className="cell-title regular">{materialById(op.mat)?.name || "—"}</div>
              <div className="cell-sub">{op.phase} · {op.whon}</div>
            </div>
            <div className="sk-op-amount">
              <div className="qty" style={{ color }}>
                {incoming ? "+" : "−"}
                {fmtNum(op.qty)} {op.unit}
              </div>
              <div className="cell-sub">{op.date} {op.time}</div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
