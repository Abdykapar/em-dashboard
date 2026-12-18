import React, { useState } from "react";
import { Operation } from "../data";
import { cx, fmtNum } from "../utils";
import { CardHeader, EmptyState, Segmented } from "../shared/ui";
import { ArrowDownIcon, ArrowUpIcon, ListChecksIcon } from "../shared/icons";
import type { MaterialLookup } from "./SkladTab";

type OpFilter = "all" | Operation["type"];

const FILTERS: [OpFilter, string][] = [["all", "Все"], ["in", "Приход"], ["out", "Расход"]];

/** Latest stock movements (in / out). */
export default function OperationsFeed({ operations, materialById }: { operations: Operation[]; materialById: MaterialLookup }) {
  const [filter, setFilter] = useState<OpFilter>("all");
  const visible = operations.filter((o) => filter === "all" || o.type === filter);

  return (
    <div className="card">
      <CardHeader icon={<ListChecksIcon />} title="Операции" sub="последние движения" />
      <div className="sk-op-filter">
        <Segmented options={FILTERS} value={filter} onChange={setFilter} className="pill stretch" />
      </div>

      {!visible.length && <EmptyState>Нет операций</EmptyState>}
      <div className="sk-op-list">
        {visible.map((op) => {
          const incoming = op.type === "in";
          return (
            <div className="sk-op-item" key={op.id}>
              <span className={cx("sk-op-icon", incoming ? "in" : "out")}>{incoming ? <ArrowUpIcon /> : <ArrowDownIcon />}</span>
              <div className="sk-op-main">
                <div className="cell-title">{materialById(op.mat)?.name || "—"}</div>
                <div className="cell-sub">{op.phase} · {op.whon}</div>
              </div>
              <div className="sk-op-amount">
                <div className={cx("qty", incoming ? "in" : "out")}>
                  {incoming ? "+" : "−"}
                  {fmtNum(op.qty)} {op.unit}
                </div>
                <div className="cell-sub">{op.date} {op.time}</div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
